# Weekly e-mail digest (Listmonk)

Readers leave their address in a form on the blog, confirm it, and get one e-mail on Monday with the articles
of the past week, in the language they subscribed in. Everything runs on the VPS, next to the blog.

```
form on the blog ──POST──> news.<domain>/subscription/form ──> Listmonk ──SMTP relay──> readers
                                                                  ^
blog RSS feeds (en, fr, it) ──> digest.py (hourly, sends once a week) ──private network──┘
```

| File | Role |
|---|---|
| `compose.yml` | Listmonk, PostgreSQL and the digest job; Traefik routes for the public pages only |
| `digest.py` | reads the feed of each language, creates one campaign per week and language |
| `template.html` | campaign template to paste in Listmonk |
| `.env.example` | the variables to set |
| `layouts/partials/newsletter.html` (repo root) | the form; it renders nothing until step 6 |

Tested with Listmonk v6.2.0. Read the release notes before changing the version in `compose.yml`.

## 1. DNS and mail relay

1. Pick a host for Listmonk (below: `news.example.com`) and point it at the VPS. With Cloudflare, use a **proxied** record: the sign-up limit
   identifies visitors by Cloudflare's `Cf-Connecting-Ip` header.
   That header can only be trusted if the firewall accepts 80/443 from Cloudflare's ranges alone: required, not
   optional. Without it anybody could forge the header.
2. Choose an SMTP relay. Do not send from the VPS itself: new server addresses usually end up in spam.
   Check that it can leave opens and links alone: some relays add their own tracking to every e-mail, whatever
   Listmonk does, and the form promises readers there is none. In December 2026, Brevo's free plan rewrote the links
   and could only make that anonymous. This blog uses **Resend**, where tracking is off unless you turn it on; its
   free plan allows 100 e-mails a day, confirmations included.
3. If the main domain already has a mail provider, send from the subdomain (`newsletter@news.example.com`): its
   records are then separate. Add the SPF and DKIM records the relay gives for the sending domain (in Cloudflare,
   DKIM CNAMEs must be **DNS only**), plus a DMARC record. To start with:
   `_dmarc TXT "v=DMARC1; p=none; rua=mailto:<your address>"`; tighten `p` once the reports are clean.

## 2. Deploy in Coolify

New Resource → Public Repository, this repository, branch `main`, build pack **Docker Compose**, base directory
`/docker/listmonk`, compose file `/compose.yml`. Variables:

- `LISTMONK_HOST`: the host of step 1, without `https://`. Coolify does not list it by itself, because only the
  labels use it: add it by hand.
- `POSTGRES_PASSWORD`: long and random, letters and digits only (`openssl rand -hex 24`)

Set `POSTGRES_PASSWORD` and `LISTMONK_API_TOKEN` to "Not available during build": Coolify can turn build-time
variables into image arguments, which stay in the image history.

In General, **untick "Escape special characters in labels?"**. It is on by default and stops `${LISTMONK_HOST}` from
being replaced in the Traefik rules, so no route would match.

Leave Coolify's own domain field **empty** for the services: it would route the whole of Listmonk, admin included.
The labels in `compose.yml` route `/subscription/`, `/public/` and `/uploads/` only. They expect Coolify's default
Traefik names (entry point `https`, certificate resolver `letsencrypt`). The routes and
the sign-up limit were tested with a local Traefik v3, not on Coolify: do the check at the end of this step.

The first visitor of a new Listmonk creates the administrator, which is why the admin UI is bound to 127.0.0.1.
Reach it from your computer with a tunnel:

```bash
ssh -L 9000:127.0.0.1:9000 <user>@<vps>
```

then open <http://localhost:9000/admin> and create the account. If port 9000 is taken on the VPS (or on your
computer), set `LISTMONK_ADMIN_PORT` and adapt the tunnel.

Check from outside: `https://news.example.com/subscription/form` answers, while `/admin` and `/api/lists` do
not (404 or 503 from Traefik). `/api/public/captcha/altcha` is the only path under `/api` that is routed.

## 3. Settings in Listmonk

- **General:** root URL `https://news.example.com` (no slash at the end; the links in e-mails use it), default
  "from" address, public subscription page **on**, opt-in confirmation **on**, public archive off.
- **Privacy:** "Disable tracking" **on**. The form promises readers that opens and clicks are not tracked.
  Keep the `List-Unsubscribe` header on.
- **Security:** CAPTCHA → **ALTCHA on**, complexity **50000**, and `https://blog.example.com` (the blog, no slash at the
  end) in the trusted URLs, or the blog cannot read the puzzle. The visitor's browser solves it when the form is sent
  (`assets/js/newsletter.js`): nothing to click, no third party. Turn it on only when the blog and this stack are
  deployed with it; before that Listmonk refuses every sign-up. A trap field, the limits in Traefik (five tries a minute
  per visitor, thirty in all) and the confirmation e-mail complete it. Without ALTCHA, bots found the form in three
  days, and each fake address costs a confirmation e-mail.
- **SMTP:** the relay of step 1; use the test button. Then subscribe once and look at the link in the confirmation
  e-mail: it must start with the root URL, not with a domain of the relay.
- **Performance:** the default allows 100 e-mails a second. Concurrency 1 and message rate 2 suit a small free plan.
- **Bounces:** follow the relay's documentation. A webhook needs `/webhooks/service/` added to the
  `listmonk-public` rule in `compose.yml`.

Listmonk has one interface language for the whole instance: the confirmation e-mail and page are in that
language for all readers. The digests themselves are in the reader's language.

## 4. Lists, template and API user

1. **Lists:** one per language, type **Public**, opt-in **Double**. For each one note the numeric id (for the
   digest) and the UUID (for the form). Delete the two example lists and the example subscribers.
2. **Template:** Campaigns → Templates → New, type campaign, paste `template.html`, note its id. It has no
   unsubscribe link of its own, because `digest.py` writes one in the reader's language.
3. **Role:** Users → User roles, a role with exactly `lists:get_all`, `campaigns:get_all`,
   `campaigns:manage_all` and `campaigns:send`. It gives no access to the subscribers.
4. **API user:** Users → New, type **API**, with that role. The token is shown once.

## 5. Turn the digest on

Add to the Coolify variables, then redeploy:

- `LISTMONK_API_USER`, `LISTMONK_API_TOKEN`: from step 4
- `DIGEST_LISTS`: the numeric ids, for example `en=3,fr=4,it=5`; a language left out gets no digest
- `DIGEST_TEMPLATE_ID`: from step 4
- `DIGEST_SEND`: `false` to begin with

With `false`, Monday's digests wait as **drafts** in Listmonk, to read and start by hand. When you are happy with
them, set it to `true` and they go out on their own.

Try it now, from a terminal of the `listmonk-digest` container:

```bash
python3 /app/digest.py --dry-run
```

```bash
python3 /app/digest.py --force
```

The first prints the digests and creates nothing. The second really creates last week's campaigns (and sends them
if `DIGEST_SEND` is `true`).

## 6. Show the form on the blog

In `config/_default/params.toml`, fill in the host and the list UUIDs (public values, not secrets):

```toml
[newsletter]
  host = "https://news.example.com"
  [newsletter.lists]
    en = "<uuid>"
    fr = "<uuid>"
    it = "<uuid>"
```

After the deploy the form is at the end of every article and of the home page, and the footer links to it.
Subscribe with your own address, confirm, and unsubscribe once before telling anybody.

## How the digest decides

- It is due on Monday at 07:00, Paris time, and covers the seven days before. `DIGEST_WEEKDAY` and `DIGEST_HOUR`
  change that; add them to the `listmonk-digest` service in `compose.yml`.
- The job runs every hour at :15. The campaign name holds the date (`digest-fr-2026-12-28`), so nothing is created
  or sent twice, and a failed run is retried by the next one for 24 hours.
- A week without articles sends nothing.
- Articles are picked by their date in the feed. One published with a date in a week already sent is not
  announced, and the feed holds the latest 15 articles: a busier week logs a warning (`services.rss.limit` in
  `hugo.toml`).

## Upkeep

- **Backup:** the subscribers are only in PostgreSQL. Schedule a dump of the `listmonk-db` service
  (`pg_dump -U listmonk listmonk`) and keep it as personal data.
- **Personal data (GDPR):** Listmonk stores the address, a name (the part before the @) and the subscription
  dates. The relay also sees the addresses: name it if you publish a privacy page.
- **Unconfirmed sign-ups:** delete them now and then, Settings → Maintenance.
- **Logs:** the `listmonk-digest` container prints one line per language and run.

## Changing the look of the e-mail

`template.html` holds the page, the phone and dark-mode rules; `render()` in `digest.py` holds the articles. The first
is pasted into Listmonk (Campaigns → Templates), the second needs a redeploy: change both together. An existing draft
keeps its old articles: delete it, then run `digest.py --force`. Nothing in the e-mail may load from a server (no
image, no web font), because opening it must not be visible to anybody; CI checks it.
