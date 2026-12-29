---
title: "Ordinary Attacks, Episode 29: the Old Door Nobody Closed"
categories:
- security
tags:
- security
- api
- access-control
- idor
- ordinary-attacks
date: '2027-02-10T08:00:00+01:00'
draft: false
slug: the-old-door-nobody-closed
translationKey: ordinary-attacks-29
series:
- Ordinary Attacks
series_order: 29
cover: cover.jpg
showHero: true
description: "You receive a link to your document, with a number at the end; out of curiosity you change one digit, and someone else's document opens: no password, no hacking, just a door nobody thought to lock. In 2019 a US title insurer left about 885 million documents one number away from each other, and in 2022 an Australian operator's forgotten interface exposed more than 9.5 million customers, according to the regulator. The two doors (a guessable link, an old entrance nobody watches) and the one question that closes both: does the system check who is asking, every time?"
summary: "A link where changing one digit opens someone else's file, and an old interface nobody watches anymore. Two simple doors behind huge leaks, and the habit that closes them: check who is asking, on every request, at every door, old ones included."
mastodon: |-
  Ordinary Attacks, episode 29: you change one digit in a link and someone else's document opens. No hacking, just a door nobody locked. In 2019 a US title insurer left about 885 million documents one number away from each other. One question closes most of these doors: does the system check who is asking, on every request.

  #Cybersecurity #AppSec #IDOR #API
---

{{< badge >}}At work{{< /badge >}}

*Episode 29 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

You receive an email: *your document is ready.* You click. The address ends with a number: `...?id=104817`.

Out of curiosity, or by a typo, you change the last digit to an 8. Another document opens. A name you don't know, an address, bank details. **Someone else's file.**

No password, no hacking, no special tool. Just a door that nobody thought to lock.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-29-la-vieille-porte/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 29: the old door nobody closed" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 89 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **First American, 2019.** The US title insurer's website let anyone see documents linked to mortgage deals, going back to 2003, **just by changing a number in a link**: about **885 million** documents with bank account numbers, tax and identity documents, [reported KrebsOnSecurity](https://krebsonsecurity.com/2019/05/first-american-financial-corp-leaked-hundreds-of-millions-of-title-insurance-records/). The company's own security team had spotted the problem months earlier. In 2021, the US SEC [fined the company](https://krebsonsecurity.com/2021/06/first-american-financial-pays-farcical-500k-fine/) for failing to escalate it.
- **Optus, 2022.** At the Australian operator, data on **more than 9.5 million** current and former customers was accessed. According to the [telecom regulator ACMA](https://www.acma.gov.au/acma-statement-2022-optus-data-breach), it went through an interface on a domain that had stayed online for years, whose access control had been weakened by a coding error in 2018; the same error was fixed on the main site in 2021, but not on that domain. Optus said it would defend the case.

Neither case needed a sophisticated attack. Both were **doors that existed, that worked, and that nobody checked**.

## How it works, without jargon

There are two kinds of old doors.

1. **A link that can be guessed.** The site shows document number 104818 to whoever asks for it, without checking that it belongs to the person asking. Numbers follow each other, so trying the next one is enough.
2. **An old entrance.** A test address, an interface for a former partner app, a version 1 nobody uses anymore. It's still online, still connected to the real data, and nobody watches it, updates it or tests it.

```mermaid
flowchart LR
  R[A request] --> Q{Does the system check who is asking?}
  Q -->|yes, every time| OK[Only your own data]
  Q -->|no, or not on this old door| ALL[Everyone's data, one by one]
```

In both cases, the question is the same: **for every request, does the system check who is asking, and whether they're allowed?** Not just at login. Not just on the main site. Every request, every door.

<details>
<summary><strong>For the technical readers</strong></summary>

- **IDOR / broken object-level authorization** is the top risk in the OWASP API Security Top 10 (API1): an endpoint takes an object identifier from the client and returns the object without checking ownership.
- **Fix it at the source**: an authorization check on every object access, server-side, tied to the authenticated identity; centralise it in a shared layer rather than in each handler; write tests that request another user's object and expect a refusal.
- **Unguessable identifiers** (random UUIDs, signed links with expiry) reduce enumeration, but **do not replace** the authorization check.
- **Shadow and zombie APIs**: maintain an inventory of every exposed domain, endpoint and API version (from DNS, gateways, cloud load balancers, certificates), with an owner; decommission old versions; route everything through the same gateway and auth.
- **Detection**: rate limits and alerts on sequential access patterns, many different object IDs per client, and traffic to endpoints that should be dead.
- **Fix propagation**: when you fix a class of bug in one place, search for it everywhere else (variant analysis).
</details>

## Why it works

- **The check is easy to forget.** The page works perfectly for the right user; nobody tests with the wrong one.
- **Numbers are convenient.** Sequential IDs are the default in most databases.
- **Old doors are invisible.** Nobody lists them, so nobody tests or watches them.
- **Fixes don't travel.** A bug fixed on the main site stays open on the copy next door.
- **Warnings get lost.** In both cases, the problem had been noticed internally before.

## The signs

- Links or URLs with **numbers that follow each other** for personal documents.
- Domains like `test.`, `old.`, `v1.` or a former partner's name, **still answering**.
- No one can give the **full list** of your exposed addresses and interfaces.
- Security findings that stay **"in progress"** for months.
- Traffic on endpoints that, officially, **nobody uses**.

## What to do

**For you**
1. If you see someone else's data, **don't explore further**. Stop.
2. **Take note** of what you saw (the address, the time), without downloading anything.
3. **Report it** to the company (security contact, data protection officer). Many have a page for this.

**For your team or company**
1. Keep a **list of every exposed address and interface**, with an owner, reviewed regularly.
2. **Close what nobody uses**: old versions, test addresses, former partner interfaces.
3. Give security findings a **deadline and someone accountable**, and escalate when it slips.

**If you're technical**
1. **Check authorization on every request**, server-side, for every object.
2. Use **identifiers that can't be guessed**, and signed links that expire.
3. **Test the old doors too**: every version, every domain, every partner interface.

## If it already happened

- **Close the door** (or put it behind authentication) right away, even before understanding everything.
- **Read the logs** to see who accessed what, and how many objects.
- **Find the same bug elsewhere**: other endpoints, other versions, other domains.
- **Notify**: the data protection authority within 72 hours in the EU, and the people concerned if the risk is high.
- **Thank and protect** whoever reported it; that's how the next one will be reported too.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the community store has both doors. **Case file 10: one number away** is inspired by the 2019 title insurer: **1. The link in the email**, **2. One number away** and **3. For whom**. **Case file 35: the domain nobody owned** is inspired by the 2022 operator: **1. Three nights in September** and **2. The domain nobody owned**. In the main game, **Season 11: the counter** has its own version, in **2. The account next door**.

{{< alert "circle-info" >}}
**Takeaway**

- A door nobody watches is still a door.
- Check who's asking, every time, at every door.
- When you fix a bug, look for its twins.
{{< /alert >}}

*Next episode, Friday: the alert nobody read.*

{{< hunt n=4 >}}

## Sources

- KrebsOnSecurity, [First American Financial Corp. leaked hundreds of millions of title insurance records](https://krebsonsecurity.com/2019/05/first-american-financial-corp-leaked-hundreds-of-millions-of-title-insurance-records/) (May 2019)
- KrebsOnSecurity, [First American Financial pays farcical $500K fine](https://krebsonsecurity.com/2021/06/first-american-financial-pays-farcical-500k-fine/) (June 2021)
- ACMA, [Statement on 2022 Optus data breach](https://www.acma.gov.au/acma-statement-2022-optus-data-breach)
- iTnews, [Optus breach allegedly enabled by access control coding error](https://www.itnews.com.au/news/optus-breach-allegedly-enabled-by-access-control-coding-error-608985) (June 2024)
- OWASP, [API Security Top 10: API1 Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
