---
title: "Sorvegliare il livello del sale dell'addolcitore con Home Assistant"
url: https://blog.mornati.net/it/sorvegliare-il-livello-del-sale-delladdolcitore-con-home-assistant/
author: Marco Mornati
date: 2026-08-16
language: it
description: "Come sorvegliare il livello del sale dell'addolcitore con un sensore di perdite d'acqua Zigbee impermeabile e un'automazione di Home Assistant."
tags: ["smart-home","home-assistant","zigbee","zigbee2mqtt","water-softener","iot"]
translations:
  en: https://blog.mornati.net/monitoring-water-softener-salt-level-with-home-assistant.md
  fr: https://blog.mornati.net/fr/monitoring-water-softener-salt-level-with-home-assistant.md
---

# Sorvegliare il livello del sale dell'addolcitore con Home Assistant

Se in casa avete un addolcitore, sapete quanto è importante tenere pieno il serbatoio del sale. Restare senza sale vuol dire avere acqua dura in casa: può rovinare gli elettrodomestici, lasciare calcare e seccare la pelle. Ma come sapere quando è ora di riempirlo, prima che sia troppo tardi?

## La soluzione smart

Invece di controllare il sale a mano (o di dimenticarsene finché è troppo tardi), potete usare un **sensore di perdite d'acqua** messo direttamente nel serbatoio del sale. Il concetto è semplicissimo:

> **Quando il sale scende abbastanza da far arrivare l'acqua al sensore, è ora di riempire.**

Funziona perché in un addolcitore la salamoia sta sul fondo del serbatoio. Mentre il sale si scioglie, il livello dell'acqua resta stabile. Ma quando il sale è quasi finito, il sensore (messo in basso, nel punto giusto) si bagna e fa partire un avviso.

## Il dispositivo consigliato: il sensore di perdite d'acqua Aqara

Uso il **sensore di perdite d'acqua Aqara (modello SJCGQ11LM)**, e lo consiglio per diversi motivi:

| Caratteristica | Dettagli |
|---------|---------|
| **Impermeabilità** | **IP67**: protetto da polvere e acqua |
| **Connettività** | Zigbee (serve un hub compatibile o Zigbee2MQTT) |
| **Autonomia** | Più di 2 anni con una batteria CR2032 |
| **Dimensioni** | Compatto: 50 mm di diametro, entra facilmente nei serbatoi |
| **Compatibilità** | Funziona con Home Assistant tramite Zigbee2MQTT, ZHA o l'hub Aqara |

Il **grado IP67** qui è fondamentale: il sensore finirà regolarmente nell'acqua (o nella salamoia), e questa protezione garantisce che possa resistere senza danni. Il sensore rileva l'acqua già a 0,5 mm di profondità, perfetto per accorgersene presto.

**Dove comprarlo:**
- [Amazon](https://www.amazon.com/dp/B07D39MSZS)
- [AliExpress](https://www.aliexpress.com/item/4000071259351.html)
- [Domadoo (UE)](https://www.domadoo.fr/en/peripheriques/4519-aqara-capteur-d-eau-zigbee-6970504210257.html)

## Realizzazione

### 1. Configurazione di Zigbee2MQTT

Per prima cosa, assicuratevi che il sensore sia associato alla vostra rete Zigbee. Nel file `zigbee2mqtt/configuration.yaml`, aggiungete un nome leggibile:

```yaml
'0x00158d00xxxxxxxx':
  friendly_name: water_sensor_softner
```

### 2. L'automazione

Questa automazione parte quando il sensore rileva l'acqua (cioè quando il sale è basso):

```yaml
- id: '1761499181494'
  alias: 'Water: Low Salt in Softener'
  description: Alert when water softener salt is low (sensor sits in salt tank; water reaching it means low salt).
  triggers:
  - entity_id: binary_sensor.water_sensor_softner_water_leak
    from: 'off'
    to: 'on'
    trigger: state
  conditions: []
  actions:
  - action: notify.notify
    data:
      message: '⚠️ Manque de sel dans l''adoucisseur ! Action requise : remplir le réservoir de sel.'
  mode: single
```

### Come funziona

1. Il sensore sta in basso nel serbatoio del sale, sospeso sopra la salamoia
2. Finché c'è abbastanza sale, il sensore resta asciutto
3. Quando il sale scende a un livello critico, l'acqua tocca i contatti del sensore
4. Il sensore invia un segnale `water_leak: true` via Zigbee
5. Home Assistant rileva il cambio di stato e avvia l'automazione
6. Ricevete una notifica: è ora di aggiungere il sale

## Opzioni di personalizzazione

Potete migliorare questa installazione con:

- **Più notifiche**: aggiungete azioni per email, Telegram o annunci vocali
- **Dashboard**: aggiungete il sensore alla vostra dashboard di Home Assistant
- **Storico**: guardate quanto spesso scatta il sensore, per organizzare meglio le ricariche
- **Valvole smart**: chiudete l'acqua in automatico con un'elettrovalvola (avanzato)

## Fate lo stesso a casa vostra, con il vostro assistente IA

Lo YAML qui sopra è specifico di casa mia: il mio sensore, i nomi delle mie entità, il mio servizio di notifica. Copiarlo non vi porterebbe lontano. Quello che passa da una casa all'altra sono l'intenzione, le regole e le protezioni. Ecco quindi la ricetta da dare al vostro assistente IA (Claude, ChatGPT, quello che usate), meglio se collegato al vostro Home Assistant. Gli chiede di partire dai vostri dispositivi, non dai miei.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: avviso di sale basso nell'addolcitore (Home Assistant)
Fonte: https://blog.mornati.net/it/sorvegliare-il-livello-del-sale-delladdolcitore-con-home-assistant/

Mi aiuterai a costruire questa automazione nel MIO Home Assistant. Non copiare il codice di qualcun altro: parti dai miei dispositivi.

PRIMA DI SCRIVERE QUALSIASI COSA
1. Trova i miei sensori di perdite d'acqua e cosa espone ognuno: stato asciutto/bagnato, batteria, disponibilità.
2. Chiedimi quale si trova nel serbatoio del sale dell'addolcitore. Non indovinarlo dal nome.
3. Elenca i servizi di notifica che uso già.
4. Fammi le tue domande e aspetta le risposte: il sensore è fatto per stare nell'acqua (l'articolo ne usa uno IP67), a che altezza si trova nel serbatoio, chi va avvisato e come.
Se non hai accesso al mio Home Assistant, chiedimi le informazioni invece di supporre.

IL PROBLEMA
Un addolcitore senza sale manda acqua dura in tutta la casa: calcare, elettrodomestici rovinati. Voglio essere avvisato prima che il sale finisca, senza aprire il serbatoio per guardare.

COSA VOGLIO
A. Un sensore di perdite sta in basso nel serbatoio del sale. Con abbastanza sale resta asciutto. Quando il sale è quasi finito, l'acqua lo raggiunge: è il segnale.
B. Quando il sensore passa da asciutto a bagnato, mandami una notifica: il sale è basso, riempi il serbatoio.
C. Un solo avviso per evento, senza ripeterlo mentre il sensore resta bagnato.
D. Opzionale, chiedimelo prima: altri canali (email, Telegram, voce), una scheda nella dashboard, uno storico degli avvisi.

SOGLIE DI PARTENZA (da calibrare a casa mia)
- Trigger: il passaggio asciutto -> bagnato, senza ritardo.
- Il sensore dell'articolo reagisce a 0,5 mm d'acqua, quindi la sua altezza nel serbatoio decide con quanto anticipo vengo avvisato. Aiutami a sceglierla.

PROTEZIONI (non negoziabili)
- Sensore non disponibile o sconosciuto: non fare nulla. Non è un avviso di sale basso.
- Un sensore che torna disponibile non deve far partire l'avviso: conta solo un vero passaggio asciutto -> bagnato.
- Questa automazione avvisa soltanto. Non tocca mai una valvola o l'acqua, a meno che io lo chieda esplicitamente.

CASI DI TEST
1. Sale sufficiente, sensore asciutto -> non succede nulla.
2. Il sensore passa da asciutto a bagnato -> una notifica: sale basso, riempi il serbatoio.
3. Il sensore resta bagnato per giorni -> nessuna seconda notifica.
4. Sensore non disponibile, poi di nuovo disponibile, bagnato o asciutto -> nessun avviso.
5. Serbatoio riempito, sensore di nuovo asciutto, poi ancora bagnato -> una nuova notifica.

METODO
Prima dammi un piano breve e le tue domande. Poi scrivi l'automazione con le mie entità, spiega ogni scelta e mostrami come provarla prima di attivarla, per esempio immergendo il sensore in un bicchiere d'acqua. Aggiungi le opzioni solo quando l'avviso di base funziona.
~~~~~


## Conclusione

Questa soluzione fai da te, semplice ma efficace, trasforma l'addolcitore in un apparecchio smart. Basta tirare a indovinare, e basta giorni di acqua dura a sorpresa. Il costo totale è meno di 30 € per il sensore, e la tranquillità non ha prezzo.

---

**Articoli correlati:**
- [Leggere il contatore dell'acqua Everblue con Home Assistant](https://blog.mornati.net/it/leggere-il-contatore-dellacqua-everblue-con-home-assistant/)
- [Home Assistant: pulsanti Zigbee per comandare altri dispositivi](https://blog.mornati.net/it/pulsanti-zigbee-per-comandare-altri-dispositivi-con-home-assistant/)
- [Home Assistant: tapparelle comandate dalla temperatura](https://blog.mornati.net/it/tapparelle-e-temperatura-con-home-assistant-3-anni-dopo/)
