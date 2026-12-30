---
title: "Home Assistant 2026 in Numbers: From Connected Devices to a Smart Home"
categories:
- smart-home
tags:
- home-assistant
- automation
- zigbee
- energy
- load-shedding
- claude
- ai
- retrospective
date: '2027-01-11T09:00:00+01:00'
draft: false
slug: home-assistant-2026-in-numbers-from-connected-devices-to-a-smart-home
translationKey: home-assistant-2026-in-numbers
cover: cover.jpg
showHero: true
keyfigure: '88,550 checks in December, 1 cut'
description: "177 Zigbee devices, 254 automations, 200,527 triggers in one month, at least 217 restarts: my house's 2026, measured in Home Assistant. And above all what those numbers say: 147 automations were born since September, when I started asking an AI to read the history of the house before writing a rule."
summary: "For years I had connected devices and a few automations. In four months, the house started to decide by itself. 2026 in numbers: the devices, the automations, the load shedding that checks 88,550 times to act once, the restarts, the dead UPS, the energy, and what I cannot measure."
projects:
- home-energy
mastodon: |-
  In December my house asked itself 88,550 times whether it was drawing too much power. It cut something once.

  My Home Assistant year in numbers: 177 Zigbee devices, 254 automations (147 of them created since September, when I started letting an AI read the history before writing a rule), at least 217 restarts, and a machine that barely notices: 6.7% average CPU.

  #HomeAssistant #SmartHome #Zigbee
---

In December, my house asked itself 88,550 times whether it was drawing too much power. It cut something **once**.

It is my favourite number of the year, and it sums up what changed quite well. At Christmas I published [my 2026 in numbers](/my-2026-in-numbers-from-cursor-to-teams-of-agents/), the code side. Here is the house's.

## The year in one table

| | 2026 |
|---|---:|
| Zigbee devices | **177** |
| Active entities | 5,094 |
| Integrations | 70 |
| Automations | 154 in February, **254** at the end of December |
| Triggers, 1 to 29 December | **200,527** |
| State changes over the same period | 17.2 million |
| Home Assistant restarts | at least **217** |
| Solar production | 6,534 kWh |
| Water | 68.9 m³ |

Home Assistant also claims 582 "devices". I left that out of the table because it does not mean much: it counts the phones seen by the router, the installed extensions, speakers listed twice and groups of lamps. What I can actually touch is mostly the 177 Zigbee devices, 118 of them made by Philips (bulbs, for the most part), plus about twenty Z-Wave modules, including the ones driving the shutters, and whatever runs over Wi-Fi.

## From connected devices to a smart home

For years, my house was a collection of connected devices with a few automations. A sensor turns on a lamp. A shutter closes when it gets hot. It is handy, but it is mostly a remote control that presses its own buttons.

Look at the curve:

{{< chart >}}
type: 'bar',
data: {
  labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    { label: "Automations", data: [154, 153, 153, 153, 153, 132, 144, 160, 155, 206, 254], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Automations" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Until the summer, almost nothing moves. Of the ones running today, two were created between January and August. Since September, **147**. The total only grows by a hundred, because many old ones were replaced or removed.

I did not suddenly have more time, or more ideas. I changed the method: I ask an AI to **read the history before writing the rule**. Home Assistant has been recording everything for years, and I did almost nothing with it.

None of this is impossible by hand. But for each automation you have to read the data to decide what to do, write it, then check that it works, and that check can take days. That is why I made so few of them.

With an LLM, it fits in a few prompts. It reads the history and suggests a rule, I decide, it writes the rule, then tests it on simulated data made up for the occasion. In a few minutes I know whether it holds together. Real life sometimes disagrees, and it still takes a few days to refine. But there too, I only have to ask it to look at what happened, and to fix it.

A few examples, all of them already told here:

*   the heat pump, with [its circuits swapped for five years](/five-years-of-swapped-circuits-my-heat-pump-reviewed-with-claude/), then [its heating curve tuned with data](/my-heat-pump-heating-curve-tuned-with-data/);
*   [one valve per room](/one-valve-per-room-and-a-heat-pump-that-only-listens-to-demand/), and a heat pump that only listens to demand;
*   [the roof shutters that never force their way through frost](/velux-solar-shutters-and-frost-never-force-and-check-it-in-the-data/);
*   [the leak alerts](/a-zigbee-water-meter-and-leak-alerts-that-ask-before-they-shout/) that ask before they shout;
*   [the cellar dehumidifier](/my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant/), between solar surplus and off-peak hours;
*   [the holiday mode](/a-holiday-mode-that-knows-when-you-come-back/) that has the house warm when we get back.

What is the difference with the sensor that turns on a lamp? These rules look at several things at once, take into account what happened before, and know how to do nothing. For me, that is where a connected house starts to become a smart one.

The AI did not find the problems for me. I was the one who knew the cellar was damp and the first floor was cold. But between "this annoys me" and "this is fixed" there was an evening of analysis I never got around to. And one evening is optimistic.

## 200,527 triggers, and a few rules make most of the noise

From 1 to 29 December, 166 different automations were triggered 200,527 times, about 6,900 times a day. Here are the chattiest:

{{< chart >}}
type: 'bar',
data: {
  labels: ["Load shedding", "First-floor heating (3 rules)", "Fridges (2 rules)", "Wallbox and meter (2 rules)", "Everything else"],
  datasets: [
    { label: "Triggers", data: [88550, 24428, 20238, 15749, 51562], backgroundColor: ['#e8590c', '#2b46d6', '#2b46d6', '#2b46d6', '#9aa0a6'], borderRadius: 4, maxBarThickness: 30 }
  ]
},
options: {
  indexAxis: 'y',
  scales: { x: { beginAtZero: true, title: { display: true, text: "Triggers, 1 to 29 December" } }, y: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

A single rule, the load shedding, makes up 44% of the total. A trigger is not an action: most of the time the automation wakes up, has a look, and goes back to sleep. The load shedding does that about twice a minute, day and night.

Is it expensive? Home Assistant does not measure the processor time of each automation, but it keeps the start and end time of their latest runs. One pass of the load shedding takes about **6 milliseconds**. At that rate, its 88,550 checks add up to some twenty seconds of work a day. Half of the other runs I looked at take less than a millisecond.

The machine's processor tells the same story: 5.8% average use in June with 153 automations, 6.7% in December with 254. The number of triggers is impressive, but the machine barely notices.

## Load shedding: learning by getting it wrong

This is the example that best shows the road travelled, mistakes included.

**29 November.** First version. It watches the total power read by the Linky, the French smart meter, and cuts [one load at a time](/load-shedding-keep-the-house-under-the-linky-limit/) before the house reaches the 18 kVA of its contract.

**23 December, 14:01.** The house goes dark. The load shedding saw nothing: the total was far from the limit, but a single one of the three phases was carrying 42 A. As for the wallbox, it thought it had room, because its current clamps were reading too low. I told that investigation in [the post about the wallbox](/trydan-wallbox-clamps-linky-mqtt/).

**23 December, 16:10.** Car, tumble dryer and heat pump together: 16.8 kVA. This time the load shedding pauses the wallbox, and the house stays on. It is the only action of the month.

**Since then**, it does more than cut:

*   each phase has its own limit;
*   the two water heaters wait while the car is charging;
*   the wallbox lowers its current before it comes to a pause;
*   the wallbox no longer depends on its clamps: Home Assistant reads the Linky's energy counters every 15 seconds when a car is plugged in, and sends it the measurement every 10 seconds;
*   the solar heating of the water heaters uses the same measurement, in real watts.

The wallbox's clamps were not accurate enough: with a car charging, they read 12% too low, and had done since the first month. The meter had been connected to Home Assistant for years. So the meter, and only the meter, now measures for the whole house. And everything is decided in Home Assistant, locally.

Two limits, to be honest. The power per phase still arrives only about once a minute: the protection remains slow. And as I write, no car has charged on the wallbox with this new setup yet. It is tested, not proven.

It will be refined like the rest, as the data and the problems come in. It has become a habit: I regularly ask for another pass over the history, to find the automations that did not do what I wanted, and fix them.

## At least 217 restarts

{{< chart >}}
type: 'bar',
data: {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    { label: "Restarts", data: [18, 12, 12, 5, 6, 7, 8, 10, 11, 16, 72, 40], backgroundColor: '#e8590c', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Restarts per month" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

That is the price of speed. November has 72 restarts, and it is also the busiest month in [the Git repository of my configuration](/home-assistant-in-git-236-pull-requests-and-a-smoke-boot/): 321 commits. Since July, 309 pull requests have been merged there.

A clean restart takes about twelve seconds on [my N100 mini PC](/laya-on-an-n100-replacing-jev-in-home-assistant-and-fine-tuning-it/). It replaced [the Raspberry Pi 4 of my early days](/home-assistant-with-rpi4-improvements/) for exactly that reason: slow starts, and performance in general. With everything I have added since, I do not think the Pi would have survived.

But an automation that forgets where it was can leave a water heater off for a whole night. That is why the important rules keep their state, and why every change first boots a copy of Home Assistant before it reaches my house.

## The power, and the dead UPS

I had a UPS. It was dead, which is a discreet way of not having a UPS. This year, when the power went, everything went with it: the internet box, the network, Home Assistant and the server.

On 29 December I replaced it with an Eaton Ellipse Pro 1200, connected to Home Assistant over USB. The next day I cut the power on purpose, three times for two minutes:

| Test | Result |
|---|---|
| 1 | The machines hold, the alert reaches the phone, but the internet box stops answering for 101 seconds |
| 2 | The solar panels' gateway unplugged from the box: no network loss |
| 3 | That gateway powered by the UPS too: no loss either |

The box froze when a device wired to it lost power. I would never have guessed. **A UPS you have not tested is a hypothesis.** I still have one to check, by the way: the automatic shutdown of the server after ten minutes on battery.

## Energy

{{< chart >}}
type: 'bar',
data: {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    { label: "Solar production", data: [180, 244, 649, 791, 770, 828, 909, 760, 562, 469, 250, 123], backgroundColor: '#f2b705', borderRadius: 4, maxBarThickness: 24 },
    { label: "Heat pump", data: [1433, 954, 672, 320, 283, 181, 172, 172, 174, 335, 1013, 756], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 24 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "kWh per month" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: true, position: 'bottom' } }
}
{{< /chart >}}

*   **6,534 kWh** produced by the twelve panels, 57% of it used on site. The best day, 4 July: 40.2 kWh.
*   **15,761 kWh** bought from the grid. So the sun covered 19% of what the house used, cars included.
*   **6,462 kWh** for the heat pump, a third of the total.

The two curves turn their backs on each other: the sun is there when I do not need heating. Nothing new, but on a chart it cools down any dream of going off-grid. The [solar page](/solar-analysis/) has all the detail.

One oddity remains on this chart: the heat pump still uses more than 170 kWh a month in the middle of summer, although it only does heating. That is roughly 240 W, day and night, for nothing. The explanation came when I [went back over its settings](/five-years-of-swapped-circuits-my-heat-pump-reviewed-with-claude/) in November:

*   the circulation pump was set to 100% all the time. Even with no need for heating, water was going round the whole house;
*   I had been told never to switch the heat pump off. I followed the advice, but I had never switched off its two circuits either.

The circulation pump now modulates, and the idle consumption has already gone from 240 to 130 W. This summer I will test the next step: switching off both circuits while leaving the heat pump powered, for its protections. The automation is ready. When the weather is mild and the pump has not heated for three days, it offers on my phone to switch the circuits off, then to switch them back on when the cold returns. It goes through [CSNet Home](https://github.com/mmornati/home-assistant-csnet-home), the integration I maintain for the community. Verdict in the 2027 review.

## Boards people actually look at

The other change of the year is that the house can finally be read without opening an app.

![The living room board in black and white: date, weather, forecast, today's energy hour by hour, and the state of the garage, gate, shutters and cellar](/images/home-assistant-2026-in-numbers/living-room-eink.webp)

*The e-ink panel in the living room (in French, like the house). "Tout est en ordre": everything is fine.*

![The house dashboard on a large screen: weather, rooms with temperature, light and shutters, current power, access and heating](/images/home-assistant-2026-in-numbers/wall-screen.webp)

*The large-screen version. From both images I removed who is at home, the state of the alarm and the bin days.*

The most important line on these two screens is "rien d'urgent", nothing urgent. With 254 automations, the hard part is no longer to warn, it is to keep quiet.

## What I cannot measure

**The exact uptime.** I would say between 99.67% and 99.9%, but that is an estimate. My first calculation gave 99.67%, and it was too harsh: it counted the failures of the history database, not those of Home Assistant. On the other side there are the stops I wanted, for an update, and the power cuts, sometimes just for some work. What I can say for sure is that no hour of 2026 is empty in its statistics.

**Power cuts.** I know there were some. In the data, they look like any other stop.

**The year's triggers.** The detail is only kept for thirty days. Multiplying December by twelve would be dishonest, since so many of the rules did not exist in the spring.

So for the 2027 review, the counting has to start now: a daily total of triggers, the cause of each restart, and every switch to battery, which the UPS can now report.

## What I keep from it

I started the year with connected devices. I end it with a house that checks, waits, and most of the time decides to do nothing.

Buying one more device is not what made the difference. The data had been there for a long time. What was missing was someone to read it.

## How it was made

Claude Code gathered the numbers, read-only: the Home Assistant database, the long-term history in VictoriaMetrics, the events of the last thirty days and the Git repository. It also found, and corrected, its own mistake about uptime. The restarts are a minimum, because those that follow a full stop of the machine do not always leave a trace.
