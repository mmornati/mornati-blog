---
title: "Installer le Qubino ZMNHJD1 avec Home Assistant"
url: https://blog.mornati.net/fr/installer-le-qubino-zmnhjd1-avec-home-assistant/
author: Marco Mornati
date: 2018-11-03
language: fr
description: "Installer le module fil pilote Qubino ZMNHJD1 pour piloter un radiateur électrique en Z-Wave Plus avec Home Assistant : sonde de température, valeurs et automatisations."
tags: ["qubino","home-assistant","zwave","radiator","smart-home"]
translations:
  en: https://blog.mornati.net/qubino-zmnhjd1-and-home-assistant-installation.md
  it: https://blog.mornati.net/it/installare-il-qubino-zmnhjd1-con-home-assistant.md
---

# Installer le Qubino ZMNHJD1 avec Home Assistant

## Présentation

Le premier appareil que j'ai ajouté à ma maison connectée après l'arrivée du protocole Z-Wave est le module [**Qubino ZMNHJD1**](https://www.amazon.co.uk/dp/B01HHCCVGY).

![Le module Qubino ZMNHJD1, avec les logos fil pilote et Z-Wave Plus](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860108/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/01-0_YtmUpzsaHP6Kl9mP.jpg.jpg)

C'est un module fil pilote pour radiateur électrique, qui fonctionne sur le réseau Z-Wave Plus. Vous pouvez aussi lui ajouter une sonde de température et l'utiliser pour automatiser le radiateur.
Il se branche sur un radiateur électrique à 4 ou 6 ordres.

![Le panneau de commande d'un radiateur électrique, avec le sélecteur de mode et la molette de température](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860109/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/03-0_2JdxUAumH385qHvX.jpg.jpg)

![Les mêmes commandes sur le dessus de mon radiateur](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860110/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/05-0_LcA18KHK1bfeBwOc.jpg.jpg)

Le Qubino pilote à distance (en Z-Wave) le sélecteur de mode de votre radiateur, pas directement la température. Mais, selon l'ordre, la température change.

## Installation

L'installation est vraiment simple, et la notice fournie avec le module (ou en ligne) vous aide à y arriver.

Il suffit de brancher l'alimentation sur les bornes « L » et « N » du module Qubino, puis le fil pilote sur la borne « Q ».

> **Attention :** vous travaillez sur du 230 V. Coupez d'abord le courant au tableau électrique.

Oui, je sais, je n'ai pas utilisé les bons câbles… mais je n'avais rien d'autre à la maison et je voulais l'essayer le plus vite possible.
J'ai aussi ajouté la sonde de température [ZMNHEA1](https://www.amazon.co.uk/dp/B00R6FH410) au module.

## Configuration de Home Assistant

> **Note :** les captures datent de 2018, avec l'ancienne intégration Z-Wave. Aujourd'hui on utilise [Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/), et les écrans et les noms des entités sont différents. Le principe et les valeurs sont les mêmes.

Une fois le montage terminé, vous pouvez ajouter le module à votre réseau Z-Wave : appuyez 5 secondes sur le bouton du module (tout est dans la notice), puis faites la même chose sur votre « serveur » Z-Wave (Home Assistant dans mon cas).

![Les commandes Z-Wave dans Home Assistant, avec le bouton Add Node Secure en évidence](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860111/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/07-0_WZlVVwLsW0inKbXn.png.png)

Cliquez sur le bouton **Add Node Secure** dans la configuration Z-Wave pour lancer la recherche.
Si tout s'est bien passé, le nouveau Qubino apparaît dans la liste des nœuds.

![La liste des nœuds : la clé Z-Stick et le Qubino ZMNHJD1](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860112/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/09-0_5gxg2zW_ltxiOD97.png.png)

## Configuration du Qubino

La dernière étape est de configurer votre radiateur électrique dans Home Assistant.
La liste des capteurs et des commandes, visible dans le panneau du nœud Qubino, doit ressembler à celle-ci :

![Les entités du nœud Qubino : niveau, trois capteurs binaires, interrupteur et température](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860114/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/11-0_ygKR_s_ZzAyi8W3D.png.png)

- **pilot_wire_level** : la valeur envoyée sur le fil pilote. C'est elle qui définit l'ordre
- **pilot_wire_switch** : active ou coupe la sortie fil pilote
- **pilot_wire_temperature** : la température, si vous avez branché la sonde

Les autres entités ne servent que si vous avez branché les boutons optionnels sur votre Qubino.

**Oui, mais quelles valeurs mettre pour chaque ordre ?**
Le tableau suivant, trouvé sur le net, permet de comprendre quoi faire…

![Les six ordres du fil pilote et leurs signaux électriques : confort, confort -1, confort -2, éco, hors gel, arrêt](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860115/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/13-0_yCme20J1CVvAQ1vv.jpg.jpg)

Peut-être… Bon, ce n'est vraiment pas facile de trouver les bonnes valeurs. J'ai passé plusieurs heures avant de comprendre quoi mettre dans la configuration (et encore une fois, internet m'a aidé), et deux ou trois mois pour en être sûr, car je l'ai installé à la fin de l'été et le radiateur ne tournait pas encore.

La notice du module donne ces plages, en pourcentage :

| Ordre | Niveau (%) |
|---|---|
| Confort (Comfort) | 51–99 |
| Confort -1 (Comfort -1) | 41–50 |
| Confort -2 (Comfort -2) | 31–40 |
| Éco (Eco) | 21–30 |
| Hors gel (Anti Freeze) | 11–20 |
| Arrêt (Stop) | 0–10 |

## Automatisations

Voici ce que j'ai configuré pour mon radiateur à 6 ordres, dans le fichier **automations.yaml**. Les valeurs sont prises à l'intérieur de chaque plage, et en pourcentage (`brightness_pct`) : avec `brightness`, Home Assistant attend une valeur entre 0 et 255.

```yaml
- id: qubino_comfort
  alias: Set Qubino to Comfort
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Comfort"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 99

- id: qubino_comfort_1
  alias: Set Qubino to Comfort -1
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Comfort -1"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 45

- id: qubino_comfort_2
  alias: Set Qubino to Comfort -2
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Comfort -2"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 35

- id: qubino_eco
  alias: Set Qubino to Eco
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Eco"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 25

- id: qubino_anti_freeze
  alias: Set Qubino to Anti Freeze
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Anti Freeze"
  action:
    - service: light.turn_on
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
      data:
        brightness_pct: 15

- id: qubino_stop
  alias: Set Qubino to Stop
  trigger:
    - platform: state
      entity_id: input_select.qubino
      to: "Stop"
  action:
    - service: light.turn_off
      target:
        entity_id: light.qubino_zmnhjd1_flush_dimmer_pilot_wire_level
```

J'ai ensuite ajouté une simple liste pour choisir vite l'état du radiateur. Les noms doivent être exactement les mêmes que dans les automatisations :

```yaml
input_select:
  qubino:
    name: Qubino Modes
    options:
      - Stop
      - Anti Freeze
      - Eco
      - Comfort -2
      - Comfort -1
      - Comfort
    initial: Comfort
```

Vous obtenez une liste déroulante avec les valeurs acceptées par votre Qubino.

![La liste Qubino Modes dans Home Assistant, sur Eco](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860116/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/15-0_LkwbPe4ik82Hluku.png.png)

Et bien sûr, vous pouvez ajouter la sonde de température dans votre interface. Une carte complète, avec toutes les commandes, peut ressembler à celle-ci :

![Une carte avec la température, l'interrupteur, le niveau, les six automatisations et la liste des modes](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710925/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/17-0_yFRDa8ppqqo0MbDM.png.png)

## Plus simple

Depuis, une intégration Home Assistant fait tout cela pour vous : [Pilot Wire](https://github.com/piitaya/ha-pilot-wire), de piitaya. Elle transforme la lumière du Qubino en une vraie entité `climate`, avec un préréglage pour chaque ordre. Plus besoin d'écrire des automatisations ni une liste. Elle remplace ma propre version, `home-assistant-qubino-wire-pilot`, que je ne maintiens plus.

Vous êtes prêts pour l'hiver ? :)
