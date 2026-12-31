# Mornati Blog

The personal blog of Marco Mornati, migrated from Hashnode to a self-hosted
static site. Built with [Hugo](https://gohugo.io) + the
[Blowfish](https://blowfish.page) theme, deployed to a VPS running
[Coolify](https://coolify.io) + Traefik.

- Production: https://blog.mornati.net
- Languages: EN (root), IT (`/it/`), FR (`/fr/`)
- Images: synced to Cloudinary from git (`static/images/`)
- Comments: Remark42 (self-hosted, see `DEPLOYMENT.md`)

## Repository layout

```
config/          Hugo site configuration (multilingual)
content/         Posts + pages, split by language (en/it/fr)
layouts/         Template overrides (home, archive, extend-head)
assets/          Custom CSS
static/          favicon, avatar, and post images (images/ subtree)
themes/blowfish  Theme (git submodule)
scripts/         migrate.py + cloudinary_sync.py
_raw/blog-posts  Hashnode backup clone (gitignored, read-only source)
.circleci/          CI: scheduled publication batch only (build/deploy disabled)
.github/workflows/  CI + Deploy pipelines on GitHub Actions (primary)
scripts/ci/         Entry points shared by the CI providers
```

## Local development

Prerequisites: Python 3.10+, Docker (or a native `hugo-extended` 0.164.x).

```sh
git clone --recurse-submodules git@github.com:mmornati/mornati-blog.git
cd mornati-blog

# 1. (re)generate content from the Hashnode backup (optional)
make migrate          # or: python3 scripts/migrate.py --workers 24

# 2. build and preview locally with Docker
make serve            # http://localhost:8080
# or build only
make build            # outputs ./public
```

Search (Cmd/Ctrl+K) uses [Pagefind](https://pagefind.app): `scripts/ci/build.sh`,
`make build` and the Docker image index `public/` after Hugo (config:
`pagefind.yml`). A plain `hugo server` has no index, so the search modal says
it is unavailable there; to try search locally run `bash scripts/ci/build.sh`
and serve `public/` (for example `python3 -m http.server -d public`).

The `deploy` workflow (`.github/workflows/deploy.yml`) runs on every push to
`main`, builds the site, syncs images to Cloudinary, and pushes the result to a
`deploy` branch that Coolify serves statically (no server-side build needed). The
scheduled/publication batch (future-dated posts) runs on the CircleCI `scheduled`
workflow (see `DEPLOYMENT.md` §7).

## Adding a new post

1. Create `content/en/posts/<slug>/index.md` (or `it` / `fr`)
2. Drop images next to it as `cover.{jpg,png,...}` (becomes the card image) and
   inline images in `static/images/<slug>/` — reference them as
   `/images/<slug>/...`
3. In the English post, write the Mastodon announcement as a `mastodon: |-` block in
   the front matter: 500 characters at most with the link (it counts for 23 and is
   added when posting), 1 to 4 hashtags. Pull requests check it; by hand:
   `python3 scripts/ci/mastodon_post.py --lint`.
4. Commit and push; CI builds, syncs images to Cloudinary, and redeploys.
5. When you later rework a published post, add `lastmod: '<ISO date>'` to its
   front matter: the post then shows "Updated <date>" next to its publication
   date (and `lastVerified` still drives the "last verified" note).

### Animated diagrams (`dav` shortcode)

Architecture or flow diagrams that play step by step are written with
[DynamicArchitectViewer](https://github.com/Osg-Junue/DynamicArchitectViewer):

1. Put the source next to the post as `<name>.dav` (one per language, like `prompt.txt`).
2. Run `make diagrams`. It exports `<name>.svg` (animated, no script) next to the source, and the
   step-by-step player to `static/dav/<lang>/<post folder>/<name>.html` (an `.html` file inside a
   bundle would be read as a page). Commit both: the Hugo build needs no Node.
3. In the post: `{{</* dav file="<name>" caption="..." */>}}`.

`make diagrams-check` fails when an export is missing or out of date. The CLI version is pinned in
the `Makefile` (`DAV_CLI`): bump it on purpose, after reading the release.

### Reviewing a post (`make review`)

A local review loop, in the spirit of [Peitho](https://github.com/mmornati/peitho)'s, to review a post
and get a new version in one agent pass instead of back-and-forth edits:

1. `make review` (or `make review POST=content/en/posts/<folder>/index.md`) opens
   http://127.0.0.1:8791. Python standard library only, bound to `127.0.0.1`.
2. Hover a paragraph: the pen (or a double-click, or `E`) rewrites its Markdown and saves it to the
   file at once; the note (or `N`) sticks a note in the margin, beside the paragraph; select words to
   note on them; the top of the margin takes notes on the whole post. The post head (front matter) is
   editable too. `⌘K` opens the list of posts.
3. **Hand it to Claude** copies the command; run it in Claude Code: `/blog-review <file>`
   (`.claude/skills/blog-review`). One pass applies every comment, carries your edits into the FR/IT
   translations and answers each item: done, or a question you answer in the UI for the next pass.
4. The page refreshes by itself and done notes come back stamped; **Changes** (or `C`) shows a word
   diff since the round started. **New round** (in the Hand it to Claude panel) takes the current text
   as the new baseline.

Review data is in `.review/` (gitignored). The agent side is a small CLI:
`python3 scripts/review/review.py pending | feedback FILE | resolve FILE ID TEXT | ask FILE ID TEXT`.

## Configuration

Main config lives in `config/_default/hugo.toml`. Per-language settings in
`languages.{en,it,fr}.toml`, menus in `menus.{en,it,fr}.toml`.

### OpenObserve RUM (Real User Monitoring)

The site loads the OpenObserve browser RUM SDK from the author's own OpenObserve
(ozone), through `rum.mornati.net`
(`https://rum.mornati.net/rum/sdk/0.4.3/openobserve-rum.js`), never from
`browsersdk.openobserve.ai`, in the `layouts/partials/extend-head.html` override,
so no bundler/npm step is needed (static Hugo site). The URL and its subresource
integrity digest are pinned in `config/_default/params.toml`
(`[openobserveRum] sdk`, `integrity`): the browser refuses any other file.

The snippet is rendered only when the following build-time env vars are set
(see `.env.example`):

- `OPENOBSERVE_RUM_TOKEN` (required) — client token from OpenObserve
  (Ingestion -> Real User Monitoring)
- `OPENOBSERVE_RUM_APP_ID` (required) — RUM application id
- `OPENOBSERVE_RUM_SITE` (required) — OpenObserve instance host
  (e.g. `openobserve.mornati.net`)

Optional: `OPENOBSERVE_RUM_ORGANIZATION`, `OPENOBSERVE_RUM_SERVICE`,
`OPENOBSERVE_RUM_ENV`. The SDK version follows the OpenObserve server (no npm
lookup at build time).

In CI these are provided as repository secrets and wired into the
`Build site` steps of `ci.yml` and `deploy.yml`. The scheduled publication builds
(run by the CircleCI `deploy` job) receive the same variables as CircleCI project
environment variables.

### Comments (Remark42)

Blowfish v2.105 requires a user-provided `layouts/partials/comments.html`
(included in this repo) plus `[article] showComments = true`. Set the
`host` under `[remark42]` in `config/_default/params.toml` to enable it.
See `DEPLOYMENT.md` for the full Remark42 + Traefik setup and the legacy
comment import procedure.

### Weekly e-mail digest (Listmonk)

`[newsletter]` in `config/_default/params.toml` holds the Listmonk host and one list UUID per language; the sign-up
form (`layouts/partials/newsletter.html`) shows only where both are set. The Listmonk stack, the digest job and
their runbook are in `docker/listmonk/`.

## Tools

- `scripts/migrate.py` — one-shot importer from the Hashnode GitHub-backup
  repo (`_raw/blog-posts`). Re-runnable; skips duplicates, downloads images,
  detects language.
- `scripts/cloudinary_sync.py` — uploads only changed images from
  `static/images/` to Cloudinary (state in `build/cloudinary.synced.json`,
  gitignored) and rewrites built HTML to use the CDN URLs. Requires
  `CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET` env vars (see `.env.example`).

## Markdown versions and `llms.txt`

For AI assistants and other readers of plain text. Everything is generated, nothing to do for a new post.

- Each post, and the About page, is also at `/<slug>.md` (`/fr/<slug>.md`, `/it/<slug>.md`): `layouts/_default/single.md`.
  A shortcode needs its own Markdown template next to the HTML one (`layouts/shortcodes/<name>.md`), otherwise its HTML
  ends up in the text; `chart` prints its figures as a table. `scripts/markdown_pages.py` gives every file the same
  kind of address. The hunt's pages have no Markdown version, on purpose.
- `/llms.txt`, `/fr/llms.txt`, `/it/llms.txt`: `layouts/index.llms.txt`, texts in `i18n/`.
- `/system-one-benchmark.md`: the page draws its tables with JavaScript, so run `make benchmark-md` after each change to
  it and commit the result (`validate.sh` fails otherwise).
- The content type and the answer to `Accept: text/markdown` are nginx's: `docker/nginx.conf`, pasted in Coolify
  (DEPLOYMENT.md §1).

## Solar page (`/solar-analysis/`)

`static/solar-analysis/index.html` is written by a generator that lives outside this repository: replace the file as a
whole, never edit it. After Hugo, `scripts/solar_page.py` publishes it in English, French and Italian and adds the
payback calculator (`scripts/solar_calculator.html`, `static/solar-analysis/calculator.js`), filled with the figures of
the page. Translations are in `data/solar_page.yaml`; a new or changed sentence of the generator stays in English and is
printed by the build until it is translated there. `hugo server` alone shows the raw page.

## Open-source gallery (`/open-source/`)

The page lists the projects in `data/opensource.yaml`. To publish a new one, add an entry and push:

```yaml
- repo: owner/name      # required
  family: ai            # required: a key from `families` in the same file
  site: https://...     # optional: defaults to the repository homepage, then to GitHub
  featured: true        # optional: shown in the large panel
  summary: { en: ..., fr: ..., it: ... }   # optional: defaults to the GitHub description
```

- Stars are read from the GitHub API at build time (`HUGO_GITHUB_TOKEN`, set in the workflows, avoids the
  anonymous rate limit) and fall back to `data/opensource_stats.json`.
- Screenshots live in `assets/opensource/<name>.webp`. `python3 scripts/sync_opensource.py` takes the missing
  ones and refreshes the stats file (needs Chrome and `cwebp`); add `--refresh-shots` to retake them all.
- The "Open source sync" workflow runs that script every Monday, commits what changed and triggers a deploy.
  A project without a screenshot shows a lettered tile until the script has run.

