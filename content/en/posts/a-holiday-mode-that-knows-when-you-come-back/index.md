---
title: "A holiday mode that knows when you come back: a warm house on arrival, not three days later"
categories:
- smart-home
tags:
- home-assistant
- heating
- heat-pump
- underfloor-heating
- water-heater
- calendar
- automation
- ai
- prompt
date: '2026-12-13T07:00:00.000000+00:00'
draft: false
slug: a-holiday-mode-that-knows-when-you-come-back
translationKey: holiday-mode-return
cover: cover.jpg
showHero: true
keyfigure: 'Underfloor slab: 0.1 °C an hour. Bedrooms: up to 1.8 °C.'
description: "My old holiday mode lowered the bedrooms when we left and put everything back when we walked in, and never touched the underfloor slab, which recovers 0.1 °C an hour and was too slow to bring back. The new one reads a planned return from a calendar, computes when each system must restart, and has the floor, the bedrooms and the hot water ready on arrival. The rules, the traps (an early return, an extended trip, a calendar we forget), and a recipe to give your AI assistant."
summary: "Departure and return come from a dedicated calendar event (editable from the phone while away). Three systems, three leads: the underfloor slab gets a computed one, (usual setpoint − current temperature) / 0.1 °C/h + 6 h, between 24 and 72 h; the bedrooms come back 6 hours before; the water heaters use the last off-peak night that ends before the return. A trip under 72 hours does not lower the slab at all. Early return, extended trip, manual changes respected, a forgotten calendar. 121 checks, and no real trip yet."
---

Four years ago I wrote a [simple presence simulation script](/home-assistant-simple-presence-simulation-script/), and a few days later a way to [drive automations from a Google calendar](/home-assistant-control-automation-with-google-calendar/). The house had a holiday mode: when we left, the bedrooms went to eco, the water heaters stopped, the lights started pretending. When we came back, everything went back to normal. And the ground floor was never lowered at all.

**When we came back**, and **never lowered**: those were the two problems.

## A slab is slow

The ground floor is heated by an underfloor slab on a heat pump. It is comfortable, and it is very slow. The history of a trip last winter says it: **about 0.1 °C an hour**. From 17 to 19.8 °C took about thirty hours.

The bedrooms upstairs have radiator valves, and they gain 0.8 to 1.8 °C an hour. The water heaters need one off-peak night.

So lowering the slab and bringing it "back to normal when we walk in" would mean a cold ground floor for a day and a half. Never lowering it, which is what the house did, throws away the saving of every long trip. And the bedrooms and the hot water came back only when we were already there.

What was missing was not a better rule. It was **one date: the planned return**.

## The return comes from a calendar

There is now a dedicated calendar in Home Assistant, "holidays at home". Any event in it means the family is away, no keyword needed. The event start is the departure, the event end is the planned return.

*   The event start turns the holiday mode on. The event end turns it off, but only if the calendar turned it on, or if the planned return has passed. A holiday mode turned off by hand is never fought.
*   Every hour, while away, the running event is read again. **If we stay two more days, I move the event on my phone**, and the house moves every restart time with it, and tells me the new ones.
*   The holiday mode can still be turned on by hand. Then the departure is now, and the return is whatever is set on the dashboard. No return means nothing is restarted until the mode is turned off, and the notification says so.

## Three systems, three leads

**The ground floor slab gets a computed lead.** A fixed 24 hours would leave it one or two degrees short after a long trip; a fixed 72 hours would waste the saving of a short one. So:

> lead = (usual setpoint − current slab temperature) / 0.1 °C per hour + 6 hours of margin, between 24 and 72 hours

The usual setpoint is the median of the normal days (the holidays and the day after are left out), or the setpoint saved at departure. If the current temperature is not a number, the maximum lead is used: when in doubt, comfort wins. For a usual 20 °C, a slab at 18 °C and a return on Sunday at 18:00, the floor goes back to 20 °C on Saturday at 16:00.

Once restarted, the lead is frozen. Without that, the warming slab would shorten its own lead, and the floor would be lowered again in the middle of its restart.

And **a trip shorter than 72 hours does not lower the slab at all**: it would not have time to cool down and be reheated for any saving.

**The bedrooms come back 6 hours before the return.** Their valves are fast enough.

**The water heaters restart in the last off-peak night that ends before the return**, so the tanks are hot on arrival at the night price. A return at 05:00 uses the night before.

{{< dav file="holiday-mode-flow" caption="From the calendar event to a warm house. The animation plays on its own; open the player to go one step at a time." >}}

## The traps

**An early return.** Once all four people have been away for 30 minutes, the house is "seen empty". After that, any one of us at home for 10 minutes ends the holiday mode, whatever the calendar says. Before the house was seen empty (the event started, we are still packing), nothing ends it. Some of the phones are WiFi trackers that flap, hence the delays; an unknown presence is never counted as away.

**A trip extended by days.** The restart of the slab is a decision, and it is kept if the return moves by a few hours. If the return moves further away than the maximum lead, it is a new decision: the slab is lowered again and a new restart time is computed.

**Somebody changes a setpoint by hand.** When the slab is restarted, it goes back to the usual setpoint only if its setpoint is still the holiday one. If someone changed it (from the phone, for instance), it is left alone and a notification says so.

**We forget the calendar.** If all four of us have been away for 24 hours, the holiday mode is off and no event is running, I get one notification with a button: "turn on holiday mode". Once per absence.

**Summer.** If the heat pump zone is not in heating mode, nothing is lowered. If it is unavailable when it should be lowered, an alert says so.

## Tested, not lived yet

This version went live on 6 December. It has not been through a real trip yet, and I won't tell you when the first one is. The package is replayed in the production Home Assistant image with every case above: **121 checks**, including a return edited from the phone during the trip, a short trip that leaves the slab alone, an early return, a setpoint changed by hand, a restart in the middle of a restart, and a forgotten calendar.

The numbers that matter (how warm the floor really is when we open the door) will come from the first real return. The slab temperature and every decision are logged for that.

## The recipe for your assistant

Your heating, your slab (if you have one) and your water heaters are not mine. What travels is the idea: put the return date in the house, and let each system work backwards from it at its own speed. Give this recipe to your assistant (Claude, ChatGPT, whichever one you use), ideally connected to your Home Assistant.

{{< ai-prompt >}}

Two tips. Measure your slowest system before anything else: its recovery rate decides everything. And put the trip in a calendar you can edit from your phone: the return date that moves is the normal case, not the exception.

## How it was made

The package was written in a Claude Code session on my Home Assistant configuration repository, which used the slab history of a trip last winter to get the 0.1 °C an hour, then wrote the calendar handling, the three leads, the traps and the 121-check replay. It went to the house through the [Git pipeline of yesterday's post](/home-assistant-in-git-236-pull-requests-and-a-smoke-boot/). My part was answering its questions about how we travel. And keeping our travel dates off this blog.
