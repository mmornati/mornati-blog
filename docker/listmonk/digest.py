#!/usr/bin/env python3
"""Send the weekly digest of the blog: one Listmonk campaign per language, built from its RSS feed.

Usage: digest.py                    create (and send, see DIGEST_SEND) the digest that is due
       digest.py --dry-run          print the digests, call nothing but the feeds
       digest.py --lang fr          one language only
       digest.py --force            also when the last due time is more than DIGEST_MAX_LATE_HOURS ago

It is meant to run every hour. A digest is due every DIGEST_WEEKDAY at DIGEST_HOUR (blog time) and covers
the seven days before that moment. The campaign name carries the due date, so a digest that already exists
is never created twice, and a run that failed (feed or Listmonk down) is caught up by the next one, for
DIGEST_MAX_LATE_HOURS. A week without a new article sends nothing. Standard library only.

Environment:
  LISTMONK_URL           default http://listmonk:9000
  LISTMONK_API_USER, LISTMONK_API_TOKEN   an API user of Listmonk (README.md, step 4)
  DIGEST_LISTS           numeric list ids by language: en=3,fr=4,it=5 (a language left out is skipped)
  DIGEST_TEMPLATE_ID     campaign template (template.html); Listmonk's default one when empty
  DIGEST_SEND            true: start the campaigns. Anything else: leave them as drafts to review
  DIGEST_WEEKDAY         0 (Monday, default) to 6
  DIGEST_HOUR            default 7
  DIGEST_MAX_LATE_HOURS  default 24
  DIGEST_TZ              default Europe/Paris
  BLOG_URL               default https://blog.mornati.net
"""
import argparse
import html
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta
from email.utils import parsedate_to_datetime
from zoneinfo import ZoneInfo

USER_AGENT = "mornati-blog-digest/1.0 (+https://blog.mornati.net/)"
TAG = "blog-digest"
FEEDS = {"en": "/rss.xml", "fr": "/fr/rss.xml", "it": "/it/rss.xml"}
SUMMARY_MAX = 320

TEXT = {
    "en": {
        "intro": "The articles published on the blog this past week.",
        "more": " (and {n} more)",
        "read": "Read the article",
        "why": "You receive this e-mail because you subscribed on blog.mornati.net.",
        "unsubscribe": "Unsubscribe",
        "months": "January February March April May June July August September October November December".split(),
    },
    "fr": {
        "intro": "Les articles publiés sur le blog la semaine passée.",
        "more": " (et {n} de plus)",
        "read": "Lire l'article",
        "why": "Vous recevez cet e-mail car vous avez demandé cet abonnement sur blog.mornati.net.",
        "unsubscribe": "Se désinscrire",
        "months": "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(),
    },
    "it": {
        "intro": "Gli articoli pubblicati sul blog la settimana passata.",
        "more": " (e altri {n})",
        "read": "Leggi l'articolo",
        "why": "Ricevi questa e-mail perché hai richiesto l'iscrizione su blog.mornati.net.",
        "unsubscribe": "Annulla l'iscrizione",
        "months": "gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre".split(),
    },
}


def env(name, default=""):
    return os.environ.get(name, "").strip() or default


def last_due(now, weekday, hour):
    """The latest weekday/hour at or before now, in now's time zone."""
    due = (now - timedelta(days=(now.weekday() - weekday) % 7)).replace(hour=hour, minute=0, second=0, microsecond=0)
    return due if due <= now else due - timedelta(days=7)


def plain(text):
    """Feed summary (HTML) to one line of text, cut at a word."""
    text = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", text or ""))).strip()
    if len(text) > SUMMARY_MAX:
        text = text[:SUMMARY_MAX].rsplit(" ", 1)[0].rstrip(" ,;:.") + "…"
    return text


def parse_feed(xml, tz):
    posts = []
    for item in ET.fromstring(xml).iter("item"):
        posts.append({
            "title": (item.findtext("title") or "").strip(),
            "link": (item.findtext("link") or "").strip(),
            "summary": plain(item.findtext("description")),
            "date": parsedate_to_datetime(item.findtext("pubDate")).astimezone(tz),
        })
    return sorted(posts, key=lambda p: p["date"], reverse=True)


def go_text(text):
    """Listmonk runs subject and bodies through Go templates: keep a literal {{ literal."""
    return text.replace("{{", '{{ "{{" }}')


def go_html(text):
    return html.escape(text).replace("{", "&#123;").replace("}", "&#125;")


def render(lang, posts):
    """(subject, html body, text body) of one digest."""
    t = TEXT[lang]
    subject = posts[0]["title"] + (t["more"].format(n=len(posts) - 1) if len(posts) > 1 else "")
    rows, lines = [], [t["intro"], ""]
    for p in posts:
        day = f"{p['date'].day} {t['months'][p['date'].month - 1]}"
        link = go_html(p["link"])
        rows.append(
            f'<p style="margin:28px 0 2px;font-family:monospace;font-size:13px;color:#4c5260">{day}</p>\n'
            f'<h2 style="margin:0 0 6px;font-size:20px;line-height:1.3"><a href="{link}" style="color:#15171c">{go_html(p["title"])}</a></h2>\n'
            f'<p style="margin:0 0 6px">{go_html(p["summary"])}</p>\n'
            f'<p style="margin:0"><a href="{link}" style="color:#2b46d6">{go_html(t["read"])}</a></p>')
        lines += [f"{day}: {go_text(p['title'])}", go_text(p["summary"]), go_text(p["link"]), ""]
    foot = (f'<p style="margin:36px 0 0;padding-top:14px;border-top:1px dashed #d3dbe6;font-size:13px;color:#4c5260">'
            f'{go_html(t["why"])} <a href="{{{{ UnsubscribeURL }}}}" style="color:#4c5260">{go_html(t["unsubscribe"])}</a></p>')
    body = f'<div lang="{lang}">\n<p style="margin:0">{go_html(t["intro"])}</p>\n' + "\n".join(rows) + f"\n{foot}\n</div>"
    lines += [t["why"], f"{t['unsubscribe']}: {{{{ UnsubscribeURL }}}}"]
    return go_text(subject), body, "\n".join(lines)


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


class Listmonk:
    def __init__(self, url, user, token):
        self.url = url.rstrip("/")
        self.auth = f"token {user}:{token}"

    def call(self, method, path, payload=None):
        req = urllib.request.Request(
            self.url + path, method=method,
            data=None if payload is None else json.dumps(payload).encode(),
            headers={"Authorization": self.auth, "Content-Type": "application/json", "User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.load(resp)["data"]
        except urllib.error.HTTPError as e:
            raise RuntimeError(f"{method} {path}: HTTP {e.code} {e.read(300).decode('utf-8', 'replace')}") from None

    def find(self, name):
        query = urllib.parse.urlencode({"tag": TAG, "per_page": "all", "no_body": "true"})
        for c in self.call("GET", f"/api/campaigns?{query}")["results"] or []:
            if c["name"] == name:
                return c
        return None

    def create(self, **fields):
        return self.call("POST", "/api/campaigns", fields)

    def start(self, campaign_id):
        self.call("PUT", f"/api/campaigns/{campaign_id}/status", {"status": "running"})


def parse_lists(value):
    out = {}
    for part in filter(None, (p.strip() for p in value.split(","))):
        lang, _, list_id = part.partition("=")
        if lang.strip() not in FEEDS or not list_id.strip().isdigit():
            raise ValueError(f"DIGEST_LISTS: cannot read {part!r}, expected for example en=3,fr=4,it=5")
        out[lang.strip()] = int(list_id)
    return out


def digest(lang, list_id, due, tz, api, send):
    """Handle one language; api is None for a dry run."""
    name = f"digest-{lang}-{due:%Y-%m-%d}"
    campaign = api.find(name) if api else None
    if campaign and campaign["status"] != "draft":
        print(f"{name}: already {campaign['status']}")
        return
    if not campaign:
        start = (due.replace(tzinfo=None) - timedelta(days=7)).replace(tzinfo=tz)
        feed = parse_feed(fetch(env("BLOG_URL", "https://blog.mornati.net").rstrip("/") + FEEDS[lang]), tz)
        posts = [p for p in feed if start <= p["date"] < due]
        if feed and feed[-1]["date"] >= start:
            print(f"{name}: warning, the feed does not reach back a full week, older articles may be missing")
        if not posts:
            print(f"{name}: no article in the week, nothing to send")
            return
        subject, body, alt = render(lang, posts)
        if not api:
            print(f"===== {name}\nSubject: {subject}\n\n{alt}\n")
            return
        fields = {"name": name, "subject": subject, "lists": [list_id], "type": "regular", "content_type": "html",
                  "body": body, "altbody": alt, "messenger": "email", "tags": [TAG]}
        if env("DIGEST_TEMPLATE_ID"):
            fields["template_id"] = int(env("DIGEST_TEMPLATE_ID"))
        campaign = api.create(**fields)
        print(f"{name}: campaign {campaign['id']} created with {len(posts)} article(s)")
    if send:
        api.start(campaign["id"])
        print(f"{name}: campaign {campaign['id']} started")
    else:
        print(f"{name}: campaign {campaign['id']} is a draft, waiting for a review (DIGEST_SEND is not true)")


def main():
    ap = argparse.ArgumentParser(description="Weekly digest of the blog, through Listmonk")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--lang", choices=sorted(FEEDS))
    args = ap.parse_args()

    tz = ZoneInfo(env("DIGEST_TZ", "Europe/Paris"))
    now = datetime.now(tz)
    due = last_due(now, int(env("DIGEST_WEEKDAY", "0")), int(env("DIGEST_HOUR", "7")))
    if not (args.force or args.dry_run) and now - due > timedelta(hours=int(env("DIGEST_MAX_LATE_HOURS", "24"))):
        print(f"nothing due (last digest time: {due:%Y-%m-%d %H:%M})")
        return 0

    lists, api = dict.fromkeys(FEEDS, 0), None
    if not args.dry_run:
        user, token, lists = env("LISTMONK_API_USER"), env("LISTMONK_API_TOKEN"), parse_lists(env("DIGEST_LISTS"))
        if not (user and token and lists):
            print("not configured yet: set LISTMONK_API_USER, LISTMONK_API_TOKEN and DIGEST_LISTS")
            return 0
        api = Listmonk(env("LISTMONK_URL", "http://listmonk:9000"), user, token)

    failed = False
    for lang, list_id in lists.items():
        if args.lang in (None, lang):
            try:
                digest(lang, list_id, due, tz, api, env("DIGEST_SEND").lower() == "true")
            except Exception as e:  # noqa: BLE001 - one language must not stop the others; the next run retries
                failed = True
                print(f"digest-{lang}: {e}", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
