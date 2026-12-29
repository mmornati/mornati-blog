---
title: "Ordinary Attacks, Episode 23: One Address per Site"
categories:
- security
tags:
- security
- email
- privacy
- phishing
- data-breach
- ordinary-attacks
date: '2027-01-29T08:00:00+01:00'
draft: false
slug: one-address-per-site
translationKey: ordinary-attacks-23
series:
- Ordinary Attacks
series_order: 23
cover: cover.jpg
showHero: true
description: "An email says your tennis licence expires and asks for three euros; your name, your club, it looks right, but it was sent to the address you only ever gave the tennis federation, so you know at once it isn't them and that their file has leaked. In 2024 a French retailer lost the contact details of about 1.5 million customers, in 2026 the French Tennis Federation about 1.2 million members, and targeted phishing followed months later. How an email alias per site turns you into a leak detector: you see which site leaked, you switch off that one address, and nothing else changes."
summary: "Leaks are not your fault, but you can make them harmless. One email alias per site tells you which company leaked your details, makes phishing that uses them easy to spot, and lets you close that door in one click without changing anything else."
mastodon: |-
  Ordinary Attacks, episode 23: an email says your tennis licence expires. It was sent to an address you only ever gave to the tennis federation, so you know at once that their file has leaked. One email alias per site tells you who lost your details, and lets you close that door without changing anything else.

  #Cybersecurity #EmailAlias #Privacy #Phishing
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 23 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

An email this morning: *Your tennis licence expires. Renew it now for €3.* Your name, your club, the federation's logo. A small amount, a reasonable request. It looks right.

But look at the **To** line. It wasn't sent to your usual address. It was sent to `tennis.k3@…`, an address you created for one purpose and gave to one organisation only: the tennis federation.

So you know two things at once. **This email isn't from them**: they'd never ask you to pay a renewal through a link like that. And **their file has leaked**: nobody else had that address.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-23-une-adresse/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 23: one address per site" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 85 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Cultura, 2024.** In September 2024, the French retailer of books, music and games told its customers that personal data had been stolen through an external provider: names, email and postal addresses, phone numbers. About **1.5 million** unique email addresses ended up in the leak, as [Have I Been Pwned](https://haveibeenpwned.com/Breach/Cultura) lists it.
- **The French Tennis Federation, 2026.** In January 2026, the FFT [announced a cyberattack](https://www.fft.fr/actualites/communique-cyber-malveillance-fft-2026) on a platform used by its clubs, exposing contact details of around **1.2 million** licence holders.
- **Months later**, targeted phishing emails using these details arrived in inboxes. In [an earlier post on this blog](/from-data-leak-to-phishing-campaign/), I traced one of them, header by header: it landed on an alias created for a single site, which named the source of the leak at a glance.

Neither leak was the customers' fault. But the customers who had used one address per site could tell immediately which messages to distrust, and close the door.

## How it works, without jargon

An **alias** is an extra email address that forwards to your usual inbox. You create one per site or organisation: one for the shop, one for the tennis club, one for the bank, one for travel. They all arrive in the same place; to the outside world, they look like different people.

```mermaid
flowchart LR
  S1[Shop] --> A1[shop alias]
  S2[Tennis] --> A2[tennis alias]
  S3[Bank] --> A3[bank alias]
  A1 --> I[Your usual inbox]
  A2 -. leaked: switched off .-> I
  A3 --> I
```

Three effects:

1. **You know who leaked.** When an alias starts receiving strange emails, only one organisation had it.
2. **Phishing becomes easier to spot.** An email "from your bank" that arrives on the shop alias is fake, whatever it looks like.
3. **You close one door, and only one.** Switch that alias off, create a new one for that site. Your real address and all the other aliases stay the same.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Alias services**: several services and built-in features create and forward aliases (from your browser, password manager or mail provider). Prefer ones that let you reply from the alias, disable it with one click, and keep your real address hidden.
- **Plus addressing** (`name+shop@provider`) is a lighter version: it shows which site leaked, but your real address is visible in it, and some sites strip or reject the `+`.
- **Own domain with catch-all**: the most flexible option, and portable if you change providers. Watch out for spam on random addresses; prefer explicit aliases.
- **For organisations**: give each supplier and SaaS tool a distinct functional address, so a leak at one vendor is visible and contained.
- **Email authentication**: publish SPF, DKIM and a DMARC policy at `p=reject` for your domains, so nobody can send as you; it doesn't stop look-alike domains, but closes the easy route.
- **Breach monitoring**: services such as Have I Been Pwned notify you when an address appears in a known leak, including your aliases.
</details>

## Why it works

- **Leaks are routine.** Shops, federations, clubs, suppliers: sooner or later one of them loses its file.
- **Leaked data looks legitimate.** With your real name, club and city, a phishing email feels personal.
- **One address everywhere means no clue.** If every site has the same address, you can't tell a real message from a fake one by its recipient.
- **Changing your main address is painful.** So people keep receiving phishing for years; with aliases, you never have to.

## The signs

- An email that arrives on an alias **from a different sender** than the one you gave it to.
- A sudden wave of **spam on one alias**.
- A message using **accurate personal details** (club, purchase, city) and asking for a small payment or a login.
- A breach notification from a site, or an alert from a breach monitoring service.

## What to do

**For you**
1. Pick an **alias service** (many browsers, password managers and mail providers offer one) and use it for your **next sign-up**. No need to migrate everything at once.
2. Get used to **checking the "To" line**: which address was this sent to? Does it match the sender?
3. When an alias leaks, **switch it off**, create a new one, and update that one account.

**For your team or company**
1. After a leak, **never ask customers to pay or log in by email**, and say so publicly: it makes phishing easier to spot.
2. **Tell customers quickly** and precisely what got out, so they know what to distrust.
3. Use **distinct addresses** for each supplier and tool, to see where a leak comes from.

**If you're technical**
1. **One address per supplier and SaaS tool** for your organisation.
2. Publish **SPF, DKIM and DMARC at reject** on every domain, including domains that send no mail.
3. Subscribe your domains to **breach monitoring**.

## If it already happened

- **Don't click, don't pay.** If in doubt, go to the organisation's site by typing its address yourself.
- **Switch off the leaked alias** and replace it on that account.
- If you used the **same password** there as elsewhere, change it everywhere (see [episode 6](/one-password-a-thousand-doors/)).
- **Report the phishing** to your mail provider and, in France, to signal-spam.fr or 33700 for texts.
- Expect **more attempts** in the coming months: leaked files get resold.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Season 10 · 6. The family's accounts** shows why email is the key to everything: a stolen password also opened a mailbox, and the mailbox can reset all the other accounts. You count the accounts that share that password, find the forwarding rule the intruder left, get them out, and write a plan with the family. One address per site is part of that plan.

{{< alert "circle-info" >}}
**Takeaway**

- Leaks aren't your fault, but one address per site makes them visible and harmless.
- The "To" line tells you who leaked, and which emails are fake.
- Switch off one alias; nothing else changes.
{{< /alert >}}

*Next episode, Sunday: "it works" doesn't mean "it's safe".*

## Sources

- Have I Been Pwned, [Cultura data breach](https://haveibeenpwned.com/Breach/Cultura)
- Fédération Française de Tennis, [communiqué on the cyberattack](https://www.fft.fr/actualites/communique-cyber-malveillance-fft-2026) (January 2026)
- This blog, [From data leak to phishing campaign](/from-data-leak-to-phishing-campaign/)
