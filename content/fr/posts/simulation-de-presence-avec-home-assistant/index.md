---
title: "Home Assistant : un script simple de simulation de présence"
categories:
- smart-home
tags:
- automation
- script
- light
- home-assistant
description: "Simuler une présence à la maison avec des lumières aléatoires et un script Home Assistant, pour décourager les cambrioleurs pendant votre absence."
date: '2022-12-30T09:00:42.305000+00:00'
slug: simulation-de-presence-avec-home-assistant
translationKey: home-assistant-simple-presence-simulation-script
---

Vous souvenez-vous de « [Maman, j'ai raté l'avion !](https://fr.wikipedia.org/wiki/Maman,_j%27ai_rat%C3%A9_l%27avion_!) » ? Quand Kevin fait croire que sa famille est là, avec les lumières, le son de la télévision, des silhouettes qui bougent dans le salon... ?
Vous pouvez faire la même chose avec vos appareils connectés et Home Assistant.

Ce que vous pouvez piloter dépend de vos appareils, mais les possibilités sont infinies : allumer des lumières au hasard, lancer de la musique quand un mouvement est détecté... Voici un script simple, qui allume une lumière au hasard à un moment au hasard.

## Le script

Ajoutez ce script dans votre fichier de configuration des scripts (`scripts.yaml`) :

```yaml
light_duration:
  mode: parallel
  description: "Allume une lumière pendant un moment, puis l'éteint"
  fields:
    light:
      description: "La lumière à allumer"
      example: "light.bedroom"
    duration:
      description: "Durée d'allumage (HH:MM:SS)"
      example: "00:25:00"
  sequence:
    - service: homeassistant.turn_on
      data:
        entity_id: "{{ light }}"
    - delay: "{{ duration }}"
    - service: homeassistant.turn_off
      data:
        entity_id: "{{ light }}"
```

Je l'ai trouvé quelque part sur le net il y a un moment, mais je ne sais plus exactement où (donc désolé pour la référence manquante si vous êtes l'auteur d'origine 😅).

Le script exécute `turn_on`, `delay` et `turn_off` l'un après l'autre, avec deux variables : la lumière (ou n'importe quel appareil avec un mode ON/OFF) et la durée.

Le mode `parallel` permet d'avoir plusieurs lumières allumées en même temps.

![Les quatre modes d'un script quand un deuxième appel arrive pendant le premier : single, restart, queued et parallel](/images/home-assistant-simple-presence-simulation-script/00-557297a8-6c59-4135-91a6-1c87f5eb0d04.png)

Avec `restart`, le script en cours serait arrêté et sa lumière ne s'éteindrait jamais. Avec `single`, le deuxième appel serait ignoré ; avec `queued`, il attendrait son tour. J'ai choisi `parallel` pour une simulation plus aléatoire.

## L'automatisation

L'automatisation lance ensuite le script avec les bons paramètres.

```yaml
- id: random_away_lights
  alias: "Lumières aléatoires en absence"
  mode: parallel
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: state
      entity_id: input_boolean.away
      state: "on"
    - condition: sun
      after: sunset
      after_offset: "-00:30:00"
    - condition: time
      before: "23:59:00"
  action:
    - service: script.light_duration
      data:
        light: "{{ states.group.simulation_lights.attributes.entity_id | random }}"
        duration: "00:{{ '{:02}'.format(range(5, 31) | random | int) }}:00"
```

Le `trigger` est un simple `time_pattern` : l'automatisation tourne toutes les 30 minutes. Je préfère cela à une heure fixe, car on peut partir après l'heure choisie. Par exemple, si vous réglez l'automatisation à 20 h avec une condition « absent de la maison », mais que vous partez à 20 h 05, elle ne se déclenche jamais. Vous pourriez créer une deuxième automatisation liée au départ, mais je trouve le `time_pattern` plus simple. Le code tourne toutes les 30 minutes, mais Home Assistant ne fait de toute façon presque rien la plupart du temps.

La `condition` est un groupe de vérifications. L'action s'exécute seulement si :

* Le booléen `away` est actif. Chez moi, il s'active quand je mets l'alarme en mode « absent ».
* Le soleil est couché (ou va se coucher dans les 30 minutes, grâce au décalage) : on simule une présence seulement quand il fait sombre dehors.
* Il n'est pas trop tard : aucune nouvelle lumière ne s'allume après 23 h 59.

L'`action`, c'est là que la magie opère : le script est exécuté avec des variables remplies dynamiquement.

La **lumière** est choisie avec :

```jinja
{{ states.group.simulation_lights.attributes.entity_id | random }}
```

J'ai créé un groupe avec les lumières visibles de l'extérieur (dans `groups.yaml`) :

```yaml
simulation_lights:
  name: Lumières simulation de présence
  entities:
    - light.salle_manger
    - light.cuisine_table
    - light.bureau_marco
    - light.salon_corner
```

La fonction `random` choisit une lumière au hasard dans la liste. Le résultat est l'identifiant de l'entité à utiliser.

La **durée** est choisie de la même façon avec :

```jinja
00:{{ '{:02}'.format(range(5, 31) | random | int) }}:00
```

Le résultat final est une chaîne comme `00:10:00`, avec le nombre de minutes pendant lesquelles la lumière doit rester allumée.
Morceau par morceau :

* `'{:02}'` fixe le nombre de chiffres du résultat. Ici, on dit qu'il doit **toujours** faire deux chiffres : *5* devient *05*. Avec un autre format, le délai du script échouerait avec une erreur.
* `range(5, 31)` dit que nous voulons un nombre entre 5 et 30 (minutes) : la dernière valeur d'un intervalle est exclue.
* `random` : rien à ajouter, je pense.
* `int` convertit le résultat en nombre sans décimales.

Mis bout à bout, cela se lit ainsi : *choisir un nombre au hasard entre 5 et 30, le convertir en entier, l'écrire sur 2 chiffres.*

Donc, toutes les 30 minutes, si les conditions sont remplies, une lumière est choisie au hasard et allumée pendant 5 à 30 minutes.

Vous pouvez adapter tous ces paramètres à vos besoins.

## Faire la même chose chez vous, avec votre assistant IA

Le YAML ci-dessus est propre à ma maison : mes lumières, mon groupe, mon interrupteur d'absence lié à mon alarme. Le copier ne vous mènera pas loin, il faudrait de toute façon tout renommer. Ce qui voyage d'une maison à l'autre, c'est l'intention, les règles et les garde-fous. Voici donc la recette à donner à votre assistant IA (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant.

{{< ai-prompt >}}
