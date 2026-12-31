#!/usr/bin/env bash
# Build the site into public/ exactly as production serves it, then add the redirect stubs and the
# Pagefind search index (public/pagefind/, read by assets/js/search.js).
# Called by .github/workflows/{ci,deploy}.yml and by the CircleCI scheduled-publication deploy job
# (.circleci/config.yml -> deploy -> site command). Locally: `bash scripts/ci/build.sh`, then serve
# public/ (plain `hugo server` has no search index).
#
# Env: the FIREBASE_* values the comments widget needs (empty is fine for a CI-only build).
set -euo pipefail
cd "$(dirname "$0")/../.."

hugo --minify --gc --baseURL https://blog.mornati.net/
python3 scripts/generate_redirects.py
python3 scripts/markdown_pages.py
python3 scripts/solar_page.py
bash scripts/ci/pagefind.sh
