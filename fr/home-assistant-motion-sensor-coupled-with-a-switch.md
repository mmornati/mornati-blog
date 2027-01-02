---
title: "Home Assistant : Capteur de mouvement couplé à un interrupteur"
url: https://blog.mornati.net/fr/home-assistant-motion-sensor-coupled-with-a-switch/
author: Marco Mornati
date: 2023-01-02
language: fr
description: "Utilisez un capteur de mouvement et un input boolean pour empêcher les lumières extérieures de s'éteindre lorsqu'elles sont allumées manuellement."
tags: ["automation","home-assistant","motion-sensor"]
translations:
  en: https://blog.mornati.net/home-assistant-motion-sensor-coupled-with-a-switch.md
  it: https://blog.mornati.net/it/sensore-di-movimento-e-interruttore-con-home-assistant.md
---

# Home Assistant : Capteur de mouvement couplé à un interrupteur

Vous êtes-vous déjà agité les bras devant un capteur de mouvement pour allumer votre lumière extérieure pendant que vous dîniez sur la terrasse ? Cela m'arrivait tout le temps et c'était vraiment frustrant... alors j'ai créé une automatisation pour résoudre ce problème ! 😎

**De quoi avez-vous besoin ?**

* Une ampoule connectée (ou équivalent pour contrôler une ampoule)
* Un capteur de mouvement intelligent
* Un `input_boolean` pour retenir comment la lumière a été allumée

## Input Boolean

Rien de spécial ici, vous avez juste besoin de le mettre dans votre fichier `input_boolean.yaml` ou directement dans `configuration.yaml`, selon comment vous gérez votre configuration Home Assistant.
Pour simplifier, je l'ai mis dans mon fichier de configuration global :

```yaml
input_boolean: !include components/input_boolean.yaml
```

Cela vous permet de garder toutes les configurations booléennes dans un seul fichier.

Une autre approche, que j'utilise pour les automatisations, est d'utiliser un dossier et de laisser Home Assistant tout fusionner :

```yaml
automation: !include_dir_merge_list automations/
```

Cela vous permet de mettre un YAML par automatisation, gardant les choses organisées.

Revenons à notre boolean. Que mettre dans le fichier :

```yaml
terrasse_salon_auto_on:
  name: Terrasse Salon Motion ON
  icon: mdi:lightbulb
```

Cela créera un `input_boolean` nommé `terrasse_salon_auto_on` que nous utiliserons plus tard dans notre automatisation.

## L'automatisation

Nous avons deux automatisations : une pour l'allumage, une pour l'extinction.

```yaml
- alias: Terrasse Salon ON
  id: terrasse_salon_on
  trigger:
    - platform: state
      entity_id: binary_sensor.motion_salon_occupancy
      to: "on"
  condition:
    - condition: state
      entity_id: light.terrasse_salon
      state: "off"
    - condition: numeric_state
      entity_id: sensor.motion_salon_illuminance_lux
      below: 50
    - condition: state
      entity_id: input_boolean.terrasse_motion_sensor_enabled
      state: "on"
  action:
    - service: light.turn_on
      target:
        entity_id: light.terrasse_salon
    - service: input_boolean.turn_on
      target:
        entity_id: input_boolean.terrasse_salon_auto_on

- alias: Terrasse Salon OFF
  id: terrasse_salon_off
  trigger:
    - platform: state
      entity_id: binary_sensor.motion_salon_occupancy
      to: "off"
      for:
        minutes: 2
  condition:
    - condition: state
      entity_id: light.terrasse_salon
      state: "on"
    - condition: or
      conditions:
        - condition: state
          entity_id: input_boolean.terrasse_salon_auto_on
          state: "on"
        - condition: state
          entity_id: input_boolean.ignore_light_manual_on
          state: "on"
  action:
    - service: light.turn_off
      target:
        entity_id: light.terrasse_salon
    - service: input_boolean.turn_off
      target:
        entity_id: input_boolean.terrasse_salon_auto_on
```

Passons en revue chaque partie pour comprendre comment cela fonctionne.

### Le déclencheur

Nous voulons contrôler la lumière en fonction de la détection de mouvement, donc nous utilisons un déclencheur d'état sur le capteur de mouvement.

```yaml
trigger:
  - platform: state
    entity_id: binary_sensor.motion_salon_occupancy
    to: "on"
```

Lorsque le capteur d'occupation passe à `on`, l'automatisation se déclenche.

Pour le déclencheur d'extinction, nous l'avons légèrement amélioré pour éviter que la lumière clignote lorsque le mouvement n'est pas constant.

```yaml
trigger:
  - platform: state
    entity_id: binary_sensor.motion_salon_occupancy
    to: "off"
    for:
      minutes: 2
```

Le `for: minutes` gère cela : si l'occupation est désactivée pendant 2 minutes, l'action se déclenche.

### Les conditions

Lorsqu'il y a du mouvement, quand la lumière doit-elle s'allumer ? Quand il fait sombre et que la lumière est éteinte, bien sûr.

```yaml
condition:
  - condition: state
    entity_id: light.terrasse_salon
    state: "off"
  - condition: numeric_state
    entity_id: sensor.motion_salon_illuminance_lux
    below: 50
  - condition: state
    entity_id: input_boolean.terrasse_motion_sensor_enabled
    state: "on"
```

* La partie `state` vérifie si la lumière est éteinte
* `numeric_state` vérifie la valeur d'illuminance du capteur de mouvement. Quelle valeur utiliser ? J'ai fait quelques tests. 0 fonctionnerait (pas de lumière), mais je l'ai légèrement augmentée pour également déclencher en faible luminosité.
* Le dernier `state` est un autre `input_boolean` qui peut désactiver complètement la lumière. Je l'utilise la nuit : si l'alarme est activée, personne ne sera dehors, donc le mouvement ne devrait pas allumer la lumière.

L'automatisation d'extinction est similaire, mais c'est ici que la magie opère avec notre `input_boolean`.

```yaml
condition:
  - condition: state
    entity_id: light.terrasse_salon
    state: "on"
  - condition: or
    conditions:
      - condition: state
        entity_id: input_boolean.terrasse_salon_auto_on
        state: "on"
      - condition: state
        entity_id: input_boolean.ignore_light_manual_on
        state: "on"
```

* La lumière doit être allumée.
* Le `input_boolean` que nous avons configuré. La lumière s'éteint uniquement si elle a été allumée par l'automatisation. Si nous l'avons allumée manuellement, le flag reste à false et la lumière ne s'éteindra pas automatiquement.
* Il y a aussi une condition `or` avec un second booléen qui passe outre : il force l'extinction de la lumière indépendamment de la façon dont elle a été allumée.

### L'action

Si les conditions sont remplies, la lumière s'allume ou s'éteint — et nous contrôlons également le `input_boolean`.

```yaml
action:
  - service: light.turn_on
    target:
      entity_id: light.terrasse_salon
  - service: input_boolean.turn_on
    target:
      entity_id: input_boolean.terrasse_salon_auto_on
```

Le script d'allumage exécute deux services : un pour la lumière, un pour mettre le boolean à `true`. Cela marque que la lumière a été allumée par l'automatisation.
C'est la méthode la plus simple que j'ai trouvée, mais il y a d'autres approches.

L'extinction fait le contraire : elle remet le flag à false.

```yaml
action:
  - service: light.turn_off
    target:
      entity_id: light.terrasse_salon
  - service: input_boolean.turn_off
    target:
      entity_id: input_boolean.terrasse_salon_auto_on
```

## Faire pareil chez vous, avec votre assistant IA

Le YAML ci-dessus est propre à ma maison : ma terrasse, mes noms d'entités, un seuil de luminosité réglé pour mon capteur. Le recopier ne vous avancerait pas beaucoup. Ce qui se transporte d'une maison à l'autre, ce sont l'intention, les règles et les cas à tester. Voici donc la recette à donner à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant.

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : une lumière pilotée par un capteur de mouvement et par un interrupteur (Home Assistant)
Source : https://blog.mornati.net/fr/home-assistant-motion-sensor-coupled-with-a-switch/

Tu vas m'aider à créer cette automatisation dans MON Home Assistant. Ne recopie pas le code d'un autre : pars de mes appareils.

AVANT D'ÉCRIRE QUOI QUE CE SOIT
1. Trouve la lumière à piloter (une ampoule connectée, ou ce qui commande l'ampoule) et dis-moi comment on peut l'allumer à la main : interrupteur mural, application, tableau de bord.
2. Trouve le capteur de mouvement qui couvre cette zone : son entité d'occupation, et s'il mesure la luminosité. Sinon, cherche une autre source de luminosité.
3. Regarde quelles automatisations allument ou éteignent déjà cette lumière.
4. Pose-moi les questions utiles, puis attends mes réponses : quand le mouvement ne doit pas allumer (chez moi, la nuit quand l'alarme est activée), et si je veux pouvoir forcer l'extinction automatique même après un allumage manuel.
Si tu n'as pas accès à mon Home Assistant, demande-moi ces informations au lieu de les supposer.

LE PROBLÈME
Un capteur de mouvement allume ma lumière extérieure, puis l'éteint quand plus personne ne bouge. Quand on reste assis, pendant un dîner sur la terrasse par exemple, la lumière s'éteint et il faut agiter les bras pour la rallumer. Une lumière que j'ai allumée moi-même doit rester allumée.

CE QUE JE VEUX
A. Allumer sur mouvement. Mouvement détecté, lumière éteinte, assez sombre, éclairage sur mouvement autorisé : allumer et retenir que c'est l'automatisation qui l'a fait (une entrée du type input_boolean).
B. N'éteindre que ce que l'automatisation a allumé. Plus de mouvement depuis un moment et lumière allumée : éteindre seulement si le marqueur est posé, puis l'effacer.
C. Ne pas toucher aux allumages manuels. Une lumière allumée à la main n'a pas de marqueur, donc le mouvement ne l'éteint jamais.
D. Deux entrées pour moi : une qui désactive complètement l'éclairage sur mouvement, une qui force l'extinction automatique quelle que soit l'origine de l'allumage.

SEUILS DE DÉPART (à calibrer chez moi, ne les prends pas pour acquis)
- Assez sombre : luminosité sous 50 lx, mesurée par le capteur de mouvement lui-même. 0 fonctionnerait, la valeur a été un peu relevée pour déclencher aussi en faible lumière.
- Plus de mouvement : occupation inactive depuis 2 minutes, pour éviter les clignotements quand le mouvement n'est pas constant.

GARDE-FOUS (non négociables)
- Ne jamais éteindre une lumière allumée à la main, sauf si l'entrée de forçage est active.
- Le mouvement n'allume jamais tant que l'éclairage sur mouvement est désactivé.
- Capteur de mouvement ou de luminosité indisponible ou inconnu : ne rien faire, dans les deux sens.
- Toute extinction automatique efface le marqueur.

CAS DE TEST (tirés de l'article d'origine)
1. Mouvement, lumière éteinte, moins de 50 lx, éclairage sur mouvement autorisé -> la lumière s'allume, le marqueur est posé.
2. Mouvement, 50 lx ou plus -> rien.
3. Mouvement dans le noir, alarme activée, éclairage sur mouvement désactivé -> rien.
4. Lumière allumée à la main, dîner sur la terrasse, personne ne bouge pendant plus de 2 minutes -> la lumière reste allumée.
5. Lumière allumée par le mouvement, plus de mouvement depuis 2 minutes -> la lumière s'éteint, le marqueur est effacé.
6. Lumière allumée par le mouvement, le mouvement s'arrête moins de 2 minutes puis reprend -> la lumière reste allumée, pas de clignotement.
7. Lumière allumée à la main, entrée de forçage active, plus de mouvement depuis 2 minutes -> la lumière s'éteint.
8. Mouvement alors que la lumière est déjà allumée à la main -> rien, le marqueur reste inactif.

MÉTHODE
Propose-moi d'abord un plan court et tes questions. Ensuite écris l'automatisation avec mes entités, explique chaque seuil, et montre-moi comment la tester avant de l'activer : en réglant à la main les entrées et l'état des capteurs dans les outils de développement, un cas de test à la fois.
~~~~~
