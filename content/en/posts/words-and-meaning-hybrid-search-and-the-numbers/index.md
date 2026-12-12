---
title: "Searching the house (4/4): words and meaning, hybrid search and the numbers"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- hybrid-search
- embeddings
date: '2026-12-21T18:00:00+01:00'
draft: false
slug: words-and-meaning-hybrid-search-and-the-numbers
translationKey: home-search-04
series:
- Searching the house
series_order: 4
cover: cover.jpg
showHero: true
keyfigure: 'Hybrid 0.78, words alone 0.78: better on 8 questions, worse on 7'
description: "Words find what you name, vectors find what you mean: hybrid search combines the two. On my benchmark's 60 questions, it puts the right answer first more often and clearly wins on commands, yet it doesn't move the average: it improves 8 questions and worsens 7. How hass-mcp merges the two lists, why rank fusion (RRF), recommended everywhere, does worse in my house, and what the whole series says about giving a house to an LLM to read."
summary: "The last post of the series. Two ways to combine two engines (adding scores, or ranks), the detail of hass-mcp's formula, and the full benchmark: eight engines, confidence intervals, wins and losses question by question. The problem it found (two score scales that don't speak to each other), an end-to-end test with Claude Sonnet on my real house (97% right first choices with hybrid, 92% with words only), what I didn't measure, and the series' three ideas on one page."
---

Two questions from the benchmark, two engines, and the first result of each.

**"Éteins les spots du salon"** (turn off the living room spots). hass-mcp's word search (graph and vocabulary, [part 2](/a-house-is-a-graph-ontology-explained-with-home-assistant/)) puts `light.light_salon`, the ceiling light, first. The first spot only comes second. Hybrid search puts `light.salon_spot_06` first, then `light.salon_spot_02`.

**"Coupe la prise du frigo du garage"** (switch off the garage fridge plug). Word search puts `switch.switch_frigo_garage_2`, the right plug, first. Hybrid search puts `script.garage_door_stop` first, and the plug has vanished from its top ten.

An assistant that acts on the first result turns off the ceiling light in the first case, and stops the garage door in the second. This last post explains how you combine words and meaning, why it helps here and hurts there, and what the full benchmark says.

## In plain words

### Two engines that aren't wrong in the same places

The two previous posts showed two engines with opposite strengths:

*   **Words** (with an ontology) find what you **name**: an exact name, a room, a kind of device, in the three languages of their vocabulary. They miss what you say with other words.
*   **Vectors** find what you **mean**: "is the laundry dry" finds the dryer. They miss names with no meaning (`switch_frigo_garage_2`), and never say "I don't know".

The idea of **hybrid search** is simple: ask both, and merge the two lists. If their mistakes don't overlap, the merged list should beat each of them.

### Merging is like combining two juries

Picture two juries grading the same candidates. One grades out of 20, the other out of 100, and they aren't equally strict. To build one ranking, there are two broad ways:

1.  **Add up the grades**, after bringing them to the same scale. Precise if you manage it, but you need to know what a 12/20 is worth next to a 60/100.
2.  **Add up the places**: each jury's first gets lots of points, its tenth few. You no longer compare grades, only rankings. That is **Reciprocal Rank Fusion** (RRF), proposed in 2009 by Gordon Cormack and colleagues, and now the default method of many hybrid engines.

hass-mcp does the first. We'll see that the scale is exactly where it gets stuck.

### Why hybrid is everywhere

Vectors alone miss things words find, and vice versa. So the big search systems for LLMs combine both. In 2024, Anthropic published measurements of its *Contextual Retrieval* technique: on their collections, adding a word search (BM25) to their "contextual" vector search took the reduction in failed retrievals from 35% to 49%, and a final reranking step took it to 67%. Their data, not mine, but the message is the same: the two engines complement each other.

## Under the hood

### hass-mcp's formula

For each question, hass-mcp asks words for 50 candidates and vectors for 50. Each candidate thus has a **word score** (between 0 and 1, higher when the question is covered by important fields) and, if vectors found it, a **similarity** (the cosine of [part 3](/searching-by-meaning-embeddings-explained-with-home-assistant/)). Then:

*   **Found by both**: `words + (1 − words) × 0.5 × similarity`. Meaning fills part of what the word score lacks. A result that is already certain stays certain; an average one that meaning confirms goes up.
*   **Found by meaning only**, with a similarity of at least 0.35: `0.7 × similarity × prior`. The prior favours primary entities. The 0.7 factor is meant to keep these results below the ones words confirm.
*   **Found by words only**: the word score, as is.

Each result then tells the model how it was found: the words that matched (`matched`), the similarity, and the engine used (`words+vectors`).

### Where it breaks

Back to the garage fridge. The actual scores:

| Candidate | Word score | Similarity | Final score |
|---|---|---|---|
| `script.garage_door_stop` | none | 0.59 | **0.415** (meaning only) |
| `script.garage_door_toggle` | none | 0.56 | 0.389 |
| … six others found by meaning only (scripts, timers, an automation, a shutter) | none | 0.46 to 0.60 | 0.32 to 0.37 |
| `switch.switch_frigo_garage_2` (the right one) | 0.223 | 0.32 (159th, outside the 50 candidates) | **0.223** |

The right plug has a word score of 0.223, because its name and room only cover part of the question's words. That is the best word score in the house for this question. But a script found by meaning alone, with an average similarity, gets 0.7 × 0.59 ≈ 0.41. **The two scales don't speak to each other**: a word score of 0.22 is excellent, a similarity of 0.59 is ordinary, and the formula compares them as if they were the same units. Same for "le robot a-t-il fini de nettoyer" (is the robot done cleaning): `vacuum.roomba` is words' first with 0.032, and weighs nothing against the neighbours by meaning.

That is exactly the two-jury problem. Rank fusion is supposed to avoid it.

## The numbers

### The full benchmark

The 60 questions, eight engines, on the same frozen copy of my house.

| Engine | MRR [95% interval] | First result right | In the top 5 | Time (median) |
|---|---|---|---|---|
| Substring | 0.17 [0.08, 0.27] | 17% | 17% | 0.7 ms |
| Words, name only | 0.43 [0.32, 0.54] | 33% | 55% | 33 ms |
| Words + graph | 0.47 [0.35, 0.59] | 40% | 57% | 49 ms |
| **Words + graph + vocabulary** | **0.78** [0.69, 0.87] | 70% | **90%** | 176 ms |
| Vectors alone | 0.46 [0.34, 0.57] | 38% | 53% | 195 ms |
| **Hybrid (hass-mcp)** | **0.78** [0.68, 0.88] | **75%** | 83% | 192 ms |
| Hybrid, rank fusion (k = 60) | 0.72 | 65% | 80% | |
| Hybrid, rank fusion (k = 10) | 0.74 | 63% | 88% | |

And by question family (MRR):

| Engine | Exact names | Room and kind | Other languages | Paraphrases | Commands |
|---|---|---|---|---|---|
| Words + graph + vocabulary | 0.95 | 0.93 | **0.90** | **0.45** | 0.75 |
| Vectors alone | 0.54 | 0.56 | 0.30 | 0.30 | 0.63 |
| Hybrid (hass-mcp) | 0.95 | **0.96** | 0.83 | 0.40 | **0.85** |
| Rank fusion (k = 60) | 0.77 | 0.87 | 0.74 | 0.43 | 0.85 |

### Hybrid against words alone

**On average, nothing changes**: +0.00 MRR, interval −0.08 to +0.08. But that average hides two lists:

*   **8 questions improved**: the living room spots, the ventilation at speed 2, the terrace lights in Italian, *basement humidity* (the leak detector gives up first place to the humidity sensor), the garage consumption, the dry laundry, the day's water, the cut grass.
*   **7 questions worsened**: the garage fridge plug, the robot being done, the solar panels on the roof, the car charging, the internet box, two questions in Italian (*le tapparelle del soggiorno*, *l'umidità del bagno al piano di sopra*).

The first result is right a little more often (75% against 70%), and commands go from 0.75 to 0.85. But the interval on the first-result gap runs from −5 to +15 points: with 60 questions, I can't say it is real. What I can say: **hybrid is not a free improvement**. It trades some mistakes for others.

### Rank fusion does worse

It was my first instinct to fix the scale problem. Result: 0.72 MRR, 0.06 below hass-mcp's formula (interval −0.16 to +0.03, better on 8 questions, worse on 11). It fixes the robot being done, not the garage fridge, and it creates other mistakes: on exact names, it drops from 0.95 to 0.77.

The reason mirrors the previous one. Rank fusion gives **both juries the same weight**. Here, one of them (vectors, 0.46) is clearly weaker than the other (words, 0.78). When you ask for "prise cave à vin" (the wine cellar plug), words' first is right; vectors' first is anything, and it collects just as many points. RRF is excellent at combining engines of comparable strength, which is the case in most publications. Less so when one of them is weak.

The right fusion, for this house, is probably in between: ranks rather than raw scores, with more weight on words, or word scores normalised per question. But with 60 questions, tuning those weights would mean tuning them *on* the benchmark: you'd first need more questions, and to keep some aside to check.

### And with a real assistant?

The benchmark measures search alone. An assistant chooses its words, filters, tries again. So I asked the 60 questions to **Claude Sonnet**, through Claude Code on the command line (`claude -p`). It had only hass-mcp's tools, read-only, connected to my real house. One conversation per question, two setups: words only (vectors switched off), and hybrid. It was asked to finish with the entities it would use.

| Per question (60 questions, one conversation each) | Words only | Hybrid |
|---|---|---|
| Right entity first (original list) | 83% | 88% |
| Right entity first (after review) | 92% | **97%** |
| Right entity among those named (after review) | 98% | 97% |
| Tool calls | 1.6 | 1.5 |
| Tokens read by the conversation | 59,000 | 58,700 |
| of which tool answers (median) | 843 | 1,101 |
| Duration (median) | 7.4 s | 7.7 s |

The "review" is the same method as in the first post. On 6 questions, the model found right answers my list lacked, and I checked them against the registries. For instance, the MQTT group that drives all the living room spots, or the house's instantaneous power as measured by the Ecojoko meter. Other answers were rejected: the router instead of the internet box, the cameras for "someone prowling".

Four things stand out.

**The assistant does far better than search alone**: 92 to 97% right first choices, against 70 to 75% on the benchmark. It doesn't search the user's sentence, it rewrites it. "Coupe la prise du frigo du garage" (switch off the garage fridge plug) becomes `prise frigo garage`: the verb goes, and so does the hybrid failure shown above. It adds a filter (`domain: light`) when the question is about lights. It translates, and it runs a second search when the first one isn't convincing. It chose `hybrid` mode in over 80% of its searches without being asked, because the tool's description recommends it.

**Hybrid wins 3 questions and loses none.** That is +5 points of right first choices, with an interval of 0 to +12. Small, but this time everything points the same way. The three wins are telling:
*   "Freezing Outside": the exact name, which the model itself rewrote as `outdoor temperature`. With words only, it stopped at the outdoor temperature. With hybrid, a second search (`freeze frost outside`) found the right sensor by meaning.
*   "Le linge est-il sec" (is the laundry dry): only vectors find `binary_sensor.clothes_dryer`.
*   "La box internet marche bien" (is the internet box working): hybrid finds the Livebox's connection status. With words only, it finds the router's.

**Tokens aren't where you'd expect.** A conversation reads about 59,000 tokens. Almost all of it comes from Claude Code's instructions and the description of the 36 tools. The search answer weighs about 1,000 tokens. Picking a better engine costs almost nothing in tokens. A wrong engine costs a wrong action.

**The remaining failures are ambiguous questions, not failed searches.** For "someone is prowling around the house", the model looked at the cameras rather than the person detectors. For "is the wine kept cool", it took the cellar temperature rather than the wine cooler. A human might have hesitated too.

### What it means for an assistant

*   **The first result matters more than the average.** An assistant that acts ("turn off", "switch off") often takes the first one. A search that puts the right answer second isn't "almost right": it turns off the wrong light.
*   **Each result's context helps the model doubt.** The garage door script arrives with no matching word at all (`matched` empty), only a similarity. A well-instructed model can notice, and ask for confirmation before stopping a door.
*   **The size of the answer doesn't change.** About 1,000 tokens per search, whatever the engine. The cost of hybrid lies elsewhere: installing the model, and 20 seconds to build the index.

### What I didn't measure

*   **Several runs.** Each question was asked to the assistant only once, and an LLM doesn't always answer the same way. The 5-point gap between words and hybrid would deserve three or five runs.
*   **Other houses.** 60 questions written about *my* house, with *my* names. A house named cleanly in the UI, in a single language, would give other numbers, probably kinder to words.
*   **Other embedding models.** The MTEB leaderboard lists dozens, bigger and often better. Mine was chosen for its size and its languages.

## What the series says

Four posts, three ideas.

1.  **An LLM only knows what a tool gives it to read.** My whole house is 922,000 tokens. A good search is 1,000 tokens, with the right line in it. Search quality sets the ceiling of the answer.
2.  **The ontology does the heavy lifting.** Saying where things are (the graph) and what kind they are (the vocabulary) takes search from 0.43 to 0.78, with no model, in three languages. It is the piece that pays the most, and the one people talk about least.
3.  **Vectors complement, they don't replace.** Alone, they score 0.46. Added to words, they win paraphrases and commands words miss, and lose others. Combining two engines requires knowing what each is worth, and that can be measured.

If you connect an LLM to your own data, house or not: start by describing what exists and what it is called. Add vectors afterwards, for what words can't do. And build a small benchmark before believing anything, including what I write here.

This work produced [a fix for hass-mcp](https://github.com/mmornati/hass-mcp/pull/177): the `moisture` class is now read by domain (a humidity level on a sensor, a leak on a binary sensor). On the benchmark, words go from 0.78 to 0.80, and hybrid's room-and-kind questions reach 1.00. For the fusion, I tried three variants: word scores brought to the same scale for each question, rank fusion with less weight on vectors, and a ceiling for results found by meaning alone. None does measurably better, and the best one breaks "is the laundry dry". So the fusion stays as it is, until there is a bigger benchmark.

## How this was made

The benchmark is the one from the [first post](/why-an-llm-cannot-find-the-living-room-light/): 60 questions in five families, right answers chosen from the registries then completed by reviewing every engine's top five, a frozen copy of my house from 12 December 2026, hass-mcp 1.1.3, an M4 MacBook. Hybrid is the `hybrid` mode of `search_entities`, as it runs in my house. Rank fusion combines the same two lists of 50 candidates, with Cormack and colleagues' formula. The end-to-end test used Claude Code 2.1.337 in `claude -p` mode, with the Sonnet model, no built-in tools and no MCP server other than hass-mcp 1.1.3 in read-only mode. Two servers stayed up for the whole test, one without vectors and one with a ready index. The 120 conversations would have cost about 3 dollars at API prices. The intervals are paired bootstraps with 10,000 draws. The text was written with Claude Code, and every number comes from a measurement made that day.

## Sources

*   G. V. Cormack, C. L. A. Clarke, S. Büttcher, [*Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods*](https://doi.org/10.1145/1571941.1572114), SIGIR 2009.
*   Anthropic, [*Introducing Contextual Retrieval*](https://www.anthropic.com/news/contextual-retrieval), 19 September 2024.
*   N. Thakur et al., [*BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*](https://arxiv.org/abs/2104.08663), NeurIPS 2021 Datasets and Benchmarks.
*   S. Robertson, H. Zaragoza, [*The Probabilistic Relevance Framework: BM25 and Beyond*](https://doi.org/10.1561/1500000019), 2009.
*   N. Muennighoff et al., [*MTEB: Massive Text Embedding Benchmark*](https://arxiv.org/abs/2210.07316), EACL 2023.
*   K. Järvelin, J. Kekäläinen, [*Cumulated Gain-Based Evaluation of IR Techniques*](https://doi.org/10.1145/582415.582418), ACM TOIS, 2002 (nDCG, also computed by the benchmark).
*   B. Efron, R. J. Tibshirani, *An Introduction to the Bootstrap*, Chapman & Hall, 1993.
*   [hass-mcp: home graph and entity search](https://mmornati.github.io/hass-mcp/home-search/).
