---
title: "Home Assistant: Smart Cover Control Based on Temperature - 3 Years Later"
url: https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature-v2/
author: Marco Mornati
date: 2026-08-16
language: en
description: "How I evolved my original temperature-based cover automation into a multi-zone system with averaged sensors and automatic reopening logic."
tags: ["automation","weather","home-assistant","cover","smart-home"]
translations:
  it: https://blog.mornati.net/it/tapparelle-e-temperatura-con-home-assistant-3-anni-dopo.md
  fr: https://blog.mornati.net/fr/homeassistant-close-cover-to-control-the-home-temperature-v2.md
---

# Home Assistant: Smart Cover Control Based on Temperature - 3 Years Later

Three years ago, I published a [simple automation](https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature/) to close my covers based on temperature readings. It worked well, but after 3+ years of usage, I've significantly improved the system. Let me show you what changed and why.

## What's New?

The original version had a single automation controlling 5 covers in the afternoon. The new system:

- **3 zones** instead of 1 (ground floor, office, first floor)
- **Averaged temperature sensors** instead of single sensor readings
- **Automatic reopening** in the evening
- **Optimized execution** (10 minutes instead of 5)
- **6 automations** total (3 close + 3 open)

## The Temperature Sensors

The key improvement is using averaged sensors instead of relying on single temperature readings. I use Home Assistant's `min_max` platform with the `mean` type:

```yaml
# components/sensors.yaml
- platform: min_max
  name: average_temperature_external
  type: mean
  round_digits: 1
  entity_ids:
    - sensor.motion_externe_patio_temperature
    - sensor.motion_externe_salon_temperature
    - sensor.motion_externe_chambre_temperature
    - sensor.motion_externe_entree_temperature_2
    - sensor.motion_externe_bureau_temperature_2
    - sensor.netatmo_external_temperature

- platform: min_max
  name: average_temperature_ground_floor
  type: mean
  round_digits: 1
  entity_ids:
    - sensor.temperature_sensor_salon_temperature_2
    - sensor.temperature_sensor_salle_manger_temperature_2
    - sensor.temperature_sensor_cuisine_temperature_2
    - sensor.temperature_sensor_bureau_temperature_2
    - sensor.netatmo_weather_station_temperature
    - sensor.temperature_sensor_salle_bain_parents_temperature_2

- platform: min_max
  name: average_temperature_first_floor
  type: mean
  round_digits: 1
  entity_ids:
    - sensor.temperature_sensor_chambre_1_temperature_2
    - sensor.temperature_sensor_chambre_2_temperature_2
    - sensor.temperature_sensor_bibliotheque_temperature_2
    - sensor.temperature_sensor_salle_bain_etage_temperature_2
```

This approach is more robust because:
- Single sensor failures don't break the automation
- Temperature variations across rooms are averaged out
- More accurate representation of actual conditions

## Zone 1: Ground Floor Covers

### Closing Automation

```yaml
- id: cover_closes_weather
  alias: Close cover based on afternoon temperature
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 12~18
    after: '12:00:00'
    before: '18:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.close_cover_based_on_afternoon_temperature.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_cover_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ states.sensor.average_temperature_external.state|float > states.sensor.average_temperature_ground_floor.state|float + 2 }}'
  - condition: numeric_state
    entity_id: sensor.temperature_sensor_salon_temperature_2
    above: 20
  actions:
  - action: cover.set_cover_position
    data:
      entity_id:
      - cover.salon_n1
      - cover.salon_n2
      - cover.salon_n3
      - cover.salon_n4
      - cover.chambre_jardin
      position: 40
  description: ''
```

**Key points:**
- Runs every 10 minutes (was 5)
- Time window: 12:00-18:00 (was 12:30-18:00)
- External temperature must be 2°C warmer than internal
- Internal temperature must be above 20°C
- Covers close to 40% position (not fully closed)

### Opening Automation

```yaml
- id: open_cover_when_weather_closed
  alias: Open cover when automatically closed
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 19h00~20
    after: '19:00:00'
    before: '20:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.open_cover_when_automatically_closed.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.open_cover_when_automatically_closed'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_cover_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) < 28800 }}'
  actions:
  - action: cover.open_cover
    data:
      entity_id:
      - cover.salon_n1
      - cover.salon_n2
      - cover.salon_n3
      - cover.salon_n4
      - cover.chambre_jardin
  description: ''
```

This automation reopens the covers in the evening (19:00-20:00) if they were closed by the temperature automation during the day.

## Zone 2: Office Covers

### Closing Automation

```yaml
- id: cover_bureau_closes_weather
  alias: Close Bureau Cover based on temperature
  description: ''
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 8~13
    after: '08:00:00'
    before: '13:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.close_bureau_cover_based_on_temperature.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_bureau_cover_based_on_temperature'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ (states.sensor.motion_externe_entree_temperature_2.state|float + states.sensor.motion_externe_bureau_temperature_2.state|float)/2 > states.sensor.temperature_sensor_bureau_temperature_2.state|float }}'
  - condition: numeric_state
    entity_id: sensor.temperature_sensor_bureau_temperature_2
    above: 20
  actions:
  - action: cover.set_cover_position
    data:
      entity_id:
      - cover.bureau_jardin
      position: 40
```

**Key differences from ground floor:**
- Time window: 08:00-13:00 (morning sun exposure)
- Uses average of 2 external sensors instead of all 6
- No 2°C differential needed (just external > internal)

### Opening Automation

```yaml
- id: open_bureau_cover_when_weather_closed
  alias: Open Bureau cover when automatically closed
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 14h00~14h30
    after: '14:00:00'
    before: '14:30:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.open_bureau_cover_when_automatically_closed.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.open_bureau_cover_when_automatically_closed'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_bureau_cover_based_on_temperature'', ''last_triggered'')) |int(0)) < 28800 }}'
  actions:
  - action: cover.open_cover
    data:
      entity_id:
      - cover.bureau_jardin
  description: ''
```

The office cover reopens between 14:00 and 14:30 since the sun has moved away from that window.

## Zone 3: First Floor Velux Covers

### Closing Automation

```yaml
- id: cover_floor_weather
  alias: Close first floor covers based on afternoon temperature
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 11~18
    after: '11:00:00'
    before: '18:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.close_first_floor_covers_based_on_afternoon_temperature.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_first_floor_covers_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ states.sensor.average_temperature_external.state|float > states.sensor.average_temperature_first_floor.state|float }}'
  actions:
  - action: cover.close_cover
    data:
      entity_id:
      - cover.velux_chambre_1_roller_shutter
      - cover.velux_chambre_2_roller_shutter
      - cover.velux_bibliotheque_roller_shutter
  description: ''
```

**Key differences:**
- Time window: 11:00-18:00 (starts earlier due to roof exposure)
- No 2°C differential (roof heats up faster)
- Covers fully close (not 40%)
- Controls Velux roof windows

### Opening Automation

```yaml
- id: open_floor_when_weather_closed
  alias: Open first floor covers when automatically closed
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 19h00~20
    after: '19:00:00'
    before: '20:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.open_first_floor_covers_when_automatically_closed.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.open_first_floor_covers_when_automatically_closed'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_first_floor_covers_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) < 36000 }}'
  actions:
  - action: cover.open_cover
    data:
      entity_id:
      - cover.velux_chambre_1_roller_shutter
      - cover.velux_chambre_2_roller_shutter
      - cover.velux_bibliotheque_roller_shutter
  description: ''
```

Here the condition looks back 10 hours (36000 seconds) instead of 8: covers closed at 11:00 are already 8 hours old at 19:00, and they would never reopen.

## The "Already Executed" Condition

All automations use this pattern to prevent multiple executions per day:

```yaml
- condition: or
  conditions:
  - condition: template
    value_template: '{{ states.automation.YOUR_AUTOMATION_ID.attributes.last_triggered == none }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.YOUR_AUTOMATION_ID'', ''last_triggered'')) |int(0)) > 28800 }}'
```

This checks if:
1. The automation was never triggered (first run), OR
2. The last trigger was more than 8 hours ago (28800 seconds)

Why 8 hours? It prevents re-execution in the same timeframe while allowing execution the next day.

## Lessons Learned After 3 Years

1. **Averaged sensors are more reliable** - Single sensor failures don't break the system
2. **Multiple zones matter** - Different sun exposures need different timing
3. **Auto-reopening is essential** - Covers shouldn't stay closed all night
4. **10-minute intervals are sufficient** - 5 minutes was overkill and used more CPU
5. **The 2°C differential works well** - Prevents false triggers on cloudy days
6. **Velux need special treatment** - Roof windows heat up faster and need full closure

## Do the Same at Home, with Your AI Assistant

The YAML above is specific to my house: my entity names, my windows, the hours when the sun hits my walls. Copying it would not get you far. What travels from one home to another is the intent, the rules and the safeguards, so here is the recipe to give to your own AI assistant (Claude, ChatGPT, whichever you use), ideally connected to your Home Assistant. It tells the assistant to start from your shutters and your sensors, not mine.

**A recipe for your AI assistant**

My code would not work in your home: different devices, different sensors. Give this recipe to your AI assistant instead. It describes the intent, the rules, the safeguards and test cases taken from my data, and asks the assistant to start from your own setup.

~~~~~text
RECIPE: closing shutters by zone when it is hot (Home Assistant)
Source: https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature-v2/

You are going to help me build this automation in MY Home Assistant. Do not copy someone else's code: start from my devices.

BEFORE WRITING ANYTHING
1. List my shutters, roof windows included: which accept a position, which only open and close.
2. Find my temperature sensors, outdoor and indoor, room by room.
3. Look at which automations already move these shutters, and when.
4. Ask me your questions, then wait for my answers: which windows get the sun and when, how to group them into zones, how far to close, when to reopen.
If you have no access to my Home Assistant, ask me instead of assuming.

THE PROBLEM
In summer the sun heats the house through the windows. Each side gets the sun at a different time, and a single temperature sensor is too fragile to decide when to close.

WHAT I WANT
A. Averaged temperatures: one outdoor average, one indoor average per floor, each built from several sensors.
B. One closing rule per zone, checked every 10 minutes inside that zone's time window, comparing outdoor and indoor.
C. One reopening rule per zone, later in the day, acting only if that zone's closing rule ran the same day.
D. Each rule acts at most once a day.

STARTING THRESHOLDS (to calibrate at my home)
- Afternoon zone (ground floor): 12:00-18:00, outdoor average more than 2 °C above indoor average, reference room above 20 °C, position 40. Reopen 19:00-20:00.
- Morning zone (office): 08:00-13:00, outdoor simply above indoor, room above 20 °C, position 40. Reopen 14:00-14:30.
- Roof windows: 11:00-18:00, outdoor average above first floor average, full closure. Reopen 19:00-20:00.
- "Already done": a rule never runs twice within 8 hours.

SAFEGUARDS (not negotiable)
- One sensor missing from an average breaks nothing: the average carries on with the others.
- Every sensor of an average unavailable or unknown: do nothing.
- Never reopen a zone the automation did not close itself that day.
- Shutters it closed must not stay closed all night.

TEST CASES (rules from the article)
1. Ground floor, 12:00-18:00, outdoor more than 2 °C above indoor, reference room above 20 °C -> position 40.
2. Same, outdoor warmer by less than 2 °C -> nothing (the margin avoids false triggers on cloudy days).
3. Same, reference room at 20 °C or below -> nothing.
4. Office, 08:00-13:00, outdoor just above indoor, room above 20 °C -> position 40, no margin.
5. Roof windows, after 11:00, outdoor above first floor average -> full closure, not 40.
6. Conditions still true 10 minutes after a closure -> no second command.
7. 19:00-20:00: zone closed by the automation that day -> reopens; zone it did not close -> nothing.
8. One sensor of a group unavailable -> the rule still works.
9. Roof windows closed at 11:00 -> they still reopen at 19:00, 8 hours later.

METHOD
First a short plan and your questions. Then the automations with my entities, an explanation of each threshold, and a way to test before enabling: start with one zone, with a notification in place of the shutter command.
~~~~~


## What's Next?

The original post mentioned adding light intensity (lux) sensors to prevent closing covers when it's cloudy but warm. I've implemented this in my external lighting automations and plan to integrate it here as well.

Stay tuned for the next update!

---

**Related posts:**
- [Original post (2023)](https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature/)
- [Home Assistant: Motion Sensor Coupled with a Switch](https://blog.mornati.net/home-assistant-motion-sensor-coupled-with-a-switch/)
- [Seamlessly Automate Your Home with Hitachi Devices](https://blog.mornati.net/seamlessly-automate-your-home-with-hitachi-devices-a-custom-home-assistant-integration/)
