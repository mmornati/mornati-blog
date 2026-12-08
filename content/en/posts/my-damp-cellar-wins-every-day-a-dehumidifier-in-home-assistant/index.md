---
title: "My damp cellar wins every day: a dehumidifier, the solar surplus, and the off-peak night"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- humidity
- dehumidifier
- solar
- off-peak
- automation
- ai
- prompt
date: '2026-12-11T07:00:00.000000+00:00'
draft: false
slug: my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant
translationKey: cellar-dehumidifier
cover: cover.jpg
showHero: true
keyfigure: '−4 points every night, back by the afternoon'
description: "My cellar sits around 90 % relative humidity all year. A small dehumidifier on a smart plug was supposed to run on the solar surplus, and in winter there is almost no surplus, so it almost never ran. I gave it a second life in the off-peak night, with guardrails for a unit that stops by itself and a missed restart. A week later the data is clear: it takes four points off every night, and the cellar takes them back by the afternoon. Why I'm still publishing it, and a recipe for your AI assistant."
summary: "Two triggers for one dehumidifier: a solar surplus flag with hysteresis (export 300 W for 5 minutes to turn on, import 300 W for 10 minutes to turn off), and a night cycle in the off-peak slot, up to four hours, when the cellar is above 85 %. Stops on the end of off-peak, the maximum time, the target reached, or a plug that draws nothing (the unit stopped by itself). A week of hourly data: 92 % to 88 % every night, back to 91.5 % by the afternoon, for about 0.7 kWh a night. What it tells me about the cellar."
projects:
- home-energy
---

My cellar is 50 to 60 m², half underground, with an opening onto the crawl space that runs under the whole house and a few small windows onto light wells that collect the rain. It sits around **90 % relative humidity, all year**, and the tools stored there rust.

There is a small dehumidifier down there, on a Zigbee smart plug. It draws about 217 W when it runs, and it has no tank to empty: its water goes straight to a drain.

## The automation that (almost) never ran

The first automation was the obvious one: run the dehumidifier on free electricity. When the solar panels export more than the house uses and the cellar is above 90 %, switch it on; when the surplus ends, switch it off.

In summer, it works. In winter, there is almost no surplus, so it **almost never runs**. The cellar went from 89 % in October to 93-94 % in the second half of November.

## A surplus flag that does not flap

Before getting to winter, one part of the summer automation is worth keeping, because many other loads can use it: the surplus flag.

A naive "export > 0" flips every time a kettle starts. So the flag has **hysteresis**, on the meter's own grid reading:

*   **off → on**: the house exports at least 300 W for 5 minutes;
*   **on → off**: the house imports at least 300 W for 10 minutes;
*   in between (a small export, a small import), it keeps its state.

The off threshold is an import, on purpose: the load it switches on (the dehumidifier, 217 W) eats part of the surplus, and must not switch itself off by doing so. And a meter that stops answering makes the flag unavailable, never "surplus": an early version read a dead value as 0, decided that 0 ≥ 0, and switched loads on.

## The night cycle

Winter needed a second trigger. Electricity is cheaper in the off-peak night slot, so the dehumidifier now also runs there:

*   **Start** at the beginning of the night off-peak slot, if the cellar is above **85 %** (adjustable) and the plug is off. If it is already on (someone, or the solar automation, runs it), it is not ours and we leave it alone.
*   **Stop** at the first of: the end of the slot, the meter leaving off-peak, **four hours** (adjustable), the cellar reaching 80 % (5 points under the start), or **a plug that draws less than 10 W for 10 minutes** while on.

That last one is a safety net. Many dehumidifiers stop by themselves when their tank is full, and the plug sees it: switched on, drawing nothing. Mine drains continuously, so a full tank cannot happen, but the check stays, because a full tank is not the only way to stop: a fault, its own switch, or a power cut it does not restart from all look the same from the plug. One alert, and no new attempt that night: a dehumidifier that "runs" for four hours at 2 W is worse than one that is known to be off.

Two guardrails came from thinking about restarts (Home Assistant restarts about twenty times a week here):

*   only the night cycle switches off what it switched on, tracked by a flag that survives restarts;
*   every 15 minutes and at start, a safety net checks the flag against the end of the slot and the maximum duration, computed from the start time. A missed trigger during a restart cannot leave the dehumidifier running all day.

The package is replayed in the production Home Assistant image with a fake plug and fake sensors: **48 checks**, including a unit that stops drawing power, a restart in the middle of the cycle, the solar automation switching the plug during our cycle, and a humidity sensor that goes missing.

{{< dav file="cellar-dehumidifier-flow" caption="Two triggers, one plug, and four ways to stop. The animation plays on its own; open the player to go one step at a time." >}}

## One week of data

The night cycle started on the night of 29 to 30 November. Since then it has run **every night, from 01:24 to 05:24**: four hours, the maximum. It never reached its 80 % target, and it never stopped on its own.

Here are two typical days, hour by hour:

{{< chart >}}
type: 'line',
data: {
  labels: ["4 Dec 00h", "4 Dec 01h", "4 Dec 02h", "4 Dec 03h", "4 Dec 04h", "4 Dec 05h", "4 Dec 06h", "4 Dec 07h", "4 Dec 08h", "4 Dec 09h", "4 Dec 10h", "4 Dec 11h", "4 Dec 12h", "4 Dec 13h", "4 Dec 14h", "4 Dec 15h", "4 Dec 16h", "4 Dec 17h", "4 Dec 18h", "4 Dec 19h", "4 Dec 20h", "4 Dec 21h", "4 Dec 22h", "4 Dec 23h", "5 Dec 00h", "5 Dec 01h", "5 Dec 02h", "5 Dec 03h", "5 Dec 04h", "5 Dec 05h", "5 Dec 06h", "5 Dec 07h", "5 Dec 08h", "5 Dec 09h", "5 Dec 10h", "5 Dec 11h", "5 Dec 12h", "5 Dec 13h", "5 Dec 14h", "5 Dec 15h", "5 Dec 16h", "5 Dec 17h", "5 Dec 18h", "5 Dec 19h", "5 Dec 20h", "5 Dec 21h", "5 Dec 22h", "5 Dec 23h"],
  datasets: [
    { label: "Cellar humidity (%)", data: [92.2, 91.9, 90.0, 89.1, 88.4, 88.0, 89.4, 90.1, 90.5, 90.9, 90.9, 89.4, 90.4, 90.3, 90.8, 91.3, 91.5, 91.7, 91.8, 91.8, 91.9, 91.9, 91.9, 92.0, 92.0, 91.7, 89.9, 88.9, 88.1, 87.8, 89.0, 89.8, 90.2, 90.5, 90.8, 91.0, 91.2, 91.3, 91.5, 91.5, 91.5, 91.5, 91.5, 91.5, 91.5, 91.6, 91.7, 91.7], borderColor: '#2b46d6', backgroundColor: '#2b46d6', pointRadius: 0, borderWidth: 2, tension: 0.3 },
    { label: "Night cycle running", data: [null, 86, 86, 86, 86, 86, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 86, 86, 86, 86, 86, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], borderColor: '#e4002b', backgroundColor: '#e4002b', pointRadius: 0, borderWidth: 6 }
  ]
},
options: {
  scales: { x: { ticks: { maxTicksLimit: 12 } }, y: { suggestedMin: 85, suggestedMax: 93 } },
  plugins: { legend: { labels: { usePointStyle: true } } }
}
{{< /chart >}}

The shape is the same every day:

| | |
|---|---|
| Before the cycle (00:00) | about 92 % |
| End of the cycle (05:00) | about 88 % |
| Mid-afternoon | back to 91.5 % |
| Energy | about 0.7 kWh a night, roughly €0.11 at the off-peak price |

**The dehumidifier wins every night. The cellar wins every day.** Eight hours after the cycle, the four points are back.

The weekly average moved a little (91.2 % the week before, 90.0 % the first week with the cycle, 88.4 % on 7 December), but the weather changed too, and the previous weeks went up and down by two points on their own. I would not call that a result.

## What the data says about the cellar

That curve is the most useful thing the automation produced, and it is not about the dehumidifier.

A cellar that dries by four points in four hours and takes them back in eight is a cellar where **the moisture comes in faster than a 217 W machine can take it out**. The crawl space, the light wells without drainage, the walls in contact with the ground: the water is coming from somewhere, all the time. A bigger dehumidifier would move the line, not the cause.

So the next steps are not in Home Assistant. They are a gutter for the light wells, the crawl space opening, and the walls. Home Assistant's job will be to measure whether each one changes the afternoon curve. That is the part I trust it with.

## The recipe for your assistant

Your cellar, your dehumidifier and your tariff are not mine. Give this recipe to your assistant (Claude, ChatGPT, whichever one you use), ideally connected to your Home Assistant. It asks it to measure before and after, and to tell you honestly whether the machine is winning.

{{< ai-prompt >}}

Two tips. Look at the hourly curve, not the daily average: the average hides both the effect and the recovery. And if the humidity comes back within hours every day, stop buying bigger machines and go looking for the water.

## How it was made

The night cycle was written in a Claude Code session on my Home Assistant configuration repository: the package, the safety net and the replay test, leaving the summer automation as it was. This post was written by another session, which reread a week of hourly humidity and the plug's energy to get the numbers above. My part: the cellar itself, and the list of what to fix next.
