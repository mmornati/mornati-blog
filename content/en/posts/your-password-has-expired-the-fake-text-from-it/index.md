---
title: 'Ordinary Attacks, Episode 4: "Your Password Has Expired", the Fake Text From IT'
categories:
- security
tags:
- security
- cybersecurity
- phishing
- smishing
- mfa
- passkeys
- ordinary-attacks
date: '2026-12-22T08:00:00+01:00'
draft: false
slug: your-password-has-expired-the-fake-text-from-it
translationKey: ordinary-attacks-04
series:
- Ordinary Attacks
series_order: 4
cover: cover.jpg
showHero: true
description: 'A Friday afternoon text from "IT": your password has expired, sign in again before five. In the summer of 2022 the same kind of text reached employees of more than 130 companies and stole nearly 10,000 logins, most of them with their one-time code. At one company, three employees typed their password and not a single account was opened. Why the code you receive by text doesn''t stop this, what does, the signs, and what to do, for you, your team and the technical readers.'
summary: 'Friday, 4:30 pm, a text from IT, a page with your company''s logo, your password, then your code. In 2022 it worked at more than 130 companies. At one, three people fell for it and lost nothing. How a fake page relays your code in real time, why security keys and passkeys break the chain, and what to do in the ten minutes after.'
---

{{< badge >}}At work{{< /badge >}}

*Episode 4 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Friday, half past four. You're finishing a last email when your phone buzzes:

> *SEMAPHORE IT: your password has expired. Sign in again before 5 pm to keep your access: semaphore-sso.example/login*

It's plausible. Passwords do expire. The company's name is right, the address even contains "sso", which you've seen before on the real sign-in page. You tap the link. The page has the logo, the colours, the same form as every morning. You type your username, your password. The page asks for the code you just received by text, as usual. You type it.

"Thank you, you can close this page." You close it. You go home. Nothing happens, at least not on your side.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-04-mot-de-passe-expire/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 4: your password has expired" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 85 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

In the summer of 2022, a group later nicknamed "0ktapus" ran exactly this campaign.

- **More than 130 companies.** Group-IB, the security company that traced the campaign, counted [9,931 stolen logins at more than 130 organisations](https://www.group-ib.com/media-center/press-releases/0ktapus-campaign/), more than half of them with the one-time code that went with them. The texts imitated each company's IT department and sign-in page, with a domain registered for the occasion.
- **A communications company.** At Twilio, several employees typed their credentials. The attackers got into internal tools and, according to the company's [incident report](https://www.twilio.com/blog/august-2022-social-engineering-attack), reached the data of 163 of its customers. From there, they went after some of those customers' own users.
- **A network company that lost nothing.** Cloudflare got the same kind of text: [76 employees received it within about a minute](https://blog.cloudflare.com/2022-07-sms-phishing-attacks), some of their family members too. Three typed their password on the fake page. Not one account was opened, because every employee signs in with a physical security key, and a key doesn't give anything to a fake site.

The same text, the same human mistake in both companies. The difference wasn't how careful people were. It was what their tool allowed them to give away.

## How it works, without jargon

The fake page isn't just a trap that collects your password for later. It's a **relay**: whatever you type is replayed on the real page by the attacker within seconds.

```mermaid
sequenceDiagram
  participant You
  participant Fake as Fake page
  participant Attacker
  participant Real as Real sign-in page
  You->>Fake: username + password
  Fake->>Attacker: forwards them
  Attacker->>Real: types them
  Real-->>You: sends you a code by text
  You->>Fake: types the code
  Fake->>Attacker: forwards it
  Attacker->>Real: types the code (still valid)
  Real-->>Attacker: session opened
```

That's why the code by text, or the six digits from an app, doesn't stop it. The code is valid for thirty seconds or a few minutes, and that's more than enough. **A code you can read can be read for someone else.** You are the one who hands it over, in good faith, on a page that looks right.

A **security key** (a small USB or NFC device) or a **passkey** (the same thing, built into your phone or computer) works differently: there's nothing to read or type. The key checks the address of the site asking for it, and only answers the real one. On a fake page, it stays silent. There's nothing to relay.

<details>
<summary><strong>For the technical readers</strong></summary>

- This is **adversary-in-the-middle (AitM) phishing**: a reverse proxy or a kit that forwards credentials and OTPs in real time, often over a messaging bot. SMS OTP, TOTP and push notifications are all relayable. Push adds **MFA fatigue** (repeated prompts until someone accepts), which number matching only partly mitigates.
- **FIDO2 / WebAuthn** binds the authentication to the origin: the browser includes the site's origin in what the authenticator signs, so a response produced on `semaphore-sso.example` is useless on the real IdP. That's what "phishing-resistant MFA" means in CISA's and NIST's vocabulary.
- **Weak recovery paths undo it.** If "lost my key" falls back to SMS or a help desk call, the attacker goes there (that's [episode 1](/the-fake-it-technician-on-the-phone/)). Issue two keys per person and make recovery at least as strong as sign-in.
- **Detection**: several accounts signing in from the same new IP or ASN within minutes, new device registrations right after a sign-in, and newly registered lookalike domains. Being able to revoke all sessions of an account in one command matters more than a perfect dashboard.
- Conditional access (managed device, known location) narrows what a stolen session can do, but tokens can still be stolen once a session is open: shorten their lifetime on sensitive apps.
</details>

## Why it works

- **It looks like routine.** Passwords expire, IT sends messages, sign-in pages ask for a code. Nothing in the text is out of the ordinary, so nothing triggers suspicion.
- **The timing is chosen.** Friday afternoon, a deadline at five: people want it done before the weekend, and IT is harder to reach to check.
- **The page is a perfect copy.** Copying a sign-in page takes minutes. The address is the only thing that differs, and on a phone the address bar is short.
- **We were told the code protects us.** Two-factor authentication is good advice, and it does stop a password stolen months ago. It just doesn't stop a code typed now, into the wrong page.
- **People feel ashamed and wait.** Someone who realises they typed their password on Friday often says nothing until Monday. That's sixty hours for the attacker.

## The signs

- A text or email asking you to **sign in through a link**, especially about an expiry, a suspended account or an "unusual activity".
- **Urgency with a deadline**: "before 5 pm", "within 24 hours", "or you will lose access".
- An address that **contains the company's name but isn't its usual domain** (`company-sso.example`, `company.help-desk.example`).
- A sign-in page that **asks for the code right after the password**, from a link you didn't go looking for.
- A sign-in **code you didn't ask for** arrives on your phone: someone else is typing your password somewhere.

## What to do

**For you**
1. Never sign in from a link received by text or email. Open the company's app or portal from your bookmarks, or type the address yourself. If your password really expired, you'll see it there.
2. Never type a code from a sign-in you didn't start yourself.
3. If you typed something, tell IT or security **right away**, even on a Friday evening. Ten minutes count more than embarrassment: they can close your sessions before the attacker uses them.

**For your team or company**
1. Write down once, and repeat, how IT really contacts people: "we never send a sign-in link by text". Then stick to it.
2. Make reporting easy and blame-free: a button or a number, and a thank-you every time. The colleague who reports in five minutes is the one who saved the day.
3. Run a realistic exercise once a year, and measure the time to report, not the click rate.

**If you're technical**
1. Roll out security keys or passkeys, starting with the accounts that open the most doors: admins, support, finance, executives. Two keys per person.
2. Make recovery as strong as sign-in: no fallback to SMS or to a phone call without a call back.
3. Alert on several accounts signing in from one new address, and be able to revoke all sessions and tokens of an account in one step.

## If it already happened

- **Change the password** from the real portal, typed by hand, and sign out of all sessions if the option exists.
- **Tell IT or security immediately**, with the text (a screenshot), the time you typed and the address of the page. They need to revoke sessions, check what was accessed and warn colleagues who got the same text.
- If you **reused that password elsewhere**, change it there too, starting with your email.
- Keep the text, don't delete it: the address and the sender number help block the next wave.

## Live it in BREACH

In the community store of [BREACH](https://breach-game.github.io/breach/), **Case file 38: your password has expired** is inspired by the summer 2022 campaign. In part 1 you're on the defence side: you read the text on a test phone, find where its link leads, count the accounts signing in from an unknown address and close them. In part 2 you look at the pilot team that was testing security keys: same text, same mistakes, nothing lost. Then you rewrite the sign-in policy and decide who gets a key first. The last mission tells the facts, with their sources.

{{< alert "circle-info" >}}
**Takeaway**

- A link in a text is never the way in. Open the app or type the address.
- A code you can read can be read for someone else. Security keys and passkeys can't be relayed.
- Typed something? Say it now. Minutes count, not blame.
{{< /alert >}}

*Next episode, Thursday: grandma's phone, five texts in three days.*

## Sources

- Group-IB, [0ktapus campaign: Twilio, Cloudflare and over 130 more victims](https://www.group-ib.com/media-center/press-releases/0ktapus-campaign/) (August 2022)
- Twilio, [Incident report: employee and customer account compromise](https://www.twilio.com/blog/august-2022-social-engineering-attack) (August to October 2022)
- Cloudflare, [The mechanics of a sophisticated phishing scam and how we stopped it](https://blog.cloudflare.com/2022-07-sms-phishing-attacks) (August 2022)
