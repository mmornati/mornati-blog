---
title: "Home Assistant: comandare le automazioni con Google Calendar"
url: https://blog.mornati.net/it/comandare-le-automazioni-di-home-assistant-con-google-calendar/
author: Marco Mornati
date: 2022-12-29
language: it
description: "Usare gli eventi di Google Calendar per comandare le automazioni di Home Assistant: un indicatore per le vacanze, gli input_boolean e una casa che segue i vostri impegni."
tags: ["automation","google-calendar","home-assistant"]
translations:
  en: https://blog.mornati.net/home-assistant-control-automation-with-google-calendar.md
  fr: https://blog.mornati.net/fr/piloter-les-automatisations-home-assistant-avec-google-agenda.md
---

# Home Assistant: comandare le automazioni con Google Calendar

Le automazioni di [Home Assistant](https://www.home-assistant.io/) sono molto potenti: permettono di comandare tutto in casa e di ridurre costi e consumi.

Per semplificare la gestione, ho deciso di usare gli eventi per cambiare degli indicatori `input_boolean`, e poi di usare questi booleani nelle automazioni. Così, aggiungere un evento non obbliga a modificare molte automazioni, perché il booleano fa da livello di astrazione.

## L'indicatore delle vacanze

Vi mostro la mia soluzione con un esempio. Come adattare la domotica quando siete in vacanza? Come dicevo poco fa, ho aggiunto un indicatore:

![L'interruttore "En Vacances" (in vacanza) in Home Assistant, spento](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860011/blog/blog/home-assistant-control-automation-with-google-calendar/00-3c04ae4e-c939-4d5f-9e58-316701ed2257.png.png)

Questo indicatore viene poi usato nelle automazioni che voglio cambiare quando sono via a lungo. Per esempio, lo scaldabagno:

![L'automazione dello scaldabagno: parte alle 01:24, solo se "En Vacances" è spento, e accende due interruttori](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860012/blog/blog/home-assistant-control-automation-with-google-calendar/01-33e89fe3-7da2-483f-b86c-a1645f1658c6.png.png)

Funziona di notte, ma solo se l'indicatore delle vacanze è spento.

## Comandare l'indicatore

Come faccio a sapere se sono in vacanza? Il modo semplice è cambiarlo a mano. Ma chi fa ancora le cose a mano? 😂
In Home Assistant c'è l'[integrazione Google Calendar](https://www.home-assistant.io/integrations/google/), che permette di leggere gli eventi di uno o più calendari Google. L'inizio e la fine di ogni evento possono avviare un'automazione... e il resto lo conoscete già 😎

Durante l'installazione potete dare un accesso in sola lettura o in lettura e scrittura. Potreste voler creare eventi da Home Assistant (io non l'ho ancora usato).

![Le opzioni dell'integrazione: accesso in lettura e scrittura, o in sola lettura, a Google Calendar](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860012/blog/blog/home-assistant-control-automation-with-google-calendar/02-ce6e66da-7f08-4ca3-ae3d-281a4d1fc3f2.png.png)

Una volta collegati, vedete i vostri calendari Google. Ognuno diventa una `entity` in Home Assistant:

![L'elenco delle entità calendario, con calendar.homeautomation in fondo](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860013/blog/blog/home-assistant-control-automation-with-google-calendar/03-bf3dbc40-651b-4146-a714-8530053e8934.png.png)

E quel calendario `homeautomation`, cos'è? 🤩 L'ho creato per separare gli eventi personali da quelli che comandano la casa. Ma non è obbligatorio.

Da questo momento potete creare condizioni o trigger basati sugli eventi del calendario.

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

In questo esempio, l'automazione parte all'inizio (`start`) e alla fine (`end`) degli eventi, ma solo per quelli con `Holidays` nel titolo.

![Un evento "Holidays" in Google Calendar, dall'11 al 17](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860014/blog/blog/home-assistant-control-automation-with-google-calendar/04-fb589f8e-4852-4153-b381-d4357da3df13.png.png)

Create il vostro evento e lasciate fare alla casa 😎
Dopo la sincronizzazione, l'entità `calendar.homeautomation` mostra le informazioni sul prossimo evento:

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

Avendo un calendario separato per comandare la casa, lì le vacanze possono essere diverse dalle mie date reali. Per lo scaldabagno, per esempio, voglio che l'automazione riparta il giorno prima del mio ritorno.
