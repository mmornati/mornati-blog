---
title: "My wallbox thought it had room: from clamps to the Linky meter, over MQTT"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- ev-charging
- linky
- mqtt
- zigbee
- load-shedding
- energy
- automation
- ai
date: '2027-01-06T09:00:00+01:00'
draft: false
slug: trydan-wallbox-clamps-linky-mqtt
translationKey: trydan-clamps-linky-mqtt
cover: cover.jpg
showHero: true
keyfigure: '13.2 kVA at the meter, 8.8 kW for the wallbox'
description: "On 23 December the house went dark during a charge: 42 A on a single phase, and a V2C Trydan wallbox that thought it had room. I compared twenty months of readings from its current clamps with the Linky, the French smart meter, then replaced them with the meter itself, read over Zigbee by Home Assistant and sent to the wallbox over MQTT. The measurements, the two mistakes made on the way, and the other possible fixes."
summary: "Clamps that read 12% too low during a charge since the first day, and a daytime reading that drops on 9 January 2026. A power cut that came from one phase, not from the total. V2C support advising another source of measurement. And the fix: Home Assistant reads the Linky over Zigbee, works out real watts and publishes them over MQTT for the wallbox. With the trap of VA taken for watts, what other users do, and what is not tested yet."
projects:
- home-energy
mastodon: |-
  On 23 December the house went dark while the car was charging: 42 A on a single phase, and a wallbox that thought it had room. Twenty months of readings show its clamps read 12% too low during a charge, since the first month. So I replaced them with the smart meter itself, read by Home Assistant and sent over MQTT.

  #HomeAssistant #EVCharging #MQTT #Zigbee
---

On 23 December, around 14:01, the house went dark. The car had just started charging.

Two weeks earlier I had published [my home-made load shedding](/load-shedding-keep-the-house-under-the-linky-limit/) here, and promised to come back with the numbers of the first real evening. Here they are. It was a lunchtime, and **the load shedding cut nothing**.

## Ninety seconds

Home Assistant kept the readings of the Linky, the French smart meter, right to the end:

| Time | Event | Phase 2 |
|---|---|---:|
| 13:08 | The cellar water heater starts heating | – |
| 13:59:01 | The garage one starts too | 23 A |
| 13:59:26 | The wallbox starts at 6 A, then climbs to 16 A in twenty seconds | 39 A |
| 14:01:10 | All three run together | **42 A** |
| around 14:01:30 | Last readings before the cut | – |

The other two phases were at 6 and 8 A. The total was 13.2 kVA, on an 18 kVA contract: far from my 16.5 kVA threshold. But 18 kVA on three phases is about 30 A *per phase*. The wallbox had started on a single phase, the same one as both water heaters.

In the 8 December post I wrote that in my house the total is what counts, and I left the per-phase limit as an option, off by default. I had a good reason: one phase had held for 85 minutes, up to 8.9 kVA, with no consequence. **It was the wrong conclusion.** A phase that holds once promises nothing for the next time.

## And what did the wallbox see?

My wallbox is a V2C Trydan, installed in April 2025. It has its own load management: current clamps in the electrical panel tell it what the house draws, and it adjusts the charge. In theory it should have been the first to slow down.

At the same moment, here is what each of them read:

| | Linky | Wallbox |
|---|---:|---:|
| Just before the cut | 12.5 to 13.2 kVA | 8.2 to 8.8 kW |
| Later, charging with the dryer on | 14.0 kVA | 9.5 kW |
| Wallbox paused | 3.8 kVA | 2.5 kW |

It thought it had room. So it went up to 16 A.

To be fair about who did what: even with an exact total, 13.2 kVA is under the 18 of the contract. The most likely cause of the cut is the phase. But load management that misses a third of the house protects nothing.

## Twenty months of readings

I had a feeling: at first these clamps were fairly accurate, and they got worse with the updates. A feeling can be checked. Everything is in the history since April 2025.

The method: hour by hour, the real consumption of the house (the Linky's energy indexes, plus the output of the inverters, minus the export) against the "house" power reported by the wallbox. That makes 14,584 comparable hours. A ratio of 1.0 means an exact reading.

![Ratio between the wallbox reading and the real consumption, by month: at night the wallbox reads too high, during a charge it reads a steady 12% too low, and by day the reading drops in January 2026](/images/trydan-clamps-linky-mqtt/drift-en.png)

| | Before 9 January 2026 | Since |
|---|---:|---:|
| All hours | 0.99 | **0.85** |
| Night, no car | 1.18 | 1.05 |
| Day, no car | 0.91 | **0.68** |
| Car charging | 0.88 | 0.88 |

My feeling was right, and misleading at the same time.

**Right, because there is a break, and it has a date.** Until 8 January 2026, the monthly total stays within a few percent of the meter. By day and with no car, the wallbox reads 1.04 times the real consumption on 8 January, and 0.35 times on the 9th. From the 9th to the 31st, the daytime average is 0.69. The defect itself was not new: in 2025 the "house" reading already fell to zero at times during two sunny hours out of three. In December, nothing. On the morning of 9 January it came back, worse: the share of sunny hours where the wallbox sees less than 500 W on average went from about 5% to 40%.

**V2C published its firmware 2.4.1 on 8 January 2026** ([version list](https://v2charge.com/be-fr/actualizaciones-trydan/)). The coincidence is striking, but I stop there: I don't have the date when my wallbox installed it (it did drop off the network for two minutes on the evening of the 8th, but it does that on other days too), and the notes of that version only mention a fix for another metering device. Someone touching a clamp that day would give the same curve.

**Misleading, because the "good" start was errors cancelling out.** At night the wallbox read too high; by day and during charges, too low. The monthly average looked right. And the line that matters to avoid a cut, the one with the car charging, never moved: **12% too low, since the first month**. The wallbox's load management never had the right information when it needed it.

## What V2C says

I sent all this to V2C support, with the data taken from Home Assistant. It is rare enough to be said: they answer fast, and they answer the question. The reply was frank: reading through clamps is unfortunately not precise, and the best thing is to move to another source of measurement.

No "restart the wallbox": real advice.

## The other options

Before choosing, I looked at what others do. I found no case identical to mine, with months of comparison against the meter. But the same subject keeps coming back:

*   **A Shelly meter.** That is what some three-phase users installed: on the [Automobile Propre forum](https://www.bevolt.com/fr-fr/communaute/topic/borne-v2c-trydan-61657/?page=3) (in French), a Shelly Pro 3EM feeds the Trydan over Wi-Fi. On [BlogTesla](https://www.blogtesla.fr/forum/viewtopic.php?t=23209), another user saw "0.0 kW" in the V2C app until they redid the wiring. It works, but it takes room in the panel.
*   **V2C's LinkyLoRa kit**, at [€99](https://v2charge.com/store/fr/produit/compteur-linkylora/): a transmitter on the Linky's customer port, a receiver inside the wallbox. Probably the simplest choice if you start from nothing. In my house that port is already used by my Zigbee reader.
*   **Letting software drive the wallbox.** Some evcc users do, with their own meter. One of the maintainers actually [advises against](https://github.com/evcc-io/evcc/discussions/27959) relying on the Trydan itself for load management: in March 2026 it worked with a voltage set by hand, with no per-phase measurement.
*   **MQTT.** The wallbox can [take its measurements from anyone](https://v2charge.com/fr/support/controle-puissance/dynamique/protocole-mqtt/), as long as they are published on the right topics.

My Linky is already in Home Assistant, over Zigbee. The most reliable measurement in the house, the one that decides on the cut, was already there. Only a bridge was missing.

## The bridge

{{< dav file="linky-mqtt-flow" caption="From the meter to the wallbox, without the clamps. The animation runs by itself; open the player to go step by step." >}}

The Trydan listens to two topics, in watts:

| Topic | Content |
|---|---|
| `trydan_v2c_grid_power` | Power exchanged with the grid, negative when the house exports |
| `trydan_v2c_sun_power` | Solar production |

Home Assistant publishes them every ten seconds when a car is plugged in, once a minute otherwise. If a measurement is missing, it sends nothing: silence is better than an old value.

Two details worth knowing:

*   **MQTT is filed under inverters, not meters.** In the V2C Cloud app: power control, device type *Inverter*, then MQTT. I first looked for it in the wrong list.
*   **0 W in the app means "I am receiving nothing".** In my case the MQTT server was refusing the connection: I had created the wallbox's login without clicking Save.

The documentation does not say which sign to use when exporting. I checked: with 1,314 W of solar and −1,254 W of grid sent, the wallbox shows 60 W for the house. It adds them up. So negative does mean exported.

## VA taken for watts

Everything worked, the values matched. Then I asked a naive question while looking at the screen: how can we export 1.2 kW while the heat pump is on?

We were not exporting 1.2 kW. **The Linky's instant power is in VA, not in watts**, and Home Assistant was sending it to the wallbox as if they were the same thing. The gap is no detail:

| Moment | Shown by the Linky | Real, from the indexes |
|---|---:|---:|
| Export, late morning | 1,250 VA | 754 W |
| Export, a little later | 1,800 VA | 1,490 W |
| Heat pump running | 3,030 VA | 1,700 W |

Even on standby, my heat pump shows 412 VA for 135 real watts. With these numbers, the wallbox would have seen too much sun by day and too much consumption in the evening.

The real watts are in the meter's energy indexes. My Zigbee reader only sends them every 100 Wh, but it answers in a tenth of a second, to the Wh, if you ask. With Zigbee2MQTT it is one message:

```yaml
- action: mqtt.publish
  data:
    topic: zigbee2mqtt/linky/set
    payload: >-
      {"read": {"cluster": "seMetering",
       "attributes": ["currentSummDelivered", "currentSummReceived"]}}
```

Despite the `set`, this is a read: nothing is written to the reader. The difference between two indexes, divided by the time, gives the real power of the last minute.

One trap is left. A one-minute average is too slow for a wallbox that adjusts in seconds: it would not see the effect of its own decision. So Home Assistant takes the car's charge out of that average, then adds the charging power of the moment.

Checked while the heat pump was starting: the Linky showed 2,615 VA drawn, the indexes said 120 W, and 120 W went to the wallbox.

I found the same mistake in the solar heating of my water heaters and on a card of my dashboard. Both are fixed. If you use the Linky's instant power to decide anything on a sunny day, look at yours.

## Load shedding, version two

MQTT gives the wallbox a total. It tells it nothing about phase 2. **Home Assistant's load shedding is still the real protection**, and it has changed:

*   **A limit of 30 A per phase**, on, reacting from the first reading above 36 A.
*   **The water heaters wait while the car charges.** The Linky only gives one reading a minute: on 23 December, waiting for two readings would have left about twenty seconds of margin. Better not to create the situation.
*   **The wallbox slows down before it stops.** Its current is lowered, between 6 and 16 A, just enough. The pause only comes as a last resort.

It was useful the same day, in its first version. At 16:10, heat pump, dryer and car together: 16.7 kVA. It paused the wallbox, and the house stayed on. That pause, rougher than needed, is what made me ask for the lower current.

The settings also became buttons on the wallbox page: who manages the charge, maximum current, single or three-phase mode, pause and resume.

## What I have not tested yet

As I write this, on 24 December, the wallbox reads the Linky and everything matches, but **no car has charged with this setup yet**. I still have to check:

*   that the wallbox counts its own charge correctly with these measurements;
*   that it follows a lower current in the middle of a charge;
*   what it does if the messages stop. V2C does not document it. Does it keep the last value, or pause?

The link also has a price: the wallbox's measurement now depends on Home Assistant.

## Why I keep this wallbox

You could read all this as a complaint about the Trydan. It is the opposite. Its clamps are its weak point, and it let me replace them without opening the panel or buying anything: a local Home Assistant integration, current and mode that can be changed remotely, documented MQTT, support that answers. With a closed wallbox, the story would have ended at "imprecise reading".

If you have the same one, start by comparing. Put the wallbox's "house" power next to your meter during a charge, then in full sun. A month that adds up proves nothing.

## How it was made

The diagnosis, the per-phase load shedding, the buttons and the MQTT bridge were written with Claude Code in two days, on 23 and 24 December: seven pull requests on my configuration repository, tested before reaching the real house. The test of the power cut replays that lunchtime's measurements. The VA mistake was Claude's; the login I did not save was mine. The analysis of the twenty months was done for this post, by another session, which contradicted part of what I had asked it to confirm.
