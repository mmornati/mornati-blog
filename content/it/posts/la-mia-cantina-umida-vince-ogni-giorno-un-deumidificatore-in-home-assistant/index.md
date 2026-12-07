---
title: "La mia cantina umida vince ogni giorno: un deumidificatore, il surplus solare e la notte in fascia ridotta"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- humidity
- dehumidifier
- solar
- off-peak
- automation
- ai
- prompt
date: '2026-12-11T07:00:00.000000+00:00'
draft: false
slug: la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant
translationKey: cellar-dehumidifier
cover: cover.jpg
showHero: true
keyfigure: '−4 punti ogni notte, tornati nel pomeriggio'
description: "La mia cantina sta intorno al 90 % di umidità relativa tutto l'anno. Un piccolo deumidificatore su una presa smart doveva funzionare con il surplus solare, e d'inverno il surplus quasi non c'è, quindi non partiva quasi mai. Gli ho dato una seconda vita di notte in fascia ridotta, con protezioni per il serbatoio pieno e per i riavvii. Una settimana dopo i dati sono chiari: toglie quattro punti ogni notte, e la cantina se li riprende entro il pomeriggio. Perché lo pubblico lo stesso, e una ricetta per il vostro assistente IA."
summary: "Due trigger per un deumidificatore: un indicatore di surplus solare con isteresi (300 W immessi per 5 minuti per accendersi, 300 W prelevati per 10 minuti per spegnersi), e un ciclo notturno in fascia ridotta, fino a quattro ore, quando la cantina supera l'85 %. Si ferma alla fine della fascia, alla durata massima, all'obiettivo raggiunto o quando la presa non assorbe più niente (serbatoio pieno). Una settimana di dati ora per ora: dal 92 % all'88 % ogni notte, di nuovo al 91,5 % nel pomeriggio, per circa 0,7 kWh a notte. Cosa dice della cantina."
projects:
- home-energy
---

La mia cantina è di 50-60 m², mezza interrata, con un'apertura sul vespaio che corre sotto tutta la casa e qualche finestrella su bocche di lupo che raccolgono la pioggia. Sta intorno al **90 % di umidità relativa, tutto l'anno**, e gli attrezzi che ci tengo arrugginiscono.

Là sotto c'è un piccolo deumidificatore, su una presa smart Zigbee. Assorbe circa 217 W quando gira.

## L'automazione che non partiva (quasi) mai

La prima automazione era la più ovvia: far girare il deumidificatore con l'elettricità gratis. Quando i pannelli solari immettono più di quanto consuma la casa e la cantina supera il 90 %, lo si accende; quando il surplus finisce, lo si spegne.

D'estate funziona. D'inverno il surplus quasi non c'è, quindi **non parte quasi mai**. La cantina è passata dall'89 % di ottobre al 93-94 % della seconda metà di novembre.

## Un indicatore di surplus che non lampeggia

Prima di arrivare all'inverno, una parte dell'automazione estiva vale la pena tenerla, perché molti altri carichi possono usarla: l'indicatore di surplus.

Un "immissione > 0" ingenuo cambia stato ogni volta che parte un bollitore. Quindi l'indicatore ha un'**isteresi**, sulla lettura di rete del contatore stesso:

*   **spento → acceso**: la casa immette almeno 300 W per 5 minuti;
*   **acceso → spento**: la casa preleva almeno 300 W per 10 minuti;
*   in mezzo (piccola immissione, piccolo prelievo), mantiene il suo stato.

La soglia di spegnimento è un prelievo, apposta: il carico che accende (il deumidificatore, 217 W) mangia parte del surplus, e non deve spegnersi da solo per questo. E un contatore che non risponde più rende l'indicatore non disponibile, mai "surplus": una prima versione leggeva un valore morto come 0, decideva che 0 ≥ 0, e accendeva dei carichi.

## Il ciclo notturno

L'inverno chiedeva un secondo trigger. L'elettricità costa meno di notte in fascia ridotta, quindi il deumidificatore ora gira anche lì:

*   **Partenza** all'inizio della fascia ridotta notturna, se la cantina supera l'**85 %** (regolabile) e la presa è spenta. Se è già accesa (qualcuno, o l'automazione solare, la fa girare), non è nostra e non la tocchiamo.
*   **Arresto** al primo tra: la fine della fascia, il contatore che esce dalla fascia ridotta, **quattro ore** (regolabile), la cantina all'80 % (5 punti sotto la partenza), oppure **una presa che assorbe meno di 10 W per 10 minuti** mentre è accesa.

L'ultimo caso è il serbatoio pieno. Il deumidificatore si ferma da solo quando il serbatoio è pieno, e la presa lo vede: accesa, ma non assorbe niente. Parte un avviso, e nessun nuovo tentativo quella notte.

Due protezioni vengono dai riavvii (Home Assistant qui si riavvia una ventina di volte a settimana):

*   solo il ciclo notturno spegne quello che ha acceso lui, grazie a un flag che sopravvive ai riavvii;
*   ogni 15 minuti e all'avvio, una rete di sicurezza confronta il flag con la fine della fascia e la durata massima, calcolate dall'ora di partenza. Un trigger perso durante un riavvio non può lasciare il deumidificatore acceso tutto il giorno.

Il package viene riprodotto nell'immagine di Home Assistant di produzione con una presa finta e sensori finti: **48 verifiche**, tra cui il serbatoio pieno, un riavvio a metà ciclo, l'automazione solare che tocca la presa durante il nostro ciclo, e un sensore di umidità che sparisce.

{{< dav file="cellar-dehumidifier-flow" caption="Due trigger, una presa e quattro modi di fermarsi. L'animazione parte da sola; aprite il player per andare un passo alla volta." >}}

## Una settimana di dati

Il ciclo notturno è partito nella notte tra il 29 e il 30 novembre. Da allora ha girato **ogni notte, dall'1:24 alle 5:24**: quattro ore, il massimo. Non ha mai raggiunto l'obiettivo dell'80 %, e il serbatoio non si è mai riempito.

Ecco due giornate tipo, ora per ora:

{{< chart >}}
type: 'line',
data: {
  labels: ["4 00h", "4 01h", "4 02h", "4 03h", "4 04h", "4 05h", "4 06h", "4 07h", "4 08h", "4 09h", "4 10h", "4 11h", "4 12h", "4 13h", "4 14h", "4 15h", "4 16h", "4 17h", "4 18h", "4 19h", "4 20h", "4 21h", "4 22h", "4 23h", "5 00h", "5 01h", "5 02h", "5 03h", "5 04h", "5 05h", "5 06h", "5 07h", "5 08h", "5 09h", "5 10h", "5 11h", "5 12h", "5 13h", "5 14h", "5 15h", "5 16h", "5 17h", "5 18h", "5 19h", "5 20h", "5 21h", "5 22h", "5 23h"],
  datasets: [
    { label: "Umidità della cantina (%)", data: [92.2, 91.9, 90.0, 89.1, 88.4, 88.0, 89.4, 90.1, 90.5, 90.9, 90.9, 89.4, 90.4, 90.3, 90.8, 91.3, 91.5, 91.7, 91.8, 91.8, 91.9, 91.9, 91.9, 92.0, 92.0, 91.7, 89.9, 88.9, 88.1, 87.8, 89.0, 89.8, 90.2, 90.5, 90.8, 91.0, 91.2, 91.3, 91.5, 91.5, 91.5, 91.5, 91.5, 91.5, 91.5, 91.6, 91.7, 91.7], borderColor: '#2b46d6', backgroundColor: '#2b46d6', pointRadius: 0, borderWidth: 2, tension: 0.3 },
    { label: "Ciclo notturno in funzione", data: [null, 86, 86, 86, 86, 86, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 86, 86, 86, 86, 86, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], borderColor: '#e4002b', backgroundColor: '#e4002b', pointRadius: 0, borderWidth: 6 }
  ]
},
options: {
  scales: { x: { ticks: { maxTicksLimit: 12 } }, y: { suggestedMin: 85, suggestedMax: 93 } },
  plugins: { legend: { labels: { usePointStyle: true } } }
}
{{< /chart >}}

La forma è la stessa ogni giorno:

| | |
|---|---|
| Prima del ciclo (mezzanotte) | circa 92 % |
| Fine del ciclo (ore 5) | circa 88 % |
| Metà pomeriggio | di nuovo al 91,5 % |
| Energia | circa 0,7 kWh a notte, più o meno 0,11 € al prezzo della fascia ridotta |

**Il deumidificatore vince ogni notte. La cantina vince ogni giorno.** In otto ore, i quattro punti sono tornati.

La media settimanale si è mossa un po' (91,2 % la settimana prima, 90,0 % la prima settimana con il ciclo, 88,4 % l'ultimo giorno), ma è cambiato anche il meteo, e le settimane precedenti salivano e scendevano di due punti da sole. Non lo chiamerei un risultato.

## Cosa dicono i dati della cantina

Questa curva è la cosa più utile che l'automazione abbia prodotto, e non parla del deumidificatore.

Una cantina che si asciuga di quattro punti in quattro ore e se li riprende in otto è una cantina dove **l'umidità entra più in fretta di quanto una macchina da 217 W riesca a toglierla**. Il vespaio, le bocche di lupo senza scarico, i muri contro terra: l'acqua arriva da qualche parte, sempre. Un deumidificatore più grosso sposterebbe la linea, non la causa.

Quindi i prossimi passi non sono in Home Assistant. Sono uno scarico per le bocche di lupo, l'apertura del vespaio, e i muri. Il lavoro di Home Assistant sarà misurare se ognuno di questi cambia la curva del pomeriggio. È la parte che gli affido.

## La ricetta per il vostro assistente

La vostra cantina, il vostro deumidificatore e la vostra tariffa non sono i miei. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant. Gli chiede di misurare prima e dopo, e di dirvi onestamente se la macchina sta vincendo.

{{< ai-prompt >}}

Due consigli. Guardate la curva ora per ora, non la media del giorno: la media nasconde sia l'effetto sia la risalita. E se l'umidità torna in poche ore ogni giorno, smettete di comprare macchine più grosse e andate a cercare l'acqua.

## Come è stato fatto

Il ciclo notturno è stato scritto in una sessione di Claude Code sul repository della mia configurazione di Home Assistant: il package, la rete di sicurezza e il test di replay, lasciando l'automazione estiva così com'era. Questo articolo è stato scritto da un'altra sessione, che ha riletto una settimana di umidità ora per ora e l'energia della presa per tirare fuori i numeri qui sopra. La mia parte: la cantina stessa, e la lista di cosa sistemare dopo.
