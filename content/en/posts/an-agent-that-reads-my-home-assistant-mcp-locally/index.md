---
title: "An agent that reads my Home Assistant: what MCP gave this week's posts, and where it stops"
categories:
- smart-home
- ai-coding-agents
tags:
- home-assistant
- mcp
- leanproxy
- claude-code
- self-hosting
- privacy
- ai
- prompt
date: '2026-12-14T07:00:00.000000+00:00'
draft: false
slug: an-agent-that-reads-my-home-assistant-mcp-locally
translationKey: home-assistant-mcp-local
cover: cover.jpg
showHero: true
keyfigure: 'About 80 tools, loaded only when needed, nothing in a cloud'
description: "Every number in this week's six posts (the Linky peaks, the litres at night, the two cars, the cellar curve) was read from my Home Assistant by an agent, through an MCP server running at home. Three ways to do that exist today: Home Assistant's own MCP server, the community ha-mcp, and my own fork, hass-mcp, which has not moved since June. What each one gives, what the week taught me about their limits, the question I haven't settled, and a recipe to set it up locally with your AI assistant."
summary: "The setup behind this week: Claude reaches Home Assistant through leanproxy-mcp on my machine, which loads ha-mcp's tools only when a task needs them. What worked (history and long-term statistics, entity and config search, current states), what didn't (YAML packages are invisible to the config API, ten days of recorder history), the split that came out of it (the agent reads data over MCP, and writes code through Git), how Home Assistant's built-in MCP server changed in 2026.11, and why my hass-mcp fork is now a question."
projects:
- leanproxy-mcp
---

This week's posts were full of numbers: the Linky's highest reading of the week, ten nights of 0.0 L of water, the plateau of each car, the cellar going from 92 to 88 % and back. None of them was typed by hand. **An agent read them from my Home Assistant**, while writing the posts, through an MCP server running at home.

MCP (the Model Context Protocol) is how an AI assistant gets tools: "get the history of this sensor", "search the automations for this word". For Home Assistant, there are several servers that offer those tools. I have used three, and I maintain one of them. This post is about what the week taught me.

## The setup

*   **Claude Code** on my laptop, where the posts and the configuration are written.
*   **[leanproxy-mcp](/your-mcp-input-context-which-ides-lazy-load-and-how-leanproxy-keeps-it-flat/)**, my MCP gateway, also on the laptop. It holds the connections to several MCP servers and exposes their tools **only when a task asks for them**, so a session about the blog does not carry about 80 Home Assistant tool descriptions in its context for nothing.
*   **[ha-mcp](https://github.com/homeassistant-ai/ha-mcp)**, the community "unofficial and awesome" server, which talks to Home Assistant on my network.

Nothing of that goes through a cloud service of mine or theirs: the model is in the cloud, of course, but the connection to the house starts on my machine and ends on my network. That was the one requirement I had.

{{< dav file="ha-mcp-flow" caption="Who reads what: data over MCP, code through Git. The animation plays on its own; open the player to go one step at a time." >}}

## What it gave the posts

| Post | What the agent read over MCP |
|---|---|
| Load shedding | 15 days of the shedder's state: zero sheds |
| Water meter | daily and hourly statistics of the meter, the state of every leak sensor |
| Two cars | the latched car and the monthly energy, session by session |
| Cellar | weekly and hourly humidity statistics, the night cycle's history, the plug's energy |
| GitOps | (the GitHub API, not MCP) |
| Holiday mode | the current state of the mode and its helpers |

Three tools did most of the work: **the history** (including the recorder's long-term statistics, hourly and daily, which survive long after the detailed history is purged), **the search** (by entity, and inside automations and scripts), and **the current state** of a few entities at once.

## Where it stopped

**YAML is invisible.** Most of my automations live in YAML packages, versioned in Git. Home Assistant's configuration API only serves the automations created in the UI. When the agent searched for "load shedding", the server said it plainly: 116 automations and 41 scripts not scanned, because they are YAML. The entities they create are visible, their history too, but not their logic.

**Ten days of detail.** My recorder keeps ten days of detailed states. Anything older comes from the long-term statistics, which only exist for numeric sensors with a state class. For a boolean (did the shedder ever act in November?), there is no answer older than ten days.

**Admin by default.** ha-mcp acts as the administrator account it is given. Of its tools, many write: restart Home Assistant, delete a device, change a dashboard, create an automation. This week, the agent only read. But nothing technical forced it to.

## The split that came out of it

The first two limits pointed to the answer to the third. **The agent reads data over MCP, and it writes code through Git.**

*   To understand what the house does, the agent reads the YAML in the [configuration repository](/home-assistant-in-git-236-pull-requests-and-a-smoke-boot/): that is where the logic is, with its comments and its tests.
*   To know what the house did, it asks Home Assistant over MCP: states, history, statistics.
*   To change anything, it opens a pull request, which a CI boots and I merge.

That split also tells me what I want from an MCP server for Home Assistant: **excellent reads** (history, statistics, search, traces, logs), and writes I can switch off.

## Three servers, and a question

**Home Assistant's own MCP server.** It is built in, and it started with the Assist API: it controls and reads the entities exposed to the voice assistant. That was not enough for this kind of work: no history, no configuration. According to a community comparison, 2026.11 added a second kind of access, the Home Assistant API, which reaches everything. I haven't tried that one yet.

**ha-mcp.** About 80 tools in my session, from history and statistics to automation traces, backups and the new Marketplace. It is the one that did this week's work, and it did it well.

**My fork, hass-mcp.** I forked it a year ago, refactored it into modules, consolidated 92 tools into 15 unified ones, added tests, a cache and a vector search. Its last feature dates from June. This week, I didn't use it once.

So the question I have been asking myself since November is now sharper: is it worth bringing hass-mcp back up to date, or is it time to say that ha-mcp, and perhaps Home Assistant itself, do the job? The week leans one way. Before deciding, I would like to run the built-in server's new access on the same tasks.

## The recipe for your assistant

Your Home Assistant, your machine and your client are not mine. Give this recipe to your assistant (Claude, ChatGPT, whichever one you use): it sets up a local MCP connection and checks what it can and cannot see, before you rely on it.

{{< ai-prompt >}}

Two tips. Ask the server what it could not see, every time: the warnings are the most useful part of the answer. And keep the writes behind something you review, whatever the server offers.

## How it was made

This post was written by the same Claude Code session that wrote the six others, from what it had done during the week: every MCP call, its answers and its warnings, plus the history of the hass-mcp repository. My part: the requirement that nothing goes through a cloud I don't control, and the question about my fork, which is still mine to answer.
