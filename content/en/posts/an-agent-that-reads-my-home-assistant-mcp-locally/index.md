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
- hass-mcp
- prompt
date: '2026-12-14T07:00:00.000000+00:00'
draft: false
slug: an-agent-that-reads-my-home-assistant-mcp-locally
translationKey: home-assistant-mcp-local
cover: cover.jpg
showHero: true
keyfigure: 'About 80 tools, loaded only when needed, nothing in a cloud'
description: "Every number in this week's six posts (the Linky peaks, the litres at night, the two cars, the cellar curve) was read from my Home Assistant by an agent, through an MCP server running at home. Three ways to do that exist today: Home Assistant's own MCP server, the community ha-mcp, and my own fork, hass-mcp, which had not moved since June. What each one gives, what the week taught me about their limits, what I then rebuilt in the fork (a read-only mode, a home graph, a search by meaning), and a recipe to set it up locally with your AI assistant."
summary: "The setup behind this week: Claude reaches Home Assistant through leanproxy-mcp on my machine, which loads ha-mcp's tools only when a task needs them. What worked (history and long-term statistics, entity and config search, current states), what didn't (YAML packages are invisible to the config API, ten days of recorder history), the split that came out of it (the agent reads data over MCP, and writes code through Git), how Home Assistant's built-in MCP server changed in 2026.11, and what my hass-mcp fork does since its version 1.1: a read-only mode the model cannot lift, a home graph, an entity search by words and by vectors that runs locally, and secrets removed from the answers."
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

**My fork, hass-mcp.** I forked it a year ago, refactored it into modules, added tests, a cache and a vector search. Its last feature dated from June. During the week of these posts, I didn't use it once.

So the question I had been asking myself since November was: is it worth bringing hass-mcp back up to date, or is it time to say that ha-mcp, and perhaps Home Assistant itself, do the job? The week answered it in a way I did not expect: it gave me the precise list of what I want from such a server. Between 9 and 11 December, that list became code in the fork.

## What hass-mcp does now

[Version 1.1](https://github.com/mmornati/hass-mcp/releases) has a rewritten [documentation](https://mmornati.github.io/hass-mcp/), with the [list of its 52 tools](https://mmornati.github.io/hass-mcp/tools/) (there were 92 before they were grouped). It is the server connected behind leanproxy while I finish this post.

![The home page of the hass-mcp documentation: "Ask your home why, not only what", with an example question and the tool calls that answer it](hass-mcp-docs.webp "The new hass-mcp documentation. The example on the right is an illustration: the home is invented, the tools are real. Source: [mmornati.github.io/hass-mcp](https://mmornati.github.io/hass-mcp/).")

**Writes I can switch off.** One setting, `HASS_MCP_READ_ONLY=true`, read when the server starts; no tool can change it afterwards. Two independent layers apply. The 16 tools that only write are not exposed: the model does not even see them. And every HTTP request and every WebSocket command is checked against a list of known reads before it leaves the server: a tool classified wrongly still cannot write. In my session, 36 tools out of 52 remain, and `get_server_mode` says which ones. This is the answer to "admin by default". Details: [read-only mode](https://mmornati.github.io/hass-mcp/read-only/).

**Further back than ten days.** `get_history` picks its source from the range you ask for: detailed history for the last ten days, then VictoriaMetrics if Home Assistant exports its states there, otherwise the long-term statistics. Every answer says where the data came from. So a boolean from November has an answer, provided the export exists and can be reached. On the evening of this update, mine could not, and the answer said so (`fallback_reason`) instead of returning an empty list with no explanation. Details: [history and long-term data](https://mmornati.github.io/hass-mcp/history-metrics/).

**A graph of the home.** The state of an entity does not say which room it is in. That information is in Home Assistant's registries, usually on the device and not on the entity. hass-mcp joins the floors, areas, devices, entities and labels into one graph: a small ontology of the home, where each entity has its name, its kind, its area, its floor, its device and its aliases. In my home, `get_home_structure` returns 4 floors, 30 areas, 598 devices and 4,786 entities, of which 1,896 have an area.

**A search that understands the question.** On that graph, `search_entities` in `hybrid` mode first searches by words. It ignores accents and plurals, reads technical names as words, and knows which kind of thing a word designates, in French, English and Italian. "humidité de la cave" (cellar humidity) finds the cellar's humidity sensors, although their names are in English (`temperature_sensor_cave Humidity`): "humidité" is recognised as a kind of sensor, "cave" as a name. All of this works with the base install, with no model and no vector database.

![The section of the documentation about the home graph: the query "température étage" finds a sensor through its floor, its area and its device](hass-mcp-home-graph.webp "The graph links the floor, the area, the device and the entity: the search finds a sensor whose name says neither \"temperature\" nor \"upstairs\". Illustration from the documentation; the home is invented.")

**A vector index, optional and local.** A word search cannot relate "où est-ce qu'il fait froid dehors" (where is it cold outside) to a sensor that shares no word with the question. A vector index can. It is an optional install: [Chroma](https://www.trychroma.com/) and a multilingual embedding model that runs on my machine. Nothing goes to a third party. The index built itself at the first search: 3,107 entities, ready by the time I asked the next question. Only main entities are indexed, by their description (name, kind, area, floor, device), never by their state. For the question about the cold, the first result is `binary_sensor.freezing_outside`, ahead of the wind chill and the outdoor temperature, and the answer says which engine produced it: `words+vectors`. Details: [home graph and entity search](https://mmornati.github.io/hass-mcp/home-search/).

**Secrets that do not leave.** Everything a tool returns is read by a model, and a model can be manipulated by a text it reads (an entity name, a calendar event). So passwords, tokens, API keys and webhook IDs are replaced with `<redacted>` in every answer, and the keys of the Zigbee and Thread networks are never returned. The documentation also says what this filter cannot see: [protecting secrets](https://mmornati.github.io/hass-mcp/security/).

**What has not changed.** The logic of my YAML automations is still out of the API's reach. I asked hass-mcp for the configuration of the load-shedding automation: it returned a 404. The entity and its last run are visible, the logic is not. On this point, the warning from ha-mcp, which counted what it had not been able to scan, was more useful. So the split stays the same: data over MCP, code through Git. And I still haven't tried the built-in server's new access.

## The recipe for your assistant

Your Home Assistant, your machine and your client are not mine. Give this recipe to your assistant (Claude, ChatGPT, whichever one you use): it sets up a local MCP connection and checks what it can and cannot see, before you rely on it.

{{< ai-prompt >}}

Two tips. Ask the server what it could not see, every time: the warnings are the most useful part of the answer. And keep the writes behind something you review, whatever the server offers.

## How it was made

This post was written by the same Claude Code session that wrote the six others, from what it had done during the week: every MCP call, its answers and its warnings, plus the history of the hass-mcp repository. It was updated on 11 December, after version 1.1 of the fork: the numbers in the section about hass-mcp come from calls made that day on my home, in read-only mode. My part: the requirement that nothing goes through a cloud I don't control, and the decision to take the fork up again.
