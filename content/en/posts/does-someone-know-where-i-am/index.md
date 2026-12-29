---
title: "Ordinary Attacks, Episode 27: Does Someone Know Where I Am?"
categories:
- security
tags:
- security
- privacy
- stalkerware
- trackers
- ordinary-attacks
date: '2027-02-06T08:00:00+01:00'
draft: false
slug: does-someone-know-where-i-am
translationKey: ordinary-attacks-27
series:
- Ordinary Attacks
series_order: 27
cover: cover.jpg
showHero: true
description: "For weeks she has had a feeling: he always seems to know where she is; one evening her phone shows an alert, an unknown tag has been moving with her, and it is in the lining of her bag. In 2024 Apple and Google added the same unwanted-tracker alert to iPhone and Android, and in 2023 a single security vendor found stalkerware on the phones of 31,031 of its users. The three usual ways someone knows where you are (a tag, an app, a shared account), the signs, and why, when you are afraid, safety comes before the clean-up."
summary: "A tag in a bag, an app nobody remembers installing, a shared account that still shares a location. How to recognise the signs that someone follows you through your devices, and why the right order is talk to someone, make a plan, and only then clean up."
mastodon: |-
  Ordinary Attacks, episode 27: for weeks she has felt that he always knows where she is. Then her phone reports an unknown tag moving with her. A tag, an app or a shared account: the three usual ways, and the signs. Removing it can warn the person who put it there, so the order matters: talk to someone, make a plan, then clean up.

  #Stalkerware #Privacy #DigitalSafety
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 27 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

{{< alert "triangle-exclamation" >}}
**If you are in danger right now, call your local emergency number** (112 across Europe, 911 in North America). This episode is about recognising the signs, not about how surveillance is done.
{{< /alert >}}

## The scene

For weeks, she has had a feeling. Her ex always seems to know where she is: the café on Tuesday, her sister's house on Sunday. She thinks she's imagining it.

One evening, her phone shows an alert: *an unknown tag has been moving with you.* She empties her bag. In the lining, a small round tag.

And she starts to wonder: if there was one in her bag, **what about her phone?**

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-27-ou-je-suis/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 27: does someone know where I am?" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 80 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Trackers, 2024.** Small Bluetooth tags made to find your keys were also slipped into other people's bags and cars. In May 2024, [Apple and Google shipped a common alert](https://www.apple.com/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/) on iPhone (iOS 17.5) and Android (6.0 and later): if an unknown tag is seen moving with you over time, your phone tells you, whichever brand of phone the tag belongs to.
- **Stalkerware, 2023.** In its [State of Stalkerware 2023](https://securelist.com/state-of-stalkerware-2023/112135/) report, the security vendor Kaspersky counted **31,031** of its own users with a spying app found on their phone, in 175 countries. That is one vendor's customers only; members of the Coalition Against Stalkerware estimate the real number could be many times higher.

Most of the time, the person behind it isn't a stranger. It's a partner, an ex, a relative: someone who had the phone in their hands once, or knows a password.

## How it works, without jargon

There are three usual ways for someone to know where you are:

1. **A tag in your things**: a bag, a coat, a car.
2. **An app on your phone**, installed while it was unlocked, that reports your location, messages or calls.
3. **A shared account** that still shares your location: a family sharing setting, a cloud account whose password they know, a car app, a smart watch.

```mermaid
flowchart LR
  F[I feel watched] --> T[Talk to someone you trust or a helpline]
  T --> P[Make a safety plan]
  P --> C[Then: check and clean up]
  F -. remove it right away .-> W[The person may notice]
```

Each one can be found. But here is the part that matters: **removing it can warn the person who put it there**. A tag that stops moving, an app that stops reporting, a password that suddenly changes: they notice. If that person is violent, the moment you cut them off can be the most dangerous one.

So when you're afraid, the order is: **talk to someone, make a plan, then clean up.**

<details>
<summary><strong>For the technical readers</strong></summary>

- **Unwanted tracker alerts** follow the joint Apple/Google "Detecting Unwanted Location Trackers" specification, now at the IETF. Phones can also scan manually for nearby unknown tags.
- **Stalkerware** usually needs physical access to an unlocked phone. On Android it often hides as a system-looking app with accessibility or device admin rights; on iPhone, monitoring more often goes through the iCloud account (backups, location sharing) than through an installed app.
- **Account-level surveillance** is the most common and the least visible: location sharing, family groups, forwarding rules, connected devices and active sessions.
- **Safe checking** means checking from another device if possible, without changing anything yet, and noting what you find (screenshots) as evidence.
- **For app and platform builders**: make sharing visible and reviewable (who sees what, since when), notify on new devices and sessions, and avoid silent features that only one side of a relationship can see. The Coalition Against Stalkerware publishes detection criteria for vendors.
</details>

## Why it works

- **Proximity.** The person often had access to the phone, the bag, the passwords.
- **Legitimate tools.** Family sharing, "find my device", parental control: the same features, used against someone.
- **Doubt.** The victim is told they're paranoid, and starts believing it.
- **Invisible settings.** Location sharing, connected devices and sessions are buried deep in menus.
- **Shame and fear.** People hesitate to tell anyone, so the situation lasts.

## The signs

- Someone **knows things** they shouldn't: where you were, who you saw, what you wrote.
- An **unknown tag alert**, or a beep from an object you don't own.
- An app you **don't remember installing**, or one with unusual permissions.
- Your accounts show **devices or sessions** you don't recognise, or your location is shared with someone.
- The phone was **out of your hands** with that person around, especially unlocked.

## What to do

**For you**
1. **Never ignore a tracker alert.** Note the time and place; take a screenshot.
2. When you feel safe to do so, check **who sees your location** and **which devices are signed in** to your main accounts.
3. If you're afraid of the person, **talk to a helpline before removing anything**: they can help you plan, and keep evidence.

**For your team or company**
1. **Listen without judging** a colleague who says they feel watched. It's rarely paranoia.
2. Know the **helpline numbers** and the support your company offers (HR, social worker, leave).
3. **Company devices**: no tracking of staff without a clear legal basis and transparency.

**If you're technical**
1. In your products, make sharing **visible**: who sees the location, since when, and how to stop it.
2. **Notify** on new devices, new sessions, and new sharing.
3. When someone asks you to "check a phone", check **with them**, from their side, and don't change anything until there's a plan.

## If it already happened

- **Your safety first.** If you're in danger, call the emergency number.
- **Contact a helpline** for domestic violence or stalking; in many countries they are free and confidential, and some specialise in tech abuse.
- **Keep evidence**: screenshots of alerts, the tag itself (in a safe place, away from you), notes with dates.
- **Report it to the police**: following someone with a hidden tracker or spyware is a crime in most countries.
- Then, **with help**, clean up: remove the app or reset the phone, change passwords from a safe device, review sharing and sessions.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **The Tag** takes place at a digital help desk. It is played only on the side of the person asking for help, with her agreement, on her own devices: **1. What travels with her**, **2. What the phone says**, and **3. Nadia's plan**, written with her. No surveillance technique is taught. What you learn is how to recognise the signs, and why her safety comes before the clean-up.

{{< alert "circle-info" >}}
**Takeaway**

- If you feel watched, you're not imagining it alone.
- A tag, an app, a shared account: each can be found.
- Safety first, then the clean-up.
{{< /alert >}}

*Next episode, Monday: the API key and the bill.*

## Sources

- Apple Newsroom, [Apple and Google deliver support for unwanted tracking alerts in iOS and Android](https://www.apple.com/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/) (May 2024)
- Kaspersky / Securelist, [The State of Stalkerware in 2023](https://securelist.com/state-of-stalkerware-2023/112135/) (March 2024)
- Coalition Against Stalkerware, [stopstalkerware.org](https://stopstalkerware.org/)
