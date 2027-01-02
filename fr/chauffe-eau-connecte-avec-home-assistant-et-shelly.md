---
title: "Un chauffe-eau connecté avec Home Assistant et Shelly"
url: https://blog.mornati.net/fr/chauffe-eau-connecte-avec-home-assistant-et-shelly/
author: Marco Mornati
date: 2022-08-24
language: fr
description: "Remplacer une minuterie par un Shelly Plus 1 pour piloter un chauffe-eau avec Home Assistant, sans chauffer l'eau quand la maison est vide pendant les vacances."
tags: ["automation","smart-home","home-assistant","shelly"]
translations:
  en: https://blog.mornati.net/smart-water-heater-with-home-assistant-and-shelly-device.md
  it: https://blog.mornati.net/it/scaldabagno-smart-con-home-assistant-e-shelly.md
---

# Un chauffe-eau connecté avec Home Assistant et Shelly

Je continue à rendre ma maison plus connectée et, je l'espère, à réduire la facture d'électricité en étant plus respectueux de l'environnement... si on peut dire cela quand on ajoute des appareils électriques 😩

Cette fois, je veux partager la façon dont j'ai rendu mon chauffe-eau plus intelligent. L'idée m'est venue en regardant le graphique de ma consommation électrique pendant 2 semaines de vacances.

![Consommation horaire de la maison le 13 août : un pic de plus de 5 kWh dans la nuit, puis une consommation basse et plate toute la journée](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860132/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/00-Qpqvjva8r.png.png)

La nuit, la consommation était plus élevée que le jour ; le reste du temps, il n'y avait que les appareils connectés, la box internet, les caméras... Pourquoi ? Parce que nos chauffe-eau (nous en avons 2) étaient réglés pour démarrer chaque nuit vers 2 heures. Personne n'allait utiliser cette eau... et elle était chauffée tous les jours. 😱😱 Cela m'a rendu fou... J'aurais pu les couper avant de partir (mais j'ai oublié)... et alors, le jour du retour, nous n'aurions pas eu d'eau chaude (il faut des heures pour la chauffer).

## Le circuit électrique du chauffe-eau

Dans mon cas, j'avais un contacteur jour/nuit commandé par une minuterie électronique.

![Câblage avant : compteur électrique, disjoncteurs de 2 A et 25 A, minuterie, contacteur jour/nuit et chauffe-eau](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860133/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/01-m3eZEmNor.png.png)

Un circuit de 25 A alimente le chauffe-eau, et un second, de 2 A, alimente la minuterie et donne le signal au contacteur jour/nuit.
Quand la minuterie envoie le signal, le contacteur laisse passer le courant du circuit de 25 A vers le chauffe-eau.
Dans certains cas, le signal vient du compteur du fournisseur d'électricité et non d'une minuterie, mais le principe est le même.

## Quel module ?

Cela dépend de votre installation, mais gardez en tête qu'un chauffe-eau est un appareil puissant : ce n'est sans doute pas une bonne idée de l'alimenter directement à travers un interrupteur connecté.
D'après le schéma précédent, le plus simple est de remplacer la minuterie par un interrupteur connecté.

Après quelques recherches, j'ai décidé d'essayer un appareil Shelly : le Shelly Plus 1 (sa version actuelle est le [Shelly 1 Gen3](https://www.shelly.com/products/shelly-1-gen3)).
Il a suffi d'un petit changement dans mon installation électrique :

![Câblage après : le module Shelly prend la place de la minuterie et commande le contacteur](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860134/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/02-4lwzcBNDW.png.png)

Maintenant, le signal qui active le contacteur jour/nuit vient du Shelly.
Plutôt facile, non ? 😎

## Configuration

Il faut d'abord configurer l'appareil dans l'application Shelly. Suivez simplement les instructions fournies et, en quelques minutes, vous êtes prêt.

![L'application Shelly avec mes deux chauffe-eau, « Cumulus 1 » et « Cumulus 2 »](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860135/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/03-kOUyeW_Mm.png.png)

Si vous n'avez pas de box domotique, vous pouvez tout configurer dans l'application Shelly :

![Programmation hebdomadaire dans l'application Shelly : jours, heure et action](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860136/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/04--cvUhUQmR.png.png)

Pour l'utiliser avec Home Assistant, il faut parfois mettre d'abord à jour le firmware du Shelly (depuis l'application).

## Home Assistant

Pour ajouter votre Shelly à Home Assistant, installez l'[intégration Shelly](https://www.home-assistant.io/integrations/shelly/) et indiquez l'adresse IP de l'appareil.

![Le Shelly Plus 1 dans Home Assistant, avec son interrupteur et les deux automatisations qui l'allument et l'éteignent](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860137/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/05-m3Mhe202a.png.png)

Home Assistant donne accès à tous les réglages (mise à jour, redémarrage), mais pour le chauffe-eau, l'interrupteur suffit.

À partir de là, c'est une automatisation comme les autres. Comment voulez-vous le piloter ? Quand ? Selon un capteur ? À vous de configurer.

Dans mon cas, mon contrat d'électricité me donne chaque jour 2 plages d'heures creuses : une la nuit et une en journée. J'ai décidé de le faire tourner pendant la plage de nuit.

```yaml
- id: water_heater_on
  alias: "Chauffe-eau ON"
  trigger:
    - platform: time
      at: "01:24:00"
  condition:
    - condition: state
      entity_id: input_boolean.vacation
      state: "off"
  action:
    - service: switch.turn_on
      entity_id: switch.shellyplus1_XXXXXXXX_switch_0

- id: water_heater_off
  alias: "Chauffe-eau OFF"
  trigger:
    - platform: time
      at: "07:24:00"
  action:
    - service: switch.turn_off
      entity_id: switch.shellyplus1_XXXXXXXX_switch_0
```

Pour revenir à ma frustration du début, il y a une condition de plus par rapport à mon ancienne configuration fixe :

```yaml
condition:
  - condition: state
    entity_id: input_boolean.vacation
    state: "off"
```

Le chauffe-eau s'allume à l'heure prévue, mais seulement si je ne suis pas en vacances. Avec un peu de chance, je pourrai être plus écolo 😎
