SHELL := /bin/bash

HUGO_IMAGE := hugomods/hugo:0.164.0
COMPOSE := docker compose

.PHONY: help migrate clean build benchmark-md serve down cloudinary flipboard diagrams diagrams-check review review-stop scheduled

# DynamicArchitectViewer CLI, pinned: bump it on purpose, after reading the release.
DAV_CLI := dynamic-architect-viewer-cli@1.5.4
DAV_FILES := $(shell find content -name '*.dav')

help:
	@echo "Targets:"
	@echo "  make migrate    - (re)run the P1 migration from _raw/blog-posts"
	@echo "  make clean      - remove generated content/images/public/build"
	@echo "  make build      - build the site into public/ (Hugo in docker)"
	@echo "  make serve      - build + serve at http://localhost:8080 (compose)"
	@echo "  make down       - stop the site started by make serve"
	@echo "  make cloudinary - upload local images to Cloudinary + rewrite HTML"
	@echo "  make flipboard  - add the posts published since the last sync to the Flipboard magazines (ARGS=\"--dry-run | --full\")"
	@echo "  make diagrams   - export every content/**/*.dav to an animated SVG + HTML player"
	@echo "  make benchmark-md - rewrite the Markdown version of the benchmark page, after each change to that page"
	@echo "  make diagrams-check - fail when an exported diagram is missing or out of date"
	@echo "  make scheduled  - list the posts waiting to be published, with checks (ARGS=\"--all --prs --until 2027-01-01 --json --local\")"
	@echo "  make review     - local review UI on http://127.0.0.1:8791 (POST=content/en/posts/<folder>/index.md to open one)"
	@echo "  make review-stop - stop every review UI still running, whatever the worktree or port"

benchmark-md:
	node scripts/benchmark_markdown.js

scheduled:
	python3 scripts/scheduled_posts.py $(ARGS)

review:
	python3 scripts/review/review.py serve $(if $(POST),--open $(POST))

review-stop:
	@pids=$$(pgrep -f '^[^ ]*[Pp]ython[^ ]* ([^ ]*/)?review\.py serve'); \
	test -n "$$pids" || { echo "no review running"; exit 0; }; \
	for pid in $$pids; do \
	  dir=$$(lsof -a -p $$pid -d cwd -Fn 2>/dev/null | sed -n 's/^n//p'); \
	  kill $$pid && echo "stopped review $$pid ($$dir)"; \
	done

migrate:
	python3 scripts/migrate.py --workers 24

clean:
	rm -rf public build
	rm -rf content/en/posts content/it/posts content/fr/posts
	rm -rf static/images

build:
	@mkdir -p public
	docker run --rm -v "$(shell pwd):/src" -w /src $(HUGO_IMAGE) hugo --minify --gc
	python3 scripts/generate_redirects.py
	python3 scripts/markdown_pages.py
	python3 scripts/solar_page.py
	bash scripts/ci/pagefind.sh
	@echo "Built OK -> public/"

serve:
	$(COMPOSE) up --build

down:
	$(COMPOSE) down

cloudinary:
	python3 scripts/cloudinary_sync.py

flipboard:
	python3 scripts/flipboard_sync.py --create-magazines $(ARGS)

diagrams:
	@test -n "$(DAV_FILES)" || { echo "no .dav file under content/"; exit 0; }
	npx --yes $(DAV_CLI) export $(DAV_FILES)
	@# Hugo would read an .html file in a bundle as a page, so the players go to static/dav/<lang>/<post folder>/.
	@for f in $(DAV_FILES); do \
	  rel=$${f#content/}; lang=$${rel%%/*}; dir=$$(basename $$(dirname $$f)); \
	  mkdir -p static/dav/$$lang/$$dir; \
	  npx --yes $(DAV_CLI) export --format html -o static/dav/$$lang/$$dir/$$(basename $$f .dav).html $$f || exit 1; \
	done

diagrams-check:
	@test -n "$(DAV_FILES)" || exit 0
	npx --yes $(DAV_CLI) export --check $(DAV_FILES)
	@for f in $(DAV_FILES); do \
	  rel=$${f#content/}; lang=$${rel%%/*}; dir=$$(basename $$(dirname $$f)); \
	  npx --yes $(DAV_CLI) export --check --format html -o static/dav/$$lang/$$dir/$$(basename $$f .dav).html $$f || exit 1; \
	done
