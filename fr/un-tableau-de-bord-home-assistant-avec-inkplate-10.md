---
title: "Un tableau de bord Home Assistant avec l'Inkplate 10"
url: https://blog.mornati.net/fr/un-tableau-de-bord-home-assistant-avec-inkplate-10/
author: Marco Mornati
date: 2022-10-30
language: fr
description: "Fabriquer un tableau de bord Home Assistant physique avec l'écran e-ink Inkplate 10 et son ESP32 : un affichage discret, sur batterie, pour la maison."
tags: ["dashboard","smart-home","home-assistant"]
translations:
  en: https://blog.mornati.net/inkplate-10-home-assistant-board.md
  it: https://blog.mornati.net/it/una-dashboard-home-assistant-con-inkplate-10.md
---

# Un tableau de bord Home Assistant avec l'Inkplate 10

Quand tout devient « smart », on peut perdre des informations. Si la température d'une pièce est mesurée puis envoyée à un « ordinateur » pour s'afficher sur un tableau de bord, comment la voir sans téléphone ni PC ?
Avoir un écran physique quelque part devient intéressant, et même nécessaire.

J'ai passé du temps à étudier la piste d'une tablette, mais l'autonomie et le look high-tech ne plaisent pas à tout le monde.
Après une longue période, j'ai trouvé une bonne alternative : un écran e-ink avec un microcontrôleur ESP32.

![L'Inkplate 10 dans sa boîte, avec son image de bienvenue sur l'écran e-ink](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710669/blog/blog/inkplate-10-home-assistant-board/00-0tdqckze3.jpeg.jpg)

## L'appareil

J'ai acheté un [Inkplate 10](https://www.crowdsupply.com/soldered/inkplate-10), un écran de bonne taille dans un ensemble complet. Le microcontrôleur ESP32 a le WiFi intégré et il est très utilisé aujourd'hui dans la domotique. Vous trouvez donc beaucoup de ressources déjà prêtes, pour tous les usages.

Sur la carte que j'ai reçue, il manque un contrôleur GPIO, comme l'indique l'autocollant, à cause de la pénurie de puces. 😱 Pas grave pour moi, je ne comptais pas l'utiliser.

![L'autocollant sur la carte : la puce MCP23017 a été retirée à cause de la pénurie](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860051/blog/blog/inkplate-10-home-assistant-board/01-GjBTMnTIT.png.png)

Pour compléter l'installation, il vous faut une batterie de 3,7 V. L'Inkplate fonctionne alors sans alimentation permanente, et vous pouvez le poser presque partout dans la maison.

![La batterie de 3,7 V et 1800 mAh avec son connecteur](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710671/blog/blog/inkplate-10-home-assistant-board/02-Jue_tpJi7.jpeg.jpg)

![La batterie branchée sur la carte de l'Inkplate](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710672/blog/blog/inkplate-10-home-assistant-board/03-rpm2PbHaq.jpeg.jpg)

> **Attention :** vérifiez bien la polarité de la batterie, beaucoup de modèles vendus en ligne ont une polarité inversée.

## Configurer l'appareil

Pour utiliser l'Inkplate, il suffit de flasher un firmware sur l'ESP32 et de faire ce que vous voulez : vous avez un écran, un microcontrôleur... quelques lignes de code et c'est parti.
Dans mon cas, je voulais juste afficher un tableau de bord Home Assistant, mis à jour régulièrement dans la journée.
En cherchant en ligne, vous trouverez sûrement ce qu'il vous faut sans y passer trop de temps. Pour moi, le dépôt [HomePlate](https://github.com/lanrat/homeplate) avait tout pour commencer, avec un firmware prêt à l'emploi.

Il y a très peu d'étapes :

* connecter l'appareil à votre ordinateur en USB-C
* flasher le firmware depuis l'[installateur web de HomePlate](https://lanrat.github.io/homeplate/), avec Chrome ou Edge
* se connecter au réseau WiFi `HomePlate-Setup` créé par l'appareil, puis saisir votre WiFi, MQTT et l'URL de l'image. L'écran a besoin d'une image déjà convertie : c'est le chapitre suivant

Quand j'ai installé le mien, ces réglages étaient dans un fichier `config.h` et il fallait compiler le firmware soi-même. C'est toujours possible avec la CLI de PlatformIO (sur Mac, `brew install platformio`) :

```bash
pio run -e inkplate10 -t upload
```

![La compilation avec PlatformIO, terminée avec succès](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860054/blog/blog/inkplate-10-home-assistant-board/04-Lq5BQiWrB.png.png)

![L'Inkplate branché en USB-C, encore sur son image de bienvenue](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710673/blog/blog/inkplate-10-home-assistant-board/05-G4Z2E52BN.jpeg.jpg)

![L'Inkplate et son premier tableau de bord](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710675/blog/blog/inkplate-10-home-assistant-board/06-kxMo2N4f3.jpeg.jpg)

## Créer l'image du tableau de bord

Comme l'explique le dépôt, il existe une façon simple de créer l'image. Encore une fois, cela se trouve en ligne : [hass-lovelace-kindle-screensaver](https://github.com/sibbl/hass-lovelace-kindle-screensaver).

Il y a un simple fichier `docker-compose.yaml` à configurer avec les informations de votre Home Assistant, puis à démarrer. J'ai préféré le faire tourner sur un Raspberry Pi séparé, que j'utilisais déjà pour d'autres outils.

```yaml
services:
  app:
    image: sibbl/hass-lovelace-kindle-screensaver:latest
    environment:
      - HA_BASE_URL=http://192.168.xx.xx:8123
      - HA_SCREENSHOT_URL=/lovelace-kiosk/0?kiosk
      - HA_ACCESS_TOKEN=xxxxx
      - CRON_JOB=*/5 * * * *
      - RENDERING_TIMEOUT=30000
      - RENDERING_DELAY=0
      - RENDERING_SCREEN_HEIGHT=825
      - RENDERING_SCREEN_WIDTH=1200
      - GRAYSCALE_DEPTH=8
      - OUTPUT_PATH=/output/cover.png
      - LANGUAGE=en
      - ROTATION=0
      - SCALING=1
    ports:
      - 5000:5000
    volumes:
      - ./output/:/output
```

Quelques points importants :

* `CRON_JOB` définit la fréquence des captures : ici, toutes les 5 minutes
* `RENDERING_SCREEN_HEIGHT` et `RENDERING_SCREEN_WIDTH` doivent correspondre à la taille de l'écran de l'Inkplate
* `ROTATION` dépend du sens d'affichage voulu (horizontal ou vertical)
* `HA_ACCESS_TOKEN` est un jeton d'accès longue durée, à créer depuis votre profil Home Assistant

L'image à donner à HomePlate est ensuite disponible sur le port 5000 de cette machine.

Tout est configuré : vous pouvez profiter de votre tableau de bord physique.

![Le tableau de bord Home Assistant sur l'Inkplate, dans un cadre photo en bois](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710676/blog/blog/inkplate-10-home-assistant-board/07-vKgOU_458.jpeg.jpg)
