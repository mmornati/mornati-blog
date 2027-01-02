---
title: "Home Assistant: detect washing machine cycle completion"
url: https://blog.mornati.net/homeassistant-detect-washing-machine-cycle-completion/
author: Marco Mornati
date: 2022-10-11
language: en
description: "Detect when your washing machine cycle completes using Home Assistant and a smart plug with power monitoring — compare WiFi, Zigbee, and Z-Wave options."
tags: ["automation","home-assistant","power"]
translations:
  it: https://blog.mornati.net/it/rilevare-la-fine-del-ciclo-della-lavatrice-con-home-assistant.md
  fr: https://blog.mornati.net/fr/detecter-la-fin-de-cycle-dune-machine-a-laver-avec-home-assistant.md
---

# Home Assistant: detect washing machine cycle completion

Washing machines or whatever, there are some devices in our houses that are located far from the living areas. So, how do you know when it's time to take the laundry out without checking every 5 minutes? I know, we have a clock and that should be enough, but if you have Home Assistant, you can easily configure it to notify you when the washing machine cycle is completed.

## Track the consumption

If your washing machine is not connected by itself, you can track it using a plug that measures power consumption. There are a lot of devices on the market today with this function.

### WiFi

Without any other protocol, you can buy a WiFi smart plug with a power meter. On my side, I have a couple of [Konyks](https://konyks.com/produit/priska-mini-3-fr/) plugs.

![The Konyks Priska Mini 3 FR smart plug on the shop page](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860029/blog/blog/homeassistant-detect-washing-machine-cycle-completion/00-QTMqoASet.png.png)

The advantage, more than the protocol, is that this kind of device is usually quite cheap. The downside is that you need a WiFi signal where your washing machine is installed.

You can control them in the Tuya/Konyks application or add them to Home Assistant, which gives you start/stop and meter information.

![Power history of the washing machine in Home Assistant: a peak above 2,000 W, then smaller ones until the end of the cycle](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860030/blog/blog/homeassistant-detect-washing-machine-cycle-completion/01-JoFOSUy18.png.png)

![The plug in Home Assistant: switch, power, current and voltage](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860031/blog/blog/homeassistant-detect-washing-machine-cycle-completion/02-dpBZg-7k_.png.png)

### Zigbee

If you already use this protocol (the one behind Philips Hue) and would like to benefit from its powerful mesh network, there are plenty of alternatives at a reasonable price.
For example, I'm also using the Smart Plug from [Innr](https://innr.com/), which works very well.

![The Innr Zigbee 3.0 smart plug on the shop page](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860032/blog/blog/homeassistant-detect-washing-machine-cycle-completion/03-Ub3kYaHvB.png.png)

It exposes the same information as the WiFi (Tuya) one.

![Values exposed by the Innr plug: power, current, voltage, state, energy and link quality](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860032/blog/blog/homeassistant-detect-washing-machine-cycle-completion/04-uEOdJ_LBP.png.png)

I'd suggest this type of device if you already have other Zigbee devices extending the signal, so that it easily reaches any remote corner of your home.

### Z-Wave

It offers the same benefits as Zigbee, but since manufacturers need a license to produce devices using this protocol, the price is much higher.
Fibaro produces excellent Z-Wave devices. I have used one of them for the last 4 years and it is excellent in everything. It has many more features and settings than the other two.

![The Fibaro Wall Plug and its box](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860033/blog/blog/homeassistant-detect-washing-machine-cycle-completion/05-IXinP8KbX.png.png)

![Consumption values exposed by the Fibaro plug in Home Assistant](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860035/blog/blog/homeassistant-detect-washing-machine-cycle-completion/06-axfvGjJsf.png.png)

> **Warning:** one thing to consider when choosing your smart plug, regardless of the protocol, is the maximum power it can provide (in watts). If you connect an appliance that needs more than that, the plug will cut the power because it thinks there is a problem. I had this issue for several weeks with the Fibaro Z-Wave plug before realizing it wasn't the right one for the job 😅

## Configuring the notification

Once a smart plug measures the power consumption of your washing machine, you have everything you need to configure Home Assistant.

First of all, we need to create a `binary_sensor` to detect whether the machine is working or not. All the plugs we've seen have ON/OFF information, but that only tells you if the plug is supplying power, not if the machine is actually running.

In your `configuration.yaml` you can create the binary sensor like this (the older `platform: template` syntax no longer works since Home Assistant 2026.6):

```yaml
template:
  - binary_sensor:
      - name: "Washing machine"
        unique_id: washing_machine
        state: "{{ states('sensor.machine_a_laver_power_consumption') | float(0) > 10 }}"
        delay_on: "00:00:30"
        delay_off: "00:00:30"
```

This checks `sensor.machine_a_laver_power_consumption`. When it stays over 10 W for 30 seconds, the binary sensor turns `on`. When it stays at 10 W or below for 30 seconds, it goes back to `off`.

Then, with this binary sensor, you can create an automation that acts when it turns on or off. For example, to be notified:

```yaml
- id: washing_machine_working
  alias: Washing machine running
  trigger:
    - platform: state
      entity_id: binary_sensor.washing_machine
      from: "off"
      to: "on"
  action:
    - service: notify.notify
      data:
        message: "Washing machine running: {{ states('sensor.machine_a_laver_power_consumption') }} W."

- id: washing_machine_finished
  alias: Washing machine cycle completed
  trigger:
    - platform: state
      entity_id: binary_sensor.washing_machine
      from: "on"
      to: "off"
  action:
    - service: notify.notify
      data:
        message: "Washing machine cycle completed."
```

With this, you'll get a notification on your phone when the washing machine starts and another one when the cycle is over. Here is the one from my dryer ("dryer cycle completed", in French), which works the same way:

![Phone notification from Home Assistant: "Cycle seche linge terminé."](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860035/blog/blog/homeassistant-detect-washing-machine-cycle-completion/07-r1cblc8MM.png.png)

That's all. You can now imagine cool automations with your devices... a smart home is great and can help optimize your energy usage!
