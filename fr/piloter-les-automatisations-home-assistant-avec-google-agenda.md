---
title: "Home Assistant : piloter les automatisations avec Google Agenda"
url: https://blog.mornati.net/fr/piloter-les-automatisations-home-assistant-avec-google-agenda/
author: Marco Mornati
date: 2022-12-29
language: fr
description: "Utiliser les événements de Google Agenda pour piloter les automatisations de Home Assistant : un indicateur de vacances, des input_boolean, et une maison qui suit votre planning."
tags: ["automation","google-calendar","home-assistant"]
translations:
  en: https://blog.mornati.net/home-assistant-control-automation-with-google-calendar.md
  it: https://blog.mornati.net/it/comandare-le-automazioni-di-home-assistant-con-google-calendar.md
---

# Home Assistant : piloter les automatisations avec Google Agenda

Les automatisations de [Home Assistant](https://www.home-assistant.io/) sont très puissantes : elles permettent de tout piloter dans la maison et de réduire les coûts et la consommation.

Pour simplifier la gestion, j'ai décidé d'utiliser des événements pour changer des indicateurs `input_boolean`, puis d'utiliser ces booléens dans les automatisations. Ainsi, ajouter un événement ne demande pas de modifier beaucoup d'automatisations, car le booléen sert de couche d'abstraction.

## L'indicateur de vacances

Voici ma solution avec un exemple. Comment adapter la domotique quand vous êtes en vacances ? Comme je viens de le dire, j'ai ajouté un indicateur :

![L'interrupteur « En Vacances » dans Home Assistant, désactivé](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860011/blog/blog/home-assistant-control-automation-with-google-calendar/00-3c04ae4e-c939-4d5f-9e58-316701ed2257.png.png)

Cet indicateur est ensuite utilisé dans les automatisations que je veux modifier quand je pars longtemps. Par exemple, le chauffe-eau :

![L'automatisation du chauffe-eau : démarrage à 01:24, seulement si « En Vacances » est désactivé, puis deux interrupteurs allumés](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860012/blog/blog/home-assistant-control-automation-with-google-calendar/01-33e89fe3-7da2-483f-b86c-a1645f1658c6.png.png)

Elle tourne la nuit, mais seulement si l'indicateur de vacances est désactivé.

## Piloter l'indicateur

Comment savoir si je suis en vacances ? Le plus simple est de le changer à la main. Mais qui fait encore les choses à la main ? 😂
Dans Home Assistant, l'[intégration Google Agenda](https://www.home-assistant.io/integrations/google/) permet de lire les événements d'un ou plusieurs agendas Google. Le début et la fin de chaque événement peuvent lancer une automatisation... et le reste, vous le connaissez déjà 😎

À l'installation, vous pouvez donner un accès en lecture seule ou en lecture et écriture. Vous voudrez peut-être créer des événements depuis Home Assistant (je ne l'ai pas encore utilisé).

![Les options de l'intégration : accès en lecture et écriture, ou en lecture seule, à Google Agenda](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860012/blog/blog/home-assistant-control-automation-with-google-calendar/02-ce6e66da-7f08-4ca3-ae3d-281a4d1fc3f2.png.png)

Une fois la connexion faite, vous voyez vos agendas Google. Chacun devient une `entity` dans Home Assistant :

![La liste des entités d'agenda, avec calendar.homeautomation tout en bas](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860013/blog/blog/home-assistant-control-automation-with-google-calendar/03-bf3dbc40-651b-4146-a714-8530053e8934.png.png)

Et cet agenda `homeautomation`, c'est quoi ? 🤩 Je l'ai créé pour séparer mes événements personnels de ceux qui pilotent la maison. Mais ce n'est pas obligatoire.

Vous pouvez maintenant créer des conditions ou des déclencheurs à partir des événements de l'agenda.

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

Dans cet exemple, l'automatisation se déclenche au début (`start`) et à la fin (`end`) des événements, mais seulement pour ceux qui ont `Holidays` dans le titre.

![Un événement « Holidays » dans Google Agenda, du 11 au 17](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860014/blog/blog/home-assistant-control-automation-with-google-calendar/04-fb589f8e-4852-4153-b381-d4357da3df13.png.png)

Créez votre événement et laissez la maison faire le reste 😎
Après la synchronisation, l'entité `calendar.homeautomation` affiche les informations du prochain événement :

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

Comme j'ai un agenda à part pour piloter la maison, les vacances y sont parfois différentes de mes vraies dates. Pour le chauffe-eau, par exemple, je veux que l'automatisation reprenne la veille de mon retour.
