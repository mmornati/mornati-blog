---
title: "Ordinary Attacks, Episode 5: Grandma's Phone, Five Texts in Three Days"
categories:
- security
tags:
- security
- cybersecurity
- smishing
- scams
- sim-swap
- voice-cloning
- ordinary-attacks
date: '2026-12-24T08:00:00+01:00'
draft: false
slug: grandmas-phone-five-texts-in-three-days
translationKey: ordinary-attacks-05
series:
- Ordinary Attacks
series_order: 5
cover: cover.jpg
showHero: true
description: "A parcel with a €1.99 fee, a granddaughter on a \"new number\" who needs €480 today, a voicemail in her voice, and a message from the operator about a new SIM card. Five texts in three days on a 74-year-old's phone, three of them scams, two real. In Australia, more than 1,150 people fell for the \"Hi Mum\" text in seven months of 2022; in the UK, SIM swaps nobody asked for were multiplied by eleven in 2024. Why a name, a link or a voice proves nothing, the one rule that works, and what to set up as a family."
summary: "Sunday at grandma's: five texts in three days, all in the same bubbles. A parcel, a granddaughter with a new number and an urgent bill, a voicemail in her voice, and a real message from the operator that was the most dangerous of all. Why none of it proves who is writing, the rule that works for everyone, and the family code word."
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 5 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Sunday afternoon, at Odile's. She's seventy-four, has had a smartphone for two years, and hands it to you over a slice of tart: "Can you look at this? I got strange messages."

Five texts in three days:

> *ColisPlus: your parcel could not be delivered (€1.99 fee). Reschedule within 24 h: colisplus-track.example*

> *Hi grandma it's Léa, I broke my phone, this is my new number. Can you help? I have a €480 bill to pay today, I'll pay you back Monday. Don't tell mum*

> *Grandma are you there? It's urgent. I'm sending you the bank details*

> *Nordtel: your request for a new SIM card is registered. Activation within 24 h. Not you? Call customer service.*

And a message from her bank with a validation code, from Friday. There's also a nine-second voicemail: "Grandma it's me, it's Léa. Please don't call back, I can't talk. Text me." Odile says it's really her voice. That's what scared her.

She paid nothing. She wasn't expecting a parcel, and before sending €480 she called her daughter.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-05-telephone-de-mamie/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 5: grandma's phone" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 98 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

Odile is fictional; the three tricks on her phone aren't.

- **The child with a new number.** In Australia, the consumer authority counted [more than 1,150 victims of the "Hi Mum" text in the first seven months of 2022](https://www.scamwatch.gov.au/about-us/news-and-alerts/accc-warning-of-suspicious-messages-as-%E2%80%9Chi-mum%E2%80%9D-scams-spike), with 2.6 million Australian dollars lost. The script was always the same: a broken phone, a new number, an urgent bill, and a request to keep quiet.
- **The voice.** In March 2023 the US Federal Trade Commission warned that [scammers use voice cloning in family emergency scams](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes): a short clip posted online is enough to make a voice say something else. A real conversation is harder to fake, which is why the voicemail in the story says "don't call back, text me".
- **The SIM card.** In the UK, the fraud prevention service Cifas recorded [nearly 3,000 SIM swaps nobody had asked for in 2024, against 289 the year before](https://www.cifas.org.uk/newsroom/huge-surge-see-sim-swaps-hit-telco-and-mobile), eleven times more. Someone convinces an operator to move your number to a new card, and from then on your calls and your texts go to them. Including the codes your bank sends you.

The parcel text, the last of the three, is the most common of all and needs no study: it's after a card number, not €1.99.

## How it works, without jargon

On a phone, every message arrives in the same bubble. Three things that look like proof prove nothing:

- **The sender's name.** "ColisPlus", "Nordtel" or "Your bank" in the sender field is free text: whoever sends the message chooses it. It can even land in the same thread as real messages from that sender.
- **The link.** A site can be called `colisplus-track.example` without having anything to do with the carrier. The name in the address is chosen by whoever registered it.
- **The voice.** A few seconds of video posted by a grandchild is enough to make a copy that says something else. It doesn't hold a conversation, so it avoids one.

What still works is a **path the other side didn't choose**: the number already in the address book, the address you type yourself, the phone number on the bill.

```mermaid
flowchart LR
  M[A message asks for money or a code] --> Q{How do I check?}
  Q -->|Reply, or call the number in the message| X[You reach the scammer]
  Q -->|Call the number you already had| OK[You reach the real person]
```

The fourth message is different: it's real. Someone walked into an operator's shop with a copy of an ID in Odile's name and asked for a new SIM card. Once activated, the old card stops working and the new one receives her calls and texts, including the code her bank sends to validate a payment. That's why the "not you?" message is the most important of the five, and why it should be checked at the number on the bill, not the one in the message.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Sender IDs** in SMS are alphanumeric and unauthenticated in most countries. Some countries (Singapore, or the UK with its SMS SenderID Protection Registry) block protected brand names from unregistered senders, but nothing guarantees it end to end.
- **SIM swap and port-out** are account-takeover problems at the operator, not on the phone. The defence is an account PIN or a port-out lock, which most operators offer on request. Number portability rules differ by country.
- **SMS one-time codes** are tied to the phone number, not the device. A swap gives them to the attacker. For the family's important accounts (email first, then bank), move to an authenticator app or passkeys, and check the recovery options don't fall back to SMS.
- **Voice cloning** needs seconds of clean audio. Public videos of children and grandchildren are enough. A family code word is a pre-shared secret: low tech, and it works.
- Report scam texts: forward to **7726** in the UK and the US, **33700** in France. Operators use these reports to block numbers and URLs for everyone else.
</details>

## Why it works

- **It plays on affection and on routine.** A grandchild in trouble, a parcel that's late: two situations where we want to help or fix things quickly.
- **The secret is built in.** "Don't tell mum" is there for one reason: to stop the only thing that breaks the scam, checking with someone else.
- **Urgency leaves no time.** "Today", "within 24 h", "it's urgent": each message is written so you act before you think.
- **Real and fake are mixed.** Real messages from the bank and the operator sit next to the fake ones in the same app, with the same look. The SIM message was real and looked the least alarming.
- **The voice was the proof we trusted.** For decades, recognising a voice was enough. It isn't anymore, and most people don't know it yet.

## The signs

- A **new number** from someone close, followed quickly by a request for money.
- A request to **keep it secret**, or not to call.
- A **small fee** to pay by link for a parcel, a fine or a toll you weren't expecting.
- A message from your **operator about a SIM card** or a number transfer you didn't ask for.
- Your phone suddenly shows **"no service"** or "emergency calls only" while others around you have signal: your number may have moved.

## What to do

**For you**
1. A text asking for money or a code: don't reply, call back the person **at the number you already had**. If they really changed phone, they'll understand.
2. Never follow a link from a text to pay something. Open the carrier's or bank's app, or type their address yourself.
3. A message you don't understand from your operator or bank: call the number on your bill or on your card, never the one in the message.

**For the family**
1. Agree on a **code word**, out loud, around a meal, never in writing. Whoever asks for money in a hurry must know it.
2. Say it plainly to parents and grandparents: "I will never ask you for money by text. If I do, call me."
3. Make reporting a habit: forward scam texts to **7726** (UK, US) or **33700** (France), then block the sender.

**If you're the family's technical one**
1. Call each relative's operator with them and ask for a **PIN or lock against SIM swaps and number transfers**. Nobody offers it, you have to ask.
2. Replace text message codes with an authenticator app or passkeys on email and bank accounts, starting with email: it resets everything else.
3. Check the account recovery options: a recovery phone number is a SIM swap target.

## If it already happened

- **Money sent?** Call the bank immediately at the number on the card: a transfer can sometimes be stopped within hours. Then file a report with the police; the bank will need it.
- **Card number typed on a payment page?** Block the card from the bank's app or the number on its back, and watch your statements.
- **Phone suddenly without service?** Call the operator from another phone right away: if a new SIM was activated, they can cancel it. Then change the password of your email and bank from a device you trust.
- Keep the messages and the numbers: they're evidence, and they help block the next wave.

## Live it in BREACH

In season 10 of [BREACH](https://breach-game.github.io/breach/), **The house**, mission **5. The parcel and the voice** puts you exactly at Odile's kitchen table. You read her five texts with the `sms` command, which shows what a phone screen doesn't (the real sender, where a link really leads). You call Léa at the number from the address book, not the one from the message, then the operator at the number on the bill, to cancel the SIM card someone else asked for. The debrief ends with a "to do at home" card, and the next mission moves on to the account that resets all the others: the family's email.

{{< alert "circle-info" >}}
**Takeaway**

- A name, a link, a voice: none of them proves who is writing.
- Check through a path the other side didn't choose: the number you already had, the address you type yourself.
- A family code word and a SIM lock at the operator take ten minutes, and stop most of these.
{{< /alert >}}

*Next episode, Saturday: one password, a thousand doors.*

## Sources

- ACCC / Scamwatch, [ACCC warning of suspicious messages as "Hi Mum" scams spike](https://www.scamwatch.gov.au/about-us/news-and-alerts/accc-warning-of-suspicious-messages-as-%E2%80%9Chi-mum%E2%80%9D-scams-spike) (August 2022)
- US Federal Trade Commission, [Scammers use AI to enhance their family emergency schemes](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) (March 2023)
- Cifas, [1,055% surge in unauthorised SIM swaps as mobile and telecoms sector hit hard by rising fraud](https://www.cifas.org.uk/newsroom/huge-surge-see-sim-swaps-hit-telco-and-mobile) (May 2025)
