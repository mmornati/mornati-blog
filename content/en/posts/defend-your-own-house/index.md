---
title: "Ordinary Attacks, Episode 37: Defend Your Own House"
categories:
- security
tags:
- security
- habits
- family
- passwords
- ordinary-attacks
date: '2027-02-26T08:00:00+01:00'
draft: false
slug: defend-your-own-house
translationKey: ordinary-attacks-37
series:
- Ordinary Attacks
series_order: 37
cover: cover.jpg
showHero: true
description: "The last episode of the series. Thirty-six real cases (fake texts, cloned voices, open cloud cupboards, trapped tools, forgotten doors) and behind each one, no genius: an ordinary trick on an ordinary day. That's the good news: if the attacks are ordinary, the defence can be too. The two habits that came back again and again, your house defended room by room, and three things to do this weekend."
summary: "The series finale: what 36 real cases have in common, the two habits that would have stopped or limited most of them, a home checklist room by room (accounts, devices, messages, family, memories), and three things to do this weekend."
mastodon: |-
  Ordinary Attacks, the last episode. Thirty-six real cases, and behind each one no genius, only an ordinary trick on an ordinary day. So the defence can be ordinary too. The two habits that would have stopped or limited most of them, your house room by room, and three things to do this weekend.

  #Cybersecurity #Privacy #MFA #Backup
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 37, the last one, of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Thirty-six episodes. Fake texts, cloned voices, open cupboards in the cloud, trapped tools, doors nobody closed, colleagues who didn't exist.

Behind each one, **no genius**. Just an ordinary trick, on an ordinary day: someone in a hurry, a habit, a door held out of politeness.

That's the good news. **If the attacks are ordinary, the defence can be too.**

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-37-la-maison/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 37: defend your own house" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 83 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What came back, again and again

Looking back over the series, two habits keep showing up.

1. **Hang up, and call back on a number you already know.** It would have stopped the [fake IT call](/the-fake-it-technician-on-the-phone/), the [fake CEO on video](/the-face-of-the-ceo-deepfakes-and-ceo-fraud/), the [invoice with new bank details](/the-invoice-with-the-new-bank-details/) and most of the texts on [grandma's phone](/grandmas-phone-five-texts-in-three-days/). The attacker controls the message; they don't control the number you already have.
2. **Each account its own password, a second factor, and a copy somewhere else.** Where these were in place, the damage stayed small: no [chain of doors opened by one password](/one-password-a-thousand-doors/), no account taken with a password alone ([even if two-factor isn't magic](/two-factor-is-not-magic/)), and no [ransomware](/monday-612-am-the-ransomware/) able to take everything, as long as [the backup actually worked](/the-backup-that-was-empty/).

## Your house, room by room

```mermaid
flowchart LR
  H[Your house] --> A[Accounts: password manager and second factor]
  H --> D[Devices: updates on, router checked]
  H --> M[Messages: urgency is a warning sign]
  H --> F[Family: a code word for real emergencies]
  H --> S[Memories: a backup out of reach]
```

- **Your accounts.** A password manager, one password per site, and a second factor everywhere it exists, starting with your email: it's the key that resets all the others.
- **Your devices.** Automatic updates on, for phones, computers, and the [router and the gadgets connected to it](/who-is-connected-to-your-home-router/). Remove apps and extensions you no longer use.
- **Your messages.** Urgency, secrecy, a new payment method: three warning signs. Never act from the message itself; go to the app or the official site yourself.
- **Your family.** A **code word** for real emergencies, so a cloned voice or a "new number" can be checked in one question. Show the oldest and the youngest how to hang up and call back.
- **Your memories.** Photos and documents in **two places**, one of which a ransom can't reach (an offline copy, or a service with version history). Test a restore once.

<details>
<summary><strong>For the technical readers</strong></summary>

The same rooms exist at work, with other names:

- **Accounts**: SSO, phishing-resistant MFA (passkeys, security keys) for admins first, no shared accounts, offboarding the same day.
- **Devices**: patch management with deadlines, an inventory of what's exposed to the internet, EDR on endpoints.
- **Messages**: a verified call-back procedure for any payment or access change, and a no-blame way to report.
- **People**: least privilege that grows with time, for humans, service accounts and AI agents alike.
- **Memories**: immutable or offline backups, restore tests, and logs kept long enough to tell what left ([episode 36](/after-the-leak-who-to-tell-and-how-fast/)).
</details>

## Three things to do this weekend

**For you**
1. Turn on the **second factor on your email**, the key to all the others.

**For your family**
2. Agree on a **code word**, and show the oldest and the youngest how to **hang up and call back**.

**At work**
3. Ask one question this week: **"if our data left tomorrow, who would decide what to do?"** If nobody knows, that's the next project.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the finale is **season 9, Silence**: one night at 3:17 a.m., someone logs in at your own firm. **1. Three seventeen**, **2. The rules we needed** and **3. Silence**: you defend your own house with everything the seasons taught you (read the logs, cut as close as possible, write the rules, hand in an honest report). No new command: it's the exam.

{{< alert "circle-info" >}}
**Takeaway**

- The attacks are ordinary. The defence can be too.
- Hang up and call back. One password per site, a second factor, a backup elsewhere.
- Security is not a product. It's a few habits, shared.
{{< /alert >}}

*That's the end of the series. Thank you for following it, episode after episode. If one of these posts helped you, or helped someone you know, send it to the next person: that's how ordinary defence spreads.*

{{< hunt n=6 >}}

## The series

All 37 episodes are on the [series page](/ordinary-attacks-security-explained-for-everyone/), with their sources.
