---
title: "VMC smart con Home Assistant"
url: https://blog.mornati.net/it/vmc-smart-con-home-assistant/
author: Marco Mornati
date: 2022-08-23
language: it
description: "Rendere smart una VMC a due velocità con un modulo Fibaro FGS-224 o Shelly: cablaggio, automazioni Home Assistant in base all'umidità delle stanze e sicurezza dei due relè."
tags: ["smart-home","vmc","fibaro","shelly"]
translations:
  en: https://blog.mornati.net/smart-vmc-mechanical-ventilation-system.md
  fr: https://blog.mornati.net/fr/vmc-connectee-avec-home-assistant.md
---

# VMC smart con Home Assistant

Una casa smart ha diversi vantaggi, ma il più importante è poter automatizzare tutto in base agli eventi: chiudere le tapparelle se il sole scalda la casa, spegnere tutte le luci quando uscite...
Se ben configurata, diventa anche molto più rispettosa dell'ambiente.

Oggi vorrei parlare della VMC, la ventilazione meccanica controllata: il sistema che ricambia l'aria interna riducendo odori e umidità.

![Sezione di una casa: l'aria fresca entra dalle stanze e la VMC la estrae dalla cucina e dal bagno](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860126/blog/blog/smart-vmc-mechanical-ventilation-system/00-LPqvFMQf8.webp.webp)

Di solito il modello più semplice ha 2 velocità (lenta e veloce), **funziona 24 ore su 24** e la velocità si cambia a mano con un interruttore.
È proprio qui che l'automazione diventa interessante. Per esempio: se l'umidità è troppo alta in una delle stanze da cui la VMC estrae l'aria, possiamo passare automaticamente alla velocità più alta.
Ma come fare?

## Schema elettrico della VMC

![Cablaggio di una VMC a due velocità: quadro elettrico, interruttore magnetotermico, interruttore a muro, due condensatori e il motore](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860127/blog/blog/smart-vmc-mechanical-ventilation-system/01-fuATrrfe9.png.png)

In una VMC a due velocità ci sono due condensatori che «aiutano il motore» a partire e a girare alla velocità giusta; la corrente arriva al motore passando da loro. La velocità si sceglie con il filo giusto, che passa da un solo condensatore oppure da tutti e due.

## Come collegare un modulo smart?

Bisogna scegliere un modulo a **doppio** interruttore, in grado di selezionare la velocità lenta o veloce e di alimentare il motore «all'infinito».
Lo dico perché in rete si trovano un sacco di tutorial sul «Fibaro Roller Shutter», il modulo usato per automatizzare le tapparelle. Con la vecchia versione ([FGR-222](https://manuals.fibaro.com/roller-shutter-2/)) le impostazioni permettono di togliere il timer di arresto (motore sempre alimentato). Con la nuova ([FGR-223](https://manuals.fibaro.com/content/manuals/en/FGR-223/FGR-223-EN-T-v1.2.pdf)) Fibaro ha eliminato questa impostazione e il motore si ferma dopo un po'. Ormai è un modulo dedicato alle tapparelle.

Per automatizzare la VMC (o qualsiasi cosa che richieda un'alimentazione permanente), in casa Fibaro guardate i moduli FGS-xxx. Il doppio interruttore è l'[FGS-224](https://manuals.fibaro.com/smart-module/).

Ma Fibaro significa protocollo Z-Wave, e quindi un hub domotico che lo capisca. Se siete all'inizio o non volete un hub, guardate i [moduli Shelly](https://www.shelly.com/), che funzionano in WiFi e semplificano l'installazione. Per la VMC serve un relè a due canali: era lo Shelly 2.5 quando ho scritto questo articolo, oggi è lo [Shelly 2PM](https://www.shelly.com/products/shelly-2pm-gen3).
Nel mio caso avevo già un hub domotico e, vista la posizione, non ero sicuro del segnale WiFi: ho quindi preferito Fibaro con l'FGS-224.

Il cablaggio è davvero semplice e potete seguire la documentazione del modulo.

![Schema di collegamento del doppio modulo FGS-224, dalla documentazione Fibaro](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860127/blog/blog/smart-vmc-mechanical-ventilation-system/02-3zRo5_czU.png.png)

Possiamo modificare leggermente il primo schema e inserire il nostro modulo:

![Lo stesso cablaggio della VMC, con l'FGS-224 tra l'interruttore a muro e i due fili delle velocità](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860129/blog/blog/smart-vmc-mechanical-ventilation-system/03-RUbSwuz3s.png.png)

NB: se scegliete un altro modulo, controllate nella sua documentazione come collegarlo.

Il modulo alimenta la VMC dalle uscite Q1 e Q2, da collegare alla velocità lenta e a quella veloce (non importa quale va dove, potrete dare loro un nome più tardi nel vostro hub domotico).

## Integrazione e configurazione in Home Assistant

Per prima cosa bisogna associare il dispositivo, in base alla scelta iniziale: WiFi, Z-Wave, con o senza hub...

Una volta associato il modulo Fibaro, avete un nuovo dispositivo con queste proprietà:

![L'FGS-224 in Home Assistant, con i due interruttori chiamati «VMC» e «(2)»](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860129/blog/blog/smart-vmc-mechanical-ventilation-system/04-ohNnA2ROY.png.png)

Non serve nessuna impostazione particolare sul modulo; la parte importante qui sono i 2 interruttori (nella mia schermata «VMC» e «(2)»... non ho idea del perché di default abbiano nomi così schifosi 😅).
Ognuno agisce su un'uscita *Qx* e, se il cablaggio è corretto, alimenta il filo della velocità corrispondente.

⚠️ **ATTENZIONE:** non accendete mai i due interruttori insieme. La vostra VMC potrebbe non gradire.

Per questo motivo, nella mia installazione, il cambio di velocità passa da un `input_select` con 3 stati: «Off», «Velocità 1» e «Velocità 2» (le mie schermate mostrano le etichette in francese, «Vitesse 1» e «Vitesse 2»).

```yaml
input_select:
  vmc:
    name: VMC State
    icon: mdi:fan
    options:
      - "Off"
      - "Velocità 1"
      - "Velocità 2"
```

Poi 3 automazioni **reagiscono** al cambio di stato dell'`input_select`.

```yaml
automation:
  - id: vmc_slow
    alias: VMC Velocità 1
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Velocità 1"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc_2
      - delay: 5
      - service: switch.turn_on
        entity_id: switch.vmc

  - id: vmc_fast
    alias: VMC Velocità 2
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Velocità 2"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc
      - delay: 5
      - service: switch.turn_on
        entity_id: switch.vmc_2

  - id: vmc_off
    alias: VMC Off
    trigger:
      - platform: state
        entity_id: input_select.vmc
        to: "Off"
    action:
      - service: switch.turn_off
        entity_id: switch.vmc_2
      - service: switch.turn_off
        entity_id: switch.vmc
```

Le azioni cambiano gli interruttori in un ordine che garantisce che i 2 non siano mai accesi insieme:

```yaml
- service: switch.turn_off
  entity_id: switch.vmc_2
- delay: 5
- service: switch.turn_on
  entity_id: switch.vmc
```

Prima si spegne quello che non serve più, si aspettano 5 secondi (o quello che volete... non penso sia strettamente necessario, ma per sicurezza ho preferito tenere un piccolo ritardo) e poi si accende l'altro.

Con un sensore `template` possiamo seguire lo stato e la velocità della VMC (la vecchia sintassi `platform: template` non funziona più da Home Assistant 2026.6):

```yaml
template:
  - sensor:
      - name: "VMC Status"
        unique_id: vmc_status
        icon: >
          {% if is_state('switch.vmc', 'on') and is_state('switch.vmc_2', 'off') %}
            mdi:fan-speed-1
          {% elif is_state('switch.vmc_2', 'on') and is_state('switch.vmc', 'off') %}
            mdi:fan-speed-2
          {% elif is_state('switch.vmc', 'off') and is_state('switch.vmc_2', 'off') %}
            mdi:fan-off
          {% else %}
            mdi:fan-alert
          {% endif %}
        state: >
          {% if is_state('switch.vmc', 'on') and is_state('switch.vmc_2', 'off') %}
            Velocità 1
          {% elif is_state('switch.vmc_2', 'on') and is_state('switch.vmc', 'off') %}
            Velocità 2
          {% elif is_state('switch.vmc', 'off') and is_state('switch.vmc_2', 'off') %}
            Off
          {% else %}
            failed
          {% endif %}
```

Per un'integrazione semplice, è tutto quello che serve. Potete mostrare tutto in una scheda della dashboard per controllare la VMC:

```yaml
type: entities
title: VMC
state_color: true
show_header_toggle: false
entities:
  - entity: sensor.vmc_status
    icon: ''
    secondary_info: last-changed
  - entity: input_select.vmc
```

e il risultato è più o meno questo:

![Scheda della dashboard con lo stato della VMC e la scelta della velocità, entrambi su «Vitesse 1»](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860130/blog/blog/smart-vmc-mechanical-ventilation-system/05-RLCrhcYXQ.png.png)

## Automazione completa

Niente male, vero? Ma rendere smart la VMC significa dare piena autonomia alla casa e mantenere sempre i parametri giusti. Se teniamo solo un pulsante manuale, non c'è molta differenza rispetto all'impianto originale.

Nel mio caso ho installato in ogni stanza [un sensore Zigbee](https://sonoff.tech/products/sonoff-zigbee-temperature-and-humidity-sensor-snzb-02p) che mi dà la temperatura e l'umidità (io ho l'SNZB-02, il link porta al suo successore). A seconda della marca e del modello, potete avere anche la pressione, la CO2 o altri parametri.

Possiamo quindi automatizzare facilmente in base all'umidità delle stanze!

```yaml
- id: shutdown_vmc_based_humidity
  alias: "VMC auto Off: umidità < 55"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: numeric_state
      entity_id: sensor.humidity_114
      below: 55
    - condition: numeric_state
      entity_id: sensor.humidity_112
      below: 55
    - condition: numeric_state
      entity_id: sensor.humidity_93
      below: 55
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Off') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Off"

- id: startup_vmc_based_humidity
  alias: "VMC auto Velocità 1: 55 < umidità < 70"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: numeric_state
      entity_id: sensor.humidity_114
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_114
      below: 70
    - condition: numeric_state
      entity_id: sensor.humidity_112
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_112
      below: 70
    - condition: numeric_state
      entity_id: sensor.humidity_93
      above: 55
    - condition: numeric_state
      entity_id: sensor.humidity_93
      below: 70
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Velocità 1') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Velocità 1"

- id: increase_vmc_speed_based_humidity
  alias: "VMC auto Velocità 2: umidità > 70"
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: or
      conditions:
        - condition: numeric_state
          entity_id: sensor.humidity_114
          above: 70
        - condition: numeric_state
          entity_id: sensor.humidity_112
          above: 70
        - condition: numeric_state
          entity_id: sensor.humidity_93
          above: 70
    - condition: template
      value_template: "{{ not is_state('input_select.vmc', 'Velocità 2') }}"
  action:
    - service: input_select.select_option
      target:
        entity_id: input_select.vmc
      data:
        option: "Velocità 2"
```

Nella mia configurazione controllo 3 stanze: la cucina, il bagno e il WC (ognuna ha una bocchetta della VMC). Bisogna fare attenzione alle condizioni OR e AND, per evitare che due azioni partano insieme.

* Se l'umidità è sotto il 55% **in tutte le stanze**: si spegne la VMC
* Se l'umidità è tra il 55% e il 70% **in tutte le stanze**: Velocità 1
* Se l'umidità supera il 70% in **almeno** una stanza: Velocità 2

Potete impostare i valori che volete... io sono partito dall'idea che l'umidità interna, per essere confortevole, debba stare tra il 40% e il 70%.

Uso un trigger a tempo invece di reagire direttamente all'umidità, per evitare cambi di velocità troppo frequenti intorno alla soglia. Così, una volta cambiata, la velocità resta la stessa per almeno 30 minuti.

Quando le condizioni sono soddisfatte, l'azione cambia l'`input_select`, non direttamente gli interruttori. La configurazione resta sicura, perché un solo componente controlla la VMC e i due interruttori. Anche se due automazioni partono insieme, cambiano lo stesso `input_select`, e la VMC finisce in uno stato unico e ben definito.

Quando tutto è a posto, la VMC reagisce all'umidità per mantenere la casa confortevole.

![Registro di Home Assistant: la VMC passa dalla velocità 1 alla velocità 2, attivata dalle automazioni](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860131/blog/blog/smart-vmc-mechanical-ventilation-system/06-wTKC5vwdA.png.png)
