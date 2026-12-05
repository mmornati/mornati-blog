"""Shared logic for the local post review loop.

A post is split into blocks (front matter, paragraphs, headings, lists, code
fences, shortcodes). Review data lives in .review/<lang>/<folder>.json, outside
content/ so Hugo never publishes it, and is gitignored.

Review file:
{
  "file": "content/en/posts/<folder>/index.md",
  "baseline": "<post text when this review round started>",
  "baselineAt": "...",
  "items": [
    {"id": "c3", "kind": "comment", "anchor": "<block text when commented>",
     "quote": "<selected words, optional>", "body": "...", "status": "open",
     "reply": "", "created": "..."},
    {"id": "e4", "kind": "edit", "anchor": "<block after the edit>",
     "before": "...", "after": "...", "status": "open", ...}
  ]
}

kind "comment" with anchor "" is about the whole post.
Statuses: open -> resolved (done) | question (agent needs an answer).
An edit is written to the source at once; it stays "open" until the agent
has carried it into the translations and checked the text around it.
"""

from __future__ import annotations

import datetime as _dt
import difflib
import json
import os
import re
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "content"
REVIEW_DIR = ROOT / ".review"
LANGS = ("en", "fr", "it")

_FENCE = re.compile(r"^\s*(```|~~~)")
_SC_OPEN = re.compile(r"^\s*\{\{[<%]\s*([a-zA-Z0-9_-]+)")


def now() -> str:
    return _dt.datetime.now().isoformat(timespec="seconds")


# ---------------------------------------------------------------- posts

def post_file(rel: str) -> Path:
    """Resolve a repo-relative post path, refusing anything outside content/."""
    p = (ROOT / rel).resolve()
    if not str(p).startswith(str(CONTENT.resolve()) + os.sep) or p.suffix != ".md":
        raise ValueError(f"not a post under content/: {rel}")
    if not p.is_file():
        raise FileNotFoundError(rel)
    return p


def rel(p: Path) -> str:
    return str(p.resolve().relative_to(ROOT))


def _front_value(text: str, key: str) -> str:
    m = re.search(rf"^{key}:\s*(.+)$", split_front(text)[0], re.M)
    if not m:
        return ""
    v = m.group(1).strip()
    if len(v) >= 2 and v[0] == v[-1] and v[0] in "'\"":
        v = v[1:-1]
    return v


def split_front(text: str) -> tuple[str, str]:
    if text.startswith("---\n"):
        end = text.find("\n---\n", 4)
        if end != -1:
            return text[: end + 5], text[end + 5:]
    return "", text


def list_posts() -> list[dict]:
    out = []
    for lang in LANGS:
        for f in (CONTENT / lang / "posts").glob("*/index.md"):
            try:
                text = f.read_text(encoding="utf-8")
            except OSError:
                continue
            r = rel(f)
            data = load_review(r, create=False)
            items = data["items"] if data else []
            out.append({
                "file": r,
                "lang": lang,
                "title": _front_value(text, "title"),
                "date": _front_value(text, "date")[:10],
                "draft": _front_value(text, "draft") == "true",
                "translationKey": _front_value(text, "translationKey"),
                "open": sum(1 for i in items if i["status"] == "open"),
                "questions": sum(1 for i in items if i["status"] == "question"),
                "mtime": f.stat().st_mtime,
            })
    out.sort(key=lambda p: (p["date"], p["mtime"]), reverse=True)
    return out


def translations(rel_path: str) -> dict[str, str]:
    text = post_file(rel_path).read_text(encoding="utf-8")
    key = _front_value(text, "translationKey")
    res = {}
    if not key:
        return res
    for lang in LANGS:
        for f in (CONTENT / lang / "posts").glob("*/index.md"):
            try:
                if _front_value(f.read_text(encoding="utf-8"), "translationKey") == key:
                    res[lang] = rel(f)
            except OSError:
                pass
    return res


# ---------------------------------------------------------------- blocks

def split_blocks(text: str) -> list[dict]:
    """Split a post into blocks with their [start, end) line range."""
    lines = text.split("\n")
    blocks: list[dict] = []
    i = 0
    if text.startswith("---\n"):
        j = 1
        while j < len(lines) and lines[j] != "---":
            j += 1
        blocks.append({"type": "front", "start": 0, "end": j + 1})
        i = j + 1
    n = len(lines)
    while i < n:
        if not lines[i].strip():
            i += 1
            continue
        start = i
        line = lines[i]
        fence = _FENCE.match(line)
        sc = _SC_OPEN.match(line)
        if fence:
            mark = fence.group(1)
            i += 1
            while i < n and not lines[i].strip().startswith(mark):
                i += 1
            i = min(i + 1, n)
            kind = "code"
        elif sc and "/" + sc.group(1) not in line and _has_closing(lines, i, sc.group(1)):
            name = sc.group(1)
            close = re.compile(r"\{\{[<%]\s*/\s*" + re.escape(name) + r"\s*[>%]\}\}")
            while i < n and not close.search(lines[i]):
                i += 1
            i = min(i + 1, n)
            kind = "shortcode"
        else:
            while i < n and lines[i].strip():
                if i > start and (_FENCE.match(lines[i])):
                    break
                i += 1
            kind = "heading" if line.lstrip().startswith("#") else "text"
        blocks.append({"type": kind, "start": start, "end": i})
    for b in blocks:
        b["text"] = "\n".join(lines[b["start"]:b["end"]])
    return blocks


def _has_closing(lines: list[str], i: int, name: str) -> bool:
    close = re.compile(r"\{\{[<%]\s*/\s*" + re.escape(name) + r"\s*[>%]\}\}")
    return any(close.search(l) for l in lines[i:i + 400])


def replace_block(text: str, index: int, before: str, after: str) -> str:
    blocks = split_blocks(text)
    if index >= len(blocks) or blocks[index]["text"] != before:
        # The file changed under us: find the block by its text instead.
        matches = [k for k, b in enumerate(blocks) if b["text"] == before]
        if len(matches) != 1:
            raise ValueError("the block changed in the file since the page was loaded; reload")
        index = matches[0]
    lines = text.split("\n")
    b = blocks[index]
    new = after.strip("\n").split("\n") if after.strip() else []
    end = b["end"]
    if not new and end < len(lines) and not lines[end].strip():
        end += 1  # deleting a block: drop the blank line that followed it
    lines[b["start"]:end] = new
    return "\n".join(lines)


def locate(anchor: str, blocks: list[dict]) -> int | None:
    """Index of the block an item is attached to, following small changes."""
    if not anchor:
        return None
    for k, b in enumerate(blocks):
        if b["text"] == anchor:
            return k
    best, score = None, 0.0
    for k, b in enumerate(blocks):
        s = difflib.SequenceMatcher(None, anchor, b["text"], autojunk=False).quick_ratio()
        if s > score:
            s = difflib.SequenceMatcher(None, anchor, b["text"], autojunk=False).ratio()
            if s > score:
                best, score = k, s
    return best if score >= 0.5 else None


# ---------------------------------------------------------------- review file

def review_path(rel_path: str) -> Path:
    parts = Path(rel_path).parts  # content/<lang>/posts/<folder>/index.md
    lang, folder = parts[1], parts[-2]
    return REVIEW_DIR / lang / f"{folder}.json"


def load_review(rel_path: str, create: bool = True) -> dict | None:
    p = review_path(rel_path)
    if p.is_file():
        return json.loads(p.read_text(encoding="utf-8"))
    if not create:
        return None
    text = post_file(rel_path).read_text(encoding="utf-8")
    return {"file": rel_path, "baseline": text, "baselineAt": now(), "items": []}


def save_review(rel_path: str, data: dict) -> None:
    p = review_path(rel_path)
    p.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=p.parent, suffix=".tmp")
    with os.fdopen(fd, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
    os.replace(tmp, p)


def write_post(p: Path, text: str) -> None:
    fd, tmp = tempfile.mkstemp(dir=p.parent, suffix=".tmp")
    with os.fdopen(fd, "w", encoding="utf-8") as fh:
        fh.write(text)
    os.replace(tmp, p)


def next_id(data: dict, prefix: str) -> str:
    n = 0
    for it in data["items"]:
        m = re.match(r"[a-z](\d+)$", it["id"])
        if m:
            n = max(n, int(m.group(1)))
    return f"{prefix}{n + 1}"


def find_item(data: dict, item_id: str) -> dict:
    for it in data["items"]:
        if it["id"] == item_id:
            return it
    raise KeyError(item_id)


def word_diff(a: str, b: str) -> list[list]:
    """[[op, text], ...] with op in '=', '-', '+', word by word."""
    ta = re.findall(r"\s+|[^\s]+", a)
    tb = re.findall(r"\s+|[^\s]+", b)
    out = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, ta, tb, autojunk=False).get_opcodes():
        if op == "equal":
            out.append(["=", "".join(ta[i1:i2])])
        else:
            if i2 > i1:
                out.append(["-", "".join(ta[i1:i2])])
            if j2 > j1:
                out.append(["+", "".join(tb[j1:j2])])
    return out


def changes(baseline: str, current: str) -> list[dict]:
    """Block-level changes since the baseline, with a word diff for each."""
    a = [b["text"] for b in split_blocks(baseline)]
    b = [x["text"] for x in split_blocks(current)]
    res = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            continue
        old = "\n\n".join(a[i1:i2])
        new = "\n\n".join(b[j1:j2])
        res.append({"op": op, "block": j1, "diff": word_diff(old, new)})
    return res
