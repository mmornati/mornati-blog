---
title: "Ordinary Attacks, Episode 24: \"It Works\" Doesn't Mean \"It's Safe\""
categories:
- security
tags:
- security
- vibe-coding
- ai
- access-control
- web-security
- ordinary-attacks
date: '2027-01-31T08:00:00+01:00'
draft: false
slug: it-works-doesnt-mean-its-safe
translationKey: ordinary-attacks-24
series:
- Ordinary Attacks
series_order: 24
cover: cover.jpg
showHero: true
description: "Over a weekend, with a coding assistant, you build your club's booking app: sign-up, login, payments, it works; on Monday a member opens the browser's tools, finds a key in the page, and the database answers anyone. In 2026 an AI-built social network left its database open this way, about 1.5 million access keys readable by anyone; in 2025 a hiring chatbot's admin portal still had a test account with the password 123456. Why \"does it work?\" and \"is it safe?\" are two different tests, why coding assistants ace the first, and the stranger's test to run before real people sign up."
summary: "Coding assistants make apps that work, fast. Whether they're safe is a different test that nobody asked for. A database left open behind a public key, a test account with the password 123456, and the simple checks that separate a demo from something people can trust with their data."
mastodon: |-
  Ordinary Attacks, episode 24: a booking app built in a weekend with a coding assistant. It works. On Monday a member finds a key in the page, and the database answers anyone. In 2026 an AI-built social network exposed about 1.5 million access keys this way. "Does it work" and "is it safe" are two different tests.

  #Cybersecurity #VibeCoding #AppSec #AI
---

{{< badge >}}At work{{< /badge >}}

*Episode 24 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Over a weekend, with a coding assistant, you build the booking app for your sports club. You describe what you want; it writes the code. Sign-up works. Login works. Booking a court works. Payments work. You test everything twice. **It works.**

On Monday, the club sends the link. Four hundred members sign up in a week. Everyone's happy.

Then a member who works in IT opens the browser's developer tools, out of curiosity. In the page, there's a database key. With that key, and without being logged in, the database answers anything: every member's name, email and phone, every booking, every message.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-24-ca-marche/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 24: it works doesn't mean it's safe" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 89 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **An AI-built social network, 2026.** In February 2026, researchers at Wiz [found that Moltbook](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys), a social network for AI agents built largely with AI assistance, had its database key in the page's code and its database's access rules switched off. Anyone could read and write the production database: about **1.5 million** API access keys, tens of thousands of email addresses, and private messages, some containing other services' keys. It was fixed after the report, and Wiz found no sign of misuse before that.
- **A hiring chatbot's portal, 2025.** In mid-2025, two security researchers found that the administration portal of the AI hiring chatbot used by a large restaurant chain still had **a test account whose username and password were "123456"**, with no second factor. Inside, applications were numbered one after the other, so changing a number showed someone else's. The researchers said tens of millions of applications were reachable; the vendor, Paradox.ai, said only a handful were actually accessed, by the researchers, and closed the account the same day ([SecurityWeek](https://www.securityweek.com/mcdonalds-chatbot-recruitment-platform-leaked-64-million-job-applications/)).

Neither app was "broken". Both worked perfectly for the people they were built for. They had just never been tested by someone they weren't built for.

## How it works, without jargon

There are two tests, and they're not the same.

- **"Does it work?"** is tested by **you**, logged in, doing what you planned: sign up, book, pay. If it does, you see it immediately.
- **"Is it safe?"** is tested by **someone else**, or **nobody logged in**, asking for what isn't theirs: another member's booking, the full list, the admin page. If it answers, you see nothing, unless you try.

```mermaid
flowchart LR
  A[You, logged in] -->|your booking| OK[It works ✓]
  B[Someone else] -->|your booking| Q{Does the server check?}
  N[Nobody logged in] -->|the whole list| Q
  Q -->|no| L[It answers: leak]
  Q -->|yes| R[Refused ✓]
```

Coding assistants are very good at the first test: they write what you describe, and you describe what should happen. They rarely run the second one on their own, because nobody describes what *shouldn't* happen. So it gets skipped, and the app ships.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Authorisation on the server, for every request**: the client decides nothing. Backend-as-a-service platforms (Supabase, Firebase and the like) are safe with a public key only if row-level security or security rules are **on and tested**.
- **Object ownership (IDOR/BOLA)**: every `GET /bookings/123` must check that 123 belongs to the caller. Sequential IDs make the hole obvious, random IDs only hide it.
- **Secrets out of the bundle**: only truly public keys in client code; service keys stay server-side. Scan the built bundle, not just the repo.
- **Test and demo accounts**: delete them before launch, or at least disable them in production and require MFA on any admin.
- **Two-user test in CI**: an automated test that logs in as user B and tries to read user A's data, plus one with no session. It catches most of these.
- **Prompt for it**: ask the assistant explicitly for access rules and negative tests, then review them yourself.
</details>

## Why it works

- **Demos only test the happy path.** You show what it does, not what it refuses.
- **The assistant follows the description.** Nobody wrote "and members must not see each other's data".
- **Defaults are permissive.** Many backends start open so that the first demo works.
- **Speed hides review.** Built in a weekend, used on Monday: there was no moment for a second pair of eyes.
- **Test leftovers stay.** The demo account, the test admin, the debug page: convenient, forgotten.

## The signs

- **Keys or secrets** visible in the page's source or network requests.
- Data that loads **without being logged in**, or by changing a number in the address.
- **Test or demo accounts** still active in production.
- Nobody besides the author has **ever tried to break it**.
- Access rules described as "the app only shows your own data", meaning the **screen** hides it, not the server.

## What to do

**For you**
1. Before going live, **create a second account** and try to see the first one's data. Then try **without being logged in**.
2. Ask the assistant: *"Who can read this table? Show me the rules, and a test where another user is refused."*
3. Don't put **real people's data** into an app nobody else has reviewed.

**For your team or company**
1. **Someone else reviews** before real people sign up, even for a small internal tool.
2. **Test and demo accounts disappear** before launch; admin accounts get a second factor.
3. Keep a short **"before go-live" checklist**: access rules, secrets, test accounts, backups.

**If you're technical**
1. **Check permissions on the server** for every request and every object.
2. **Keep secrets out of the page**, and scan bundles and repositories before every release.
3. Add **negative tests** (other user, no session) to the pipeline.

## If it already happened

- **Close the door first**: turn on the access rules, rotate the exposed keys, disable test accounts.
- **Read the logs** to see who accessed what, and when; keep them.
- **Rotate every secret** that was readable, including other services' keys found in the data.
- **Assess and notify**: if personal data was exposed, the usual obligations apply (in the EU, the regulator within 72 hours, and the people concerned when the risk is high).
- **Tell your users plainly** what happened and what they should do.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Season 12: the prototype** is exactly this story: a neighbourhood help app written in a weekend with a coding assistant, four hundred sign-ups, and a week of audit on what nobody reviewed: **1. The key in the bundle**, **2. Every row to everyone**, **3. The demo account**, **4. The shared conversation**, then **5. Review what the AI wrote** and **6. Write the rules**. In the community store, **Case file 43: the test account** is inspired by the 2025 hiring chatbot: a test account open for years, and **2. Whose file is this**, where each application is only a number.

{{< alert "circle-info" >}}
**Takeaway**

- "It works" is your test. "It's safe" is a stranger's test. Run both.
- Second account, then nobody logged in: if they see your data, it's not ready.
- Test accounts and visible keys don't go live.
{{< /alert >}}

*Next episode, Tuesday: the open cupboard in the cloud.*

## Sources

- Wiz, [Hacking Moltbook: the AI social network any human can control](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys) (February 2026)
- SecurityWeek, [McDonald's chatbot recruitment platform leaked 64 million job applications](https://www.securityweek.com/mcdonalds-chatbot-recruitment-platform-leaked-64-million-job-applications/) (July 2025)
- Malwarebytes, [McDonald's AI bot spills data on job applicants](https://www.malwarebytes.com/blog/news/2025/07/mcdonalds-ai-bot-spills-data-on-job-applicants) (July 2025)
