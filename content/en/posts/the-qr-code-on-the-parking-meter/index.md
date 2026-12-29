---
title: "Ordinary Attacks, Episode 26: the QR Code on the Parking Meter"
categories:
- security
tags:
- security
- qr-code
- quishing
- phishing
- ordinary-attacks
date: '2027-02-04T08:00:00+01:00'
draft: false
slug: the-qr-code-on-the-parking-meter
translationKey: ordinary-attacks-26
series:
- Ordinary Attacks
series_order: 26
cover: cover.jpg
showHero: true
description: "You park in a hurry; on the meter, a sticker says scan to pay, no app needed; the page looks official, you enter your plate and your card, two euros, paid; the sticker was put there that morning, the meter never saw your payment, and someone else now has your card. In 2024 and 2025, towns from Nice to Geneva found fake QR stickers on their meters, and Monaco reminded drivers that none of its 86 meters has a real QR code. Why a QR code is just a link you can't read, why a sticker costs nothing, and the two-second check that stops it."
summary: "A QR code is a link written so that only your phone can read it, and a sticker lets anyone put their link over the real one. Fake parking meter codes across Europe, and the habits that make them harmless: touch the code, read the address, use the official app."
mastodon: |-
  Ordinary Attacks, episode 26: a sticker on the parking meter says "scan to pay". You pay two euros, the meter never sees them, and someone else has your card. Monaco had to remind drivers that none of its 86 meters has a real QR code. A QR code is a link you can't read, so read the address before you type anything.

  #Cybersecurity #Quishing #QRCode
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 26 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

8:52 a.m. You park in a side street, already late. On the parking meter, a yellow sticker: *Scan to pay. No app needed.* Handy.

You scan it. A clean page opens: *Parking payment*. Plate number, duration, card number. Two euros. You tap **Pay**. Paid.

The sticker was stuck there that morning, over the meter's own instructions. The real parking system never saw your payment, so you may still get a fine. And someone else now has your card number, its expiry date and its security code.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-26-le-qr-code/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 26: the QR code on the parking meter" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 82 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **From Nice to Geneva, 2024 and 2025.** Many European towns have warned drivers about fake QR stickers on their parking meters: Nice, Marseille, Monaco, Luxembourg, and [Geneva](https://www.geneve.ch/actualites/faux-codes-colles-certains-horodateurs-geneve), among others. The stickers often copy the logo of a real parking app and lead to a fake payment page.
- **Monaco.** After repeated cases, the Principality reminded drivers that [none of its 86 parking meters carries a legitimate QR code](https://www.monaco-tribune.com/2025/11/fraude-aux-horodateurs-de-faux-qr-codes-piegent-les-automobilistes-a-monaco/): any code you see there is fake.
- **Elsewhere too.** In the United States, the FTC has published [a consumer alert](https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet) about the same trick, and several cities found dozens or hundreds of stickers along their streets.

The name for it is **quishing**: phishing through a QR code. The same trick shows up on parcels nobody ordered, on posters, and in emails where the only "link" is a picture of a code.

## How it works, without jargon

A QR code is **just a link**, written in a way only your phone can read. You can't look at it and tell where it goes, the way you could (sometimes) with a written address.

And a **sticker costs nothing**. Anyone can print one and put their link over the real one, on a meter, a poster, a restaurant table, a charging station.

```mermaid
flowchart LR
  S[Sticker over the real one] --> P[Your phone reads the link]
  P --> F[Fake payment page]
  F --> C[Your card details]
  P -. read the address first .-> X[Not the town's site: close]
```

So the check is the same as for an email: **read the address** your phone shows before opening it, and before typing anything. Even better, skip the code entirely and pay through the **official app** or **at the machine**.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Why QR codes slip through**: in emails, the link sits inside an image, so text-based link scanners miss it, and the victim opens it on a phone, outside the company's protected browser and network.
- **Email gateways**: enable image analysis that decodes QR codes and checks their URLs like any other link; flag emails whose only call to action is a QR image.
- **Publishing QR codes**: point them to a domain you own and will keep for years (a lost domain on old posters is a gift to scammers); keep URLs short and readable; print the address in plain text next to the code; use tamper-evident labels on street furniture.
- **Monitoring**: watch for look-alike domains of your brand and of your payment providers; inspect public QR codes regularly and remove stickers.
- **Payment flows**: if you run a parking or payment service, say publicly and on the machines which methods are official.
</details>

## Why it works

- **QR codes are everywhere.** Menus, tickets, posters: we've learned to scan without thinking.
- **You can't read them.** The destination is hidden until you've already opened it.
- **The phone hides the address.** Small screens show little of the URL, and many people never look at it.
- **The context is trusted.** It's on the town's own machine, in the street, in daylight.
- **Small amounts.** Two euros don't trigger the caution that a large payment would.

## The signs

- A QR code that's a **sticker on top** of something, or slightly misaligned, or that peels off.
- An address that isn't the **town's or the parking operator's** official site.
- A page asking for your **full card details** for a small parking fee, or a "subscription".
- A code on a machine that, as far as you know, **never had one**.
- An email whose only content is a **QR code** to scan "for security".

## What to do

**For you**
1. **Touch the code.** A sticker on top is a warning. Don't scan it.
2. Pay with the **official app**, typed or installed from your app store, or **at the machine**.
3. If you did scan, **read the address** before typing anything; if in doubt, close it.

**For your team or company**
1. If you print QR codes, write **the address in plain text** next to them, so people can check.
2. **Check your codes regularly** in public places, and remove stickers.
3. Tell your users **which payment methods are official**, on the machine and online.

**If you're technical**
1. Point codes to a **domain you'll keep for years**; never let a printed domain expire.
2. Turn on **QR code analysis** in your email security.
3. **Monitor look-alike domains** of your brand and services.

## If it already happened

- **Call your bank** right away, block the card and dispute the payment; most banks have a 24/7 number.
- **Watch your statements** for the next weeks: small test payments come first.
- **Report the sticker** to the town or the police, so it's removed before the next driver.
- **Report the fake site**: in France, on internet-signalement.gouv.fr; elsewhere, to your national reporting service.
- Pay the real parking fee through the official app, to avoid a fine on top.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **The Sticker** is set in a fictional town: **1. The parking meter**, **2. The parcel**, **3. The mail with no link**, and **4. Our own QR codes**, where the town's posters lead to a domain it lost. On the defence side, you read each QR code without ever opening it, block, detect, and write the town's rules for QR codes.

{{< alert "circle-info" >}}
**Takeaway**

- A QR code is a link you can't read. Read it on your phone before you trust it.
- A sticker on top is a warning.
- For payments, the official app or the machine.
{{< /alert >}}

*Next episode, Saturday: does someone know where I am?*

{{< hunt n=3 >}}

## Sources

- Ville de Genève, [De faux QR codes collés sur certains horodateurs à Genève](https://www.geneve.ch/actualites/faux-codes-colles-certains-horodateurs-geneve)
- Monaco Tribune, [Fraude aux horodateurs : de faux QR codes piègent les automobilistes à Monaco](https://www.monaco-tribune.com/2025/11/fraude-aux-horodateurs-de-faux-qr-codes-piegent-les-automobilistes-a-monaco/) (November 2025)
- US Federal Trade Commission, [See a QR code parked somewhere? Don't scan it… yet](https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet)
