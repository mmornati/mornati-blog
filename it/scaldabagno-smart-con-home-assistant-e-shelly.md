---
title: "Uno scaldabagno smart con Home Assistant e Shelly"
url: https://blog.mornati.net/it/scaldabagno-smart-con-home-assistant-e-shelly/
author: Marco Mornati
date: 2022-08-24
language: it
description: "Sostituire un timer con uno Shelly Plus 1 per comandare uno scaldabagno con Home Assistant, senza scaldare l'acqua quando in vacanza non c'è nessuno in casa."
tags: ["automation","smart-home","home-assistant","shelly"]
translations:
  en: https://blog.mornati.net/smart-water-heater-with-home-assistant-and-shelly-device.md
  fr: https://blog.mornati.net/fr/chauffe-eau-connecte-avec-home-assistant-et-shelly.md
---

# Uno scaldabagno smart con Home Assistant e Shelly

Continuo a rendere la mia casa più smart e, spero, a ridurre la bolletta della luce rispettando di più l'ambiente... se si può dire così quando si aggiungono dispositivi elettrici 😩

Questa volta voglio condividere come ho reso più intelligente il mio scaldabagno. L'idea è nata guardando il grafico dei consumi elettrici durante 2 settimane di vacanza.

![Consumo orario della casa il 13 agosto: un picco di più di 5 kWh nella notte, poi un consumo basso e piatto per tutto il giorno](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860132/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/00-Qpqvjva8r.png.png)

Di notte il consumo era più alto che di giorno; per il resto del tempo c'erano solo i dispositivi smart, il router, le telecamere... Perché? Perché i nostri scaldabagni (ne abbiamo 2) erano impostati per partire ogni notte verso le 2. Nessuno avrebbe usato quell'acqua... e veniva scaldata tutti i giorni. 😱😱 Questa cosa mi ha fatto impazzire... Avrei potuto spegnerli prima di partire (ma me ne sono dimenticato)... e poi, il giorno del ritorno, non avremmo avuto acqua calda (servono ore per scaldarla).

## Il circuito elettrico dello scaldabagno

Nel mio caso avevo un contattore giorno/notte comandato da un timer elettronico.

![Cablaggio prima: contatore elettrico, interruttori da 2 A e 25 A, timer, contattore giorno/notte e scaldabagno](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860133/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/01-m3eZEmNor.png.png)

C'è un circuito da 25 A che alimenta lo scaldabagno e un secondo, da 2 A, che alimenta il timer e dà il segnale al contattore giorno/notte.
Quando il timer manda il segnale, il contattore lascia passare la corrente del circuito da 25 A verso lo scaldabagno.
In alcuni casi il segnale arriva dal contatore del fornitore di elettricità e non da un timer, ma il principio è lo stesso.

## Quale modulo?

Dipende dal vostro impianto, ma tenete presente che uno scaldabagno è un apparecchio potente: probabilmente non è una buona idea alimentarlo direttamente attraverso un interruttore smart.
Seguendo lo schema precedente, il modo più facile per renderlo smart è sostituire il timer con un interruttore smart.

Dopo qualche ricerca ho deciso di provare un dispositivo Shelly: lo Shelly Plus 1 (la versione attuale è lo [Shelly 1 Gen3](https://www.shelly.com/products/shelly-1-gen3)).
È bastata una piccola modifica al mio impianto elettrico:

![Cablaggio dopo: il modulo Shelly prende il posto del timer e comanda il contattore](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860134/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/02-4lwzcBNDW.png.png)

Ora il segnale che attiva il contattore giorno/notte arriva dallo Shelly.
Abbastanza facile, no? 😎

## Configurazione

Per prima cosa bisogna configurare il dispositivo nell'applicazione Shelly. Seguite le istruzioni fornite e in un paio di minuti siete pronti.

![L'applicazione Shelly con i miei due scaldabagni, «Cumulus 1» e «Cumulus 2»](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860135/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/03-kOUyeW_Mm.png.png)

Se non avete un hub domotico, potete configurare tutto nell'applicazione Shelly:

![Programmazione settimanale nell'applicazione Shelly: giorni, ora e azione](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860136/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/04--cvUhUQmR.png.png)

Per usarlo con Home Assistant può essere necessario aggiornare prima il firmware dello Shelly (dall'applicazione).

## Home Assistant

Per aggiungere il vostro Shelly a Home Assistant, installate l'[integrazione Shelly](https://www.home-assistant.io/integrations/shelly/) e indicate l'IP del dispositivo.

![Lo Shelly Plus 1 in Home Assistant, con il suo interruttore e le due automazioni che lo accendono e lo spengono](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860137/blog/blog/smart-water-heater-with-home-assistant-and-shelly-device/05-m3Mhe202a.png.png)

Home Assistant dà accesso a tutte le impostazioni (aggiornamento, riavvio), ma per lo scaldabagno basta l'interruttore.

Da qui in poi è un'automazione come le altre. Come volete comandarlo? Quando? In base a un sensore? Configurate di conseguenza.

Nel mio caso, il contratto elettrico francese mi dà ogni giorno 2 fasce orarie a tariffa ridotta: una di notte e una di giorno. Ho deciso di farlo funzionare nella fascia notturna.

```yaml
- id: water_heater_on
  alias: "Scaldabagno ON"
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
  alias: "Scaldabagno OFF"
  trigger:
    - platform: time
      at: "07:24:00"
  action:
    - service: switch.turn_off
      entity_id: switch.shellyplus1_XXXXXXXX_switch_0
```

Per tornare alla mia frustrazione iniziale, c'è una condizione in più rispetto alla vecchia configurazione fissa:

```yaml
condition:
  - condition: state
    entity_id: input_boolean.vacation
    state: "off"
```

Lo scaldabagno si accende all'ora prevista, ma solo se non sono in vacanza. Con un po' di fortuna riuscirò a essere più ecologico 😎
