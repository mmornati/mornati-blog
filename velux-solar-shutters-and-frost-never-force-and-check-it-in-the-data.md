---
title: "Velux solar shutters and frost: never force, close before, open after"
url: https://blog.mornati.net/velux-solar-shutters-and-frost-never-force-and-check-it-in-the-data/
author: Marco Mornati
date: 2026-12-03
language: en
description: "One evening in November, three of my Velux solar roller shutters refused to close: the side rails were frozen. Velux says never force them. Home Assistant can't see the jam, so I taught it to recognise one, to close before the frost and to open after it. Five days of real data, what works, what doesn't work yet, and a recipe to give your AI assistant so you can do the same at home."
tags: ["home-assistant","velux","cover","frost","automation","homekit","ai","prompt"]
translations:
  it: https://blog.mornati.net/it/velux-solari-e-gelo-mai-forzare-e-verificarlo-nei-dati.md
  fr: https://blog.mornati.net/fr/velux-solaires-et-gel-ne-jamais-forcer-et-le-verifier-dans-les-donnees.md
---

# Velux solar shutters and frost: never force, close before, open after

On the evening of 23 November, at 20:42, the house closed the bedroom shutters like it does every evening. On the roof, it was −1.2 °C. **One shutter closed. The other three made noise for twenty-five seconds, then went back exactly where they were: wide open.**

I did what everybody does. I tried again. Four times, between 20:44 and 21:00. Four more refusals.

It was the worst thing I could do.

## What Velux says

My five roof windows have Velux solar roller shutters (the SSL range): a small panel, a battery, a motor, no wires. They are driven by the VELUX ACTIVE gateway, which Home Assistant sees through HomeKit.

On frost, the manufacturer is clear, and so is the manual:

*   after a damp spell (rain, fog, or simply the air of a bedroom being aired), **condensation settles on the side rails and the slats, then freezes**;
*   the motor has an **overload protection**: if it feels abnormal resistance, it stops so it doesn't damage the mechanism ([SSL shutter manual](https://www.bauhaus.ch/product-documents/velux_ssl_fr.pdf));
*   you must **never force it**, and you wait for the thaw. At best, Velux support suggests opening the window a little so the warmth of the room helps a bit.

The ice can be in the rails and in the top casing without being visible from outside. And according to a reseller's fact sheet, the motor stays locked for about ten minutes after a refusal: my four retries had no chance, they only wore out the mechanism.

The battery had nothing to do with it. The shutters had moved normally after several grey days, and they all refused on exactly the first evening of frost.

## What Home Assistant doesn't see

The Velux app shows "blocked". Home Assistant gets nothing. I checked what the gateway publishes over HomeKit for each shutter: the target position, the current position, and the movement state. No fault, no obstacle detected.

But the refusal leaves a **very clear signature** in the history:

| | Real closing | Refusal |
|---|---|---|
| State | `closing` → `closed` | `closing` → `open` |
| Position | 100 → 34 → 0 | 100 → 100 |
| Duration | 13 seconds | 20 to 60 seconds |

A shutter that starts, then comes back to where it was without having moved more than 10%, is a blocked shutter. That is the whole detector. Replayed over ten days of history, it found the 7 refusals of 23 November without a single false alarm on the 55 other movements.

## Three rules

**1. Close before the frost, only once.** As soon as it is dark outside (no light is lost), if frost is coming: 2 °C or less, or 5 °C or less with a forecast low of 0 °C during the night. One command, once per evening, and nothing more.

**2. Postpone the morning opening.** At 7:15 on school days, it is still freezing. The opening is not sent, it is put on hold. It goes out only once, later, when it is above 1 °C, or from 0 °C if the sun is out. At 15:00, if nothing was possible, the wait is dropped and I get a message: the shutters stay closed.

**3. Never retry.** Every movement is watched. A refusal triggers an alert ("probably frost, do not retry"), and the shutter is marked as blocked for 12 hours: no automation will send it a command. If someone retries it by hand within ten minutes, a second message reminds them why it is better to wait.

What about humidity? Physically, it matters: no water, no ice. But at my place, in November, it sits between 85 and 96% **every evening**, including the ones where everything closes without trouble. It tells nothing apart. So it is logged with every movement, along with the dew point, but it is not part of the rule. Temperature decides.

## Five days of real data

| | Outdoor temperature (°C) | Closed fine | Opened fine | Refused (shutter blocked) |
|---|---:|---:|---:|---:|
| 23 11h | 2.8 |  |  |  |
| 23 12h | 4.1 |  |  |  |
| 23 13h | 5 |  |  |  |
| 23 14h | 5.8 |  |  |  |
| 23 15h | 4.6 |  |  |  |
| 23 16h | 3 |  |  |  |
| 23 17h | 1.4 |  |  |  |
| 23 18h | 0.2 |  |  |  |
| 23 19h | -0.5 |  |  |  |
| 23 20h | -1.2 |  |  | -1.2 |
| 23 21h | -1.5 |  |  |  |
| 23 22h | -1.8 |  |  |  |
| 23 23h | -1.9 |  |  |  |
| 24 00h | -2.4 |  |  |  |
| 24 01h | -2.6 |  |  |  |
| 24 02h | -2.7 |  |  |  |
| 24 03h | -2.9 |  |  |  |
| 24 04h | -2.9 |  |  |  |
| 24 05h | -3.1 |  |  |  |
| 24 06h | -3.1 |  |  |  |
| 24 07h | -2.9 |  |  |  |
| 24 08h | -2.9 |  |  |  |
| 24 09h | -2.5 |  |  |  |
| 24 10h | -0.9 |  |  |  |
| 24 11h | 0.8 |  |  |  |
| 24 12h | 2.4 |  |  |  |
| 24 13h | 3.9 |  |  |  |
| 24 14h | 5.2 |  |  |  |
| 24 15h | 4.3 |  |  |  |
| 24 16h | 2.9 |  |  |  |
| 24 17h | 1.7 | 2 |  |  |
| 24 18h | 1 |  |  |  |
| 24 19h | 0.5 |  |  |  |
| 24 20h | 0.1 |  |  |  |
| 24 21h | -0.3 |  |  |  |
| 24 22h | -0.7 |  |  |  |
| 24 23h | -0.9 |  |  |  |
| 25 00h | -1 |  |  |  |
| 25 01h | -1.1 |  |  |  |
| 25 02h | -1.1 |  |  |  |
| 25 03h | -1.2 |  |  |  |
| 25 04h | -1.5 |  |  |  |
| 25 05h | -1.8 |  |  |  |
| 25 06h | -1.7 |  |  |  |
| 25 07h | -1.8 |  |  |  |
| 25 08h | -1.6 |  |  |  |
| 25 09h | -1.6 |  |  |  |
| 25 10h | -0.5 |  |  |  |
| 25 11h | 1.4 |  | 0.4 |  |
| 25 12h | 1.9 |  |  |  |
| 25 13h | 1.6 |  |  |  |
| 25 14h | 1.4 |  |  |  |
| 25 15h | 1.5 |  |  |  |
| 25 16h | 1.3 | 1.2 |  |  |
| 25 17h | 1.1 |  |  |  |
| 25 18h | 1.1 |  |  |  |
| 25 19h | 1.1 |  |  |  |
| 25 20h | 1.4 |  |  |  |
| 25 21h | 1.3 |  |  |  |
| 25 22h | 1.4 |  |  |  |
| 25 23h | 1.3 |  |  |  |
| 26 00h | 1.2 |  |  |  |
| 26 01h | 1 |  |  |  |
| 26 02h | 0.8 |  |  |  |
| 26 03h | 0.6 |  |  |  |
| 26 04h | -0.3 |  |  |  |
| 26 05h | -1.1 |  |  |  |
| 26 06h | -1.6 |  |  |  |
| 26 07h | -1.9 |  |  |  |
| 26 08h | -2.2 |  |  |  |
| 26 09h | -2.3 |  |  |  |
| 26 10h | -1.1 |  |  |  |
| 26 11h | 0.2 |  | 0.1 | 0.1 |
| 26 12h | 1.3 |  |  |  |
| 26 13h | 2.3 |  |  |  |
| 26 14h | 3 |  |  |  |
| 26 15h | 1.9 |  |  |  |
| 26 16h | 0.3 |  |  |  |
| 26 17h | -0.9 | -0.5 |  |  |
| 26 18h | -1.4 |  |  |  |
| 26 19h | -1.7 |  |  |  |
| 26 20h | -2.2 |  |  |  |
| 26 21h | -2.7 |  |  |  |
| 26 22h | -3.1 |  |  |  |
| 26 23h | -2.6 |  |  |  |
| 27 00h | -1.8 |  |  |  |
| 27 01h | -1.2 |  |  |  |
| 27 02h | -1 |  |  |  |
| 27 03h | -0.9 |  |  |  |
| 27 04h | -0.9 |  |  |  |
| 27 05h | -2.3 |  |  |  |
| 27 06h | -3.2 |  |  |  |
| 27 07h | -3.7 |  |  |  |
| 27 08h | -4 |  |  |  |
| 27 09h | -4 |  |  |  |
| 27 10h | -1.8 |  |  |  |
| 27 11h | 0.7 |  | 0.1 | 0.1 |
| 27 12h | 2.6 |  |  |  |
| 27 13h | 3.8 |  |  |  |
| 27 14h | 4.5 |  |  |  |
| 27 15h | 3.3 |  |  |  |
| 27 16h | 1.6 |  |  |  |
| 27 17h |  | 0.9 |  |  |
| 27 18h | -1.4 |  |  |  |
| 27 19h | -1.6 |  |  |  |
| 27 20h | -1.8 |  |  |  |
| 27 21h | -2.2 |  |  |  |
| 27 22h | -2.9 |  |  |  |
| 27 23h | -3.1 |  |  |  |
| 28 00h | -2.6 |  |  |  |
| 28 01h | -2.2 |  |  |  |
| 28 02h | -2.1 |  |  |  |
| 28 03h | -2.3 |  |  |  |
| 28 04h | -2.4 |  |  |  |
| 28 05h | -3.2 |  |  |  |
| 28 06h | -3.2 |  |  |  |
| 28 07h | -3 |  |  |  |
| 28 08h | -2.8 |  |  |  |
| 28 09h | -2.4 |  | -2.5 | -2.5 |


| | When | Outside | Result |
|---|---|---|---|
| 23 Nov, usual closing | 20:42 | −1.2 °C | **3 shutters out of 4 refuse**, then 4 retries refused |
| 24 to 27 Nov, closing before the frost | 16:50 to 17:10 | −0.5 to 2.0 °C | **17 closings, 0 refusals** |
| 24 to 27 Nov, postponed opening | 11:00 to 11:20 | 0.0 to 0.4 °C | 14 openings, **2 refusals** |
| 28 Nov, opening by hand | 9:23 | −2.5 °C | 4 openings, **1 refusal** |

In the evening, the problem is gone. The nights still went down to −4.5 °C, but the shutters had already been down for hours.

In the morning, it is less clear-cut, and that is the interesting part.

## The morning of 28 November

Saturday, no school, no automatic opening at 7:15. At 9:23, someone opens the five shutters by hand. It is −2.5 °C. By my rule, that is three and a half degrees too early.

**Four shutters open without a fuss. The fifth refuses.** The alert arrives within a minute, nobody retries it, and it stayed closed.

Put next to the two refusals of the week, a pattern appears:

*   the two openings refused under the automation happened at **0.1 °C**, just above my "sun" threshold;
*   the **three opening refusals come from the same two shutters**, the ones on the north-north-east slope, opposite the solar panels. In the morning, they don't see the sun;
*   the shutters on the sunny slope opened at −2.5 °C.

My rule treats the five shutters the same way, with a light sensor placed on the sunny side. For the north slope, it says nothing. Air temperature is not enough: what matters is what the roof has received.

## The date that tells you where to look

What I like most about this automation is not the rule. It is the log.

Every shutter movement produces a dated event: which shutter, which direction, succeeded or refused, the temperature, the humidity, the dew point. **When a shutter jams, I don't have a vague memory ("I think it got stuck this week"), I have a date and a time.** And with a date, you know exactly where to look in the history: the light at that moment, the temperature one hour earlier, what the other shutters did in the same second.

That is how the three points in the previous section came out: not by thinking, but by rereading five days of events. And that is what lets me fix the scripts based on facts. The next changes are already under way: a more cautious opening threshold, a different condition for the north slope, and a question I haven't settled yet (should there be a second attempt, only one, much later, for a shutter that stayed closed?).

This log also feeds [Jev, the decision model](https://blog.mornati.net/jev-home-assistant-letting-a-decision-model-judge-my-automations/) that I query alongside my rules. For now it only observes: with a single evening of incident in memory, it can't know more than the rule does. We'll come back to it at the end of winter.

## Why I no longer publish my YAML

For years, I pasted the code of my automations into my posts, [like I did for shutters and heat](https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature-v2/). I don't do it anymore, and this one shows why: 470 lines, full of entity names that only exist at my place, thresholds tuned for my roof, a light sensor that looks at my terrace. Copying that wouldn't get you anywhere. You would have to rewrite everything.

What travels from one house to another is not the code. It is **the intent, the rules, the guardrails, and the cases that went wrong**. And today, an AI assistant is very good at writing a Home Assistant automation from that, especially if it can look at your devices.

So here is the recipe for this post. Give it to your assistant (Claude, ChatGPT, whichever one you use), ideally connected to your Home Assistant. It asks the assistant to start from your shutters and your sensors, not mine, and it includes my real cases as tests.

**A recipe for your AI assistant**

My code would not work in your home: different devices, different sensors. Give this recipe to your AI assistant instead. It describes the intent, the rules, the safeguards and test cases taken from my data, and asks the assistant to start from your own setup.

~~~~~text
RECIPE: motorised roof shutters and frost (Home Assistant)
Source: https://blog.mornati.net/velux-solar-shutters-and-frost-never-force-and-check-it-in-the-data/

You are going to help me build this automation in MY Home Assistant. Don't copy someone else's code: start from my devices.

BEFORE WRITING ANYTHING
1. List my roof shutters (cover entities) and tell me what they expose: position, opening/closing states, any obstacle or fault attribute.
2. Find my sources for: the outdoor temperature, the hour-by-hour weather forecast, the outdoor light (illuminance sensor, otherwise the sun's elevation).
3. Look at which automations already open or close these shutters, and at what time.
4. Ask me the useful questions, then wait for my answers: orientation of each shutter (which slope sees the sun in the morning), rooms involved, time at which we can close without bothering anyone, how I want to be notified.
If you don't have access to my Home Assistant, ask me for this information instead of assuming it.

THE PROBLEM
When moisture freezes in the side rails, the shutter motor refuses to move (overload protection). The manufacturer says never to force it and to wait for the thaw. Retrying is useless and wears out the mechanism.

WHAT I WANT
A. Detect a refusal. Observed signature: the shutter goes to closing (or opening), then returns to its starting state in less than a minute, with a position that moved by less than 10%. Check this signature in MY history before relying on it. A shutter that became unavailable during the movement is not a refusal.
B. Close before the frost. When it is dark outside and frost is coming, close the shutters that are still open, a single command, only once per evening.
C. Postpone the morning opening. If it is freezing at the scheduled time, don't send the command: put it on hold and send it only once when conditions are good. Past a cut-off time, give up and notify me.
D. Keep a log. Every movement: date and time, shutter, direction, succeeded or refused, temperature, humidity, dew point. This log is what will be used to correct the thresholds.

STARTING THRESHOLDS (to be calibrated for my home, don't take them for granted)
- Close: temperature <= 2 °C, or <= 5 °C with a forecast low <= 0 °C during the night.
- "Night": less than 10 lx and sun below 3° of elevation.
- Open: temperature > 1 °C. Careful, "0 °C with sun" turned out to be too tight.
- Refused shutter: considered blocked for 12 h, excluded from all automatic commands.
- Giving up on the pending opening: 15:00.
Handle each roof slope separately: a shutter in the shade in the morning thaws much later than a shutter in the sun.

GUARDRAILS (non-negotiable)
- One command per decision. Never a retry loop, anywhere.
- Temperature sensor unavailable or unknown: do nothing.
- Never block a manual command. If someone retries a shutter less than 10 minutes after a refusal, send a reminder, nothing more.
- A block must expire on its own: a shutter blocked while closing stays open, and no movement will come to clear it.

TEST CASES (real facts, November 2026)
1. 17:15, night has fallen, 1.6 °C, 85% humidity, forecast low below 0 °C -> must close. (Without the rule, the closing at 20:42 at −1.2 °C was refused by 3 shutters out of 4.)
2. Shutter at 100%, goes to closing, returns to open at 100% after 25 s -> refusal detected, alert, no retry.
3. Shutter 100 -> 34 -> 0 in 13 s -> normal movement, no alert.
4. 7:15, −3 °C -> opening put on hold, no command sent.
5. 11:10, 0.1 °C, sun: 4 shutters open, the one on the north slope refuses -> the opening threshold for this slope must be more cautious.
6. 15:00, bright afternoon, 1.5 °C -> does not close (it is daylight).
7. Evening at 9 °C, no frost forecast -> no action.
8. Three shutters refuse in the same second -> all three are recorded as blocked, none is missed.

METHOD
First give me a short plan and your questions. Then write the automation with my entities, explain each threshold, and show me how to test it on my history before enabling it. Start with the detector and the log alone (they send no commands), and only add the automatic closings and openings after that.
~~~~~


Two tips. Let the assistant ask its questions before it writes anything, that is where your setup gets into the automation. And keep the log: it is what will tell you, three weeks from now, which threshold was wrong.

## How it was made

The automation was designed on the very evening of 23 November, in a Claude Code session on the repository of my Home Assistant configuration: reading the history of the previous ten days, researching what Velux says, a plan with four questions for me, then the code and a test that replays the real states. This post was written five days later, in another session, which reread the production history (the events of each movement, the temperatures hour by hour) to get the numbers above. That rereading is what brought out the north slope, and a third session is now fixing the rules. My part: the pointless retries of the first evening, the answers to the questions, and the orientation of the roof.
