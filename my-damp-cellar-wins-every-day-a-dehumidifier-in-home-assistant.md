---
title: "My damp cellar wins every day: a dehumidifier, the solar surplus, and the off-peak night"
url: https://blog.mornati.net/my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant/
author: Marco Mornati
date: 2026-12-11
language: en
description: "My cellar sits around 90 % relative humidity all year. A small dehumidifier on a smart plug was supposed to run on the solar surplus, and in winter there is almost no surplus, so it almost never ran. I gave it a second life in the off-peak night, with guardrails for a unit that stops by itself and a missed restart. A week later the data is clear: it takes four points off every night, and the cellar takes them back by the afternoon. Why I'm still publishing it, and a recipe for your AI assistant."
tags: ["home-assistant","humidity","dehumidifier","solar","off-peak","automation","ai","prompt"]
translations:
  it: https://blog.mornati.net/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant.md
  fr: https://blog.mornati.net/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant.md
---

# My damp cellar wins every day: a dehumidifier, the solar surplus, and the off-peak night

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

![Two triggers, one plug, and four ways to stop. The animation plays on its own; open the player to go one step at a time.](https://blog.mornati.net/my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant/cellar-dehumidifier-flow.svg)

## One week of data

The night cycle started on the night of 29 to 30 November. Since then it has run **every night, from 01:24 to 05:24**: four hours, the maximum. It never reached its 80 % target, and it never stopped on its own.

Here are two typical days, hour by hour:

| | Cellar humidity (%) | Night cycle running |
|---|---:|---:|
| 4 Dec 00h | 92.2 |  |
| 4 Dec 01h | 91.9 | 86 |
| 4 Dec 02h | 90 | 86 |
| 4 Dec 03h | 89.1 | 86 |
| 4 Dec 04h | 88.4 | 86 |
| 4 Dec 05h | 88 | 86 |
| 4 Dec 06h | 89.4 |  |
| 4 Dec 07h | 90.1 |  |
| 4 Dec 08h | 90.5 |  |
| 4 Dec 09h | 90.9 |  |
| 4 Dec 10h | 90.9 |  |
| 4 Dec 11h | 89.4 |  |
| 4 Dec 12h | 90.4 |  |
| 4 Dec 13h | 90.3 |  |
| 4 Dec 14h | 90.8 |  |
| 4 Dec 15h | 91.3 |  |
| 4 Dec 16h | 91.5 |  |
| 4 Dec 17h | 91.7 |  |
| 4 Dec 18h | 91.8 |  |
| 4 Dec 19h | 91.8 |  |
| 4 Dec 20h | 91.9 |  |
| 4 Dec 21h | 91.9 |  |
| 4 Dec 22h | 91.9 |  |
| 4 Dec 23h | 92 |  |
| 5 Dec 00h | 92 |  |
| 5 Dec 01h | 91.7 | 86 |
| 5 Dec 02h | 89.9 | 86 |
| 5 Dec 03h | 88.9 | 86 |
| 5 Dec 04h | 88.1 | 86 |
| 5 Dec 05h | 87.8 | 86 |
| 5 Dec 06h | 89 |  |
| 5 Dec 07h | 89.8 |  |
| 5 Dec 08h | 90.2 |  |
| 5 Dec 09h | 90.5 |  |
| 5 Dec 10h | 90.8 |  |
| 5 Dec 11h | 91 |  |
| 5 Dec 12h | 91.2 |  |
| 5 Dec 13h | 91.3 |  |
| 5 Dec 14h | 91.5 |  |
| 5 Dec 15h | 91.5 |  |
| 5 Dec 16h | 91.5 |  |
| 5 Dec 17h | 91.5 |  |
| 5 Dec 18h | 91.5 |  |
| 5 Dec 19h | 91.5 |  |
| 5 Dec 20h | 91.5 |  |
| 5 Dec 21h | 91.6 |  |
| 5 Dec 22h | 91.7 |  |
| 5 Dec 23h | 91.7 |  |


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

**A recipe for your AI assistant**

My code would not work in your home: different devices, different sensors. Give this recipe to your AI assistant instead. It describes the intent, the rules, the safeguards and test cases taken from my data, and asks the assistant to start from your own setup.

~~~~~text
RECIPE: run a dehumidifier on the solar surplus and in the off-peak night, and measure if it wins (Home Assistant)
Source: https://blog.mornati.net/my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant/

You are going to help me build this in MY Home Assistant. Don't copy someone else's thresholds: start from my room, my plug and my tariff.

BEFORE WRITING ANYTHING
1. Find: the humidity sensor(s) of the room (and a second one to fall back on, if there is one), the plug of the dehumidifier (switch, power, energy), my grid power reading (import/export, with its sign convention), and how my off-peak hours are known in Home Assistant (a meter tariff sensor, a schedule, a calendar).
2. Read the power history of the plug: what it draws when running, and what it draws when the unit has stopped by itself (a full tank, if it has one, or its own switch: most units then draw almost nothing). Ask me whether it has a tank or drains continuously.
3. Read at least four weeks of humidity, hour by hour: the daily cycle, the weekly averages, and how fast it rises after any past run of the dehumidifier.
4. List the automations that already switch this plug.
5. Ask me the useful questions, then wait for my answers: target humidity, the longest run I accept per night, how I want to be told that the unit stopped.
If you don't have access to my Home Assistant, ask me for this information instead of assuming it.

WHAT I WANT
A. A solar surplus flag with hysteresis, reusable by other loads: on when the house exports at least 300 W for 5 minutes, off when it imports at least 300 W for 10 minutes, unchanged in between. Thresholds and delays in helpers. A meter that is unavailable makes the flag unavailable, never "on".
B. Daytime: dehumidifier on when the surplus flag turns on and the room is above the threshold; off when the flag turns off.
C. Night cycle: start at the beginning of the night off-peak slot if the room is above the threshold (85 % to start with) and the plug is off. A flag "night cycle running by us" and its start time, both in helpers.
D. Stop at the first of: end of the slot, the tariff leaving off-peak, the maximum duration (4 h to start with), the room 5 points under the threshold, or the plug on but drawing under 10 W for 10 minutes (the unit stopped by itself: a full tank, a fault, a power cut it does not restart from; one alert, no new attempt that night). Keep this check even if the unit drains continuously..
E. A daily and monthly energy meter for the plug, and its cost at the off-peak price.
F. A pause switch for the night cycle.

GUARDRAILS (non-negotiable)
- The night cycle only switches off what it switched on (its own flag). If the plug was already on, it is not ours.
- If someone, or the daytime automation, switches the plug off during our cycle, just clear our flag.
- A safety net every 15 minutes and at start: our flag on and the slot over (computed from the start time, not from a trigger) or the maximum duration passed -> stop. A missed trigger during a restart must never leave it running all day.
- No humidity value on any sensor: no start.
- The surplus flag must not turn itself off because of the load it switched on.

TEST CASES (real facts, November-December 2026, a 217 W dehumidifier in a 50-60 m² cellar)
1. 01:24, start of the night slot, cellar at 92 %, plug off -> start.
2. 05:24, four hours later, cellar at 88 % (target 80 % not reached) -> stop on the maximum duration.
3. Plug on, 3 W for 10 minutes -> unit stopped: switch off, one alert, no new start that night.
4. Home Assistant restarts at 05:20 and is back at 05:40 -> the safety net stops the dehumidifier at the first check.
5. Export of 350 W for 4 minutes, then the kettle -> no surplus (5 minutes not reached).
6. Surplus on, the dehumidifier starts and the export drops to 100 W -> the flag stays on (off needs an import of 300 W for 10 minutes).
7. Grid reading unavailable -> the flag is unavailable and nothing is switched on.

METHOD
First give me a short plan and your questions. Then write the automations with my entities and explain each threshold. Run it for a week, then show me the hourly humidity curve with the runs on it, and tell me plainly: how many points it takes off during a run, and how many hours the room needs to take them back. If the room recovers within the day, say so: that means the moisture comes in faster than the machine removes it.
~~~~~


Two tips. Look at the hourly curve, not the daily average: the average hides both the effect and the recovery. And if the humidity comes back within hours every day, stop buying bigger machines and go looking for the water.

## How it was made

The night cycle was written in a Claude Code session on my Home Assistant configuration repository: the package, the safety net and the replay test, leaving the summer automation as it was. This post was written by another session, which reread a week of hourly humidity and the plug's energy to get the numbers above. My part: the cellar itself, and the list of what to fix next.
