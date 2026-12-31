#!/usr/bin/env python3
"""Tests which articles a deploy announces (scripts/ci/mastodon_post.py). No network."""
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mastodon_post as mp  # noqa: E402

posts = [(slug, post.date) for _, slug, post, _ in mp.english_posts() if post.date]
slug, date = max(posts, key=lambda p: p[1])
old_slug, _ = min(posts, key=lambda p: p[1])
url, old = (f"https://{mp.HOST}/{s}/" for s in (slug, old_slug))
page = f"https://{mp.HOST}/not-a-post/"

assert all(d.tzinfo for _, d in posts), "every date must be timezone-aware"
# Published now, or a few days late: announced. The old post is not, whatever the day.
for late in (0, 3):
    assert mp.recent_urls([old, url], date + timedelta(days=late)) == [url]
# The same post, once its publication is far behind: a page that comes back is not news.
assert mp.recent_urls([url], date + timedelta(days=30)) == []
# Pages that are not posts keep going to announce(), which checks og:type.
assert mp.recent_urls([page], datetime.now(timezone.utc)) == [page]
print("mastodon: recent articles announced, old ones skipped")
