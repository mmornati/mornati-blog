---
title: "A Chat Is Not a Text Box: Why I Moved My App from OpenCode to Crush"
categories:
- ai-coding-agents
tags:
- ai
- ai-agents
- opencode
- crush
- agent-harness
- mcp
- benchmark
- performance
- self-hosting
- claude-code
date: '2027-01-25T09:00:00+01:00'
draft: false
slug: a-chat-is-not-a-text-box-opencode-to-crush
translationKey: chat-harness-opencode-crush
cover: cover.jpg
showHero: true
keyfigure: 'Same chat, 890 MB with OpenCode, 146 MB with Crush'
description: "I wanted a chat in ai-running-coach, my running coach app, so I plugged in OpenCode, the coding agent I already used. It worked, and I never asked what it cost to run. Then a home server froze. I measured six agent harnesses with the same model, the same tools and the same files: the one I had picked by habit takes six times the memory of the lightest. What is really behind a chat, the numbers, why I chose Crush, and what I should have asked in September."
summary: "Behind a chat that can read files, call tools and ask for permission, there is a whole agent. I had picked OpenCode because I knew it, and nobody challenged the idea, me included. Six harnesses measured side by side (Crush, Goose, Codex, pi, OpenCode 1.18 and 2), with a fake model then a real one: memory, CPU, time and tokens. With the server that froze, the two-minute first start I found by accident, and the reasons other than RAM for choosing Crush."
projects:
- ai-running-coach
mastodon: |-
  I added a chat to my running coach app by plugging in OpenCode, the coding agent I already used. It worked, so I never measured it. Then a home server froze. Same conversations, same tools: OpenCode peaks at 890 MB, Crush at 146 MB. OpenCode is still a good coding tool. It was the wrong one for a small server, and I should have asked in September.

  #AIAgents #SelfHosting #OpenCode #Benchmark
---

"Add a chat to the app." It sounds like an afternoon of work: a text box, an API key, and the answer appears word by word.

In October I added one to [ai-running-coach](https://github.com/mmornati/ai-running-coach), my open-source running coach ([I presented it here](/ai-running-coach-five-days-later-chat-gear-map-videos/)). To run it, I took a tool I already used for coding and liked: OpenCode. It worked. I moved on.

At the end of December, a small server at home froze. While looking for the reason, I found that I had never asked a very simple question: **what does this chat cost to run?**

This post is about that question: what is behind a chat, six tools measured side by side, why I chose Crush, and what I take from it.

## 1. What is behind the text box

If the chat only has to answer questions, the afternoon is enough. My coach has to do more. When I write "I slept badly, what about today's session?", it reads my plan, asks Garmin for my night, applies the rules of a "morning check" skill, proposes to move the session, and waits for my approval before writing anything.

```mermaid
flowchart LR
    U["Text box"] <--> H["<b>The harness</b><br/>agent loop · skills<br/>permissions · approvals<br/>sessions · streaming · cost"]
    H <--> M["Model provider"]
    H <--> T["MCP tools"]
    H <--> F["Files"]
```

The box in the middle is what people now call a **harness**. It calls the model, runs the tools the model asks for, sends the results back, and starts again until there is an answer. Around that loop it has to:

- find the right **skills** and load them at the right time;
- start the **MCP servers** and keep them alive;
- **stop** before a dangerous action and wait for a human;
- keep the **conversation**, and shorten it when it gets too long;
- **stream** the answer, count the **cost**, and survive a provider that times out;
- talk to **several providers**, because I want to be able to change models.

None of this is visible in the interface. It is most of the work.

## 2. Why OpenCode

I didn't want to write that part. I already had a tool that did all of it: [OpenCode](https://opencode.ai). I used it for coding, it talks to almost any provider, and it has a [server mode with an HTTP API](https://opencode.ai/docs/server/). My project already had its agents and skills in the right format. A thin adapter in between, and the chat was there.

I went back to read the plan I wrote with Claude at the end of September. OpenCode is the recommended option. There is even a list called "to verify": the exact API, the skills, the sub-agents, the token counts, the cost of a conversation.

**Memory is not on the list.** Neither is CPU. Claude didn't bring it up, and I didn't ask.

## 3. The evening the server froze

On December 29, I was working on the chat with Claude Code, testing new models on the small home server that runs it. In my observability tool, the memory of the chat container looked like this:

| Time | Memory of the chat container |
| --- | ---: |
| Before | 30 MB |
| 21:57 | 2.1 GB |
| A little later | 5.2 GB |
| 22:01 | 5.8 GB |

Then the machine stopped answering.

Let me be precise, because "OpenCode ate 6 GB" would be a nice headline and it would be false. **The direct cause was our test script**: it started OpenCode servers and left them open, one after the other, in a container with no memory limit. That is a bug in the test and a mistake in my configuration.

But a pile of forgotten servers is only a problem if each one is heavy. So I looked at a single one. After one real chat turn, the container held **1,025 MB**. For one user, with one conversation, asking about one run.

It isn't only me. OpenCode's repository has a ticket called ["eating 70gb of memory?"](https://github.com/anomalyco/opencode/issues/5363), now closed, where another user reports 5 GB in a Docker container. That one is about long coding sessions on a developer's machine, which is not my case. It still told me the question was worth asking.

## 4. Build or choose?

The tempting answer in 2026 is "I'll have my own loop written". A basic loop is about a hundred lines, and Claude writes it in minutes.

Then come skills, MCP, approvals, sessions, context compaction, retries, and each provider's differences. Then the maintenance, every time one of them changes. My September plan had already rejected that option with two words, "high maintenance", and on this point it was right. I would be rebuilding, less well, something several teams work on full time.

So I looked for a lighter harness that can be driven from another program:

| Tool | Written in | How an app drives it |
| --- | --- | --- |
| [Crush](https://github.com/charmbracelet/crush) | Go | HTTP server and events (experimental) |
| [Goose](https://github.com/aaif-goose/goose) | Rust | ACP, over standard input and output |
| [Codex](https://github.com/openai/codex) | Rust | `app-server`, over standard input and output |
| pi | TypeScript | RPC, over standard input and output |
| OpenCode 2 | TypeScript | HTTP server and events |
| OpenCode 1.18, the version I used | TypeScript | HTTP server and events |

## 5. The measurements

I ran each tool in a disposable Linux container on my Mac (M4), limited to 2 CPUs and 3 GB. Memory is the whole process tree, MCP server included, sampled ten times per second.

### Same load, fake model

A real model never answers the same way twice, which is annoying when you compare tools. So the first series uses a **fake model** that always asks for the same work: 3 conversations of 3 messages, 20 file reads per message, 40 fake MCP tools declared, no network. Three runs per tool.

![Peak memory of six agent harnesses under the same load: Crush 146 MB, Goose 208, Codex 210, pi 245, OpenCode 2 639, OpenCode 1.18 891](/images/chat-harness-opencode-crush/peak-en.png)

| Tool | At start (MB) | **Peak (MB)** | 10 s after the end (MB) | CPU time |
| --- | ---: | ---: | ---: | ---: |
| **Crush 1.2.1** | 62-63 | **137-146** | 136-142 | 3.4-3.7 s |
| Goose 1.64.0 | 38 | 196-208 | 196-208 | 30-33 s |
| Codex 0.180.0 | 77-78 | 206-210 | 194-198 | 3.2-4.4 s |
| pi 1.12.0 | 95 | 234-245 | 124-128 | 3.5-4.0 s |
| OpenCode 2.7.0 | 138 | 600-639 | 375-422 | 10.7-11.3 s |
| OpenCode 1.18.35 | 318-320 | **881-891** | 699-798 | 33-36 s |

OpenCode 1.18 takes **six times** the memory of Crush and about ten times the CPU. Before anyone says a word, it already uses twice what Crush needs at its peak.

I had run a similar comparison on the home server itself, an Intel N100: 830 to 838 MB for OpenCode, 148 to 151 MB for Crush. Different processor, same result.

### Real model, small job

A fake model proves nothing about the answers. So I ran a second series with a real one, Claude Haiku 5.5, on a small made-up project: read the plan and write down Thursday's session, do the morning check (one skill, one MCP tool), then write a summary. Three runs per tool. **Every run ended with the right verdict.**

| Tool | Peak (MB) | Time for the 3 messages | Input tokens |
| --- | ---: | ---: | ---: |
| **Crush** | **101-104** | **7.4-8.5 s** | 89,000 |
| pi | 130-131 | 9.4-9.9 s | **39,000** |
| Goose | 223-224 | 8.7-9.8 s | 66,000 |
| OpenCode 2 | 326-332 | 9.5-11.2 s | 93,000 |
| OpenCode 1.18 | 590-594 | 10.5-11.4 s | 109,000-121,000 |

Codex is missing here because it uses another API that my test relay didn't offer. The OpenCode 1.18 row is the tool in its normal state, after its first start. That detail matters, as you will see.

### The two-minute message

In my first attempt with the real model, OpenCode 1.18 seemed stuck. One message took **125 seconds**, three times out of three. The process was using a full core, had stopped answering HTTP requests, and climbed to between 1.1 and 1.6 GB.

I suspected my fake MCP server, then the skill. It was neither. On its first start with an empty configuration folder, OpenCode 1.18 installs npm packages in the background, **inside the server process**. My first series had no network, so it had never happened there. On the second start, everything is normal again.

It happens once per new folder. But in a container, a folder that isn't in a volume is new every time the container is recreated. I haven't shown that this hit my own installation. It is worth checking on yours.

### What these numbers don't say

- **The loads are close, not identical.** Goose and Codex read files through the shell and shorten long outputs, so they carried less text. Goose also made 30 reads per message instead of 20, because of the way my fake model counts, which weighs on its CPU time.
- **Goose starts one MCP server per conversation** and keeps it. After ten conversations it reached 402 MB, against 149 for Crush. There is [an open ticket](https://github.com/aaif-goose/goose/issues/14593) about it.
- **OpenCode 2 is clearly lighter than 1.18.** If you use OpenCode, that is one more reason to look at the new version. My adapter was written for the old API.
- **Others find different values.** [A benchmark by the author of jcode](https://botmonster.com/coding/jcode-ram-usage-coding-agent-benchmark/), a competing tool, gives 372 MB for one OpenCode session and 3.2 GB for ten, against 140 and 335 MB for Codex. The absolute numbers depend on the method. Codex and pi come out lighter than OpenCode there too. I found no public figure for Crush.

## 6. Why Crush, and not only for its memory

Look at the table again: Crush is first, but Goose, Codex and pi would all have solved my problem. **Memory rules out OpenCode 1.18. It is not enough to choose Crush.**

What decided it:

- **It is driven over HTTP, with events**, like OpenCode. My adapter kept the same shape.
- **One MCP server per project**, shared by all conversations.
- **I can put my own rules in front of every tool call.** Crush runs a hook before each one. Mine asks the chat's policy, then the athlete if needed, and blocks the call if anything breaks.
- **The quality is comparable.** On my set of 16 checks with DeepSeek v4.1 Flash, Crush passed 15 and OpenCode 14. Through the complete chat, with all its rules, Crush passed 13, and most of the failures I looked at came from the test itself. I wouldn't call a winner.

And what it costs:

- **Without that hook, it is not safe for this use.** In the mode an app needs, where nobody sits in front of a terminal, Crush read a `.env` file without asking. With the hook, the 11 forbidden actions I tried were all blocked.
- **The hook had a hole too.** Crush is written in Go, which ignores upper and lower case in JSON keys. A call containing both `command` and `COMMAND` could show one command to my policy and run the other. We reproduced it, then fixed it: any ambiguous call is now refused.
- **Its server mode is still marked experimental.** I pin the version.
- **No custom sub-agents.** The coach reads the specialist's sheet and plays the role itself.
- **The licence is FSL-1.1-MIT**: the source is available, and each version becomes MIT after two years. It is not open source in the strict sense.
- **pi sends less than half the tokens.** If your bill matters more than your RAM, look at pi first. I haven't tested its security or its quality, so I can't recommend it, but it is a serious candidate.

## 7. What changed in ai-running-coach

- **Crush is a backend of the chat**, one line in the configuration, next to OpenCode and Claude. Going back is the same line.
- **One Docker image per backend.** The first image carried everything. Now you take the Crush one or the OpenCode one, and nothing else comes with it.
- **The container has a memory limit**, with no swap. There was none. If something goes wrong again, the chat stops and the server stays up. The default is 2 GB because OpenCode needs room; **512 MB is enough for Crush** with one athlete.
- **OpenCode stops after 10 minutes of silence** and comes back with the next message, in the same conversation. The container goes from 1,025 MB to 240. It helps between two chats, not during one.

With Crush, the whole container (the chat service, the harness and the real Garmin server) measured 248 MB: the same chat, with a quarter of the memory.

If you have a big server, you may not care, and you would be right. On a small box that shares its memory with everything else in the house, 750 MB is several other services.

## 8. What I take from it

**OpenCode is not a bad tool.** On my laptop, with one session open in front of me, I never noticed its weight. It was made for that. I took it out of its place, put it behind a web page on a small server, and was surprised that it behaved like a desktop tool.

The mistake was mine, and it is a very ordinary one. I had an idea: "I know OpenCode, it has an API, let's use it." It was simple, it was reasonable, and **nobody challenged it**. It went into a plan, the plan into code, and the code to production.

AI makes this easier, not harder. Before, two weeks of integration left time for someone to ask "by the way, how much does it take?". Now the idea works the same day, and something that works is hard to question. Claude built what I asked for, and built it well. It listed what could stop the integration from working. It didn't tell me that the choice itself deserved a measurement, and I should have been the one to say it.

The good news is that the same AI makes measuring almost free. A fake model, six tools, disposable containers: I would never have spent a week on that for a side project. With Claude Code it took a few hours, and I could have done it in September.

So I now add one line to every plan, before the first line of code: **what does it cost to run, and what did we compare it with?** If the answer is "nothing, but I know this tool well", the idea isn't wrong. It just isn't validated yet.

## How this was made

The incident, the comparison and the new backend come from my working sessions with Claude Code at the end of December. The benchmark was written and run with it on December 30, with the versions shown in the tables. The numbers here are the ones the scripts recorded, including the ones that don't suit me. I gave the idea and the conclusions, Claude wrote a first draft in three languages, and I reviewed it.

## Sources

- ai-running-coach: [repository](https://github.com/mmornati/ai-running-coach), [chat documentation](https://mmornati.github.io/ai-running-coach/dashboard/chat/) (in French)
- [Crush](https://github.com/charmbracelet/crush) and its [server mode](https://crush.charm.land/server)
- [OpenCode server](https://opencode.ai/docs/server/) and [SDK](https://opencode.ai/docs/sdk/)
- OpenCode, [ticket 5363](https://github.com/anomalyco/opencode/issues/5363) on memory
- Goose, [ticket 14593](https://github.com/aaif-goose/goose/issues/14593) on MCP servers per conversation
- [jcode's memory benchmark](https://botmonster.com/coding/jcode-ram-usage-coding-agent-benchmark/) (August 2026)
