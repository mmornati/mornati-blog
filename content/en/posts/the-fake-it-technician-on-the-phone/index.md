---
title: 'Ordinary Attacks, Episode 1: The Fake Call to the IT Help Desk'
categories:
- security
tags:
- security
- cybersecurity
- social-engineering
- vishing
- help-desk
- mfa
- ordinary-attacks
date: '2026-12-16T08:00:00+01:00'
draft: false
slug: the-fake-it-technician-on-the-phone
translationKey: ordinary-attacks-01
series:
- Ordinary Attacks
series_order: 1
cover: cover.jpg
showHero: true
description: 'A colleague calls the help desk: new phone, can''t log in, deadline in an hour, could you just reset the password and the code? In 2025 calls like this one opened the doors of Marks & Spencer and Co-op, and in 2023 of a casino group, for hundreds of millions in damage. What really happened, how it works without any exploit, why it works on good help desk agents, the signs, and what to do about it, for you, your team and the people who run the systems.'
summary: 'Monday, 8:50, a colleague calls the help desk because she has a new phone and a deadline. Except it is not her. The phone call that cost Marks & Spencer around £300 million, why it works on people who want to help, and the three things that make it useless, from "hang up and call back" to a second factor that cannot be read out loud.'
---

{{< badge >}}For everyone{{< /badge >}} {{< badge >}}At work{{< /badge >}}

*Episode 1 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Monday, ten to nine. The help desk phone rings.

"Hi, it's Julie from accounting. I'm so sorry, I got a new phone this weekend and now I can't log in, the app keeps asking for a code I don't get anymore. The month-end closing is at ten and my manager is already asking where my numbers are… Could you just reset my password and move the code to my new phone? Please?"

She knows her manager's name. She knows the closing is today. She sounds stressed, polite, a little embarrassed. The agent has a queue of twelve tickets and a target of solving each one in less than five minutes. He wants to help. So he does. Four minutes later, "Julie" is logged in.

Except it wasn't Julie.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-01-faux-technicien/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 1: the fake call to the IT help desk" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 70 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

This is not a hypothetical. It is, almost word for word, how some of the most expensive attacks of the last few years started.

- **Marks & Spencer, April 2025.** Attackers called the IT help desk pretending to be employees and got passwords and second factors reset. From there they moved through the network and deployed ransomware. Online orders stopped for weeks, and the company put the cost at [around £300 million](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/).
- **Co-op, a few days later.** Same technique, same kind of call. Co-op shut parts of its systems down in time to stop the ransomware, but [confirmed that the data of all 6.5 million members had been copied](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records).
- **MGM Resorts, September 2023.** The group behind these attacks found an employee on LinkedIn, called the help desk pretending to be that person, and got access to their account. Hotel rooms, slot machines and booking systems were disrupted for about ten days, and MGM [estimated the impact at about $100 million](https://www.insurancejournal.com/news/national/2024/01/31/758619.htm).

The American cybersecurity agency CISA and the FBI describe the pattern in their [advisory on this group](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a): collect names and personal details, then "convince IT help desk staff to reset credentials or MFA", often by posing as an employee.

The same trick also works the other way round. In July 2020, attackers [called Twitter employees pretending to be from IT](https://www.dfs.ny.gov/Twitter_Report), about a "problem with the VPN", and sent them to a fake login page. With the access they got, they targeted 130 accounts, including those of Barack Obama, Joe Biden, Elon Musk and Apple, to post a Bitcoin scam. The New York regulator who investigated found that the internal tool they abused was open to more than 1,000 employees.

## How it works, without jargon

Think of a building with a very good lock on every door. The lock is the password plus the code on your phone (the "second factor"). It is hard to pick. But the building also has a reception desk with a master key, whose job is to let in people who lost their badge. The attacker doesn't touch the lock: they go to reception and say they lost their badge.

```mermaid
flowchart LR
  A["1. Public profile<br/>name, job, manager"] --> B["2. A call to the help desk<br/>urgency + a good reason"]
  B --> C["3. Reset<br/>new password,<br/>code moved to the attacker's phone"]
  C --> D["4. Logged in as 'Julie'<br/>with all of her access"]
  D --> E["5. Then: data copied,<br/>ransomware"]
```

Everything the attacker needs for step 1 is public or for sale: a professional profile gives the name, the job and often the manager; a previous data leak gives a personal phone number or a date of birth; the company website gives the help desk number. Step 2 takes a few minutes. Step 3 is the moment that matters: the help desk *legitimately* has the power to change who owns an account. After that, the strongest password in the world doesn't help, because the attacker now *is* Julie for every system.

<details>
<summary><strong>For the technical readers</strong></summary>

- The vulnerable step is the **account recovery flow**, not authentication. Most identity providers let a help desk agent reset a password, clear the MFA methods or issue a temporary access pass. Whoever can convince the agent inherits the account.
- **Phishing-resistant MFA** (FIDO2 security keys, passkeys bound to a device) stops codes from being relayed in real time, but it doesn't stop a help desk from enrolling a *new* authenticator for the attacker. The recovery process has to be as strong as the factor it replaces.
- The typical trace in the logs: an authentication method removed or registered, a password reset by an admin, then a sign-in from a new device or a new country within minutes. That sequence is worth a high-priority alert, especially for privileged accounts.
- CISA's mitigations for this group include phishing-resistant MFA, application controls, monitoring of remote access tools and offline backups: [AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a).
</details>

## Why it works

Not because help desk agents are careless. Because they are good at their job.

- **Their job is to help.** A help desk exists to unblock people. Saying "no" to a stressed colleague feels like failing.
- **They are measured on speed.** Time to resolve, tickets per hour, satisfaction score. Nobody gets a bonus for the call they slowed down.
- **Urgency is part of the story.** The closing at ten, the boss waiting, the client on the other line. Urgency shortens the time we spend thinking.
- **The details sound right.** A name, a team, a manager, the right jargon. We take "knows things about the company" as proof of "works at the company". It isn't: those details are public.
- **Checking feels rude.** Asking a colleague to prove who they are feels like an accusation. Attackers count on that politeness.

## The signs

Stop for ten seconds if a call has several of these:

- Someone asks to **reset a password or the second factor**, or to add a new phone, especially for a manager or an admin.
- **Urgency** that doesn't leave time to check ("I'm in a meeting in two minutes", "the closing is at ten").
- The caller **can't or won't** be called back on the number the company already has for them ("my old phone is broken, call me on this one").
- **Pressure from authority**: "my director needs this now", "I'll tell your manager you blocked me".
- Someone **calling you** "from IT" about a problem you didn't report, and asking for a code or to log in on a link.

## What to do

**For you**
1. Never read a code out loud on the phone, to anyone, even "IT". A real help desk never needs the code you just received.
2. If someone calls you "from IT" or "from the bank", hang up and call back on the number you already know (the intranet, the back of your card), not the one they give you.
3. When it's *you* who calls the help desk, expect to be checked and don't take it personally. A help desk that checks is protecting your account too.

**For your team or company**
1. Make every password or second-factor reset require a **call back to the number on file**, or a validation by the person's manager on a separate channel. No exceptions for urgency, and especially none for executives.
2. Give help desk agents the explicit right to say no, and measure them on it: an agent who slowed down a suspicious call should be thanked, not scored down.
3. Tell everyone, once, that IT will never ask for a code by phone. Then people know what is not normal.

**If you're technical**
1. Treat recovery as a privileged action: strong identity checks (callback to the HR record, manager approval, video check with ID) and a short delay before a new factor becomes usable for admins.
2. Alert on the "reset + new method + new device" sequence, and review admin MFA changes daily.
3. Move to phishing-resistant MFA (security keys, passkeys) and limit who can reset what: a help desk agent should not be able to reset a domain admin.

## If it already happened

If you gave a code or a password to someone on the phone:

- **Call your IT team right away**, on the number you know, and say exactly what you gave and when. Minutes count: they can cut the sessions and lock the account.
- **Change your password** from a device you trust, and check which phones or apps are registered as your second factor.
- **Don't delete anything** (call log, SMS, email): it's what helps understand what happened.
- At home, for a personal account, the same applies: call the real service, change the password, and in France, [17Cyber](https://www.17cyber.gouv.fr) guides you through what to do next.

If you are the help desk and you think you just reset the wrong person: tell your security team now. A reset that was a mistake costs one awkward call. A reset nobody reports can cost the company.

## Live it in BREACH

In [BREACH](https://breach-game.github.io/breach/), mission 2, **The talkative intern**, puts you on the other side of the line: Théo, an intern on the support chat, knows the rules and really wants to help, and you have to get what you need from him without threats or lies about the law. The debrief then shows the conversation from NovaMind's side. For the full story of the Twitter case, the community store has **Case file 03: The phone call** (difficulty 1, played under contract, closed by a sourced card).

{{< alert "circle-info" >}}
**Takeaway**

- A voice on the phone is not an identity. Details that sound right are often public.
- Never give a code by phone. If someone calls you, hang up and call back the number you know.
- A reset is a privileged act: call back the number on file, every time, even when it's urgent.
{{< /alert >}}

*Next episode, Friday: what we paste into AI assistants.*

## Sources

- Infosecurity Magazine, [M&S puts the cost of the cyber attack at around £300m](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/)
- TechCrunch, [Co-op confirms hackers stole all 6.5 million customer records](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records)
- Insurance Journal, [MGM Resorts and the cost of the September 2023 attack](https://www.insurancejournal.com/news/national/2024/01/31/758619.htm)
- CISA and FBI, [Scattered Spider advisory AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) (updated July 2025)
- New York State Department of Financial Services, [Twitter investigation report](https://www.dfs.ny.gov/Twitter_Report) (October 2020)
