---
title: "Ordinary Attacks, Episode 31: the Door Held Out of Politeness"
categories:
- security
tags:
- security
- physical-security
- usb
- social-engineering
- ordinary-attacks
date: '2027-02-14T08:00:00+01:00'
draft: false
slug: the-door-held-out-of-politeness
translationKey: ordinary-attacks-31
series:
- Ordinary Attacks
series_order: 31
cover: cover.jpg
showHero: true
description: "Arms full of boxes, someone smiles at the badge door and you hold it open; in the car park, a USB stick labelled salaries, confidential. Two small kindnesses, and two of the oldest ways into a company. In a 2016 university study, between 45 and 98 percent of about 300 dropped USB sticks were picked up and plugged in, and in 2022 the FBI warned that criminals were posting USB sticks to companies disguised as gifts. Why both tricks use our kindness, and how to stay kind while letting the badge and the IT team do the checking."
summary: "A door held for someone with their arms full, a USB stick found in the car park. How politeness and helpfulness open the way into an office and a computer, what studies and the FBI have seen, and the friendly rules that keep people kind without making them suspicious."
mastodon: |-
  Ordinary Attacks, episode 31: you hold the badge door for someone with their arms full, and you find a USB stick labelled "Salaries" in the car park. In a 2016 study, researchers dropped 297 sticks on a campus and the first was plugged in within six minutes. How to stay kind and let the badge and the IT team do the checking.

  #Cybersecurity #SocialEngineering #USB
---

{{< badge >}}At work{{< /badge >}}

*Episode 31 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

8:50 a.m., the main entrance. Behind you, someone with their arms full of boxes smiles: *could you?* You hold the badge door open. Of course you do. Anyone would.

At lunch, in the car park, a USB stick on the ground. The label says: *Salaries · Confidential.* Someone must have lost it. You could plug it in, just to see whose it is, and give it back.

Two small kindnesses. And two of the **oldest ways into a company**.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-31-la-porte-tenue/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 31: the door held out of politeness" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 86 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **The dropped sticks, 2016.** In a study [presented at IEEE Security and Privacy](https://research.google/pubs/users-really-do-plug-in-usb-drives-they-find/), researchers dropped **297 USB sticks** around a university campus. They estimated that **between 45 and 98 percent** were picked up and plugged in, the first one in under six minutes. Most people said they were trying to **find the owner**.
- **The sticks by post, 2022.** The FBI warned that a criminal group had been [mailing USB sticks to companies](https://www.bleepingcomputer.com/news/security/fbi-hackers-target-us-defense-firms-with-malicious-usb-packages/) in transport, insurance and defence, disguised as gifts or official letters. Once plugged in, the device pretended to be a **keyboard** and typed commands to install malware.

Holding a door has no famous headline case: it doesn't need one. It's how most physical intrusion tests begin, because it works almost every time.

## How it works, without jargon

Both tricks use the same thing: **our kindness**. We help people with their arms full. We want to return what someone lost.

```mermaid
flowchart LR
  K[Kindness: hold the door, return the stick] --> D[Inside the office: desks, screens, network plugs]
  K --> U[Stick plugged in: it can act as a keyboard]
  D --> R[Access to people and machines]
  U --> R
```

Behind the door, there are unlocked screens, documents on desks, and network sockets in meeting rooms. And a USB stick isn't always a stick: it can **pretend to be a keyboard** and type commands faster than anyone could read them.

So the rule isn't "be suspicious of people". It's: **let the badge and the IT team do the checking.** You stay kind; the system says no.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Badges**: deactivate lost or departed badges immediately (an automatic link with HR leaving dates); review access control logs for badges used at odd hours or after reported loss; anti-tailgating doors or turnstiles where the risk justifies it.
- **Visitors**: register at reception, a visible visitor badge, an escort; meeting rooms' network sockets on a guest or isolated network (802.1X / NAC on wired ports).
- **USB**: device control policies that block unknown mass storage and, importantly, unknown **HID** devices (new keyboards), or at least alert on them; disable autorun; EDR alerts on keystroke-injection patterns (rapid command sequences right after a new HID appears).
- **Found devices**: a simple drop box at the IT desk; analysis on an isolated machine, never on a workstation.
- **Exercises**: physical intrusion and USB drop tests, with management's written approval, followed by friendly feedback, never public shaming.
</details>

## Why it works

- **Politeness.** Shutting the door in someone's face feels rude.
- **Props.** Boxes, a hi-vis vest, a phone at the ear: nobody asks questions.
- **Helpfulness.** Returning a lost stick feels like the right thing to do.
- **Curiosity.** "Salaries" or "Confidential" on a label is hard to resist.
- **No clear rule.** If nobody knows what's expected, everyone improvises.

## The signs

- Someone **without a visible badge** following closely behind.
- A visitor wandering **without an escort**.
- A **USB stick or cable** left in a car park, a lift, on a desk, or a package nobody ordered.
- A "gift" device or letter asking you to **plug something in**.
- Badges of former staff or lost badges **still working**.

## What to do

**For you**
1. **Kindly let everyone badge in**: "go ahead, badge in, I'll wait" is polite.
2. **Never plug in a stick you found.** Hand it to IT, as is.
3. If someone without a badge is inside, **take them to reception**, nicely.

**For your team or company**
1. A **clear, friendly rule** that everyone knows: everyone badges, every time, even the boss.
2. A **reception** that welcomes visitors and an escort for them.
3. A **drop point** for found devices, and thanks for those who use it.

**If you're technical**
1. **Deactivate lost badges** at once, and departures on their last day.
2. **Block unknown USB devices**, and alert on new keyboards.
3. Put meeting-room network sockets on an **isolated network**.

## If it already happened

- **Stick plugged in?** Unplug it, disconnect the computer from the network, and **call IT**. Don't switch it off before they say so.
- **Stranger inside?** Inform security or reception; don't confront them alone.
- **Lost badge?** Report it immediately, even at night.
- Hand over the stick or package for analysis, in a bag, without plugging it in anywhere.
- No shame: these tricks are designed to work on kind people.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **The Badge** takes place in an engineering office: **1. The held door**, **2. The car park stick** and **3. The house rules**. On the defence side, with no copying technique at all: you read the access control log, look at a found stick without ever plugging it in, then write rules that hold without making people suspicious of each other.

{{< alert "circle-info" >}}
**Takeaway**

- Stay kind. Let the badge do the checking.
- Never plug in a stick you found: give it to IT.
- Clear, friendly rules beat suspicion.
{{< /alert >}}

*Next episode, Tuesday: how a site should keep your password.*

## Sources

- Tischer, Durumeric, Foster, Duan, Mori, Bursztein, Bailey, [Users Really Do Plug in USB Drives They Find](https://research.google/pubs/users-really-do-plug-in-usb-drives-they-find/), IEEE Symposium on Security and Privacy (2016)
- BleepingComputer, [FBI: Hackers target US defense firms with malicious USB packages](https://www.bleepingcomputer.com/news/security/fbi-hackers-target-us-defense-firms-with-malicious-usb-packages/) (January 2022)
