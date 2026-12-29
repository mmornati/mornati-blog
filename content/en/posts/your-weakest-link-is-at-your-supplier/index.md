---
title: "Ordinary Attacks, Episode 20: Your Weakest Link Is at Your Supplier"
categories:
- security
tags:
- security
- supply-chain
- third-party-risk
- oauth
- saas
- ordinary-attacks
date: '2027-01-23T08:00:00+01:00'
draft: false
slug: your-weakest-link-is-at-your-supplier
translationKey: ordinary-attacks-20
series:
- Ordinary Attacks
series_order: 20
cover: cover.jpg
showHero: true
description: "Two years ago, marketing plugged a chat widget into the customer database with one click on \"Allow\"; tonight, at the widget's vendor, someone steals its access key; by morning every support ticket has been copied, including the ones where people pasted passwords. In 2013 a retail chain lost about 40 million cards through its refrigeration contractor's login; in 2025, tokens stolen from a chat tool's vendor opened the customer databases of many companies at once. Why every supplier with access holds one of your keys, and the three questions to ask about each one: what does it open, until when, and who would notice if it were used at night?"
summary: "Your security doesn't stop at your own walls: it includes every key you've handed to a contractor, a SaaS app or an integration. A refrigeration contractor's login behind a 40-million-card theft, a chat connector that exported CRMs across companies, and how to keep a supplier's bad day from becoming yours."
mastodon: |-
  Ordinary Attacks, episode 20: two years ago someone clicked "Allow" to connect a chat widget to the customer database. Tonight its vendor gets robbed, and the key still works. In 2013 the way into Target, and 40 million cards, was the login of a refrigeration contractor. Three questions to ask about every key you handed out.

  #Cybersecurity #SupplyChain #OAuth
---

{{< badge >}}At work{{< /badge >}}

*Episode 20 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Two years ago, the marketing team plugged a chat widget into the company's customer database, to answer visitors faster. A consent screen appeared: *ChatWidget wants to read and export all records, access support tickets, offline access.* One click on **Allow**, and it worked. Nobody has thought about it since.

Tonight, at the widget's vendor, someone breaks in and steals the access keys of its customers' integrations. On your side, nothing happens: the key is valid, the requests look like the widget's usual traffic.

At 2:14 a.m., an export starts: 48,210 support tickets. By morning, they're all gone, including ticket 8812, where a customer, trying to be helpful, had pasted an admin password.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-20-le-prestataire/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 20: your weakest link is at your supplier" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 88 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **A retail chain and its refrigeration contractor, 2013.** At the end of 2013, attackers stole the details of about 40 million payment cards from the tills of Target, the US retail chain. Their way in, as [Krebs on Security revealed](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/), was the network login of a small heating and refrigeration contractor, which had access for billing and project management. From that supplier access, the attackers made their way to the payment systems.
- **A chat tool's integration, 2025.** In August 2025, attackers stole the OAuth tokens that Salesloft's Drift chat tool used to connect to its customers' Salesforce instances. According to [Google's threat intelligence team](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift), they used them to export large volumes of data from many companies' CRMs, then searched it for access keys, passwords and tokens that people had pasted into records and tickets. Salesforce itself wasn't breached; the tokens were simply valid.

In both cases, the victims' own defences weren't broken through. The attackers walked in with a key that a supplier legitimately held.

## How it works, without jargon

Every supplier with access to your systems holds **one of your keys**: the maintenance contractor's VPN account, the payroll provider's login, the SaaS app connected to your mailbox, the integration plugged into your CRM. If that supplier gets robbed, the key works just as well for the thief, and your alarms see a familiar visitor.

```mermaid
flowchart LR
  V[Supplier robbed] --> K[Their key to your systems]
  K --> Y[Your systems: key valid, no alarm]
  Y --> D[Data exported]
  K -. limited scope .-> S[Only what the task needs]
  K -. end date .-> E[Expired key: nothing]
```

So for each key you've handed out, three questions:

1. **What does it open?** "Read and export all records" for a chat widget is a lot.
2. **Until when?** "Offline access, no expiry" means forever, including long after anyone remembers it.
3. **Who would notice if it were used at night?** An export of 48,000 tickets at 2 a.m. should wake someone.

The fewer doors each key opens, the less a stolen key costs.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Inventory OAuth grants and connected apps** in every SaaS (CRM, mail, drive, code forge): who authorised what, with which scopes, when last used. Revoke what's unused.
- **Scope down**: read-only where possible, specific objects rather than "full access", no `offline_access` / refresh tokens unless required.
- **IP restrictions and session policies** on connected apps where the platform supports them, so a stolen token only works from the vendor's known ranges.
- **Monitor API usage**: bulk queries, unusual objects, exports outside business hours; most SaaS platforms expose event logs that rarely get read.
- **Secrets don't belong in tickets**: scan CRM, helpdesk and chat for keys and passwords, rotate what you find, and add a DLP rule or a warning.
- **Vendor access to networks**: segmented, time-boxed, with MFA, through a bastion, never flat access to the internal network (the 2013 lesson).
- **Contracts**: breach notification delays, right to audit, and a named contact for the day it happens.
</details>

## Why it works

- **One click on "Allow".** Connecting an app takes seconds; nobody reads the scopes.
- **Nobody owns the list.** Marketing connected the widget, IT doesn't know it exists, the vendor changed hands since.
- **Valid keys raise no alarm.** Security tools look for break-ins, not for a known integration doing a big export.
- **Tickets become vaults.** Customers and colleagues paste passwords and keys into support threads to "save time".
- **Small suppliers, big access.** The contractor's security budget is a fraction of yours, but their key opens your door.

## The signs

- **Connected apps** nobody can explain, or whose owner has left.
- Integrations with **full access and no expiry** for a job that needs a tiny part.
- **Bulk exports** or API calls at unusual hours from an integration.
- Supplier accounts with access to the **whole internal network**.
- **Passwords or keys** in tickets, chat threads or CRM notes.

## What to do

**For you**
1. **Never paste a password or an access key** into a ticket, a chat or an email, even with support. Use the vendor's secure channel, or change the password right after.
2. Before connecting an app to your work account, **read what it asks for**, and ask IT if it's more than it needs.
3. If a supplier tells you it was breached, **take it seriously**: change what they could have seen.

**For your team or company**
1. Keep **a list of every supplier and connected app** with access to your tools: what it opens, who owns it, when it ends.
2. Give **the minimum rights**, an **end date**, and review the list every quarter.
3. Ask suppliers to **tell you within days** when they're breached, and know who to call.

**If you're technical**
1. **Alert on unusual exports** and API usage from integrations.
2. **Rotate integration tokens** regularly, and revoke the ones nobody uses.
3. **Scan tickets and CRM** for secrets, and rotate what you find.

## If it already happened

- **Revoke the supplier's tokens and accounts** straight away; reconnect later, with fewer rights.
- **Read the platform's API and audit logs** to see what was queried and exported, and when.
- **Search the exported data for secrets** (keys, passwords, tokens) and rotate every one of them: that's what the attackers will try next.
- **Assess and notify**: if personal data left, the usual breach obligations apply, even if the hole was at the supplier.
- Afterwards, **review every connected app**, not just this one.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), three community case files cover this from the defence side. **Case file 36: the refrigeration contractor** is inspired by the 2013 card theft: you follow the tills' data out, then trace it back to a contractor account that should never have seen them. **Case file 41: the chat connector** is the 2025 case: in **1. Converso's token** you read the API log and remove the token, and in **2. What the tickets said** you search the exported tickets for the keys people had pasted. **Case file 13: the diagnostic file** shows another supplier path: an admin session pulled from a file attached to a support ticket at an identity provider.

{{< alert "circle-info" >}}
**Takeaway**

- Every supplier with access holds one of your keys.
- For each: what does it open, until when, who would notice at night?
- Never paste a secret into a ticket or a chat.
{{< /alert >}}

*Next episode, Monday: the outage with no attacker.*

## Sources

- Krebs on Security, [Target hackers broke in via HVAC company](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/) (February 2014)
- Google Threat Intelligence Group, [Widespread data theft targets Salesforce instances via Salesloft Drift](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) (August 2025)
