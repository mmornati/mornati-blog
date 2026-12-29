---
title: "Ordinary Attacks, Episode 16: the Face of the CEO, Deepfakes and CEO Fraud"
categories:
- security
tags:
- security
- deepfake
- ceo-fraud
- social-engineering
- ai
- ordinary-attacks
date: '2027-01-15T08:00:00+01:00'
draft: false
slug: the-face-of-the-ceo-deepfakes-and-ceo-fraud
translationKey: ordinary-attacks-16
series:
- Ordinary Attacks
series_order: 16
cover: cover.jpg
showHero: true
description: "A message from the CEO about a confidential deal, a video call where the CEO, the finance director and a lawyer are on screen, and fifteen transfers to make today without telling anyone; except that everyone in the call is fake. In 2024 an employee of an engineering firm sent about $25 million this way; in 2025 the cloned voice of an Italian minister called business leaders for money, and one of them paid about a million euros. Why seeing is no longer proof, why the fraud always rides on a channel the fraudster controls, and the three habits that stop it: hang up, call back on a number you already have, and let a second person sign."
summary: "A face and a voice can now be made from a few minutes of video. How a deepfaked video call cost a firm $25 million, how a cloned minister's voice raised a million euros, and why the answer isn't spotting the fake but checking on a channel you control."
mastodon: |-
  Ordinary Attacks, episode 16: a video call with the finance director and several colleagues, and everyone in it is fake except you. In 2024 an employee of the engineering firm Arup sent about $25 million after a call like that. The answer is not to spot the fake. It is to hang up and call back on a number you already have.

  #Cybersecurity #Deepfake #SocialEngineering
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 16 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

A message from the CEO, on the usual messaging app, with her photo: *Confidential deal, very sensitive. Join the video call now. Not a word to anyone until it's signed.*

You join. On screen: the CEO, the finance director, a lawyer you don't know. The faces are the right ones, the voices too, the CEO even makes the little joke she always makes. The deal is explained quickly, the timing is tight: fifteen transfers, today, to accounts that will be sent to you.

Everyone in the call is fake. The only real person in the meeting is you.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-16-le-visage/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 16: the face of the CEO" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 93 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **An engineering firm, 2024.** In January 2024, an employee at the Hong Kong office of Arup, a British engineering firm, received a message about a "confidential transaction" that seemed to come from the group's finance director. They were doubtful, then joined a video call where the finance director and several colleagues appeared and spoke. After the call, they made [15 transfers totalling HK$200 million, about $25 million](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/), to five bank accounts. Arup confirmed that "fake voices and images" were used. The fraud came to light only when the employee later contacted headquarters.
- **Italy, 2025.** In February 2025, business leaders in Italy received calls from what sounded like the Defence Minister, asking for urgent money to free journalists kidnapped abroad, to be reimbursed later by the state. The minister went public as soon as he heard about it; [one person had paid about a million euros](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme), which the police later managed to freeze.

In both cases, the people who paid weren't careless. They saw or heard someone they had every reason to trust.

## How it works, without jargon

Today, **a face and a voice can be made from a few minutes of video or audio**: an interview, a conference talk, a video posted on a social network. The result isn't perfect, but on a small screen, in a hurry, with a bad connection as an excuse, it's enough. **Seeing is no longer proof.**

What the fraud can't fake is the **channel**. It always arrives through a channel the fraudster controls: their message, their link to the call, their phone number. As long as you stay inside that channel, everything confirms everything.

```mermaid
flowchart LR
  M[Their message] --> L[Their video link]
  L --> F[Fake faces and voices]
  F --> T[Transfers]
  M -. you step out .-> C[Call back on the number you already have]
  C --> R[The real person: never asked]
  C --> S[Second person signs]
```

So the check is never "does this look real?", it's **"did I verify on a channel I control?"**: hang up, call back on the number you already have in your contacts or the company directory, and let a second person approve. A perfect fake doesn't survive a callback.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Don't rely on detection**: deepfake detectors are an arms race; a process that ignores what the call looks like is robust by construction.
- **Out-of-band verification** for any payment, beneficiary change, credential reset or data export requested by voice or video: callback to a number from the directory, never from the request.
- **Enforce it in the tools**: dual approval in the payment system, a cooling-off period for new beneficiaries, thresholds that trigger a second check. The bypass for "urgent and confidential" is the vulnerability.
- **Reduce the source material**: executives' long, clean voice and video recordings are training data. You can't remove them all, but you can make sure no process depends on recognising a voice.
- **Shared secrets** for executives and assistants (a question only the real person can answer), rotated and never written in the chat where the request arrives.
- **Report and share**: these campaigns hit several companies at once; tell your bank immediately (transfers can sometimes be recalled within hours) and the police.
</details>

## Why it works

- **Authority.** The boss asks, the boss is on screen. Saying no feels like insubordination.
- **Secrecy.** "Not a word to anyone" cuts you off from exactly the people who would spot the problem.
- **Urgency.** "Today, before the market closes." No time to think, no time to call.
- **Group pressure.** Several people in the call, all agreeing: it's hard to be the one who doubts.
- **We trust our senses.** For thousands of years, a known face and voice meant the person was there.

## The signs

- A request that combines **money, urgency and secrecy**: that combination alone is the signal.
- A **new channel**: a personal messaging account, a link to a call you didn't schedule, a number you don't know.
- The person **avoids interaction**: camera stays the same, little back-and-forth, "bad connection".
- A request to **bypass the usual process**: "no need to go through finance", "I'll sign the paperwork later".
- For a loved one: a **panic call** asking for money, from an unknown number, "don't tell mum and dad".

## What to do

**For you**
1. Agree on a **family safe word**, a question or word that only you know, to use when someone calls in a panic asking for money.
2. If a loved one or "the bank" calls for money: **hang up and call back** on the number you already have.
3. Make your social profiles **less public** if you post a lot of video: it's not a guarantee, it's less material.

**For your team or company**
1. **No transfer on a call or message alone.** Always a callback on a known number, from the directory.
2. **Two people** for any transfer above a threshold, and for any change of bank details.
3. Tell everyone, out loud, that **refusing an urgent request from the boss to verify it is the right move**, and that the boss will thank them.

**If you're technical**
1. Make dual approval and callback **mandatory in the payment tools**, not optional in a policy.
2. Add a **delay on new beneficiaries**, and alerts when a large transfer goes to a first-time account.
3. Remove every **"urgent and confidential" bypass** from the process.

## If it already happened

- **Call your bank immediately**: a transfer can sometimes be stopped or recalled if you act within hours.
- **File a complaint** with the police, with every message, number and link.
- **Warn the real person** who was impersonated, and the rest of the company: the same campaign often targets several people.
- **Keep everything**: chat logs, call history, emails; they help the investigation and the bank.
- Afterwards, **don't blame the employee**: change the process that let one person send money on a call.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Case file 23: the director's face** is inspired by the 2024 fraud. In **1. Strictly confidential** you read the headers of the request, in **2. The callback** you call the real director back on the right number and hold the transfers, and in **3. Two signatures** you set the rules that a perfect fake can't pass.

{{< alert "circle-info" >}}
**Takeaway**

- A face and a voice can be faked. Seeing is no longer proof.
- Money + urgency + secrecy = stop.
- Hang up, call back on a number you already have, and let a second person sign.
{{< /alert >}}

*Next episode, Sunday: the station café Wi-Fi, seen honestly.*

## Sources

- Fortune, [A deepfake 'CFO' tricked the British design firm behind the Sydney Opera House in $25 million fraud](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/) (May 2024)
- Euronews, [Scammers clone Italian defence minister's voice with AI in ransom scheme](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme) (February 2025)
