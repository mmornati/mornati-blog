---
title: "Ordinary Attacks, Episode 12: Two-Factor Is Not Magic"
categories:
- security
tags:
- security
- cybersecurity
- mfa
- passkeys
- phishing
- authentication
- ordinary-attacks
date: '2027-01-07T08:00:00+01:00'
draft: false
slug: two-factor-is-not-magic
translationKey: ordinary-attacks-12
series:
- Ordinary Attacks
series_order: 12
cover: cover.jpg
showHero: true
description: "One in the morning, fifteen sign-in requests on your phone, then a message from \"IT support\": just approve it and it will stop. In 2022, that's how an attacker got inside a major ride-hailing company; in 2025, fake meeting invitations had people type a \"meeting code\" on the real sign-in page and hand over their account, second factor included. What a second factor really proves, why some can be given away and others can't, and the two rules that close the gap: approve only what you started, never type a code someone sent you."
summary: "Two-factor authentication stops most account takeovers, but not the ones where you're asked to help. The approve-button flood at a ride-hailing company in 2022, the fake meeting code of 2025, what a second factor really proves, and why passkeys and security keys are the ones you can't give away."
mastodon: |-
  Ordinary Attacks, episode 12: one in the morning, fifteen sign-in requests on your phone, then "IT support" asks you to approve just one. That is how an attacker got into Uber in 2022. A second factor proves you were there, not that you understood what you approved. Why a passkey can't be given away, and two rules to remember.

  #Cybersecurity #MFA #Passkeys
---

{{< badge >}}At work{{< /badge >}}

*Episode 12 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

1:03 am. Your work phone lights up on the bedside table: *Approve sign-in?* You didn't ask for anything. You tap **No** and turn over.

It lights up again. *Approve sign-in?* No. Again. And again. After fifteen, a message arrives on your personal messaging app:

> *Hi, it's IT support. There's a bug with the authentication server, it's sending requests to everyone. Just approve the next one and it'll stop.*

You're tired. The message is polite. It knows where you work. The next request arrives.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-12-mfa/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 12: two-factor is not magic" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 91 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **The approve button, 2022.** In September 2022, an attacker got into Uber's internal systems. According to the company, they started with a contractor's password, probably bought after malware infected the contractor's personal computer. The account was protected by push approval on the phone. The attacker sent request after request; the contractor refused. Then the attacker [contacted them on WhatsApp posing as Uber IT support](https://www.darkreading.com/cyberattacks-data-breaches/uber-breach-external-contractor-mfa-bombing-attack), saying the requests would stop once one was approved. The contractor approved. From there the attacker reached internal tools and posted a message in the company's chat.
- **The meeting code, 2025.** In February 2025, Microsoft described a campaign it named Storm-2372: [fake Microsoft Teams meeting invitations](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) asking the recipient to type a "meeting code" on the real Microsoft sign-in page. The page was genuine, the second factor was genuine. But the code was a *device code* the attacker had requested: by typing it and signing in, the person approved a sign-in for the attacker's device. No password stolen, no fake page.

Both accounts had two-factor authentication. In both cases, the person was asked to use it for the attacker.

## How it works, without jargon

A second factor answers one question: **was the real person there?** It doesn't answer: **did they understand what they were approving?**

Not all second factors resist that the same way:

1. **A code by text, a code from an app, a Yes button.** They can be *given away*: read out on the phone, typed into a fake page, approved out of tiredness or trust. The attacker just needs you to cooperate once.
2. **A number to match.** The sign-in screen shows a number, and you type it on your phone. Better: you have to see the screen being signed into, so a request you didn't start has nothing to match. But it can still be relayed by a fake page you're looking at.
3. **A passkey or a security key.** The key is tied to the real website's address. It only answers the real site, and only from the device in front of you. There's no code to read out and nothing to approve remotely: **there's nothing to give away**.

```mermaid
flowchart LR
  P[Password stolen or bought] --> R[Sign-in request]
  R --> Q{Second factor}
  Q -- Code or Yes button --> G[Can be given away: tiredness, trust]
  Q -- Number to match --> B[Harder: must see the screen]
  Q -- Passkey or security key --> S[Only answers the real site]
```

Two rules cover almost everything: **approve only what you started**, and **never type a code someone sent you**, whether by email, message, invitation or phone.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Push fatigue**: enable number matching (the default in most providers since 2023), show the location and application in the prompt, and rate-limit or lock after repeated denied pushes, with an alert to the security team. A burst of denied pushes is an attack in progress, not noise.
- **Phishing-resistant MFA** (FIDO2/WebAuthn passkeys, security keys, certificate-based) for admins, support staff, finance, and anyone with access to production. It's the only kind bound to the origin. Plan recovery: a lost key must not fall back to SMS.
- **Device code flow** (OAuth 2.0 device authorization grant) exists for TVs and CLI tools. If nobody uses it, block it with conditional access; if some do, restrict it to known users and networks. Same for other rarely used flows (legacy authentication, app passwords).
- **Tokens outlive MFA**: after a compromise, revoke refresh tokens and sessions, not just the password. Watch for new device registrations and MFA method changes right after a sign-in.
- **Help desk** is part of MFA: resetting a second factor by phone on the strength of a name and an employee number is the easiest bypass of all. Require a verified callback or an in-person check.
</details>

## Why it works

- **We were told two-factor makes us safe.** So we stop wondering once it's on.
- **Tiredness.** At 1 am, after fifteen requests, "make it stop" beats "think it through".
- **"IT support" is a role we obey.** It knows the company, it's polite, it explains. It's [episode 1](/the-fake-it-technician-on-the-phone/), on a different channel.
- **The page is real.** In the meeting-code case, everything the person checks (the address, the padlock, the logo) is genuine.
- **The button doesn't say what it opens.** "Approve sign-in" doesn't say "for a laptop in another country, for someone who isn't you".

## The signs

- A **sign-in request you didn't start**, especially at night or in a burst.
- Someone **asking you to approve** a request, or to read out or type a code, "to fix a bug" or "to join a meeting".
- An invitation that sends you to a **real sign-in page to type a code** instead of just opening the meeting.
- A **new device** or a new sign-in method on your account that you didn't add.
- A message from "IT" on a **personal channel** (WhatsApp, text, personal email).

## What to do

**For you**
1. A request you didn't start: **refuse it**, then **report it** to IT. It means someone has your password; change it.
2. **Never type a code someone sent you**, and never read one out on the phone, whoever is asking.
3. If your account offers a **passkey** or a security key, use it.

**For your team or company**
1. Say it clearly and often: **real IT never asks you to approve a request or give a code**.
2. Give people **one simple way to report** a strange request, and thank them when they do, even at 1 am.
3. Move the most exposed people first (admins, finance, support, executives) to **passkeys or security keys**.

**If you're technical**
1. Turn on **number matching**, and alert and lock on **bursts of denied requests**.
2. **Block sign-in flows** nobody uses (device code, legacy authentication).
3. After a compromise, **revoke sessions and tokens**, and check new devices and MFA methods.

## If it already happened

- **Call IT or security right away**, even if you're not sure: "I approved a request I didn't start" is the most useful sentence they can hear.
- **Change your password** and ask for all **sessions to be revoked**, not just the password.
- **Check your account** for a new device, a new MFA method or forwarding rules, and remove them.
- If it was a code typed on a sign-in page, say **which invitation** and when: the team can find the sign-in and the device.
- Personal account? Same steps: change the password, sign out of all sessions, review the security settings.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Case file 04: the "Approve" button** is inspired by the 2022 ride-hailing intrusion: under mandate, you get in with a password for sale, a phone that rings too much and a misplaced file, with no software flaw at all, then you close the three doors. **Case file 45: the meeting's code** is played on the defence side: a fake video call invitation asks to type a code on the real sign-in page, and the person opens their own session to the attacker, second factor included. You read the sign-in log, close the sessions, then write the rule that spots this flow.

{{< alert "circle-info" >}}
**Takeaway**

- A second factor proves you were there, not what you approved.
- Approve only what you started. Never type a code someone sent you.
- Passkeys and security keys are the ones you can't give away.
{{< /alert >}}

*Next episode, Saturday: when AI reads hidden orders.*

## Sources

- Dark Reading, [Uber: Lapsus$ targeted external contractor with MFA bombing attack](https://www.darkreading.com/cyberattacks-data-breaches/uber-breach-external-contractor-mfa-bombing-attack) (September 2022)
- Microsoft Threat Intelligence, [Storm-2372 conducts device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) (February 2025)
