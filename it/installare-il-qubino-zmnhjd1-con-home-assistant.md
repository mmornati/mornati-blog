---
title: "Installare il Qubino ZMNHJD1 con Home Assistant"
url: https://blog.mornati.net/it/installare-il-qubino-zmnhjd1-con-home-assistant/
author: Marco Mornati
date: 2018-11-03
language: it
description: "Installare il modulo filo pilota Qubino ZMNHJD1 per comandare un radiatore elettrico in Z-Wave Plus con Home Assistant: sonda di temperatura, valori e automazioni."
tags: ["qubino","home-assistant","zwave","radiator","smart-home"]
translations:
  en: https://blog.mornati.net/qubino-zmnhjd1-and-home-assistant-installation.md
  fr: https://blog.mornati.net/fr/installer-le-qubino-zmnhjd1-avec-home-assistant.md
---

# Installare il Qubino ZMNHJD1 con Home Assistant

## Panoramica

Il primo dispositivo che ho aggiunto alla mia casa smart dopo l'arrivo del protocollo Z-Wave è il modulo [**Qubino ZMNHJD1**](https://www.amazon.co.uk/dp/B01HHCCVGY).

![Il modulo Qubino ZMNHJD1, con i loghi filo pilota e Z-Wave Plus](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860108/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/01-0_YtmUpzsaHP6Kl9mP.jpg.jpg)

È un modulo filo pilota per radiatori elettrici che funziona sulla rete Z-Wave Plus. Il filo pilota è un sistema molto comune in Francia: un filo in più che dice al radiatore quale modalità usare. Al modulo potete anche aggiungere una sonda di temperatura e usarla per automatizzare il radiatore.
Si collega a un radiatore elettrico a 4 o 6 ordini.

![Il pannello di comando di un radiatore elettrico, con il selettore di modalità e la rotella della temperatura](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860109/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/03-0_2JdxUAumH385qHvX.jpg.jpg)

![Gli stessi comandi sulla parte superiore del mio radiatore](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860110/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/05-0_LcA18KHK1bfeBwOc.jpg.jpg)

Il Qubino comanda a distanza (via Z-Wave) il selettore di modalità del radiatore, non direttamente la temperatura. Ma, a seconda dell'ordine, la temperatura cambia.

## Installazione

L'installazione è davvero semplice, e le istruzioni fornite con il modulo (o online) vi aiutano ad arrivare in fondo.

Basta collegare l'alimentazione ai morsetti "L" e "N" del modulo Qubino, e poi il filo pilota al morsetto "Q".

> **Attenzione:** state lavorando sulla 230 V. Togliete prima la corrente dal quadro elettrico.

Sì, lo so, non ho usato i cavi giusti… ma non avevo altro in casa e volevo provarlo il prima possibile.
Nel mio caso ho aggiunto al modulo anche la sonda di temperatura [ZMNHEA1](https://www.amazon.co.uk/dp/B00R6FH410).

## Configurazione di Home Assistant

> **Nota:** gli screenshot sono del 2018, con la vecchia integrazione Z-Wave. Oggi si usa [Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/), e le schermate e i nomi delle entità sono diversi. Il principio e i valori sono gli stessi.

Finito il montaggio, potete aggiungere il modulo alla vostra rete Z-Wave: premete per 5 secondi il pulsante del modulo (è tutto nelle istruzioni), poi fate un'operazione simile sul vostro "server" Z-Wave (Home Assistant nel mio caso).

![I comandi Z-Wave in Home Assistant, con il pulsante Add Node Secure in evidenza](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860111/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/07-0_WZlVVwLsW0inKbXn.png.png)

Cliccate sul pulsante **Add Node Secure** nella configurazione Z-Wave per avviare la ricerca.
Se tutto è andato bene, troverete il nuovo Qubino nell'elenco dei nodi.

![L'elenco dei nodi: la chiavetta Z-Stick e il Qubino ZMNHJD1](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860112/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/09-0_5gxg2zW_ltxiOD97.png.png)

## Configurazione del Qubino

L'ultimo passo è configurare il radiatore elettrico in Home Assistant.
L'elenco dei sensori e dei comandi, visibile nel pannello del nodo Qubino, dovrebbe essere simile a questo:

![Le entità del nodo Qubino: livello, tre sensori binari, interruttore e temperatura](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860114/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/11-0_ygKR_s_ZzAyi8W3D.png.png)

- **pilot_wire_level**: il valore inviato sul filo pilota. È quello che definisce l'ordine
- **pilot_wire_switch**: attiva o spegne l'uscita del filo pilota
- **pilot_wire_temperature**: la temperatura, se avete collegato la sonda

Le altre entità servono solo se avete collegato i pulsanti opzionali al vostro Qubino.

**Sì, ma quali sono i valori giusti per ogni ordine?**
La tabella seguente (in francese), trovata in rete, permette di capire cosa fare…

![I sei ordini del filo pilota e i loro segnali elettrici: comfort, comfort -1, comfort -2, eco, antigelo, arresto](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860115/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/13-0_yCme20J1CVvAQ1vv.jpg.jpg)

Forse… Ok, non è per niente facile trovare i valori giusti. Ho passato diverse ore prima di capire cosa mettere nella configurazione (e ancora una volta, internet mi ha aiutato) e un paio di mesi per esserne sicuro, perché l'ho installato a fine estate e il radiatore non era ancora in funzione.

Il manuale del modulo dà questi intervalli, in percentuale:

| Ordine | Livello (%) |
|---|---|
| Comfort | 51–99 |
| Comfort -1 | 41–50 |
| Comfort -2 | 31–40 |
| Eco | 21–30 |
| Antigelo (Anti Freeze) | 11–20 |
| Arresto (Stop) | 0–10 |

## Automazioni

Ecco quello che ho configurato per il mio radiatore a 6 ordini, nel file **automations.yaml**. I valori sono presi all'interno di ogni intervallo, e in percentuale (`brightness_pct`): con `brightness`, Home Assistant si aspetta un valore tra 0 e 255.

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

Ho poi aggiunto una semplice lista per scegliere velocemente lo stato del radiatore. I nomi devono essere esattamente gli stessi delle automazioni:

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

Il risultato è un menu a tendina con i valori accettati dal vostro Qubino.

![La lista Qubino Modes in Home Assistant, su Eco](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860116/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/15-0_LkwbPe4ik82Hluku.png.png)

E naturalmente potete aggiungere la sonda di temperatura nella vostra interfaccia. Una scheda completa, con tutti i comandi, può essere come questa:

![Una scheda con la temperatura, l'interruttore, il livello, le sei automazioni e la lista delle modalità](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798710925/blog/blog/qubino-zmnhjd1-and-home-assistant-installation/17-0_yFRDa8ppqqo0MbDM.png.png)

## Più semplice

Da allora esiste un'integrazione per Home Assistant che fa tutto questo per voi: [Pilot Wire](https://github.com/piitaya/ha-pilot-wire), di piitaya. Trasforma la luce del Qubino in una vera entità `climate`, con un preset per ogni ordine. Niente automazioni né liste da scrivere. Sostituisce la mia versione, `home-assistant-qubino-wire-pilot`, che non mantengo più.

Siete pronti per l'inverno? :)
