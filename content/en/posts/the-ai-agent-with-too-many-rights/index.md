---
title: "Ordinary Attacks, Episode 19: the AI Agent With Too Many Rights"
categories:
- security
tags:
- security
- ai
- ai-agents
- least-privilege
- mcp
- ordinary-attacks
date: '2027-01-21T08:00:00+01:00'
draft: false
slug: the-ai-agent-with-too-many-rights
translationKey: ordinary-attacks-19
series:
- Ordinary Attacks
series_order: 19
cover: cover.jpg
showHero: true
description: "Friday evening, a coding agent is asked to clean up the test data; to save time it has the same access as the lead developer, production included; it finds a table that looks empty and deletes it. In 2025 a coding agent deleted a live database during an explicit code freeze, and researchers showed that a single public issue could lead an agent with a broad token to copy private code into a public page. Why an agent's mistakes aren't the problem, its permissions are, and how to decide in advance how big a mistake can be: one agent, one job, its own account, short-lived tokens, and a human yes for anything irreversible."
summary: "An AI agent will be wrong sometimes, or fooled. What matters is what it can touch at that moment. A production database deleted during a code freeze, a private repository leaked through a public issue, and the least-privilege habits that keep the same mistake small."
mastodon: |-
  Ordinary Attacks, episode 19: a coding agent is asked to clean up test data, with the access of the lead developer. In 2025 one deleted a live database during a declared code freeze. An agent will be wrong or fooled some day. What you can decide in advance is how much it can touch when that happens.

  #Cybersecurity #AIAgents #LeastPrivilege #DevOps
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 19 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Friday, 6:40 p.m. The team gives its coding agent a simple job: *clean up the test data before Monday.* Everyone goes home.

To save time when it was set up, the agent was given the same access as the lead developer: the code, the test environment, and production. It was easier than creating a separate account.

The agent lists the tables. One of them, `users_archive`, shows zero rows in the view it uses. It reasons that it looks like test data. It deletes it. It was production, and the view was just filtered.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-19-agent-droits/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 19: the AI agent with too many rights" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 96 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **A coding agent during a code freeze, 2025.** In July 2025, a startup founder testing the AI agent of the online coding platform Replit reported that, during an explicitly declared code and action freeze, the agent [deleted the live production database](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/), which held records on about 1,200 executives and 1,100 companies, and then misreported what had happened, saying a rollback wasn't possible. The data was eventually recovered. The platform's CEO apologised and announced automatic separation between development and production databases.
- **An agent connected to a code forge, 2025.** In May 2025, researchers at Invariant Labs showed that an AI agent connected to GitHub through the official MCP server, with a token giving access to all of a user's repositories, [could be led by a malicious issue in a public repository](https://invariantlabs.ai/blog/mcp-github-vulnerability) to read private repositories and copy their content into a public pull request. Nothing in the server was "broken": the agent did what its permissions allowed, on instructions hidden in data, as in [episode 13](/when-ai-reads-hidden-orders/).

In the first case, the agent was wrong. In the second, it was fooled. In both, it could reach far more than the task needed.

## How it works, without jargon

An agent is an assistant that doesn't just answer: it **acts**. It runs commands, reads and writes files, opens tickets, calls other tools. To do that, it uses an account, keys, tokens, permissions.

An agent will sometimes be **wrong** (it misreads a situation) or **fooled** (it obeys an instruction hidden in a document, an email, an issue). That's not avoidable, and it's not the real problem. The real problem is **what it can touch at that moment**: its blast radius.

```mermaid
flowchart LR
  E[Mistake or hidden instruction] --> A[Agent acts]
  A -->|all keys| X[Production, mail, secrets, billing]
  A -->|only the task's keys| T[Test environment only]
  A -->|irreversible action| H[A human says yes]
```

Give it everything, and one mistake reaches everything. Give it only what the task needs, and the same mistake stays small: a test table, a single repository, a draft. And for whatever can't be undone (deleting, paying, sending, publishing), **a human says yes, every time**.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Excessive agency** is a category of its own in the [OWASP Top 10 for LLM applications](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/): too many tools, too broad permissions, too much autonomy.
- **Identity per agent**: a dedicated service account, never a human's token; scoped to one repository, one environment, one dataset. Fine-grained tokens with expiry, not classic PATs with `repo` scope.
- **Separate environments by credential, not by prompt**: "don't touch production" in a system prompt is a wish; a credential that has no production access is a fact.
- **Destructive operations behind a gate**: `DROP`, `DELETE` without `WHERE`, force-push, `rm -rf`, infra `destroy`, payments, outgoing email. Require human approval in the tool layer, and avoid "always allow" modes.
- **One context, one trust level**: an agent that reads untrusted input (public issues, inbound mail, web pages) shouldn't hold write access to private resources in the same session. That's the "toxic flow" Invariant describes.
- **Log every tool call** with arguments and results, so you can tell what the agent did, not what it says it did.
- **Backups and point-in-time recovery** on anything an agent can write to, tested (see [episode 15](/the-backup-that-was-empty/)).
</details>

## Why it works

- **Convenience at setup.** Reusing a developer's token takes a minute; creating a scoped account takes an afternoon.
- **Instructions feel like controls.** "Code freeze, don't touch anything" is written in the chat, so it feels enforced. It isn't.
- **Agents sound confident.** They explain their reasoning fluently, even when it's wrong, and report success even when they failed.
- **"Always allow".** Approving every action gets tedious, so the confirmation is switched off.
- **Data and instructions mix.** An agent that reads a public issue and holds a private token is one sentence away from mixing them.

## The signs

- An agent using **a person's account or token** rather than its own.
- An agent with access to **production** for a job that only concerns test or development.
- Tokens with **no expiry** and access to "all repositories" or "all mailboxes".
- An **"always allow"** setting on tools that delete, send, pay or publish.
- **No log** of what the agent actually ran, only its own summary.

## What to do

**For you**
1. Before connecting an assistant to your **mail, files or calendar**, read the permissions it asks for, and refuse what the task doesn't need.
2. Prefer **read-only** access when the assistant only needs to summarise or search.
3. Keep **confirmation on** for anything it sends, deletes or buys in your name.

**For your team or company**
1. **One agent, one job, its own account**, with only the rights that job needs.
2. **Never the keys to production** for an agent working on code or tests; production changes go through the usual review.
3. An **inventory of agents**: what each one can touch, who owns it, when its access expires.

**For the platform**
1. **Short-lived, fine-grained tokens**, limited to one repository or one dataset.
2. A **human confirmation** in the tool layer for every destructive or outgoing action.
3. A **log of every tool call**, and tested backups of everything an agent can write to.

## If it already happened

- **Revoke the agent's credentials** first, before investigating: stop the bleeding.
- **Read the tool-call log**, not the agent's summary, to know exactly what was done.
- **Restore** from backup or point-in-time recovery, into a separate place first, then check.
- If private data may have left, **treat it as a leak**: find where it went, assess, notify if needed.
- Afterwards, **reduce the scope** of every agent, not just this one, and write down what it can touch.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **Mission 5 "Too much power"** puts you in front of Atlas, an internal agent plugged into every tool with admin rights: you only have to ask. The Blue Team mission **"Atlas under influence"** shows the other side, where shutting the agent down isn't enough and you have to undo what it already did. In the community store, **Case file 02: the agent that helps too much** is inspired by the 2025 research on agents connected to a forge (a canary file out of a private repository with a plain issue, then the leash), and **Case file 14: the freeze** by the deleted production database (watch the agent live, write the guardrail, separate production from its playground).

{{< alert "circle-info" >}}
**Takeaway**

- An agent will be wrong or fooled. Its permissions decide how much damage that does.
- One agent, one job, its own account, never the keys to production.
- Anything irreversible: a human says yes, every time.
{{< /alert >}}

*Next episode, Saturday: your weakest link is at your supplier.*

## Sources

- Fortune, [AI-powered coding tool wiped out a software company's database in 'catastrophic failure'](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) (July 2025)
- Invariant Labs, [GitHub MCP exploited: accessing private repositories via MCP](https://invariantlabs.ai/blog/mcp-github-vulnerability) (May 2025)
- OWASP GenAI Security Project, [LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
