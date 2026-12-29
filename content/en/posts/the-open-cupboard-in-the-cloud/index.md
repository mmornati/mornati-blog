---
title: "Ordinary Attacks, Episode 25: the Open Cupboard in the Cloud"
categories:
- security
tags:
- security
- cloud
- iam
- least-privilege
- ordinary-attacks
date: '2027-02-02T08:00:00+01:00'
draft: false
slug: the-open-cupboard-in-the-cloud
translationKey: ordinary-attacks-25
series:
- Ordinary Attacks
series_order: 25
cover: cover.jpg
showHero: true
description: "In front of a bank's website stands a filter whose job is to stop bad requests, and to do it, it holds a key to the cloud; someone finds that the filter will fetch an internal address on request, gets its key, and that key opens every cupboard: hundreds of folders of customer files. In 2019 this exposed data on about 106 million people at a large US bank, and the regulator later fined it 80 million dollars. Why in the cloud the question isn't only who can reach a service but what its key opens if borrowed, and how one narrow role per service keeps a mistake on a single shelf."
summary: "In the cloud, every service carries a key. One day, one of them will be borrowed. A firewall whose role could read every storage bucket, data on about 106 million people, an 80-million-dollar fine, and the least-privilege habits that keep a misconfiguration small."
mastodon: |-
  Ordinary Attacks, episode 25: a filter protects a bank's website, and its cloud role can also read every storage bucket. In 2019 that exposed data on about 106 million people at Capital One, and an $80 million fine followed. In the cloud, also ask what a service's key opens once someone borrows it.

  #Cybersecurity #CloudSecurity #LeastPrivilege #IAM
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 25 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

In front of a bank's website stands a filter, a web application firewall. Its job is to stop bad requests before they reach the site. To do that job in the cloud, it carries a key, a **role**, that lets it read its own settings.

Someone notices that the filter can be asked to fetch an address on their behalf, including an **internal** one, inside the cloud. And at one of those internal addresses, the cloud hands any machine that asks the temporary credentials of its role.

So now someone outside holds the filter's key. And that key wasn't for one shelf. It could **list and read every storage cupboard** in the account: hundreds of folders of customer files, credit card applications, years of history.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-25-le-placard/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 25: the open cupboard in the cloud" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 90 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Capital One, 2019.** In July 2019, the US bank [announced](https://www.capitalone.com/digital/facts2019/) that an outside individual had obtained data on about **100 million people in the United States and about 6 million in Canada**, mostly from credit card applications, including some Social Security and bank account numbers. The access came through a **misconfigured web application firewall** in its cloud environment, whose role had far more permissions than it needed, including reading the storage where the data sat.
- **The regulator, 2020.** In August 2020, the US banking regulator OCC [imposed an 80-million-dollar penalty](https://www.occ.treas.gov/news-issuances/news-releases/2020/nr-occ-2020-101.html), not for the attack itself but for the bank's **failure to assess the risks properly before moving significant operations to the public cloud**, and to fix the weaknesses in time.

Nothing was "hacked" in the cloud provider. Every piece worked as configured. The configuration was the problem.

## How it works, without jargon

In the cloud, services don't use passwords typed by people. Each one carries a **role**: a key that says what it may do. The filter's role, the website's role, the backup job's role.

```mermaid
flowchart LR
  I[Internet] --> F[Filter]
  F -->|its role| R{What does the key open?}
  R -->|today| ALL[Every storage cupboard]
  R -->|should be| ONE[Its own settings only]
```

So there are always two questions, and teams usually ask only the first:

1. **Who can reach this service?** (the firewall, the network rules)
2. **If someone borrows its key, what does that key open?** (the role's permissions)

The answer to the second question is your real blast radius. A filter needs to read its own settings, not the customer files. **One key, one shelf.**

<details>
<summary><strong>For the technical readers</strong></summary>

- **The chain**: server-side request forgery (SSRF) in an exposed component, reaching the instance metadata service, which returned the role's temporary credentials; the role allowed listing and reading S3 buckets.
- **Metadata hardening**: enforce IMDSv2 (session tokens, hop limit 1) on every instance; block metadata access from containers that don't need it.
- **Least privilege per role**: no wildcards on actions or resources; scope to the exact bucket and prefix; use access analysers to find unused permissions and prune them.
- **Guardrails**: account-level "block public access" for storage, service control policies that forbid making buckets public or attaching admin policies, and VPC endpoint policies that restrict which buckets can be reached.
- **Detection**: alert on `ListBuckets` / bulk `GetObject` from unusual roles, on credentials used from outside your network, and on spikes in data transfer.
- **Data protection**: encrypt with customer-managed keys whose policy doesn't trust the same broad role; separate sensitive data into its own account.
</details>

## Why it works

- **Roles are invisible.** Nobody sees a key hanging on a service; it's a line in a policy.
- **"Make it work" means wide permissions.** Narrowing them takes time, and the deadline is tomorrow.
- **Network thinking.** Teams secure who can reach a service and forget what the service itself can reach.
- **Permissions only grow.** Rights get added for a test, a migration, an incident, and never removed.
- **Cloud moves fast.** Infrastructure is created by code in minutes; reviews happen, if at all, later.

## The signs

- Roles with **wildcards** (`*`) on actions or resources.
- A front-facing component (firewall, proxy, web server) whose role can **read data stores**.
- Storage spaces that are **public**, or "temporarily" opened to share a file.
- No one can say **what each role can do**, or who owns it.
- No alert when a role suddenly **lists every bucket** or downloads in bulk.

## What to do

**For you**
1. Never open a storage space to the internet, **even for a minute**, even to share one file; use a short-lived signed link instead.
2. When you create a role, start from **nothing** and add only what the service needs.
3. Ask, for every service you build: **if its key leaked tomorrow, what could someone read?**

**For your team or company**
1. Keep a **list of every storage space and every role**, with an owner, reviewed every quarter.
2. Make "what does this key open?" part of **design and code review**.
3. Treat cloud moves as a **risk assessment**, not only a migration project.

**For the platform**
1. **One narrow role per service**, scoped to exact resources; prune unused permissions.
2. **Public access blocked by default** at account level, and metadata service hardened.
3. **Alert** on listing everything, bulk downloads and credentials used from outside.

## If it already happened

- **Revoke the role's sessions** and rotate its credentials; tighten its policy before restoring it.
- **Read the cloud audit logs** to see exactly which objects were listed and read, and from where.
- **Identify the data** exposed and the people concerned; preserve the logs.
- **Notify**: the regulator (in the EU, within 72 hours) and the people concerned if the risk is high.
- Afterwards, **review every role** of the same kind, not just this one.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Season 6: head in the cloud** walks through the usual cloud mistakes: **1. The open bucket**, **2. The pipeline's token**, **3. Too many rights** and **4. The consent**. In the community store, **Case file 05: the role that was too wide** is inspired by the 2019 bank breach: in **1. The configuration review** you find the role, in **2. The gateway that helps too much** you show how far it leads without touching a single customer file, and in **3. Least privilege** you close it.

{{< alert "circle-info" >}}
**Takeaway**

- In the cloud, every service carries a key. One day, one of them will be borrowed.
- Ask what each key opens, not only who can reach the service.
- One key, one shelf.
{{< /alert >}}

*Next episode, Thursday: the QR code on the parking meter.*

## Sources

- Capital One, [Information on the Capital One cyber incident](https://www.capitalone.com/digital/facts2019/) (July 2019)
- Office of the Comptroller of the Currency, [OCC assesses $80 million civil money penalty against Capital One](https://www.occ.treas.gov/news-issuances/news-releases/2020/nr-occ-2020-101.html) (August 2020)
