---
title: "VMC connectée avec Home Assistant"
url: https://blog.mornati.net/fr/vmc-connectee-avec-home-assistant/
author: Marco Mornati
date: 2022-08-23
language: fr
description: "Rendre connectée une VMC double vitesse avec un module Fibaro FGS-224 ou Shelly : câblage, automatisations Home Assistant selon l'humidité des pièces, et sécurité des deux relais."
tags: ["smart-home","vmc","fibaro","shelly"]
translations:
  en: https://blog.mornati.net/smart-vmc-mechanical-ventilation-system.md
  it: https://blog.mornati.net/it/vmc-smart-con-home-assistant.md
---

# VMC connectée avec Home Assistant

Une maison connectée a plusieurs avantages, mais le plus important est de pouvoir tout automatiser à partir d'événements : fermer les volets si le soleil chauffe la maison, éteindre toutes les lumières quand vous partez...
Bien configurée, elle devient aussi beaucoup plus respectueuse de l'environnement.

Aujourd'hui, je voudrais parler de la VMC, la ventilation mécanique contrôlée : le système qui renouvelle l'air intérieur en réduisant les odeurs et l'humidité.

![Coupe d'une maison : l'air neuf entre par les pièces à vivre et la VMC l'extrait de la cuisine et de la salle de bain](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860126/blog/blog/smart-vmc-mechanical-ventilation-system/00-LPqvFMQf8.webp.webp)

En général, le modèle le plus simple a 2 vitesses (lente et rapide), **tourne 24 h/24**, et on change la vitesse à la main avec un interrupteur.
C'est exactement là que l'automatisation devient intéressante. Par exemple : si l'humidité est trop élevée dans une des pièces où la VMC extrait l'air, on peut passer automatiquement à la vitesse rapide.
Mais comment faire ?

## Schéma électrique de la VMC

![Câblage d'une VMC double vitesse : tableau électrique, disjoncteur, interrupteur mural, deux condensateurs et le moteur](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860127/blog/blog/smart-vmc-mechanical-ventilation-system/01-fuATrrfe9.png.png)

Dans une VMC double vitesse, deux condensateurs « aident le moteur » à démarrer et à tourner à la bonne vitesse ; le courant arrive au moteur en passant par eux. La vitesse se choisit avec le bon fil, qui passe par un seul condensateur ou par les deux.

## Comment brancher un module connecté ?

Il faut choisir un module **double** interrupteur, capable de sélectionner la vitesse lente ou rapide et d'alimenter le moteur « indéfiniment ».
Je le précise parce qu'on trouve en ligne une tonne de tutoriels sur le « Fibaro Roller Shutter », le module qui sert à automatiser les volets. Avec l'ancienne version ([FGR-222](https://manuals.fibaro.com/roller-shutter-2/)), les réglages permettent de supprimer le minuteur d'arrêt (moteur toujours alimenté). Avec la nouvelle ([FGR-223](https://manuals.fibaro.com/content/manuals/en/FGR-223/FGR-223-EN-T-v1.2.pdf)), Fibaro a retiré ce réglage et le moteur s'arrête au bout d'un moment. C'est maintenant un module réservé aux volets.

Pour automatiser la VMC (ou tout ce qui demande une alimentation permanente), regardez, chez Fibaro, les modules FGS-xxx. Le double interrupteur est le [FGS-224](https://manuals.fibaro.com/smart-module/).

Mais Fibaro veut dire protocole Z-Wave, et donc une box domotique qui le comprend. Si vous débutez ou si vous ne voulez pas de box, regardez les [modules Shelly](https://www.shelly.com/), qui fonctionnent en WiFi et simplifient l'installation. Pour la VMC, il vous faut un relais à deux canaux : c'était le Shelly 2.5 quand j'ai écrit cet article, c'est le [Shelly 2PM](https://www.shelly.com/products/shelly-2pm-gen3) aujourd'hui.
Dans mon cas, j'avais déjà une box domotique et, vu l'emplacement, je n'étais pas sûr du signal WiFi : j'ai donc préféré Fibaro avec le FGS-224.

Le câblage est vraiment simple et vous pouvez suivre la documentation du module.

![Schéma de branchement du double module FGS-224, tiré de la documentation Fibaro](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860127/blog/blog/smart-vmc-mechanical-ventilation-system/02-3zRo5_czU.png.png)

On peut modifier légèrement le premier schéma pour y ajouter notre module :

![Le même câblage de VMC, avec le FGS-224 entre l'interrupteur mural et les deux fils de vitesse](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860129/blog/blog/smart-vmc-mechanical-ventilation-system/03-RUbSwuz3s.png.png)

NB : si vous choisissez un autre module, vérifiez dans sa documentation comment le brancher.

Le module alimente la VMC par les sorties Q1 et Q2, à relier à la vitesse lente et à la vitesse rapide (peu importe laquelle va où, vous pourrez les nommer ensuite dans votre box domotique).

## Intégration et configuration dans Home Assistant

Il faut d'abord appairer le module, selon votre choix de départ : WiFi, Z-Wave, avec ou sans box...

Une fois le module Fibaro appairé, vous avez un nouvel appareil avec ces propriétés :

![Le FGS-224 dans Home Assistant, avec ses deux interrupteurs nommés « VMC » et « (2) »](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860129/blog/blog/smart-vmc-mechanical-ventilation-system/04-ohNnA2ROY.png.png)

Aucun réglage particulier n'est nécessaire sur le module ; l'important ici, ce sont les 2 interrupteurs (sur ma capture, « VMC » et « (2) »... aucune idée de pourquoi ils ont par défaut des noms aussi pourris 😅).
Chacun agit sur une sortie *Qx* et, si le câblage est correct, alimente le fil de la vitesse correspondante.

⚠️ **ATTENTION :** n'allumez jamais les deux interrupteurs en même temps. Votre VMC pourrait ne pas apprécier.

Pour cette raison, dans mon installation, le changement de vitesse passe par un `input_select` à 3 états : « Off », « Vitesse 1 » et « Vitesse 2 ».

```yaml
input_select:
  vmc:
    name: VMC State
    icon: mdi:fan
    options:
      - "Off"
      - "Vitesse 1"
      - "Vitesse 2"
```

Ensuite, 3 automatisations **réagissent** au changement d'état de l'`input_select`.

```yaml
automation:
  - id: vmc_slow
    alias: VMC Vitesse 1
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Vitesse 1"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc_2
      - delay: 5
      - service: switch.turn_on
        entity_id: switch.vmc

  - id: vmc_fast
    alias: VMC Vitesse 2
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Vitesse 2"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc
      - delay: 5
      - service: switch.turn_on
        entity_id: switch.vmc_2

  - id: vmc_off
    alias: VMC Off
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Off"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc_2
      - service: switch.turn_off
        entity_id: switch.vmc
```

Les actions changent les interrupteurs dans un ordre qui garantit que les 2 ne sont jamais allumés en même temps :

```yaml
- service: switch.turn_off
  entity_id: switch.vmc_2
- delay: 5
- service: switch.turn_on
  entity_id: switch.vmc
```

On éteint d'abord celui dont on n'a plus besoin, on attend 5 secondes (ou une autre durée... je ne pense pas que ce soit strictement nécessaire, mais j'ai préféré garder un petit délai par sécurité), puis on allume l'autre.

Avec un capteur `template`, on peut suivre l'état et la vitesse de la VMC (l'ancienne syntaxe `platform: template` ne fonctionne plus depuis Home Assistant 2026.6) :

```yaml
template:
  - sensor:
      - name: "VMC Status"
        unique_id: vmc_status
        icon: >
          {% if is_state('switch.vmc', 'on') and is_state('switch.vmc_2', 'off') %}
            mdi:fan-speed-1
          {% elif is_state('switch.vmc_2', 'on') and is_state('switch.vmc', 'off') %}
            mdi:fan-speed-2
          {% elif is_state('switch.vmc', 'off') and is_state('switch.vmc_2', 'off') %}
            mdi:fan-off
          {% else %}
            mdi:fan-alert
          {% endif %}
        state: >
          {% if is_state('switch.vmc', 'on') and is_state('switch.vmc_2', 'off') %}
            Vitesse 1
          {% elif is_state('switch.vmc_2', 'on') and is_state('switch.vmc', 'off') %}
            Vitesse 2
          {% elif is_state('switch.vmc', 'off') and is_state('switch.vmc_2', 'off') %}
            Off
          {% else %}
            failed
          {% endif %}
```

Pour une intégration simple, c'est tout ce qu'il vous faut. Vous pouvez tout afficher dans une carte du tableau de bord pour piloter votre VMC :

```yaml
type: entities
title: VMC
state_color: true
show_header_toggle: false
entities:
  - entity: sensor.vmc_status
    icon: ''
    secondary_info: last-changed
  - entity: input_select.vmc
```

ce qui donne à peu près ceci :

![Carte du tableau de bord avec l'état de la VMC et le choix de la vitesse, tous deux sur « Vitesse 1 »](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860130/blog/blog/smart-vmc-mechanical-ventilation-system/05-RLCrhcYXQ.png.png)

## Automatisation complète

C'est plutôt sympa, non ? Mais une VMC vraiment intelligente laisse la maison se gérer toute seule et garder toujours les bons paramètres. Si on garde seulement un bouton manuel, il n'y a pas beaucoup de différence avec l'installation d'origine.

Dans mon cas, j'ai installé dans chaque pièce [un capteur Zigbee](https://sonoff.tech/products/sonoff-zigbee-temperature-and-humidity-sensor-snzb-02p) qui me donne la température et l'humidité (j'ai le SNZB-02, le lien mène à son successeur). Selon la marque et le modèle, vous pouvez même avoir la pression, le CO2 ou d'autres mesures.

On peut donc facilement automatiser selon l'humidité des pièces !

```yaml
- id: shutdown_vmc_based_humidity
  alias: "VMC auto Off : humidité < 55"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: numeric_state
      entity_id: sensor.humidity_114
      below: 55
    - condition: numeric_state
      entity_id: sensor.humidity_112
      below: 55
    - condition: numeric_state
      entity_id: sensor.humidity_93
      below: 55
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Off') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Off"

- id: startup_vmc_based_humidity
  alias: "VMC auto Vitesse 1 : 55 < humidité < 70"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: numeric_state
      entity_id: sensor.humidity_114
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_114
      below: 70
    - condition: numeric_state
      entity_id: sensor.humidity_112
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_112
      below: 70
    - condition: numeric_state
      entity_id: sensor.humidity_93
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_93
      below: 70
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Vitesse 1') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Vitesse 1"

- id: increase_vmc_speed_based_humidity
  alias: "VMC auto Vitesse 2 : humidité > 70"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: or
      conditions:
        - condition: numeric_state
          entity_id: sensor.humidity_114
          above: 70
        - condition: numeric_state
          entity_id: sensor.humidity_112
          above: 70
        - condition: numeric_state
          entity_id: sensor.humidity_93
          above: 70
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Vitesse 2') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Vitesse 2"
```

Dans ma configuration, je surveille 3 pièces : la cuisine, la salle de bain et les toilettes (chacune a une bouche de VMC). Il faut faire attention aux conditions OR et AND, pour éviter que deux actions se déclenchent en même temps.

* Si l'humidité est inférieure à 55 % **dans toutes les pièces** : on éteint la VMC
* Si l'humidité est entre 55 % et 70 % **dans toutes les pièces** : Vitesse 1
* Si l'humidité dépasse 70 % dans **au moins** une pièce : Vitesse 2

Vous pouvez choisir les valeurs que vous voulez... de mon côté, je suis parti de l'idée que l'humidité intérieure, pour être confortable, doit rester entre 40 % et 70 %.

J'utilise un déclencheur basé sur le temps plutôt que de réagir directement à l'humidité, pour éviter des changements de vitesse trop fréquents autour du seuil. Ainsi, une fois changée, la vitesse est gardée pendant au moins 30 minutes.

Quand les conditions sont remplies, l'action change l'`input_select`, pas directement les interrupteurs. La configuration reste sûre, car un seul composant pilote la VMC et les deux interrupteurs. Même si deux automatisations se déclenchent en même temps, elles changent le même `input_select`, et la VMC finit dans un état unique et bien défini.

Quand tout est en place, votre VMC réagit à l'humidité pour garder une maison confortable.

![Journal de Home Assistant : la VMC passe de la vitesse 1 à la vitesse 2, déclenchée par les automatisations](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860131/blog/blog/smart-vmc-mechanical-ventilation-system/06-wTKC5vwdA.png.png)
