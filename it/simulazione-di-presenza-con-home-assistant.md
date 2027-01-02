---
title: "Home Assistant: un semplice script di simulazione di presenza"
url: https://blog.mornati.net/it/simulazione-di-presenza-con-home-assistant/
author: Marco Mornati
date: 2022-12-30
language: it
description: "Simulare una presenza in casa con luci casuali e uno script di Home Assistant, per scoraggiare i ladri mentre siete via."
tags: ["automation","script","light","home-assistant"]
translations:
  en: https://blog.mornati.net/home-assistant-simple-presence-simulation-script.md
  fr: https://blog.mornati.net/fr/simulation-de-presence-avec-home-assistant.md
---

# Home Assistant: un semplice script di simulazione di presenza

Vi ricordate «[Mamma, ho perso l'aereo](https://it.wikipedia.org/wiki/Mamma,_ho_perso_l%27aereo)»? Quando Kevin fa credere che la famiglia sia in casa, con le luci, il suono della televisione, le sagome che si muovono in salotto...?
Potete fare la stessa cosa con i vostri dispositivi smart e Home Assistant.

Cosa comandare dipende dai vostri dispositivi, ma le possibilità sono infinite: accendere luci a caso, far partire la musica quando viene rilevato un movimento... Ecco un semplice script che accende una luce a caso in un momento a caso.

## Lo script

Aggiungete questo script al vostro file di configurazione degli script (`scripts.yaml`):

```yaml
light_duration:
  mode: parallel
  description: "Accende una luce per un po', poi la spegne"
  fields:
    light:
      description: "La luce da accendere"
      example: "light.bedroom"
    duration:
      description: "Per quanto tempo la luce resta accesa (HH:MM:SS)"
      example: "00:25:00"
  sequence:
    - service: homeassistant.turn_on
      data:
        entity_id: "{{ light }}"
    - delay: "{{ duration }}"
    - service: homeassistant.turn_off
      data:
        entity_id: "{{ light }}"
```

L'ho trovato da qualche parte in rete un po' di tempo fa, ma non ricordo esattamente dove (quindi scusate per il riferimento mancante, se siete l'autore originale 😅).

Lo script esegue `turn_on`, `delay` e `turn_off` uno dopo l'altro, con due variabili: la luce (o qualsiasi dispositivo con una modalità ON/OFF) e la durata.

La modalità `parallel` permette di avere più luci accese nello stesso momento.

![Le quattro modalità di uno script quando arriva una seconda chiamata durante la prima: single, restart, queued e parallel](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860015/blog/blog/home-assistant-simple-presence-simulation-script/00-557297a8-6c59-4135-91a6-1c87f5eb0d04.png.png)

Con `restart` lo script in corso verrebbe fermato e la sua luce non si spegnerebbe mai. Con `single` la seconda chiamata verrebbe ignorata; con `queued` aspetterebbe il suo turno. Ho scelto `parallel` per una simulazione più casuale.

## L'automazione

L'automazione avvia poi lo script con i parametri giusti.

```yaml
- id: random_away_lights
  alias: "Luci casuali in assenza"
  mode: parallel
  trigger:
    - platform: time_pattern
      minutes: "/30"
  condition:
    - condition: state
      entity_id: input_boolean.away
      state: "on"
    - condition: sun
      after: sunset
      after_offset: "-00:30:00"
    - condition: time
      before: "23:59:00"
  action:
    - service: script.light_duration
      data:
        light: "{{ states.group.simulation_lights.attributes.entity_id | random }}"
        duration: "00:{{ '{:02}'.format(range(5, 31) | random | int) }}:00"
```

Il `trigger` è un semplice `time_pattern`: l'automazione parte ogni 30 minuti. Lo preferisco a un orario fisso perché potremmo uscire dopo l'ora scelta. Per esempio, se impostate l'automazione alle 20 con una condizione «fuori casa», ma uscite alle 20:05, non parte mai. Potreste creare una seconda automazione legata all'uscita, ma trovo il `time_pattern` più semplice. Il codice gira ogni 30 minuti, ma Home Assistant per la maggior parte del tempo non fa quasi niente.

La `condition` è un gruppo di controlli. L'azione viene eseguita solo se:

* Il booleano `away` è attivo. Nel mio caso si attiva quando metto l'allarme in modalità «fuori casa».
* Il sole è tramontato (o tramonterà entro 30 minuti, grazie all'offset): la presenza viene simulata solo quando fuori è buio.
* Non è troppo tardi: nessuna nuova luce si accende dopo le 23:59.

L'`action` è dove avviene la magia: lo script viene eseguito con variabili riempite dinamicamente.

La **luce** viene scelta con:

```jinja
{{ states.group.simulation_lights.attributes.entity_id | random }}
```

Ho creato un gruppo con le luci visibili dall'esterno (in `groups.yaml`):

```yaml
simulation_lights:
  name: Luci simulazione di presenza
  entities:
    - light.salle_manger
    - light.cuisine_table
    - light.bureau_marco
    - light.salon_corner
```

La funzione `random` sceglie una luce a caso dalla lista. Il risultato è l'ID dell'entità da usare.

La **durata** viene scelta in modo simile con:

```jinja
00:{{ '{:02}'.format(range(5, 31) | random | int) }}:00
```

Il risultato finale è una stringa come `00:10:00`, con il numero di minuti in cui la luce deve restare accesa.
Pezzo per pezzo:

* `'{:02}'` fissa il numero di cifre del risultato. Qui diciamo che deve **sempre** avere due cifre: *5* diventa *05*. Con un formato diverso, il ritardo nello script fallirebbe con un errore.
* `range(5, 31)` dice che vogliamo un numero tra 5 e 30 (minuti): l'ultimo valore di un intervallo è escluso.
* `random`: niente da aggiungere, credo.
* `int` converte il risultato in un numero senza decimali.

Tutto insieme si legge così: *scegli un numero a caso tra 5 e 30, convertilo in intero, scrivilo con 2 cifre.*

Quindi, ogni 30 minuti, se le condizioni sono soddisfatte, viene scelta una luce a caso, che resta accesa da 5 a 30 minuti.

Potete adattare tutti questi parametri alle vostre esigenze.

## Fare lo stesso a casa propria, con un assistente IA

Lo YAML qui sopra è specifico della mia casa: le mie luci, il mio gruppo, il mio interruttore di assenza legato al mio allarme. Copiarlo non vi porterà lontano, dovreste comunque rinominare tutto. Quello che viaggia da una casa all'altra è l'intenzione, le regole e le protezioni. Ecco quindi la ricetta da dare al vostro assistente IA (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: simulazione di presenza con le luci quando la casa è vuota (Home Assistant)
Fonte: https://blog.mornati.net/it/simulazione-di-presenza-con-home-assistant/

Mi aiuterai a costruire questa automazione nel MIO Home Assistant. Non copiare il codice di qualcun altro: parti dai miei dispositivi.

PRIMA DI SCRIVERE QUALSIASI COSA
1. Elenca le mie luci e gli altri dispositivi semplici da accendere o spegnere, stanza per stanza.
2. Trova che cosa dice a Home Assistant che non c'è nessuno in casa: un allarme in modalità fuori casa, un interruttore "assente", un rilevamento di presenza.
3. Controlla quali automazioni comandano già queste luci.
4. Fammi le tue domande, poi aspetta le mie risposte: quali luci si vedono da fuori, come dichiaro di essere via, a che ora la simulazione deve fermarsi per la notte.
Se non hai accesso al mio Home Assistant, chiedimi queste informazioni invece di supporle.

IL PROBLEMA
Una casa vuota resta buia tutta la sera, e dalla strada si vede. Voglio che sembri abitata: luci che si accendono e si spengono dopo il tramonto, senza uno schema fisso.

COSA VOGLIO
A. Una routine riutilizzabile: accendere una certa luce, aspettare una certa durata, spegnere quella stessa luce.
B. Un controllo regolare, non un orario di partenza fisso. Con un orario fisso, uscire cinque minuti dopo vuol dire che non parte mai niente.
C. A ogni controllo, se sono via ed è buio, scegliere a caso una luce e una durata.
D. Più luci possono essere accese insieme, ognuna con la propria durata.

SOGLIE DI PARTENZA (da calibrare a casa mia)
- Controllo ogni 30 minuti.
- Inizio 30 minuti prima del tramonto.
- Nessuna nuova luce dopo le 23:59.
- Durata: a caso, da 5 a 30 minuti.
- Lista: circa quattro luci visibili dall'esterno.

PROTEZIONI (non negoziabili)
- Una nuova esecuzione non deve mai annullare un timer in corso, altrimenti quella luce non si spegne mai.
- Solo le luci della mia lista.
- La durata deve sempre essere un ritardo valido: un valore scritto male fa fallire l'attesa.
- Stato di assenza sconosciuto o non disponibile: non fare niente.

CASI DI TEST
1. Via, buio, controllo della mezz'ora -> una luce della lista si accende, poi si spegne da 5 a 30 minuti dopo.
2. In casa, buio -> niente.
3. Via, più di 30 minuti prima del tramonto -> niente.
4. Via, 20 minuti prima del tramonto -> una luce può accendersi.
5. Esco alle 20:05 -> la simulazione parte al controllo successivo.
6. Viene scelta una seconda luce mentre la prima è ancora accesa -> restano accese tutte e due, ognuna si spegne alla sua ora.
7. Durata estratta di 5 minuti -> la luce si spegne dopo 5 minuti.
8. Controllo dopo le 23:59 -> nessuna nuova luce.

METODO
Dammi prima un piano breve e le tue domande. Poi scrivi la routine e l'automazione con le mie entità, spiega ogni soglia e mostrami come provare prima di attivare: lanciare la routine a mano su una luce con una durata breve, e controllare che si spenga.
~~~~~
