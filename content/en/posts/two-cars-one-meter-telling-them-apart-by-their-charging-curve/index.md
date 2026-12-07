---
title: "Two cars, one meter: telling them apart by their charging curve"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- ev-charging
- energy
- shelly
- automation
- notifications
- ai
- prompt
date: '2026-12-10T07:00:00.000000+00:00'
draft: false
slug: two-cars-one-meter-telling-them-apart-by-their-charging-curve
translationKey: garage-charging-two-cars
cover: cover.jpg
showHero: true
keyfigure: 'Under 2,180 W it is the Ami, above it is the Fiat'
description: "Two small electric cars charge on ordinary sockets in my garage, behind a single energy meter. Home Assistant sees one power curve and has to answer three questions: which car is charging, how much energy went into each one, and did a charge stop when it should not have? It turns out each car signs its charge. What I measured over two months, the rules, the traps of the cold, and a recipe to give your AI assistant."
summary: "A Citroën Ami and a Fiat 500e share the garage sockets and one Shelly channel. Their curves are different enough to tell them apart three minutes into a charge: a soft start and a plateau around 2.0-2.1 kW for the Ami, an instant step to 2.3 kW for the Fiat, about 4.4 kW for both. From there, energy per car and per month, an alert when a charge is cut, and a reminder at 20:00 when the Ami was forgotten. Two months of signatures, the winter exceptions, and the recipe."
projects:
- home-energy
---

In my garage, two small electric cars charge on ordinary domestic sockets: a Citroën Ami and a Fiat 500e. The third car of the house has its own wallbox, which knows everything about its sessions. These two don't: they are behind a single channel of an energy meter, the one that measures the garage sockets.

So Home Assistant sees **one curve**. And I wanted it to answer three questions from that curve alone:

1. Which car is charging right now?
2. How much energy went into each car, this month?
3. Did a charge stop when it should not have?

The third one is the one that matters. An Ami that stopped charging ten minutes after being plugged in is an Ami that won't make the trip tomorrow morning.

## Each car signs its charge

Before any rule, I asked for the history: every charge on these sockets from 18 September to 2 November. Two very different signatures came out.

| | Citroën Ami | Fiat 500e |
|---|---|---|
| Start | Soft: 0 to 2 kW in about 40 s | Instant step |
| Plateau | 2.00 to 2.13 kW | 2.22 to 2.37 kW |
| End | A taper of about an hour, always finishing with a step at 270-380 W for 10-20 minutes | A short ramp-down of about 5 minutes |
| Per session | 1.5 to 4 kWh | 7 to 17 kWh |

Both at once: about 4.4 kW, seen twice in 45 days.

**The rule follows directly.** Three minutes into a charge (power above 1,800 W for three minutes), the car is latched: under 2,180 W it is the Ami, between 2,180 and 3,200 W the Fiat, above that both. The latched values seen since then leave a comfortable gap: 1,924 to 2,125 W for the Ami, 2,276 to 2,299 W for the Fiat.

## Winter breaks the clean picture

Then November came, and the Ami started doing other things.

On a cold morning it started low and stayed there: **860 to 907 W for two hours** before reaching its usual 2.1 kW. Another day it ran a short top-up that never went above 1,800 W at all (1,170 W, tapering to 328 W). With the first rule, these charges belonged to nobody.

The fix came from the other car. In every Fiat session from late October to mid-November, the power went straight above 1,800 W: zero seconds below it. So **a charge that stays between 300 and 1,800 W for five minutes is the Ami**. If it later climbs to the Fiat's level, the 1,800 W latch corrects the car to the Fiat. The low part stays credited to the Ami, which is also right when the Fiat gets plugged in on top of an Ami finishing its tail.

## Energy per car

Each stretch of charging (a "segment": from the power rising above 300 W to it staying under 50 W for two minutes, or to the mix of cars changing) is credited to the latched car, using the energy meter. For a "both" stretch, the Fiat gets 2.3 kW × its duration and the Ami gets the rest. A short stretch that never latched (an Ami already full, which only tapers) goes to the Ami. A session ends after 25 minutes under 50 W, and its energy per car is sent then.

On 1 December, the evening went: Ami alone, then both, then the Fiat alone, then nothing. Three segments, two cars, one meter, and each car got its share.

| November 2026 | Energy |
|---|---|
| Citroën Ami | 77.9 kWh |
| Fiat 500e | 149.6 kWh |

## A charge that stops when it should not

A normal end is slow: the Ami goes through its ~300 W final step, and the Fiat leaves 1,500 W about 100 seconds before reaching zero. An interrupted charge is a cliff: **from above 1,500 W to under 50 W**, or under 50 W less than 60 seconds after leaving 1,500 W. A two-minute window would flag every normal end of the Fiat, so it is 60 seconds.

Then the rule waits **15 minutes**. If the power comes back (someone re-plugged the car), nothing is sent. Otherwise, an alert. And if the charge resumes within the next hour, a follow-up says so and replaces the alert.

Two details came from real cases, not from the design:

*   **Someone in the garage is not a sign of a deliberate unplug, for the Ami.** The three Ami charges that failed in October and November all stopped a few minutes after being plugged in, with someone still in the garage. Movement in the garage is ignored for the Ami.
*   **For the Fiat, it is.** A Fiat charge that stops within five minutes of the garage door moving is taken as the car being unplugged before leaving. It gets a quiet "unplugged" note instead of an alert.

And one reminder: the Ami is charged almost every day. **At 20:00, if it has not charged since noon and nothing is charging, two phones get a "is it plugged in?"**. It is the simplest message of the whole package.

{{< dav file="garage-charging-flow" caption="One curve, two cars, three questions. The animation plays on its own; open the player to go one step at a time." >}}

## The notifications

Each message replaces the previous one of the same kind: an interrupted charge, then "it resumed", is one notification that changes, not two. The Ami's messages go to two phones, the Fiat's only to its driver. Normal priority: these are not emergencies, they are things to know before going to bed.

The package is replayed in the same Home Assistant image as the house, with the energy meter and the garage door simulated: **29 checks**, with the real signatures above (soft start, instant step, the cold-weather low start, both cars, a cut, a re-plug within 15 minutes, a Fiat unplugged as the door opens).

## The recipe for your assistant

Your cars are not mine, your sockets are not mine, and the signatures above are only valid for these two cars at my place. What travels is the method: measure first, find what each car does that the other doesn't, and let the alerts follow from real failures. Give this recipe to your assistant (Claude, ChatGPT, whichever one you use), ideally connected to your Home Assistant.

{{< ai-prompt >}}

Two tips. Don't guess the thresholds: two months of history is what gives you a gap you can trust, and the first cold snap will add the exceptions. And start with the evening reminder: it needs no signature at all.

## How it was made

The package was written in Claude Code sessions on my Home Assistant configuration repository, starting from two months of power history of the garage sockets to measure the signatures, then corrected in November with the cold-weather cases as they happened. My part: deciding who gets which message, at normal priority, and the three failed Ami charges that taught the rule about the garage. The house also has a [load shedder](/load-shedding-keep-the-house-under-the-linky-limit/), which pauses the wallbox only as a last resort; these two sockets have no switch it could use, so it never touches them.
