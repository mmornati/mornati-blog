---
title: "Home Assistant: simple \"presence simulation\" script"
url: https://blog.mornati.net/home-assistant-simple-presence-simulation-script/
author: Marco Mornati
date: 2022-12-30
language: en
description: "Simulate presence at home with random lights using a Home Assistant script — perfect for deterring burglars while you're away."
tags: ["automation","script","light","home-assistant"]
translations:
  it: https://blog.mornati.net/it/simulazione-di-presenza-con-home-assistant.md
  fr: https://blog.mornati.net/fr/simulation-de-presence-avec-home-assistant.md
---

# Home Assistant: simple "presence simulation" script

Do you remember "[Home Alone](https://en.wikipedia.org/wiki/Home_Alone)"? When Kevin simulates his family's presence using lights, television sounds, people moving in the living room...?
You can do the same using your smart home devices and Home Assistant.

What to control depends on your devices, but there are infinite possibilities: turn on lights randomly, play music when motion is detected... Here's a simple script that starts a random light at a random time.

## The script

Add the following script to your scripts configuration file (i.e. `scripts.yaml`):

```yaml
light_duration:
  mode: parallel
  description: "Turns on a light for a while, and then turns it off"
  fields:
    light:
      description: "A specific light"
      example: "light.bedroom"
    duration:
      description: "How long the light should stay on (HH:MM:SS)"
      example: "00:25:00"
  sequence:
    - service: homeassistant.turn_on
      data:
        entity_id: "{{ light }}"
    - delay: "{{ duration }}"
    - service: homeassistant.turn_off
      data:
        entity_id: "{{ light }}"
```

I found it somewhere on the net a while ago, but I don't remember exactly where (so, sorry about the missing reference if you are the original writer of the script 😅).

The script runs `turn_on`, `delay`, and `turn_off` one after the other, using two variables: the light (or any device with an ON/OFF mode) and the duration.

The `parallel` mode allows multiple lights to run simultaneously.

![The four script modes when a second call arrives during the first: single, restart, queued and parallel](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860015/blog/blog/home-assistant-simple-presence-simulation-script/00-557297a8-6c59-4135-91a6-1c87f5eb0d04.png.png)

With `restart`, the script already running would be stopped, and its light would never turn off. With `single`, the second call would be ignored; with `queued`, it would wait for its turn. I chose `parallel` for a more random simulation.

## The automation

The automation then starts the script with the correct parameters.

```yaml
- id: random_away_lights
  alias: "Random Away Lights"
  mode: parallel
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: state
      entity_id: input_boolean.away
      state: "on"
    - condition: sun
      after: sunset
      after_offset: "-00:30:00"
    - condition: time
      before: "23:59:00"
  action:
    - service: script.light_duration
      data:
        light: "{{ states.group.simulation_lights.attributes.entity_id | random }}"
        duration: "00:{{ '{:02}'.format(range(5, 31) | random | int) }}:00"
```

The `trigger` is a simple `time_pattern`: the automation runs every 30 minutes. I prefer this over a specific time because we might leave after the chosen time. For example, if you set the automation at 8 PM with an "away from home" condition, but leave at 8:05 PM, it never triggers. You could create a second automation for leaving events, but I find the time pattern simpler. The code runs every 30 minutes, but Home Assistant is mostly idle anyway.

The `condition` is a group of checks. It runs only if:

* The `away` boolean is on. In my case, it is switched on when I set the alarm in "away mode".
* The sun has set (or will set within 30 minutes, thanks to the offset), so presence is only simulated when it's dark outside.
* It's not too late: no new light is turned on after 11:59 PM.

The `action` is where the magic happens: the script is executed with dynamically filled variables.

The **light** is chosen with:

```jinja
{{ states.group.simulation_lights.attributes.entity_id | random }}
```

I created a group with the lights visible from the outside (in `groups.yaml`):

```yaml
simulation_lights:
  name: Lights Presence Simulation
  entities:
    - light.salle_manger
    - light.cuisine_table
    - light.bureau_marco
    - light.salon_corner
```

The `random` function selects a random light from the list. The result is the entity ID to use.

The **duration** is chosen in a similar way with:

```jinja
00:{{ '{:02}'.format(range(5, 31) | random | int) }}:00
```

The final result is a string like `00:10:00`, with the number of minutes the light must stay on.
Piece by piece:

* `'{:02}'` sets the number of digits of the final number. Here we are saying that it must **always** be a two-digit string: *5* becomes *05*. With a different format, the delay in the script would fail with an error.
* `range(5, 31)` says we want any number between 5 and 30 (minutes): the last value of a range is excluded.
* `random`: nothing to add, I think.
* `int` converts the result to a number without decimals.

Put together, it reads as follows: *select a random number between 5 and 30, convert it to an integer, format it as a 2-digit string.*

So every 30 minutes, if the conditions are met, a random light is selected and turned on for 5 to 30 minutes.

You can adjust any of these parameters to suit your needs.

## Do the same at home, with your AI assistant

The YAML above is specific to my house: my lights, my group, my away switch tied to my alarm. Copying it will not get you far, you would have to rename everything anyway. What travels from one home to another is the intent, the rules and the safeguards, so here is the recipe to give to your own AI assistant (Claude, ChatGPT, the one you use), ideally connected to your Home Assistant.

**A recipe for your AI assistant**

My code would not work in your home: different devices, different sensors. Give this recipe to your AI assistant instead. It describes the intent, the rules, the safeguards and test cases taken from my data, and asks the assistant to start from your own setup.

~~~~~text
RECIPE: presence simulation with lights while the house is empty (Home Assistant)
Source: https://blog.mornati.net/home-assistant-simple-presence-simulation-script/

You are going to help me build this automation in MY Home Assistant. Do not copy someone else's code: start from my devices.

BEFORE WRITING ANYTHING
1. List my lights and other simple on/off devices, room by room.
2. Find what tells Home Assistant that nobody is home: an alarm in away mode, an "away" toggle, presence tracking.
3. Check which automations already switch these lights.
4. Ask me your questions, then wait for my answers: which lights can be seen from outside, how I declare that I am away, when the simulation should stop for the night.
If you have no access to my Home Assistant, ask me instead of assuming.

THE PROBLEM
An empty house stays dark all evening, and it shows from the street. I want it to look lived in: lights that come on and go off after dark, with no fixed pattern.

WHAT I WANT
A. A reusable routine: turn a given light on, wait a given duration, turn that same light off.
B. A regular check, not a fixed start time. With a fixed time, leaving five minutes later means nothing ever runs.
C. At each check, if I am away and it is dark, pick one light and one duration at random.
D. Several lights may be on at once, each with its own timer.

STARTING THRESHOLDS (to calibrate at my home)
- Check every 30 minutes.
- Start 30 minutes before sunset.
- No new light after 23:59.
- Duration: random, 5 to 30 minutes.
- List: about four lights visible from outside.

SAFEGUARDS (not negotiable)
- A new run must never cancel a timer still running, or that light never goes off.
- Only lights from my list.
- The duration must always be a valid delay: a badly formatted value makes the wait fail.
- Away state unknown or unavailable: do nothing.

TEST CASES
1. Away, dark, half-hour check -> one listed light comes on, then goes off 5 to 30 minutes later.
2. Not away, dark -> nothing.
3. Away, more than 30 minutes before sunset -> nothing.
4. Away, 20 minutes before sunset -> a light may come on.
5. I leave at 20:05 -> the simulation starts at the next half-hour check.
6. A second light is picked while the first is still on -> both stay on, each goes off at its own time.
7. Drawn duration of 5 minutes -> the light goes off after 5 minutes.
8. Check after 23:59 -> no new light.

METHOD
First give me a short plan and your questions. Then write the routine and the automation with my entities, explain each threshold, and show me how to test before enabling: run the routine by hand on one light with a short duration, and check that it goes off.
~~~~~
