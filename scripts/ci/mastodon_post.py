#!/usr/bin/env python3
"""Announce the articles a deploy added on Mastodon.

Usage: mastodon_post.py <old-urls.txt> <new-urls.txt>
       mastodon_post.py --new <old-urls.txt> <new-urls.txt>   (prints the articles to announce)
       mastodon_post.py --urls <article-url>...   (announces these articles)
       mastodon_post.py --check [article-url]   (checks the token and prints a toot, posts nothing)
       mastodon_post.py --lint   (checks the messages written in the posts, needs no network)

Both files come from scripts/ci/sitemap_urls.sh, taken before and after the
deploy (the same pair indexnow.py uses). For every new English article URL:
(--urls skips the diff: the CircleCI scheduled publication computes it with
--new and hands the list to the mastodon-announce.yml GitHub workflow)

1. wait until the page answers 200, several times in a row (Coolify pulls the `deploy` branch a bit
   after the push, and Mastodon builds the link card when the toot is posted);
2. take the message written with the article: the `mastodon` field in the front
   matter of the English post, read from the checkout;
3. post it, with the link appended by this script so it is always there.

The message is reviewed with the article, in its pull request:

    mastodon: |-
      One or two sentences on what the article brings.

      #HomeAssistant #SelfHosting

A post without a message is announced with its title and description.
One toot per article: the French and Italian versions are not announced.
A new page whose post is dated more than MASTODON_MAX_AGE_DAYS ago is not announced
either: it is a translation added to an old article, not a new one. --urls skips this
check, so an article a deploy missed can still be announced by hand.

Environment:
  MASTODON_TOKEN      access token with the write:statuses scope (required to post)
  MASTODON_INSTANCE   default https://mastodon.social
  MASTODON_DRY_RUN=1  print the toots instead of posting them
  MASTODON_MAX_POSTS  safety cap per deploy (default 3): above it nothing is
                      posted, since that means the "before" list was empty or wrong
  MASTODON_MAX_AGE_DAYS  oldest post announced by a deploy (default 14)
"""
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from scheduled_posts import FM_RE, ROOT, parse_post, unquote  # noqa: E402

HOST = "blog.mornati.net"
INSTANCE = os.environ.get("MASTODON_INSTANCE", "https://mastodon.social").rstrip("/")
TOOT_LIMIT = 500
URL_WEIGHT = 23  # Mastodon counts every link as 23 characters
MAX_HASHTAGS = 4
USER_AGENT = "mornati-blog-ci/1.0 (+https://blog.mornati.net/)"

class MetaParser(HTMLParser):
    """Collects the meta tags of a page."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta = {}
        self.tags = []

    def handle_starttag(self, tag, attrs):
        if tag != "meta":
            return
        a = dict(attrs)
        key = a.get("property") or a.get("name")
        if key == "article:tag":
            self.tags.append(a.get("content", ""))
        elif key and key not in self.meta:
            self.meta[key] = a.get("content", "")


def front_message(text):
    """The `mastodon` block of a post's front matter; None when the field is absent.

    Only the `|-` block form is read (no YAML library on the runner); any other
    form gives "", which --lint reports.
    """
    fm = FM_RE.match(text)
    if not fm or not re.search(r"^mastodon:", fm.group(1), re.M):
        return None
    m = re.search(r"^mastodon: *\|-?[ \t]*\n((?:(?:  .*|[ \t]*)(?:\n|\Z))+)", fm.group(1), re.M)
    if not m:
        return ""
    return "\n".join(ln[2:].rstrip() for ln in m.group(1).splitlines()).strip()


def english_posts():
    """(path, slug, post, message) of every English post in the checkout."""
    for index in sorted((ROOT / "content/en/posts").glob("*/index.md")):
        path, text = index.relative_to(ROOT).as_posix(), index.read_text(encoding="utf-8")
        post = parse_post(path, text)
        if post:
            slug = re.search(r"^slug: *(.+)$", FM_RE.match(text).group(1), re.M)
            yield path, unquote(slug.group(1)) if slug else post.folder, post, front_message(text)


def written_toot(url):
    """The message written for this article URL, or None when it cannot be used."""
    wanted = url.rstrip("/").rsplit("/", 1)[-1]
    for path, slug, _, message in english_posts():
        if slug != wanted:
            continue
        problems = message_problems(message) if message is not None else ["no `mastodon` message"]
        if problems:
            print(f"  {path}: {'; '.join(problems)}: using the title and description")
            return None
        return message
    print(f"  no post with the slug {wanted}: using the title and description")
    return None


def read_urls(path):
    if not os.path.exists(path):
        return set()
    with open(path) as f:
        return {ln.strip() for ln in f if ln.strip()}


def candidate_urls(delta):
    """English pages that look like posts: https://HOST/<slug>/ (one path segment)."""
    pattern = re.compile(rf"^https://{re.escape(HOST)}/([^/]+)/$")
    out = []
    for url in sorted(delta):
        m = pattern.match(url)
        if m and m.group(1) not in {"fr", "it", "en"}:
            out.append(url)
    return out


def recent_urls(urls, now=None):
    """The URLs without the posts dated too long ago (translations of old articles)."""
    days = int(os.environ.get("MASTODON_MAX_AGE_DAYS", "14"))
    limit = (now or datetime.now(timezone.utc)) - timedelta(days=days)
    dates = {slug: post.date for _, slug, post, _ in english_posts()}
    out = []
    for url in urls:
        date = dates.get(url.rstrip("/").rsplit("/", 1)[-1])
        if date and date < limit:
            # On stderr: announce_dispatch.sh reads the URLs of --new on stdout.
            print(f"{url}: dated {date:%Y-%m-%d}, more than {days} days ago: not announced", file=sys.stderr)
        else:
            out.append(url)
    return out


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", "replace")


def served(url):
    """The page HTML when the article and its cover are both served, else None."""
    try:
        body = fetch(url)
        # The 404 page is served with a 200 by some setups: check it is the real page.
        if f'property="og:url" content="{url}"' not in body and f"property=og:url content={url}" not in body:
            print(f"  {url}: served but not the article yet")
            return None
        cover = parse_article(body)["image"]
        if cover:
            req = urllib.request.Request(cover, headers={"User-Agent": USER_AGENT})
            urllib.request.urlopen(req, timeout=30).close()
        return body
    except urllib.error.HTTPError as e:
        print(f"  {e.url}: HTTP {e.code}")
    except Exception as e:  # noqa: BLE001 - network hiccups are retried
        print(f"  {url}: {e}")
    return None


def wait_for_live(url, timeout_s=900, step_s=20, stable=5, stable_step_s=8):
    """Return the page HTML once it is served steadily, or None after timeout_s.

    While Coolify swaps the containers, the old one (404) and the new one (200) answer
    in turn for a few seconds. Mastodon reads the page once, right after the toot, and a
    404 leaves the toot without its link card: wait for `stable` good answers in a row.
    """
    deadline = time.time() + timeout_s
    good = 0
    while True:
        body = served(url)
        good = good + 1 if body else 0
        if good >= stable:
            return body
        if time.time() > deadline:
            return None
        time.sleep(stable_step_s if good else step_s)


def parse_article(page):
    p = MetaParser()
    p.feed(page)
    return {
        "type": p.meta.get("og:type", ""),
        "section": p.meta.get("article:section", ""),
        "title": html.unescape(p.meta.get("og:title", "")),
        "description": html.unescape(p.meta.get("og:description", "")),
        "tags": [t for t in p.tags if t],
        "image": p.meta.get("og:image", ""),
    }


def toot_weight(text):
    """Length as Mastodon counts it: every URL weighs URL_WEIGHT characters."""
    return len(re.sub(r"https?://\S+", "x" * URL_WEIGHT, text))


def hashtags(tags, limit=3):
    out = []
    for t in tags[:limit]:
        tag = "".join(part[:1].upper() + part[1:] for part in re.split(r"[^0-9A-Za-z]+", t) if part)
        if tag:
            out.append("#" + tag)
    return " ".join(out)


def fallback_toot(article):
    desc = article["description"]
    first = re.split(r"(?<=[.!?])\s", desc, maxsplit=1)[0] if desc else ""
    body = f"New on the blog: {article['title']}"
    if first:
        body += f"\n\n{first}"
    tags = hashtags(article["tags"])
    return body + (f"\n\n{tags}" if tags else "")


def message_problems(message):
    """What prevents a written message from being posted as it is."""
    if not message:
        return ["the `mastodon` field must be a `|-` block with some text"]
    out = []
    if re.search(r"https?://", message):
        out.append("contains a link (it is added when posting)")
    weight = toot_weight(message) + 2 + URL_WEIGHT
    if weight > TOOT_LIMIT:
        out.append(f"{weight} characters with the link, the limit is {TOOT_LIMIT}")
    return out


def lint():
    """--lint: every waiting post has a message, and every message can be posted."""
    now, errors, count = datetime.now(timezone.utc), [], 0
    for path, _, post, message in english_posts():
        if message is None:
            if not post.draft and post.date and post.date > now:
                errors.append(f"{path}: waiting to be published without a `mastodon` message")
            continue
        count += 1
        problems = message_problems(message)
        tags = re.findall(r"(?<!\S)#\w+", message)
        if message and not 1 <= len(tags) <= MAX_HASHTAGS:
            problems.append(f"{len(tags)} hashtags, expected 1 to {MAX_HASHTAGS}")
        errors += [f"{path}: {p}" for p in problems]
    for e in errors:
        print(f"::error::{e}" if os.environ.get("GITHUB_ACTIONS") else e)
    print(f"{count} Mastodon message(s) checked, {len(errors)} problem(s)")
    return 1 if errors else 0


def post_toot(status, url):
    token = os.environ.get("MASTODON_TOKEN")
    if not token:
        print("  MASTODON_TOKEN not set: cannot post")
        return False
    data = json.dumps({"status": status, "visibility": "public", "language": "en"}).encode()
    req = urllib.request.Request(
        f"{INSTANCE}/api/v1/statuses",
        data=data,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": USER_AGENT,
            # Mastodon drops a repeat of the same key for an hour: a re-run of the job
            # right after a success does not post twice.
            "Idempotency-Key": hashlib.sha256(url.encode()).hexdigest(),
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            out = json.loads(resp.read())
            print(f"  posted: {out.get('url')}")
            return True
    except urllib.error.HTTPError as e:
        print(f"  Mastodon HTTP {e.code}: {e.read().decode()[:500]}")
        return False


def check_token():
    """Check MASTODON_TOKEN without posting anything.

    The token only has write:statuses, so verify_credentials answers 403 (outside the
    authorized scopes) for a valid token and 401 for an unknown or revoked one.
    """
    token = os.environ.get("MASTODON_TOKEN")
    if not token:
        print("MASTODON_TOKEN: not set")
        return False
    req = urllib.request.Request(
        f"{INSTANCE}/api/v1/accounts/verify_credentials",
        headers={"Authorization": f"Bearer {token}", "User-Agent": USER_AGENT},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            acct = json.loads(resp.read()).get("acct")
            print(f"MASTODON_TOKEN: valid for @{acct} (it can also read the profile: write:statuses alone is enough)")
            return True
    except urllib.error.HTTPError as e:
        if e.code == 403:
            print("MASTODON_TOKEN: valid, limited to its scopes as expected")
            return True
        print(f"MASTODON_TOKEN: rejected, HTTP {e.code}: {e.read().decode()[:300]}")
        return False


def check(url=None):
    """--check: validate the token, then print (not post) the toot of an article."""
    ok = check_token()
    if not url:
        feed = fetch(f"https://{HOST}/rss.xml")
        links = re.findall(r"<link>(https://[^<]+/)</link>", feed)
        url = next((u for u in links if u != f"https://{HOST}/"), None)
    print(f"Sample article: {url}")
    article = parse_article(fetch(url))
    body = written_toot(url) or fallback_toot(article)
    status = f"{body}\n\n{url}"
    print(f"Toot ({toot_weight(status)}/{TOOT_LIMIT} chars), not posted:\n---\n{status}\n---")
    return 0 if ok else 1


def announce(urls):
    """Post one toot per article URL; returns the exit code."""
    if not urls:
        print("No new article in this deploy; nothing to announce")
        return 0
    cap = int(os.environ.get("MASTODON_MAX_POSTS", "3"))
    if len(urls) > cap:
        print(f"{len(urls)} new pages is more than the cap of {cap}: not posting anything")
        for u in urls:
            print(f"  {u}")
        return 0

    dry = os.environ.get("MASTODON_DRY_RUN") == "1"
    ok = True
    for url in urls:
        print(f"- {url}")
        page = wait_for_live(url)
        if page is None:
            print("  never came online: skipped")
            ok = False
            continue
        article = parse_article(page)
        if article["type"] != "article" or article["section"] != "posts":
            print(f"  not a post (og:type={article['type']}, section={article['section']}): skipped")
            continue
        body = written_toot(url) or fallback_toot(article)
        status = f"{body}\n\n{url}"
        print("  ---\n" + "\n".join("  " + ln for ln in status.splitlines()) + "\n  ---")
        if dry:
            print("  dry run: not posted")
        elif not post_toot(status, url):
            ok = False
    return 0 if ok else 1


def main(argv):
    if argv[1:] == ["--lint"]:
        return lint()
    if len(argv) >= 2 and argv[1] == "--check":
        return check(argv[2] if len(argv) > 2 else None)
    if len(argv) >= 2 and argv[1] == "--urls":
        urls = candidate_urls(set(argv[2:]))
        ignored = sorted(set(argv[2:]) - set(urls))
        if ignored:
            print("Not English article URLs, ignored: " + " ".join(ignored))
        return announce(urls)
    if len(argv) == 4 and argv[1] == "--new":
        for url in recent_urls(candidate_urls(read_urls(argv[3]) - read_urls(argv[2]))):
            print(url)
        return 0
    if len(argv) != 3:
        print("\n".join(__doc__.strip().splitlines()[2:7]), file=sys.stderr)
        return 2
    old, new = read_urls(argv[1]), read_urls(argv[2])
    urls = recent_urls(candidate_urls(new - old))
    print(f"old={len(old)} new={len(new)} candidate pages={len(urls)}")
    return announce(urls)


if __name__ == "__main__":
    sys.exit(main(sys.argv))
