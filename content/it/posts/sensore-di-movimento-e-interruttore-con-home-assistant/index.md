---
title: 'Home Assistant: un sensore di movimento insieme a un interruttore'
categories:
- smart-home
tags:
- automation
- home-assistant
- motion-sensor
date: '2023-01-02T07:00:42.411000+00:00'
slug: sensore-di-movimento-e-interruttore-con-home-assistant
translationKey: home-assistant-motion-sensor-coupled-with-a-switch
description: Un sensore di movimento e un input boolean per evitare che le luci esterne si spengano quando le avete accese a mano.
---

Vi è mai capitato di agitare le braccia davanti a un sensore di movimento per riaccendere la luce esterna mentre cenavate in terrazza? A me succedeva sempre ed era davvero frustrante... così ho creato un'automazione per risolvere il problema! 😎

**Cosa vi serve?**

* Una lampadina smart (o un equivalente per comandare una lampadina)
* Un sensore di movimento smart
* Un `input_boolean` per ricordare come è stata accesa la luce

## Input Boolean

Niente di speciale: basta metterlo nel file `input_boolean.yaml` o direttamente in `configuration.yaml`, a seconda di come gestite la configurazione di Home Assistant.
Per semplificare, ho messo questo nel mio file di configurazione globale:

```yaml
input_boolean: !include components/input_boolean.yaml
```

Così tutte le configurazioni dei booleani stanno in un solo file.

Un altro modo, che uso per le automazioni, è usare una cartella e lasciare che Home Assistant unisca tutto:

```yaml
automation: !include_dir_merge_list automations/
```

In questo modo potete avere un file YAML per ogni automazione, e tutto resta in ordine.

Torniamo al nostro booleano. Cosa mettere nel file:

```yaml
terrasse_salon_auto_on:
  name: Terrasse Salon Motion ON
  icon: mdi:lightbulb
```

Questo crea un `input_boolean` chiamato `terrasse_salon_auto_on`, che useremo più avanti nell'automazione.

## L'automazione

Abbiamo due automazioni: una per accendere, una per spegnere.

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

Vediamo ogni parte per capire come funziona.

### Il trigger

Vogliamo comandare la luce in base al movimento, quindi usiamo un trigger di stato sul sensore di movimento.

```yaml
trigger:
  - platform: state
    entity_id: binary_sensor.motion_salon_occupancy
    to: "on"
```

Quando il sensore di presenza passa a `on`, l'automazione parte.

Per lo spegnimento lo miglioriamo un po', per evitare che la luce lampeggi quando il movimento non è costante.

```yaml
trigger:
  - platform: state
    entity_id: binary_sensor.motion_salon_occupancy
    to: "off"
    for:
      minutes: 2
```

Se ne occupa `for: minutes`: se il sensore resta spento per 2 minuti, l'azione parte.

### Le condizioni

Quando c'è movimento, quando deve accendersi la luce? Quando è buio e la luce è spenta, ovviamente.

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

* La parte `state` controlla che la luce sia spenta
* `numeric_state` controlla la luminosità misurata dal sensore di movimento. Che valore usare? Ho fatto qualche prova. 0 funzionerebbe (nessuna luce), ma l'ho alzato un po' per far partire l'automazione anche con poca luce
* L'ultimo `state` è un altro `input_boolean`, che può disattivare completamente la luce. Lo uso di notte: se l'allarme è inserito, nessuno sarà fuori, quindi il movimento non deve accendere la luce

L'automazione di spegnimento è simile, ma è qui che avviene la magia con il nostro `input_boolean`.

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

* La luce deve essere accesa
* L'`input_boolean` che abbiamo configurato. La luce si spegne solo se l'ha accesa l'automazione. Se l'abbiamo accesa a mano, l'indicatore resta falso e la luce non si spegne da sola
* C'è anche una condizione `or` con un secondo booleano, che scavalca questa regola: forza lo spegnimento, in qualunque modo sia stata accesa la luce

### L'azione

Se le condizioni sono soddisfatte, la luce si accende o si spegne, e cambiamo anche l'`input_boolean`.

```yaml
action:
  - service: light.turn_on
    target:
      entity_id: light.terrasse_salon
  - service: input_boolean.turn_on
    target:
      entity_id: input_boolean.terrasse_salon_auto_on
```

L'accensione chiama due servizi: uno per la luce, uno per mettere il booleano a `true`. Così segniamo che la luce è stata accesa dall'automazione.
È il modo più semplice che ho trovato, ma ce ne sono altri.

Lo spegnimento fa il contrario: riporta l'indicatore a falso.

```yaml
action:
  - service: light.turn_off
    target:
      entity_id: light.terrasse_salon
  - service: input_boolean.turn_off
    target:
      entity_id: input_boolean.terrasse_salon_auto_on
```

## Fate lo stesso a casa vostra, con il vostro assistente IA

Lo YAML qui sopra è specifico di casa mia: la mia terrazza, i nomi delle mie entità, una soglia di luminosità regolata per il mio sensore. Copiarlo non vi porterebbe lontano. Quello che passa da una casa all'altra sono l'intenzione, le regole e i casi da provare. Ecco quindi la ricetta da dare al vostro assistente (Claude, ChatGPT, quello che usate), meglio se collegato al vostro Home Assistant.

{{< ai-prompt >}}
