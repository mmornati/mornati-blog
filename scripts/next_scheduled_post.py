#!/usr/bin/env python3
"""Report whether a deploy is due to publish a scheduled (future-dated) post.

Hugo with `buildFuture=false` skips posts whose frontmatter `date` is in the
future. The hourly scheduled workflow (`publish-scheduled.yml`) uses this
script to decide whether to dispatch a deploy:

* prints ``DUE`` when at least one post became publishable since the last
  deploy (the last deploy time is the `deploy` branch HEAD commit time), and
* otherwise prints the earliest still-future post date for logging, or
  nothing when no future/scheduled post exists.

Runs in a few hundred ms and never touches the Hugo build. Post dates are
read by `scheduled_posts.load_posts` (the same code behind `make scheduled`),
from the working tree, which in CI is the checked-out main.
"""

import sys
from datetime import datetime, timezone
from pathlib import Path
from subprocess import CalledProcessError, check_output, DEVNULL

from scheduled_posts import load_posts

ROOT = Path(__file__).resolve().parent.parent


def last_deploy_time() -> datetime:
    """Commit time of the `deploy` branch HEAD (epoch 0 when absent)."""
    try:
        out = check_output(
            ["git", "log", "-1", "--format=%ct",
             "refs/remotes/origin/deploy"],
            cwd=ROOT, text=True, stderr=DEVNULL).strip()
        return datetime.fromtimestamp(int(out), tz=timezone.utc)
    except (CalledProcessError, ValueError, OSError):
        return datetime.fromtimestamp(0, tz=timezone.utc)


def post_dates() -> list:
    """All non-draft post frontmatter `date` values (aware datetimes)."""
    return [p.date for p in load_posts() if not p.draft and p.date is not None]


def main() -> int:
    now = datetime.now(timezone.utc)
    deploy_at = last_deploy_time()
    if deploy_at.timestamp() == 0:
        print("[scheduler] no deploy branch yet; treating first run as due",
              file=sys.stderr)
    dates = post_dates()
    if any(deploy_at < d <= now for d in dates):
        print("DUE")
        return 0
    future = sorted(d for d in dates if d > now)
    if future:
        print(future[0].isoformat())
    return 0


if __name__ == "__main__":
    sys.exit(main())
