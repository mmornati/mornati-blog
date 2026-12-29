---
title: "Getting my XPENG's data: three ways, one of them for everyone"
categories:
- smart-home
- programming
tags:
- xpeng
- electric-car
- home-assistant
- data-act
- open-source
- self-hosting
- mqtt
- go
- privacy
- ai
date: '2027-02-15T09:00:00+01:00'
draft: false
slug: getting-your-xpeng-data-three-ways
translationKey: xpeng-data-three-ways
cover: cover.jpg
showHero: true
keyfigure: '1 row per second, 30 days back'
description: "When I bought my XPENG G6, getting my own data out was \"neither planned nor expected\". Almost two years later I have three ways to do it: a dongle on the diagnostic port, the cloud behind the app, and the official export that the EU Data Act makes XPENG provide. What each one gives, what can break, and xpeng-bridge, the small open source program that brings them together."
summary: "A WiCAN Pro dongle that empties itself when the car gets home, XPENG's cloud read live with a second account, and the official export: one row per second over 30 days, with no certificate and no hardware. Which data comes from where, why the position changes everything, what could stop tomorrow, and how to keep your history at home with a single Compose file."
mastodon: |-
  When I bought my XPENG G6, getting my own data out was "neither planned nor expected". Almost two years later I have three ways: a dongle on the diagnostic port, the cloud behind the app, and the official export of the EU Data Act, one row per second over 30 days, with no hardware. And xpeng-bridge, the open source tool that brings them together.

  #XPENG #EV #DataAct #OpenSource
---

You can read everything and its opposite about electric cars. Before buying my XPENG G6, I spent months researching. Since then, for almost two years: zero problems.

One thing was missing. I like numbers, especially when they help me do better. How much does it really use, in winter, on the motorway? What do 100 km cost? Is the battery wearing out? With a Tesla, you install [TeslaMate](https://github.com/teslamate-org/teslamate) and you have the answers. I asked XPENG at the start: it was neither planned nor expected.

Today I get that data in three different ways. **The third needs no hardware, no second account and no tinkering**, and it comes from XPENG. If you are in a hurry, [go straight there](#the-official-export).

## Whose data is it?

Since 12 September 2025, Europe has an answer. The [Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj) says that the user of a connected product can get the data it generates, free of charge and in the same quality as the manufacturer. Continuously and in real time, but only "where relevant and technically feasible".

For cars, the Commission published a [guidance document](https://digital-strategy.ec.europa.eu/en/library/guidance-vehicle-data-accompanying-data-act). It mentions the position, the battery level, the consumption. It does not have the weight of a court ruling, and nothing requires an API.

So every brand does it its own way. Tesla has an official API, paid beyond a [monthly credit](https://developer.tesla.com/docs/fleet-api/billing-and-limits). BMW offers CarData, which people connect [directly over MQTT](https://community.home-assistant.io/t/bmw-cardata-directly-via-mqtt/999864). At Volkswagen, the unofficial access that many relied on [was restricted](https://github.com/robinostlund/homeassistant-volkswagencarnet/issues/977) in 2026, and what remains is a Data Act portal.

My view is simple: it is my car, and these are my drives. Reading that data should be normal.

## Step zero: going through someone else

In April 2025 I wrote a first tool, [xpeng-mate](https://github.com/mmornati/xpeng-mate). It took the data from ABRP, the route planner, and showed it in Grafana. It worked, with a subscription and one more middleman. It was not at home.

## The dongle on the diagnostic port

The [WiCAN Pro](https://www.crowdsupply.com/meatpi-electronics/wican-pro) plugs into the OBD port, like a mechanic's tool, and reads what the car's computers say to each other. It sells for 89 dollars.

You still need to translate. Nobody documents the codes of the G6: they were found by several people, in [a GitHub discussion](https://github.com/meatpiHQ/wican-fw/issues/371) opened in March 2025. I contributed a few pieces, such as the altitude and the coolant temperature, and one of mine was corrected by another participant. The current profile owes most to stevelea, frankyman88 and jcugat.

Firmware 6, still in beta as I write, changed the game: the dongle records everything on its SD card, then replays the drive on arrival.

{{< dav file="wican-flow" caption="From the diagnostic port to the history. The animation runs by itself; open the player to go step by step." >}}

It is the richest source about the battery: its health, the voltage of every cell, 35 temperature probes. It has three limits.

*   **It empties itself at home.** Until the car is back on the Wi-Fi, I have nothing. You can work around it with the car's own Wi-Fi and a VPN, at the price of one more thing to set up.
*   **Its clock drifts.** I measured 226 seconds of delay. The drives have to be shifted back.
*   **It does not know the position.**

That last point looks minor. It is not. Without a position, a charge is "somewhere else", a drive has a distance but no destination, and a high consumption stays unexplained. Motorway or mountain? With it, the logbook reads by itself.

## The cloud behind the app

The phone app does know where the car is. The [xpengtoolkit](https://github.com/xpengtoolkit/xpengtoolkit) project worked out how it talks to XPENG's servers, and turned it into a complete Home Assistant integration.

The trick is to create a **second XPENG account**, then share the car with it from the app. XPENG allows one session per account: with yours, your phone would be signed out.

And then everything arrives live: battery, position, doors, windows, tyres, heating. If you want to control the car from Home Assistant, this is the project you need.

### My version: xpeng-bridge

I wanted something smaller, with fewer rights. [xpeng-bridge](https://mmornati.github.io/xpeng-bridge/) is a Go program in a single container, and it is [open source](https://github.com/mmornati/xpeng-bridge). It did not start from scratch: its protocol code is a port of xpengtoolkit's, under the MIT licence. Without them, it would not exist.

*   **It lives outside Home Assistant.** The account and the session stay in the container. Home Assistant only receives values, over MQTT, and any other tool can read them too.
*   **It can only read.** There is no command in its code. It cannot unlock or start the car.
*   **It lets the car sleep.** Waking it up uses the 12 V battery. By default, it asks the car nothing. At home, I allow it to ask every 30 seconds while driving and every 5 minutes while charging.

{{< dav file="bridge-flow" caption="Two ways in, each working without the other: the live data and the export." >}}

### The certificate, honestly

To talk to these servers, you must present the certificate found inside the official app. It does not identify a person: it is the same for everyone. It belongs to XPENG, so xpeng-bridge does not provide it. xpengtoolkit explains [how to extract it from your own copy of the app](https://github.com/xpengtoolkit/xpengtoolkit/blob/HEAD/custom_components/xpeng/certs/README.md). Note that it is no longer in the recent Android versions, from 3.13.0 on.

So let me be clear: **this route can stop tomorrow morning.** If XPENG changes the certificate or closes the API, the live data goes dark. XPENG could also restrict an account that uses it. I use it knowing that.

## The official export

I thought XPENG still offered nothing. I was wrong, and it was XPENG who told me: I had written to them with another question about my data, and their team answered, with a link to this portal. Their [Data Act page](https://www.xpeng.com/data-act/my-data) lets the owner ask for the data and download it.

I tried it without much hope: 30 days, every category. A few minutes later I had three CSV files and **592,203 rows: one per second, whenever the car is awake.**

It is finer than anything I had built. Speed, power, battery, tyres, and even what my own tools could not see: the accelerations and the steering angle. On one 251 km drive, the export gives 53.5 kWh, and my dongle 53.8.

What is missing is the position, the battery's health and anything live. And the past stops at 30 days: what you did not ask for in time is lost.

### From the file to the history

So xpeng-bridge also reads these files, and **this part works alone**: no second account, no certificate, no Home Assistant. All you need is Docker and an empty folder.

```bash
curl -LO https://raw.githubusercontent.com/mmornati/xpeng-bridge/main/compose.yaml
docker compose --profile grafana up -d
docker compose logs xpeng-bridge
```

The program starts with its database and Grafana. The logs give a code that opens the setup page, where each part is turned on separately.

![The setup page of xpeng-bridge: the history is on, the live data and Home Assistant are off](/images/xpeng-data-three-ways/setup.png)

Then you drop XPENG's ZIP on the import page. What is already known is skipped: add the same file twice, and the second time writes nothing. The files are read in memory and never kept, and the car's identification number, present on every row, is not read.

![The import page: one export added, 64 periods and 1,240,664 points written](/images/xpeng-data-three-ways/import.png)

Three Grafana dashboards are included: the drives, the charges, the car.

![A motorway drive followed by a fast charge in Grafana: speed, power, battery level and temperature](/images/xpeng-data-three-ways/grafana-one-drive.png)

*These three screenshots show an invented car. The project has a script that writes its export, so you can try everything without a car.*

### And every week, by itself

Asking for a file by hand is something you do twice, then forget. So the bridge can send my request for me once a week, wait for the file and import it.

I sign in to XPENG's website myself, captcha included, then paste my browser's `Cookie` line into the page. **That line is worth a password**: it stays in the container and is not to be shared. When XPENG closes the session, everything stops and Home Assistant tells me.

The first complete run was on 28 December: request at 11:55, data imported at 12:00. It took two failed attempts to get there, because the site answered a header that was too short with a 502 error.

## Which data comes from where

| Data | WiCAN dongle | Cloud | Export |
|---|:---:|:---:|:---:|
| Speed, odometer, battery level | yes | yes | yes |
| **Position** | no | **yes** | no |
| Battery voltage and current | yes | while charging | yes |
| **Battery health, cells, 12 V** | **yes** | no | no |
| Battery temperatures | 35 probes | no | min and max |
| Motor, accelerator pedal | yes | no | yes |
| **Accelerations, steering** | no | no | **yes** |
| Doors, tyres | no | yes | yes |
| **Windows, locks, heating** | no | **yes** | no |

| In practice | WiCAN dongle | Cloud | Export |
|---|---|---|---|
| To buy | the dongle | nothing | nothing |
| When | back at home | live | up to the day before |
| Detail | 1 to 10 s | 30 s while driving | 1 s |
| The past | since installation | since installation | 30 days |
| Certificate, second account | no | yes | no |
| Official | no | no | **yes** |

None of the three replaces the others. At home they all go into the same database, with one rule so that nothing is counted twice: the dongle first, the cloud in its gaps, the export for the rest.

If I had to give advice:

*   **Just curious?** Ask for the export and open it. Nothing to install.
*   **Want to keep the history?** xpeng-bridge with the export only.
*   **The car in Home Assistant?** xpengtoolkit, or xpeng-bridge if reading is enough.
*   **Following the wear of the battery?** The dongle.

## Do you drive another XPENG?

All of this was checked on a single car, my European G6. Nothing in the code is reserved for that model, but a G9 or an X9 may name its columns differently.

The import page has a button to find out, "Check the compatibility". It adds nothing and works even without a database. It writes a report to paste in an [issue](https://github.com/mmornati/xpeng-bridge/issues), with no identification number, date, position or mileage. Read it before you publish it, and keep the export itself to yourself.

## What I ask of XPENG

The main part is done, and done well: an export with one row per second, free, ready in a few minutes. What is missing is the position, and a read-only API so that nobody has to copy a cookie. The day it exists, I will happily delete half of my code.

What remained was to find out what these numbers say: winter, the motorway, charging, the battery. That is the next article, on Wednesday.

## How it was made

xpeng-bridge was written with Claude Code. I decide, I test on the real car and I review. The comparisons between the sources were made for this article, on my own data.

*Unofficial project, not affiliated with XPENG.*
