---
title: "Home Assistant: pulsanti Zigbee per comandare altri dispositivi"
url: https://blog.mornati.net/it/pulsanti-zigbee-per-comandare-altri-dispositivi-con-home-assistant/
author: Marco Mornati
date: 2022-12-31
language: it
description: "Usare i pulsanti Zigbee per comandare dispositivi di un altro protocollo, con le automazioni di Home Assistant e i messaggi di Zigbee2MQTT."
tags: ["automation","home-assistant","zigbee","zigbee2mqtt","mosquitto"]
translations:
  en: https://blog.mornati.net/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices.md
  fr: https://blog.mornati.net/fr/boutons-zigbee-pour-piloter-dautres-appareils-avec-home-assistant.md
---

# Home Assistant: pulsanti Zigbee per comandare altri dispositivi

In questo articolo vi mostro come usare i pulsanti Zigbee in un modo completamente diverso e insolito.
Potete comandare dispositivi di un altro protocollo (per esempio tapparelle Z-Wave), ma soprattutto usare i diversi pulsanti dello stesso telecomando per dispositivi diversi, o eseguire azioni diverse in base al numero di clic in un breve intervallo.

Conoscete il [dimmer Philips Hue](https://www.philips-hue.com/fr-fr/p/hue-hue-dimmer-switch--modele-le-plus-recent-/8719514274617)? Quando lo associate alle luci, ogni pulsante riceve una funzione fissa: accendere o spegnere, aumentare o ridurre l'intensità, avviare una scena. Ma alcuni di quei pulsanti non li ho mai usati.

Descrivo tutto con la mia installazione **Zigbee2MQTT**. Cambiando la parte degli eventi, potete adattarlo a qualsiasi add-on Zigbee.

## L'associazione diretta

Il modo standard di configurare un interruttore è associarlo (*bind*) a una luce o a un gruppo nell'add-on.

![La scheda Bind di un pulsante in Zigbee2MQTT, con il coordinatore e una luce come destinazioni](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860015/blog/blog/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices/00-61568862-81bb-4e3c-bd18-e22efc2bee69.png.png)

Il grande vantaggio: il pulsante e la luce sono collegati direttamente, quindi funzionano anche senza Home Assistant o Zigbee2MQTT. Qualunque cosa riavviate o aggiorniate, le luci si possono sempre comandare fisicamente.

Lo svantaggio è che in Zigbee2MQTT si può fare solo un'associazione semplice: l'interruttore fa quello per cui è stato pensato.

## Gli eventi dei pulsanti

L'alternativa è rilevare gli eventi generati dal pulsante e creare automazioni a partire da quelli.
Ma ci sono effetti collaterali: gli eventi arrivano a Home Assistant solo se Zigbee2MQTT è in funzione, e le automazioni vengono eseguite solo se Home Assistant è avviato. Durante una manutenzione i pulsanti possono quindi non rispondere. È importante: può diventare una seccatura per la famiglia, se state sempre a smanettare con Home Assistant 😅😱

### Quali eventi produce il mio interruttore?

Ogni pressione di un pulsante produce sempre un evento inviato a Home Assistant. Non dovete quindi cambiare niente nella configurazione per passare dall'associazione agli eventi.
Ma quali eventi produce il vostro pulsante? Dipende dal pulsante: anche la marca può cambiare il modo in cui vengono generati.

Per scoprirli potete avviare un ascolto negli strumenti per sviluppatori di Home Assistant. Come dicevo all'inizio, l'evento dipende dal vostro add-on: per deCONZ è `deconz_event`, per ZHA è `zha_event`, ecc. E per Zigbee2MQTT? Gli eventi vengono inviati come messaggi sul broker. Quindi, invece di ascoltare un evento, si ascolta un topic. 😎

Io lo faccio direttamente nel terminale. Non so se ci sia un modo migliore, ma questo è abbastanza semplice.

```bash
mosquitto_sub -h 127.0.0.1 -v -t "zigbee2mqtt/switch_entree"
```

La parte importante è il parametro `-t` (topic): mettete il nome del vostro dispositivo dopo `zigbee2mqtt/`.

> **Attenzione:** le versioni recenti di Mosquitto richiedono l'autenticazione. Aggiungete i parametri `-u` e `-P` per fornire utente e password.

Finché il comando è in esecuzione, ogni messaggio del dispositivo da controllare appare sullo schermo.

![Messaggi ricevuti premendo i pulsanti dell'interruttore: on_press, up_press, down_press, off_press e i loro rilasci](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860017/blog/blog/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices/01-48f5d445-53f5-49f6-982c-4f259b7d13b8.png.png)

Nella schermata si vedono tutti i valori di `action` del dimmer Philips Hue (prima generazione): `on_press`, `up_press`, `up_press_release`...
Potete poi usare quelli che volete nella vostra automazione, e anche gli altri valori di ogni messaggio per attivare l'azione in modo diverso.

Se non vedete messaggi, potete cambiare il topic o ascoltare tutto quello che arriva da Zigbee2MQTT. Basta usare il carattere jolly come topic: `-t "zigbee2mqtt/#"`.
In questo modo vedrete **molti** messaggi, se avete una rete grande!

![Messaggi di tutta la rete Zigbee2MQTT, con la disponibilità di ogni dispositivo](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860017/blog/blog/home-assistant-use-zigbee-buttons-to-control-other-protocol-devices/02-300995b0-291e-451d-a152-3328c4ffc097.png.png)

## L'automazione

Ora abbiamo tutto quello che serve per creare l'automazione.
Ecco un esempio:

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

Il pulsante in alto («on») cambia lo stato di una luce, e il pulsante «off» quello di un'altra. Il servizio `toggle` cambia semplicemente lo stato in base a quello attuale: se la luce è accesa si spegne, e viceversa.

Ma con le automazioni si apre un mondo di possibilità 😎 Possiamo cambiare l'intensità della luce in base all'ora: 30% tra mezzanotte e le 7, 100% per il resto del tempo.

È qui che dovete mettere sulla bilancia gli effetti collaterali e quello che guadagnate con l'automazione.
