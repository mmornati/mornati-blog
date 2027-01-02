---
title: "Qubino ZMNHJD1 and Home Assistant installation"
url: https://blog.mornati.net/qubino-zmnhjd1-and-home-assistant-installation/
author: Marco Mornati
date: 2018-11-03
language: en
description: "Setting up the Qubino ZMNHJD1 pilot wire module for electric radiator control via Z-Wave Plus and Home Assistant, including temperature sensor integration and automation configuration."
tags: ["qubino","home-assistant","zwave","radiator","smart-home"]
translations:
  it: https://blog.mornati.net/it/installare-il-qubino-zmnhjd1-con-home-assistant.md
  fr: https://blog.mornati.net/fr/installer-le-qubino-zmnhjd1-avec-home-assistant.md
---

# Qubino ZMNHJD1 and Home Assistant installation

## Overview

The first device I added to my smart home after the Z-Wave protocol is the [**Qubino ZMNHJD1**](https://www.amazon.co.uk/dp/B01HHCCVGY) module.

![The Qubino ZMNHJD1 module, with the pilot wire and Z-Wave Plus logos](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860108/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/01-0_YtmUpzsaHP6Kl9mP.jpg.jpg)

This is a pilot wire module for an electric radiator working on the Z-Wave Plus network. You can also add a temperature sensor to it and use it to script the radiator control.
You can link this module to an electric radiator with 4 or 6 orders.

![The control panel of an electric radiator, with the mode selector and the temperature wheel](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860109/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/03-0_2JdxUAumH385qHvX.jpg.jpg)

![The same controls on top of my radiator](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860110/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/05-0_LcA18KHK1bfeBwOc.jpg.jpg)

The Qubino remotely controls (via Z-Wave) the mode selector of your radiator, not the temperature directly. But, depending on the order, the temperature changes.

## Installation

The installation is really easy, and the instructions that come with the module (or online) can help you reach your goal.

In the end, just link the power to the "L" and "N" connectors of the Qubino module, and then the pilot wire to the "Q" one.

> **Warning:** you are working on 230 V. Turn off the power at the electrical panel first.

Yeah I know, I didn't use the right cables… but I had nothing else at home and I wanted to use it as soon as possible.
In my case, I also added the [ZMNHEA1](https://www.amazon.co.uk/dp/B00R6FH410) temperature sensor to the module.

## Home Assistant Configuration

> **Note:** the screenshots are from 2018, with the old Z-Wave integration. Today you use [Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/), and the screens and entity names are different. The principle and the values are the same.

Once completed, you can add the module to your Z-Wave network: press the module button for 5 seconds (all the instructions are with the module) and then do a similar operation on your Z-Wave "server" (Home Assistant in my case).

![The Z-Wave commands in Home Assistant, with the Add Node Secure button highlighted](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860111/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/07-0_WZlVVwLsW0inKbXn.png.png)

Click on the **Add Node Secure** button in the Z-Wave configuration section to start the search.
If all worked well, you will find the new Qubino device in the list of linked nodes.

![The list of nodes: the Z-Stick and the Qubino ZMNHJD1](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860112/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/09-0_5gxg2zW_ltxiOD97.png.png)

## Qubino Configuration

The last step is configuring your electric radiator in Home Assistant.
The list of available sensors and commands, visible in the node panel of the Qubino device, should look like this one:

![The entities of the Qubino node: level, three binary sensors, switch and temperature](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860114/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/11-0_ygKR_s_ZzAyi8W3D.png.png)

- **pilot_wire_level**: the value set on the pilot wire. This is the one that defines the order
- **pilot_wire_switch**: turns the pilot wire output on or off
- **pilot_wire_temperature**: the temperature, if you linked the sensor

The other entities are useful only if you connected the optional buttons to your Qubino.

**Yes, but what are the correct values to set for each order?**
In the following table (in French), available on the net, you can figure out what to do…

![The six pilot wire orders and their electrical signals: comfort, comfort -1, comfort -2, eco, frost protection, stop](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860115/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/13-0_yCme20J1CVvAQ1vv.jpg.jpg)

Maybe… Ok, definitely not easy to figure out the right values. In my case, I spent several hours before figuring out what to put in the configuration (and once again, the internet was my friend) and a couple of months to be sure about it, because I installed it at the end of the summer and the radiator wasn't working yet.

The module manual gives these ranges, in percent:

| Order | Level (%) |
|---|---|
| Comfort | 51–99 |
| Comfort -1 | 41–50 |
| Comfort -2 | 31–40 |
| Eco | 21–30 |
| Anti Freeze | 11–20 |
| Stop | 0–10 |

## Automations

Here is what I configured for my 6-order radiator, in the **automations.yaml** file. The values are inside each range, and in percent (`brightness_pct`): with `brightness`, Home Assistant expects a value between 0 and 255.

```yaml
- id: qubino_comfort
  alias: Set Qubino to Comfort
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Comfort"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 99

- id: qubino_comfort_1
  alias: Set Qubino to Comfort -1
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Comfort -1"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 45

- id: qubino_comfort_2
  alias: Set Qubino to Comfort -2
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Comfort -2"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 35

- id: qubino_eco
  alias: Set Qubino to Eco
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Eco"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 25

- id: qubino_anti_freeze
  alias: Set Qubino to Anti Freeze
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Anti Freeze"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 15

- id: qubino_stop
  alias: Set Qubino to Stop
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Stop"
  action:
    - service: light.turn_off
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
```

I then added a simple input to quickly choose the radiator status. The names must be exactly the same as in the automations:

```yaml
input_select:
  qubino:
    name: Qubino Modes
    options:
      - Stop
      - Anti Freeze
      - Eco
      - Comfort -2
      - Comfort -1
      - Comfort
    initial: Comfort
```

This gives you a combo box with the allowed values for your Qubino.

![The Qubino Modes list in Home Assistant, set to Eco](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860116/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/15-0_LkwbPe4ik82Hluku.png.png)

And then for sure, you can add the temperature sensor somewhere in your interface. A complete card using all the commands can look like this one:

![A card with the temperature, the switch, the level, the six automations and the mode list](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710925/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/17-0_yFRDa8ppqqo0MbDM.png.png)

## A simpler way

Since then, there is a Home Assistant integration that does all of this for you: [Pilot Wire](https://github.com/piitaya/ha-pilot-wire), by piitaya. It turns the Qubino light into a real `climate` entity, with one preset for each order. No automations or lists to write. It replaces my own version, `home-assistant-qubino-wire-pilot`, which I no longer maintain.

Are you ready for winter? :)
