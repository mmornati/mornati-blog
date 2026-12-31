---
title: "Inkplate 10 Home Assistant Board"
categories:
- smart-home
tags:
- dashboard
- smart-home
- home-assistant
description: "Build a physical Home Assistant dashboard using the Inkplate 10 e-ink screen with ESP32: a battery-powered, low-profile display for your smart home."
date: '2022-10-30T19:28:34.037000+00:00'
slug: inkplate-10-home-assistant-board
translationKey: inkplate-10-home-assistant-board
---

When you move everything to "smart", you might lose some information. What if your room temperature is measured and sent to a "computer" to show it on a dashboard? How do you see the information without a phone or PC?
It becomes interesting, even necessary, to have a physical display somewhere.

I spent time looking into using a tablet, but the battery life and the high-tech look don't fit everyone's style.
So after a long period, I found a good alternative using an e-ink screen with an ESP32 microcontroller.

![The Inkplate 10 in its box, with its welcome picture on the e-ink screen](/images/inkplate-10-home-assistant-board/00-0tdqckze3.jpeg)

## Device Description

I bought an [Inkplate 10](https://www.crowdsupply.com/soldered/inkplate-10), which offers a good-sized display in a complete package. The ESP32 microcontroller comes with built-in WiFi and is widely used in smart home devices today. This gives you access to many pre-built resources for any kind of usage.

The board I received has a missing GPIO controller, as noted on the sticker, due to the current chip shortage. 😱 Not critical for me since I didn't plan to use it.

![The sticker on the board: the MCP23017 chip was removed because of the chip shortage](/images/inkplate-10-home-assistant-board/01-GjBTMnTIT.png)

To complete the setup, you'll want to buy a 3.7V battery pack. This lets you use the Inkplate without a permanent power connection, so you can place it almost anywhere in your house.

![The 3.7V 1800mAh battery with its connector](/images/inkplate-10-home-assistant-board/02-Jue_tpJi7.jpeg)

![The battery connected to the Inkplate board](/images/inkplate-10-home-assistant-board/03-rpm2PbHaq.jpeg)

> **Warning:** be careful about battery polarity, there are many models with reversed polarity online.

## Device Configuration

To start using the Inkplate you just need to flash a firmware to the ESP32 and do whatever you want: you have a screen, you have a microcontroller... a few lines of code and there you go.
In my case, I just wanted to display a Home Assistant dashboard, updated periodically throughout the day.
Looking online, you'll surely find what you need without spending much time. For me, the [HomePlate](https://github.com/lanrat/homeplate) repository had everything I needed to start, with a ready-to-go firmware.

There are very few steps:

* connect the device to your computer via USB-C
* flash the firmware from the [HomePlate web installer](https://lanrat.github.io/homeplate/), with Chrome or Edge
* connect to the `HomePlate-Setup` WiFi network created by the device, and enter your WiFi, MQTT, and image URL. The board needs the image already converted: that's the next chapter

When I installed mine, these settings were in a `config.h` file and I had to build the firmware myself. You can still do it with the PlatformIO CLI (on Mac, `brew install platformio`):

```bash
pio run -e inkplate10 -t upload
```

![The PlatformIO build output, finished with success](/images/inkplate-10-home-assistant-board/04-Lq5BQiWrB.png)

![The Inkplate plugged in with USB-C, still on its welcome picture](/images/inkplate-10-home-assistant-board/05-G4Z2E52BN.jpeg)

![The Inkplate and its first dashboard](/images/inkplate-10-home-assistant-board/06-kxMo2N4f3.jpeg)

## Create HA Board Image

As described in the repository, there is a simple way to create a board image. Once again, this is something you can find online: [hass-lovelace-kindle-screensaver](https://github.com/sibbl/hass-lovelace-kindle-screensaver).

There is a simple `docker-compose.yaml` file you have to configure with your HA information and start up. I preferred to run it on a separate Raspberry Pi I was already using for some other tools.

```yaml
services:
  app:
    image: sibbl/hass-lovelace-kindle-screensaver:latest
    environment:
      - HA_BASE_URL=http://192.168.xx.xx:8123
      - HA_SCREENSHOT_URL=/lovelace-kiosk/0?kiosk
      - HA_ACCESS_TOKEN=xxxxx
      - CRON_JOB=*/5 * * * *
      - RENDERING_TIMEOUT=30000
      - RENDERING_DELAY=0
      - RENDERING_SCREEN_HEIGHT=825
      - RENDERING_SCREEN_WIDTH=1200
      - GRAYSCALE_DEPTH=8
      - OUTPUT_PATH=/output/cover.png
      - LANGUAGE=en
      - ROTATION=0
      - SCALING=1
    ports:
      - 5000:5000
    volumes:
      - ./output/:/output
```

Some important things here:

* `CRON_JOB` controls how often screenshots are taken: here, every 5 minutes
* `RENDERING_SCREEN_HEIGHT` and `RENDERING_SCREEN_WIDTH` should match the Inkplate screen size
* `ROTATION` depends on how you want to display your board (horizontal or vertical)
* `HA_ACCESS_TOKEN` is a long-lived access token, created from your Home Assistant profile

The image to give to HomePlate is then served on port 5000 of this machine.

Now that everything is configured you can enjoy your physical dashboard.

![The Home Assistant dashboard on the Inkplate, in a wooden picture frame](/images/inkplate-10-home-assistant-board/07-vKgOU_458.jpeg)
