---
title: "Searching the house (2/4): a house is a graph"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- ontology
date: '2026-12-17T18:00:00+01:00'
draft: false
slug: a-house-is-a-graph-ontology-explained-with-home-assistant
translationKey: home-search-02
series:
- Searching the house
series_order: 2
cover: cover.jpg
showHero: true
keyfigure: 'The graph and 28 concepts: MRR from 0.43 to 0.78, with no model at all'
description: "An ontology is an explicit description of what exists in a domain and how things relate. In a house: floors that contain rooms, rooms that contain devices, devices that expose entities, and words for each kind of thing. What that means, why Home Assistant already has one without saying so, how hass-mcp uses it to search, and what it is worth: on 60 questions, search goes from an MRR of 0.43 to 0.78, with no AI model."
summary: "The word is intimidating, the idea is simple: say what exists, what kind it is, and how it is connected. Gruber, Brick, SAREF, Matter and SKOS in a few lines, then the small ontology hass-mcp builds from Home Assistant's registries, and the word search that runs on it. The numbers hold a surprise: the graph alone adds almost nothing, it is with the vocabulary that it changes everything. And a vocabulary mistake, found by the benchmark."
---

In [the first post](/why-an-llm-cannot-find-the-living-room-light/), we saw the problem: for an AI assistant to find "the living room light" among the 4,782 entities of my house, it needs a tool that returns ten right lines. And the simplest search, by substring, gets one right only one time in six.

Take a question from the benchmark: **"humidité de la cave"**, cellar humidity (my house speaks French). The sensor that answers is called `sensor.temperature_sensor_cave_humidity`. Nothing in the entity itself says it is in the cellar: its device is the one filed under the room "Cave". And in an English or Italian question ("basement humidity", "umidità della cantina"), not a single word would match. To find it, you need to know two things the name doesn't say: **where it is**, and **what kind of thing it is**.

That is exactly what an ontology brings.

## In plain words

### An ontology says what exists and how it connects

The word comes from philosophy, where it means the study of what exists. In computing, the most quoted definition is Tom Gruber's, from 1993: **an explicit specification of a conceptualization**. Put differently: you write down, in black and white, how you cut a domain into things, kinds of things, and relations between them, so that programs (and people) can share it.

A house lends itself to this very well. You can describe it with four kinds of things and a few relations:

```mermaid
flowchart LR
  F[Floor<br/>Ground floor] -->|contains| A[Room<br/>Salon]
  A -->|contains| D[Device<br/>light_salon]
  D -->|exposes| E[Entity<br/>light.light_salon]
  E -->|is a| K[Light<br/>domain light]
  K -.->|also called| W["lumière", "lamp",<br/>"light", "luce"]
  E -.->|carries| L[Labels, aliases]
```

There are three ingredients, and each one matters:

*   **Kinds** (also called *classes*): floor, room, device, entity, and for entities, finer kinds (light, shutter, humidity sensor, plug).
*   **Things** (*instances*): *my* living room, *my* living room lamp.
*   **Relations**: a floor *contains* rooms, a device *exposes* entities, an entity *is a* light.

Drawn out, the relations form a **graph**: nodes joined by arrows. Hence the title.

A fourth, humbler ingredient often comes along: **a vocabulary**. The kind "light" has an official name and synonyms, in several languages. That is the idea of the W3C's **SKOS** standard (2009): each concept has a preferred label (`prefLabel`) and alternative labels (`altLabel`), and concepts can be broader or narrower than one another.

### You already use one

Buildings and home automation have official ontologies. **Brick** (2016) describes a building's equipment and how it connects, so building management software can speak the same language. **SAREF**, standardised at ETSI in 2015, describes connected appliances and what they can do. And **Matter**, the smart home standard, has its own model: a device is a *node* with *endpoints*, which carry *clusters* (on/off, brightness), and a "device type" (a dimmable light, for instance) is defined by the clusters it must have.

Home Assistant never says the word. But its **registries** are one: the floor, area, device, entity and label registries (floors and labels arrived in 2024.4). Every entity has a **domain** (`light`, `cover`, `sensor`) and often a **device class** (`humidity`, `temperature`, `moisture`) that say what kind it is. It is all there. All that's missing is someone to join the pieces.

### Why it helps an LLM

A model doesn't see the registries. It sees what the tool sends back. An ontology changes three things:

1.  **The tool can search with what the name doesn't say.** "cellar" finds a sensor whose device alone is in the cellar. "humidity" finds a sensor whose class alone says `humidity`.
2.  **The answer carries its context.** Instead of `light.light_salon`, the model gets "light_salon, a light, in the Salon, on the ground floor". It can choose between two candidates, and explain its choice.
3.  **The model can filter.** "The lights upstairs" becomes one search with a `floor` filter, instead of ten random queries.

It is the same intuition as more ambitious approaches like Microsoft's **GraphRAG** (2024), which builds a knowledge graph from documents to search them better. Here there is no need to build it with a model: the house already has it.

## Under the hood

### The hass-mcp graph

hass-mcp reads Home Assistant's registries and joins them into a single graph. Every entity gets its name, domain, class, room, floor, device, maker, labels and aliases. The key rule is **inheritance**: when an entity has no room, it takes its device's. In my house, that is the case for 1,880 of the 1,896 entities that have a room.

A call to `get_home_structure` returns the whole house: 4 floors, 30 rooms, 598 devices, 4,784 entities (on 12 December). A search returns, for each result, that context and what matched:

```json
{
  "entity_id": "light.light_salon",
  "domain": "light",
  "area": "Salon",
  "floor": "Rez-de-chaussé",
  "device": "light_salon",
  "score": 0.96,
  "matched": { "lumiere": "concept", "salon": "name" }
}
```

`matched` tells the model *why* this result is there: "lumière" (light) was recognised as a kind (a concept), "salon" was found in the name.

### Word search on the graph

hass-mcp's word engine does what classic search engines have done for thirty years, adapted to a house:

*   **Normalise.** Lowercase, no accents ("humidité" becomes `humidite`), simplified plurals ("volets roulants" becomes `volet roulant`), and stopwords removed (159 of them in French, English and Italian: "est-ce que le", "the", "del").
*   **Search weighted fields.** A word found in the name, an alias or the kind is worth 3. In the room, 2.5. In the ID, a label or the domain, 2. In the floor or the device, 1.5. In the maker, 1. That is the idea behind **BM25F** (Robertson and Zaragoza, 2004): a word isn't worth the same depending on where you find it.
*   **Reward rare words.** In my house, "sensor" appears in more than 2,000 IDs and says almost nothing. "humidity" appears in 34 and says a lot more. Each word is weighted by its rarity, as in BM25.
*   **Require the question to be covered.** The score is multiplied by the square of the share of the question's words that were found. An entity that answers both "humidity" and "cellar" goes far ahead of one that only answers "cellar".

### The vocabulary: 28 concepts

This is the part of the ontology that says "what kind". hass-mcp has **28 concepts**, and each one ties words, in three languages, to Home Assistant domains and device classes. The concept "light" groups 16 words (lumière, lampe, éclairage, spot, plafonnier, ampoule, light, lamp, bulb, luce, luci, lampada…) and points to the `light` domain. The concept "humidity" points to the `humidifier` domain and the `humidity` and `moisture` classes.

Alongside, **32 synonym groups** tie together the words for the same idea: salon, séjour, living room, lounge, soggiorno. It is SKOS's `altLabel`, home-made.

When you ask for "lumière du salon", "lumière" doesn't need to appear in the name: it is enough for the entity to be in the `light` domain.

## The numbers

To isolate what each piece is worth, I ran hass-mcp's word engine on the benchmark's 60 questions, adding the pieces one at a time.

| What the engine sees | MRR [95% interval] | First result right |
|---|---|---|
| Substring in the name | 0.17 [0.08, 0.27] | 17% |
| Words, on the name and ID only | 0.43 [0.32, 0.54] | 33% |
| + the graph (room, floor, device, labels, aliases) | 0.47 [0.35, 0.59] | 40% |
| + the vocabulary (28 concepts, 32 synonym groups) | **0.78** [0.69, 0.87] | **70%** |

And by question family (MRR):

| What the engine sees | Exact names | Room and kind | Other languages | Paraphrases | Commands |
|---|---|---|---|---|---|
| Name only | 1.00 | 0.36 | 0.09 | 0.33 | 0.48 |
| + graph | 1.00 | 0.48 | 0.09 | 0.36 | 0.53 |
| + vocabulary | 0.95 | **0.93** | **0.90** | 0.45 | 0.75 |

Three things stand out.

**The graph alone adds little.** +0.04 MRR (interval +0.01 to +0.08): real, but small. It improves 5 questions and worsens one. Knowing a sensor is in the cellar doesn't help much if you don't know that `humidity` means *humidité*.

**With the vocabulary, it changes everything.** +0.32 (interval +0.20 to +0.43), 25 questions improved, 5 worsened. "Room and kind" questions go from 0.48 to 0.93, and the English and Italian questions from 0.09 to 0.90. The graph says *where*, the vocabulary says *what*, and they answer together. They are the two halves of one ontology.

**There is still no AI model.** All of this runs on hass-mcp's base install: a dictionary of 28 concepts and joined registries. The price is time: 33 ms per search on the name only, 176 ms with everything (median on my laptop), because each entity has many more fields to look at.

### What the ontology doesn't do

**It doesn't understand sentences.** Paraphrases stay at 0.45. "Le linge est-il sec ?" (is the laundry dry?) first finds `binary_sensor.pompe_cave_a_sec`, the dry-run detector of the cellar pump: the word *sec* (dry) is there, the meaning isn't. "Combien consomme la maison en ce moment ?" (how much is the house using right now?) finds `media_player.maison`, a speaker called "Maison".

**It encodes choices, and a choice can be wrong.** For "humidité de la cave", the first result is `binary_sensor.water_sensor_cave_water_leak`, my water leak detector. Why? In Home Assistant, the `moisture` class on a binary sensor means "wet or dry", in other words a leak. hass-mcp's vocabulary filed it under both "humidity" and "leak". The benchmark showed it in one line, and the fix is one line too. That is the big advantage of an ontology: when it is wrong, you see where, and you know how to fix it.

## Takeaways

*   An ontology means **saying what exists, what kind it is, and how it connects**, explicitly enough for a program to use.
*   Home Assistant already has one: its floor, area, device and entity registries, its domains and classes. Most tools don't join the pieces.
*   Structure alone (where things are) adds little. **Structure plus a vocabulary (what kind, and how you say it) takes MRR from 0.43 to 0.78**, with no AI model, in three languages.
*   An ontology is wrong in a readable way. The benchmark found a vocabulary mistake, and pinpointed it.
*   What it can't do: understand a sentence that contains none of the right words. That is the subject of the next post.

**Next post, Saturday:** searching by meaning. What an embedding is, how "where is it cold outside" finds `binary_sensor.freezing_outside` without a single word in common, and why vectors alone do worse than this 28-concept dictionary.

## How this was made

The numbers come from the benchmark described in the first post: 60 questions on a frozen copy of my house from 12 December 2026, the code of hass-mcp 1.1.3, an M4 MacBook. To remove the vocabulary, the benchmark replaces hass-mcp's concept and synonym functions with empty ones. To remove the graph, it blanks each entity's room, floor, device, maker, labels and aliases. The intervals are paired bootstraps with 10,000 draws. The text was written with Claude Code.

## Sources

*   T. R. Gruber, *A Translation Approach to Portable Ontology Specifications*, Knowledge Acquisition 5(2), 1993, [doi:10.1006/knac.1993.1008](https://doi.org/10.1006/knac.1993.1008).
*   B. Balaji et al., [*Brick: Towards a Unified Metadata Schema For Buildings*](https://doi.org/10.1145/2993422.2993577), BuildSys 2016, and [brickschema.org](https://brickschema.org/).
*   ETSI, [SAREF, *Smart Applications REFerence ontology*](https://saref.etsi.org/), TS 103 264 (first version 2015).
*   W3C, [*SKOS Simple Knowledge Organization System Reference*](https://www.w3.org/TR/skos-reference/), 2009.
*   Connectivity Standards Alliance, Matter specification, "Data Model" chapter; [a readable overview of the data model](https://handbook.buildwithmatter.com/how-it-works/data-model/).
*   Home Assistant, [2024.4 release notes](https://www.home-assistant.io/blog/2024/04/03/release-20244/) (floors and labels).
*   S. Robertson, H. Zaragoza, M. Taylor, [*Simple BM25 Extension to Multiple Weighted Fields*](https://doi.org/10.1145/1031171.1031181), CIKM 2004; S. Robertson, H. Zaragoza, [*The Probabilistic Relevance Framework: BM25 and Beyond*](https://doi.org/10.1561/1500000019), 2009.
*   D. Edge et al., [*From Local to Global: A Graph RAG Approach to Query-Focused Summarization*](https://arxiv.org/abs/2404.16130), preprint, 2024.
*   [hass-mcp: home graph and entity search](https://mmornati.github.io/hass-mcp/home-search/).
