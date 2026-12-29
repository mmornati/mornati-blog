---
title: "Ordinary Attacks, Episode 28: the API Key and the Bill"
categories:
- security
tags:
- security
- cloud
- api-keys
- secrets
- ai
- ordinary-attacks
date: '2027-02-08T08:00:00+01:00'
draft: false
slug: the-api-key-and-the-bill
translationKey: ordinary-attacks-28
series:
- Ordinary Attacks
series_order: 28
cover: cover.jpg
showHero: true
description: "The cloud bill for the team's little AI prototype is usually twenty euros a month; this month it's in the thousands and still climbing, because a key forgotten in old code has been running paid AI models day and night for someone else. In 2024 researchers named it LLMjacking, with a worst-case estimate of more than 46,000 dollars a day. Why an API key is a tap whoever holds it can open, where keys leak, and why the real question is how much a key can spend before anyone notices."
summary: "A key forgotten in an old prototype, found by a robot, resold, and used to run someone else's AI on your bill. LLMjacking, the researchers' worst-case estimates, and the habits that put a budget, an alert and an end date on every key."
mastodon: |-
  Ordinary Attacks, episode 28: a forgotten prototype costs twenty euros a month. This month it is in the thousands, because someone found its key and runs paid AI models on your account. Researchers call it LLMjacking, with a worst case above $46,000 a day. The useful question is how much a key can spend before anyone notices.

  #Cybersecurity #LLMjacking #CloudSecurity
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 28 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Monday, 9:04. The cloud bill for the team's little AI prototype, the one built in a hackathon last spring, is usually twenty euros a month.

This month, it's in the thousands. And the counter is **still climbing**, every hour.

Nobody on the team has touched the prototype in months. But its key, an API key with access to paid AI models, was still sitting in an old configuration file. Someone found it, and has been using it **day and night**, for themselves and for others they sell access to.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-28-la-facture/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 28: the API key and the bill" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 88 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **LLMjacking, May 2024.** The Sysdig threat research team [described an attack](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/) in which stolen cloud credentials were used to reach AI models hosted by cloud providers, at the account owner's expense, and named it **LLMjacking**. Access was also resold to others. Their worst-case estimate for one victim: **more than 46,000 dollars a day**.
- **Worse with newer models, September 2024.** A [follow-up](https://sysdig.com/blog/growing-dangers-of-llmjacking) raised that estimate to **over 100,000 dollars a day** with the most expensive models, and described attackers adapting quickly: checking which models a key can reach, turning them on, and hiding their tracks.

These are researchers' estimates of what an open key can cost, not totals of recorded losses. But the mechanism is simple, and it doesn't need AI to work: any key that spends money works the same way.

## How it works, without jargon

An API key is a **tap**. Whoever holds it can open it, and **you pay for the water**.

```mermaid
flowchart LR
  L[Key leaks: code, screenshot, old project] --> B[Robots find it]
  B --> U[Paid AI models, day and night]
  U --> F[Your bill]
  C[Budget, alert, end date] -. caps .-> U
```

Keys leak in boring ways: committed to a code repository, pasted into a chat, visible in a screenshot or a demo video, left in a prototype nobody watches anymore. And **robots scan for them all day**, on public code sites and elsewhere, within minutes of a leak.

So the question isn't only *where is the key?* It's **how much can it spend before someone notices?** A key with no budget, no alert and no expiry date is a tap with no limit.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Typical chain**: a long-lived cloud access key or AI provider key exposed (repository, CI logs, container image, client-side code, exploited app); automated validation of the key; enumeration of the models it can reach; sometimes enabling models that were off; then traffic through a reverse proxy that resells access.
- **No long-lived keys**: use workload identity and short-lived credentials; keep any remaining secret in a vault with rotation; never ship provider keys to browsers or mobile apps; go through your own backend.
- **Least privilege for AI**: scope the role to the exact models and actions needed; deny "enable model access" and similar management actions to application roles; separate accounts per project.
- **Spending guardrails**: budgets and anomaly alerts per account and per project, quotas per key, provider-side spending caps where available; treat a sudden cost spike as a security alert, not a finance one.
- **Detection**: secret scanning with push protection in repositories; alerts on model invocations from unusual regions, IPs or at unusual volume; logging of AI API calls.
- **Hygiene**: an inventory of keys with owners; delete keys and accounts of dead prototypes.
</details>

## Why it works

- **Prototypes are forgotten.** The hackathon ended; the key didn't.
- **Keys don't expire** by default, and nobody owns them once the project stops.
- **Robots are faster than people.** A leaked key is tested within minutes.
- **Nobody watches small accounts.** Test and sandbox accounts often have no budget alert at all.
- **AI is expensive per call.** A key that used to cost little can burn thousands quickly.

## The signs

- A **cost spike** on an account or project that should be quiet.
- AI **models enabled** that the team never asked for, or calls from **regions** you don't use.
- Keys **older than a year**, or with no known owner.
- Keys in **code, CI logs or client apps**, flagged by secret scanning (or never scanned).
- Cloud accounts with **no budget or alert** configured.

## What to do

**For you**
1. **Never paste a key** into code, a chat, a ticket or a screenshot. Use the vault or environment your team provides.
2. When a project ends, **delete its keys** and close its access.
3. If you think a key leaked, **say so immediately**: revoking it costs nothing, waiting costs a lot.

**For your team or company**
1. A **budget and an alert on every cloud account**, even the small test ones, with someone who receives it.
2. An **inventory of keys** with an owner and an end date.
3. Treat an unexplained cost spike as a **security incident**.

**For the platform**
1. **Short-lived credentials** and a vault; no provider keys in clients.
2. Keys **limited to one model** and one project, with quotas and **spending caps**.
3. **Secret scanning** with push protection, and alerts on unusual AI usage.

## If it already happened

- **Revoke the key now**, then look for others in the same place.
- **Check what was turned on**: models enabled, new roles, new users; switch off what you didn't ask for.
- **Read the logs** to see since when and from where it was used.
- **Contact the cloud or AI provider's support**: explain it was abuse; some will review the charges.
- Then **fix the leak**: remove the key from history, rotate related secrets, and add the guardrails above.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the community store's **Case file 11: the open tap** is inspired by the 2024 attack: in **1. The bill** you read an invoice like a log, in **2. The open tap** you find the forgotten key and measure what it can spend, and in **3. A budget on the tap** you give it limits. The last mission tells the facts, with its source.

{{< alert "circle-info" >}}
**Takeaway**

- A key with no limit is an open tap.
- Give every key a budget, an alert, and an end date.
- A cost spike is a security alert.
{{< /alert >}}

*Next episode, Wednesday: the old door nobody closed.*

## Sources

- Sysdig, [LLMjacking: Stolen Cloud Credentials Used in New AI Attack](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/) (May 2024)
- Sysdig, [The Growing Dangers of LLMjacking: Evolving Tactics and Evading Sanctions](https://sysdig.com/blog/growing-dangers-of-llmjacking) (September 2024)
