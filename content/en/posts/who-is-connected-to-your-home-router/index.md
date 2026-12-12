---
title: 'Ordinary Attacks, Episode 3: Who Is Connected to Your Home Router?'
categories:
- security
tags:
- security
- cybersecurity
- home-network
- router
- iot
- smart-home
- ordinary-attacks
date: '2026-12-20T08:00:00+01:00'
draft: false
slug: who-is-connected-to-your-home-router
translationKey: ordinary-attacks-03
series:
- Ordinary Attacks
series_order: 3
cover: cover.jpg
showHero: true
description: 'You count the devices at home and get twelve. Your router sees thirteen. In 2024 the FBI shut down a network of more than 200,000 hijacked home routers, cameras and storage boxes, and in 2025 it warned that old routers were being rented out to criminals. Their owners noticed nothing. Why the router is the front door of the house, the four things that leave it open, the signs, and the ten minutes that close it, for you, your household and the technical readers.'
summary: 'Sunday evening: twelve devices at home, thirteen on the router. The thirteenth is a cheap smart plug nobody remembers. Why hijacked home routers and cameras end up hiding other people''s attacks, the four settings that leave the front door open, and ten minutes of changes that close it.'
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 3 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Sunday evening. Someone in the family says the Wi-Fi is slow again, so you open the router's app to see what's going on. While you're there, you count what's connected: three phones, two laptops, a tablet, the TV, the console, the speaker in the kitchen, the printer, the camera in the living room, the smart bulb. Twelve.

The router says thirteen.

The thirteenth has a name like `ESP-7C41`. After a family inquiry, someone remembers: a smart plug bought for a few euros on a marketplace, to switch the desk lamp on with the phone. It works, so everybody forgot it. Nobody ever changed anything on it, nobody knows who made it, and it has been talking to the internet every day for a year.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-03-la-box/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 3: who is connected to your home router?" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 85 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Raptor Train, September 2024.** The FBI and the US Department of Justice announced that they had taken control of, and shut down, a network of [more than 200,000 hijacked consumer devices](https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state) in the United States and worldwide: home and small-office routers, IP cameras, video recorders and network storage boxes. It was run by a company working for a state-sponsored hacking group, and used to hide attacks against governments, universities and the military behind ordinary home connections.
- **Old routers for rent, May 2025.** The FBI [warned that end-of-life routers](https://www.ic3.gov/PSA/2025/PSA250507), the ones their maker no longer updates, were being infected and resold as "proxies": criminals pay to send their traffic through your connection, so that it looks like it comes from your home. Two of these services were seized at the same time.
- **The common point:** in both cases, the owners noticed nothing. The internet still worked, the camera still showed the living room, Netflix still played. The device just did something else on the side.

It's serious enough that the United Kingdom made a law about it: since April 2024, a connected product sold there [can no longer ship with a universal default password](https://www.gov.uk/government/news/new-laws-to-protect-consumers-from-cyber-criminals-come-into-force-in-the-uk) like `admin`, and its maker has to say how long it will receive security updates. The European Cyber Resilience Act will bring similar rules to the EU over the next few years. Until then, the devices already in our homes are the way they are.

## How it works, without jargon

Your router is the front door of the house: everything that comes in from the internet or goes out goes through it. Most of us never open its settings after the day it was installed. Four things often leave that door open:

```mermaid
flowchart LR
  I["Internet"] <--> R["Your router<br/>(the front door)"]
  R --> A["1. Admin password<br/>printed in the guide"]
  R --> B["2. Doors opened automatically<br/>for any device (UPnP)"]
  R --> C["3. A short code that replaces<br/>the Wi-Fi password (WPS)"]
  R --> D["4. No updates<br/>for years"]
  R <--> H["Phones, laptops,<br/>TV, camera, cheap plug…"]
```

1. **The admin password from the guide.** The password that opens the router's settings is often the one printed in the manual, the same for thousands of homes, or written on a sticker under the box. Anyone on your Wi-Fi (a guest, a teenager's friend, a compromised plug) can log in with it.
2. **Doors that open by themselves.** A feature called UPnP lets any device in the house ask the router to open a door from the internet to itself, and the router says yes without asking you. The console uses it for online games. A cheap camera can use it to make its video reachable from the whole internet.
3. **A short code instead of the Wi-Fi password.** WPS lets you connect a device by pressing a button or typing an eight-digit code. Handy, and much easier to guess than a long password: its weakness has been known since 2011.
4. **No updates.** Many routers update themselves, many don't, and the oldest ones no longer get any updates at all. Their known flaws stay open forever, and that's exactly what the 2025 warning was about.

Behind the door, every device is on the same network: the work laptop, the children's tablets, and the cheap plug that nobody has updated since it was bought. If one of them is compromised, it can see all the others.

<details>
<summary><strong>For the technical readers</strong></summary>

- **UPnP IGD** port mappings are created without authentication by any LAN client. Check the router's mapping table: it's often the quickest way to find a camera or a NAS exposed to the internet.
- **WPS PIN** validation splits the eight digits in two halves that are checked separately, which reduces the search space to about 11,000 tries. Push-button mode is less exposed, but most routers keep the PIN enabled when WPS is on.
- Check that **remote administration from the WAN** is off, and that the router's **DNS settings** are the ones you expect: DNS changed to a rogue resolver is a classic of router malware.
- Proxy botnets mostly show as **unusual upload at night** and connections to many destinations. A router that exports its traffic stats (or a Pi-hole / firewall in front) makes it visible.
- The proper fix for IoT is **isolation**: a guest network or a VLAN with client isolation, so that a compromised plug can reach the internet and nothing else.
</details>

## Why it works

- **Nobody owns the router.** At work there's an IT team. At home, the router was installed by a technician or by whoever was home that day, and its settings page has never been opened since.
- **It works, so it's fine.** There's no warning light for "your camera is part of a botnet". As long as the internet works, nobody looks.
- **Convenience wins.** UPnP and WPS exist because they make life easier. They're on by default because a router that "just works" gets fewer support calls.
- **Cheap devices are cheap for a reason.** A six-euro plug has no budget for security updates. Often nobody knows who makes it, so nobody will ever fix it.
- **Nobody keeps an inventory.** A family accumulates devices over years. You can't protect what you've forgotten you have.

## The signs

- The router lists a device **nobody in the house recognises**.
- The router's admin password is **still the one on the label** or in the guide.
- **UPnP or WPS** is on, and you don't know why.
- The router hasn't been **updated for years**, or its maker no longer supports it.
- **Remote administration** from the internet is enabled.
- The router's **DNS servers** are not your provider's or the ones you chose.

## What to do

**For you**
1. Open your router's settings page once (the address and the original password are in the guide or on the label). Change the **admin password** to a long phrase kept in a password manager: not the same as the Wi-Fi password, which you give to guests.
2. Turn off **WPS** and **UPnP**. If a game console then needs a door for online play, open that one door by hand, for that one device.
3. Turn on **automatic updates**. If your router is provided by your internet provider, updates are often automatic, but these settings are still yours.

**For your household**
1. Put the **smart devices** (plugs, bulbs, cameras, speakers) on the **guest network**: they get the internet, not the rest of the house.
2. Look at the **list of connected devices** once a season, and write down what's what. Anything nobody recognises gets unplugged until someone does.
3. Before buying a connected device, check **who makes it** and **how long it will get updates**. No name, no updates: no thanks.

**If you're technical**
1. Replace routers that no longer get updates. Check the maker's end-of-life list; the FBI's 2025 alert names several models.
2. Disable remote administration from the WAN, check the DNS settings, and export the router's logs or traffic stats somewhere you'll look.
3. Isolate IoT on its own network or VLAN, and keep a simple inventory (DHCP leases are a good start), at home and at the office.

## If it already happened

If you find a device you don't recognise, or settings you didn't make:

- **Change the Wi-Fi password.** Every device has to reconnect, and the unknown one drops out. Reconnect the devices you know one by one.
- If the **admin password or the DNS settings were changed** without you, reset the router to factory settings, update it, then set it up again with the steps above. If the router belongs to your internet provider, call them.
- A camera, a storage box or a plug you suspect: **unplug it**, update it or reset it, and ask yourself whether it should go back on the network at all.
- In France, [17Cyber](https://www.17cyber.gouv.fr) helps you through the next steps; in the US, the FBI asks to [report hijacked devices to IC3](https://www.ic3.gov).

## Live it in BREACH

Season 10 of [BREACH](https://breach-game.github.io/breach/), **The house**, is played in a family home rather than a company. **1. The inventory** has you count the devices of the Lemerle family (they think twelve, the router sees thirteen), and **2. The router** has you open its settings with the guide's password, find the door UPnP opened for the camera, and correct the six settings above, including the discussion with a sixteen-year-old about her console. Each debrief ends with a "to do at home" card. The **Securing your home** path puts it in order with four real stories.

{{< alert "circle-info" >}}
**Takeaway**

- You can only protect what you know you have. Count your devices.
- Change the router's admin password, turn off WPS and UPnP, turn on updates.
- Smart devices go on the guest network. Routers without updates go in the recycling.
{{< /alert >}}

*Next episode, Tuesday: "your password has expired", the text from IT.*

## Sources

- US Department of Justice, [Court-authorized operation disrupts worldwide botnet used by a state-sponsored hacking group](https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state) (September 2024)
- FBI, [Public service announcement I-050725-PSA on end-of-life routers](https://www.ic3.gov/PSA/2025/PSA250507) (May 2025)
- UK Government, [New laws to protect consumers from cyber criminals come into force](https://www.gov.uk/government/news/new-laws-to-protect-consumers-from-cyber-criminals-come-into-force-in-the-uk) (April 2024)
