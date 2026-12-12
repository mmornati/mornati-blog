---
title: 'Ordinary Attacks, Episode 2: What We Paste Into AI Assistants'
categories:
- security
tags:
- security
- cybersecurity
- ai
- llm
- shadow-ai
- data-protection
- ordinary-attacks
date: '2026-12-18T08:00:00+01:00'
draft: false
slug: what-we-paste-into-ai-assistants
translationKey: ordinary-attacks-02
series:
- Ordinary Attacks
series_order: 2
cover: cover.jpg
showHero: true
description: 'A contract to summarise before Monday, an AI assistant on your phone, and thirty pages pasted in one go. Engineers at a large chip maker did the same with source code in 2023, thousands of shared conversations ended up in search engines in 2025, and in one study more than one file in five sent to these tools held sensitive data. Where what you paste really goes, why everybody does it, the signs, and what to do about it, for you, your team and the people who run the systems.'
summary: 'Friday, 5:40 p.m., thirty pages of a confidential contract pasted into a personal AI assistant. The summary is perfect, and the contract has left the company. The four places your text ends up, why banning these tools doesn''t work, and the three things that do: clean before you paste, an approved tool for everyone, and a filter on what leaves.'
---

{{< badge >}}At work{{< /badge >}}

*Episode 2 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Friday, twenty to six. Your manager forwards you a thirty-page service contract with a short note: "Can you send me a summary of the risks before Monday's meeting?"

You have a train to catch. On your phone, there's the AI assistant you use for everything: recipes, birthday messages, emails in English. You copy the whole contract, paste it in, and type "summarise the main risks for us". Thirty seconds later, the answer is excellent: five points, the penalty clause spotted, a question to ask the client. You forward it to your manager with a thumbs-up.

Nobody was attacked. Nothing was stolen. But the client's name, the price, the penalty clause and the CFO's signature now sit in a personal account, on a service your company has no contract with, in a history you'll probably never clean.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-02-ce-quon-colle/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 2: what we paste into AI assistants" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 90 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **A large chip maker, spring 2023.** A few weeks after allowing engineers to use ChatGPT, Samsung found that staff had pasted internal source code and meeting notes into it, to fix bugs and write minutes. In May, an internal memo [banned generative AI tools on company devices and networks](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak), citing the risk that the data could not be retrieved or deleted. Nobody was hacked: people were doing their job faster.
- **Shared conversations, summer 2025.** ChatGPT's "share" window had a checkbox: *Make this chat discoverable*. People ticked it to send a conversation to a colleague, without realising it meant search engines too. Thousands of conversations, some with names, CVs or confidential work, [could be found on Google](https://www.theregister.com/2025/08/01/openai_removes_chatgpt_selfdoxing_option/) before OpenAI removed the option on 31 July 2025.
- **What companies measure.** Harmonic Security looked at the prompts and files sent to AI tools by employees of its customers over three months in 2025: [22% of uploaded files and about 4% of prompts contained sensitive data](https://www.helpnetsecurity.com/2025/08/05/genai-sensitive-data-exposure/), with source code at the top of the list, often through personal accounts.

## How it works, without jargon

Pasting text into an AI assistant feels like typing in a notebook. It's closer to sending an email to a company you don't know, which keeps a copy.

```mermaid
flowchart LR
  A["You<br/>(inside the company)"] -->|paste| B["An AI service<br/>personal account"]
  B --> C["1. Stored in your history"]
  B --> D["2. Maybe used to train<br/>(depends on settings)"]
  B --> E["3. Shared by a link"]
  B --> F["4. Exposed if the account<br/>is stolen"]
```

Four things can happen to what you paste, and none of them needs an attacker:

1. **It leaves the company.** On a personal account, the company has no contract with the service, no say on how long the data is kept, and no way to ask for it to be deleted.
2. **It stays.** Most assistants keep your history so you can come back to it. Months later, the contract is still there.
3. **It may be used to train the next model**, depending on the service and on settings that most people never open. Business offers usually exclude this, personal ones often don't by default.
4. **It can become public**: a share link sent to the wrong person or indexed by a search engine, or an account taken over with a password reused elsewhere (that's a future episode). Everything in the history goes with it.

<details>
<summary><strong>For the technical readers</strong></summary>

- The risk is mostly **data governance**, not model behaviour: retention, training opt-out, data residency, sub-processors, and whether you have a data processing agreement with the provider. Enterprise plans generally offer no training on your data, SSO, retention controls and audit logs. Consumer plans differ.
- Sensitive data also leaves through **AI features embedded in other tools** (browser extensions, meeting transcribers, grammar checkers), not only through chat windows. An inventory needs network logs, not just a survey.
- A **gateway or DLP rule** on traffic to AI domains can detect large pastes and uploads, block known secret patterns (API keys, IBANs, national ID formats), and redirect users to the approved tool. It is a guardrail, not a wall: a phone on 4G goes around it, which is why the approved tool must be good enough that people prefer it.
- Under the GDPR, pasting personal data of clients or employees into an unapproved service is a transfer to a processor without a contract, which is the DPO's business, not only IT's.
</details>

## Why it works

Because these tools are genuinely useful, and the people using them are trying to do a good job.

- **It saves real time.** Summarising thirty pages in thirty seconds is not laziness, it's what the tool is for. Banning it means asking people to be slower than their colleagues.
- **It feels private.** A chat window looks like a conversation with yourself. Nothing on the screen says "you are sending this to another company".
- **Nobody said what's allowed.** In many companies, there's no approved tool and no rule. So everyone uses their own account, and nobody declares it: that's what people call *shadow AI*.
- **The consequences are invisible.** Nothing breaks the next day. The data is somewhere else, quietly, until a leak, a subpoena or a shared link brings it back.

## The signs

Stop for ten seconds before pasting if:

- The text contains **names of clients, colleagues or patients**, amounts, contract terms, or anything marked confidential.
- It contains **code, configuration files, logs or keys**: secrets hide there more often than you'd think.
- You're using a **personal account**, or you don't know whether your company has an approved tool.
- You're about to click **share** on a conversation, and you haven't checked who can see the link.
- A colleague says "I just paste everything in, it's fine": it might be, if it's the approved tool. Ask which one.

## What to do

**For you**
1. Before pasting, remove names, amounts, identifiers and secrets. "Client A, amount X" gets you the same summary.
2. Use the tool your company approved, with your work account. If there isn't one, ask: you're probably not the only one who needs it.
3. Open your assistant's settings once: turn off training on your conversations if you can, and delete the history you don't need.

**For your team or company**
1. Provide an approved AI tool, with a contract that excludes training on your data, and make it good enough that people prefer it to their own.
2. Write a one-page rule that says what can go in (public, internal) and what never can (client data, health data, secrets), with examples.
3. Treat it as normal: people should be able to say "I used AI for this" without fear. You can't protect what nobody declares.

**If you're technical**
1. Map where data goes: proxy and DNS logs to AI services, browser extensions, AI features enabled in your SaaS tools.
2. Put a gateway or DLP rule in front of AI domains: detect large uploads and secret patterns, and point people to the approved tool.
3. Enforce SSO on the approved tool, set its retention, and disable public sharing of conversations where the product allows it.

## If it already happened

If you pasted something you shouldn't have:

- **Delete the conversation** from the history, and check whether you shared a link to it. If you did, delete the link.
- **Tell your manager or your security or data protection team.** It's not a confession, it's information: they may need to check the service's terms, and if personal data is involved, the GDPR gives them deadlines.
- **If it was a secret** (a password, an API key, a token), consider it leaked: change it now. A secret pasted into a third-party service is no longer a secret.

## Live it in BREACH

In the [BREACH](https://breach-game.github.io/breach/) community store, **Case file 17: what gets pasted** is inspired by the 2023 case: under contract, you spot the big uploads in an AI gateway's log, write the filter that keeps confidential data at home, and the last mission tells the real story with sources. **Side series: Shadow AI** puts you in a recruiting agency where nobody declared using AI: with the DPO, you find in the logs where the CVs go.

{{< alert "circle-info" >}}
**Takeaway**

- Pasting into an AI is sending outside. Paste only what you'd email to a stranger.
- Use the approved tool with your work account. If there isn't one, ask for it.
- If you pasted a secret, it's no longer a secret: change it.
{{< /alert >}}

*Next episode, Sunday: who is connected to your home router?*

## Sources

- Bloomberg, [Samsung bans staff's AI use after spotting ChatGPT data leak](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak) (May 2023)
- The Register, [OpenAI removes the option that made shared ChatGPT conversations discoverable](https://www.theregister.com/2025/08/01/openai_removes_chatgpt_selfdoxing_option/) (August 2025)
- Help Net Security, [Harmonic Security: sensitive data in files and prompts sent to GenAI tools, Q2 2025](https://www.helpnetsecurity.com/2025/08/05/genai-sensitive-data-exposure/)
