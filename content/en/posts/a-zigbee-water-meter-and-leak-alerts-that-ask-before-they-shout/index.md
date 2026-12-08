---
title: "A Zigbee water meter that survives power cuts, and leak alerts that ask before they shout"
categories:
- smart-home
tags:
- home-assistant
- water
- leak-detection
- zigbee
- zigbee2mqtt
- esp32
- open-source
- automation
- ai
- prompt
date: '2026-12-09T07:00:00.000000+00:00'
draft: false
slug: a-zigbee-water-meter-and-leak-alerts-that-ask-before-they-shout
translationKey: zigbee-water-meter-leak-alerts
cover: cover.jpg
showHero: true
keyfigure: '10 nights in a row, 0.0 L between 01:00 and 06:00'
description: "A Hall sensor on the main pipe tells Home Assistant how much water the house uses, litre by litre. I rebuilt my old WiFi version as an open-source Zigbee router on an ESP32-C6 that keeps counting through power cuts, then put five leak rules on top. The trick is not detecting water that flows: it is not crying wolf every time somebody takes a shower. Hardware, rules, real numbers, and a recipe to give your AI assistant."
summary: "The water-flow-meter-zigbee project: a Seeed XIAO ESP32-C6, a G3/4 Hall flow sensor and an 18650 backup, counting pulses in hardware and keeping the total in flash. Then the leak rules: continuous flow, water used at night, very high flow, a heavy day, water during the holidays, and the meter going offline. Three of them ask a decision model whether the flow is normal before they alert. Ten days of data and a recipe for your assistant."
projects:
- ha-decision-models
---

A dripping tap is about 5 litres a day. A toilet cistern that keeps running can be 200 litres a day, silently, for weeks, until the water bill arrives. And a pipe that gives way in the cellar while everybody is away is a different story altogether.

Two years ago I wrote about [reading my Everblue water meter in Home Assistant](/integrating-the-everblue-smart-water-meter-with-home-assistant/). It gave me the meter's total. To catch a leak, I needed something else: **the flow, in litres per minute, as it happens**.

## The sensor: a Hall flow meter on the main pipe

The idea is old and cheap. A G3/4 Hall flow sensor goes on the pipe after the main meter. A small turbine spins with the water, a magnet passes in front of a Hall sensor, and every turn sends a pulse: about 490 pulses per litre for mine. Count the pulses, and you know the flow and the total.

My first version did it with ESPHome over WiFi. It worked, and it had the usual WiFi problems: credentials, an IP, a device that disappears when the access point restarts. The new one, published as [water-flow-meter-zigbee](https://github.com/mmornati/water-flow-meter-zigbee), does the same thing over Zigbee:

| | |
|---|---|
| Board | Seeed XIAO ESP32-C6, in Zigbee **router** mode |
| Sensor | G3/4 Hall flow sensor, 1 to 30 L/min |
| Power | USB, with an 18650 cell as backup (one to two days) |
| Counting | The ESP32-C6 hardware pulse counter, with a glitch filter |
| Total | Stored in flash, survives reboots and power cuts |
| Home Assistant | Through Zigbee2MQTT (converter included), plus a package with the alerts |

Three choices matter more than the others.

**Counting in hardware.** The ESP32-C6 has a pulse counter (PCNT) that counts the edges on its own, with a 10 µs filter against noise. No interrupt for each pulse, so nothing is lost while the radio is talking.

**The total lives on the device.** It is saved when the water stops, and every 10 minutes during a long flow. If Home Assistant, the network or the power goes down, the meter keeps counting, and Home Assistant catches up when it comes back. That matters for leak detection: the night you lose power is not the night you want to stop counting.

**It is a router.** It is always powered, so it relays Zigbee traffic for the sensors around the utility room, where the mesh is usually weakest.

One trap is worth knowing before you solder anything: **the ESP32-C6 pins are not 5 V tolerant**, and many Hall sensors pull their signal up to their own supply voltage. A Schottky diode and a 10 kΩ resistor make the signal safe whatever the sensor does. The build guide explains how to check yours with a multimeter.

Everything is in the repository: wiring, build guide, firmware, the Zigbee2MQTT converter, the Home Assistant package, and a page to [flash it from the browser](https://mmornati.github.io/water-flow-meter-zigbee/#flash). The CI runs the firmware unit tests, two builds, the converter against Zigbee2MQTT's own library, and Home Assistant's configuration checker.

## Calibration with a bucket

Hall sensors are sold with a formula ("F = 5.5 × Q"), and it is never quite right. So the number of pulses per litre is stored on the device and set from Home Assistant: run the "start" script, fill a bucket of known volume, close the tap, enter the real volume, run "finish". The script computes the new value and writes it to the meter. History does not move: the new value only applies to the water counted from then on.

## Five ways for water to be wrong

With a flow every few seconds and a reliable total, the rules are simple. The hard part is elsewhere, we'll get to it.

| Rule | Fires when | Catches |
|---|---|---|
| Continuous flow | Water flows without a break for 60 minutes (adjustable) | A tap left open, a hose, a burst pipe |
| Night usage | More than 2 L between 01:00 and 06:00 | A dripping tap, a running toilet |
| Very high flow | Above 10 L/min for 2 minutes | A pipe that gave way |
| Heavy day | More than 800 L in a day | Anything the others missed |
| Holidays | Water flowing for 5 minutes while the house is in holiday mode | Everything, since nobody is home |

Two technical alerts complete them: the meter offline for 15 minutes, and the meter on battery (which means the USB power is gone).

The night rule is my favourite, because it needs nothing clever. At 01:00, Home Assistant writes down the total. At 06:00, it compares. A house where everybody sleeps uses no water. Over the last ten nights, mine used **exactly 0.0 L** between 01:00 and 06:00, every night. The day I see 3 litres there, something is dripping.

## The real problem: showers are not leaks

Any leak detector runs into the same wall: **water that flows is almost always normal**. A shower is 8 to 12 L/min for ten minutes. The washing machine fills in bursts. The garden can be watered for two hours in summer. The water softener regenerates at night. An alert that fires for all of that is an alert you stop reading, and then you also miss the real one.

So three of the rules (very high flow, two hours of steady flow, the heavy day) and the holiday ones don't alert directly anymore. They first ask a question to [Jev, the small decision model](/jev-home-assistant-letting-a-decision-model-judge-my-automations/) that judges some of my automations: *is this water use explained by normal household activity rather than a leak or a tap left open?*

Jev gets what a person would look at: the flow now and over the last three hours, the litres hour by hour over the last day, the usual daily use, the humidity in the two bathrooms and the kitchen (a shower raises it by several points, a leak doesn't), whether the washing machine is running, whether the house is asleep, away or on holiday. And a short description of the house: four people, what a shower looks like, what a leak looks like.

If the answer is "normal" with enough confidence, nothing is sent. If not, the alert goes out with Jev's reasoning, the likely cause (a running toilet, a tap left open, a leak in the pipes...) and an urgency. And the answer is checked afterwards: a flow that stops by itself within 45 minutes was normal, which tells me whether the model was right.

{{< dav file="water-leak-flow" caption="From a pulse on the pipe to an alert, or to silence. The animation plays on its own; open the player to go one step at a time." >}}

Two rules stay without a model on purpose: the night usage and the 60-minute continuous flow. They are rare, they are clear, and they must work even when the model doesn't answer.

## Ten days of numbers

The recorder keeps ten days of detailed history at my place, so here are ten days (28 November to 7 December):

| | |
|---|---|
| Average day | about 200 L, from 57 L (a quiet Friday) to 320 L (a Sunday with laundry) |
| Night usage, 01:00 to 06:00 | **0.0 L, ten nights out of ten** |
| Very high flow, two hours of flow, heavy day | 0 alerts |
| Meter offline | 0 |

No leak, no false alarm. It is a short window and a calm one, so take it for what it is: the sensor counts, the night rule is quiet when it should be, and the showers did not wake anybody. The day it really matters is still to come, and I hope it doesn't.

## The recipe for your assistant

The meter itself is a project you can build as it is: the repository has everything. The alerts are another matter. Your pipes, your family, your habits and your sensors are not mine, so here is the recipe rather than my YAML. Give it to your assistant (Claude, ChatGPT, whichever one you use), ideally connected to your Home Assistant.

{{< ai-prompt >}}

Two tips. Start with the night rule: it needs no tuning and it is the one that catches what you don't hear. And before you add any "is this normal?" logic, let the simple rules run for two weeks and count the false alarms: that number tells you whether you need it.

## How it was made

The Zigbee version keeps the sensor, the formulas and the Home Assistant entity names of my ESPHome version, so the history and every existing automation carried on without a change when I swapped the devices. The rules and the Jev question live in my Home Assistant configuration, next to the [load shedding](/load-shedding-keep-the-house-under-the-linky-limit/) of yesterday's post. This post was written in a Claude Code session that reread the repository, the configuration and ten days of Home Assistant history to get the numbers above. My part: the soldering, the plumbing, the bucket, and deciding which alerts deserve to wake somebody up.
