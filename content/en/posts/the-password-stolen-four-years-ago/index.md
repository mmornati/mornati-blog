---
title: "Ordinary Attacks, Episode 18: the Password Stolen Four Years Ago"
categories:
- security
tags:
- security
- infostealer
- passwords
- mfa
- credentials
- ordinary-attacks
date: '2027-01-19T08:00:00+01:00'
draft: false
slug: the-password-stolen-four-years-ago
translationKey: ordinary-attacks-18
series:
- Ordinary Attacks
series_order: 18
cover: cover.jpg
showHero: true
description: "Four years ago, a free copy of a paid program on a family computer; in the background, a small program copied every saved password, including a work account; four years later, someone logs in with it, and it still works. That's how about 165 customers of a cloud data platform were robbed in 2024, with passwords from infections going back to 2020, on accounts without a second step. How infostealers work, why a stolen password doesn't expire on its own, and the three locks that close the door: a second step everywhere, devices you control, and passwords that change after an infection."
summary: "Infostealers don't break anything: they quietly take what your browser keeps, and the bundle waits on the market for years. How old infections fed the 2024 data thefts on a cloud platform, why nearly half the infected machines holding work logins weren't company devices, and how to make an old password useless."
mastodon: |-
  Ordinary Attacks, episode 18: a cracked program on the family computer copies every password saved in the browser. Four years later, one still opens a work account. In 2024 about 165 organisations using Snowflake were notified after thefts that mostly used passwords stolen this way, some since 2020. Three locks make an old password useless.

  #Cybersecurity #Infostealer #MFA
---

{{< badge >}}At work{{< /badge >}}

*Episode 18 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Four years ago, on the family computer in the living room, someone installs a "full, free" version of a photo editor that normally costs money. It works perfectly. Nobody notices anything.

In the background, in a few seconds, a small program copies everything the browser remembers: 87 saved passwords, a thousand cookies, the open sessions. Among them, the login of a parent's work account, used once from home to finish a file. The bundle is sent off.

Four years later, the work account has never had its password changed, and nobody turned on a second step. Someone logs in with it. It still works.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-18-le-mot-de-passe-vole/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 18: the password stolen four years ago" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 102 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Customers of a cloud data platform, 2024.** In spring 2024, attackers logged into the accounts of customers of Snowflake, a widely used cloud data platform, and stole large volumes of data before demanding ransoms. Mandiant's investigation found that the platform itself hadn't been breached: [the majority of the credentials came from old infostealer infections](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion), some dating back to 2020, often on contractors' or personal computers. At least 79.7% of the accounts used had credentials exposed earlier, the affected accounts had no multi-factor authentication, and about 165 organisations were notified.
- **Not company devices, 2025.** Verizon's annual breach report looked at infostealer logs containing work logins and found that [46% of those infected computers were non-managed devices](https://www.helpnetsecurity.com/2025/04/23/verizon-2025-data-breach-investigations-report-dbir/), holding both personal and business credentials: family computers, personal laptops, devices nobody at work knew about.

In both cases, the attack that hurt in 2024 had started years earlier, on a computer the company didn't control.

## How it works, without jargon

An **infostealer** is a small program that rides in with something tempting: cracked software, a game cheat, a fake update, a "free" plugin. It doesn't encrypt anything, doesn't show anything, doesn't break anything. It takes, in a few seconds, **what the browser keeps**: saved passwords, cookies, open sessions, sometimes crypto wallets and files. Then it usually deletes itself.

```mermaid
flowchart LR
  A[Cracked software] --> B[Infostealer runs]
  B --> C[Passwords, cookies, sessions copied]
  C --> D[Log sold, resold, waits]
  D --> E[Years later: login on a service]
  E -->|no second step| F[It works]
  E -->|second step| G[Blocked]
```

The bundle, called a "log", is sold on dedicated markets, resold, aggregated. Nobody is in a hurry: **a password nobody changed stays valid for years**. One day, someone sorts the logs by interesting domain names and tries them, one by one.

Three locks close that door:

1. **A second step on every account.** The password alone no longer opens anything. (As we saw in [episode 12](/two-factor-is-not-magic/), not every second step is equal, but any of them beats none.)
2. **Devices you control.** Work accounts on work devices, where security software and updates are managed.
3. **Passwords that change after an infection.** When a device is found infected, everything it held is considered stolen, today, not in four years.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Infostealer families** (Lumma, RedLine, Vidar, StealC and successors) are sold as a service; logs include saved credentials, cookies, autofill, and often a screenshot and system profile. Session cookies let attackers bypass MFA that was already satisfied: rotate sessions, not just passwords.
- **Enforce MFA at the identity provider** for every SaaS, including legacy local accounts and service accounts that "can't" have it; Snowflake's customers were hit on accounts outside SSO.
- **Network policies / IP allow-lists** on data platforms and admin consoles limit where valid credentials work from.
- **Leak monitoring**: subscribe to infostealer log feeds or breach notification services for your domains, then force reset and session revocation for the accounts found.
- **Device trust**: conditional access that requires a managed or compliant device for corporate apps blocks logins from a family PC, even with the right password.
- **Contractors**: their laptops are your attack surface. Require their access through your IdP, with MFA and device posture, and time-box it.
</details>

## Why it works

- **Nothing visible happens.** No ransom note, no slow computer. The theft is invisible on the day.
- **Passwords don't expire.** Many services never ask to change them, and nobody remembers which ones were saved where.
- **"Just once from home".** Logging in to a work account from a personal device feels harmless.
- **Old accounts escape the rules.** Single sign-on and MFA are added to the main tools, not to the old service account created five years ago.
- **Cracked software is tempting.** It's free, it works, and the risk feels abstract.

## The signs

- A **login alert** from a country or device you don't recognise, on an account you rarely use.
- A notification that your address appears in a **stealer log or breach**, from a monitoring service or your IT team.
- A computer that recently ran **cracked software, a game cheat or a "free" version** of a paid tool.
- Work accounts that **don't go through** the company's single sign-on or have no second step.
- **Saved passwords** in a browser on a shared or family computer.

## What to do

**For you**
1. **No cracked software**, game cheats or "free full versions" on a computer where you log into anything that matters.
2. Use a **password manager** rather than letting the browser save everything, and a **different password per site** ([episode 6](/one-password-a-thousand-doors/)).
3. Turn on the **second step** everywhere it exists, starting with email.
4. If a computer was infected, **change the passwords from another device** and sign out of all sessions.

**For your team or company**
1. **Work accounts only on work devices**, or on personal devices enrolled and checked by the company.
2. The **second step required on every service**, including the old ones and the ones outside single sign-on.
3. Give **contractors** access through your own identity system, with the same rules, and an end date.

**If you're technical**
1. **Watch leak and stealer-log feeds** for your domains, and reset what's found.
2. **Expire sessions and tokens** at the same time as passwords.
3. Restrict data platforms and admin consoles to **known networks and compliant devices**.

## If it already happened

- **Change the password** of every account the infected computer held, from a clean device, starting with email and work accounts.
- **Sign out of all sessions** and revoke tokens: a stolen cookie keeps working after a password change on some services.
- **Clean or reinstall** the infected computer before using it again for anything important.
- **Tell your IT team** if a work account was among them, even years later: they'll look at what was accessed.
- Check the **recovery options** (phone, backup email) haven't been changed.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Case file 22: the living-room password** is inspired by the 2024 thefts. In **1. The contractor's laptop** you open the archive left by a spyware on a personal computer, in **2. No second step** you stop the copies by revoking the right credential, and in **3. Safe places** you change the lock and answer the ransom demand.

{{< alert "circle-info" >}}
**Takeaway**

- An infostealer takes what the browser keeps, silently, and the bundle waits for years.
- A stolen password doesn't expire on its own.
- A second step everywhere, work accounts on work devices, and change everything after an infection.
{{< /alert >}}

*Next episode, Thursday: the AI agent with too many rights.*

## Sources

- Mandiant (Google Cloud), [UNC5537 targets Snowflake customer instances for data theft and extortion](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion) (June 2024)
- Help Net Security, [Verizon 2025 Data Breach Investigations Report](https://www.helpnetsecurity.com/2025/04/23/verizon-2025-data-breach-investigations-report-dbir/) (April 2025)
