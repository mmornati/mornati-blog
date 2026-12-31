---
title: "One meter, three appliances: counting coffees by their power curve"
categories:
- smart-home
tags:
- home-assistant
- z-wave
- energy
- shelly
- automation
- ai
- prompt
date: '2027-02-01T09:00:00+01:00'
draft: false
slug: one-meter-three-appliances-counting-coffees-by-their-power-curve
translationKey: coffee-counter-power-curve
cover: cover.jpg
showHero: true
keyfigure: 'A coffee is 30 to 60 seconds at 1.5 kW'
description: "A smart display, a coffee machine and a kettle share one Z-Wave meter in my kitchen. From that single power curve, Home Assistant tells when the machine wakes up, when a coffee is brewing and when somebody is making tea, and it counts the coffees. How each appliance signs its consumption, the traps, two years of history replayed through the rules, and a recipe to give your AI assistant. Is it useful? No. But the method is."
summary: "After telling two cars apart on one garage meter, I tried the same method in the kitchen: a display that is always on, a coffee machine and a kettle behind a single Z-Wave module that sends one reading every 30 seconds at most. A wake-up looks like a coffee, the kettle hides the machine, and yet a handful of thresholds is enough. The signatures, the rules, the card, what it gets wrong, and the recipe."
mastodon: |-
  My kitchen has one Z-Wave meter for three appliances: a smart display, a coffee machine and a kettle. Home Assistant now counts the coffees from that single curve.

  A coffee is 30 to 60 s at 1.5 kW. The trap is the wake-up rinse, which looks just like one. I replayed two years of history to check the thresholds: about 3,100 coffees.

  Is it useful? No. Is the method? Yes, it also tells my two cars apart.

  #HomeAssistant #ZWave #SmartHome
projects:
- home-energy
---

How many coffees do we drink in a day? Nothing at home depends on the answer. My kitchen meter could give it anyway.

In 2022 I wrote about [detecting the end of a washing machine cycle](/homeassistant-detect-washing-machine-cycle-completion/) with a metering plug. One plug, one appliance, one question: is it finished? Last November I went a step further in the garage, where [two electric cars share a single meter](/two-cars-one-meter-telling-them-apart-by-their-charging-curve/): each one turned out to sign its charge clearly enough to be recognised.

Less than two weeks later, I tried the same method on something much shorter than a charge: a coffee.

## Three appliances, one number

Three things are plugged in behind the same meter in the kitchen:

- a **Nest Hub**, always on;
- the **coffee machine**, a bean-to-cup model that goes to sleep when nobody uses it;
- a **kettle**, for tea.

The meter is a [Shelly Wave PM Mini](https://www.shelly.com/products/shelly-qubino-wave-pm-mini), a small Z-Wave module that hides in the wall behind the sockets. It measures and nothing else: it has no relay, so it can't switch anything off. That suits me, there is nothing to switch here.

Home Assistant gets **one number**, the total power of the three. And it doesn't get it often: when the power changes, the module sends a reading every 30 seconds at most. A coffee lasts about that long. In two years of history, two coffees out of three are a single reading.

So this is not really a curve. It is a handful of snapshots.

## One morning, read slowly

Here is a real morning in December, exactly as the meter sent it.

{{< chart >}}
type: 'line',
data: {
  datasets: [
    { label: "Wake-up", data: [{x:0,y:450},{x:65,y:1382}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#d5dbe3' },
    { label: "Coffee", data: [{x:1.2,y:1485},{x:84.2,y:1485}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#b0784a' },
    { label: "Kettle", data: [{x:114.7,y:1976}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#ffbf6b' },
    { label: "Switch-off", data: [{x:46.8,y:21}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#9fd3ff' },
    { label: "Not sure", data: [{x:17,y:280}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#ff9fc4' },
    { label: "Power (W)", data: [{x:0,y:450},{x:0.5,y:2.5},{x:1.2,y:1485},{x:1.8,y:3.2},{x:5.8,y:2.1},{x:16.5,y:33},{x:17,y:280},{x:17.5,y:2.5},{x:46.8,y:21},{x:47.3,y:2.1},{x:65,y:1382},{x:65.5,y:287},{x:66,y:21},{x:66.6,y:3.1},{x:84.2,y:1485},{x:84.7,y:81},{x:85.2,y:2.5},{x:114.2,y:310},{x:114.7,y:1976},{x:116.7,y:1205},{x:117.2,y:1.9},{x:125,y:1.9}], stepped: true, pointRadius: 0, borderWidth: 2, borderColor: '#2b46d6', backgroundColor: '#2b46d6' }
  ]
},
options: {
  scales: { x: { type: 'linear', min: 0, max: 125, title: { display: true, text: "Minutes since the first press" } }, y: { beginAtZero: true, max: 2200, ticks: { stepSize: 500 }, title: { display: true, text: "W" } } },
  plugins: { legend: { labels: { usePointStyle: true } } }
}
{{< /chart >}}

Somebody presses the button: the machine wakes up, heats and rinses. A minute later, a coffee. Later the machine switches itself off, with a tiny blip at 21 W. It wakes up again, makes another coffee, then the kettle takes over at almost 2 kW.

Two coffees counted. The pink point, I'll come back to.

## Each appliance signs its consumption

I asked for the history before writing any rule: 404 readings over ten days in November. This is what came out.

| What happens | Power | How long | Counts as a coffee? |
|---|---|---|---|
| Everything at rest, display included | 2 to 3 W | most of the day | no |
| Machine waking up, with a rinse | around 1.4 kW | about 30 s | **no** |
| Coffee | around 1.5 kW | 30 to 60 s | **yes** |
| Kettle | around 1.9 kW | 2 to 5 min | no |
| Machine switching itself off | 7 to 27 W | one reading | no |

The Nest Hub is the easy one. It never does anything visible: it is part of the 2 to 3 W floor, and the rules ignore it.

## The traps

**The wake-up looks like a coffee.** Same heating element, almost the same power, same duration. No threshold separates the two. What separates them is the *order*: the first heating run after a sleep is never a coffee. So the rule has to remember whether the machine is awake.

**The machine says when it goes to sleep.** It switches itself off half an hour after its last use, with a small blip. Over two years, 2,043 of the 2,062 switch-offs came 29 to 30 minutes after the last activity. It is the most regular signal of the whole kitchen, and the one that tells the rule that the next heating run will be a wake-up.

**The kettle hides the machine.** Two criteria set it apart: it goes above 1,750 W, or it heats for more than two minutes. A nice confirmation came from the timer above: using the kettle doesn't delay the machine's switch-off, so it really is another appliance.

**A coffee is short.** With one reading every 30 seconds, some coffees are caught on their way down, at 650 or 870 W instead of 1,500. Hence a low threshold: from 600 W, something is heating.

## The rules

All of it fits in a small template sensor that remembers where it was:

1. Above 8 W, something is running. Above 600 W, something is heating.
2. When the heating stops, look back at it. A peak of 1,750 W or more, or two minutes or more: it was the **kettle**.
3. Otherwise, if the machine was asleep before: it was a **wake-up**.
4. Otherwise: **one more coffee**.
5. A blip under 100 W, about 29 minutes after the last use: the machine is **asleep** again.

{{< dav file="coffee-counter-flow" caption="One number, three appliances. The animation plays on its own; open the player to go one step at a time." >}}

## The card

Then I wanted to see it. The card draws the machine and changes with what the meter sees. These are simulated values fed to the real card, because catching a 30-second coffee with a screenshot takes patience. It speaks French, like the rest of the house.

![Four states of the coffee card: the machine waking up at 1.4 kW, a coffee brewing at 1.5 kW, the kettle heating at 1.9 kW while the machine sleeps, and the machine ready with three coffees today](/images/one-meter-three-appliances-counting-coffees/card-four-states.webp)

*Waking up ("La machine se réveille"), brewing ("Un café coule"), the kettle heating ("La bouilloire chauffe"), and ready, with the coffee still steaming. Simulated values.*

When it brews, the cup fills up. When the kettle heats, a kettle appears next to the sleeping machine, with a note saying that it isn't a coffee. The rest of the time the machine sleeps, and the card gives the day's numbers:

<img src="/images/one-meter-three-appliances-counting-coffees/card-asleep.webp" alt="The full card with the machine asleep: 4 coffees today, 7 yesterday, 32 in 7 days, 4.6 a day on average, plus the energy of the sockets and one kettle run" style="max-width:min(100%,400px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

## Does it count right?

The ten days of November were first counted directly in the raw readings: 62 coffees and 8 kettle runs. A test replays them through the same Home Assistant version as the house, and finds the same count for each day.

Then I went further back. The meter has been there since September 2024, long before the counter, so I ran the same rules over more than two years: 5,435 heating runs.

{{< chart >}}
type: 'bar',
data: {
  labels: ["600","650","700","750","800","850","900","950","1000","1050","1100","1150","1200","1250","1300","1350","1400","1450","1500","1550","1600","1650","1700","1750","1800","1850","1900","1950","2000","2050","2100+"],
  datasets: [
    { label: "Under 1,750 W", data: [40,31,41,51,53,62,71,66,83,76,69,105,116,137,162,239,375,768,1120,883,341,176,44,null,null,null,null,null,null,null,null], backgroundColor: '#b0784a', borderRadius: 3 },
    { label: "1,750 W and above: kettle", data: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,19,22,37,93,86,51,12,6], backgroundColor: '#ffbf6b', borderRadius: 3 }
  ]
},
options: {
  scales: { x: { stacked: true, grid: { display: false }, title: { display: true, text: "Peak power of the heating run (W)" } }, y: { stacked: true, beginAtZero: true, title: { display: true, text: "Heating runs" } } }
}
{{< /chart >}}

Two hills with a dip in between, and the 1,750 W threshold sits in the dip. It was chosen on ten days and it holds over two years.

The result: **about 3,100 coffees** since September 2024, 3.8 a day on average, and 17 on the busiest day.

It isn't perfect, and I know some of the reasons:

- **The pink point.** 280 W, with the machine awake. Not enough to be counted. Yet the switch-off came 29 minutes later, so somebody did use the machine. Probably a coffee that fell between two readings. There are 89 cases like this one in two years, so up to 3% more coffees.
- **A coffee during the kettle.** Five peaks above 3 kW in two years: most likely both at once. That coffee is lost.
- **A lost memory.** On 30 November the counter went back from 3 to 2 in the middle of the morning, and the day ended two coffees short. Probably a restart of Home Assistant.
- **One run, one coffee.** Two cups in one go would count as one.

And the most honest one: I compared the counter with the data, never with a sheet of paper stuck on the machine. The sheet of paper would win.

## Is it useful?

No.

I do nothing with the number of coffees. No automation depends on it, no notification goes out at the fifth. I did learn that the three appliances together use about 65 kWh a year, around 15 euros, and that nearly a third of it is the 2 W of standby. That won't change my life either.

What I keep is the method. A meter behind several appliances is not a useless meter: **if each appliance has its own way of consuming, a single number is enough to tell them apart**. In the garage it answers real questions: which car is charging, how much energy went into each, and whether a charge was cut. In the kitchen it is a game with the same rules: read the history first, find what one does that the others don't, look for the case that breaks the rule, and replay it all before trusting it.

It is also a good exercise if you want to try. Nobody misses a trip because a coffee was miscounted.

## The recipe for your assistant

My thresholds are worth nothing at your place: another machine, another kettle, another meter. Give this recipe to your assistant (Claude, ChatGPT, whichever one you use), ideally connected to your Home Assistant.

{{< ai-prompt >}}

One tip: check how often your meter sends a reading before anything else. It decides what you can see. With one reading every 30 seconds a coffee is just about visible; with one every five minutes, forget it.

## How it was made

The sensor, its test and the card were written in Claude Code, on my Home Assistant configuration repository, starting from the history of the meter. My part: knowing what is plugged in behind it, which no curve says, and confirming that the mysterious 1.9 kW of the afternoon was the kettle.
