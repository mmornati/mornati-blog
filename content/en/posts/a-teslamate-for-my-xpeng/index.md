---
title: "A TeslaMate for my XPENG: what my drives really say"
categories:
- smart-home
tags:
- xpeng
- electric-car
- home-assistant
- ev-charging
- battery
- energy
- grafana
- self-hosting
- privacy
- ai
date: '2027-02-17T09:00:00+01:00'
draft: false
slug: a-teslamate-for-my-xpeng
translationKey: xpeng-teslamate
cover: cover.jpg
showHero: true
keyfigure: '20.5 kWh/100 km below 5 °C, 15.2 above 20 °C'
description: "A TeslaMate-style dashboard for my XPENG G6, in Home Assistant. Consumption by temperature and by speed, five fast charges compared, the cost of 100 km at home, the state of the battery after 35,000 km, and my driving measured every second. With the gaps in the data, and what it says about me."
summary: "The cold adds a third to the consumption of my everyday drives. Between 30 and 100 km/h, speed changes almost nothing; at 120, it does. A battery at 9 °C still charges from 10 to 80% in 24 minutes. After 35,000 km, it has kept 99% of its health. My numbers, how they are computed, the ones I do not have, and why I am not showing my map."
mastodon: |-
  I wanted a TeslaMate for my XPENG G6, so I built the dashboard in Home Assistant. Below 5 °C my everyday drives use a third more than in mild weather. From 30 to 100 km/h the speed changes almost nothing, then the air takes over. The battery still reports 99% health after 35,000 km. With the gaps in my data, and why I don't show my map.

  #XPENG #EV #HomeAssistant #TeslaMate
---

On Monday I explained [how I get my XPENG's data](/getting-your-xpeng-data-three-ways/): a dongle, the cloud behind the app and the official export. Here is what I made of it, and above all what I learned.

One thing before we start. The car has done 35,000 km, but **my logbook details only about 7,000 of them**: 297 drives, 82 of them approximate. Before September, the dongle stayed unplugged for whole months, and all that is left is the odometer, so an estimate. The numbers below come from kilometres that were really measured, up to 28 December 2026.

## The dashboard

![Two cards of my dashboard: 19,810 km over 12 months with measured and estimated months, and the consumption by temperature and by speed](/images/xpeng-teslamate/ha-overview.png)

*My real cards, with my real numbers. They only exist in French: I wrote them for my home. Dark blue is measured ("relevés"), light blue is estimated ("estimés").*

Everything is in Home Assistant, in a dashboard with seven tabs: the car, the history, the charges, the statistics, the places, the driving and the maintenance. I care about those two shades of blue: a chart that hides its gaps is lying.

Behind it, the measurements are in VictoriaMetrics. My Home Assistant forgets the details after about ten days; the database keeps them for ten years. **The logbook itself is never frozen.** It is recomputed from the measurements. A drive that arrives late takes its place, in the right month and with the right consumption. Importing XPENG's first export added 75 drives in one go.

## The cold

![Consumption by temperature: 20.5 kWh/100 km below 5 °C, 15.2 above 20 °C](/images/xpeng-teslamate/temperature-en.png)

Below 5 °C, my G6 uses **a third more** than between 15 and 20 °C. These are the short everyday drives, heating included.

The first version of this chart was wrong. It mixed all the drives, and the 10 to 15 °C bar went up to 18.5 instead of 16.2. The weather had nothing to do with it: a few long motorway drives happened to fall on those days. So I kept only the drives averaging under 70 km/h. An average can be exact and still tell you nonsense.

Two caveats: the temperature is the one at my house, not on the road, and the two bars on the right stand for only 17 drives. To be redone in spring.

## Speed

XPENG's export has one row per second. So the question can be asked differently: at this very moment, at this speed, how much is it using?

![Consumption by speed: around 16 to 18 kWh/100 km between 30 and 100 km/h, 25.9 between 120 and 130](/images/xpeng-teslamate/speed-en.png)

You would imagine a curve that rises with speed. **From 30 to 100 km/h, it is almost flat.** Then the air takes over: 21.4 from 100 km/h, 25.9 between 120 and 130. And below 30 km/h, it uses more than at 90. The heating runs just the same, but you cover less ground.

With the 86 kWh I measure in the battery, that would make about 330 km of motorway in December, from 100 to 0%, and more than 500 on ordinary roads. Nobody drives from 100 to 0%, but the gap is useful to know before leaving.

Another surprise was the braking. Over that month, regeneration gave back 4 kWh per 100 km. Without it, I would have used 24 instead of 20.

## Fast charging

![Power of five fast charges by battery level: the best one reaches 204 kW and goes from 10 to 80% in 24 minutes](/images/xpeng-teslamate/charge-en.png)

In one month, five real fast charges, always with a cold battery, between 7 and 11 °C when plugged in. The best one climbed to **204 kW, and went from 10 to 80% in 24 minutes**.

Two things to remember:

*   **The charger matters as much as the car.** The almost flat lines, around 95 and 140 kW, look like the limit of the charger. From 20 to 80%, the same car took 19 minutes on one and 34 on another.
*   **After 80%, it is no longer worth it.** Whatever the charger, the power drops to around 80 kW, then 60.

The export also corrected my logbook. It was missing charges made away from home, because the dongle had not seen everything.

## The cost

At home, 100 km cost me about **€3 at the off-peak rate**, and €3.50 at the average price I really paid. Charging losses are included: about 95% of what the wallbox delivers reaches the battery.

Half of the story is missing. My 14 charges away from home are in the logbook, but without their price: none of my sources knows it, so it has to be typed in. Until that is done, I have no overall cost, and I would rather say so than make one up.

## The battery

This is the big question with an electric car. After 35,000 km:

| Measurement | Value |
|---|---:|
| Health reported by the car | 99% |
| Capacity I compute, over 16 charges | 86.3 kWh out of 87.2 |
| Loss while parked | 0.65% per day |

The first two rows come from two different calculations and say the same thing. That is reassuring, but it is a little early to conclude. Geotab, over thousands of cars, measures an average loss of [2.3% per year](https://www.geotab.com/press-release/ev-battery-health-degradation-fast-charging-study/). What will count is the same measurement three years from now.

## My driving, without a grade

![The driving tab: 92% of the time gentle, and every second of driving placed by acceleration, braking and cornering](/images/xpeng-teslamate/ha-driving.png)

*"Accélère" is accelerating, "ralentit" is slowing down, "virage" is a bend.*

This one is a bit of a gadget, and I own it. Every second of driving is placed on a target: up, I accelerate; down, I slow down; to the sides, I turn. The darker it is, the more time I spend there.

The verdict: 92% of the time gentle, and **93% of the slowing down without touching the brake pedal**. No score, no medal: just measurements.

## The map

![A demonstration map with an invented route between Nantes and Quimper](/images/xpeng-teslamate/ha-map.png)

*The map is the real one, the route is invented.*

With the position read from the cloud, every drive is drawn on a map, and a logbook of distances becomes a logbook of journeys. I am not showing mine. Blurring them would not be enough: even from far away, you only need to see where all the lines meet.

## When the car speaks up

You have to remember to open a dashboard. An alert comes by itself:

*   a tyre under the recommended pressure, measured **cold**, because a warm tyre always looks well inflated;
*   the car left unlocked or open;
*   a charge that stopped before the end;
*   in the evening, a reminder to plug it in if the level is low.

## What this data says about me

With a few weeks of measurements, you know what time I leave, when the house is empty, where I often go and how I brake. A burglar, an insurer or an employer would know what to do with it.

I chose to keep it at home. But **XPENG has it too**: the export proves it, since it comes from their servers, with 30 days of every press on the pedal. Other manufacturers are probably no different. Asking for your export is also a way to see what you give away. The car also sends much heavier data: I asked XPENG what it was, and I will share their answer on Friday.

## What I do not know yet

*   **A full summer.** My measurements are mostly from autumn and winter.
*   **The real overall cost**, with public chargers.
*   **The other XPENGs.** Everything comes from a single G6.

My Home Assistant dashboard is too tied to my house to be published as it is. But the three Grafana dashboards that come with [xpeng-bridge](https://mmornati.github.io/xpeng-bridge/) give you the essentials, the drives, the charges and the car, from the official export alone.

And if you keep only one thing from all this: going from 120 to 100 km/h saves one kWh in six, without touching a single setting.

## How it was made

The cards, the logbook and the alerts were written with Claude Code, like xpeng-bridge. The charts in this article were computed separately, from XPENG's file. For the screenshots, the real cards were displayed with a copy of the logbook emptied of all its places.
