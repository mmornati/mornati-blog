---
title: "Is a Solar Battery Worth It in 2026?"
url: https://blog.mornati.net/is-a-solar-battery-worth-it-in-2026/
author: Marco Mornati
date: 2026-03-22
language: en
description: "How to simulate the return on a solar battery: a technical analysis with VictoriaMetrics and Home Assistant on a 6 kWp installation in France."
tags: ["home-assistant","solar-panels","solar-energy"]
translations:
  it: https://blog.mornati.net/it/una-batteria-solare-conviene-nel-2026.md
  fr: https://blog.mornati.net/fr/une-batterie-solaire-est-elle-rentable-en-2026.md
---

# Is a Solar Battery Worth It in 2026?

In early 2026, the question for anyone with solar panels has changed. It is no longer only how many panels fit on the roof, but how much of that energy you can really keep for yourself. With electricity prices still climbing in France, I decided to analyze the numbers of my own **6 kWp** installation, to see if a home battery is finally a rational investment.

I live in the **north of France**, so my challenge is double: less sun than in the south, and a winter heating (with a heat pump) that uses a lot of energy.

In this post I share the results of an analysis of a year and a half of production, and I explain the simulation. It includes the real data of my last EDF OA invoice (the French feed-in contract), and with it **the income you lose by not selling**.

## The energy landscape in 2026: the weight of the contract

The feed-in tariffs have changed a lot. For my installation the conditions are excellent, which, paradoxically, changes the return on a battery:

* **Purchase cost (grid):** ~€0.208/kWh (peak) / ~€0.164/kWh (off-peak)
* **Feed-in tariff (my contract):** **€0.1301/kWh** (up to 9,600 kWh/year)
* **Feed-in tariff (new contracts in 2026):** **€0.0400/kWh**

The calculation is based on the net saving: if I store 1 kWh to avoid buying it at €0.20, but I could have sold it at €0.13, my **real gain is only €0.07**.

## Why daily averages are misleading

Many online simulators use daily averages. **That is a mistake.** To understand the return on a battery, you need **hourly data**. An average can say that you produced 15 kWh and consumed 15 kWh. But if the production is at noon and the consumption at midnight, without a battery you buy 100% of your night energy.

### My consumption profile (real data)

To understand what a battery can bring, you first have to separate the base consumption of the house from the big loads. In my case there are two: the **heat pump** in winter, and charging the **electric car**.

The analysis of a full year shows a huge difference between seasons, made worse by the heating:

| Season | Night (23:00-07:00) | Day (07:00-23:00) | Daily total |
| --- | --- | --- | --- |
| **Winter (with heat pump)** | **18.7 kWh** | ~12.3 kWh | **~31 kWh** |
| **Summer** | **7.9 kWh** | ~4.1 kWh | **~12 kWh** |

#### The impact of the electric car

This is where averages become a trap. Over the year I did **132 charging sessions**, for a total of **2,454 kWh**. A typical charge can go up to **60 kWh** in a single night.

If you include these charges in the night average, you get **17.1 kWh/night**. But in reality:

* **70% of the nights** (no car charging), my consumption is moderate.
* **30% of the nights**, it explodes to charge the car.

This point is crucial: charging an electric car at night already happens at the **off-peak price (€0.1637)**. Using a battery to charge a car would mean storing electricity (with a 10% loss) to use it at the same price... financially, a zero-sum operation.

The overall result is clear: in the north, **winter brings nothing**. My heat pump uses everything. In **summer**, instead, the surplus is massive. On my last invoice, I sent **2,431 kWh** to the grid, for **€316.27** of income (without the installation grant).

## ROI analysis: the impact of the feed-in tariff

Here is the simulation, comparing my current contract with one signed today.

### Scenario A: my contract (€0.1301/kWh)

Here, each stored kWh is a kWh "lost" for a sale at a high price.

| Battery size | Total cost | Grid savings | Lost feed-in income | **Net saving** | **Payback** |
| --- | --- | --- | --- | --- | --- |
| 5 kWh | €3,400 | €282 | €176 | **€106** | 32 years |
| 10 kWh | €4,800 | €564 | €352 | **€212** | 23 years |
| 15 kWh | €6,200 | €845 | €528 | **€317** | **20 years** |

**Verdict:** with such a high feed-in tariff, the battery is **absolutely not worth it** financially. It would take 20 years to pay for itself, well beyond its probable life.

### Scenario B: new installation in 2026 (€0.0400/kWh)

For a new buyer, the low price of the surplus changes everything.

| Battery size | Total cost | Grid savings | Lost feed-in income | **Net saving** | **Payback** |
| --- | --- | --- | --- | --- | --- |
| 5 kWh | €3,400 | €282 | €54 | **€228** | 15 years |
| 10 kWh | €4,800 | €564 | €109 | **€455** | **10 years** |
| 15 kWh | €6,200 | €845 | €164 | **€681** | **9 years** |

**Verdict:** with a new contract, **a 10-15 kWh battery pays for itself** in 9 to 10 years, which is about the manufacturers' warranty period.

## Technical focus: how I checked these numbers

I built an analysis pipeline to "replay" the last year and a half, simulating the addition of a battery.

1. **Long-term storage:** I use **VictoriaMetrics** to store the data of my APSystems ECU and my Linky meter.
2. **Extraction:** a Python script (`collect_data.py`) gets the data in chunks of 31 days, to avoid timeouts.
3. **Simulation:** the `battery_simulator.py` script calculates the state of charge (**SoC**) hour by hour, with an efficiency of 90%.

```python
# Extract of the simulation logic
for hour in data:
    net_power = production - consumption
    if net_power > 0:
        # Charge the battery with the surplus (lost sale at €0.1301)
        current_soc += min(net_power, capacity - current_soc) * 0.90
    else:
        # Discharge to avoid buying from the grid at €0.208
        current_soc -= min(abs(net_power), current_soc)
```

## Conclusion: should you do it?

The analysis is clear:

1. **If you have an old contract (around €0.13/kWh):** financially, **don't do it**. Selling your surplus earns more than using it through an expensive battery.
2. **If you start today (€0.04/kWh):** the battery is **essential** to get the most out of your investment.
3. **About the grant:** in France, self-consumption with the sale of the surplus gives you a grant (**€1,380** in my case). It helps to pay for the installation, but it doesn't change the logic of the battery.

In 2026, choosing a battery is a question of **contract** as much as of technology.

You can find the scripts and the data on my GitHub: [ha-energy-analysis](https://github.com/mmornati/ha-energy-analysis).
