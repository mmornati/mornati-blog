---
title: "Searching the house (3/4): searching by meaning"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- embeddings
- vector-search
date: '2026-12-19T18:00:00+01:00'
draft: false
slug: searching-by-meaning-embeddings-explained-with-home-assistant
translationKey: home-search-03
series:
- Searching the house
series_order: 3
cover: cover.jpg
showHero: true
keyfigure: '3,105 entities, 384 numbers each, 9.7 MB, built in 20 seconds'
description: "An embedding turns a sentence into a list of numbers, so that two sentences that mean the same thing end up close together. That is what lets \"is the laundry dry?\" find the dryer sensor, and \"accendi le luci della terrazza\" find my terrace lights, without a word in common. What it is, how hass-mcp uses it locally, what it costs, and what the benchmark says about it: on their own, vectors do worse than words."
summary: "From 2013 word vectors to multilingual sentence models, in plain words. What hass-mcp gives the model to read (each entity's description, never its state), where the vectors live (Chroma, on my machine), and what it costs. Then the numbers: MRR 0.46 for vectors alone against 0.78 for words, the questions where meaning wins, the ones where it is confidently wrong, and an experiment that contradicts my intuition about what to give them to read."
---

The first two posts ([the problem](/why-an-llm-cannot-find-the-living-room-light/), then [the ontology](/a-house-is-a-graph-ontology-explained-with-home-assistant/)) stopped at the same limit: a word search, however well equipped, doesn't understand a sentence that contains none of the right words.

**"Le linge est-il sec ?"** (is the laundry dry?). hass-mcp's word search answers `binary_sensor.pompe_cave_a_sec`, the dry-run detector of my cellar pump. It found *sec*, dry. The right answer, `binary_sensor.clothes_dryer`, contains neither "laundry" nor "dry" in French.

**"Accendi le luci della terrazza"** (turn on the terrace lights, in Italian). The word search finds no right answer in its first ten results.

Search by meaning finds both first. Let's see how.

## In plain words

### From words to numbers

The starting idea is old in linguistics: **you know a word by the company it keeps.** "Coffee" and "tea" appear in the same sentences (a cup of…, drink some…), so they mean neighbouring things.

In 2013, a Google team (Tomas Mikolov and colleagues) showed you could derive from billions of sentences **a list of a few hundred numbers for each word**: its coordinates in a space where words with close meanings are close. That is **word2vec**. The example that made it famous: take the coordinates of "king", subtract those of "man", add those of "woman", and you land near "queen". The directions of that space carry meaning.

These lists of numbers are called **vectors**, or **embeddings** (the words are *embedded* in a space).

### From sentences to numbers

A word isn't enough: you need one list of numbers for a whole sentence, with two sentences of the same meaning landing in the same place. In 2019, Nils Reimers and Iryna Gurevych published **Sentence-BERT**, a model trained for exactly that. Their argument: with the original BERT model, finding the two most similar sentences among 10,000 took about **65 hours** of computation, because every pair had to be compared. With Sentence-BERT, you compute each sentence's vector once, then compare lists of numbers: **5 seconds**.

In 2020, the same authors made these models **multilingual**: a "student" model learns to put a translated sentence in the same place where a "teacher" model puts the English original. The result: "turn on the terrace lights", *« allume les lumières de la terrasse »* and *« accendi le luci della terrazza »* land in the same place. Exactly what a house needs when it is spoken to in three languages and its devices are named in two.

### Searching is measuring an angle

Once every entity has its vector, searching becomes geometry: compute the question's vector, and take the entities whose vectors **point in the same direction**. The measure is called **cosine similarity**: 1 if the two vectors are aligned, 0 if they have nothing to do with each other.

```mermaid
flowchart LR
  Q["'is the laundry dry?'"] --> M[Embedding model<br/>local]
  M --> V["384 numbers"]
  V --> C{The closest<br/>vectors}
  I[(Index:<br/>3,105 entities,<br/>384 numbers each)] --> C
  C --> R["binary_sensor.clothes_dryer"]
```

Nothing in that computation looks at words. That is its strength ("laundry" and *clothes dryer* share nothing but meaning) and, as we'll see, its weakness.

### Why it matters for an LLM

A language model asks its questions in natural language, often with the user's own words: "is it cold outside", "is the robot done?". Search by meaning takes those questions as they are, in every language the embedding model knows, with no dictionary to write. It is the basic building block of most RAG systems.

## Under the hood

### What hass-mcp gives the model to read

For each primary entity (3,105 in my house, out of 4,784: diagnostic, configuration and hidden entities are left out), hass-mcp writes **a short description** from the home graph, and that is what gets turned into a vector:

```text
light_salon. light  lumiere lampe lamp eclairage lighting. Salon, Rez-de-chaussé
switch_frigo_garage. switch  interrupteur commutateur interruttore. Garage, Dehors. Prise
Freezing Outside. binary sensor cold
```

The name, the kind (with a few words from the vocabulary of the [previous post](/a-house-is-a-graph-ontology-explained-with-home-assistant/)), the room, the floor, the device. **Never the state.** A temperature changes every minute; what the sensor is, and where it is, doesn't. You don't index what moves.

Each description has a fingerprint. When the graph changes (an entity renamed, a device moved), only the entities whose description changed are embedded again.

### The model and the index

*   **The model**: `paraphrase-multilingual-MiniLM-L12-v2`, from the Sentence-Transformers family. It produces **384 numbers** per text, reads at most 128 tokens, and was trained on about fifty languages. At about 118 million parameters, it is small: it runs on a laptop's CPU, with no graphics card and without sending anything to anyone.
*   **The index**: [Chroma](https://www.trychroma.com/), a vector database that fits in a folder, configured for cosine similarity. To find neighbours without comparing the question to every vector, Chroma uses **HNSW** (Malkov and Yashunin): a multi-layer graph of shortcuts, where you descend towards the closest area the way you zoom in on a map. With 3,105 entities, an exhaustive comparison would also do; with millions of documents, it is what makes search possible.
*   **The threshold**: a result found by meaning is only kept if its similarity is above 0.35. Below that, it is noise.

## The numbers

### What it costs

| | Measured in my house (M4 MacBook) |
|---|---|
| Indexed entities | 3,105 |
| First index build | about 20 seconds |
| Size on disk | 9.7 MB |
| One search (median / 95th percentile) | 195 ms / 381 ms |
| What you install | a hass-mcp option (`[vectordb]`), with the model and its dependencies |

That is little. The index builds itself on the first search, and response time is in the same range as word search (176 ms).

### What it finds

On the benchmark's 60 questions, vectors alone (hass-mcp's `semantic` mode):

| Engine | MRR [95% interval] | First result right | In the top 5 |
|---|---|---|---|
| Words + graph + vocabulary (part 2) | **0.78** [0.69, 0.87] | **70%** | **90%** |
| Vectors alone | 0.46 [0.34, 0.57] | 38% | 53% |

| Question family | Words | Vectors |
|---|---|---|
| Exact names | 0.95 | 0.54 |
| Room and kind | 0.93 | 0.56 |
| Other languages | 0.90 | 0.30 |
| Paraphrases | 0.45 | 0.30 |
| Commands | 0.75 | 0.63 |

The verdict is clear: **on their own, vectors do worse than words, everywhere.** The gap is 0.33 MRR (interval +0.20 to +0.46); words do better on 31 questions, vectors on 6. Even on paraphrases, the ground where you'd expect vectors to shine, they don't win on average.

This isn't a quirk of my house. In 2021, the **BEIR** benchmark compared engines on 18 very different collections, and its main conclusion is that **BM25, good old word search, remains a robust baseline** that many vector engines fail to beat outside the domain they were trained on. A general-purpose model doesn't know what `switch_frigo_garage_2` is. A dictionary written for the house does.

### The six questions where meaning wins

Four of them are exactly the ones you'd want vectors for:

*   **"Le linge est-il sec ?"** (is the laundry dry?): `binary_sensor.clothes_dryer` first (words: the pump's dry-run detector).
*   **"Accendi le luci della terrazza"**: a terrace light first (words: no right answer).
*   **"Consommation électrique du garage"** (garage power use): the garage sockets first (words: the garage fridge, then the right answer).
*   **"L'herbe a été coupée"** (the grass has been cut): the mower in third place (words: nothing).

The other two are more modest: an exact name ("porte garage", the garage door) found first instead of second, and the day's water use found in fifth place instead of not at all.

### And the ones where it is confidently wrong

*   **"Est-ce qu'une fenêtre est restée ouverte ?"** (was a window left open?): the shutters. In meaning space, windows and shutters live together. But a shutter is not an open window.
*   **"Combien consomme la maison en ce moment ?"** (how much is the house using right now?): the day's energy cost. It's close (energy, house, consumption), but it's a cost, not a power, and it's the day, not now.
*   **"Coupe la prise du frigo du garage"** (switch off the garage fridge plug): the garage door scripts. "Garage" pulled the whole meaning of the sentence.
*   **"Le vin est-il au frais ?"** (is the wine kept cool?): nothing at all above the threshold. My wine cooler's plug is called `switch.prise_cave_a_vin`; words find it first.

Vectors never say "I don't know": they always return the nearest neighbours, even when the nearest is far. For an LLM that is a trap: a list of plausible, wrong results looks like an answer.

### An experiment that contradicts my intuition

I was convinced the embedding model should get as much context as possible: the room, the floor, the device. I rebuilt the index giving it **only the names**.

| What the embedding model reads | Vectors alone, MRR | First result right |
|---|---|---|
| Name, kind, room, floor, device | 0.46 | 38% |
| The name only | 0.51 | 42% |

The name alone does slightly *better*: +0.05, better on 13 questions, worse on 4. But the interval runs from −0.01 to +0.11: with 60 questions, I can't claim the gap is real. One plausible explanation: 176 indexed entities are in the "Salon", on the "Rez-de-chaussé". Writing that context into each of their descriptions pulls them all towards each other, and blurs what sets them apart. The room is very useful to *filter*; less so to *describe*.

That is the kind of result you don't get without a benchmark. And it is a concrete lead for hass-mcp, to be confirmed with more questions.

## Takeaways

*   An embedding is **a list of numbers that places a text in a space where close meanings are close**. Multilingual models put a sentence and its translations in the same place.
*   Searching by meaning means looking for **the vectors that point in the same direction** as the question. It works with no word in common, and in every language the model knows.
*   In my house, it costs 20 seconds to build, 10 MB of disk and 0.2 seconds per search, locally.
*   **On their own, vectors do worse than words** (0.46 against 0.78), as on many other benchmarks. They win on a few paraphrases and on languages the vocabulary lacks, and are confidently wrong on the rest.
*   They never say "I don't know". The tool has to say it for them.

**Next and last post, Monday:** words and meaning. How hass-mcp combines the two, what the combination wins and loses, question by question, and rank fusion, the method recommended everywhere, which does worse in my house.

## How this was made

The numbers come from the benchmark in the first post: 60 questions, a frozen copy of my house from 12 December 2026, hass-mcp 1.1.3 and its Chroma index built in a folder separate from the real server's, on an M4 MacBook. Vectors alone are the `semantic` mode of `search_entities`. For the "name only" index, the benchmark blanks each entity's room, floor, device, maker, labels and aliases before building the index. The intervals are paired bootstraps with 10,000 draws. The text was written with Claude Code.

## Sources

*   T. Mikolov et al., [*Efficient Estimation of Word Representations in Vector Space*](https://arxiv.org/abs/1301.3781), 2013; T. Mikolov, W. Yih, G. Zweig, [*Linguistic Regularities in Continuous Space Word Representations*](https://aclanthology.org/N13-1090/), NAACL 2013 (the king, man, woman, queen example).
*   N. Reimers, I. Gurevych, [*Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks*](https://arxiv.org/abs/1908.10084), EMNLP 2019.
*   N. Reimers, I. Gurevych, [*Making Monolingual Sentence Embeddings Multilingual using Knowledge Distillation*](https://arxiv.org/abs/2004.09813), EMNLP 2020.
*   [`sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2`](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2), model card.
*   Yu. A. Malkov, D. A. Yashunin, [*Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs*](https://arxiv.org/abs/1603.09320), IEEE TPAMI (online 2018).
*   Chroma, [configuring a collection](https://docs.trychroma.com/docs/collections/configure) (`l2`, `cosine`, `ip` distances).
*   N. Thakur et al., [*BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*](https://arxiv.org/abs/2104.08663), NeurIPS 2021 Datasets and Benchmarks.
*   N. Muennighoff et al., [*MTEB: Massive Text Embedding Benchmark*](https://arxiv.org/abs/2210.07316), EACL 2023 (to compare embedding models).
*   [hass-mcp: the vector index](https://mmornati.github.io/hass-mcp/home-search/).
