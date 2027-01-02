---
title: "Home Assistant: rilevare la fine del ciclo della lavatrice"
url: https://blog.mornati.net/it/rilevare-la-fine-del-ciclo-della-lavatrice-con-home-assistant/
author: Marco Mornati
date: 2022-10-11
language: it
description: "Sapere quando la lavatrice ha finito il ciclo con Home Assistant e una presa che misura i consumi: WiFi, Zigbee o Z-Wave, e la configurazione da copiare."
tags: ["automation","home-assistant","power"]
translations:
  en: https://blog.mornati.net/homeassistant-detect-washing-machine-cycle-completion.md
  fr: https://blog.mornati.net/fr/detecter-la-fin-de-cycle-dune-machine-a-laver-avec-home-assistant.md
---

# Home Assistant: rilevare la fine del ciclo della lavatrice

Lavatrice o altro, in casa ci sono apparecchi installati lontano dalle stanze in cui viviamo. Come sapere allora quando è ora di tirare fuori il bucato, senza andare a controllare ogni 5 minuti? Lo so, abbiamo gli orologi e dovrebbero bastare, ma se avete Home Assistant potete facilmente ricevere una notifica alla fine del ciclo.

## Misurare i consumi

Se la vostra lavatrice non è connessa, potete seguirla con una presa che misura i consumi. Oggi sul mercato ci sono molti modelli con questa funzione.

### WiFi

Senza altri protocolli in casa, potete comprare una presa WiFi con misuratore di consumo. Io ho un paio di prese [Konyks](https://konyks.com/produit/priska-mini-3-fr/).

![La presa smart Konyks Priska Mini 3 FR sulla pagina del negozio](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860029/blog/blog/homeassistant-detect-washing-machine-cycle-completion/00-QTMqoASet.png.png)

Il vantaggio, più che il protocollo, è che questo tipo di dispositivo di solito costa poco. Lo svantaggio è che serve il segnale WiFi nel punto in cui si trova la lavatrice.

Potete controllarle dall'applicazione Tuya/Konyks oppure aggiungerle a Home Assistant, che vi dà il comando di accensione e spegnimento e le misure.

![Storico della potenza della lavatrice in Home Assistant: un picco sopra i 2.000 W, poi altri più piccoli fino alla fine del ciclo](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860030/blog/blog/homeassistant-detect-washing-machine-cycle-completion/01-JoFOSUy18.png.png)

![La presa in Home Assistant: interruttore, potenza, corrente e tensione](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860031/blog/blog/homeassistant-detect-washing-machine-cycle-completion/02-dpBZg-7k_.png.png)

### Zigbee

Se usate già questo protocollo (quello di Philips Hue) e volete sfruttare la sua potente rete mesh, ci sono molte alternative a un prezzo ragionevole.
Per esempio, uso anche la Smart Plug di [Innr](https://innr.com/), che funziona molto bene.

![La presa smart Innr Zigbee 3.0 sulla pagina del negozio](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860032/blog/blog/homeassistant-detect-washing-machine-cycle-completion/03-Ub3kYaHvB.png.png)

Espone le stesse informazioni della presa WiFi (Tuya).

![Valori esposti dalla presa Innr: potenza, corrente, tensione, stato, energia e qualità del collegamento](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860032/blog/blog/homeassistant-detect-washing-machine-cycle-completion/04-uEOdJ_LBP.png.png)

Consiglio questo tipo di presa se avete già altri dispositivi Zigbee che estendono il segnale: così raggiunge facilmente anche gli angoli più lontani della casa.

### Z-Wave

Offre gli stessi vantaggi di Zigbee, ma siccome i produttori hanno bisogno di una licenza per realizzare dispositivi con questo protocollo, il prezzo è molto più alto.
Fibaro produce ottimi dispositivi Z-Wave. Ne uso uno da 4 anni ed è eccellente in tutto. Ha molte più funzioni e impostazioni degli altri due.

![La presa Fibaro Wall Plug e la sua scatola](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860033/blog/blog/homeassistant-detect-washing-machine-cycle-completion/05-IXinP8KbX.png.png)

![Valori di consumo esposti dalla presa Fibaro in Home Assistant](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860035/blog/blog/homeassistant-detect-washing-machine-cycle-completion/06-axfvGjJsf.png.png)

> **Attenzione:** qualunque sia il protocollo, guardate la potenza massima che la presa può fornire (in watt). Se collegate un apparecchio che ne richiede di più, la presa toglie la corrente perché pensa che ci sia un problema. Ho avuto questo inconveniente per diverse settimane con la presa Z-Wave di Fibaro, prima di capire che non era quella giusta per questo lavoro 😅

## Configurare la notifica

Una volta che la presa misura i consumi della lavatrice, avete tutto quello che serve per configurare Home Assistant.

Per prima cosa bisogna creare un `binary_sensor` che rilevi se la macchina sta lavorando oppure no. Tutte le prese che abbiamo visto danno un'informazione ON/OFF, ma questa dice solo se la presa fornisce corrente, non se la macchina è davvero in funzione.

Nel vostro `configuration.yaml` potete creare il sensore binario in questo modo (la vecchia sintassi `platform: template` non funziona più da Home Assistant 2026.6):

```yaml
template:
  - binary_sensor:
      - name: "Washing machine"
        unique_id: washing_machine
        state: "{{ states('sensor.machine_a_laver_power_consumption') | float(0) > 10 }}"
        delay_on: "00:00:30"
        delay_off: "00:00:30"
```

Controlla `sensor.machine_a_laver_power_consumption`. Quando il valore resta sopra i 10 W per 30 secondi, il sensore passa a `on`. Quando resta a 10 W o meno per 30 secondi, torna a `off`.

Poi, con questo sensore, potete creare un'automazione che reagisce all'avvio e all'arresto. Per esempio, per essere avvisati:

```yaml
- id: washing_machine_working
  alias: Lavatrice in funzione
  trigger:
    - platform: state
      entity_id: binary_sensor.washing_machine
      from: "off"
      to: "on"
  action:
    - service: notify.notify
      data:
        message: "Lavatrice in funzione: {{ states('sensor.machine_a_laver_power_consumption') }} W."

- id: washing_machine_finished
  alias: Lavatrice ciclo terminato
  trigger:
    - platform: state
      entity_id: binary_sensor.washing_machine
      from: "on"
      to: "off"
  action:
    - service: notify.notify
      data:
        message: "Ciclo della lavatrice terminato."
```

Riceverete così una notifica sul telefono quando la lavatrice parte e un'altra quando il ciclo è finito. Ecco quella della mia asciugatrice («ciclo asciugatrice terminato», in francese), che funziona allo stesso modo:

![Notifica di Home Assistant sul telefono: «Cycle seche linge terminé.»](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860035/blog/blog/homeassistant-detect-washing-machine-cycle-completion/07-r1cblc8MM.png.png)

È tutto. Ora potete immaginare belle automazioni con i vostri apparecchi... la casa smart è fantastica e può aiutare a ottimizzare i consumi di energia!
