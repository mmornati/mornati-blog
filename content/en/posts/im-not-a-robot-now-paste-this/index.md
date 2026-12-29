---
title: "Ordinary Attacks, Episode 22: \"I'm Not a Robot… Now Paste This\""
categories:
- security
tags:
- security
- clickfix
- social-engineering
- malware
- ordinary-attacks
date: '2027-01-27T08:00:00+01:00'
draft: false
slug: im-not-a-robot-now-paste-this
translationKey: ordinary-attacks-22
series:
- Ordinary Attacks
series_order: 22
cover: cover.jpg
showHero: true
description: "You want two concert tickets; the page asks you to prove you're not a robot, then to finish the check by pressing Windows and R, then Ctrl and V, then Enter; the page had quietly copied a command, and by pasting it you installed a password thief yourself. Microsoft first saw this \"ClickFix\" trick in 2024 in emails with fake error pages; since then it has spread to fake robot checks on real, hacked websites. Why a website asks your hands to do what it can't do itself, and the one rule that stops it: no real check ever asks you to paste something into your computer."
summary: "A fake \"I'm not a robot\" box that asks you to press three key combinations is not checking you, it's using you. How the trick works, why it gets past protections, and the one rule to remember."
mastodon: |-
  Ordinary Attacks, episode 22: a robot check asks you to press Windows and R, then Ctrl and V, then Enter. You have just installed a password thief with your own hands. The trick is called ClickFix, and it also runs on real sites that were hacked. One rule stops it: no real check asks you to paste something into your computer.

  #Cybersecurity #ClickFix #Malware
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 22 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

You want two tickets for a concert. The ticketing page shows the usual box: *I'm not a robot.* You tick it. Normal.

Then a new message: *To finish the check: press the Windows key and R. Then Ctrl and V. Then Enter.* A bit odd, but it looks official, the tickets are going fast, and it only takes three seconds.

What you didn't see: when you ticked the box, the page quietly copied a command into your clipboard. The Windows and R keys opened a small window that runs whatever you type. Ctrl and V pasted the command. Enter ran it. You just installed a password thief, with your own hands.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-22-pas-un-robot/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 22: I'm not a robot, now paste this" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 81 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

This trick has a name: **ClickFix**. Microsoft's threat intelligence team [published an analysis of it in August 2025](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/):

- Microsoft first observed it in **2024**, in email campaigns with fake error pages that asked people to paste a "fix".
- Since then, it has spread widely, often as **fake robot checks** added to **real, legitimate websites that had been hacked**, so the address in the bar looks normal.
- The command usually downloads programs that **steal passwords and browser sessions**, or give the attacker **remote control** of the computer.
- Variants ask people to paste into the Windows run box, a terminal or PowerShell, and some target Mac users with the Terminal.

The victim isn't careless. The page looks like a familiar check, the steps look technical and official, and everything happens in a few seconds.

## How it works, without jargon

A website, on its own, can't install anything on your computer: browsers are built to prevent that. So the trick is to **ask you to do it**.

```mermaid
flowchart LR
  P[The page] -->|button copies| C[Your clipboard]
  C -->|you paste| R[Run window]
  R -->|it runs| M[A program]
  M -->|it steals| D[Passwords, sessions]
```

Each step looks harmless: ticking a box, pressing keys, pasting. Together they mean *"run this unknown program"*. And because it's **you** doing it, many protections see a normal action by the computer's owner.

The rule fits in one sentence: **no real check ever asks you to paste something into your computer.** Not a robot check, not a "fix", not a support page.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Typical chain**: the page writes to the clipboard through JavaScript, the user opens `Win+R` (or a terminal) and pastes a one-liner that launches PowerShell, `mshta` or similar, which fetches a payload (often an info-stealer or a remote access tool).
- **Hardening**: disable the Run dialog for standard users where it isn't needed (Group Policy), use PowerShell Constrained Language Mode and AppLocker/WDAC, and turn on attack surface reduction rules that block obfuscated scripts and child processes.
- **Detection**: alert on `explorer.exe` spawning PowerShell, `mshta`, `curl` or `cmd` with network activity right after; the `RunMRU` registry key records what was typed in the Run box.
- **Web side**: if you run a website, a Content Security Policy and integrity checks on third-party scripts make it harder for an intruder to inject the fake check. Watch for unexpected scripts appearing on your pages.
- **Mac**: the same pattern exists with Terminal and `curl | bash`-style one-liners; MDM can restrict Terminal for non-developers.
</details>

## Why it works

- **Robot checks are everywhere.** We tick boxes and click on pictures of buses every day without thinking.
- **It looks technical.** Keyboard shortcuts feel like something IT would ask for.
- **Urgency.** Tickets, a document, a delivery: something you want right now is on the other side.
- **The address is real.** On a hacked legitimate site, the domain gives no warning.
- **You run it yourself.** Your own action looks legitimate to many protections.

## The signs

- A check that asks you to **press keyboard shortcuts**, especially Windows and R, or to open a terminal.
- Any page asking you to **paste** something into your computer rather than into the page.
- A "fix" offered for an **error you didn't have** before visiting the page.
- A robot check that appears **after** you already ticked a box, with more steps than usual.

## What to do

**For you**
1. If a page asks you to **press keys and paste something**, close it. That's the whole trick, and that's the whole defence.
2. Never paste into the **run box or a terminal** anything that a website, an email or a stranger gave you.
3. If you already did it, **disconnect from the internet** and call IT or someone you trust; then change your passwords from another device.

**For your team or company**
1. **Say the rule out loud**, in meetings and onboarding: no real check asks you to paste something into your computer.
2. Make it **easy and shame-free to report** a strange page, even after clicking.
3. Show a **screenshot of the trick**: people recognise what they've seen once.

**If you're technical**
1. **Restrict the run box and scripts** for everyday accounts.
2. **Alert on what starts right after a paste**: scripts launched from the desktop shell with network activity.
3. If you run websites, **watch for injected scripts** and lock them down with a Content Security Policy.

## If it already happened

- **Disconnect the computer** from the network right away.
- **Call IT** (at work) or a trusted person (at home); don't keep using the machine.
- From **another device**, change the passwords of your important accounts, email first, and sign out all sessions.
- Watch your **bank accounts** and enable two-step verification where it isn't on yet (see [episode 12](/two-factor-is-not-magic/) for its limits).
- The computer should be **cleaned or reinstalled** by someone who knows how, since a password thief may have left a back door.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **The Clipboard** puts you at a fictional concert ticket office whose page shows a fake robot check. In **1. I am not a robot** you read what the button puts on the clipboard, without ever running it, and find where the block comes from. In **2. The box office after** you find on a box office workstation what the line started. And in **3. The house rule** you remove the third-party widget from the site, without breaking payment, and choose the sentence everyone will remember.

{{< alert "circle-info" >}}
**Takeaway**

- A website can't install anything by itself, so it asks your hands to do it.
- No real check ever asks you to paste something into your computer.
- Keys + paste = close the page.
{{< /alert >}}

*Next episode, Friday: one address per site.*

{{< hunt n=2 >}}

## Sources

- Microsoft Threat Intelligence, [Think before you Click(Fix): analyzing the ClickFix social engineering technique](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/) (August 2025)
- The Register, [ClickFix report coverage](https://www.theregister.com/2025/08/22/clickfix_report/) (August 2025)
