---
title: "Ordinary Attacks, Episode 17: the Station Café Wi-Fi, Seen Honestly"
categories:
- security
tags:
- security
- wi-fi
- evil-twin
- travel
- phishing
- ordinary-attacks
date: '2027-01-17T08:00:00+01:00'
draft: false
slug: the-station-cafe-wi-fi-seen-honestly
translationKey: ordinary-attacks-17
series:
- Ordinary Attacks
series_order: 17
cover: cover.jpg
showHero: true
description: "Twenty minutes before the train, two networks in the station café, Café Guest and Café Guest 5G, and a welcome page that asks you to sign in with your email account; except the café never created that network. An honest look at public Wi-Fi: thanks to encryption, a neighbour sees the names of the sites you visit, not what you read or type; the real risks are elsewhere, like the fake networks a man was charged over in Australia in 2024, which asked airport and plane passengers for their email logins. Why \"never use public Wi-Fi\" is outdated advice, and the one rule that replaces it."
summary: "\"Never use public Wi-Fi\" was good advice in 2010. Today almost everything is encrypted, and the real dangers are a twin network that asks for your password, a folder shared with the whole room, and a laptop that joins anything with a familiar name."
mastodon: |-
  Ordinary Attacks, episode 17: "never use public Wi-Fi" was good advice in 2010. Today almost everything is encrypted, and the neighbour sees which sites you visit, not what you read there. The real danger is the twin network whose welcome page asks for your email password. One rule replaces the old advice.

  #Cybersecurity #WiFi #Privacy #Phishing
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 17 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Station café, twenty minutes before the train. You open your laptop. Two networks: **Cafe-Guest**, and **Cafe-Guest-5G**, with a stronger signal. A sticker on the table even says "Faster Wi-Fi: Cafe-Guest-5G".

You pick the faster one. A welcome page appears, in the café's colours: *Welcome! To connect, sign in with your email account.* Two fields: email address, email password.

The café never created that network. And a Wi-Fi page never needs your email password.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-17-le-wifi/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 17: the station café Wi-Fi" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 105 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happens

- **First, the good news.** Today, the vast majority of web pages are loaded over HTTPS, the padlock in the address bar: Google's [Transparency Report](https://transparencyreport.google.com/https/overview) shows encrypted page loads in Chrome well above 90% on every major platform. On a shared Wi-Fi, a neighbour (or the café's owner) can see **which sites** you connect to, but not what you read, type or download on them. The old image of the hacker at the next table reading your emails is, for the most part, a memory.
- **The real risk: the fake network.** In June 2024, the Australian Federal Police [charged a man](https://afp.gov.au/news-centre/media-release/man-charged-over-creation-evil-twin-free-wifi-networks-access-personal) accused of setting up "evil twin" free Wi-Fi networks at several airports and on domestic flights. Those who connected were sent to a page asking them to sign in with their email or social media account. According to the police, dozens of other people's credentials were found on his devices. (These are allegations; the case is before the courts.) The trigger: airline staff noticed a suspicious network during a flight.

So the danger isn't the Wi-Fi itself. It's the page that asks for what it has no business asking for.

## How it works, without jargon

What travels over café Wi-Fi is like a letter in a **locked box**: everyone can see the address on the box (the name of the site), nobody can open it without the key. That's what the padlock does.

The attacks that work go around the box:

```mermaid
flowchart LR
  Y[Your laptop] --> R[Real network: Cafe-Guest]
  Y --> T[Twin network: Cafe-Guest-5G]
  T --> P[Fake welcome page]
  P --> X[Your email password, to them]
  R --> S[Sites: padlocked, names visible]
```

1. **The twin network.** Anyone can create a network with any name, and a phone in a backpack is enough. Its welcome page asks for a password "to connect": that's the theft.
2. **The neighbours.** On some guest networks, all devices can talk to each other. A folder left shared, or an old service listening on your laptop, is within reach of the whole room.
3. **The automatic join.** Your laptop remembers every network it has joined. A network called like the one at your last hotel, and it connects by itself, without asking.

That's why the old advice, *never use public Wi-Fi*, is outdated. The new one is simpler: **never type a password into a Wi-Fi page**.

<details>
<summary><strong>For the technical readers</strong></summary>

- **What leaks on an open network with HTTPS**: DNS queries (unless DoH/DoT), the SNI in the TLS handshake (until ECH is widespread), IP addresses, traffic volume and timing. Not the content, not the paths, not the cookies.
- **HSTS and HSTS preload** stop downgrade to HTTP on sites that use them; a captive portal is the one moment users accept a plain HTTP page, which is why twin networks use it.
- **Evil twin / rogue AP**: same SSID or a lookalike, stronger signal, captive portal phishing. Detection on the operator side via WIDS / rogue AP detection on the controller.
- **Client isolation** (AP isolation) on guest networks blocks device-to-device traffic; on laptops, the OS "public network" profile turns off discovery and sharing.
- **OWE (Wi-Fi Enhanced Open)** encrypts each client's traffic on an open network without a password; it doesn't authenticate the access point, so it doesn't stop a twin.
- **Saved networks**: trim the list, disable auto-join for open networks; for company devices, push it by policy.
- **VPN**: useful for reaching internal tools and hiding the DNS/SNI metadata from the local network; it doesn't protect a password you type into a phishing page.
</details>

## Why it works

- **"Faster", "5G", "Free"**: we pick the best-sounding network, and the twin always sounds best.
- **Welcome pages are normal.** Hotels, trains and airports have taught us to fill in a form to get online.
- **Sign in with…** We're used to buttons that use our email or social account to log in elsewhere, so a page asking for it doesn't shock.
- **Hurry.** Twenty minutes before the train, you want the connection, not a thought experiment.
- **Our devices try to help.** Auto-join and sharing are features, until they aren't.

## The signs

- **Two networks** with almost the same name, one "faster" or "5G" that staff don't know about.
- A welcome page asking for your **email, social media or work password**.
- A welcome page that **isn't on the café's usual domain**, or one that asks for a card number "to verify".
- Your laptop **connects by itself** to a network you don't remember choosing.
- A browser warning about a **certificate** on a site you use every day.

## What to do

**For you**
1. **Ask staff for the exact network name**, and check it's the one you join.
2. **Never type a password into a Wi-Fi page.** At most an email address, a room number, a ticket code; never the password of anything.
3. For anything sensitive (bank, admin, health), use your **phone's hotspot**: it's your own network.
4. From time to time, **delete saved networks** you no longer use, and turn off automatic joining for open networks.

**For your team or company**
1. Company laptops with **sharing and discovery off** on public networks (the "public network" profile).
2. A **company VPN** for internal tools, so nothing internal is ever reached directly from a café.
3. Tell travelling colleagues **the one rule**: no password on a Wi-Fi page, and report any page that asks for one.

**If you run the Wi-Fi** (café, hotel, office guests)
1. **Isolate guests** from each other on the guest network.
2. **Watch for twin networks** with the controller's rogue access point detection, and post the exact network name where guests can see it.
3. Prefer **encrypted open Wi-Fi** (Enhanced Open) when your equipment supports it, and never ask for a password in your welcome page.

## If it already happened

- **Change the password** you typed into the Wi-Fi page right away, from another network, and anywhere you reused it.
- **Turn on two-factor authentication** on that account if it wasn't already, and check the active sessions and recovery settings.
- **Forget the network** on your device so it doesn't join it again.
- **Tell the café** (or the airline, the hotel): they may not know a twin is running on their premises.
- If it was a work account, **tell your IT team** straight away: it's a stolen password, not a bad Wi-Fi.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **L'Escale** is exactly this episode, seen from the café's side and in audit mode only: in **1. What you really see** you read a capture and discover that travellers only show the names of sites, in **2. The twin** you follow a "faster Wi-Fi" sticker to a network the café never created and have it removed, in **3. The neighbours** you close the path between guests, and in **4. Before the train** you clean up your own laptop's saved networks. The **On the road** path strings it together with QR codes and lookalike messages.

{{< alert "circle-info" >}}
**Takeaway**

- On café Wi-Fi, a neighbour sees which sites, not what you do on them.
- The real danger is a page that asks for a password to "connect".
- Never type a password into a Wi-Fi page. Use your phone's hotspot for the sensitive things.
{{< /alert >}}

*Next episode, Tuesday: the password stolen four years ago.*

## Sources

- Google, [HTTPS encryption on the web, Transparency Report](https://transparencyreport.google.com/https/overview)
- Australian Federal Police, [Man charged over creation of 'evil twin' free WiFi networks to access personal data](https://afp.gov.au/news-centre/media-release/man-charged-over-creation-evil-twin-free-wifi-networks-access-personal) (June 2024)
