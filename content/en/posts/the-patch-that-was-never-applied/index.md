---
title: "Ordinary Attacks, Episode 14: the Patch That Was Never Applied"
categories:
- security
tags:
- security
- devsecops
- patching
- vulnerability-management
- sbom
- log4j
- ordinary-attacks
date: '2027-01-11T08:00:00+01:00'
draft: false
slug: the-patch-that-was-never-applied
translationKey: ordinary-attacks-14
series:
- Ordinary Attacks
series_order: 14
cover: cover.jpg
showHero: true
description: "A security bulletin on Monday, critical flaw, patch available; a ticket that says \"after the release\"; and two months later, a request on the customer portal that nobody recognises. In 2017 a credit bureau got the alert in March and was breached in May through the one portal nobody had patched, exposing 145 million people; in 2021, six months after the Log4Shell fix, attackers were still getting in through unpatched servers. Why the patch is a race you're in whether you like it or not, and the three things that win it: know where the component is, start with what faces the internet, and check what really runs."
summary: "Most breaches don't need a new flaw, just an old one with a patch nobody installed. How a credit bureau and the Log4Shell aftermath showed it, why attackers read the same bulletins you do, and why \"deployed\" isn't \"running\"."
mastodon: |-
  Ordinary Attacks, episode 14: the bulletin arrives on day 1, the ticket says "after the release", and on day 62 someone else has read the bulletin too. Equifax was alerted in March 2017 and breached in May, through the one portal nobody had patched. Three things win that race, and "deployed" is not the same as "running".

  #Cybersecurity #PatchManagement #DevOps
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 14 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Monday morning, day 1. A security bulletin arrives: *critical flaw in the web framework, patch available, exploitation expected soon*. Someone opens a ticket: *Apply framework patch. To do, after the release.*

The release slips by a week. Then another. Then the holidays. The ticket stays in the column where tickets go to wait.

Day 62. In the customer portal's logs, a request nobody recognises: a strange parameter, a `200 OK` answer. The patch has been available for two months. It's still not running.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-14-le-correctif/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 14: the patch that was never applied" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 98 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **A credit bureau, 2017.** On 7 March 2017, the Apache Struts project announced a critical flaw and [released the fix the same day](https://news.apache.org/foundation/entry/media-alert-the-apache-software). Equifax was alerted the next day and forwarded the alert internally, but its online dispute portal, which ran Struts, was never patched. From mid-May, attackers came in through that portal and stayed 76 days, running thousands of database queries. According to the US Government Accountability Office, [the personal data of at least 145.5 million people](https://www.gao.gov/assets/gao-18-559-highlights.pdf) was exposed. An expired certificate on an inspection device also meant nobody saw the data leaving.
- **A logging library, 2021.** In December 2021, Log4Shell hit Log4j, a logging library hidden inside thousands of products, many of which their owners didn't know contained it. Six months later, in June 2022, the US cyber agency CISA warned that attackers were [still exploiting it on unpatched internet-facing servers](https://www.cisa.gov/news-events/alerts/2022/06/23/malicious-cyber-actors-continue-exploit-log4shell-vmware-horizon), and told organisations that hadn't patched to assume they'd been compromised.

Neither attack needed a new, unknown flaw. The fix was public. It just wasn't installed.

## How it works, without jargon

When a patch comes out, **the attackers read the bulletin too**. The fix itself shows where the hole was. Within days, sometimes hours, there's working attack code, and robots scan the whole internet for systems that answer with the old version.

```mermaid
flowchart LR
  B[Bulletin and patch published] --> A1[Attackers study the fix]
  A1 --> A2[Working attack in days]
  A2 --> A3[Whole internet scanned]
  B --> Y1[Where do we run it?]
  Y1 --> Y2[Internet-facing first]
  Y2 --> Y3[Check what really runs]
```

So you're in a race, whether you like it or not. Three things decide it:

1. **Knowing where the component is.** Log4j was inside products people had bought, inside other libraries. If you don't have a list of what you run, the first week is spent looking.
2. **Starting with what faces the internet.** Severity scores are the same for everyone; exposure isn't. A critical flaw on a server only reachable internally can wait a few days; the customer portal can't.
3. **Checking what really runs.** "Deployed" is what the deployment robot says. "Running" is what the server answers when you ask its version. A failed rollout, an old image cached somewhere, a server nobody listed: the patch can be "done" and still absent.

<details>
<summary><strong>For the technical readers</strong></summary>

- **SBOM at every build** (CycloneDX or SPDX), stored with the artefact, so "are we affected?" is a query, not an investigation. Include bought software: ask vendors for theirs.
- **Prioritise by exploitation and exposure**, not CVSS alone: CISA's [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) and EPSS scores tell you what is being used now; your asset inventory tells you what is reachable.
- **Set deadlines by exposure**: internet-facing and exploited in days (or hours), internal in weeks, with an owner and an exception process that expires.
- **Verify the running version** after every deploy (a version endpoint, a package query on the host, an image digest check), and alert when it doesn't match the release.
- **When you can't patch**: mitigate (WAF rule, disable the feature, isolate the host), then hunt for intrusion from the date the flaw became public, not from the date you patched. CISA's Log4Shell advice was exactly that: assume compromise.
- Monitor the monitors: Equifax's blind spot was an inspection device with a certificate expired for months.
</details>

## Why it works

- **Patching competes with everything else.** Features have deadlines and owners; the patch ticket has neither.
- **"If it works, don't touch it."** Updates can break things, so teams wait, and the wait becomes the risk.
- **Nobody knows what's inside.** A library inside a product inside a server: the bulletin doesn't say "you", so nobody feels concerned.
- **Severity without context.** Hundreds of "critical" alerts a month, all with the same red badge, and no way to see which one faces the internet.
- **The robot says "succeeded".** Everyone trusts the green tick, nobody asks the server.

## The signs

- Tickets titled **"apply patch"** older than a month, especially on internet-facing systems.
- A **bulletin** about a component you're "not sure" you use.
- Servers or appliances that **nobody owns** in the inventory, or that aren't in it at all.
- A version reported by the server that **doesn't match** what was deployed.
- Strange requests in the logs **just after** a public bulletin about a product you run.

## What to do

**For you**
1. Accept **updates** on your phone, computer and router, and don't postpone the restart for weeks: that's when the patch actually applies.
2. Replace devices and apps that **no longer receive updates**.
3. At work, if you see a security bulletin about a tool your team uses, **say it**. Nobody minds a duplicate.

**For your team or company**
1. Keep **a list of what you own and run**: servers, applications, appliances, and the main components inside them.
2. Set **deadlines by exposure**: days, not months, for what faces the internet; give each patch an owner.
3. Treat an overdue patch as a **risk to be accepted by someone with the authority**, not a ticket that quietly ages.

**For the platform**
1. Produce a **bill of materials at every build** and query it when a bulletin lands.
2. Use the **known-exploited list** as your first priority, before raw severity.
3. **Check the running version** after every deployment, and alert on mismatch.

## If it already happened

- **Patch or mitigate now** (disable the feature, filter the request, isolate the host) on everything exposed.
- **Look back from the bulletin date**, not from today: search the logs for exploitation attempts since the flaw became public.
- If you find signs of entry, **treat it as an intrusion**: isolate, change credentials, call for help (in France, Cybermalveillance or your incident response provider).
- **Find all the other places** the same component runs, including bought products: ask your vendors.
- Afterwards, write down **why the patch waited**, and fix that, not just the server.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **The Friday patch** follows a small software publisher with three security bulletins in the same week: in **1. Three alerts** you inventory the products with `sbom --vuln` and decide by exposure, in **2. What really runs** you discover that Friday's "successful" deployment never arrived and find why the old version came back, and in **3. The patch policy** you write the rules. In the community store, **Case file 20: the forgotten patch** is inspired by the 2017 credit bureau breach (the forgotten component, the blinded inspection device), and **Case file 25: the remote lookup** by Log4Shell: find the affected servers, including inside bought software, protect what you can't patch, and look for whoever came through before.

{{< alert "circle-info" >}}
**Takeaway**

- When a patch comes out, attackers read the bulletin too. It's a race.
- Know what you own, start with what faces the internet.
- Deployed isn't running: check the version the server actually answers.
{{< /alert >}}

*Next episode, Wednesday: the backup that was empty.*

## Sources

- The Apache Software Foundation, [Media alert: the Apache Software Foundation confirms Equifax data breach due to failure to install patches provided for Apache Struts exploit](https://news.apache.org/foundation/entry/media-alert-the-apache-software) (September 2017)
- US Government Accountability Office, [Data protection: actions taken by Equifax and federal agencies in response to the 2017 breach, GAO-18-559](https://www.gao.gov/assets/gao-18-559-highlights.pdf) (August 2018)
- CISA, [Malicious cyber actors continue to exploit Log4Shell in VMware Horizon systems](https://www.cisa.gov/news-events/alerts/2022/06/23/malicious-cyber-actors-continue-exploit-log4shell-vmware-horizon) (June 2022)
