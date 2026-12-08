---
title: "Un contatore d'acqua Zigbee che sopravvive ai blackout, e avvisi di perdita che chiedono prima di gridare"
categories:
- smart-home
tags:
- home-assistant
- water
- leak-detection
- zigbee
- zigbee2mqtt
- esp32
- open-source
- automation
- ai
- prompt
date: '2026-12-09T07:00:00.000000+00:00'
draft: false
slug: un-contatore-d-acqua-zigbee-e-avvisi-di-perdita-che-chiedono-prima-di-gridare
translationKey: zigbee-water-meter-leak-alerts
cover: cover.jpg
showHero: true
keyfigure: '10 notti di fila, 0,0 L tra l’1 e le 6'
description: "Un sensore a effetto Hall sul tubo principale dice a Home Assistant quanta acqua consuma la casa, litro per litro. Ho rifatto la mia vecchia versione WiFi come router Zigbee open source su un ESP32-C6 che continua a contare durante i blackout, poi ci ho messo sopra cinque regole per le perdite. Il trucco non è rilevare l'acqua che scorre: è non gridare al lupo a ogni doccia. Hardware, regole, numeri veri e una ricetta da dare al vostro assistente IA."
summary: "Il progetto water-flow-meter-zigbee: un Seeed XIAO ESP32-C6, un flussimetro a effetto Hall G3/4 e una batteria 18650 di riserva, che conta gli impulsi in hardware e tiene il totale nella memoria flash. Poi le regole per le perdite: flusso continuo, acqua usata di notte, flusso molto alto, giornata pesante, acqua durante le vacanze e contatore offline. Tre di queste chiedono a un modello decisionale se il flusso è normale prima di avvisare. Dieci giorni di dati e una ricetta per il vostro assistente."
projects:
- ha-decision-models
---

Un rubinetto che gocciola sono circa 5 litri al giorno. Uno sciacquone che continua a scorrere possono essere 200 litri al giorno, in silenzio, per settimane, fino alla bolletta. E un tubo che cede in cantina mentre sono tutti via è un'altra storia.

Due anni fa ho scritto di [come leggere il mio contatore Everblue in Home Assistant](/integrating-the-everblue-smart-water-meter-with-home-assistant/). Mi dava il totale del contatore. Per scoprire una perdita serviva altro: **il flusso, in litri al minuto, nel momento in cui succede**.

## Il sensore: un flussimetro a effetto Hall sul tubo principale

L'idea è vecchia ed economica. Un flussimetro a effetto Hall G3/4 si monta sul tubo dopo il contatore principale. Una piccola turbina gira con l'acqua, un magnete passa davanti a un sensore Hall, e ogni giro manda un impulso: circa 490 impulsi al litro per il mio. Si contano gli impulsi, e si conoscono flusso e totale.

La mia prima versione lo faceva con ESPHome in WiFi. Funzionava, con i soliti problemi del WiFi: credenziali, un IP, un dispositivo che sparisce quando l'access point si riavvia. La nuova, pubblicata come [water-flow-meter-zigbee](https://github.com/mmornati/water-flow-meter-zigbee), fa la stessa cosa in Zigbee:

| | |
|---|---|
| Scheda | Seeed XIAO ESP32-C6, in modalità **router** Zigbee |
| Sensore | Flussimetro a effetto Hall G3/4, da 1 a 30 L/min |
| Alimentazione | USB, con una batteria 18650 di riserva (uno o due giorni) |
| Conteggio | Il contatore di impulsi hardware dell'ESP32-C6, con filtro antidisturbo |
| Totale | Salvato nella flash, sopravvive a riavvii e blackout |
| Home Assistant | Tramite Zigbee2MQTT (converter incluso), più un package con gli avvisi |

Tre scelte contano più delle altre.

**Contare in hardware.** L'ESP32-C6 ha un contatore di impulsi (PCNT) che conta i fronti da solo, con un filtro di 10 µs contro il rumore. Nessun interrupt per ogni impulso, quindi non si perde niente mentre la radio trasmette.

**Il totale vive sul dispositivo.** Viene salvato quando l'acqua si ferma, e ogni 10 minuti durante un flusso lungo. Se Home Assistant, la rete o la corrente cadono, il contatore continua a contare, e Home Assistant recupera al ritorno. Per le perdite conta: la notte in cui salta la corrente non è quella in cui si vuole smettere di contare.

**È un router.** È sempre alimentato, quindi ripete il traffico Zigbee dei sensori intorno al locale tecnico, dove la rete mesh di solito è più debole.

Una trappola da conoscere prima di saldare qualsiasi cosa: **i pin dell'ESP32-C6 non tollerano i 5 V**, e molti sensori Hall portano il segnale alla loro tensione di alimentazione. Un diodo Schottky e una resistenza da 10 kΩ rendono il segnale sicuro qualunque cosa faccia il sensore. La guida di montaggio spiega come verificare il vostro con un multimetro.

È tutto nel repository: cablaggio, guida di montaggio, firmware, converter per Zigbee2MQTT, package per Home Assistant e una pagina per [flasharlo dal browser](https://mmornati.github.io/water-flow-meter-zigbee/#flash). La CI esegue gli unit test del firmware, due build, il converter contro la libreria stessa di Zigbee2MQTT e il controllo di configurazione di Home Assistant.

## La calibrazione con un secchio

I sensori Hall sono venduti con una formula ("F = 5,5 × Q"), e non è mai del tutto giusta. Il numero di impulsi al litro è quindi salvato sul dispositivo e impostato da Home Assistant: si lancia lo script "inizio", si riempie un secchio di volume noto, si chiude il rubinetto, si inserisce il volume reale, si lancia "fine". Lo script calcola il nuovo valore e lo scrive nel contatore. La cronologia non si sposta: il nuovo valore vale solo per l'acqua contata da lì in poi.

## Cinque modi in cui l'acqua può essere anomala

Con un flusso ogni pochi secondi e un totale affidabile, le regole sono semplici. La parte difficile è altrove, ci arriviamo.

| Regola | Scatta quando | Prende |
|---|---|---|
| Flusso continuo | L'acqua scorre senza interruzioni per 60 minuti (regolabile) | Un rubinetto aperto, una canna da giardino, un tubo rotto |
| Consumo notturno | Più di 2 L tra l'1 e le 6 | Un rubinetto che gocciola, uno sciacquone che perde |
| Flusso molto alto | Oltre 10 L/min per 2 minuti | Un tubo che ha ceduto |
| Giornata pesante | Più di 800 L in un giorno | Tutto quello che le altre si sono perse |
| Vacanze | Acqua che scorre da 5 minuti con la casa in modalità vacanze | Tutto, visto che non c'è nessuno |

Due avvisi tecnici le completano: il contatore offline da 15 minuti e il contatore a batteria (vuol dire che l'alimentazione USB non c'è più).

La regola notturna è la mia preferita, perché non le serve niente di intelligente. All'1 Home Assistant annota il totale. Alle 6 confronta. Una casa in cui dormono tutti non usa acqua. Nelle ultime dieci notti, la mia ha usato **esattamente 0,0 L** tra l'1 e le 6, ogni notte. Il giorno in cui ci vedo 3 litri, qualcosa gocciola.

## Il vero problema: una doccia non è una perdita

Ogni rilevatore di perdite sbatte contro lo stesso muro: **l'acqua che scorre è quasi sempre normale**. Una doccia sono 8-12 L/min per dieci minuti. La lavatrice si riempie a scatti. In estate il giardino può essere annaffiato per due ore. L'addolcitore si rigenera di notte. Un avviso che scatta per tutto questo è un avviso che non si legge più, e allora si perde anche quello vero.

Così tre delle regole (flusso molto alto, due ore di flusso costante, giornata pesante) e quelle delle vacanze non avvisano più direttamente. Prima fanno una domanda a [Jev, il piccolo modello decisionale](/it/jev-home-assistant-un-modello-decisionale-per-le-mie-automazioni/) che giudica alcune delle mie automazioni: *questo consumo d'acqua si spiega con l'attività normale della casa invece che con una perdita o un rubinetto aperto?*

Jev riceve quello che guarderebbe una persona: il flusso adesso e nelle ultime tre ore, i litri ora per ora nell'ultima giornata, il consumo abituale, l'umidità dei due bagni e della cucina (una doccia la fa salire di diversi punti, una perdita no), se la lavatrice gira, se la casa dorme, è vuota o in vacanza. E una breve descrizione della casa: quattro persone, com'è una doccia, com'è una perdita.

Se la risposta è "normale" con abbastanza fiducia, non parte niente. Altrimenti l'avviso parte con il ragionamento di Jev, la causa probabile (uno sciacquone che scorre, un rubinetto aperto, una perdita nei tubi...) e un'urgenza. E la risposta viene verificata dopo: un flusso che si ferma da solo entro 45 minuti era normale, e questo mi dice se il modello aveva ragione.

{{< dav file="water-leak-flow" caption="Da un impulso sul tubo a un avviso, o al silenzio. L'animazione parte da sola; aprite il player per andare un passo alla volta." >}}

Due regole restano senza modello, di proposito: il consumo notturno e il flusso continuo di 60 minuti. Sono rare, sono chiare, e devono funzionare anche quando il modello non risponde.

## Dieci giorni di numeri

Da me il recorder tiene dieci giorni di cronologia dettagliata, quindi ecco dieci giorni (dal 28 novembre al 7 dicembre):

| | |
|---|---|
| Giornata media | circa 200 L, da 57 L (un venerdì tranquillo) a 320 L (una domenica di bucato) |
| Consumo notturno, dall'1 alle 6 | **0,0 L, dieci notti su dieci** |
| Flusso molto alto, due ore di flusso, giornata pesante | 0 avvisi |
| Contatore offline | 0 |

Nessuna perdita, nessun falso allarme. È una finestra corta e tranquilla, quindi prendetela per quello che è: il sensore conta, la regola notturna tace quando deve, e le docce non hanno svegliato nessuno. Il giorno in cui conterà davvero deve ancora arrivare, e spero che non arrivi.

## La ricetta per il vostro assistente

Il contatore è un progetto che potete costruire così com'è: il repository ha tutto. Gli avvisi sono un'altra cosa. I vostri tubi, la vostra famiglia, le vostre abitudini e i vostri sensori non sono i miei, quindi ecco la ricetta invece del mio YAML. Datela al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant.

{{< ai-prompt >}}

Due consigli. Cominciate dalla regola notturna: non ha bisogno di nessuna regolazione ed è quella che prende quello che non si sente. E prima di aggiungere una logica "è normale?", lasciate girare le regole semplici per due settimane e contate i falsi allarmi: è quel numero a dirvi se vi serve.

## Come è stato fatto

La versione Zigbee tiene il sensore, le formule e i nomi delle entità di Home Assistant della mia versione ESPHome, quindi la cronologia e tutte le automazioni esistenti sono andate avanti senza cambiamenti quando ho scambiato i dispositivi. Le regole e la domanda a Jev vivono nella mia configurazione di Home Assistant, accanto al [distacco dei carichi](/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/) dell'articolo di ieri. Questo articolo è stato scritto in una sessione di Claude Code che ha riletto il repository, la configurazione e dieci giorni di cronologia di Home Assistant per tirare fuori i numeri qui sopra. La mia parte: le saldature, l'idraulica, il secchio, e decidere quali avvisi meritano di svegliare qualcuno.
