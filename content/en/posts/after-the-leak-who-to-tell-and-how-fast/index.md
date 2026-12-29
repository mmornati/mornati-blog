---
title: "Ordinary Attacks, Episode 36: After the Leak, Who to Tell and How Fast"
categories:
- security
tags:
- security
- data-breach
- gdpr
- incident-response
- ordinary-attacks
date: '2027-02-24T08:00:00+01:00'
draft: false
slug: after-the-leak-who-to-tell-and-how-fast
translationKey: ordinary-attacks-36
series:
- Ordinary Attacks
series_order: 36
cover: cover.jpg
showHero: true
description: "Friday, 6 p.m.: the team confirms that customer data has left the building. The question is no longer how, but who to tell, what to say, and by when, and the clock has already started. In 2023 a flaw in a file transfer product hit thousands of organisations, many of which learned about it from a supplier weeks later; in 2026 two French telecom operators were fined 42 million euros, partly because the emails sent to their customers didn't say enough. The 72-hour rule, the message that actually helps people, and the plan to write before you need it."
summary: "After a data leak, who must be told, how fast, and with which words: the 72 hours to the authority, informing people without delay, a supplier's breach that becomes yours, and a 42-million-euro fine that also judged the customer emails. And the plan to prepare while everything is calm."
mastodon: |-
  Ordinary Attacks, episode 36: Friday, 6 pm, customer data has left the building and the 72-hour clock has started. In 2026 two French operators were fined 42 million euros, and the regulator also faulted the emails sent to customers. Who to tell, what a useful message says, and the plan to write while everything is calm.

  #Cybersecurity #GDPR #DataBreach
---

{{< badge >}}At work{{< /badge >}}

*Episode 36 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Friday, 6 p.m. The team confirms it: **customer data has left the building**. Nobody knows yet exactly what, or how much.

The question is no longer *how*. It's: **who do we tell, what do we say, and by when?** The lawyer is on holiday, the CEO is on a plane, and nobody remembers where the procedure is.

And the clock has already started.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-36-apres-la-fuite/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 36: after the leak, who to tell and how fast" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 87 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **MOVEit Transfer, 2023.** In May and June 2023, a criminal group used a flaw in MOVEit Transfer, a file transfer product, to steal data from the organisations that used it. Many victims were not even customers of the product: their payroll provider, insurer or pension fund was. The security company Emsisoft, which counted public disclosures, [reached 2,771 organisations and about 95 million people](https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/) by May 2024, a tally it says includes overlaps. For many, the news came from a supplier, weeks after the theft.
- **Free and Free Mobile, 2026.** In January 2026, the French data protection authority [fined the two operators 42 million euros](https://www.cnil.fr/en/sanction-free-2026) after an October 2024 attack that reached data on about 24 million subscriber contracts. Besides security failings, the CNIL found that **the emails sent to subscribers lacked required information**, so people could not fully understand the consequences or how to protect themselves.

## How it works, without jargon

In Europe, the GDPR sets two clocks.

```mermaid
flowchart LR
  F[Leak confirmed] --> A[Data protection authority: within 72 hours]
  F --> P[People affected, if the risk is high: without undue delay]
  F --> O[Others: suppliers, customers, insurer, police, bank]
  P --> M[A clear message: what happened, what it means, what to do]
```

1. **The authority** (the CNIL in France, the Garante in Italy, the ICO in the UK) must be told within **72 hours** of becoming aware of the breach, even if you don't know everything yet: you can complete the notification later.
2. **The people affected** must be told **without undue delay** when the risk to them is high, **in plain words**.

A useful message says three things: **what happened**, **what it means for them**, and **what they can do now** (change this password, watch for these fake messages, contact this address). Saying it late, or saying it vaguely, leaves people exposed to the next attack: the phishing that uses the leak.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Clocks**: GDPR art. 33 (authority, 72 h from awareness, phased notification allowed) and art. 34 (people, without undue delay if high risk); NIS2 adds a 24-hour early warning and a 72-hour notification for essential and important entities; contracts often require telling customers within 24 to 72 hours; card data brings the PCI and acquirer process.
- **Evidence**: you can only say what left if you have the logs: database and object-storage access logs, egress volumes, application logs with user IDs, kept long enough (months, not days) and out of the attacker's reach.
- **Data map**: know where personal data lives, including exports, backups, test copies and suppliers; this is what turns "we don't know" into "these 12,000 customers, these fields".
- **Suppliers**: contracts with a notification deadline, a contact that answers at night, and a right to the details you need for your own notification.
- **Playbook**: a decision tree (is it personal data? what risk? who decides?), pre-approved templates in each language, a register of breaches (art. 33(5), even those not notified), and an exercise once a year.
- **Minimisation**: data you never kept doesn't need notifying; purge old customers and old exports.
</details>

## Why it goes wrong

- **Nobody prepared.** The procedure exists somewhere, but nobody knows who decides.
- **Fear of saying it.** Waiting "until we know everything" lets the 72 hours run out.
- **Missing logs.** Without them, you can't say what left, so you can't say who's affected.
- **Lawyer-speak.** Messages written to protect the company rather than to help people.
- **The supplier's silence.** When the leak is at a supplier, you learn late, and the clock is still yours.

## The signs

- No one can answer, today, **"who decides to notify?"**
- No **template** for the authority or the customers.
- Logs kept for **only a few days**.
- Supplier contracts with **no notification deadline**.
- A list of where personal data lives that's **years old**, or doesn't exist.

## What to do

**For you**
1. If you receive a breach notice, **change the password concerned** (and everywhere you reused it).
2. **Expect fake messages** that use the leak: fake refunds, fake "security checks". Go to the official site yourself.
3. If bank details leaked, **watch your statements** and direct debits.

**For your team or company**
1. Decide **now who decides**, who writes and who calls, with a backup for each.
2. Prepare **templates** for the authority and the people affected, in plain words.
3. Put a **notification deadline** in your supplier contracts.

**If you're technical**
1. **Keep the logs** that tell what left, long enough and out of reach.
2. **Know where personal data lives**, including exports and copies.
3. **Keep less**: purge what you no longer need.

## If it already happened

- **Start the clock**: write down when you became aware.
- **Notify the authority** within 72 hours with what you know, then complete it.
- **Tell people** in plain words: what, what it means, what to do.
- **Warn suppliers and partners** concerned, and the police if it's a crime.
- **Record everything** in the breach register, then hold a calm review.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the community store's **Case file 27: the extra page** is inspired by the 2023 file transfer theft and is played entirely on the defence side: **1. The extra page**, where you find what the intruder left and close the door, and **2. The list**, where you list what left and who must be told. The last mission tells the facts, with its sources.

{{< alert "circle-info" >}}
**Takeaway**

- 72 hours to the authority, without delay to people at high risk.
- A good message: what happened, what it means, what to do.
- Write the plan before you need it.
{{< /alert >}}

*Next episode, Friday: the last one. Defend your own house.*

## Sources

- Emsisoft, [Unpacking the MOVEit Breach: Statistics and Analysis](https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/) (updated May 2024)
- CNIL, [Data breach: FREE MOBILE and FREE fined €42 million](https://www.cnil.fr/en/sanction-free-2026) (January 2026)
- Regulation (EU) 2016/679 (GDPR), [articles 33 and 34](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
