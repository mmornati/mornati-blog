---
title: "Ordinary Attacks, Episode 30: the Alert Nobody Read"
categories:
- security
tags:
- security
- detection
- soc
- incident-response
- ordinary-attacks
date: '2027-02-12T08:00:00+01:00'
draft: false
slug: the-alert-nobody-read
translationKey: ordinary-attacks-30
series:
- Ordinary Attacks
series_order: 30
cover: cover.jpg
showHero: true
description: "On the security screen, hundreds of alerts scroll by, like every night; one is red, malware, highest severity; someone sees it and passes it on, nobody acts, and three weeks later millions of bank cards are gone. In 2013 a large US retailer's brand-new detection tool raised the alarm several times; the alerts were escalated, then left without action, and about 40 million cards were stolen. Why an alert with no owner is just information, how the real one drowns in noise, and what makes a good alert: rare, clear, with a name and a first action."
summary: "The tool rang, the alert was seen, forwarded, and nobody acted. Why detection without response changes nothing, how alert noise and missing owners let the important one slip by, and how to build fewer alerts that someone actually acts on."
mastodon: |-
  Ordinary Attacks, episode 30: one red line among hundreds of alerts. Someone sees it, forwards it, and nobody acts. In 2013 the new detection tool at Target raised the alarm several times before 40 million cards were gone. An alert without an owner is just information. A good one is rare, clear, and has a name and a first action.

  #Cybersecurity #BlueTeam #Monitoring
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 30 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Tuesday, 10:47 p.m. On the security screen, alerts scroll by: a port scan, a failed login, a certificate about to expire. Hundreds of them, like every night.

One line is red: **malware, critical.** The person on duty sees it, writes it up, and forwards it to the team in charge.

Nobody acts. Not that night, not the next. Three weeks later, millions of bank cards have been copied at the checkouts.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-30-l-alerte/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 30: the alert nobody read" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 86 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Target, late 2013.** The attackers came in through a supplier's access (we told that part in [episode 20](/your-weakest-link-is-at-your-supplier/)). As they installed malware on the checkout systems, Target's **brand-new detection tool raised the alarm, several times**, at its highest severity. The team monitoring it around the clock wrote it up and warned the security team at headquarters. According to [Bloomberg Businessweek](https://www.bloomberg.com/news/articles/2014-03-13/target-missed-warnings-in-epic-hack-of-credit-card-data), nothing followed.
- **The Senate.** A US Senate Commerce Committee staff report (March 2014) also concluded that Target appeared to have failed to respond to multiple automated warnings from its anti-intrusion software.
- **The result.** About **40 million payment cards** and personal information on up to **70 million people** were stolen, according to the company. Asked about the alerts, [a spokeswoman said](https://www.bankinfosecurity.com/did-target-ignore-security-warning-a-6630) that, with hindsight, the company was investigating whether different judgments would have changed the outcome.

Experts quoted at the time pointed to the obvious: a security team that receives **hundreds or thousands of alerts a day** can easily miss, or downplay, the one that matters.

## How it works, without jargon

Detection is only half the job. An alert that **nobody acts on** protects nothing.

```mermaid
flowchart LR
  T[Detection tool] --> A[Thousands of alerts]
  A --> N{Owner and plan?}
  N -->|no| W[Everyone sees it, everyone waits]
  N -->|yes| R[Someone acts, in minutes]
```

Two things make alerts fail:

1. **Noise.** When every alert is "urgent", none of them is. People learn to scroll past, and the real one drowns.
2. **No owner.** An alert with no name attached is just information. Everyone sees it, and everyone assumes someone else will act. Forwarding feels like acting, but it isn't.

A good alert is **rare, clear, and comes with a name and a first action**: who looks at it, by when, and the first thing to do (isolate the machine, block the account).

<details>
<summary><strong>For the technical readers</strong></summary>

- **Alert quality over quantity**: measure the false-positive rate per rule and retire or tune the noisy ones; every rule should have a documented rationale, an owner, and a response playbook.
- **Severity must mean something**: a "critical" alert pages a human with a short SLA; anything that doesn't deserve that shouldn't be critical.
- **Automated first response** for high-confidence detections: isolate the host, disable the account, block the hash, then let humans investigate. Detection tools often ship with automatic blocking turned off by default; decide explicitly.
- **Escalation that closes the loop**: an alert is acknowledged, assigned, and resolved with a reason; unacknowledged critical alerts escalate automatically.
- **Test the pipeline**: run regular detection tests (atomic tests, purple teaming, canary tokens) and check that the alert reaches the right person and triggers the expected action.
- **Correlate**: a malware alert on a point-of-sale system plus unusual outbound traffic is a story, not two tickets.
</details>

## Why it works

- **Alert fatigue.** Thousands of low-value alerts train people to ignore all of them.
- **New tools.** A recently installed tool is still "being tuned"; its alerts are trusted less.
- **Diffused responsibility.** Monitoring here, response there: each side thinks the other has it.
- **Forwarding feels like acting.** The ticket is passed on, the conscience is clear.
- **Blocking is scary.** Teams hesitate to switch on automatic responses for fear of breaking production.

## The signs

- More alerts per day than anyone could **read**.
- Critical alerts with **no acknowledgement** or no named owner.
- "Monitoring" and "response" in **different teams** with no shared playbook.
- Detection tools in **"alert only"** mode, months after installation.
- No one has **tested** recently whether an alert reaches a human at 3 a.m.

## What to do

**For you**
1. When a tool warns you, **don't just forward it**. Ask who acts, and by when.
2. If you're unsure whether an alert matters, **escalate out loud**: call, don't only email.
3. Write down what you saw and did; it will matter later.

**For your team or company**
1. **Fewer, better alerts**: each with an owner, a deadline and a written first step.
2. Give monitoring and response **one shared playbook** and one place where alerts live.
3. Review the alerts **that were ignored** after every incident, without blame.

**For the platform**
1. **Cut the noise**: tune or retire rules with high false positives.
2. **Automate the first response** to high-confidence critical alerts.
3. **Test the delivery**: simulate detections and check they reach someone who acts.

## If it already happened

- **Rebuild the timeline**: when was the first alert, who saw it, what happened next.
- **Contain now**: isolate affected systems, reset credentials, block the indicators.
- **Notify** as required (regulator, card schemes, people concerned).
- **Fix the process, not just the person**: owner, severity, playbook, automation.
- **Check the other ignored alerts** from the same period; there are often more.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the community store's **Case file 36: the refrigeration contractor** is inspired by the 2013 retailer breach: in **1. Two alerts closed** you reopen what was dismissed, and in **2. The refrigeration contractor** you follow the trail back to the supplier. To practise the basics of reading alerts, the trainings **Reading a log** and **Your first rule** teach you to count, filter, conclude, and write a rule you can believe.

{{< alert "circle-info" >}}
**Takeaway**

- An alert nobody acts on is just noise.
- Fewer alerts, each with a name and a first action.
- Forwarding is not acting.
{{< /alert >}}

*Next episode, Sunday: the door you hold out of politeness.*

## Sources

- Bloomberg Businessweek, [Missed Alarms and 40 Million Stolen Credit Card Numbers: How Target Blew It](https://www.bloomberg.com/news/articles/2014-03-13/target-missed-warnings-in-epic-hack-of-credit-card-data) (March 2014)
- BankInfoSecurity, [Did Target ignore security warning?](https://www.bankinfosecurity.com/did-target-ignore-security-warning-a-6630) (March 2014)
- US Senate Committee on Commerce, Science and Transportation, *A "Kill Chain" Analysis of the 2013 Target Data Breach*, staff report (March 2014)
- Krebs on Security, [Target hackers broke in via HVAC company](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/) (February 2014)
