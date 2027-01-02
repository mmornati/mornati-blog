---
title: "Smart VMC (Mechanical Ventilation System)"
url: https://blog.mornati.net/smart-vmc-mechanical-ventilation-system/
author: Marco Mornati
date: 2022-08-23
language: en
description: "Making a dual-speed mechanical ventilation system smart with Fibaro FGS-224 or Shelly, Home Assistant automation based on room humidity, and safe relay switching logic."
tags: ["smart-home","vmc","fibaro","shelly"]
translations:
  it: https://blog.mornati.net/it/vmc-smart-con-home-assistant.md
  fr: https://blog.mornati.net/fr/vmc-connectee-avec-home-assistant.md
---

# Smart VMC (Mechanical Ventilation System)

Making your home smart has several benefits, but the most important is that you can automate everything based on events: close the shutters if the sun is heating the house, turn off all the lights when you are leaving...
If well configured, it makes your home much more environmentally friendly.

Today I would like to talk about the "Mechanical Ventilation System" (VMC here in France): a system used to renew indoor air by reducing odors and humidity.

![Section of a house: fresh air enters through the living rooms and the VMC extracts it from the kitchen and the bathroom](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860126/blog/blog/smart-vmc-mechanical-ventilation-system/00-LPqvFMQf8.webp.webp)

Normally, the simplest device has 2 speeds (slow and fast), **runs 24/7**, and you manually change the speed with a switch.
This is exactly where automation becomes interesting. For example: if the humidity is too high in one of the rooms where the VMC extracts the air, we can automatically move to the fastest speed.
But how to proceed?

## VMC wiring diagram

![Wiring of a two-speed VMC: electrical panel, circuit breaker, wall switch, two capacitors and the motor](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860127/blog/blog/smart-vmc-mechanical-ventilation-system/01-fuATrrfe9.png.png)

In a two-speed VMC, there are two capacitors used to "help the engine" start and run at the correct speed; power goes to the engine via these two capacitors. The speed is selected with the proper wire, going through a single capacitor or through both.

## How to connect a smart module?

We need to choose a **double** switch smart module that can select slow or fast mode and send power "indefinitely" to the engine.
I'm saying this because online you can find a ton of tutorials talking about the "Fibaro Roller Shutter", the module used to automate covers. With the old version ([FGR-222](https://manuals.fibaro.com/roller-shutter-2/)), the device settings allow you to remove the "stop timer" (engine always on). With the new one ([FGR-223](https://manuals.fibaro.com/content/manuals/en/FGR-223/FGR-223-EN-T-v1.2.pdf)), Fibaro removed this setting and the engine stops after a while. It's now a dedicated cover device.

To automate the VMC (or anything requiring permanent power), on the Fibaro side, look at the FGS-xxx devices. The double switch is the [FGS-224](https://manuals.fibaro.com/smart-module/).

But Fibaro means the Z-Wave protocol, which requires a smart home hub that understands it. If you're just starting out or don't want a hub, check out the [Shelly modules](https://www.shelly.com/), which work over WiFi and simplify your setup. For the VMC, you need a two-channel relay: it was the Shelly 2.5 when I wrote this post, it is the [Shelly 2PM](https://www.shelly.com/products/shelly-2pm-gen3) today.
In my case, I already had a smart home hub and, given the location, I wasn't sure about the WiFi signal, so I preferred Fibaro with the FGS-224.

The wiring is really simple and you can follow the device documentation.

![Connection diagram of the FGS-224 double smart module, from the Fibaro documentation](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860127/blog/blog/smart-vmc-mechanical-ventilation-system/02-3zRo5_czU.png.png)

We can modify the first schema slightly and introduce our smart module:

![The same VMC wiring with the FGS-224 between the wall switch and the two speed wires](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860129/blog/blog/smart-vmc-mechanical-ventilation-system/03-RUbSwuz3s.png.png)

NB: if you choose a different module, check its documentation to be sure how to wire it.

The module provides power to the VMC via the Q1 and Q2 outputs, which you connect to the slow and fast speeds (it doesn't matter which one goes where, you can name them later in your smart home hub).

## Home Assistant integration and configuration

First of all, you need to pair the device, according to your earlier choice: WiFi, Z-Wave, with or without a hub...

Once the Fibaro module is paired, you have a new device with the following properties:

![The FGS-224 in Home Assistant, with its two switches named "VMC" and "(2)"](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860129/blog/blog/smart-vmc-mechanical-ventilation-system/04-ohNnA2ROY.png.png)

You don't need any specific setting on the device; the important part here is the 2 switches (in my screenshot "VMC" and "(2)"... no idea why by default it is named in this shitty way 😅).
Each one acts on a *Qx* output and, if wired correctly, sends power to the matching speed wire of the VMC.

⚠️ **WARNING:** never power on both switches at the same time. Your VMC might not appreciate it.

For this reason, in my installation, I based the switch changes on an `input_select` with 3 states: "Off", "Speed 1" and "Speed 2" (my screenshots show the French labels, "Vitesse 1" and "Vitesse 2").

```yaml
input_select:
  vmc:
    name: VMC State
    icon: mdi:fan
    options:
      - "Off"
      - "Speed 1"
      - "Speed 2"
```

Then 3 automations **react** to the `input_select` state change.

```yaml
automation:
  - id: vmc_slow
    alias: VMC Speed 1
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Speed 1"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc_2
      - delay: 5
      - service: switch.turn_on
        entity_id: switch.vmc

  - id: vmc_fast
    alias: VMC Speed 2
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Speed 2"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc
      - delay: 5
      - service: switch.turn_on
        entity_id: switch.vmc_2

  - id: vmc_off
    alias: VMC Off
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Off"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc_2
      - service: switch.turn_off
        entity_id: switch.vmc
```

The actions change the switches in an order that makes sure the 2 are never on at the same time:

```yaml
- service: switch.turn_off
  entity_id: switch.vmc_2
- delay: 5
- service: switch.turn_on
  entity_id: switch.vmc
```

It first switches off the one we don't need anymore, waits 5 seconds (or whatever... I don't think it's strictly necessary, but I preferred to keep it safe with a small delay) and then switches on the other one.

With a template sensor we can track the VMC status and speed (the older `platform: template` syntax no longer works since Home Assistant 2026.6):

```yaml
template:
  - sensor:
      - name: "VMC Status"
        unique_id: vmc_status
        icon: >
          {% if is_state('switch.vmc', 'on') and is_state('switch.vmc_2', 'off') %}
            mdi:fan-speed-1
          {% elif is_state('switch.vmc_2', 'on') and is_state('switch.vmc', 'off') %}
            mdi:fan-speed-2
          {% elif is_state('switch.vmc', 'off') and is_state('switch.vmc_2', 'off') %}
            mdi:fan-off
          {% else %}
            mdi:fan-alert
          {% endif %}
        state: >
          {% if is_state('switch.vmc', 'on') and is_state('switch.vmc_2', 'off') %}
            Speed 1
          {% elif is_state('switch.vmc_2', 'on') and is_state('switch.vmc', 'off') %}
            Speed 2
          {% elif is_state('switch.vmc', 'off') and is_state('switch.vmc_2', 'off') %}
            Off
          {% else %}
            failed
          {% endif %}
```

For a simple integration, this is everything you need. You can display everything in a dashboard card to control your VMC:

```yaml
type: entities
title: VMC
state_color: true
show_header_toggle: false
entities:
  - entity: sensor.vmc_status
    icon: ''
    secondary_info: last-changed
  - entity: input_select.vmc
```

giving you something like:

![Dashboard card with the VMC status and the speed selector, both on "Vitesse 1"](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860130/blog/blog/smart-vmc-mechanical-ventilation-system/05-RLCrhcYXQ.png.png)

## Full automation

This is quite cool, isn't it? But making the VMC smart means giving full autonomy to your home and always keeping the right parameters. If we keep only a manual button, there's not much difference from the original setup.

In my case, I installed [a Zigbee sensor](https://sonoff.tech/products/sonoff-zigbee-temperature-and-humidity-sensor-snzb-02p) in each room, giving me the temperature and the humidity (I have the SNZB-02, the link goes to its successor). Depending on the brand and the model, you can even have the pressure, the CO2 or several other parameters.

So we can easily automate based on room humidity!

```yaml
- id: shutdown_vmc_based_humidity
  alias: "Auto VMC Off: humidity < 55"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: numeric_state
      entity_id: sensor.humidity_114
      below: 55
    - condition: numeric_state
      entity_id: sensor.humidity_112
      below: 55
    - condition: numeric_state
      entity_id: sensor.humidity_93
      below: 55
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Off') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Off"

- id: startup_vmc_based_humidity
  alias: "Auto VMC Speed 1: 55 < humidity < 70"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: numeric_state
      entity_id: sensor.humidity_114
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_114
      below: 70
    - condition: numeric_state
      entity_id: sensor.humidity_112
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_112
      below: 70
    - condition: numeric_state
      entity_id: sensor.humidity_93
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_93
      below: 70
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Speed 1') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Speed 1"

- id: increase_vmc_speed_based_humidity
  alias: "Auto VMC Speed 2: humidity > 70"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: or
      conditions:
        - condition: numeric_state
          entity_id: sensor.humidity_114
          above: 70
        - condition: numeric_state
          entity_id: sensor.humidity_112
          above: 70
        - condition: numeric_state
          entity_id: sensor.humidity_93
          above: 70
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Speed 2') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Speed 2"
```

In my configuration, I'm checking 3 rooms: the kitchen, the bathroom and the toilet (each one has a VMC air vent). We need to be careful with the OR and AND conditions to prevent two actions from firing at the same time.

* If the humidity is below 55% **in all the rooms**: power off the VMC
* If the humidity is between 55% and 70% **in all the rooms**: Speed 1
* If the humidity is above 70% in **at least** one room: Speed 2

You can set whatever humidity values you want... on my side, I based the automation on the idea that the indoor humidity, to be comfortable, should be between 40% and 70%.

I'm using a time-based trigger rather than reacting directly to humidity, to prevent frequent speed changes around the threshold. With the time trigger, once changed, the speed is kept for at least 30 minutes.

When the conditions are met, the action changes the `input_select`, not the switches directly. This keeps our configuration safe, because only one component controls the VMC and the two switches. Even if two automations fire at the same time, they both change the same `input_select`, and the VMC ends up in a single, well-defined state.

When everything is set up, your VMC will react to humidity to keep a comfortable home environment.

![Home Assistant logbook: the VMC moves between speed 1 and speed 2, triggered by the automations](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860131/blog/blog/smart-vmc-mechanical-ventilation-system/06-wTKC5vwdA.png.png)
