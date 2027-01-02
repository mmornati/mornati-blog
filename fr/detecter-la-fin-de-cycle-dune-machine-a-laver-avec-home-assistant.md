---
title: "Home Assistant : détecter la fin de cycle d'une machine à laver"
url: https://blog.mornati.net/fr/detecter-la-fin-de-cycle-dune-machine-a-laver-avec-home-assistant/
author: Marco Mornati
date: 2022-10-11
language: fr
description: "Savoir quand la machine à laver a terminé son cycle avec Home Assistant et une prise qui mesure la consommation : WiFi, Zigbee ou Z-Wave, et la configuration à copier."
tags: ["automation","home-assistant","power"]
translations:
  en: https://blog.mornati.net/homeassistant-detect-washing-machine-cycle-completion.md
  it: https://blog.mornati.net/it/rilevare-la-fine-del-ciclo-della-lavatrice-con-home-assistant.md
---

# Home Assistant : détecter la fin de cycle d'une machine à laver

Machine à laver ou autre, certains appareils de la maison sont installés loin des pièces à vivre. Alors, comment savoir quand il est temps de sortir le linge sans aller vérifier toutes les 5 minutes ? Je sais, nous avons des montres et cela devrait suffire, mais si vous avez Home Assistant, vous pouvez facilement recevoir une notification à la fin du cycle.

## Suivre la consommation

Si votre machine à laver n'est pas connectée, vous pouvez la suivre grâce à une prise qui mesure la consommation. On trouve aujourd'hui beaucoup de modèles qui proposent cette fonction.

### WiFi

Sans autre protocole à la maison, vous pouvez acheter une prise WiFi avec mesure de la consommation. De mon côté, j'ai quelques prises [Konyks](https://konyks.com/produit/priska-mini-3-fr/).

![La prise connectée Konyks Priska Mini 3 FR sur la page de la boutique](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860029/blog/blog/homeassistant-detect-washing-machine-cycle-completion/00-QTMqoASet.png.png)

L'avantage, plus que le protocole, c'est que ce type d'appareil est en général assez bon marché. L'inconvénient : il faut du WiFi là où se trouve la machine à laver.

Vous pouvez les piloter depuis l'application Tuya/Konyks ou les ajouter à Home Assistant, qui vous donne alors la commande marche/arrêt et les mesures.

![Historique de puissance de la machine à laver dans Home Assistant : un pic au-dessus de 2 000 W, puis de plus petits jusqu'à la fin du cycle](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860030/blog/blog/homeassistant-detect-washing-machine-cycle-completion/01-JoFOSUy18.png.png)

![La prise dans Home Assistant : interrupteur, puissance, courant et tension](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860031/blog/blog/homeassistant-detect-washing-machine-cycle-completion/02-dpBZg-7k_.png.png)

### Zigbee

Si vous utilisez déjà ce protocole (celui des Philips Hue) et que vous voulez profiter de son puissant réseau maillé, il existe beaucoup d'alternatives à un prix raisonnable.
Par exemple, j'utilise aussi la Smart Plug d'[Innr](https://innr.com/), qui fonctionne très bien.

![La prise connectée Innr Zigbee 3.0 sur la page de la boutique](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860032/blog/blog/homeassistant-detect-washing-machine-cycle-completion/03-Ub3kYaHvB.png.png)

Elle expose les mêmes informations que la prise WiFi (Tuya).

![Valeurs exposées par la prise Innr : puissance, courant, tension, état, énergie et qualité du lien](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860032/blog/blog/homeassistant-detect-washing-machine-cycle-completion/04-uEOdJ_LBP.png.png)

Je conseille ce type de prise si vous avez déjà d'autres appareils Zigbee qui étendent le signal : il atteint alors facilement les coins les plus reculés de la maison.

### Z-Wave

Il offre les mêmes avantages que le Zigbee, mais comme les fabricants ont besoin d'une licence pour produire des appareils avec ce protocole, le prix est nettement plus élevé.
Fibaro fabrique d'excellents appareils Z-Wave. J'en utilise un depuis 4 ans et il est excellent en tout point. Il a beaucoup plus de fonctions et de réglages que les deux autres.

![La prise Fibaro Wall Plug et sa boîte](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860033/blog/blog/homeassistant-detect-washing-machine-cycle-completion/05-IXinP8KbX.png.png)

![Valeurs de consommation exposées par la prise Fibaro dans Home Assistant](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860035/blog/blog/homeassistant-detect-washing-machine-cycle-completion/06-axfvGjJsf.png.png)

> **Attention :** quel que soit le protocole, regardez la puissance maximale que la prise peut fournir (en watts). Si vous y branchez un appareil qui en demande plus, la prise coupe le courant, car elle pense qu'il y a un problème. J'ai eu ce souci pendant plusieurs semaines avec la prise Z-Wave de Fibaro, avant de comprendre que ce n'était pas la bonne pour cet usage 😅

## Configurer la notification

Une fois que la prise mesure la consommation de votre machine à laver, vous avez tout ce qu'il faut pour configurer Home Assistant.

Il faut d'abord créer un `binary_sensor` qui détecte si la machine tourne ou non. Toutes les prises que nous avons vues donnent une information ON/OFF, mais elle indique seulement si la prise est alimentée, pas si la machine est vraiment en marche.

Dans votre `configuration.yaml`, vous pouvez créer ce capteur binaire de cette façon (l'ancienne syntaxe `platform: template` ne fonctionne plus depuis Home Assistant 2026.6) :

```yaml
template:
  - binary_sensor:
      - name: "Washing machine"
        unique_id: washing_machine
        state: "{{ states('sensor.machine_a_laver_power_consumption') | float(0) > 10 }}"
        delay_on: "00:00:30"
        delay_off: "00:00:30"
```

Il surveille `sensor.machine_a_laver_power_consumption`. Quand la valeur reste au-dessus de 10 W pendant 30 secondes, le capteur passe à `on`. Quand elle reste à 10 W ou moins pendant 30 secondes, il revient à `off`.

Ensuite, avec ce capteur, vous pouvez créer une automatisation qui réagit au démarrage et à l'arrêt. Par exemple, pour être prévenu :

```yaml
- id: washing_machine_working
  alias: Machine à laver en fonction
  trigger:
    - platform: state
      entity_id: binary_sensor.washing_machine
      from: "off"
      to: "on"
  action:
    - service: notify.notify
      data:
        message: "Machine à laver en marche : {{ states('sensor.machine_a_laver_power_consumption') }} W."

- id: washing_machine_finished
  alias: Machine à laver cycle terminé
  trigger:
    - platform: state
      entity_id: binary_sensor.washing_machine
      from: "on"
      to: "off"
  action:
    - service: notify.notify
      data:
        message: "Cycle machine à laver terminé."
```

Vous recevez ainsi une notification sur votre téléphone quand la machine démarre, et une autre quand le cycle est terminé. Voici celle de mon sèche-linge, qui fonctionne de la même façon :

![Notification de Home Assistant sur le téléphone : « Cycle seche linge terminé. »](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860035/blog/blog/homeassistant-detect-washing-machine-cycle-completion/07-r1cblc8MM.png.png)

C'est tout. Vous pouvez maintenant imaginer de belles automatisations avec vos appareils... la maison connectée, c'est génial, et cela peut aider à optimiser votre consommation d'énergie !
