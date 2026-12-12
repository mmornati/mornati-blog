#!/usr/bin/env python3
"""Announce the articles a deploy added on Mastodon.

Usage: mastodon_post.py <old-urls.txt> <new-urls.txt>
       mastodon_post.py --new <old-urls.txt> <new-urls.txt>   (prints the articles to announce)
       mastodon_post.py --urls <article-url>...   (announces these articles)
       mastodon_post.py --check [article-url]   (checks the secrets, posts nothing)

Both files come from scripts/ci/sitemap_urls.sh, taken before and after the
deploy (the same pair indexnow.py uses). For every new English article URL:
(--urls skips the diff: the CircleCI scheduled publication computes it with
--new and hands the list to the mastodon-announce.yml GitHub workflow)

1. wait until the page answers 200 (Coolify pulls the `deploy` branch a bit
   after the push, and Mastodon builds the link card when the toot is posted);
2. read the article from the live page and ask Claude for a short toot;
3. post it, with the link appended by this script so it is always there.

One toot per article: the French and Italian versions are not announced.

Environment:
  MASTODON_TOKEN      access token with the write:statuses scope (required to post)
  MASTODON_INSTANCE   default https://mastodon.social
  ANTHROPIC_API_KEY   when missing or when Claude fails, the toot falls back to
                      the article title and description
  MASTODON_DRY_RUN=1  print the toots instead of posting them
  MASTODON_MAX_POSTS  safety cap per deploy (default 3): above it nothing is
                      posted, since that means the "before" list was empty or wrong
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
from html.parser import HTMLParser

HOST = "blog.mornati.net"
INSTANCE = os.environ.get("MASTODON_INSTANCE", "https://mastodon.social").rstrip("/")
MODEL = "claude-opus-5-5"
TOOT_LIMIT = 500
URL_WEIGHT = 23  # Mastodon counts every link as 23 characters
MAX_ARTICLE_CHARS = 60000
USER_AGENT = "mornati-blog-ci/1.0 (+https://blog.mornati.net/)"

SYSTEM_PROMPT = """You write the Mastodon post that announces a new article on Marco Mornati's personal tech blog (self-hosting, home automation, open source, AI tooling).

Read the article, then write the post in English, in the first person, as Marco:
- one or two short sentences that say what the article is about and why it is worth reading: the concrete problem, the result or the surprise. Be specific, use the article's own facts and numbers.
- no hype, no marketing words ("game-changer", "dive into", "unlock", "excited to share"), no emoji, no exclamation marks, no question to the reader.
- end with 2 to 4 hashtags in CamelCase on their own line, taken from the article's topics (for example #HomeAssistant #SelfHosting).
- do not write the link: it is added after your text.
- at most 380 characters in total, hashtags included.

Reply with the post text only, nothing before or after it."""


class ArticleParser(HTMLParser):
    """Collects the meta tags and the visible text of <article>."""

    SKIP = {"script", "style", "noscript", "svg", "nav", "aside", "footer", "button"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta = {}
        self.tags = []
        self.text = []
        self.article_depth = 0
        self.skip_depth = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            key = a.get("property") or a.get("name")
            if key == "article:tag":
                self.tags.append(a.get("content", ""))
            elif key and key not in self.meta:
                self.meta[key] = a.get("content", "")
            return
        if tag == "article":
            self.article_depth += 1
        elif self.article_depth and tag in self.SKIP:
            self.skip_depth += 1
        if self.article_depth and tag in {"p", "li", "h1", "h2", "h3", "h4", "pre", "tr", "br"}:
            self.text.append("\n")

    def handle_endtag(self, tag):
        if tag == "article" and self.article_depth:
            self.article_depth -= 1
        elif self.article_depth and tag in self.SKIP and self.skip_depth:
            self.skip_depth -= 1

    def handle_data(self, data):
        if self.article_depth and not self.skip_depth:
            self.text.append(data)

    def article_text(self):
        raw = "".join(self.text)
        lines = (re.sub(r"[ \t]+", " ", ln).strip() for ln in raw.splitlines())
        return "\n".join(ln for ln in lines if ln)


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


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", "replace")


def wait_for_live(url, timeout_s=900, step_s=20):
    """Return the page HTML once it is served, or None after timeout_s."""
    deadline = time.time() + timeout_s
    while True:
        try:
            body = fetch(url)
            # The 404 page is served with a 200 by some setups: check it is the real page.
            if f'property="og:url" content="{url}"' in body or f"property=og:url content={url}" in body:
                return body
            print(f"  {url}: served but not the article yet")
        except urllib.error.HTTPError as e:
            print(f"  {url}: HTTP {e.code}")
        except Exception as e:  # noqa: BLE001 - network hiccups are retried
            print(f"  {url}: {e}")
        if time.time() > deadline:
            return None
        time.sleep(step_s)


def parse_article(page):
    p = ArticleParser()
    p.feed(page)
    return {
        "type": p.meta.get("og:type", ""),
        "section": p.meta.get("article:section", ""),
        "title": html.unescape(p.meta.get("og:title", "")),
        "description": html.unescape(p.meta.get("og:description", "")),
        "tags": [t for t in p.tags if t],
        "text": p.article_text(),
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


def claude_toot(article, url):
    """Ask Claude for the toot body; None when it cannot be used."""
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("  ANTHROPIC_API_KEY not set: using the fallback text")
        return None
    try:
        import anthropic
    except ImportError:
        print("  anthropic SDK not installed: using the fallback text")
        return None

    text = article["text"]
    if len(text) > MAX_ARTICLE_CHARS:
        print(f"  article is {len(text)} chars; sending the first {MAX_ARTICLE_CHARS}")
        text = text[:MAX_ARTICLE_CHARS]
    user = (
        f"Title: {article['title']}\n"
        f"URL: {url}\n"
        f"Tags: {', '.join(article['tags'])}\n"
        f"Description: {article['description']}\n\n"
        f"<article>\n{text}\n</article>"
    )
    client = anthropic.Anthropic()
    try:
        resp = client.beta.messages.create(
            model=MODEL,
            max_tokens=4000,
            system=SYSTEM_PROMPT,
            output_config={"effort": "low"},
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
            messages=[{"role": "user", "content": user}],
        )
    except anthropic.APIStatusError as e:
        print(f"  Claude API error {e.status_code}: {e.message}")
        return None
    except anthropic.APIConnectionError as e:
        print(f"  Claude connection error: {e}")
        return None

    if resp.stop_reason != "end_turn":
        print(f"  Claude stopped with {resp.stop_reason}: using the fallback text")
        return None
    body = "".join(b.text for b in resp.content if b.type == "text").strip()
    body = re.sub(r"https?://\S+", "", body).strip()  # the link is ours to add
    if not body:
        return None
    if toot_weight(f"{body}\n\n{url}") > TOOT_LIMIT:
        print(f"  Claude's text is too long ({len(body)} chars): using the fallback text")
        return None
    return body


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
    """--check: validate the token, then write (not post) the toot for an article."""
    ok = check_token()
    if not url:
        feed = fetch(f"https://{HOST}/rss.xml")
        links = re.findall(r"<link>(https://[^<]+/)</link>", feed)
        url = next((u for u in links if u != f"https://{HOST}/"), None)
    print(f"Sample article: {url}")
    article = parse_article(fetch(url))
    body = claude_toot(article, url)
    if body is None:
        print("Claude: no usable text (see above)")
        ok = False
        body = fallback_toot(article)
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
        body = claude_toot(article, url) or fallback_toot(article)
        status = f"{body}\n\n{url}"
        print("  ---\n" + "\n".join("  " + ln for ln in status.splitlines()) + "\n  ---")
        if dry:
            print("  dry run: not posted")
        elif not post_toot(status, url):
            ok = False
    return 0 if ok else 1


def main(argv):
    if len(argv) >= 2 and argv[1] == "--check":
        return check(argv[2] if len(argv) > 2 else None)
    if len(argv) >= 2 and argv[1] == "--urls":
        urls = candidate_urls(set(argv[2:]))
        ignored = sorted(set(argv[2:]) - set(urls))
        if ignored:
            print("Not English article URLs, ignored: " + " ".join(ignored))
        return announce(urls)
    if len(argv) == 4 and argv[1] == "--new":
        for url in candidate_urls(read_urls(argv[3]) - read_urls(argv[2])):
            print(url)
        return 0
    if len(argv) != 3:
        print("\n".join(__doc__.strip().splitlines()[2:6]), file=sys.stderr)
        return 2
    old, new = read_urls(argv[1]), read_urls(argv[2])
    urls = candidate_urls(new - old)
    print(f"old={len(old)} new={len(new)} candidate pages={len(urls)}")
    return announce(urls)


if __name__ == "__main__":
    sys.exit(main(sys.argv))
