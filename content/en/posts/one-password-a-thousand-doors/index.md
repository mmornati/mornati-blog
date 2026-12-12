---
title: "Ordinary Attacks, Episode 6: One Password, a Thousand Doors"
categories:
- security
tags:
- security
- cybersecurity
- passwords
- credential-stuffing
- password-manager
- mfa
- ordinary-attacks
date: '2026-12-26T08:00:00+01:00'
draft: false
slug: one-password-a-thousand-doors
translationKey: ordinary-attacks-06
series:
- Ordinary Attacks
series_order: 6
cover: cover.jpg
showHero: true
description: "A forum you had forgotten writes to say its user database leaked. The password in it is the one you use for your email, your shopping and the camera in the living room. In 2023, about 14,000 accounts of a DNA testing service were opened this way, and through them the information of nearly seven million relatives; in 2019, strangers spoke through home cameras opened with reused passwords. No server was broken into. How stolen password lists are tried everywhere, why a unique password and a second step stop it, and what to do."
summary: "Nobody broke into the DNA testing service, and nobody broke into the camera maker. Someone simply tried, on every door, the key you had left with a forgotten forum. How stolen password lists are replayed across hundreds of sites, why a password manager and a second step stop it, and what to do after a leak notice."
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 6 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Monday morning, an email from a site you had forgotten: an old forum about a hobby you dropped years ago.

> *We have detected unauthorised access to our user database. Email addresses and passwords may have been exposed. Please change your password.*

You shrug: you haven't been on that forum in years. Except the password you used there is the one you've always used. For your email. For the shopping site with your card saved. For the camera in the living room.

None of those sites has been broken into. They don't need to be. Someone has your email address and your password, together, on a list, and will try them everywhere.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-06-un-mot-de-passe/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 6: one password, a thousand doors" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 88 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **A DNA testing service, 2023.** In October 2023, profiles of 23andMe customers appeared for sale online. The company explained in a filing to the US market regulator that the attacker had [opened about 14,000 accounts, 0.1% of its customers, with passwords leaked from other sites](https://www.engadget.com/23andme-hackers-accessed-ancestry-information-from-thousands-of-customers-and-their-dna-relatives-205758731.html). No server had been forced. But those accounts had access to a feature that shows your genetic relatives, and through it the attacker reached the profiles of about 5.5 million people, plus family tree information for 1.4 million more. Fourteen thousand reused passwords, nearly seven million people exposed.
- **Home cameras, 2019.** In December 2019, owners of Ring cameras discovered that strangers were watching through them, and sometimes talking to their children through the speaker. Ring stated that [its systems had not been breached](https://blog.ring.com/?p=3061): the accounts had been opened with credentials leaked from other services. The [EFF](https://www.eff.org/deeplinks/2019/12/ring-throws-customers-under-bus-after-data-breach) answered that a company that doesn't offer protection against this shares the blame. Two months later, Ring [made two-step verification mandatory for every account](https://ring.com/blog/about-ring/extra-layers-of-security-and-control).

In both cases, the victims did nothing unusual. They reused a password, like most people do.

## How it works, without jargon

When a site leaks, its list of email addresses and passwords doesn't stay with the thief. It's sold, merged with other lists, resold. Some of these compilations contain billions of pairs.

Then a program does the rest. It takes each pair, email and password, and tries it on hundreds of sites: email providers, shops, streaming, cameras, banks. Slowly, once per address, from many different internet connections, so that nothing looks unusual to any one site. This is called **credential stuffing**.

```mermaid
flowchart LR
  F[Old forum leaks] --> L[List: email + password]
  L --> P[Program tries each pair]
  P --> A[Site where you reused it: opened]
  P --> B[Site with a unique password: fails]
  P --> C[Site with a second step: stopped]
```

The program doesn't guess anything. It doesn't need to be clever. It relies on one habit: the same key on many doors. **Your password is only as safe as the weakest site you ever gave it to.**

Two things break the chain. A **different password per site**: the forum's password then opens only the forum. And a **second step** (a code, an app confirmation, a passkey): even with the right password, the program stops at the second door.

<details>
<summary><strong>For the technical readers</strong></summary>

- Credential stuffing traffic is **low and slow**: one attempt per account, distributed over residential proxies, often with a valid user agent. Per-IP rate limiting misses it. Look at the **global failure rate**, at failures grouped by client fingerprint or ASN, and at the share of attempts on accounts that don't exist.
- **Refuse known breached passwords** at signup and on password change, for example with the k-anonymity range API of Have I Been Pwned (only the first five characters of the hash leave your server). NIST SP 800-63B recommends exactly this, and recommends dropping forced periodic changes.
- **MFA by default**, and passkeys where possible. SMS codes are still far better than nothing against stuffing, even though they don't resist relaying ([episode 4](/your-password-has-expired-the-fake-text-from-it/)).
- **Limit what one account sees.** The 23andMe case shows the blast radius of a sharing feature: one opened account exposed hundreds of relatives. Treat cross-account visibility as a security decision, not just a product one.
- Alert the user on **new device sign-ins** by email, and offer "sign out everywhere".
</details>

## Why it works

- **We have too many accounts to remember that many passwords.** Reusing is the rational answer to an impossible task, as long as you don't have a tool.
- **We forget where we signed up.** The old forum, the shop used once, the app of a trip abroad: each keeps a copy of the key.
- **The leak happens elsewhere, and later.** The site that leaks isn't the one that's opened, and it can happen years after you signed up. Nobody connects the two.
- **Sites see nothing unusual.** One correct password, typed once, from an ordinary connection: for the site, it's you.
- **The second step is optional.** Most services offer it, few require it, and few people turn it on until something happens.

## The signs

- A **leak notice** from a site, even one you no longer use.
- An email "**new sign-in from a new device**" that wasn't you.
- **Password reset** emails you didn't ask for.
- Orders, messages or settings you don't recognise in an account.
- Your address appears on [Have I Been Pwned](https://haveibeenpwned.com/), the free service that lists known leaks.

## What to do

**For you**
1. Use a **password manager** (the one in your browser or phone, or a dedicated app). It creates and remembers a different password for every site. You only remember one.
2. Start with the accounts that matter: **email first**, because it resets all the others, then bank, shopping, cameras.
3. After a leak notice, change the password **everywhere you used it**, not just on the site that leaked.

**For the family**
1. Turn on the **second step** everywhere it exists, starting with everyone's email.
2. Set up the password manager together with the people who need it, and share the family accounts (streaming, utilities) through it rather than by text.
3. Sign up your addresses on Have I Been Pwned to be alerted of the next leak.

**If you're technical**
1. Refuse passwords that already appear in known leaks, at signup and on change.
2. Watch failed sign-ins spread over thousands of accounts, not just per address.
3. Make the second step the default, and send an email for each new device.

## If it already happened

- **Change the password** of the opened account, and of every account that used the same one, starting with your email.
- **Sign out of all sessions** and check the account's recovery options (phone, backup email): an attacker may have added their own.
- Turn on the **second step** right away on those accounts.
- Check what was done: orders, messages sent, payment methods, shared access (for a camera, the list of people who can watch).
- If a card was saved, watch your statements and tell your bank if anything looks wrong.

## Live it in BREACH

In the community store of [BREACH](https://breach-game.github.io/breach/), **Case file 21: twelve hundred cousins** is inspired by the 2023 DNA service leak. You spot failed sign-ins that arrive once per address, measure with `jq` how many relatives a single opened account can see, then set the front door: second step required, leaked passwords refused, an email for each new device. **Case file 33: the voice in the living room** starts from the 2019 camera accounts: you close the opened sessions, rewrite the sign-in policy, then face a more awkward question about who, inside the company, can watch customers' videos. Each ends with a mission that tells the facts, with sources.

{{< alert "circle-info" >}}
**Takeaway**

- Your password is only as safe as the weakest site you ever gave it to.
- A password manager gives every door its own key. Start with your email.
- A second step stops a correct password typed by the wrong person.
{{< /alert >}}

*Next episode, Monday: the chatbot that promised anything.*

## Sources

- Engadget, [23andMe hackers accessed ancestry information on millions of customers using a feature that matches relatives](https://www.engadget.com/23andme-hackers-accessed-ancestry-information-from-thousands-of-customers-and-their-dna-relatives-205758731.html) (December 2023, based on the company's SEC filing)
- Malwarebytes, [23andMe says, er, actually some genetic and health data might have been accessed in recent breach](https://www.malwarebytes.com/blog/news/2023/12/23andme-says-er-actually-some-genetic-and-health-data-might-have-been-accessed-in-recent-breach) (December 2023)
- Ring, [Ring's services have not been compromised: here's what you need to know](https://blog.ring.com/?p=3061) (December 2019)
- EFF, [Ring throws customers under the bus after data breach](https://www.eff.org/deeplinks/2019/12/ring-throws-customers-under-bus-after-data-breach) (December 2019)
- Ring, [Extra layers of security and control](https://ring.com/blog/about-ring/extra-layers-of-security-and-control) (February 2020)
