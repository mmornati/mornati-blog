#!/usr/bin/env python3
"""List the posts waiting to be published, with their date.

A post is waiting when its frontmatter `date` is in the future (Hugo builds with
`buildFuture=false`, so the hourly scheduled deploy publishes it once the date
passes) or, with ``--all``, when it is a draft.

By default the posts are read from ``origin/main`` after a ``git fetch``, so the
list shows what will really go out, whatever branch is checked out. Translations
are grouped by ``translationKey``; one line per article, with the date in Paris
time, how long until it goes out, the languages present and the title.

Checks run on every waiting article and are printed after the list:

* a language (en, fr, it) is missing,
* the languages of one article have different dates,
* the date's UTC offset is not the Paris one for that day (+01:00 / +02:00),
* two articles share the same slot,
* a post has no ``translationKey``.

``--prs`` adds the posts that open pull requests add or reschedule.

This module is also the one place that reads post dates: `next_scheduled_post.py`
(the scheduled-deploy check) imports `load_posts` from here. Standard library
only, so it runs in CI without installing anything.

    python3 scripts/scheduled_posts.py              # what is waiting on origin/main
    python3 scripts/scheduled_posts.py --local      # read the working tree instead
    python3 scripts/scheduled_posts.py --until 2027-01-01 --all --prs
    python3 scripts/scheduled_posts.py --json
"""

import argparse
import json
import re
import sys
from dataclasses import asdict, dataclass, field
from datetime import date, datetime, time, timezone
from pathlib import Path
from subprocess import DEVNULL, PIPE, CalledProcessError, run

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
LANGS = ("en", "it", "fr")
DISPLAY_LANGS = ("en", "fr", "it")
POST_RE = re.compile(r"^content/(en|it|fr)/posts/([^/]+)/index\.md$")
FM_RE = re.compile(r"^---\s*\n(.*?)\n---\s*\n", re.S)
DAYS = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")

try:
    from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
    try:
        PARIS = ZoneInfo("Europe/Paris")
    except ZoneInfoNotFoundError:
        PARIS = None
except ImportError:  # pragma: no cover - Python < 3.9
    PARIS = None


def parse_datetime(value: str):
    """Parse a frontmatter date (ISO-ish) as an aware datetime, UTC if naive."""
    value = value.strip()
    if value.endswith(("Z", "z")):
        value = value[:-1] + "+00:00"
    try:
        dt = datetime.fromisoformat(value)
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt


def unquote(value: str) -> str:
    """Unquote a one-line YAML scalar (enough for titles and keys)."""
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] == "'":
        return value[1:-1].replace("''", "'")
    if len(value) >= 2 and value[0] == value[-1] == '"':
        try:
            return json.loads(value)
        except ValueError:
            return value[1:-1].replace('\\"', '"')
    return value


@dataclass
class Post:
    lang: str
    folder: str
    path: str
    title: str = ""
    date_raw: str = ""
    date: datetime = None
    draft: bool = False
    translation_key: str = ""
    series: list = field(default_factory=list)
    source: str = ""  # "" for the base, "PR #123" for an open pull request

    @property
    def group_key(self) -> str:
        return self.translation_key or f"{self.lang}/{self.folder}"


def parse_post(path: str, text: str):
    """Build a Post from an index.md path and its text; None when unusable."""
    m = POST_RE.match(path)
    fm = FM_RE.match(text)
    if not m or not fm:
        return None
    post = Post(lang=m.group(1), folder=m.group(2), path=path)
    in_series = False
    for line in fm.group(1).splitlines():
        if in_series:
            if line.startswith("- "):
                post.series.append(unquote(line[2:]))
                continue
            in_series = False
        if line.startswith("title:"):
            post.title = unquote(line[6:])
        elif line.startswith("draft:"):
            post.draft = line[6:].strip().lower() == "true"
        elif line.startswith("date:"):
            post.date_raw = line[5:].strip().strip("'\"")
            post.date = parse_datetime(post.date_raw)
        elif line.startswith("translationKey:"):
            post.translation_key = unquote(line[15:])
        elif line.startswith("series:"):
            rest = line[7:].strip()
            if rest:
                post.series = [unquote(s) for s in rest.strip("[]").split(",") if s.strip()]
            else:
                in_series = True
    return post


def git(*args, check=True, **kw) -> str:
    return run(["git", *args], cwd=ROOT, check=check, text=True,
               stdout=PIPE, stderr=DEVNULL, **kw).stdout


def read_ref(ref: str, paths=None) -> dict:
    """{path: text} of the post index.md files at a git ref (one git call)."""
    if paths is None:
        listing = git("ls-tree", "-r", "--name-only", ref, "--", "content")
        paths = [p for p in listing.splitlines() if POST_RE.match(p)]
    paths = [p for p in paths if POST_RE.match(p)]
    if not paths:
        return {}
    out = run(["git", "cat-file", "--batch"], cwd=ROOT, check=True,
              input="".join(f"{ref}:{p}\n" for p in paths).encode(),
              stdout=PIPE, stderr=DEVNULL).stdout
    files, pos = {}, 0
    for p in paths:
        nl = out.index(b"\n", pos)
        header = out[pos:nl].split()
        pos = nl + 1
        if len(header) < 3 or header[1] != b"blob":  # "missing" (deleted)
            continue
        size = int(header[2])
        files[p] = out[pos:pos + size].decode("utf-8")
        pos += size + 1
    return files


def load_posts(ref=None) -> list:
    """Every post with a frontmatter, from the working tree or a git ref."""
    if ref is None:
        files = {}
        for lang in LANGS:
            for index in sorted((CONTENT / lang / "posts").glob("*/index.md")):
                files[index.relative_to(ROOT).as_posix()] = index.read_text(encoding="utf-8")
    else:
        files = read_ref(ref)
    return [p for p in (parse_post(path, text) for path, text in files.items()) if p]


def is_waiting(post: Post, now: datetime, include_drafts: bool) -> bool:
    if post.draft:
        return include_drafts
    return post.date is not None and post.date > now


def pr_posts(base: dict) -> list:
    """Posts that open pull requests add or change, read from their heads."""
    try:
        listing = run(["gh", "pr", "list", "--state", "open", "--limit", "100",
                       "--json", "number,files"], cwd=ROOT, check=True,
                      text=True, stdout=PIPE, stderr=PIPE).stdout
    except (OSError, CalledProcessError) as exc:
        print(f"warning: could not list open PRs with gh ({exc})", file=sys.stderr)
        return []
    posts = []
    for pr in json.loads(listing or "[]"):
        paths = [f["path"] for f in pr.get("files") or [] if POST_RE.match(f["path"])]
        if not paths:
            continue
        number = pr["number"]
        try:
            git("fetch", "-q", "origin", f"pull/{number}/head")
            sha = git("rev-parse", "FETCH_HEAD").strip()
        except CalledProcessError:
            print(f"warning: could not fetch PR #{number}", file=sys.stderr)
            continue
        for path, text in read_ref(sha, paths).items():
            post = parse_post(path, text)
            if not post:
                continue
            old = base.get(path)
            if old and (old.date, old.draft) == (post.date, post.draft):
                continue  # the PR touches the post but not its schedule
            post.source = f"PR #{number}"
            posts.append(post)
    return posts


def paris(dt: datetime) -> datetime:
    return dt.astimezone(PARIS) if PARIS else dt.astimezone(timezone.utc)


def fmt_when(dt: datetime) -> str:
    if dt is None:
        return "no date"
    local = paris(dt)
    return f"{DAYS[local.weekday()]} {local:%Y-%m-%d %H:%M}"


def fmt_in(dt: datetime, now: datetime) -> str:
    if dt is None:
        return ""
    secs = (dt - now).total_seconds()
    if secs <= 0:
        return "due"
    if secs < 3600:
        return f"in {int(secs // 60)} min"
    if secs < 86400:
        return f"in {int(secs // 3600)} h"
    return f"in {int(secs // 86400)} d"


def build_groups(posts: list) -> list:
    """One entry per article (translationKey + source), sorted by date."""
    groups = {}
    for p in posts:
        groups.setdefault((p.group_key, p.source), []).append(p)
    result = []
    for (key, source), members in groups.items():
        members.sort(key=lambda p: DISPLAY_LANGS.index(p.lang))
        dates = [p.date for p in members if p.date]
        title = next((p.title for p in members if p.lang == "en"), members[0].title)
        result.append({
            "key": key,
            "source": source,
            "date": min(dates) if dates else None,
            "draft": all(p.draft for p in members),
            "title": title,
            "series": members[0].series,
            "posts": members,
        })
    far = datetime.max.replace(tzinfo=timezone.utc)
    result.sort(key=lambda g: (g["date"] or far, g["source"], g["key"]))
    return result


def check_groups(groups: list) -> list:
    """Human-readable warnings about the waiting articles."""
    warnings = []
    slots = {}
    for g in groups:
        label = f"{g['key']}" + (f" ({g['source']})" if g["source"] else "")
        langs = {p.lang for p in g["posts"]}
        missing = [l for l in DISPLAY_LANGS if l not in langs]
        if missing:
            warnings.append(f"{label}: missing language(s) {', '.join(missing)}")
        if len({p.date for p in g["posts"]}) > 1:
            detail = ", ".join(f"{p.lang} {p.date_raw}" for p in g["posts"])
            warnings.append(f"{label}: languages have different dates ({detail})")
        for p in g["posts"]:
            if not p.translation_key:
                warnings.append(f"{p.path}: no translationKey, translations cannot be grouped")
            if p.date is None and not p.draft:
                warnings.append(f"{p.path}: date {p.date_raw!r} cannot be parsed")
            elif p.date is not None and PARIS and p.date.utcoffset() != paris(p.date).utcoffset():
                warnings.append(
                    f"{p.path}: date {p.date_raw} is not in Paris time, "
                    f"it goes out at {paris(p.date):%H:%M} Paris")
        if g["date"] and not g["draft"]:
            slots.setdefault(g["date"], []).append(label)
    for dt, labels in slots.items():
        if len(labels) > 1:
            warnings.append(f"{fmt_when(dt)}: {len(labels)} articles share the slot ({', '.join(labels)})")
    return warnings


def parse_until(value: str) -> datetime:
    dt = parse_datetime(value)
    if dt is None:
        raise argparse.ArgumentTypeError(f"not a date: {value}")
    if len(value.strip()) == 10:  # a bare day includes the whole day
        dt = datetime.combine(date.fromisoformat(value.strip()), time.max, PARIS or timezone.utc)
    return dt


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="List the posts waiting to be published.")
    src = ap.add_mutually_exclusive_group()
    src.add_argument("--ref", default="origin/main",
                     help="git ref to read the posts from (default: origin/main)")
    src.add_argument("--local", action="store_true",
                     help="read the working tree instead of a git ref")
    ap.add_argument("--no-fetch", action="store_true", help="do not git fetch the ref first")
    ap.add_argument("--all", action="store_true", help="include drafts")
    ap.add_argument("--until", type=parse_until, metavar="DATE",
                    help="stop at this date (YYYY-MM-DD or ISO datetime)")
    ap.add_argument("--prs", action="store_true",
                    help="add posts that open pull requests add or reschedule (needs gh)")
    ap.add_argument("--json", action="store_true", help="print JSON instead of a table")
    args = ap.parse_args(argv)

    ref = None if args.local else args.ref
    if ref and not args.no_fetch and ref.startswith("origin/"):
        try:
            git("fetch", "-q", "origin", ref.split("/", 1)[1])
        except CalledProcessError:
            print(f"warning: git fetch of {ref} failed, using the local copy", file=sys.stderr)

    now = datetime.now(timezone.utc)
    try:
        posts = load_posts(ref)
    except CalledProcessError:
        print(f"error: cannot read posts from {ref}", file=sys.stderr)
        return 1
    if args.prs:
        posts += pr_posts({p.path: p for p in posts})

    waiting = [p for p in posts if is_waiting(p, now, args.all)]
    if args.until:
        waiting = [p for p in waiting if p.date is None or p.date <= args.until]
    groups = build_groups(waiting)
    warnings = check_groups(groups)

    if args.json:
        out = {
            "source": ref or "working tree",
            "now": now.isoformat(),
            "articles": [{
                "key": g["key"],
                "source": g["source"] or None,
                "date": g["date"].isoformat() if g["date"] else None,
                "date_paris": paris(g["date"]).isoformat() if g["date"] else None,
                "draft": g["draft"],
                "title": g["title"],
                "series": g["series"],
                "posts": [{k: (v.isoformat() if isinstance(v, datetime) else v)
                           for k, v in asdict(p).items()} for p in g["posts"]],
            } for g in groups],
            "warnings": warnings,
        }
        print(json.dumps(out, ensure_ascii=False, indent=2))
        return 0

    n_posts = sum(len(g["posts"]) for g in groups)
    print(f"{len(groups)} article(s) waiting, {n_posts} file(s), read from {ref or 'the working tree'}"
          f"{' (Paris time)' if PARIS else ' (UTC)'}\n")
    for g in groups:
        langs = " ".join(l if any(p.lang == l for p in g["posts"]) else "--" for l in DISPLAY_LANGS)
        tags = []
        if g["draft"]:
            tags.append("DRAFT")
        if g["source"]:
            tags.append(g["source"])
        tag = f"[{', '.join(tags)}] " if tags else ""
        print(f"{fmt_when(g['date']):<20} {fmt_in(g['date'], now):>9}  {langs}  {tag}{g['title']}")
    if warnings:
        print(f"\n{len(warnings)} warning(s):")
        for w in warnings:
            print(f"  ! {w}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
