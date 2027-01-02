---
title: "Smart Water Heater with Home Assistant and Shelly device"
url: https://blog.mornati.net/smart-water-heater-with-home-assistant-and-shelly-device/
author: Marco Mornati
date: 2022-08-24
language: en
description: "Replacing a dumb timer with a Shelly Plus 1 smart switch to control a water heater via Home Assistant, with vacation detection to avoid heating when nobody's home."
tags: ["automation","smart-home","home-assistant","shelly"]
translations:
  it: https://blog.mornati.net/it/scaldabagno-smart-con-home-assistant-e-shelly.md
  fr: https://blog.mornati.net/fr/chauffe-eau-connecte-avec-home-assistant-et-shelly.md
---

# Smart Water Heater with Home Assistant and Shelly device

I continue to make my home smarter and, hopefully, to reduce the electricity bill by being more environmentally friendly... if adding electric devices can be considered that 😩

This time, I want to share how I made my water heater smarter, inspired by looking at my electricity consumption graph during a 2-week holiday.

![Hourly energy usage of the house on August 13: a peak of more than 5 kWh in the night, then a low and flat consumption all day](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860132/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/00-Qpqvjva8r.png.png)

During the night, consumption was higher than during the day; the rest of the time there were only the smart devices, the internet box, the cameras... Why? Because our water heaters (we have 2) were statically configured to work every night at about 2 o'clock. Nobody was going to use the water... and it was being heated every day. 😱😱 That made me crazy... I could have shut them down before leaving (but I forgot)... and then, on the first day back, we would have had no hot water (since it takes hours to heat).

## Water heater power circuit

In my case, I had a day/night contactor controlled by an electronic timer.

![Wiring before: electricity meter, circuit breakers of 2 A and 25 A, timer, day/night contactor and water heater](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860133/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/01-m3eZEmNor.png.png)

There is a 25 A circuit used to power the water heater and a second one, 2 A, powering the timer and giving the signal to the day/night contactor.
When the timer sends the signal, the contactor lets the power of the 25 A circuit flow to the water heater.
In some cases, the signal comes from the utility company's meter instead of a timer, but the process is the same.

## Which module?

It depends on your setup, but keep in mind that a water heater is a high-power device: it's probably not a good idea to power it directly through a smart switch.
Following the previous diagram, the easiest way to make it smarter is to replace the timer with a smart switch.

After some research, I decided to try a Shelly device: the Shelly Plus 1 (its current version is the [Shelly 1 Gen3](https://www.shelly.com/products/shelly-1-gen3)).
I only needed a small change to my electrical configuration:

![Wiring after: the Shelly module takes the place of the timer and controls the contactor](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860134/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/02-4lwzcBNDW.png.png)

Now the signal that activates the day/night contactor comes from the Shelly device.
Quite easy, isn't it? 😎

## Configuration

First of all, you need to configure the device within the Shelly application. Just follow the instructions provided with the device and in a couple of minutes you are ready to go.

![The Shelly application with my two water heaters, "Cumulus 1" and "Cumulus 2"](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860135/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/03-kOUyeW_Mm.png.png)

If you don't have a smart home hub, you can configure everything within the Shelly app:

![Weekly schedule in the Shelly application: days, time and action](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860136/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/04--cvUhUQmR.png.png)

To use it with Home Assistant, you may need to update the Shelly firmware first (from within the app).

## Home Assistant

To import your Shelly device into Home Assistant, install the [Shelly integration](https://www.home-assistant.io/integrations/shelly/) and provide your device's IP.

![The Shelly Plus 1 in Home Assistant, with its switch and the two automations that turn it on and off](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860137/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/05-m3Mhe202a.png.png)

There are settings for full control within Home Assistant (update, reboot), but for the water heater you just need the switch.

From here, it's like any other automation. How do you want to control it? When? Based on a sensor? Configure accordingly.

In my case, the French utility company gives me 2 time windows each day at a reduced rate: one during the night and one during the day. I decided to run it during the night window.

```yaml
- id: water_heater_on
  alias: "Water Heater ON"
  trigger:
    - platform: time
      at: "01:24:00"
  condition:
    - condition: state
      entity_id: input_boolean.vacation
      state: "off"
  action:
    - service: switch.turn_on
      entity_id: switch.shellyplus1_XXXXXXXX_switch_0

- id: water_heater_off
  alias: "Water Heater OFF"
  trigger:
    - platform: time
      at: "07:24:00"
  action:
    - service: switch.turn_off
      entity_id: switch.shellyplus1_XXXXXXXX_switch_0
```

Coming back to my initial frustration, there's an added condition compared to my old static configuration:

```yaml
condition:
  - condition: state
    entity_id: input_boolean.vacation
    state: "off"
```

The water heater turns on at the scheduled time, but only if I'm not on holiday. Hopefully, I'll be able to be greener 😎
