---
title: "Home Assistant: tapparelle comandate dalla temperatura, 3 anni dopo"
url: https://blog.mornati.net/it/tapparelle-e-temperatura-con-home-assistant-3-anni-dopo/
author: Marco Mornati
date: 2026-08-16
language: it
description: "Come ho trasformato la mia vecchia automazione delle tapparelle in un sistema a più zone, con temperature medie e riapertura automatica."
tags: ["automation","weather","home-assistant","cover","smart-home"]
translations:
  en: https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature-v2.md
  fr: https://blog.mornati.net/fr/homeassistant-close-cover-to-control-the-home-temperature-v2.md
---

# Home Assistant: tapparelle comandate dalla temperatura, 3 anni dopo

Tre anni fa ho pubblicato una [semplice automazione](https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature/) (in inglese) per chiudere le tapparelle in base alla temperatura. Funzionava bene, ma dopo più di 3 anni di uso ho migliorato molto il sistema. Vi mostro cosa è cambiato e perché.

## Cosa c'è di nuovo?

La versione originale aveva una sola automazione che comandava 5 tapparelle nel pomeriggio. Il nuovo sistema ha:

- **3 zone** invece di 1 (piano terra, ufficio, primo piano)
- **Temperature medie** invece della lettura di un solo sensore
- **Riapertura automatica** la sera
- **Meno esecuzioni** (ogni 10 minuti invece di 5)
- **6 automazioni** in totale (3 per chiudere + 3 per aprire)

## I sensori di temperatura

Il miglioramento principale è usare delle medie invece di fidarsi di un solo sensore. Uso la piattaforma `min_max` di Home Assistant con il tipo `mean`:

```yaml
# components/sensors.yaml
- platform: min_max
  name: average_temperature_external
  type: mean
  round_digits: 1
  entity_ids:
    - sensor.motion_externe_patio_temperature
    - sensor.motion_externe_salon_temperature
    - sensor.motion_externe_chambre_temperature
    - sensor.motion_externe_entree_temperature_2
    - sensor.motion_externe_bureau_temperature_2
    - sensor.netatmo_external_temperature

- platform: min_max
  name: average_temperature_ground_floor
  type: mean
  round_digits: 1
  entity_ids:
    - sensor.temperature_sensor_salon_temperature_2
    - sensor.temperature_sensor_salle_manger_temperature_2
    - sensor.temperature_sensor_cuisine_temperature_2
    - sensor.temperature_sensor_bureau_temperature_2
    - sensor.netatmo_weather_station_temperature
    - sensor.temperature_sensor_salle_bain_parents_temperature_2

- platform: min_max
  name: average_temperature_first_floor
  type: mean
  round_digits: 1
  entity_ids:
    - sensor.temperature_sensor_chambre_1_temperature_2
    - sensor.temperature_sensor_chambre_2_temperature_2
    - sensor.temperature_sensor_bibliotheque_temperature_2
    - sensor.temperature_sensor_salle_bain_etage_temperature_2
```

Questo metodo è più robusto perché:
- Un sensore guasto non blocca l'automazione
- Le differenze di temperatura tra le stanze si compensano
- Il risultato rappresenta meglio le condizioni reali

## Zona 1: le tapparelle del piano terra

### Automazione di chiusura

```yaml
- id: cover_closes_weather
  alias: Close cover based on afternoon temperature
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 12~18
    after: '12:00:00'
    before: '18:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.close_cover_based_on_afternoon_temperature.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_cover_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ states.sensor.average_temperature_external.state|float > states.sensor.average_temperature_ground_floor.state|float + 2 }}'
  - condition: numeric_state
    entity_id: sensor.temperature_sensor_salon_temperature_2
    above: 20
  actions:
  - action: cover.set_cover_position
    data:
      entity_id:
      - cover.salon_n1
      - cover.salon_n2
      - cover.salon_n3
      - cover.salon_n4
      - cover.chambre_jardin
      position: 40
  description: ''
```

**Punti chiave:**
- Parte ogni 10 minuti (prima 5)
- Fascia oraria: 12:00-18:00 (prima 12:30-18:00)
- La temperatura esterna deve superare quella interna di 2 °C
- La temperatura interna deve essere sopra i 20 °C
- Le tapparelle scendono al 40% (non si chiudono del tutto)

### Automazione di apertura

```yaml
- id: open_cover_when_weather_closed
  alias: Open cover when automatically closed
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 19h00~20
    after: '19:00:00'
    before: '20:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.open_cover_when_automatically_closed.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.open_cover_when_automatically_closed'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_cover_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) < 28800 }}'
  actions:
  - action: cover.open_cover
    data:
      entity_id:
      - cover.salon_n1
      - cover.salon_n2
      - cover.salon_n3
      - cover.salon_n4
      - cover.chambre_jardin
  description: ''
```

Questa automazione riapre le tapparelle la sera (19:00-20:00), se durante il giorno le ha chiuse l'automazione della temperatura.

## Zona 2: la tapparella dell'ufficio

### Automazione di chiusura

```yaml
- id: cover_bureau_closes_weather
  alias: Close Bureau Cover based on temperature
  description: ''
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 8~13
    after: '08:00:00'
    before: '13:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.close_bureau_cover_based_on_temperature.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_bureau_cover_based_on_temperature'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ (states.sensor.motion_externe_entree_temperature_2.state|float + states.sensor.motion_externe_bureau_temperature_2.state|float)/2 > states.sensor.temperature_sensor_bureau_temperature_2.state|float }}'
  - condition: numeric_state
    entity_id: sensor.temperature_sensor_bureau_temperature_2
    above: 20
  actions:
  - action: cover.set_cover_position
    data:
      entity_id:
      - cover.bureau_jardin
      position: 40
```

**Differenze principali rispetto al piano terra:**
- Fascia oraria: 08:00-13:00 (sole del mattino)
- Usa la media di 2 sensori esterni invece di tutti e 6
- Non serve la differenza di 2 °C (basta esterno > interno)

### Automazione di apertura

```yaml
- id: open_bureau_cover_when_weather_closed
  alias: Open Bureau cover when automatically closed
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 14h00~14h30
    after: '14:00:00'
    before: '14:30:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.open_bureau_cover_when_automatically_closed.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.open_bureau_cover_when_automatically_closed'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_bureau_cover_based_on_temperature'', ''last_triggered'')) |int(0)) < 28800 }}'
  actions:
  - action: cover.open_cover
    data:
      entity_id:
      - cover.bureau_jardin
  description: ''
```

La tapparella dell'ufficio si riapre tra le 14:00 e le 14:30, perché il sole non arriva più su quella finestra.

## Zona 3: le tapparelle Velux del primo piano

### Automazione di chiusura

```yaml
- id: cover_floor_weather
  alias: Close first floor covers based on afternoon temperature
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 11~18
    after: '11:00:00'
    before: '18:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.close_first_floor_covers_based_on_afternoon_temperature.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_first_floor_covers_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ states.sensor.average_temperature_external.state|float > states.sensor.average_temperature_first_floor.state|float }}'
  actions:
  - action: cover.close_cover
    data:
      entity_id:
      - cover.velux_chambre_1_roller_shutter
      - cover.velux_chambre_2_roller_shutter
      - cover.velux_bibliotheque_roller_shutter
  description: ''
```

**Differenze principali:**
- Fascia oraria: 11:00-18:00 (comincia prima, perché il tetto prende più sole)
- Nessuna differenza di 2 °C (il tetto si scalda più in fretta)
- Le tapparelle si chiudono del tutto (non al 40%)
- Comanda le finestre da tetto Velux

### Automazione di apertura

```yaml
- id: open_floor_when_weather_closed
  alias: Open first floor covers when automatically closed
  triggers:
  - trigger: time_pattern
    minutes: /10
  conditions:
  - condition: time
    alias: Time 19h00~20
    after: '19:00:00'
    before: '20:00:00'
  - condition: or
    conditions:
    - condition: template
      value_template: '{{ states.automation.open_first_floor_covers_when_automatically_closed.attributes.last_triggered == none }}'
    - condition: template
      value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.open_first_floor_covers_when_automatically_closed'', ''last_triggered'')) |int(0)) > 28800 }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.close_first_floor_covers_based_on_afternoon_temperature'', ''last_triggered'')) |int(0)) < 36000 }}'
  actions:
  - action: cover.open_cover
    data:
      entity_id:
      - cover.velux_chambre_1_roller_shutter
      - cover.velux_chambre_2_roller_shutter
      - cover.velux_bibliotheque_roller_shutter
  description: ''
```

Qui la condizione guarda le ultime 10 ore (36000 secondi) invece di 8: le tapparelle chiuse alle 11:00 lo sono già da 8 ore alle 19:00, e non si riaprirebbero mai.

## La condizione "già eseguita"

Tutte le automazioni usano questo schema per evitare più esecuzioni nello stesso giorno:

```yaml
- condition: or
  conditions:
  - condition: template
    value_template: '{{ states.automation.YOUR_AUTOMATION_ID.attributes.last_triggered == none }}'
  - condition: template
    value_template: '{{ ( as_timestamp(now()) - as_timestamp(state_attr(''automation.YOUR_AUTOMATION_ID'', ''last_triggered'')) |int(0)) > 28800 }}'
```

Controlla se:
1. L'automazione non è mai partita (prima esecuzione), OPPURE
2. L'ultima esecuzione risale a più di 8 ore fa (28800 secondi)

Perché 8 ore? Evita una nuova esecuzione nella stessa fascia oraria, ma la permette il giorno dopo.

## Cosa ho imparato in 3 anni

1. **Le medie sono più affidabili**: un sensore guasto non blocca il sistema
2. **Le zone contano**: ogni esposizione al sole ha bisogno dei suoi orari
3. **La riapertura automatica è essenziale**: le tapparelle non devono restare chiuse tutta la notte
4. **Un intervallo di 10 minuti basta**: 5 minuti erano troppi e usavano più CPU
5. **La differenza di 2 °C funziona bene**: evita chiusure inutili nei giorni nuvolosi
6. **Le Velux vanno trattate a parte**: le finestre da tetto si scaldano più in fretta e vanno chiuse del tutto

## Fate lo stesso a casa vostra, con il vostro assistente IA

Lo YAML qui sopra è specifico di casa mia: i nomi delle mie entità, le mie finestre, le ore in cui il sole batte sui miei muri. Copiarlo non vi porterebbe lontano. Quello che passa da una casa all'altra sono l'intenzione, le regole e le protezioni. Ecco quindi la ricetta da dare al vostro assistente IA (Claude, ChatGPT, quello che usate), meglio se collegato al vostro Home Assistant. Gli chiede di partire dalle vostre tapparelle e dai vostri sensori, non dai miei.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: chiudere le tapparelle per zona quando fa caldo (Home Assistant)
Fonte: https://blog.mornati.net/it/tapparelle-e-temperatura-con-home-assistant-3-anni-dopo/

Mi aiuterai a costruire questa automazione nel MIO Home Assistant. Non copiare il codice di qualcun altro: parti dai miei dispositivi.

PRIMA DI SCRIVERE QUALSIASI COSA
1. Elenca le mie tapparelle, finestre da tetto comprese: quali accettano una posizione, quali si aprono e chiudono soltanto.
2. Trova i miei sensori di temperatura, esterni e interni, stanza per stanza.
3. Guarda quali automazioni muovono già queste tapparelle, e quando.
4. Fammi le tue domande e aspetta le risposte: quali finestre prendono il sole e quando, come raggrupparle in zone, quanto chiudere, quando riaprire.
Se non hai accesso al mio Home Assistant, chiedimi le informazioni invece di supporre.

IL PROBLEMA
D'estate il sole scalda la casa attraverso le finestre. Ogni lato prende il sole in un momento diverso, e un solo sensore di temperatura è troppo fragile per decidere quando chiudere.

COSA VOGLIO
A. Temperature medie: una media esterna e una media interna per piano, ognuna calcolata con più sensori.
B. Una regola di chiusura per zona, controllata ogni 10 minuti nella fascia oraria di quella zona, che confronta esterno e interno.
C. Una regola di riapertura per zona, più tardi nella giornata, che agisce solo se la chiusura di quella zona è partita lo stesso giorno.
D. Ogni regola agisce al massimo una volta al giorno.

SOGLIE DI PARTENZA (da calibrare a casa mia)
- Zona del pomeriggio (piano terra): 12:00-18:00, media esterna più di 2 °C sopra la media interna, stanza di riferimento sopra 20 °C, posizione 40. Riapertura 19:00-20:00.
- Zona del mattino (ufficio): 08:00-13:00, esterno semplicemente sopra l'interno, stanza sopra 20 °C, posizione 40. Riapertura 14:00-14:30.
- Finestre da tetto: 11:00-18:00, media esterna sopra la media del primo piano, chiusura completa. Riapertura 19:00-20:00.
- "Già fatto": una regola non parte mai due volte in 8 ore.

PROTEZIONI (non negoziabili)
- Un sensore che manca in una media non blocca nulla: la media continua con gli altri.
- Tutti i sensori di una media non disponibili o sconosciuti: non fare nulla.
- Non riaprire mai una zona che l'automazione non ha chiuso quel giorno.
- Le tapparelle chiuse dall'automazione non devono restare chiuse tutta la notte.

CASI DI TEST (regole dell'articolo)
1. Piano terra, 12:00-18:00, esterno più di 2 °C sopra l'interno, stanza di riferimento sopra 20 °C -> posizione 40.
2. Come sopra, ma esterno più caldo di meno di 2 °C -> nulla (il margine evita chiusure inutili nei giorni nuvolosi).
3. Come sopra, stanza di riferimento a 20 °C o meno -> nulla.
4. Ufficio, 08:00-13:00, esterno appena sopra l'interno, stanza sopra 20 °C -> posizione 40, senza margine.
5. Finestre da tetto, dopo le 11:00, esterno sopra la media del primo piano -> chiusura completa, non 40.
6. Condizioni ancora vere 10 minuti dopo una chiusura -> nessun secondo comando.
7. 19:00-20:00: zona chiusa dall'automazione quel giorno -> si riapre; zona che non ha chiuso -> nulla.
8. Un sensore di un gruppo non disponibile -> la regola funziona ancora.
9. Finestre da tetto chiuse alle 11:00 -> si riaprono comunque alle 19:00, 8 ore dopo.

METODO
Prima un piano breve e le tue domande. Poi le automazioni con le mie entità, una spiegazione di ogni soglia e un modo per provarle prima di attivarle: comincia da una sola zona, con una notifica al posto del comando delle tapparelle.
~~~~~


## E adesso?

L'articolo originale parlava di aggiungere dei sensori di luminosità (lux), per non chiudere le tapparelle quando è nuvoloso ma fa caldo. L'ho già fatto nelle automazioni delle luci esterne, e penso di aggiungerlo anche qui.

Alla prossima puntata!

---

**Articoli correlati:**
- [Articolo originale (2023)](https://blog.mornati.net/homeassistant-close-cover-to-control-the-home-temperature/) (in inglese)
- [Home Assistant: un sensore di movimento insieme a un interruttore](https://blog.mornati.net/it/sensore-di-movimento-e-interruttore-con-home-assistant/)
- [Automatizzare la casa con i dispositivi Hitachi](https://blog.mornati.net/it/automatizzare-la-casa-con-i-dispositivi-hitachi-e-home-assistant/)
