---
title: "Searching the house (1/4): why an LLM can't find the living room light"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- rag
date: '2026-12-15T18:00:00+01:00'
draft: false
slug: why-an-llm-cannot-find-the-living-room-light
translationKey: home-search-01
series:
- Searching the house
series_order: 1
cover: cover.jpg
showHero: true
keyfigure: 'The whole house: about 920,000 tokens. One search: about 1,000.'
description: "\"Turn off the living room light.\" For an AI assistant connected to Home Assistant, the sentence is simple and the problem is not: out of 4,782 entities, it has to find the one called light.light_salon. Handing it everything costs about 920,000 tokens and buries the answer. Letting it guess the name works one time in six. The first post of a four-part series that uses my house to explain ontologies, vector search and hybrid search in plain words, with measured numbers."
summary: "An LLM doesn't know my house: it reads what it is given, in a limited window, and reads the middle of a long text less well. In Home Assistant, names are written by integrations, half of them in English, and the room is almost always stored on the device, not on the entity. What it costs to hand it everything, why substring search fails five times out of six, and the 60-question benchmark that runs through the whole series."
---

You tell your assistant: **"Turn off the living room light."** It calls a Home Assistant tool, the light goes off, everyone is happy. In between, though, it had to answer a question that is anything but obvious: **which of the 4,782 things my house knows about is "the living room light"?**

In my house, the answer is called `light.light_salon` (*salon* is French for living room). It could have been `light.hue_color_lamp_3`, or `switch.cave_02` (that one is a light in my cellar, wired to a switch). The model doesn't know. It doesn't know my house: it only knows what it is given to read.

This series starts from that very concrete problem to explain three ideas you meet everywhere as soon as you connect an LLM to data: **ontologies**, **vector search** and **hybrid search**. The ground is my house and [hass-mcp](https://github.com/mmornati/hass-mcp), the MCP server for Home Assistant I maintain, whose version 1.1 does exactly this job ([I introduced it yesterday](/an-agent-that-reads-my-home-assistant-mcp-locally/)). Each post starts with the basics and ends with the numbers. You can stop at the end of "In plain words": you will have the gist.

1. **Why an LLM can't find the living room light** (this post): the problem, and how to measure it.
2. **A house is a graph**: what an ontology is, and what it changes for search.
3. **Searching by meaning**: embeddings, what they find and what they miss.
4. **Words and meaning**: hybrid search, and the full benchmark.

## In plain words

### An LLM reads, it doesn't rummage

A language model doesn't go and look inside your Home Assistant. It receives text and produces text. Everything it knows about your house at a given moment is what sits in its **context window**: the conversation, the description of the tools it can use, and what those tools sent back.

That is why tools exist, along with the protocol that carries them, **MCP** (the Model Context Protocol, released by Anthropic at the end of 2024). The model doesn't rummage: it asks. "Find the entities that match *living room light*." A program runs the search and sends back a few lines. The model reads those lines, picks one, and calls the next tool ("turn off `light.light_salon`").

```mermaid
sequenceDiagram
  participant Y as You
  participant L as LLM
  participant S as MCP server (hass-mcp)
  participant H as Home Assistant
  Y->>L: "Turn off the living room light"
  L->>S: search_entities("living room light")
  S->>H: registries and states
  S-->>L: 10 results, ~1,000 tokens
  L->>S: call_service(light.turn_off, light.light_salon)
  S->>H: light.turn_off
  L-->>Y: "Done."
```

The whole problem sits in the middle arrow: **those ten lines must contain the right one**. If the right entity isn't there, the model can't make it up. It will take the least bad one, or ask you a question, or apologise. The search tool's job is to find 10 right lines out of 4,782.

In the jargon, this is **information retrieval**, and it is the "R" in **RAG** (*Retrieval-Augmented Generation*): before generating an answer, you fetch the right pieces of information and put them in front of the model. A smart home is a textbook case: lots of objects, unhelpful names, and questions asked in everyday language.

### Why not hand it everything?

The temptation is obvious: if the model only sees what it is given, give it the whole house. I measured what that means in mine.

| What the model is given | Size | Tokens (about) |
|---|---|---|
| Every state, with its attributes (`/api/states`) | 2.37 MB | **922,000** |
| Only the ID, name and state of each entity | 574 KB | 183,000 |
| One hass-mcp search answer (10 results) | 2 to 3 KB | **700 to 1,000** |

A **token** is the unit a model reads text in: roughly a piece of a word. You pay per token, and the context window has a limit, often 200,000. The full table doesn't fit. Even the stripped-down version, without a single attribute, would take almost all of it, for every question.

And even when it fits, it doesn't work well. In 2023, researchers at Stanford showed that a model given 20 documents, only one of which holds the answer, finds the answer **75.8%** of the time when that document comes first, and **53.8%** when it is in the middle. That is less than the 56.1% it scores with no documents at all. The paper is called, fittingly, *Lost in the Middle*. Drowning the model in information is worse than giving it nothing.

Hence the principle behind the whole series: **give little, but give it right.** About 1,000 tokens instead of 920,000, provided the right lines are in there.

### Why it is hard in a house

Finding "the living room light" sounds trivial. Three things make it hard.

**The names aren't yours.** Integrations write them, often in English, often from the device's model name. My cellar humidity sensor is called `sensor.temperature_sensor_cave_humidity`. And my house mixes French and English: *cave* is the cellar, *salon* the living room, *volets* the shutters.

**The words of the question aren't the words of the name.** You ask for "the light", the name says `light`, fine, but in French you'd say *lumière*. You ask for "the spots", the name says `salon_spot_01`. You ask in Italian for *le tapparelle del soggiorno*, the name says `cover.volets_salon`. You ask "where is it cold outside", and the right answer is `binary_sensor.freezing_outside`: no word in common.

**The room isn't where you look for it.** In Home Assistant, an entity's room is almost always stored on its **device**. In my house, 1,896 entities have a room. For 1,880 of them, the room comes from the device; only 16 got it directly. A tool that only looks at the entity and its state almost never knows where it is.

## Under the hood

### What the simplest search does

Most MCP servers for Home Assistant offer a **substring** search: keep the entities whose ID or name contains the text asked for. It is fast (under a millisecond) and perfectly predictable. Ask for `salon` and you get everything that contains `salon`.

But a model doesn't ask for `salon`. It asks the question it was asked, or a rewording: "living room light". No name contains that exact string, and the search returns an empty list. The model can try again with other words, which it often does: `salon`, then `light salon`, then `light`. Each try is a round trip, and each one costs time and tokens. And when it finally asks for `salon`, it gets 243 entities (speakers, shutters, sensors, automations) with no idea which one is the light.

### Measuring instead of guessing

To know whether one search is better than another, you need questions and right answers known in advance. So I built a **benchmark** on a frozen copy of my house (taken on 12 December 2026: 4 floors, 30 rooms, 598 devices, 3,105 indexable entities).

*   **60 questions**, in five families: 10 **exact names** ("prise cave à vin", the wine cellar plug), 14 **room and kind** ("humidité de la cave", cellar humidity), 12 **other languages** (in English and Italian, on a house named in French and English), 14 **paraphrases** ("is the laundry dry") and 10 **commands** ("turn off the living room spots"). Most are in French, the language my family speaks to the house.
*   **The right answers** were chosen by reading Home Assistant's registries, not by looking at what an engine found. Then, as in the TREC evaluation campaigns, I pooled the top five results of every engine and reviewed those that weren't on the list. That review added 36 right answers I had missed (the three kitchen lights, for instance), across 16 questions. Without it, an engine would have been penalised for finding a right answer I hadn't seen.
*   **The measures**: is the first result right (*hit@1*)? Is a right answer in the top five (*hit@5*)? And **MRR** (*Mean Reciprocal Rank*): a question scores 1 if the first right answer is at the top, 1/2 if it is second, 1/3 if third, 0 if it isn't found, and you take the average. For an assistant that often takes the first result, that is the measure that matters.
*   **Error margins**: 60 questions isn't many. Every number in the series comes with a 95% confidence interval, computed by *bootstrap* (draw 60 questions at random from the 60, with replacement, 10,000 times, and see how the result moves). When two engines are within 0.05 of each other, I will say I don't know which is better.

## The numbers

The first engine in the benchmark is substring search.

| Question family | Substring MRR |
|---|---|
| Exact names | 1.00 |
| Room and kind | 0.00 |
| Other languages | 0.00 |
| Paraphrases | 0.00 |
| Commands | 0.00 |
| **All 60 questions** | **0.17** (interval 0.08 to 0.27) |

It is clear-cut: **substring search finds what you name exactly, and nothing else.** One question in six. The ten it gets right are the ones where I copied part of the name. As soon as the question looks like a real sentence, it fails.

At the other end, hass-mcp's current engine (words, a graph of the house, a multilingual vocabulary and, as an option, vectors) scores an MRR of **0.78** on the same questions, with the right answer first three times out of four. For about 1,000 tokens per answer, and about 190 milliseconds per search on my laptop.

The next three posts take that gap apart, piece by piece. With a surprise: the piece that pays the most is not the one you'd expect.

## Takeaways

*   An LLM only knows of your house what a tool sends back. **Search quality sets the ceiling of the answer.**
*   Handing it everything doesn't work: 922,000 tokens in my house, and a model that reads the middle of a long text less well.
*   In Home Assistant, names are written by machines, and the room is almost always on the device. A search that only looks at the entity's name misses almost everything.
*   Substring search gets one question in six right. You can measure better than "it seems to work": 60 questions, checked answers, and error margins.

**Next post, Thursday:** a house is a graph. What an ontology is, explained with floors, rooms and light bulbs, and what it is worth in numbers.

## How this was made

The sizes come from reading `/api/states` on my house, on 12 December 2026. Tokens are counted with tiktoken's `o200k_base` tokenizer. Claude's is different, but the order of magnitude is the same. The benchmark is a Python script that calls the code of hass-mcp 1.1.3 on a frozen copy of the registries, on an M4 MacBook. The questions and right answers were written by Claude from the registries, then reviewed by me. The text was written with Claude Code, and every number comes from a measurement made that day.

## Sources

*   N. F. Liu et al., [*Lost in the Middle: How Language Models Use Long Contexts*](https://arxiv.org/abs/2307.03172), TACL 12, 2024. The figures quoted are from the 20-document experiment with GPT-3.5-Turbo.
*   P. Lewis et al., [*Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*](https://arxiv.org/abs/2005.11401), NeurIPS 2020.
*   Anthropic, [*Introducing the Model Context Protocol*](https://www.anthropic.com/news/model-context-protocol), 25 November 2024.
*   E. M. Voorhees, [*The TREC-8 Question Answering Track Report*](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf), TREC-8, 1999 (definition of MRR).
*   B. Efron, R. J. Tibshirani, *An Introduction to the Bootstrap*, Chapman & Hall, 1993.
*   Home Assistant, [entity, device, area and floor registries](https://www.home-assistant.io/blog/2024/04/03/release-20244/) (floors and labels since 2024.4).
*   [hass-mcp](https://github.com/mmornati/hass-mcp) and its [search documentation](https://mmornati.github.io/hass-mcp/home-search/).
