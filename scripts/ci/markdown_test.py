#!/usr/bin/env python3
"""The Markdown versions and llms.txt, checked after a build: python3 scripts/ci/markdown_test.py [public]"""

import re
import sys
from pathlib import Path

public = Path(sys.argv[1] if len(sys.argv) > 1 else "public")
SITE = "https://blog.mornati.net/"
pages = [p for p in public.rglob("*.md") if p.name != "system-one-benchmark.md"]
errors = []

if len(pages) < 400:
    errors.append(f"only {len(pages)} Markdown pages")
for page in pages:
    text, name = page.read_text(encoding="utf-8"), page.relative_to(public).as_posix()
    folder = page.with_suffix("")
    if page.name == "index.md":
        errors.append(f"{name}: not moved (scripts/markdown_pages.py)")
        continue
    if not (folder / "index.html").is_file():
        errors.append(f"{name}: no page next to it")
    elif f"/{name}" not in (folder / "index.html").read_text(encoding="utf-8"):
        errors.append(f"{name}: its page does not link to it")
    if not text.startswith("---\ntitle: ") or f"\nurl: {SITE}{name[:-3]}/\n" not in text.replace(f"{name[:-3]}\n", f"{name[:-3]}/\n"):
        errors.append(f"{name}: front matter")
    if "__hugo_ctx" in text or "HAHAHUGO" in text:
        errors.append(f"{name}: Hugo marker left in the text")
    for link in re.findall(r"!\[[^\]\n]*\]\((?!https?:)([^)\n]*)\)", text):
        errors.append(f"{name}: image without a full address: {link}")
    if "hunt" in name:
        errors.append(f"{name}: the hunt's pages must stay out of the Markdown versions")

for lang in ("", "fr/", "it/"):
    text = (public / lang / "llms.txt").read_text(encoding="utf-8")
    links = re.findall(r"\]\(" + re.escape(SITE) + r"([^)]*)\)", text)
    if not text.startswith("# ") or len(links) < 25:
        errors.append(f"{lang}llms.txt: incomplete")
    for link in links:
        target = public / link
        if not (target.is_file() or (target / "index.html").is_file()):
            errors.append(f"{lang}llms.txt: dead link {link}")

if errors:
    print("\n".join(errors[:40]), file=sys.stderr)
    sys.exit(f"markdown: {len(errors)} error(s)")
print(f"markdown: {len(pages)} pages and 3 llms.txt ok")
