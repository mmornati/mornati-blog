#!/usr/bin/env bash
# Index public/ with Pagefind (config: pagefind.yml). Pagefind ships as a Python wheel (the [bin]
# extra carries the binary), so it runs
# wherever python3 does (GitHub Actions, CircleCI cimg/python, the Docker postprocess stage, macOS)
# without Node. It goes in its own venv under build/ (gitignored) so a system Python that refuses
# global pip installs is left alone, and the venv is reused on later local builds.
set -euo pipefail
cd "$(dirname "$0")/../.."

PAGEFIND_VERSION="1.6.0"
venv="build/pagefind-venv"
if ! "$venv/bin/python" -m pagefind --version 2> /dev/null | grep -qF "$PAGEFIND_VERSION"; then
  rm -rf "$venv"
  python3 -m venv "$venv"
  "$venv/bin/python" -m pip install --quiet --disable-pip-version-check "pagefind[bin]==$PAGEFIND_VERSION"
fi
"$venv/bin/python" -m pagefind
