---
title: "398 days behind a mirror: the Zigbee module that came back at a quarter past midnight"
categories:
- smart-home
tags:
- home-assistant
- zigbee
- zigbee2mqtt
- sonoff
- esp32
- ai
- claude
- prompt
date: '2027-01-26T09:00:00+01:00'
draft: false
slug: 398-days-behind-a-mirror-the-zigbee-module-that-came-back
translationKey: zigbee-module-behind-the-mirror
cover: cover.jpg
showHero: true
keyfigure: '398 days offline, a third of a second to come back'
description: "A Sonoff ZBMINIL2 module is locked behind a large mirror, with no button within reach, and it did not follow when the house changed Zigbee network. I switched the old network back on from a MacBook, built a sniffer with an ESP32-C6, and waited. The return frame by frame, the move to the new network, and the prompt to build the sniffer."
summary: "The mirror had to come down, said the AI. I chose to leave the old network on for one more night. At 00:15 on 1 January the module came back by itself, and a listening ESP32-C6 recorded everything: why it could enter a closed network, why it talks every 0.75 seconds, and how it moved to the new network in three attempts."
mastodon: |-
  A Zigbee module sealed behind a mirror in my dining room had been offline for 398 days. No button within reach.

  I switched its old network back on from a laptop, with an ESP32-C6 listening to the radio. After an afternoon of silence, the AI's verdict was to open the mirror. I left everything on overnight instead. At 00:15 the module came back by itself, into a network closed to new devices.

  #HomeAssistant #Zigbee #ESP32
---

In my dining room there is a large mosaic mirror with two wall lights on it. Behind it sits a small Zigbee module that switches them on. And since November 2025, there had been no light.

<img src="/images/398-days-behind-a-mirror/mirror.webp" alt="The mirror while it was being installed: a wooden frame, aged mirror tiles with several still missing, and two lit wall lights" style="max-width:min(100%,420px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

*During the installation, in October 2023. Once the tiles are in place, nobody reaches what is behind them.*

The module is a **Sonoff ZBMINIL2**, a model that needs no neutral wire. To move it to another network, you hold its button for five seconds. The button is behind the mirror. You can also flip a wall switch connected to the module ten times. I never connected one.

## Three networks, one missing

My Zigbee network had stability problems. I looked at the frequencies, compared them with the Wi-Fi, and decided to change channel. It took two steps.

| Period | Network | Channel | The mirror |
|---|---|---|---|
| Until 29 November 2025 | Zigbee2MQTT, Sonoff dongle | 15 | Present |
| Until 14 February 2026 | ZHA | 20 | Never seen |
| Since then | Zigbee2MQTT, Nabu Casa ZBT-2 dongle | 25 | Missing |

ZHA worked less well for me, with about 175 devices. I concluded that it was too many for it. While researching this article I found nothing that proves it: the reports rather blame [the dongle, its firmware or a few devices that talk too much](https://community.inovelli.com/t/large-zigbee-network-experiences/15878). With the new dongle and channel 25, in any case, everything is stable.

Each time, it was a **new network**, not the old one moved to another channel. So the devices had to be paired again, and that means pressing their button. The mirror stayed tuned to a network that no longer existed.

## Switching a dead network back on

I had two things left: the old USB dongle, never reset, and a backup from 2024. I told Claude the idea: what if we switched the old network back on, so that the module could return? The answer, as always: no problem.

<img src="/images/398-days-behind-a-mirror/dongle.webp" alt="The Sonoff Zigbee 3.0 USB Dongle Plus with its antenna, plugged into an adapter next to the MacBook" style="max-width:min(100%,340px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

On 31 December at 16:15, the dongle is plugged into my MacBook. First we read it, without writing anything. It is all still there: the channel, the encryption key, and the mirror in the list of devices. Two minutes later, a Zigbee2MQTT running on the Mac picks up the old network where it had stopped. The network of the house carries on next to it, on another channel.

Only the mirror is missing.

I switch off a breaker. Nothing. I disconnect the mirror's power feed, then put it back. Nothing. We check that the dongle receives properly: it hears 57 devices from the other network. Still nothing.

## Building an ear

Zigbee2MQTT only shows what reaches its own network. If the module was calling elsewhere, or failing to connect, I would never know. I had to listen to the radio itself.

I had an **ESP32-C6** board that I use for experiments. Its radio speaks 802.15.4, the layer Zigbee is built on. Three minutes later, it was a sniffer. The principle comes down to four points:

*   **The board listens to everything and transmits nothing.** In "promiscuous" mode, it also keeps the messages meant for others.
*   **One channel at a time**, out of the sixteen Zigbee uses. To watch the others you have to hop between them, and you miss things.
*   **Every frame goes out over USB**, with its channel, its strength and its raw bytes.
*   **A script on the Mac does the rest**: it adds the time, reads the header, saves everything, and alerts me if the mirror's address shows up.

The content of the messages is encrypted, but the header is not. So without any key you already see who talks to whom, when, and how loudly. That is enough to know whether a module is alive.

Before believing the silence, we tested the board on two known networks: the new one, on channel 25, and the old one, on channel 15. It heard both. It did not hear the mirror, even from 40 cm away.

## "The mirror has to be opened"

At 17:07, another power cut, the right one this time. The earlier ones had probably only reached one living room socket. When the power returns, the sniffer picks up about twenty calls of "is there a network here?", most likely the lamps of the nearby rooms. The old network answers. Nobody comes in.

Claude's verdict: a module without power, broken, or one that has forgotten everything. In all three cases, the mirror has to be opened. We pack up.

Ten minutes later I ask again: what if we left it running for a few hours? Not much chance, it says. Without another power cut, "very low". But it cost nothing, so I plugged the dongle back in at 17:41 and left the Mac on, with the dongle and the board, on the other side of the room, eight or nine metres away. It was New Year's Eve.

At a quarter past midnight, a notification on my phone. **The mirror was back, all by itself.**

## 00:15:06

The sniffer was listening. Here is the scene, in plain words:

| Time | Who | What it says | Zigbee name |
|---|---|---|---|
| 00:15:06.568 | mirror → all | is there a network here? | *beacon request* |
| 00:15:06.569 | dongle → all | yes, but I am closed | *beacon* |
| 00:15:06.675 | mirror → dongle | it's me, let me back in | *rejoin request* |
| 00:15:06.902 | mirror → dongle | any message for me? | *data request* |
| 00:15:06.902 | dongle → mirror | fine, here is your address | *rejoin response* |
| 00:15:06.903 | mirror → all | I am here, at this address | *device announce* |
| 00:15:09.264 | mirror → dongle | light is off |  |

A third of a second between the first call and the announcement, after 398 days. The times come from the Mac, which reads the board in small batches: trust them for the order, less so for the millisecond.

The second line is the interesting one. Every network announces whether it accepts new devices, and mine was saying **no**: pairing was closed. The module came in anyway.

That is because it was not new. Its request was encrypted with the key of the old network, the one it had kept in memory all along. Zigbee calls this a secured *rejoin*, and [the Silicon Labs documentation](https://docs.silabs.com/zigbee/9.0.0/zigbee-concepts/network-activities) confirms it: a device that holds the right key does not need pairing to be open. **It had forgotten nothing.** And opening the pairing all afternoon had been useless.

Why at 00:15 and not at 17:07? I don't know. Maybe it spaces out its searches over time, but I found nothing that documents this for this module. That evening, there is only one call I can attribute to it for certain, and it was the right one.

## "Any message for me?"

Once back, the module never stops talking. Between 00:15 and 10:52 the sniffer counted the same question **51,394 times**: "any message for me?". One every 0.75 seconds.

That is normal. Without a neutral wire, it is powered through the lamp, with very little current. So it keeps its receiver off almost all the time. When Home Assistant sends an order, the dongle, or the nearest router, holds on to it. The module comes to collect it.

It also answers a question I had asked the evening before: why not send it a "wake up" message, since we know its address? Because it only listens right after asking. As long as it does not talk, nobody can talk to it.

These small questions bother nobody. On my current network, five modules of this kind made up a third of the messages captured, but 0.6% of the airtime.

{{< dav file="mirror-rejoin" caption="The return to the old network, then the move to the new one. The animation plays on its own; open the player to go one step at a time." >}}

## A rehearsal in the cellar

At 10:47 I switch the mirror on remotely, and the wall lights come on. The riskiest part was left: telling it to leave the old network, and hoping it would look for the new one. If it didn't, I would lose it again, with no button to catch it.

I have the same model in the cellar, with a wall button. It became the guinea pig.

It was not simple. The module leaves the network and starts searching within five seconds or so, no button needed: good news. Then a nearby router refuses it seven times, accepts it, and twenty seconds later it leaves again. A power cut does not wake it up. Ten presses on the wall button do. It comes in through the same router, and leaves again after twenty seconds.

That router is **my own water meter**, the one I [built and published here](/a-zigbee-water-meter-and-leak-alerts-that-ask-before-they-shout/) a few weeks ago.

On the third try, we opened pairing through other devices in the cellar, without it. The module came in through the dehumidifier's plug, and stayed. Two failures on one side, one success on the other: it is not proof, and [others have seen similar departures](https://github.com/Koenkk/zigbee2mqtt/issues/33323) with different hardware. But I have a firmware to read again.

## The mirror, in three attempts

At 11:18 we open the new network through six bulbs near the mirror, and only those. Then the order goes out: leave the old network.

| Time | Who | What it says |
|---|---|---|
| 11:18:07 | dongle → mirror | leave this network |
| 11:18:11.486 | mirror → all | is there a network here? |
| 11:18:12.117 | sofa bulb → mirror | accepted |
| 11:18:17.204 | mirror → all | is there a network here? |
| 11:18:17.815 | dining room bulb → mirror | accepted |
| 11:18:23.750 | mirror → all | is there a network here? |
| 11:18:24.335 | sofa bulb → mirror | accepted |
| 11:18:24.545 | mirror → all | I am here, at this address |

Twice it is accepted and starts searching again. The third time is the right one. I don't know what the first two were missing, and at the time we did not even notice: Zigbee2MQTT reported that it had joined in five seconds. The sniffer told the rest.

This time, it came in like any brand-new device:

| | The return, 00:15 | The move, 11:18 |
|---|---|---|
| What it says | "It's me" (*rejoin*) | "I'm new here" (*association*) |
| Knows the network key | Yes | No, it receives it afterwards |
| Pairing open | Not needed | Required |
| Attempts | 1 | 3 |

The fateful twenty seconds go by. It stays. It has its old name back in Home Assistant, and the dining room has its light.

## If it happens to you

*   **Don't reset the old dongle** while a device is missing. The network lives in it.
*   **Try changing the channel before changing the network.** Zigbee2MQTT [can do it](https://www.zigbee2mqtt.io/guide/configuration/zigbee-network.html) with some dongles, and only some devices need pairing again. Changing the encryption key, on the other hand, means redoing them all.
*   **Switch the old network back on, and give it time.** Hours, not minutes.
*   **Rehearse on an identical module** whose button you can reach.
*   **Connect a switch** before you close the wall, the false ceiling or the mirror. Ten flips would have saved me all this.

## The sniffer prompt

I am not publishing the code: the firmware is about fifty lines, and your assistant will write it for your board. Here is the request instead, rewritten afterwards with what that night taught me. You need an ESP32-C6 and a USB cable.

{{< ai-prompt file="prompt.txt" >}}

If you prefer something ready-made, Espressif describes [a sniffer for the ESP32-C6 connected to Wireshark](https://developer.espressif.com/blog/2026/11/zephyr-ieee802154-wireshark-sniffer/). Either way, only listen to your own network.

## How it was made

The old network, the sniffer and the migration were driven by Claude Code, between the afternoon of 31 December and the late morning of 1 January. Another session went back over the captures for this article. It is the one that found the "closed" beacon and the three attempts.

Without Claude, I would neither have switched that network back on nor read those frames. But at 17:08 it had concluded that the mirror had to be opened. What worked was not switching off.
