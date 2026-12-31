#!/usr/bin/env bash
# Sanity checks on a built public/ (run scripts/ci/build.sh first).
set -euo pipefail
cd "$(dirname "$0")/../.."

test -f public/index.html
test -f public/pagefind/pagefind.js
for lang in en fr it; do
  grep -q "\"$lang\"" public/pagefind/pagefind-entry.json || { echo "validate: no Pagefind index for $lang" >&2; exit 1; }
done
echo "search index present for en, fr, it"
test -d public/it/posts
test -d public/fr/posts
echo "post pages built: $(find public -path '*/posts/*' -name index.html | wc -l)"
test -f public/blog-da-iphone/index.html
test -f public/tag/docker/index.html
test -f public/2012/09/22/linux-airprint-server-for-ios6-devices/index.html
echo "root redirect stubs present (+ tag redirects)"
node scripts/ci/quadretto_test.js public
node scripts/ci/eggs_test.js public
node scripts/ci/shedding_test.js public
node scripts/ci/solar_test.js public
python3 scripts/ci/markdown_test.py public
node scripts/benchmark_markdown.js --check
node scripts/ci/hunt_test.js public
node scripts/ci/voices_test.js
python3 scripts/ci/newsletter_digest_test.py
node scripts/ci/newsletter_form_test.js public
