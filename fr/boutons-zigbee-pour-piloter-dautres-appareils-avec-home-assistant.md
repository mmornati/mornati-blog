---
title: "Home Assistant : des boutons Zigbee pour piloter d'autres appareils"
url: https://blog.mornati.net/fr/boutons-zigbee-pour-piloter-dautres-appareils-avec-home-assistant/
author: Marco Mornati
date: 2022-12-31
language: fr
description: "Utiliser des boutons Zigbee pour piloter des appareils d'un autre protocole, avec les automatisations de Home Assistant et les messages de Zigbee2MQTT."
tags: ["automation","home-assistant","zigbee","zigbee2mqtt","mosquitto"]
translations:
  en: https://blog.mornati.net/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices.md
  it: https://blog.mornati.net/it/pulsanti-zigbee-per-comandare-altri-dispositivi-con-home-assistant.md
---

# Home Assistant : des boutons Zigbee pour piloter d'autres appareils

Dans cet article, je vous montre comment utiliser des boutons Zigbee d'une façon complètement différente et inhabituelle.
Vous pouvez piloter des appareils d'un autre protocole (par exemple des volets Z-Wave), mais surtout utiliser les différents boutons d'une même télécommande pour différents appareils, ou lancer des actions différentes selon le nombre de clics dans un court intervalle.

Connaissez-vous le [variateur Philips Hue](https://www.philips-hue.com/fr-fr/p/hue-hue-dimmer-switch--modele-le-plus-recent-/8719514274617) ? Quand vous l'associez à des lumières, chaque bouton reçoit une fonction fixe : allumer ou éteindre, augmenter ou réduire l'intensité, lancer une scène. Mais certains de ces boutons ne m'ont jamais servi.

Je décris tout avec mon installation **Zigbee2MQTT**. En changeant la partie événements, vous pouvez l'adapter à n'importe quel add-on Zigbee.

## L'association directe

La façon classique de configurer un interrupteur est de l'associer (*bind*) à une lumière ou à un groupe dans l'add-on.

![L'onglet Bind d'un bouton dans Zigbee2MQTT, avec le coordinateur et une lumière comme destinations](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860015/blog/blog/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices/00-61568862-81bb-4e3c-bd18-e22efc2bee69.png.png)

Le gros avantage : le bouton et la lumière sont reliés directement, donc ils fonctionnent même sans Home Assistant ni Zigbee2MQTT. Quels que soient les redémarrages ou les mises à jour, on peut toujours commander les lumières physiquement.

L'inconvénient : dans Zigbee2MQTT, on ne peut faire qu'une association simple, et l'interrupteur fait ce pour quoi il est prévu par défaut.

## Les événements des boutons

L'autre solution est de détecter les événements produits par le bouton et de créer des automatisations à partir d'eux.
Mais il y a des effets de bord : les événements n'arrivent à Home Assistant que si Zigbee2MQTT tourne, et les automatisations ne s'exécutent que si Home Assistant est démarré. Les boutons peuvent donc ne plus répondre pendant une maintenance. C'est important : cela peut vite agacer la famille si vous bricolez sans arrêt Home Assistant 😅😱

### Quels événements produit mon interrupteur ?

Chaque pression sur un bouton produit toujours un événement envoyé à Home Assistant. Vous n'avez donc rien à changer dans votre configuration pour passer de l'association aux événements.
Mais quels événements produit votre bouton ? Cela dépend du bouton : même la marque peut changer la façon dont ils sont générés.

Pour les découvrir, vous pouvez lancer une écoute dans les outils de développement de Home Assistant. Comme je le disais au début, l'événement dépend de votre add-on : pour deCONZ c'est `deconz_event`, pour ZHA c'est `zha_event`, etc. Et pour Zigbee2MQTT ? Les événements sont envoyés comme messages sur le broker. Au lieu d'écouter un événement, on écoute donc un topic. 😎

Je le fais directement dans le terminal. Je ne sais pas s'il existe une meilleure façon, mais celle-ci est assez simple.

```bash
mosquitto_sub -h 127.0.0.1 -v -t "zigbee2mqtt/switch_entree"
```

La partie importante est le paramètre `-t` (topic) : mettez le nom de votre appareil après `zigbee2mqtt/`.

> **Attention :** les versions récentes de Mosquitto demandent une authentification. Ajoutez les paramètres `-u` et `-P` pour donner l'utilisateur et le mot de passe.

Tant que la commande tourne, chaque message de l'appareil à vérifier s'affiche à l'écran.

![Messages reçus en appuyant sur les boutons de l'interrupteur : on_press, up_press, down_press, off_press et leurs relâchements](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860017/blog/blog/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices/01-48f5d445-53f5-49f6-982c-4f259b7d13b8.png.png)

Sur la capture, on voit toutes les valeurs d'`action` du variateur Philips Hue (première génération) : `on_press`, `up_press`, `up_press_release`...
Vous pouvez ensuite utiliser celles que vous voulez dans votre automatisation, et même les autres valeurs de chaque message pour déclencher votre action différemment.

Si vous ne voyez aucun message, vous pouvez changer de topic ou écouter tout ce qui vient de Zigbee2MQTT. Il suffit d'utiliser le caractère générique comme topic : `-t "zigbee2mqtt/#"`.
Vous verrez alors **beaucoup** de messages si votre réseau est grand !

![Messages de tout le réseau Zigbee2MQTT, avec la disponibilité de chaque appareil](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860017/blog/blog/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices/02-300995b0-291e-451d-a152-3328c4ffc097.png.png)

## L'automatisation

Nous avons maintenant tout ce qu'il faut pour créer l'automatisation.
Voici un exemple :

```yaml
- id: switch_toggle_entree
  alias: Switch Toggle Entree
  trigger:
    - platform: mqtt
      topic: "zigbee2mqtt/switch_entree"
  condition:
    - condition: template
      value_template: "{{ trigger.payload_json.action == 'on_press' }}"
  action:
    - service: light.toggle
      entity_id: light.entree

- id: switch_toggle_escalier
  alias: Switch Toggle Escalier
  trigger:
    - platform: mqtt
      topic: "zigbee2mqtt/switch_entree"
  condition:
    - condition: template
      value_template: "{{ trigger.payload_json.action == 'off_press' }}"
  action:
    - service: light.toggle
      entity_id: light.escalier
```

Le bouton du haut (« on ») change l'état d'une lumière, et le bouton « off » celui d'une autre. Le service `toggle` change simplement l'état à partir de l'état actuel : si la lumière est allumée, elle s'éteint, et inversement.

Mais avec les automatisations, un monde de possibilités s'ouvre 😎 On peut changer l'intensité de la lumière selon l'heure : 30 % entre minuit et 7 h, 100 % le reste du temps.

C'est là qu'il faut comparer les effets de bord avec ce que l'automatisation vous apporte.
