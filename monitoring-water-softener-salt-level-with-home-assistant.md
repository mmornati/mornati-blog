---
title: "Monitoring Your Water Softener Salt Level with Home Assistant"
url: https://blog.mornati.net/monitoring-water-softener-salt-level-with-home-assistant/
author: Marco Mornati
date: 2026-08-16
language: en
description: "How to monitor your water softener salt level using a waterproof Zigbee water leak sensor and Home Assistant automation."
tags: ["smart-home","home-assistant","zigbee","zigbee2mqtt","water-softener","iot"]
translations:
  it: https://blog.mornati.net/it/sorvegliare-il-livello-del-sale-delladdolcitore-con-home-assistant.md
  fr: https://blog.mornati.net/fr/monitoring-water-softener-salt-level-with-home-assistant.md
---

# Monitoring Your Water Softener Salt Level with Home Assistant

If you have a water softener at home, you know how important it is to keep the salt reservoir filled. Running out of salt means hard water flowing through your home, which can damage appliances, leave scale deposits, and make your skin feel dry. But how do you know when it's time to refill before it's too late?

## The Smart Solution

Instead of manually checking the salt level (or forgetting to check until it's too late), you can implement a smart monitoring system using a **water leak sensor** placed directly in the salt tank. The concept is ingeniously simple:

> **When the salt level drops low enough that water reaches the sensor, it's time to refill.**

This approach works because in a water softener, the brine solution sits at the bottom of the tank. As salt dissolves, the water level remains stable, but when salt is nearly depleted, the sensor (placed at a strategic low point) gets wet - triggering an alert.

## The Recommended Device: Aqara Water Leak Sensor

I've been using the **Aqara Water Leak Sensor (model SJCGQ11LM)** for this purpose, and I recommend it for several reasons:

| Feature | Details |
|---------|---------|
| **Waterproof Rating** | **IP67** - Fully dustproof and waterproof |
| **Connectivity** | Zigbee (requires a compatible hub or Zigbee2MQTT) |
| **Battery Life** | Over 2 years on a single CR2032 battery |
| **Size** | Compact: 50mm diameter, fits easily in salt tanks |
| **Compatibility** | Works with Home Assistant via Zigbee2MQTT, ZHA, or Aqara Hub |

The **IP67 rating** is crucial here - the sensor will be submerged in water (or brine solution) regularly, and this rating ensures it can withstand being in the water without damage. The sensor detects water at just 0.5mm depth, making it perfect for early detection.

**Where to buy:**
- [Amazon](https://www.amazon.com/dp/B07D39MSZS)
- [AliExpress](https://www.aliexpress.com/item/4000071259351.html)
- [Domadoo (EU)](https://www.domadoo.fr/en/peripheriques/4519-aqara-capteur-d-eau-zigbee-6970504210257.html)

## Implementation

### 1. Zigbee2MQTT Configuration

First, ensure your sensor is paired with your Zigbee network. In your `zigbee2mqtt/configuration.yaml`, add a friendly name:

```yaml
'0x00158d00xxxxxxxx':
  friendly_name: water_sensor_softner
```

### 2. The Automation

This automation triggers when the water sensor detects water (meaning salt is low):

```yaml
- id: '1761499181494'
  alias: 'Water: Low Salt in Softener'
  description: Alert when water softener salt is low (sensor sits in salt tank; water reaching it means low salt).
  triggers:
  - entity_id: binary_sensor.water_sensor_softner_water_leak
    from: 'off'
    to: 'on'
    trigger: state
  conditions: []
  actions:
  - action: notify.notify
    data:
      message: '⚠️ Manque de sel dans l''adoucisseur ! Action requise : remplir le réservoir de sel.'
  mode: single
```

### How It Works

1. The sensor sits at the bottom of the salt tank, suspended above the brine solution
2. As long as there's enough salt, the sensor remains dry
3. When salt levels drop critically low, water contacts the sensor probes
4. The sensor sends a `water_leak: true` signal via Zigbee
5. Home Assistant detects the state change and triggers the automation
6. You receive a notification to refill the salt

## Customization Options

You can enhance this setup with:

- **Multiple notifications**: Add actions for email, Telegram, or voice announcements
- **Dashboard integration**: Add the sensor to your Home Assistant dashboard with a nice card
- **Historical tracking**: Monitor how often the sensor triggers to optimize your refill schedule
- **Smart valves**: Automatically shut off water if combined with a solenoid valve (advanced)

## Do the Same at Home, with Your AI Assistant

The YAML above is specific to my house: my sensor, my entity names, my notification service. Copying it would not get you far. What travels from one home to another is the intent, the rules and the safeguards, so here is the recipe to give to your own AI assistant (Claude, ChatGPT, the one you use), ideally connected to your Home Assistant. It tells it to start from your devices, not mine.

**A recipe for your AI assistant**

My code would not work in your home: different devices, different sensors. Give this recipe to your AI assistant instead. It describes the intent, the rules, the safeguards and test cases taken from my data, and asks the assistant to start from your own setup.

~~~~~text
RECIPE: water softener salt level alert (Home Assistant)
Source: https://blog.mornati.net/monitoring-water-softener-salt-level-with-home-assistant/

You are going to help me build this automation in MY Home Assistant. Do not copy someone else's code: start from my devices.

BEFORE WRITING ANYTHING
1. Find my water leak sensors and what each one exposes: wet/dry state, battery, availability.
2. Ask me which one sits in the softener salt tank. Do not guess from its name.
3. List the notification services I already use.
4. Ask me your questions, then wait for my answers: is the sensor made for immersion (the post uses an IP67 one), how high it sits in the tank, who must be warned and how.
If you have no access to my Home Assistant, ask me instead of assuming.

THE PROBLEM
A softener with no salt left sends hard water through the house: scale, damaged appliances. I want to be warned before the salt runs out, without opening the tank to look.

WHAT I WANT
A. A leak sensor sits low in the salt tank. With enough salt it stays dry. When the salt is nearly gone, water reaches it: that is the signal.
B. When the sensor goes from dry to wet, send me one notification: salt is low, refill the tank.
C. One alert per event, no repeat while the sensor stays wet.
D. Optional, ask me first: other channels (email, Telegram, voice), a dashboard card, a history of triggers.

STARTING THRESHOLDS (to calibrate at my home)
- Trigger: the dry -> wet transition, with no delay.
- The post's sensor reacts to 0.5 mm of water, so its height in the tank decides how early I am warned. Help me choose it.

SAFEGUARDS (not negotiable)
- Sensor unavailable or unknown: do nothing. It is not a low salt alert.
- A sensor coming back from unavailable must not alert: only a real dry -> wet change counts.
- This automation only notifies. It never touches a valve or the water supply unless I ask explicitly.

TEST CASES
1. Enough salt, sensor dry -> nothing happens.
2. Sensor goes from dry to wet -> one notification: salt low, refill the tank.
3. Sensor stays wet for days -> no second notification.
4. Sensor unavailable, then back, wet or dry -> no alert.
5. Tank refilled, sensor dry again, wet again later -> a new notification.

METHOD
First give me a short plan and your questions. Then write the automation with my entities, explain each choice, and show me how to test it before enabling it, for example by dipping the sensor in a glass of water. Add the options only once the basic alert works.
~~~~~


## Conclusion

This simple yet effective DIY solution transforms your water softener into a smart appliance. No more guessing or unexpected hard water days. The total cost is under €30 for the sensor, and the peace of mind is priceless.

---

**Related Articles:**
- [Integrating the Everblue Smart Water Meter with Home Assistant](https://blog.mornati.net/integrating-the-everblue-smart-water-meter-with-home-assistant/)
- [Home Assistant: Use Zigbee Buttons to Control Other Protocol Devices](https://blog.mornati.net/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices/)
- [Home Assistant: Control Your Covers Based on Temperature](https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature-v2/)
