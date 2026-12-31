#!/usr/bin/env python3
"""Give every Markdown version the same address, /<page>.md. Runs after Hugo (scripts/ci/build.sh).

Hugo writes /<slug>.md for a post, but /<url>/index.md when the front matter sets a `url` that ends with a slash.
This moves those files next to their folder and corrects the links to them. Running it twice changes nothing.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LINK = re.compile(r"(/[\w./-]*[\w-])/index\.md\b")


def main() -> int:
    public = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "public"
    moved = set()
    for page in list(public.rglob("index.md")):
        target = page.parent.with_name(page.parent.name + ".md")
        page.replace(target)
        moved.add("/" + target.relative_to(public).as_posix()[:-3])

    def fix(match):
        path = re.sub(r"^//[^/]+", "", match[1])  # "//host/page" when the link has a full address
        return match[1] + ".md" if path in moved else match[0]

    fixed = 0
    for pattern in ("*.html", "*.md", "llms.txt"):
        for page in public.rglob(pattern) if moved else ():
            if not page.is_file():
                continue
            text = page.read_text(encoding="utf-8")
            new = LINK.sub(fix, text) if "/index.md" in text else text
            if new != text:
                page.write_text(new, encoding="utf-8")
                fixed += 1
    print(f"[markdown] moved {len(moved)} files, links corrected in {fixed} pages")
    return 0


if __name__ == "__main__":
    sys.exit(main())
