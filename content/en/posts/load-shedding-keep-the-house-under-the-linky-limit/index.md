---
title: "Load shedding at home: stay under the Linky's 18 kVA, one load at a time"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- linky
- load-shedding
- energy
- water-heater
- ev-charging
- automation
- ai
- prompt
date: '2026-12-08T07:00:00.000000+00:00'
lastmod: '2026-12-24T22:00:00+01:00'
draft: false
slug: load-shedding-keep-the-house-under-the-linky-limit
translationKey: load-shedding-linky
cover: cover.jpg
showHero: true
keyfigure: '3 loads, cut one at a time, back last-first'
description: "Two water heaters, a heat pump, a wallbox, a dryer: on a winter evening, a house can get close to its subscribed power, and the Linky meter cuts everything when it goes over. I asked Home Assistant to cut first, and to cut small: one load at a time, in a fixed order, and to bring them back one by one. What I measured, the rules, the traps (restarts, other automations, a dead meter), and a recipe to give your AI assistant so you can do the same at home."
summary: "Automatic load shedding in Home Assistant, built on the Linky's own readings: a threshold below the 18 kVA contract, two readings in a row before acting, one load per step (the water heaters first, the wallbox last), and a restore in reverse order after ten quiet minutes. Why the total counts more than each phase in my data, what is never cut and why, how it survives twenty restarts a week, and the recipe for your assistant."
projects:
- home-energy
---

My house has a three-phase Linky meter and an 18 kVA contract. On paper, that is a lot. In practice, on a winter evening, the heat pump runs, the two electric water heaters start their off-peak heating, a car charges in the garage and someone launches the dryer. **The Linky does not warn: when the house draws more than the contract allows, it can open its internal breaker, and the whole house goes dark.** Freezer, network, heat pump.

I would rather never find out what that evening looks like.

The usual answer is a load shedder: a box in the electrical panel that cuts the water heaters when the power gets too high. I already have everything it needs. The Linky tells Home Assistant how much the house draws, and every big load I could cut is already behind a relay that Home Assistant drives. So the shedder is an automation.

## What I measured first

Before writing a single rule, I asked for a week of real readings (22 to 29 November). Three facts came out, and they shaped everything else.

**The Linky is slow.** Its readings (total apparent power, and power and current per phase) arrive about every 60 seconds, and the three phases are staggered by 10 to 40 seconds. Nothing faster than a minute can be seen. This is a slow protection: it will never catch a short peak. It handles the evening where three heavy loads overlap for twenty minutes, not the kettle.

**The total is what counts, at my place.** The highest total of the week was 15.5 kW. But single phases went far beyond a third of the contract (6 kVA) without anything happening: one phase stayed between 7.4 and 8.9 kVA for 85 minutes in the middle of the night. So the trigger is the total against 18 kVA. A per-phase limit exists, as an option, off by default.

**Where the loads are.** The phase map was rebuilt from the history: the water heaters and the wallbox in single-phase mode share the same phase, the dryer and the washing machine are on another one, the heat pump is on all three. That map matters for the per-phase option: if only one phase is over, only the loads on that phase are worth cutting.

## What is cut, and what never is

| Order | Load | Power | Why |
|---|---|---|---|
| 1 | Garage water heater | ~2.4 kW | Thermal storage: an hour off changes nothing for the shower |
| 2 | Cellar water heater | ~2.9 kW | Same |
| 3 | Wallbox (paused) | 3.3 to 10 kW | Last resort: it already lowers its own current |

A load is a candidate only if it is actually drawing power right now (its meter above 300 W and its switch in the running position). Cutting a water heater that is already hot frees nothing.

And the list of what is **never** cut is just as important:

*   **the heat pump**: it is the base load, comfort depends on it, and a compressor does not like being cut;
*   **the dryer and the washing machine**: a cycle stopped half-way is worse than the overload;
*   **the garage sockets** where small cars charge: there is no verified switch in front of them;
*   **the towel heater**: 0.6 kW, and another automation would switch it back on anyway.

## The rules

**Threshold below the contract.** 16.5 kVA, adjustable from the dashboard. The 1.5 kVA of margin covers the minute during which the house is blind.

**Two readings, never one.** The first reading above the threshold cuts nothing: it only writes down its own timestamp. A load is cut only if a later reading, at least 30 seconds newer, is still above. The clock alone is never enough: a sensor that stopped updating cannot trigger a cut.

**One load per step.** After a cut, at least 90 seconds before the next one, so the next reading shows the effect of the first. Cutting everything at once is easy. It also cuts things that did not need to be.

**Back in reverse order, with margin.** The last load cut is the first one back, and only when the house has stayed under (threshold − the power of that load − 1 kVA) for ten minutes in a row. Then the next one waits for another ten minutes. Bringing everything back at once is exactly what could trip the meter.

**A water heater only comes back if it still should.** If it was cut during off-peak hours and off-peak hours are still on, it is switched back on. If off-peak hours ended in the meantime, it stays off and its heating is marked "incomplete": the catch-up that already exists (solar at midday, a night cycle) will take care of it.

**Never fight.** If someone, or another automation, switches a load back on while it is shed, the shedder lets go: the load is left alone for an hour. If the house is still over, it cuts the next one in the list.

**Nothing left to cut: tell a human.** One notification, with the reading and the big loads measured at that moment, and not again for 30 minutes.

**No reading, no decision.** If the Linky stops answering, nothing is cut and nothing is restored. Loads already shed stay shed, which is the safe side.

{{< dav file="load-shedding-flow" caption="One load at a time, the last one back first. The animation plays on its own; open the player to go one step at a time." >}}

And to try the rules yourself, on an invented house:

{{< shedding >}}

## The hard part was not the rule

The rule above fits in a few lines. Most of the work was elsewhere.

**Home Assistant restarts.** At my place, about twenty times a week (updates, configuration changes). A shedder that forgets what it cut at restart leaves a water heater off until someone notices. So the state lives in helpers that survive a restart: one flag per load ("shed by us"), and the time the "quiet" stretch started. After a restart, nothing comes back early, and nothing is forgotten.

**The water heaters already had their own automations.** Off-peak start, solar extension at midday, a smart night cycle, and a detector that says "the tank is hot" when the power stays under 50 W for five minutes. A shed water heater also draws less than 50 W. Without care, the shedder would have made the house believe that both tanks were hot. Every one of these automations was read, and two of them got a condition: while the shedder holds a water heater, its silence means nothing.

**The notifications.** One notification while shedding is active, updated in place as loads are cut and restored, and removed when everything is back. No new push for each restore.

## Tested before the first real evening

A shedder that triggers on a real overload is not something I want to discover in production. The package is tested in the same Home Assistant image as the house, with the relays and the wallbox replaced by fake switches, and with the real water heater automations next to it. The test posts Linky readings with timestamps in the past to skip the waits, and really restarts Home Assistant in the middle of a restore.

**79 checks**: a single reading above (nothing happens), a sustained overload (one load per step, in the right order), the restore (last first, after ten minutes), the restart in the middle, nothing left to cut, the Linky unavailable, the pause, someone switching a water heater back on by hand, and the per-phase option.

## Nine days in real life

It has been running since 29 November. **It has not cut anything.** The house never stayed above 16.5 kVA for two readings in a row.

That is not a disappointment, it is what insurance looks like. But it also means this post describes rules that have only been tested, not lived. The first real evening will be the true test, and the logbook is ready for it: every cut and every restore writes a line with the reading, the threshold and the reason. I will come back with that evening's numbers.

## The recipe for your assistant

As for [my frozen roof shutters](/velux-solar-shutters-and-frost-never-force-and-check-it-in-the-data/), I am not publishing my YAML. It is 600 lines full of my relays, my phases and my water heater automations, and none of it exists at your place. What travels is the intent, the order, the guardrails and the cases to test.

Give this recipe to your assistant (Claude, ChatGPT, whichever one you use), ideally connected to your Home Assistant. It asks it to start from your meter and your loads, and to check its assumptions in your history before writing anything.

{{< ai-prompt >}}

Two tips. Let it measure first: the week of history is what tells you whether your meter cuts on the total or per phase, and which loads really overlap. And keep it slow: with readings every minute, a shedder that tries to be fast only cuts more than it needs to.

## How it was made

The package was written in a Claude Code session on the repository of my Home Assistant configuration. The session started by reading a week of Linky history to establish the facts above (the reading rate, the weekly maximum, the phases that went over without a trip, the phase of each load), then proposed a plan with its questions. My part: the order of the loads, the list of what must never be cut, and the threshold. Then came the code, and the test that replays it in the real Home Assistant image, which is also where the conflicts with the water heater automations showed up. This post was written by another session, which reread the package, the tests and nine days of the shedder's own history.
