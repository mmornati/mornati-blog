#!/usr/bin/env python3
"""Checks of docker/listmonk/digest.py that need no network: due time, week window, escaping, no double send."""
import os
import re
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "docker/listmonk"))
import digest  # noqa: E402

TZ = ZoneInfo("Europe/Paris")
at = lambda s: datetime.fromisoformat(s).replace(tzinfo=TZ)  # noqa: E731

for now, due in [("2026-12-28T07:00", "2026-12-28T07:00"), ("2026-12-28T06:59", "2026-12-21T07:00"),
                 ("2026-12-31T12:00", "2026-12-28T07:00"), ("2027-03-29T07:15", "2027-03-29T07:00")]:
    assert digest.last_due(at(now), 0, 7) == at(due), now

ROOT = Path(__file__).resolve().parents[2]
colours = dict(re.findall(r"--hl-(\w+): (#\w+);", (ROOT / "assets/css/custom.css").read_text()))
topics = dict(re.findall(r"^([\w-]+): (\w+)$", (ROOT / "data/topics.yaml").read_text(), re.M))
for slug, hl in topics.items():
    assert digest.HIGHLIGHTS.get(slug, digest.OTHER_HIGHLIGHT) == colours[hl], f"{slug}: not the colour of the blog"
template = (ROOT / "docker/listmonk/template.html").read_text()
assert not re.search(r"<img|<link|@import|@font-face|url\(", template), "the e-mail must load nothing when it is opened"

assert digest.parse_lists("en=3, fr=4") == {"en": 3, "fr": 4}
for bad in ("de=1", "en", "en=x"):
    try:
        digest.parse_lists(bad)
    except ValueError:
        continue
    raise AssertionError(f"accepted {bad}")


def item(title, date):
    return (f"<item><title>{title}</title><link>https://blog.mornati.net/x/</link><pubDate>{date}</pubDate>"
            f"<category domain=\"https://blog.mornati.net/fr/categories/devops/\">Ops &amp;amp; {{{{ c }}}}</category>"
            f"<description>L&amp;rsquo;été {{{{ .Name }}}}</description></item>")


FEED = "<rss><channel>" + "".join([
    item("too new", "Mon, 28 Dec 2026 07:00:00 +0100"), item("last {{ x }} &lt;b&gt;", "Mon, 28 Dec 2026 06:59:00 +0100"),
    item("first", "Mon, 21 Dec 2026 07:00:00 +0100"), item("too old", "Mon, 21 Dec 2026 06:59:00 +0100"),
]) + "</channel></rss>"


class FakeListmonk:
    def __init__(self):
        self.campaigns, self.started = [], []

    def find(self, name):
        return next((c for c in self.campaigns if c["name"] == name), None)

    def create(self, **fields):
        self.campaigns.append({"id": len(self.campaigns) + 1, "status": "draft", **fields})
        return self.campaigns[-1]

    def start(self, campaign_id):
        self.started.append(campaign_id)
        self.campaigns[campaign_id - 1]["status"] = "running"


os.environ.pop("DIGEST_TEMPLATE_ID", None)
digest.fetch = lambda url: FEED.encode()
api, due = FakeListmonk(), at("2026-12-28T07:00")
digest.digest("fr", 4, due, TZ, api, send=False)
assert not api.started
for _ in range(2):  # a draft is started, then never touched again
    digest.digest("fr", 4, due, TZ, api, send=True)
assert len(api.campaigns) == 1 and api.started == [1]
c = api.campaigns[0]
assert c["subject"] == 'last {{ "{{" }} x }} <b> (et 1 de plus)', c["subject"]
assert "too new" not in c["body"] and "too old" not in c["body"] and "first" in c["body"]
assert c["body"].count("{{") == 1 and "{{ UnsubscribeURL }}" in c["body"] and "<b>" not in c["body"]
assert "L’été" in c["body"]
assert "#ff9fc4" in c["body"] and "Ops &amp;" in c["body"]
assert not re.search(r"<img|url\(", c["body"])
digest.digest("fr", 4, at("2027-01-11T07:00"), TZ, api, send=True)
assert len(api.campaigns) == 1, "an empty week must create nothing"
print("newsletter digest: ok")
