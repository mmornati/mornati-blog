---
title: "Ordinary Attacks, Episode 11: the Living-Room Camera"
categories:
- security
tags:
- security
- cybersecurity
- iot
- cameras
- smart-home
- privacy
- ordinary-attacks
date: '2027-01-05T08:00:00+01:00'
draft: false
slug: the-living-room-camera
translationKey: ordinary-attacks-11
series:
- Ordinary Attacks
series_order: 11
cover: cover.jpg
showHero: true
description: "Sunday evening, a notification: new sign-in to your camera account, from a city you've never been to. The camera watches the living room where the children play. In 2016, hundreds of thousands of cameras and video recorders were taken over with about sixty factory passwords and knocked major websites offline; in 2021, a single support account at a camera maker could see more than 150,000 customer cameras. The keys a home camera really has, the ones you control, and the five minutes that close most of them."
summary: "A home camera has more keys than its owner thinks: the factory password, the account password, the shares nobody remembers, and the maker's own cloud. What happened with the 2016 camera botnet and the 2021 camera maker breach, and the five-minute routine that closes the doors you control."
mastodon: |-
  Ordinary Attacks, episode 11: Sunday evening, someone signs in to your living-room camera from a city you have never visited. In 2016 about sixty factory passwords were enough to take over hundreds of thousands of cameras and recorders. A home camera has more keys than its owner thinks. Five minutes close most of them.

  #Cybersecurity #IoT #Privacy #SmartHome
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 11 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Sunday, 9:14 pm. Your phone buzzes: a notification from the camera app. *New sign-in to your account: Kraków, Poland, Chrome on Windows.* You've never been to Kraków.

The camera is in the living room. You bought it two years ago to check on the dog during the day, then it stayed. The children play there. The app shows the live view, as usual. Nothing looks wrong. And that's exactly the question: if someone else were watching, would anything look different?

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-11-la-camera/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 11: the living-room camera" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 85 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **The camera swarm, 2016.** A piece of malware called Mirai scanned the internet for cameras, video recorders and routers and tried to log in with [a short list of about sixty factory usernames and passwords](https://www.cisa.gov/ncas/alerts/TA16-288A) (`admin/admin`, `root/12345`…). Hundreds of thousands of devices answered. On 21 October 2016, together, they flooded Dyn, a company that tells browsers where websites are, and [major sites were unreachable for hours](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/) across the US and Europe. The owners of the cameras noticed nothing.
- **The maker's keys, 2021.** In March 2021, intruders got into Verkada, a maker of cloud-connected security cameras, through a support account, then obtained administrator access. According to the US Federal Trade Commission, they [could see more than 150,000 live customer cameras](https://www.bleepingcomputer.com/news/security/verkada-to-pay-295m-for-security-failures-leading-to-breaches/): hospitals, schools, prisons, companies. Verkada disputes the scale but settled with the FTC in 2024 for $2.95 million and a security program.

The first case is the door you leave open. The second is a door you can't see. Most home cameras have both.

## How it works, without jargon

A home camera has more keys than its owner thinks:

1. **The factory password**, on the camera itself. On older or cheap models, it's the same on every unit and printed in the manual. If it was never changed, and the camera is reachable from the internet, a robot will find it.
2. **Your account password**, on the maker's app. If it's reused from another site that leaked ([episode 6](/one-password-a-thousand-doors/)), anyone can sign in as you, from Kraków or anywhere. That's what the notification was saying.
3. **The shares**: the old phone you sold still logged in, the babysitter you invited two summers ago, a former flatmate, a relative who left. Every share is a key you gave out.
4. **The maker's cloud.** The video often goes through the maker's servers. Their staff, their support tools and their security are a key you don't hold.

```mermaid
flowchart LR
  F[Factory password] --> CAM((Camera))
  A[Account password] --> CAM
  S[Forgotten shares] --> CAM
  M[Maker's cloud] -.-> CAM
```

You can't control the fourth. You can control the first three, and **where the camera points**: a camera watching the front door is a security tool; a camera watching the children's room or the bathroom is a risk you have to be sure you want.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Never expose cameras or recorders directly to the internet**: no port forwarding, UPnP off on the router. Use the maker's relay or your own VPN to view them remotely.
- **Segment**: cameras and other IoT on their own VLAN or guest network, with no access to the rest of the home network, and ideally only allowed to reach the maker's endpoints.
- **Firmware updates** on automatically; check the maker's support period before buying. A camera that no longer gets updates should be replaced or isolated.
- **Regulation is catching up**: since April 2024 the UK forbids universal default passwords on connectable consumer products, and the EU Cyber Resilience Act will require security updates and no known exploitable vulnerabilities at sale. It doesn't fix the cameras already on shelves and walls.
- **For local-only setups** (RTSP to a home NVR such as Frigate), the camera's cloud can be blocked entirely at the firewall, removing the fourth key, at the cost of maintaining it yourself.
- **Check the account**: active sessions, linked devices, shared users and integrations (voice assistants, IFTTT-like services) are all ways in.
</details>

## Why it works

- **"Plug and play" means "nobody configured it".** The camera works out of the box, so nobody changes anything.
- **A camera has no screen.** No warning, no "someone else is watching" banner. Infected cameras kept doing their job.
- **Shares are forever.** Nobody removes the babysitter after the summer, or the old phone after selling it.
- **The account is just another account.** Same password as the forum, the shop, the streaming service.
- **We trust the brand.** And the brand trusts its own support tools, which is exactly where the 2021 intruders came in.

## The signs

- A **sign-in notification** from a place or a device you don't know.
- The camera **moves, turns its light on, or speaks** without anyone in the family touching it.
- **Unknown users** in the sharing list, or devices you don't recognise in the account's sessions.
- Settings that **changed by themselves**: recording schedule, notifications turned off.
- Your home internet suddenly **slow**, or your provider telling you a device at home is attacking others.

## What to do

**For you**
1. Give the camera account a **unique password** and switch on the **second step** (a code or an app) if the maker offers it. If it doesn't, think about another maker.
2. If the camera has its own password, **change the factory one**. Turn on **automatic updates**.
3. Choose **where it points**: not the bedrooms, not the bathroom. Many cameras have a privacy mode or a physical shutter: use it when you're home.

**For the family**
1. Once a year, open the app and look at **who the camera is shared with** and which devices are signed in. Remove those you don't know or don't need anymore.
2. Tell the family, and the babysitter, **where the cameras are**. A camera nobody knows about is a problem, even in your own home.
3. Before selling or giving away a camera, **reset it** and remove it from your account.

**If you're technical**
1. Put cameras on **their own network** (a guest Wi-Fi is a good start).
2. **Never open them to the internet** with port forwarding; turn UPnP off.
3. Replace cameras that no longer receive **updates**.

## If it already happened

- **Change the account password** now, from a device you trust, and **sign out all other sessions** from the app's settings.
- **Turn on the second step**, then check the sharing list and linked devices, and remove anything unknown.
- **Reset the camera** to factory settings if you suspect the camera itself (not just the account) was accessed, then set it up again with a new password and the latest update.
- If images may have been seen or recorded, especially of children, **file a complaint** with the police, and report it to the maker.
- If the same password was used elsewhere, **change it everywhere**.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Season 10 · 3. The living-room camera** starts with this exact notification: the camera's maker reports an unusual sign-in to Élise's account. You read the sign-in history, find the address that isn't the family's and how it got in, then close everything: session, password, and a share everybody had forgotten. In the community store, **Case file 30: the swarm of cameras** replays the 2016 botnet from a small customer's seat, and **Case file 37: a hundred and fifty thousand windows** the 2021 camera maker breach, first at a clinic, then at the maker.

{{< alert "circle-info" >}}
**Takeaway**

- A camera is a window: know who has the keys.
- Unique password, second step, updates on, factory password changed.
- Once a year, check the shares. And choose where the camera points.
{{< /alert >}}

*Next episode, Thursday: two-factor authentication is not magic.*

## Sources

- CISA (US-CERT), [Heightened DDoS threat posed by Mirai and other botnets, TA16-288A](https://www.cisa.gov/ncas/alerts/TA16-288A) (October 2016)
- KrebsOnSecurity, [Hacked cameras, DVRs powered today's massive internet outage](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/) (October 2016)
- BleepingComputer, [Verkada to pay $2.95M for security failures leading to breaches](https://www.bleepingcomputer.com/news/security/verkada-to-pay-295m-for-security-failures-leading-to-breaches/) (August 2024)
