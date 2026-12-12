#!/usr/bin/env bash
# Ask GitHub to announce on Mastodon the articles a CircleCI publication added: the toot is
# written and posted by .github/workflows/mastodon-announce.yml, where the Mastodon and
# Anthropic secrets live, so CircleCI only needs a token allowed to dispatch that workflow.
#
#   announce_dispatch.sh <old-urls.txt> <new-urls.txt>
#
# Env:
#   GITHUB_DISPATCH_TOKEN  fine-grained token on this repository with "Actions: read and write";
#                          when unset the step warns and does nothing (the publication succeeded)
#   CIRCLE_PROJECT_USERNAME, CIRCLE_PROJECT_REPONAME  (set by CircleCI)
set -euo pipefail
cd "$(dirname "$0")/../.."

urls=$(python3 scripts/ci/mastodon_post.py --new "${1:?}" "${2:?}" | tr '\n' ' ' | sed 's/ $//')
if [[ -z "$urls" ]]; then
  echo "announce: no new article in this deploy"
  exit 0
fi
echo "announce: $urls"
if [[ -z "${GITHUB_DISPATCH_TOKEN:-}" ]]; then
  echo "announce: GITHUB_DISPATCH_TOKEN not set, not announced. Run the 'Mastodon announce' workflow by hand with these URLs."
  exit 0
fi

repo="${CIRCLE_PROJECT_USERNAME:?}/${CIRCLE_PROJECT_REPONAME:?}"
body=$(URLS="$urls" python3 -c 'import json, os; print(json.dumps({"ref": "main", "inputs": {"urls": os.environ["URLS"]}}))')
code=$(curl -sS -o /tmp/dispatch.out -w '%{http_code}' -X POST \
  -H "Authorization: Bearer $GITHUB_DISPATCH_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  "https://api.github.com/repos/$repo/actions/workflows/mastodon-announce.yml/dispatches" \
  -d "$body")
if [[ "$code" != 204 && "$code" != 200 ]]; then
  echo "announce: dispatch failed, HTTP $code: $(head -c 300 /tmp/dispatch.out)" >&2
  exit 1
fi
echo "announce: mastodon-announce.yml dispatched on GitHub"
