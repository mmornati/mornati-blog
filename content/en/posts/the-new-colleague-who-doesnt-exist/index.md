---
title: "Ordinary Attacks, Episode 34: the New Colleague Who Doesn't Exist"
categories:
- security
tags:
- security
- hiring
- identity
- remote-work
- ordinary-attacks
date: '2027-02-20T08:00:00+01:00'
draft: false
slug: the-new-colleague-who-doesnt-exist
translationKey: ordinary-attacks-34
series:
- Ordinary Attacks
series_order: 34
cover: cover.jpg
showHero: true
description: "A great remote candidate: a strong CV, a smooth video interview, good references. On Monday the company ships the laptop, to an address that changed at the last minute. Except the colleague doesn't exist: the face, the name and the history were borrowed. In 2024 a security company told how the laptop of such a new hire tried to load malicious software within minutes, and in 2025 the FBI warned that fake remote employees, once found out, demanded ransoms for stolen data. How fake hires get through, the small signs, and the checks that stay kind."
summary: "Fake remote employees with borrowed identities get hired, receive a laptop and the access that comes with it. What a security company and the FBI saw, why remote hiring has gaps, and the identity, shipping and access checks that close them without turning onboarding into an interrogation."
mastodon: |-
  Ordinary Attacks, episode 34: a strong CV, a smooth video interview, good references, and the new colleague doesn't exist. In 2024 the security company KnowBe4 told how it had hired one: the laptop tried to load malware shortly after it was switched on. The small signs, and the checks that stay kind.

  #Cybersecurity #RemoteWork #Hiring
---

{{< badge >}}At work{{< /badge >}}

*Episode 34 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

A great remote candidate. A strong CV, a smooth video interview, good references. The team is relieved: the position had been open for months.

On Monday, the company ships the laptop. The delivery address changed at the last minute, but that happens: people move.

Except **the colleague doesn't exist**. The face, the name and the history were borrowed. And the laptop, with its access to code, customers and internal tools, is now in someone else's hands.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-34-le-collegue/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 34: the new colleague who doesn't exist" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 90 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **KnowBe4, 2024.** The security awareness company [told publicly](https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us) how it had hired a remote software engineer who had passed video interviews and background checks, using a stolen identity and a retouched photo. Shortly after the Mac it had shipped was switched on, it started trying to load malicious software. The company's security tools caught it and the team isolated the laptop within about half an hour. The company says, in its [follow-up FAQ](https://blog.knowbe4.com/north-korean-fake-it-worker-faq), that no data was breached and the malware was not executed. The investigation, with the FBI, linked the person to a North Korean scheme.
- **The FBI warning, 2025.** In a [public service announcement](https://www.ic3.gov/PSA/2025/PSA250123), the FBI warned that North Korean IT workers hired remotely by companies were stealing data and source code, and that once found out, some were **demanding a ransom** not to publish it.

These schemes rely on **real people's identities**, on helpers who receive the laptops in a "laptop farm" and keep them switched on, and on remote access tools so the work can be done from elsewhere.

## How it works, without jargon

Remote hiring is a **chain of checks done from a distance**: an identity document, a video call, a phone call, a reference. Each one can be borrowed or faked.

```mermaid
flowchart LR
  C[CV and borrowed identity] --> I[Video interview, camera often off or stand-in]
  I --> H[Hired]
  H --> L[Laptop shipped to another address]
  L --> R[Remote access tools on day one]
  R --> A[Access to code, data, customers]
```

Nobody has to break in. The company **opens the door itself**, sends the keys, and gives the access a new employee needs. What gives it away is not one big clue but **small details that don't fit**.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Identity**: document verification with a liveness check, done by HR or a provider at the offer stage; compare the identity with payroll, tax and bank details (the bank account in another name is a classic tell).
- **Interviews**: cameras on for at least part of the process; a short live technical exercise; watch for lag patterns, a voice that doesn't match, answers read from a screen.
- **Shipping**: ship the laptop only to the address verified at hiring; any change goes through a second check; use a carrier that requires the recipient's ID.
- **Endpoint**: block unapproved remote access tools (RMM, remote desktop) and IP-KVM devices; alert when a new device connects from an unexpected country, hosting provider or VPN exit.
- **Access**: least privilege for new hires, growing with time; no production or customer data in the first weeks without need.
- **Monitoring**: watch for bulk code cloning or data downloads, multiple accounts used from the same device, and logins at odd hours compared to the stated time zone.
- **Offboarding**: when you find one, revoke everything at once, preserve evidence, and expect extortion attempts; report to the authorities.
</details>

## Why it works

- **Remote hiring is normal now.** Nobody expects to meet in person.
- **Talent is scarce.** A strong candidate is welcome, and people move fast.
- **Identities are for sale.** Real names, real documents, real histories.
- **Onboarding is about speed.** Access is granted quickly so people can start.
- **Small oddities get excuses.** A broken camera, a move, a bad connection.

## The signs

- A camera that's **always off**, or a face that doesn't quite match the photo.
- A **delivery address** that changes at the last minute.
- **Remote access tools** installed on the first day.
- A new colleague who asks for **access they don't need**.
- Working hours that **don't match** their stated time zone, or a bank account in another name.

## What to do

**For you**
1. If a new colleague **never shows their face**, dodges simple questions, or asks for access they don't need, **tell your manager**.
2. Never share your account or your codes to "help them get started".
3. No need to accuse: describe what you saw.

**For your team or company**
1. **Check identity properly** at the offer stage, with a liveness check.
2. **Ship the laptop only to the verified address**; any change gets a second check.
3. **Meet in person once** if you can, or at least require cameras on.

**If you're technical**
1. Give new hires the **least access** to start.
2. **Block remote access tools** that aren't approved.
3. **Alert** on a laptop that connects from unexpected places or VPN exits.

## If it already happened

- **Revoke all access** at once: accounts, tokens, SSH keys, cloud roles.
- **Recover or wipe** the laptop remotely, and preserve evidence.
- **Find what was accessed**: repositories cloned, data downloaded, systems touched.
- **Expect extortion**: don't negotiate alone; report to the police or FBI equivalent.
- Review the hiring chain to see where it could have stopped.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the community store's **Case file 44: the first day** is inspired by the security company's story: **1. The new hire's laptop**, where you read the workstation and isolate it, and **2. The hiring, backwards**, where you go over the hiring step by step to see where it could have stopped. The last mission tells the facts, with its sources.

{{< alert "circle-info" >}}
**Takeaway**

- Hiring is also a door.
- Check who's behind it, kindly but properly.
- Least access at first: trust grows with time.
{{< /alert >}}

*Next episode, Monday: other people's scripts.*

## Sources

- KnowBe4, [How a North Korean Fake IT Worker Tried to Infiltrate Us](https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us) (July 2024)
- KnowBe4, [Frequently Asked Questions About KnowBe4's Fake IT Worker Blog](https://blog.knowbe4.com/north-korean-fake-it-worker-faq) (2024)
- FBI, [North Korean IT Workers Conducting Data Extortion](https://www.ic3.gov/PSA/2025/PSA250123), PSA I-012325-PSA (January 2025)
