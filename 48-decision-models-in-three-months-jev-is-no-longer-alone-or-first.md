---
title: "48 Decision Models in Three Months: Jev Is No Longer Alone, and No Longer First"
url: https://blog.mornati.net/48-decision-models-in-three-months-jev-is-no-longer-alone-or-first/
author: Marco Mornati
date: 2026-12-12
language: en
description: "In September, Jev was the only \"System One\" decision model on OpenRouter. On 12 December, the catalogue lists 48 of them, from 18 vendors, including Google, OpenAI, Microsoft, Perplexity and Cloudflare. I ran 25 of them through the system-one-router benchmark, on the same 80 prompts as from the start, with new baselines. What each vendor publishes about its model, what the independent leaderboards say, and what a bench that hasn't moved in three months measures."
tags: ["ai","llm","ai-routing","openrouter","jev","liquidai","perplexity","benchmark","decision-models"]
translations:
  it: https://blog.mornati.net/it/48-modelli-di-decisione-in-tre-mesi-jev-non-e-piu-solo-ne-primo.md
  fr: https://blog.mornati.net/fr/48-modeles-de-decision-en-trois-mois-jev-nest-plus-seul-ni-premier.md
---

# 48 Decision Models in Three Months: Jev Is No Longer Alone, and No Longer First

Since September, I have been running the same 80 prompts through every new "System One" decision model. The prompts haven't changed, and neither have their labels. It's a ruler: it's not very long, it's not perfect, but it stayed the same while everything moved around it.

And a lot moved. When I wrote [the first post](https://blog.mornati.net/system-one-router-picking-the-right-llm-for-every-prompt/), TypeSafe's Jev was the only model of this kind on OpenRouter. On 12 December, OpenRouter's public API lists **48 of them, from 18 vendors**. In the list: Google, OpenAI, Microsoft, Perplexity, Cloudflare, Liquid AI, Baseten, Upstage. People talk about it much less than about frontier model releases, and yet I don't remember a category that filled up this fast.

So I opened a Claude Code session on the [system-one-router](https://github.com/mmornati/system-one-router) repository with a short instruction: *do a market research on what is worth adding to the project, and propose a plan*. The plan came back with three work items. I answered *"run everything in order"*. The result is in [mmornati/system-one-router#16](https://github.com/mmornati/system-one-router/pull/16): 25 hosted decision models measured next to Jev, new baselines in the bench, and an updated model pool.

This is the eighth post of the series. If you're arriving here:

1.  [system-one-router](https://blog.mornati.net/system-one-router-picking-the-right-llm-for-every-prompt/): a Go gateway that asks a decision model four typed questions about each prompt (topic, complexity, risk, private data) and picks the cheapest LLM able to answer it, with an 80-prompt benchmark;
2.  [Jev in Home Assistant](https://blog.mornati.net/jev-home-assistant-letting-a-decision-model-judge-my-automations/) and its [follow-up](https://blog.mornati.net/jev-home-assistant-history-feedback-and-the-local-model-question/);
3.  [Laya vs Jev, ten days later](https://blog.mornati.net/laya-vs-jev-ten-days-later-fine-tuning-on-a-macbook/);
4.  [Clef-flash vs Jev](https://blog.mornati.net/clef-flash-vs-jev-cloudflare-decision-model-on-a-macbook/);
5.  [Laya 0.4.2 and VegaML](https://blog.mornati.net/laya-0-4-2-and-vegaml-a-physics-engine-decision-model-on-a-macbook/);
6.  [Jev 1.14 and Kev-4B](https://blog.mornati.net/jev-1-14-and-kev-4b-a-better-classifier-and-the-closest-open-model/);
7.  [LiquidAI d1, Olala and Kev-4B in 4-bit](https://blog.mornati.net/d1-olala-and-kev-4b-4-bit-can-a-chat-model-be-a-system-one/).

> **The results page is updated.** The December runs are on [**/system-one-benchmark/**](https://blog.mornati.net/system-one-benchmark/), in a separate tab.

> **What can be compared with the previous posts, and what can't.** The prompts and the labels are the same: accuracy on topic, complexity and risk compares directly with September. The percentage of "routes identical to gold" and the costs don't: the model pool changed in this PR. On the same prompts, Jev 1.13 goes from 72% to 61% of gold routes, only because the models behind the router and their prices are no longer the same.

## Three months of market, in dates

The dates below come from the listing dates in OpenRouter's public API (`/api/v1/models?output_modalities=decisions`), read on 12 December, and from the vendors' announcements when I found them.

| Date | What arrives |
| --- | --- |
| 15 September | TypeSafe releases Jev in early access |
| 18 September | `typesafe/jev-1.13`, the first decision model listed on OpenRouter |
| 25 to 30 September | The first others: Kev-4B, Respan, Upstage Solar Decide, Together |
| 1 October | Cloudflare [Clef and Clef-flash](https://blog.cloudflare.com/clef-decision-models/), under Apache-2.0 |
| 6 October | `openai/gpt-6-luna-decisions` |
| 10 October | `microsoft/microsoft-decision-1` |
| 14 and 15 October | Perplexity's Deciders, then Jev 1.14 |
| 16 October | Liquid AI `d1-ultra` |
| 22 to 29 October | Baseten: Elephant, Mammoth, Joey |
| 11 November | Google [Gemini Decision 1](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) |
| 12 and 13 November | Perplexity Decider v1.3, HeyGen Decision 1 |
| 16 and 17 November | Liquid d1.2, Microsoft-Decision-1.1 |
| 20 November | Baseten Bison and Groundhog |
| 1 December | `liquid/d1.3-ultra` |
| 11 December | Cloudflare Clef 2 |

![Number of entries and vendors in OpenRouter's decision model catalogue, from late September to 12 December 2026](https://blog.mornati.net/48-decision-models-in-three-months-jev-is-no-longer-alone-or-first/catalogue.png "OpenRouter's 'decisions' catalogue, rebuilt from the listing dates. Models removed since then don't appear: these are minimums.")

The count, rebuilt from these dates: **8 entries from 5 vendors** at the end of September, 26 from 12 vendors on 16 October, 32 from 13 at the end of October, **48 from 18** on 12 December. The number includes the `~latest` aliases, the `:free` variants and one extraction model (Cloudflare's Clairic). On the day of the run, 11 December, the session counted 45.

And that's only the hosted part. A [community list](https://github.com/AnotiaWang/awesome-decision-models) tracks about fifty open-weight models on its side.

Another sign: routing itself adopted the idea. OpenRouter [announced on 6 November](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) new Auto and Auto Code routers built on a fast decision model, with an announced cost 74% lower than Opus 5.5 at a comparable score on five benchmarks. It's a vendor number, with no public data to check it. vLLM Semantic Router made the same choice in its [version 0.5](https://vllm.ai/blog/2026-12-02-v0.5-vllm-sr-ariadne-release) of 2 December.

## Am I allowed to publish these numbers?

Before going further, a check I should have done in September.

While preparing this post, I came across [an analysis](https://wunderlandmedia.com/typesafe-ai-jev-terms-of-service-gdpr) of TypeSafe's contract dated 18 September. It quotes a clause 2.3(f) of the Master Customer Agreement: the customer must not *"publish benchmarks or performance information about the Services"*. [Another article](https://darkfactory.dev/news/2026-09-19-extra/story-2) of 19 September quotes the same clause, in the version of the contract dated 27 August.

Publishing benchmarks of Jev is more or less all this series does. So I read the [current contract](https://typesafe.ai/legal/mca) in full, on 12 December. It's dated 23 September 2026, and **that clause is no longer in it**. Clause 2.3(f) is now *"interfere with the operation of the Services"*. The word "benchmark" doesn't appear anywhere in the contract, nor in the [acceptable use policy](https://typesafe.ai/legal/acceptable-use-policy). Several secondary sources say the clause was removed on 19 September, a few days after the launch. I didn't find an announcement from TypeSafe about it.

What remains, and what matters for this project, is clause 2.3(b): no distillation, no training of a model to imitate Jev's outputs, no development of a competing product from the service. That's the reason I don't use Jev's answers as labels to train a local model. Two clarifications: I call Jev through OpenRouter, not with a TypeSafe account, and I'm not a lawyer. If you publish your own measurements, read the version of the contract that applies to you.

## What the bench gained before measuring

The market research surfaced two independent papers that made me change the bench before running a single model.

The first one, ["Dynamic LLM Routers are Often Misguided"](https://arxiv.org/abs/2610.02762) (October 2026), analyses six commercial routers in 14 configurations. Its conclusion: none does better than a router that picks at random between two well-chosen models, at equal cost. The second one, an [evaluation of four open source routers](https://arxiv.org/abs/2608.14641) (July 2026), finds that an "always the middle tier" baseline matches the best router on three benchmarks out of four, and recommends adding these baselines to every router evaluation.

Both papers are about the previous generation of routers, not about the ones that use a decision model. But the question applies to my bench: was my "72% of gold routes" measuring the decision model, or simply the choice of the pool? So the bench gained:

*   **The "adequate model".** The share of prompts sent to a model that reaches the quality level the labels ask for. "Route = gold route" only counts the exact model. A model pricier than gold is waste, but it's adequate.
*   **Baselines.** "Always X" sends every prompt to the same model. "Shuffled" keeps a provider's distribution of models, but hands it out to the prompts at random (average of 2,000 draws).
*   **A fitted temperature per model**, the one that minimises the log-loss on topic. It's the trick of the previous posts, now computed by the bench.
*   **Option order.** Each prompt is asked a second time with the topic options in reverse order, and the report says how often the answer stays the same.
*   **A second set of prompts.** 138 new prompts, in the same format. Their labels are a first draft that nobody else has reviewed: it's a check of the ranking, not a reference.

## The pool changed too

The second work item was about the models that *answer*, the ones behind the router.

| Before | Now | Why |
| --- | --- | --- |
| `deepseek/deepseek-v4.1-flash` | `deepseek/deepseek-v4.1-flash-1017` | Newer version |
| `openai/gpt-5.6-luna` ($0.20 / $1.20) | `openai/gpt-6-luna` ($0.10 / $0.50) | The successor, at half the price |
| `anthropic/claude-sonnet-5` | `anthropic/claude-sonnet-5.5` (still $2 / $10) | The successor. Its reasoning can't be turned off |
| Reasoning effort `low` at minimum | `none` at complexity 0 | See the measurement below |

Two mistakes in my cost model were fixed along the way.

The first one: `qwen/qwen3.7-flash` only costs $0.03 / $0.13 per million tokens under 32,000 prompt tokens. Above that, it's $0.10 / $0.40, and $0.20 / $0.80 from 256,000. My configuration file only knew the first tier.

The second one is more interesting. The list price says little about what a cheap model really costs on a trivial prompt, because it reasons before answering. Eight trivial prompts, measured with a small script:

| Model | Effort | Output tokens | of which reasoning | Cost per 1,000 prompts |
| --- | --- | --- | --- | --- |
| `qwen/qwen3.7-flash` | low | 685 | 562 | $0.090 |
| `qwen/qwen3.7-flash` | none | 80 | 0 | **$0.011** |
| `deepseek/deepseek-v4.1-flash-1017` | low | 152 | 88 | $0.068 |
| `deepseek/deepseek-v4.1-flash-1017` | none | 92 | 0 | $0.044 |
| `openai/gpt-6-luna` | low / none | 39 / 39 | 0 / 0 | $0.022 |

At the `low` effort the gateway was sending until now, Qwen 3.7 Flash, the cheapest model of my pool on paper, was **the most expensive of the five** on a "hello": 562 reasoning tokens for 80 answer tokens. The gateway now sends `none` when complexity is 0. Sonnet 5.5 and Opus 5.5 reject `none` with an HTTP 400 error, so they keep `low` as their minimum.

### A correction about DeepSeek

The PR write-up says that "DeepSeek's price went up the next day". That's wrong, and the mistake is mine: I hadn't checked it before merging.

What changed between 11 and 12 December is the price *displayed by OpenRouter* for this model: from $0.045 / $0.25 to $0.15 / $0.60 per million tokens. The first price was the one of a third-party host. The second is DeepSeek's own rate, as it appears on its [pricing page](https://api-docs.deepseek.com/quick_start/pricing): $0.15 / $0.60 off-peak, double during peak hours (from 01:00 to 04:00 and from 06:00 to 10:00 UTC, Monday to Friday). These peak hours have existed since August.

It changes nothing in the tables, which all use the prices of 11 December. But it changes the lesson: the price of a model on an aggregator depends on the host serving it that day, and **a price can now depend on the time of day**. My gateway reads the base price at startup. It doesn't apply hourly rates yet.

## The results: 25 hosted models next to Jev

80 prompts, the new pool, each model with its fitted temperature. Here is the top of the table, sorted by gold routes. The 26 rows, with ECE, latency and the option-order test, are in [docs/benchmark.md](https://github.com/mmornati/system-one-router/blob/main/docs/benchmark.md) and on the [results page](https://blog.mornati.net/system-one-benchmark/).

| Model | Topic | Complexity | Risk | Route = gold route | Adequate (shuffled) | Cheaper / pricier than gold | Estimated model cost | $ per 1,000 decisions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `liquid/d1.3-ultra`, T = 0.33 | **95%** | **76%** | **82%** | **65%** | 86% (65%) | 11 / 17 | $1.10 | $0.022 |
| `upstage/solar-decide-flash`, T = 1.25 | 82% | 66% | 60% | 64% | 81% (62%) | 16 / 13 | $1.13 | $0.112 |
| **Jev 1.14** | 88% | 69% | 65% | 62% | 96% (69%) | 4 / 26 | $1.46 | $0.038 |
| `pplx-decider-latest`, T = 0.65 | 90% | 74% | 75% | 62% | **99%** (72%) | 1 / 29 | $1.48 | $0.012 |
| `baseten/mammoth-1`, T = 0.66 | 91% | 68% | 76% | 60% | 94% (69%) | 5 / 27 | $1.41 | $0.070 |
| `pplx-decider-flash-v1.3:free`, T = 0.72 | 89% | 69% | **82%** | 59% | 89% (68%) | 8 / 25 | $1.17 | **$0** |
| `baseten/joey-1`, T = 0.60 | 90% | 62% | 62% | 57% | 91% (70%) | 7 / 27 | $1.25 | $0.007 |
| `liquid/d1.2`, T = 0.51 | **95%** | 71% | 74% | 57% | 90% (68%) | 8 / 26 | $1.24 | $0.010 |
| `microsoft/microsoft-decision-1.1` | 89% | 66% | 74% | 56% | 91% (69%) | 7 / 28 | $1.29 | $0.023 |
| `openai/gpt-6-luna-decisions`, T = 0.74 | 84% | 61% | 81% | 56% | 84% (64%) | 14 / 21 | $0.95 | $0.088 |
| `cloudflare/clef-flash`, T = 0.58 | 88% | 64% | 78% | 54% | 94% (71%) | 5 / 32 | $1.39 | $0.032 |

The baselines, on the same prompts, with no decision model at all. The gold route costs $1.16 and it's 100% adequate by definition.

| Always | Adequate | Estimated cost |
| --- | --- | --- |
| `deepseek-v4.1-flash-1017` | 52% | $0.03 |
| `gpt-6-luna` | 65% | $0.06 |
| `claude-sonnet-5.5` | 88% | $1.15 |
| `claude-opus-5.5` | 100% | $2.29 |

What I read in it:

*   **Jev is no longer alone, and no longer first.** `liquid/d1.3-ultra` is ahead of Jev 1.14 on topic, complexity, risk and gold routes. On the second set of prompts, it stays ahead on complexity, risk and routes (67% against 60%). And a decision costs about half: both models show the same list price, $0.042 per million input tokens, but the measured bill is not the same.
*   **It needs its temperature.** As shipped, d1.3-ultra is confident on only 48% of its answers and falls to 44% of gold routes. With T = 0.33, it goes to 65%. It's the same story as for Kev, Clef-flash and d1-2B in the previous posts: a model that's right but shy.
*   **It under-provisions more than Jev.** 11 prompts sent to a model that's too cheap, against 4 for Jev. That's what brings its bill down, and it's also its risk.
*   **The pack is tight.** Every hosted model measured is within six points of Jev on topic (from 82% to 95%), and 18 out of 25 do better than Jev on risk. What separates them is complexity and the calibration of confidence.
*   **`pplx-decider` is the safe choice, not the cheapest.** 99% of adequate routes, a single under-provisioned prompt. On the second set, it's also the one that over-provisions the most: $3.25 for a gold route at $2.00.
*   **Free works.** `pplx-decider-flash-v1.3:free` costs nothing per decision and stays within a few points of Jev on both sets. Free routes have a rate limit: the free non-flash variant answered HTTP 429 on 34 of the 80 prompts.
*   **Option order matters little.** Between 94% and 100% of identical answers for most of them. A bit less for `solar-decide-flash` (86%), `scaledown/classify-1` (88%), `span-02` and `kev-4b` (90%).

Three models couldn't be measured. `google/gemini-decision-1` answered HTTP 404: my account's data policy doesn't allow any of its endpoints. `morph/reflex` answered 424, and `togethercomputer/tev1-4b-experimental` wasn't served.

## What each vendor publishes, next to what I measured

I wanted to know what each vendor says about its model, and whether my small bench tells the same story. The "vendor" numbers below are reported by their authors, on their own test sets. I quote them, I didn't reproduce them.

### Liquid AI: d1.3-ultra and d1.2

Liquid doesn't publish the size, the base model or the weights of d1.3-ultra, and I didn't find an announcement specific to this version. For d1.2, [its post of 16 November](https://www.liquid.ai/blog/d1-2) gives a calibration error measured on 13 benchmarks and 22,505 questions: 0.8 points for d1.2-ultra, 1.2 for d1.2, 2.7 for Jev 1.14, 3.7 for Perplexity's Decider v1.3, 7.2 for GPT-6 Luna.

On the independent side, [Artificial Analysis](https://artificialanalysis.ai/decision-models/d1-3-ultra) gives it 76 on its Decision Index, third of 30 models, at 191 ms per task. And Vals AI's [ClaimBench](https://www.vals.ai/benchmarks/claimbench) (claim verification on financial reports) ranks it second of 33, at 99.85%.

On my bench: first. The three sources agree.

The open family, which I tested [in the previous post](https://blog.mornati.net/d1-olala-and-kev-4b-4-bit-can-a-chat-model-be-a-system-one/), stays under the LFM Open License, which limits commercial use to organisations under $10M in annual revenue.

### Perplexity: Decider v1.3 and Flash

[Perplexity's post](https://www.perplexity.ai/hub/blog/perplexity-decider) is the most detailed of the lot. Decider v1.3 is built on Qwen3.8-27B, and Flash is distilled from it onto Qwen3.5-4B. Perplexity announces 91.6% average accuracy on 63 classification tasks, 6.54 points above its own production classifiers. And a number that interests me for routing: when the options are reordered and renamed, Decider v1.3 changes its answer on 0.27% of the questions, against 2.69 to 4.84% for Jev 1.14.

On my bench, the option-order test doesn't show that gap: 94% of identical topics for `pplx-decider-latest`, 96% for Jev. My test is smaller (80 prompts, a single transformation), so I can neither confirm nor contradict.

The post says both models are available on Hugging Face under the Apache license. The [model card](https://huggingface.co/perplexity-ai/pplx-decider-flash-v1.3) does show `apache-2.0`, but states that the repository is private and asks for a token with access. I didn't try to download it.

### Upstage: Solar Decide Flash

It's the surprise of my table: second on gold routes. And it's the model on which the sources disagree the most. Upstage publishes no benchmark. On ClaimBench, it's 32nd of 33, at 82.45%.

The explanation is in the columns next to it. On my bench too, it's one of the least accurate: 82% on topic, 60% on risk. It comes second on routes because it picks cheap: 16 under-provisioned prompts, the highest of the table, and only 81% of adequate routes. "Route = gold route" counts exact models, and a router that aims low often lands right on easy prompts. That's exactly why the "adequate" column exists now.

### Microsoft, OpenAI, Google

**Microsoft-Decision-1.1** announces a score of 68 on the Artificial Analysis index, which the index confirms. Its documentation warns that scores move with the wording and the order of the options. On my prompts, it's one of the five models at 100% of identical topics when the order is reversed.

**OpenAI** serves GPT-6 Luna through a Decisions API and publishes no quality or calibration number. Artificial Analysis gives it 60. On my bench: 84% on topic, 61% on complexity, but 81% on risk, among the best.

**Google** announces for Gemini Decision 1 a latency of 150 to 250 ms end to end, $0.10 per million input tokens, and the lowest calibration error on its own suite. I couldn't measure it.

### Baseten, Cloudflare, Nace, HeyGen

**Baseten** has five models, all open-weight, on Qwen and Gemma 4 bases. The [bison-1 card](https://huggingface.co/baselabs/bison-1) announces 76 on the Artificial Analysis index and presents it as the best calibrated model of that index (Brier score of 0.14). On my bench, the five are between 50% and 60% of gold routes. The smallest, `joey-1` (2B), gets 90% on topic for $0.007 per 1,000 decisions.

**Cloudflare** publishes no calibration number for the Clef family. Yet `clef-flash` is the one with **the best calibration of my table** (ECE of 0.030 with its temperature). In October, I had [run it locally](https://blog.mornati.net/clef-flash-vs-jev-cloudflare-decision-model-on-a-macbook/) at 4 seconds per decision. Hosted: 355 ms.

**Nace.AI** publishes a [technical report](https://arxiv.org/abs/2611.07854) that announces an ECE of 1.40% for Drex Max. On my bench, it's one of the three models at 99% of adequate routes, but also one of the slowest (882 ms).

**HeyGen** announces [the best ECE of five models](https://www.heygen.com/research/heygen-decision-1) for its Turbo version (0.0155). On my bench, 0.038: good, not the best.

You may have noticed something. Liquid, Google, Baseten, Nace and HeyGen each announce the best calibration, each on its own test suite. They can't all be right at the same time. It's the best reason I know to keep a bench of your own.

## The neutral leaderboard exists, and it tells the same story

There is now an independent leaderboard: the [Artificial Analysis Decision Index](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index). It combines six evaluations, one of them on symmetry (the answer must stay the same when the question is rephrased), and its score is accuracy minus the Brier score: a model has to be right *and* know when it is.

In its first version, on 13 October, Jev 1.13 was at the top of 11 models. Today, the index covers 30 models and the top of the displayed ranking is:

| Model | Score |
| --- | --- |
| GLiDE v1.3 (Fastino) | 79 |
| SubQ Snap 1.3 (Subquadratic) | 77 |
| d1.3-ultra (Liquid AI) | 76 |
| Bison 31B (Baseten) | 76 |
| Decider v1.3 (Perplexity) | 70 |
| Microsoft-Decision-1.1 | 68 |
| Jev 1.14, Gemini Decision 1 | 66 |
| GPT-6 Luna (Decisions) | 60 |

The index's method changed between the two dates, so the October and December scores don't compare. The ranking does: Jev went from first to the second half of the table.

My bench doesn't measure the same thing. The index asks general questions, mine asks four routing questions on developer prompts, in several languages. Yet both say the same thing about the order: d1.3-ultra ahead, Decider and Microsoft above Jev, GPT-6 Luna behind. When an 80-prompt bench made at home and a professional index agree, I trust both a little more.

One point to keep in mind: according to Artificial Analysis, general-purpose LLMs still do better than decision models on these questions, but for a cost per task ten to a hundred times higher. Decision models don't win on intelligence. They win on price and time.

## And on a laptop?

The third work item, a shorter one: what runs locally, on the same 16 GB M4.

| | Topic | Complexity | Risk | ECE | Route = gold route | Latency p50 |
| --- | --- | --- | --- | --- | --- | --- |
| d1-Omni-2B, T = 0.65 (MPS) | **84%** | **68%** | 56% | **0.064** | **49%** | 488 ms |
| Strands Decider 2B v21 (MPS) | 81% | 51% | **66%** | 0.075 | 41% | 1,665 ms |
| GLiNER2.5-Decide English, T = 0.36 (CPU) | 75% | 45% | 25% | 0.107 | 22% | 450 ms |
| GLiNER2.5-multi-Decide, 287M (CPU) | 55% | 36% | 25% | 0.245 | 15% | **185 ms** |

*   **d1-Omni-2B** is the best local model of this round on complexity (68%, Jev: 69%), where almost all the open models fail.
*   **Strands Decider 2B**, from AWS, is the only local model that's calibrated as shipped, and it's under Apache-2.0. But four questions take 1.7 seconds on my M4, far from the 153 ms its card announces on an M3 Pro with MLX.
*   **GLiNER2.5-Decide** is a topic classifier, not a router. It rates risk at level 1 on all 80 prompts. It's small, under Apache-2.0, and it has a documented fine-tuning path: it's a base to train, not a model to use as is.
*   **Laya 0.6.0 and VegaML 0.20.8**: the same answers as in October and November. The "model-routing" heads shipped with Laya 0.6 don't transfer to my questions: they answer "frontier" on 69 prompts out of 80.

The gap between local and hosted has widened. In November, the best local model was about ten points from Jev. In December, the best hosted model moved *ahead of* Jev, and local didn't follow.

## So, does it save money?

This is the part I would have preferred not to find, and it's the most useful one.

![Estimated model cost and share of adequate routes, for the decision models and the "always X" baselines](https://blog.mornati.net/48-decision-models-in-three-months-jev-is-no-longer-alone-or-first/cost.png "Each point is one way of routing the 80 prompts. Top left is better: adequate and cheap.")

Look at the "always Sonnet 5.5" baseline: adequate on 88% of the prompts for $1.15. Jev routes for $1.46, with 96% of adequate routes. On the second set, same thing: $2.01 for the baseline, $2.71 for Jev.

In other words: against a fixed mid-tier model, **my router doesn't buy a lower bill. It buys quality on the hard prompts**, the ones that need Opus, and it pays for it by over-provisioning part of the easy prompts. The comparison with "always Opus" ($2.29) that I had been putting forward since September is true, but it's the most flattering one.

Two things qualify this finding.

First, the decisions carry real information. Every hosted model does 15 to 27 points better than its own "shuffled" baseline. If routing were only an effect of the pool, as in the audits cited above, the two columns would be close. They aren't.

Second, the bill goes down when the decision model over-provisions less. That's what d1.3-ultra does: $1.10 and $2.10 on the two sets, under the Sonnet baseline on the first one, with 86% and 88% of adequate routes. The price to pay is its 11 under-provisioned prompts.

I'm not changing the project's default model yet. One run on 80 prompts and one on 138 with unreviewed labels aren't enough for that. But Jev is no longer the obvious choice it was.

## The limits

*   80 and 138 prompts, **a single run** per model.
*   The temperatures are fitted on the 80 prompts themselves. Only the second set is out of sample.
*   The labels of the second set are a first draft, with no review by a second person.
*   The risk offset (`risk_offset: -0.3`) was tuned for Jev and it's applied to everyone.
*   Latency is measured from a single place, on a single evening.
*   Four rows of the full table were re-run on 12 December, after the account ran out of credits, with the prices of the 11th to stay on a single price grid.
*   The vendor numbers quoted here come from their pages, read on 12 December. The ones from Artificial Analysis are only published as charts.

## What I take away

1.  **A fixed ruler is worth more than a precise ruler.** My 80 prompts are not a big benchmark. But they haven't moved since September, and that's what lets me see Jev go from alone to third.
2.  **Add the baselines before congratulating yourself.** "Always the middle model" and "shuffled" take an hour to write and change how every other number reads.
3.  **Routing is real, the saving is smaller than announced.** The decisions beat chance by a wide margin. Against a fixed mid-tier model, they buy quality, not dollars.
4.  **Everyone is the best calibrated, on their own test.** Five vendors, five first places. Measure on your prompts.
5.  **The list price lies twice.** Once through hidden reasoning (Qwen at `low`), once through the host and the time of day (DeepSeek).
6.  **The market of small models moves as fast as the one of big models.** From 8 to 48 entries in ten weeks, with Google, OpenAI and Microsoft in it. People talk about it less because these models don't scare anyone.
7.  **Reread the contract, and reread it again.** The clause that forbade publishing benchmarks of Jev existed, then disappeared. The one on distillation is still there.
8.  **Check what the agent wrote before merging.** The sentence about DeepSeek in the PR was wrong, and I had let it through.

The code and the full tables are in [mmornati/system-one-router#16](https://github.com/mmornati/system-one-router/pull/16) and in [docs/benchmark.md](https://github.com/mmornati/system-one-router/blob/main/docs/benchmark.md). If you ran one of these models on your own prompts, or if you read the "always Sonnet" baseline differently, I'd really like to read it in the comments.

## How it was built

One Claude Code session on the system-one-router repository, over an evening and a night. I asked it for a market research and a plan: five agents searched in parallel (new models, new versions of the models already tested, model pool, routers and datasets), and a report came back with a plan in three priorities. I answered "run everything in order", then, along the way, "at the end, clean the machine properly". The session added the baselines and the price tiers, ran the 25 hosted models and the local models, wrote the documentation and opened the PR.

For this post, a second session read the report, the PR and the tables, looked up what each vendor publishes, then reread at the source the sensitive points: TypeSafe's contract, DeepSeek's pricing page, OpenRouter's API, the two arXiv papers and the leaderboards cited. It's the one that found the DeepSeek mistake and the story of the benchmark clause. My part: the starting question, "run everything", and "check in detail, especially for Jev".
