#!/usr/bin/env python3
"""Local review loop for blog posts.

  python3 scripts/review/review.py serve [--port 8791] [--open FILE]
      Review UI on http://127.0.0.1:8791: edit text in place, comment blocks.

  python3 scripts/review/review.py pending
      Posts that have open feedback.

  python3 scripts/review/review.py feedback FILE
      Open feedback of one post, as Markdown for the agent.

  python3 scripts/review/review.py resolve FILE ID "what was done"
  python3 scripts/review/review.py ask     FILE ID "question for Marco"
      Answer an item (the UI shows the reply at once).

FILE is the post path, e.g. content/en/posts/<folder>/index.md.
Standard library only.
"""

from __future__ import annotations

import argparse
import json
import mimetypes
import sys
import threading
import webbrowser
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))
import reviewlib as rl  # noqa: E402

UI = Path(__file__).resolve().parent / "ui.html"
LOCK = threading.Lock()
SERVED_ROOTS = (rl.ROOT / "content", rl.ROOT / "static", rl.ROOT / "assets")


# ---------------------------------------------------------------- API

def post_payload(file: str) -> dict:
    p = rl.post_file(file)
    text = p.read_text(encoding="utf-8")
    blocks = rl.split_blocks(text)
    data = rl.load_review(file)
    items = []
    for it in data["items"]:
        it = dict(it)
        it["block"] = rl.locate(it.get("anchor", ""), blocks)
        items.append(it)
    rp = rl.review_path(file)
    return {
        "file": file,
        "lang": Path(file).parts[1],
        "blocks": [{"type": b["type"], "text": b["text"]} for b in blocks],
        "items": items,
        "translations": rl.translations(file),
        "baselineAt": data["baselineAt"],
        "changes": rl.changes(data["baseline"], text),
        "mtime": p.stat().st_mtime,
        "reviewMtime": rp.stat().st_mtime if rp.exists() else 0,
    }


def state(file: str) -> dict:
    p = rl.post_file(file)
    rp = rl.review_path(file)
    return {"mtime": p.stat().st_mtime, "reviewMtime": rp.stat().st_mtime if rp.exists() else 0}


def add_comment(body: dict) -> dict:
    file = body["file"]
    data = rl.load_review(file)
    text = body.get("body", "").strip()
    if not text:
        raise ValueError("empty comment")
    data["items"].append({
        "id": rl.next_id(data, "c"),
        "kind": "comment",
        "anchor": body.get("before", "") if body.get("block", -1) >= 0 else "",
        "quote": body.get("quote", "").strip(),
        "body": text,
        "status": "open",
        "reply": "",
        "created": rl.now(),
    })
    rl.save_review(file, data)
    return {"ok": True}


def add_edit(body: dict) -> dict:
    file = body["file"]
    p = rl.post_file(file)
    before, after = body["before"], body["after"].strip("\n")
    if before == after:
        return {"ok": True, "unchanged": True}
    data = rl.load_review(file)  # takes the baseline before the first change
    new = rl.replace_block(p.read_text(encoding="utf-8"), int(body["block"]), before, after)
    rl.write_post(p, new)
    data["items"].append({
        "id": rl.next_id(data, "e"),
        "kind": "edit",
        "anchor": after,
        "before": before,
        "after": after,
        "body": body.get("note", "").strip(),
        "status": "open",
        "reply": "",
        "created": rl.now(),
    })
    rl.save_review(file, data)
    return {"ok": True}


def update_item(body: dict) -> dict:
    file = body["file"]
    data = rl.load_review(file)
    if body.get("delete"):
        data["items"] = [i for i in data["items"] if i["id"] != body["id"]]
    else:
        it = rl.find_item(data, body["id"])
        if "status" in body:
            it["status"] = body["status"]
        if "body" in body:
            it["body"] = body["body"].strip()
        if "answer" in body:  # Marco answers an agent question: back to open
            it["body"] = it["body"] + "\n\n> " + it.get("reply", "").replace("\n", "\n> ") + "\n\n" + body["answer"].strip()
            it["reply"] = ""
            it["status"] = "open"
    rl.save_review(file, data)
    return {"ok": True}


def new_round(body: dict) -> dict:
    """Start a new review round: current text becomes the baseline, closed items go."""
    file = body["file"]
    data = rl.load_review(file)
    data["baseline"] = rl.post_file(file).read_text(encoding="utf-8")
    data["baselineAt"] = rl.now()
    data["items"] = [i for i in data["items"] if i["status"] != "resolved"]
    rl.save_review(file, data)
    return {"ok": True}


POSTS = {"/api/comment": add_comment, "/api/edit": add_edit, "/api/item": update_item, "/api/round": new_round}


class Handler(BaseHTTPRequestHandler):
    server_version = "blog-review"

    def log_message(self, fmt, *args):  # quiet: only errors
        if args and str(args[1]).startswith(("4", "5")):
            super().log_message(fmt, *args)

    def _send(self, status: int, payload, ctype="application/json; charset=utf-8"):
        raw = payload if isinstance(payload, bytes) else json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _guard(self) -> bool:
        # Local only, and no cross-site requests from pages open elsewhere.
        host = (self.headers.get("Host") or "").split(":")[0]
        if host not in ("127.0.0.1", "localhost"):
            self._send(403, {"error": "local only"})
            return False
        origin = self.headers.get("Origin")
        if self.command == "POST" and origin and urlparse(origin).hostname not in ("127.0.0.1", "localhost"):
            self._send(403, {"error": "bad origin"})
            return False
        return True

    def do_GET(self):
        if not self._guard():
            return
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        try:
            if u.path == "/":
                return self._send(200, UI.read_bytes(), "text/html; charset=utf-8")
            if u.path == "/api/posts":
                return self._send(200, rl.list_posts())
            if u.path == "/api/post":
                return self._send(200, post_payload(q["file"]))
            if u.path == "/api/state":
                return self._send(200, state(q["file"]))
            if u.path.startswith("/file/"):
                return self._file(unquote(u.path[len("/file/"):]))
            self._send(404, {"error": "not found"})
        except (KeyError, ValueError, FileNotFoundError) as e:
            self._send(400, {"error": str(e)})

    def _file(self, path: str):
        p = (rl.ROOT / path).resolve()
        if not any(str(p).startswith(str(r.resolve()) + "/") for r in SERVED_ROOTS) or not p.is_file():
            return self._send(404, {"error": "not found"})
        ctype = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
        self._send(200, p.read_bytes(), ctype)

    def do_POST(self):
        if not self._guard():
            return
        fn = POSTS.get(urlparse(self.path).path)
        if not fn:
            return self._send(404, {"error": "not found"})
        try:
            body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
            with LOCK:
                self._send(200, fn(body))
        except (KeyError, ValueError, FileNotFoundError) as e:
            self._send(400, {"error": str(e)})


# ---------------------------------------------------------------- CLI

def cmd_serve(a):
    srv = ThreadingHTTPServer(("127.0.0.1", a.port), Handler)
    url = f"http://127.0.0.1:{a.port}/"
    if a.open:
        url += "#" + a.open
    print(f"Review server on {url}  (Ctrl+C to stop)")
    if not a.no_browser:
        threading.Timer(0.4, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


def cmd_pending(_a):
    rows = [p for p in rl.list_posts() if p["open"] or p["questions"]]
    if not rows:
        print("No open feedback.")
    for p in rows:
        print(f"{p['file']}  open={p['open']} questions={p['questions']}  {p['title']}")


def cmd_feedback(a):
    file = a.file
    p = rl.post_file(file)
    blocks = rl.split_blocks(p.read_text(encoding="utf-8"))
    data = rl.load_review(file, create=False)
    if not data:
        print("No review for this post.")
        return
    items = [i for i in data["items"] if i["status"] == "open"]
    print(f"# Feedback on {file}\n")
    tr = {k: v for k, v in rl.translations(file).items() if v != file}
    if tr:
        print("Translations to keep in step: " + ", ".join(f"{k}: {v}" for k, v in sorted(tr.items())) + "\n")
    waiting = [i for i in data["items"] if i["status"] == "question"]
    if waiting:
        print(f"({len(waiting)} item(s) still wait for Marco's answer: leave them.)\n")
    if not items:
        print("Nothing open.")
        return
    for it in items:
        k = rl.locate(it.get("anchor", ""), blocks)
        where = "whole post" if not it.get("anchor") else (f"block {k} (line {blocks[k]['start'] + 1})" if k is not None else "block not found any more")
        print(f"## {it['id']} · {it['kind']} · {where}\n")
        if it["kind"] == "edit":
            print("Marco already changed this text in the source. Carry the change into the translations"
                  " (same meaning, not word for word) and check the text around it still reads well.\n")
            print("Before:\n" + _quote(it["before"]) + "\nAfter (now in the file):\n" + _quote(it["after"]))
            if it.get("body"):
                print("Note: " + it["body"] + "\n")
        else:
            if it.get("anchor"):
                print("On this block:\n" + _quote(blocks[k]["text"] if k is not None else it["anchor"]))
            if it.get("quote"):
                print(f"Selected words: «{it['quote']}»\n")
            print("Comment:\n" + _quote(it["body"]))


def _quote(s: str) -> str:
    return "\n".join("> " + l for l in s.split("\n")) + "\n"


def _answer(a, status):
    data = rl.load_review(a.file, create=False)
    if not data:
        sys.exit("no review for this post")
    it = rl.find_item(data, a.id)
    it["status"] = status
    it["reply"] = a.text
    rl.save_review(a.file, data)
    print(f"{a.id} -> {status}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd")
    s = sub.add_parser("serve")
    s.add_argument("--port", type=int, default=8791)
    s.add_argument("--open", help="post to open, e.g. content/en/posts/x/index.md")
    s.add_argument("--no-browser", action="store_true")
    sub.add_parser("pending")
    f = sub.add_parser("feedback")
    f.add_argument("file")
    for name in ("resolve", "ask"):
        r = sub.add_parser(name)
        r.add_argument("file")
        r.add_argument("id")
        r.add_argument("text")
    a = ap.parse_args()
    if a.cmd in (None, "serve"):
        if a.cmd is None:
            a = ap.parse_args(["serve"])
        return cmd_serve(a)
    if a.cmd == "pending":
        return cmd_pending(a)
    if a.cmd == "feedback":
        return cmd_feedback(a)
    return _answer(a, "resolved" if a.cmd == "resolve" else "question")


if __name__ == "__main__":
    main()
