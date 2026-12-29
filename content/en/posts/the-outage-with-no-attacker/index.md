---
title: "Ordinary Attacks, Episode 21: the Outage With No Attacker"
categories:
- security
tags:
- security
- resilience
- business-continuity
- updates
- ordinary-attacks
date: '2027-01-25T08:00:00+01:00'
draft: false
slug: the-outage-with-no-attacker
translationKey: ordinary-attacks-21
series:
- Ordinary Attacks
series_order: 21
cover: cover.jpg
showHero: true
description: "Friday morning, every check-in screen at the airport turns blue, then the clinic's, then the bank's, and nobody broke in: a security update pushed to every machine at once made them all fall at once. In July 2024, one faulty content file from a security vendor crashed about 8.5 million Windows computers, each to be repaired by hand, often with a recovery key stored on a machine that was down too. Why availability is part of security, why rings beat \"everyone at once\", and the question every team should answer before that day: if everything is down, how do we keep working?"
summary: "Not every incident has an attacker. A security update that crashed 8.5 million computers in a morning, recovery keys locked inside the machines that needed them, and how rings, a paper fallback and a rehearsed plan turn \"everything stops\" into \"some things slow down\"."
mastodon: |-
  Ordinary Attacks, episode 21: every screen at the airport turns blue, then at the clinic, then at the bank, and nobody broke in. In July 2024 one faulty CrowdStrike file crashed about 8.5 million Windows machines, many repaired by hand. Why updates should go out in rings, and the question to settle before that day.

  #Cybersecurity #Resilience #SysAdmin
---

{{< badge >}}At work{{< /badge >}}

*Episode 21 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Friday, 7:10 a.m. At the airport, every check-in screen turns blue, restarts, and turns blue again. Queues grow. Staff start writing boarding lists by hand.

At the clinic next door, the same. Appointments, prescriptions, the waiting-room display: all blue. And at the bank. And at the TV channel down the road.

Nobody broke in. There's no ransom note, no stolen data. A security update, pushed to every machine at the same minute, made them all fall at the same minute.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-21-la-panne/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 21: the outage with no attacker" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 82 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

On 19 July 2024, CrowdStrike, a security vendor whose protection software runs on many company computers, pushed a routine content update to its Windows sensors. The file was faulty. Machines that received it crashed, restarted, and crashed again.

- Microsoft estimated that [about 8.5 million Windows devices](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) were affected, less than one percent of all Windows machines, but concentrated in companies that run critical services: airlines, hospitals, banks, broadcasters.
- The fix couldn't be pushed remotely to a machine that wouldn't start. Many had to be repaired **one by one, by hand**, in recovery mode, and machines protected by disk encryption asked for their **recovery key**. In some companies, those keys were stored in a system that was itself down.
- CrowdStrike's [root cause analysis](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/) describes a mismatch between the file and the code reading it, a validator that let it through, and a release that went to everyone at once. Among the fixes: **staged deployment in rings**, starting with a small canary group, and more control for customers over when content updates arrive.

No attacker, and yet one of the largest IT incidents ever. Security isn't only about keeping intruders out; it's also about keeping things running.

## How it works, without jargon

When everything gets the same change at the same moment, a single mistake becomes everyone's problem at once. There's no time to notice, no machine left untouched to fall back on.

**Rings** change that. The update goes first to a few machines (the canary), then to a larger group, then to everyone, with time in between to watch and to stop.

```mermaid
flowchart LR
  U[Update] --> C[Canary: a few machines]
  C -->|all fine| R[Ring 2: 10%]
  R -->|all fine| A[Everyone]
  C -->|crash| S[Stop and roll back]
```

And because some days nothing will help, the other half of the answer is a question to settle in advance: **if everything is down, how do we keep working?**

<details>
<summary><strong>For the technical readers</strong></summary>

- **Rings for your own deployments**: canary hosts, then cohorts, with automatic health checks and a kill switch. Apply it to OS patches, config changes, agent upgrades.
- **Vendor update policies**: many endpoint and SaaS vendors now let you choose N-1 sensor versions or staged content channels. Use them for production fleets, and keep a few machines on the fast lane to see problems first.
- **Recovery keys outside the blast radius**: BitLocker/FileVault recovery keys escrowed somewhere that doesn't depend on the machines being fixed (offline export, separate tenant, printed in a safe), and tested access.
- **Out-of-band access**: remote consoles, IPMI/iLO, or a documented "boot to recovery" procedure that doesn't need the broken agent.
- **Rebuild from scratch**: being able to reimage quickly turns hand repair into automation.
- **Exercise**: a tabletop where "every Windows machine is down" is the scenario, including who has the keys and who decides.
</details>

## Why it works

- **Speed is a feature.** Security vendors push content fast to block new threats, which is also why a bad file spreads fast.
- **Same software everywhere.** Uniform fleets are easy to manage and fail all together.
- **Trusted updates skip the queue.** Changes from a security vendor are rarely staged like your own.
- **The fallback depends on the failure.** Recovery keys, runbooks, even the status page sit on the systems that are down.
- **Nobody rehearses "everything".** Plans cover one server down, not the whole office.

## The signs

- All machines get **every update at the same time**, with no staging.
- **Recovery keys** stored only in a system that needs working computers to reach.
- No one can say **how the team works** if the main system is down for a day.
- The **continuity plan** is a document nobody has opened since it was written.
- No list of **critical phone numbers** or procedures on paper.

## What to do

**For you**
1. Keep **a way to work without the system**: a printed contact list, the IT phone number, a paper form for the essentials.
2. Know **who to call** when your computer won't start, and don't try random fixes from the internet.
3. If you're travelling or need care that day, keep **essentials offline**: printed tickets, booking references, prescriptions.

**For your team or company**
1. Write a **plan for "everything is down"**: what stops, what continues on paper, who decides, how you communicate.
2. **Practise it once a year**, even for an hour.
3. Keep **recovery keys and runbooks somewhere that still works** when the main system doesn't.

**If you're technical**
1. **Roll out every update in rings**, your own and your vendors' where you can choose.
2. Keep **out-of-band access** and a tested way to rebuild machines quickly.
3. **Test** access to recovery keys from outside the main environment.

## If it already happened

- **Stop the rollout** if it's yours; pause updates if it's a vendor's and you can.
- **Switch to the fallback**: paper, phones, manual procedures. Tell people what to do, not just that it's broken.
- **Prioritise** the machines that matter most (care, payments, safety) and repair in that order.
- **Track recovery keys**: who requested which, so that sensitive keys are rotated afterwards.
- Afterwards, write down **what you missed**, and fix the plan, not just the machines.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the community store's **Case file 24: the Friday of the counters** is inspired by the July 2024 outage, with no attacker at all. In **1. Every counter at once** you find the faulty file in the journal of a counter stuck in recovery mode, in **2. The keys in the safe** you repair in the right order, and in **3. The rings** you set up delivery rings so the next bad update stops at the canary.

{{< alert "circle-info" >}}
**Takeaway**

- Not every incident has an attacker. Keeping things running is part of security.
- Updates in rings: a few machines first, with time to stop.
- Plan for the day everything stops, and keep the keys somewhere that still works.
{{< /alert >}}

*Next episode, Wednesday: "I'm not a robot… now paste this".*

## Sources

- Microsoft, [Helping our customers through the CrowdStrike outage](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) (20 July 2024)
- CrowdStrike, [Channel File 291 incident: root cause analysis is available](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/) (August 2024)
