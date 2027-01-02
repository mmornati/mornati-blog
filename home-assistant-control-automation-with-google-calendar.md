---
title: "Home Assistant: control automation with Google Calendar"
url: https://blog.mornati.net/home-assistant-control-automation-with-google-calendar/
author: Marco Mornati
date: 2022-12-29
language: en
description: "Use Google Calendar events to control Home Assistant automations: set holiday flags, trigger input_booleans, and let your home respond to your schedule."
tags: ["automation","google-calendar","home-assistant"]
translations:
  it: https://blog.mornati.net/it/comandare-le-automazioni-di-home-assistant-con-google-calendar.md
  fr: https://blog.mornati.net/fr/piloter-les-automatisations-home-assistant-avec-google-agenda.md
---

# Home Assistant: control automation with Google Calendar

Automations in [Home Assistant](https://www.home-assistant.io/) are very powerful, allowing us to control anything in our home and reduce cost and consumption.

To simplify management, I decided to use events to trigger `input_boolean` flags, and then use those booleans to trigger automations. This way, adding events doesn't require changing many automations because the boolean provides an abstraction layer.

## Holidays Flag

Let me walk you through my solution with an example. What if you want to adapt your home automation when you are on holiday? Following what I said just before, I added a holiday flag:

![The "En Vacances" (on holiday) switch in Home Assistant, turned off](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860011/blog/blog/home-assistant-control-automation-with-google-calendar/00-3c04ae4e-c939-4d5f-9e58-316701ed2257.png.png)

This flag is then used in automations I want to change when I'm away for an extended period. For example the water heater:

![The water heater automation: starts at 01:24, only if "En Vacances" is off, and turns on two switches](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860012/blog/blog/home-assistant-control-automation-with-google-calendar/01-33e89fe3-7da2-483f-b86c-a1645f1658c6.png.png)

It runs during the night, but only if the holiday flag is off.

## Control the flag

So how do I know if I'm on holiday? A simple way is to switch it manually. But who still does things manually? 😂
In Home Assistant there is a [Google Calendar integration](https://www.home-assistant.io/integrations/google/) that lets you read the events from one or more Google calendars. The start and the end of each event can trigger an automation... and the rest is what you already know 😎

When installing the integration, you can give it read or read/write access to the calendars. You might want to create events from Home Assistant (I haven't used that yet).

![The integration options: read/write access or read-only access to Google Calendar](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860012/blog/blog/home-assistant-control-automation-with-google-calendar/02-ce6e66da-7f08-4ca3-ae3d-281a4d1fc3f2.png.png)

Once connected, you can see your Google calendars, each becoming an `entity` in Home Assistant:

![The list of calendar entities, with calendar.homeautomation at the bottom](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860013/blog/blog/home-assistant-control-automation-with-google-calendar/03-bf3dbc40-651b-4146-a714-8530053e8934.png.png)

Oh, what's that `homeautomation` calendar? 🤩 I created it to separate personal events from automation-control events. But it is not necessary to do it this way.

From now on, you can create conditions or triggers based on calendar events.

```yaml
- alias: Calendar Holidays Event
  id: calendar_holidays_event
  trigger:
    - platform: calendar
      event: start
      entity_id: calendar.homeautomation
    - platform: calendar
      event: end
      entity_id: calendar.homeautomation
  condition:
    - condition: template
      value_template: "{{ 'Holidays' in trigger.calendar_event.summary }}"
  action:
    - if:
        - "{{ trigger.event == 'start' }}"
      then:
        - service: input_boolean.turn_on
          target:
            entity_id: input_boolean.vacation
      else:
        - service: input_boolean.turn_off
          target:
            entity_id: input_boolean.vacation
  mode: queued
```

In this example, the automation is triggered by the `start` and `end` of the calendar events, but only for events with `Holidays` in the title.

![A "Holidays" event in Google Calendar, from the 11th to the 17th](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860014/blog/blog/home-assistant-control-automation-with-google-calendar/04-fb589f8e-4852-4153-b381-d4357da3df13.png.png)

Create your calendar event and let the home automate 😎
Once synced, the `calendar.homeautomation` entity will show information about the upcoming event:

```yaml
message: Holidays
all_day: true
start_time: '2023-02-11 00:00:00'
end_time: '2023-02-18 00:00:00'
location: ''
description: ''
offset_reached: false
friendly_name: Homeautomation
```

Since I have a separate calendar for automation control, the holidays in this one can differ from my actual holiday days. In the water heater example, I'd want the automation to resume the day before I return home.
