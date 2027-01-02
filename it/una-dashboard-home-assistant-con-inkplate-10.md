---
title: "Una dashboard Home Assistant con Inkplate 10"
url: https://blog.mornati.net/it/una-dashboard-home-assistant-con-inkplate-10/
author: Marco Mornati
date: 2022-10-30
language: it
description: "Costruire una dashboard fisica di Home Assistant con lo schermo e-ink Inkplate 10 e il suo ESP32: un display discreto, a batteria, per la casa."
tags: ["dashboard","smart-home","home-assistant"]
translations:
  en: https://blog.mornati.net/inkplate-10-home-assistant-board.md
  fr: https://blog.mornati.net/fr/un-tableau-de-bord-home-assistant-avec-inkplate-10.md
---

# Una dashboard Home Assistant con Inkplate 10

Quando tutto diventa "smart", si può perdere qualche informazione. Se la temperatura di una stanza viene misurata e inviata a un "computer" per mostrarla su una dashboard, come la vedete senza telefono o PC?
Avere uno schermo fisico da qualche parte diventa interessante, anzi necessario.

Ho passato del tempo a valutare un tablet, ma l'autonomia e l'aspetto high-tech non piacciono a tutti.
Dopo un lungo periodo ho trovato una buona alternativa: uno schermo e-ink con un microcontrollore ESP32.

![L'Inkplate 10 nella sua scatola, con l'immagine di benvenuto sullo schermo e-ink](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710669/blog/blog/inkplate-10-home-assistant-board/00-0tdqckze3.jpeg.jpg)

## Il dispositivo

Ho comprato un [Inkplate 10](https://www.crowdsupply.com/soldered/inkplate-10), che offre uno schermo di buone dimensioni in un pacchetto completo. Il microcontrollore ESP32 ha il WiFi integrato ed è molto usato oggi nella domotica. Trovate quindi molte risorse già pronte, per ogni tipo di uso.

Sulla scheda che ho ricevuto manca un controller GPIO, come indicato sull'adesivo, a causa della carenza di chip. 😱 Niente di grave per me, non avevo intenzione di usarlo.

![L'adesivo sulla scheda: il chip MCP23017 è stato tolto a causa della carenza](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860051/blog/blog/inkplate-10-home-assistant-board/01-GjBTMnTIT.png.png)

Per completare l'installazione vi serve una batteria da 3,7 V. Così l'Inkplate funziona senza alimentazione permanente e potete metterlo quasi ovunque in casa.

![La batteria da 3,7 V e 1800 mAh con il suo connettore](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710671/blog/blog/inkplate-10-home-assistant-board/02-Jue_tpJi7.jpeg.jpg)

![La batteria collegata alla scheda dell'Inkplate](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710672/blog/blog/inkplate-10-home-assistant-board/03-rpm2PbHaq.jpeg.jpg)

> **Attenzione:** controllate bene la polarità della batteria, molti modelli venduti online hanno la polarità invertita.

## Configurare il dispositivo

Per usare l'Inkplate basta caricare un firmware sull'ESP32 e fare quello che volete: avete uno schermo, avete un microcontrollore... poche righe di codice ed è fatta.
Nel mio caso volevo solo mostrare una dashboard di Home Assistant, aggiornata regolarmente durante la giornata.
Cercando online troverete sicuramente quello che vi serve senza perderci troppo tempo. Per me, il repository [HomePlate](https://github.com/lanrat/homeplate) aveva tutto per cominciare, con un firmware pronto all'uso.

I passaggi sono pochissimi:

* collegare il dispositivo al computer via USB-C
* caricare il firmware dall'[installer web di HomePlate](https://lanrat.github.io/homeplate/), con Chrome o Edge
* collegarsi alla rete WiFi `HomePlate-Setup` creata dal dispositivo e inserire il vostro WiFi, MQTT e l'URL dell'immagine. Lo schermo ha bisogno di un'immagine già convertita: è il capitolo successivo

Quando ho installato il mio, queste impostazioni erano in un file `config.h` e bisognava compilare il firmware da soli. Si può ancora fare con la CLI di PlatformIO (su Mac, `brew install platformio`):

```bash
pio run -e inkplate10 -t upload
```

![La compilazione con PlatformIO, terminata con successo](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860054/blog/blog/inkplate-10-home-assistant-board/04-Lq5BQiWrB.png.png)

![L'Inkplate collegato via USB-C, ancora con l'immagine di benvenuto](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710673/blog/blog/inkplate-10-home-assistant-board/05-G4Z2E52BN.jpeg.jpg)

![L'Inkplate e la sua prima dashboard](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710675/blog/blog/inkplate-10-home-assistant-board/06-kxMo2N4f3.jpeg.jpg)

## Creare l'immagine della dashboard

Come spiega il repository, c'è un modo semplice per creare l'immagine. Ancora una volta, è qualcosa che si trova online: [hass-lovelace-kindle-screensaver](https://github.com/sibbl/hass-lovelace-kindle-screensaver).

C'è un semplice file `docker-compose.yaml` da configurare con i dati del vostro Home Assistant e poi da avviare. Ho preferito farlo girare su un Raspberry Pi separato, che usavo già per altri strumenti.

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

Alcune cose importanti:

* `CRON_JOB` definisce la frequenza degli screenshot: qui, ogni 5 minuti
* `RENDERING_SCREEN_HEIGHT` e `RENDERING_SCREEN_WIDTH` devono corrispondere alle dimensioni dello schermo dell'Inkplate
* `ROTATION` dipende da come volete mostrare la dashboard (orizzontale o verticale)
* `HA_ACCESS_TOKEN` è un token di accesso a lunga durata, da creare dal vostro profilo Home Assistant

L'immagine da dare a HomePlate è poi disponibile sulla porta 5000 di questa macchina.

Ora che tutto è configurato, potete godervi la vostra dashboard fisica.

![La dashboard di Home Assistant sull'Inkplate, in una cornice di legno](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710676/blog/blog/inkplate-10-home-assistant-board/07-vKgOU_458.jpeg.jpg)
