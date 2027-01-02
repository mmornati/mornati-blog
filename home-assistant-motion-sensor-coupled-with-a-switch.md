---
title: "Home Assistant: motion sensor coupled with a switch"
url: https://blog.mornati.net/home-assistant-motion-sensor-coupled-with-a-switch/
author: Marco Mornati
date: 2023-01-02
language: en
description: "Use a motion sensor and an input boolean to prevent outdoor lights from turning off when manually switched on."
tags: ["automation","home-assistant","motion-sensor"]
translations:
  it: https://blog.mornati.net/it/sensore-di-movimento-e-interruttore-con-home-assistant.md
  fr: https://blog.mornati.net/fr/home-assistant-motion-sensor-coupled-with-a-switch.md
---

# Home Assistant: motion sensor coupled with a switch

Have you ever waved your arms at a motion sensor to turn on your outdoor light while having dinner on the deck? It happened to me all the time and was really frustrating... so I created an automation to stop it! 😎

**What do you need?**

* A smart bulb (or equivalent to control a bulb)
* A smart motion sensor
* An `input_boolean` to remember how the light was turned on

## Input Boolean

Nothing special here, you just need to put it within your `input_boolean.yaml` file or directly in the `configuration.yaml`, depending on how you are managing your Home Assistant configuration.
To simplify things, I put this in my global configuration file:

```yaml
input_boolean: !include components/input_boolean.yaml
```

This lets you keep all boolean configurations in one file.

Another approach, which I use for automations, is to use a folder and let Home Assistant merge everything:

```yaml
automation: !include_dir_merge_list automations/
```

This lets you put one YAML per automation, keeping things organized.

Back to our boolean. What to put in the file:

```yaml
terrasse_salon_auto_on:
  name: Terrasse Salon Motion ON
  icon: mdi:lightbulb
```

This will create an `input_boolean` named `terrasse_salon_auto_on` we will use later in our automation.

## The Automation

We have two automations: one for power-on, one for power-off.

```yaml
- alias: Terrasse Salon ON
  id: terrasse_salon_on
  trigger:
    - platform: state
      entity_id: binary_sensor.motion_salon_occupancy
      to: "on"
  condition:
    - condition: state
      entity_id: light.terrasse_salon
      state: "off"
    - condition: numeric_state
      entity_id: sensor.motion_salon_illuminance_lux
      below: 50
    - condition: state
      entity_id: input_boolean.terrasse_motion_sensor_enabled
      state: "on"
  action:
    - service: light.turn_on
      target:
        entity_id: light.terrasse_salon
    - service: input_boolean.turn_on
      target:
        entity_id: input_boolean.terrasse_salon_auto_on

- alias: Terrasse Salon OFF
  id: terrasse_salon_off
  trigger:
    - platform: state
      entity_id: binary_sensor.motion_salon_occupancy
      to: "off"
      for:
        minutes: 2
  condition:
    - condition: state
      entity_id: light.terrasse_salon
      state: "on"
    - condition: or
      conditions:
        - condition: state
          entity_id: input_boolean.terrasse_salon_auto_on
          state: "on"
        - condition: state
          entity_id: input_boolean.ignore_light_manual_on
          state: "on"
  action:
    - service: light.turn_off
      target:
        entity_id: light.terrasse_salon
    - service: input_boolean.turn_off
      target:
        entity_id: input_boolean.terrasse_salon_auto_on
```

Let's go through each part to understand how it works.

### The Trigger

We want to control the light based on motion detection, so we use a state trigger on the motion sensor.

```yaml
trigger:
  - platform: state
    entity_id: binary_sensor.motion_salon_occupancy
    to: "on"
```

When the occupancy sensor turns on, the automation triggers.

For the off trigger, we improve it slightly to prevent flickering when movement isn't constant.

```yaml
trigger:
  - platform: state
    entity_id: binary_sensor.motion_salon_occupancy
    to: "off"
    for:
      minutes: 2
```

The `for: minutes` handles this: if occupancy is off for 2 minutes, the action triggers.

### The Conditions

When there's motion, when should the light turn on? When it's dark and the light is off, of course.

```yaml
condition:
  - condition: state
    entity_id: light.terrasse_salon
    state: "off"
  - condition: numeric_state
    entity_id: sensor.motion_salon_illuminance_lux
    below: 50
  - condition: state
    entity_id: input_boolean.terrasse_motion_sensor_enabled
    state: "on"
```

* The `state` part is checking if the light is off
* `numeric_state` checks the motion sensor's illuminance value. What value to use? I ran some tests. 0 would work (no light), but I moved it up slightly to also trigger in low light.
* The last `state` is another `input_boolean` that can completely disable the light. I use this at night: if the alarm is on, no one will be outside, so motion shouldn't turn on the light.

The power-off automation is similar, but this is where the magic happens with our `input_boolean`.

```yaml
condition:
  - condition: state
    entity_id: light.terrasse_salon
    state: "on"
  - condition: or
    conditions:
      - condition: state
        entity_id: input_boolean.terrasse_salon_auto_on
        state: "on"
      - condition: state
        entity_id: input_boolean.ignore_light_manual_on
        state: "on"
```

* The light must be on.
* The `input_boolean` we configured. The light turns off only if it was turned on by automation. If we turned it on manually, the flag stays false and the light won't turn off automatically.
* There's also an `or` condition with a second boolean that overrides this: it forces the light off regardless of how it was turned on.

### The Action

If conditions are met, the light turns on or off — and we also control the `input_boolean`.

```yaml
action:
  - service: light.turn_on
    target:
      entity_id: light.terrasse_salon
  - service: input_boolean.turn_on
    target:
      entity_id: input_boolean.terrasse_salon_auto_on
```

The turn-on script fires two services: one for the light, one to set the boolean to `true`. This marks that the light was turned on by automation.
This is the simplest way I've found, but there are other approaches.

The power-off does the opposite: it sets the flag back to false.

```yaml
action:
  - service: light.turn_off
    target:
      entity_id: light.terrasse_salon
  - service: input_boolean.turn_off
    target:
      entity_id: input_boolean.terrasse_salon_auto_on
```

## Do the same at home, with your AI assistant

The YAML above is specific to my house: my deck, my entity names, a lux threshold tuned for my sensor. Copying it would not get you very far. What travels from one home to another is the intent, the rules and the cases to test, so here is the recipe to give to your own assistant (Claude, ChatGPT, the one you use), ideally connected to your Home Assistant.

**A recipe for your AI assistant**

My code would not work in your home: different devices, different sensors. Give this recipe to your AI assistant instead. It describes the intent, the rules, the safeguards and test cases taken from my data, and asks the assistant to start from your own setup.

~~~~~text
RECIPE: a light driven by a motion sensor and by a switch (Home Assistant)
Source: https://blog.mornati.net/home-assistant-motion-sensor-coupled-with-a-switch/

You are going to help me build this automation in MY Home Assistant. Do not copy someone else's code: start from my devices.

BEFORE WRITING ANYTHING
1. Find the light to control (a smart bulb, or whatever switches the bulb) and tell me how it can be turned on by hand: wall switch, app, dashboard.
2. Find the motion sensor covering that area: its occupancy entity, and whether it reports illuminance. If it does not, look for another light level source.
3. Look at the automations that already turn this light on or off.
4. Ask me the useful questions, then wait for my answers: when motion must not turn the light on (for me, at night when the alarm is armed), and whether I want a way to force the automatic switch-off even after a manual switch-on.
If you have no access to my Home Assistant, ask me for this information instead of assuming it.

THE PROBLEM
A motion sensor turns my outdoor light on, then off when nobody moves. When we sit still, at dinner on the deck for example, the light goes off and we have to wave our arms to get it back. A light I turned on myself must stay on.

WHAT I WANT
A. Turn on with motion. Motion detected, light off, dark enough, motion lighting enabled: turn the light on and remember that the automation did it (a helper such as an input_boolean).
B. Turn off only what the automation turned on. No motion for a while and the light is on: turn it off only if the marker is set, then clear the marker.
C. Leave manual switch-ons alone. A light turned on by hand has no marker, so motion never turns it off.
D. Two helpers for me: one that disables motion lighting completely, one that forces the automatic switch-off whatever turned the light on.

STARTING THRESHOLDS (to calibrate at my home, do not take them for granted)
- Dark enough: illuminance below 50 lx, measured by the motion sensor itself. 0 would work, the value was raised a little to also trigger in low light.
- No motion: occupancy off for 2 minutes, to avoid flickering when movement is not constant.

SAFEGUARDS (not negotiable)
- Never turn off a light that was turned on by hand, unless the override helper is on.
- Motion never turns the light on while motion lighting is disabled.
- Motion sensor or illuminance unavailable or unknown: do nothing, in both directions.
- Every automatic switch-off clears the marker.

TEST CASES (from the original post)
1. Motion, light off, below 50 lx, motion lighting enabled -> light on, marker set.
2. Motion, 50 lx or more -> nothing.
3. Motion in the dark, alarm armed, motion lighting disabled -> nothing.
4. Light turned on by hand, dinner on the deck, nobody moves for more than 2 minutes -> the light stays on.
5. Light turned on by motion, no motion for 2 minutes -> light off, marker cleared.
6. Light turned on by motion, motion stops for less than 2 minutes then resumes -> the light stays on, no flicker.
7. Light turned on by hand, override helper on, no motion for 2 minutes -> light off.
8. Motion while the light is already on by hand -> nothing, the marker stays off.

METHOD
First give me a short plan and your questions. Then write the automation with my entities, explain each threshold, and show me how to test it before enabling it: by setting the helpers and the sensor states by hand in the developer tools, one test case at a time.
~~~~~
