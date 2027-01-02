---
title: "La mia cantina umida vince ogni giorno: un deumidificatore, il surplus solare e la notte in fascia ridotta"
url: https://blog.mornati.net/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant/
author: Marco Mornati
date: 2026-12-11
language: it
description: "La mia cantina sta intorno al 90 % di umidità relativa tutto l'anno. Un piccolo deumidificatore su una presa smart doveva funzionare con il surplus solare, e d'inverno il surplus quasi non c'è, quindi non partiva quasi mai. Gli ho dato una seconda vita di notte in fascia ridotta, con protezioni per un apparecchio che si ferma da solo e per i riavvii. Una settimana dopo i dati sono chiari: toglie quattro punti ogni notte, e la cantina se li riprende entro il pomeriggio. Perché lo pubblico lo stesso, e una ricetta per il vostro assistente IA."
tags: ["home-assistant","humidity","dehumidifier","solar","off-peak","automation","ai","prompt"]
translations:
  en: https://blog.mornati.net/my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant.md
  fr: https://blog.mornati.net/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant.md
---

# La mia cantina umida vince ogni giorno: un deumidificatore, il surplus solare e la notte in fascia ridotta

La mia cantina è di 50-60 m², mezza interrata, con un'apertura sul vespaio che corre sotto tutta la casa e qualche finestrella su bocche di lupo che raccolgono la pioggia. Sta intorno al **90 % di umidità relativa, tutto l'anno**, e gli attrezzi che ci tengo arrugginiscono.

Là sotto c'è un piccolo deumidificatore, su una presa smart Zigbee. Assorbe circa 217 W quando gira, e non ha un serbatoio da svuotare: l'acqua va direttamente nello scarico.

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

L'ultimo caso è una rete di sicurezza. Molti deumidificatori si fermano da soli quando il serbatoio è pieno, e la presa lo vede: accesa, ma non assorbe niente. Il mio scarica direttamente, quindi il serbatoio pieno non può succedere, ma il controllo resta, perché il serbatoio non è l'unico modo di fermarsi: un guasto, il suo interruttore, o un blackout dopo il quale non riparte sembrano esattamente la stessa cosa vista dalla presa. Un avviso, e nessun nuovo tentativo quella notte: un deumidificatore che "gira" quattro ore a 2 W è peggio di uno che si sa spento.

Due protezioni vengono dai riavvii (Home Assistant qui si riavvia una ventina di volte a settimana):

*   solo il ciclo notturno spegne quello che ha acceso lui, grazie a un flag che sopravvive ai riavvii;
*   ogni 15 minuti e all'avvio, una rete di sicurezza confronta il flag con la fine della fascia e la durata massima, calcolate dall'ora di partenza. Un trigger perso durante un riavvio non può lasciare il deumidificatore acceso tutto il giorno.

Il package viene riprodotto nell'immagine di Home Assistant di produzione con una presa finta e sensori finti: **48 verifiche**, tra cui un apparecchio che smette di assorbire, un riavvio a metà ciclo, l'automazione solare che tocca la presa durante il nostro ciclo, e un sensore di umidità che sparisce.

![Due trigger, una presa e quattro modi di fermarsi. L'animazione parte da sola; aprite il player per andare un passo alla volta.](https://blog.mornati.net/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant/cellar-dehumidifier-flow.svg)

## Una settimana di dati

Il ciclo notturno è partito nella notte tra il 29 e il 30 novembre. Da allora ha girato **ogni notte, dall'1:24 alle 5:24**: quattro ore, il massimo. Non ha mai raggiunto l'obiettivo dell'80 %, e non si è mai fermato da solo.

Ecco due giornate tipo, ora per ora:

| | Umidità della cantina (%) | Ciclo notturno in funzione |
|---|---:|---:|
| 4 dic 00h | 92.2 |  |
| 4 dic 01h | 91.9 | 86 |
| 4 dic 02h | 90 | 86 |
| 4 dic 03h | 89.1 | 86 |
| 4 dic 04h | 88.4 | 86 |
| 4 dic 05h | 88 | 86 |
| 4 dic 06h | 89.4 |  |
| 4 dic 07h | 90.1 |  |
| 4 dic 08h | 90.5 |  |
| 4 dic 09h | 90.9 |  |
| 4 dic 10h | 90.9 |  |
| 4 dic 11h | 89.4 |  |
| 4 dic 12h | 90.4 |  |
| 4 dic 13h | 90.3 |  |
| 4 dic 14h | 90.8 |  |
| 4 dic 15h | 91.3 |  |
| 4 dic 16h | 91.5 |  |
| 4 dic 17h | 91.7 |  |
| 4 dic 18h | 91.8 |  |
| 4 dic 19h | 91.8 |  |
| 4 dic 20h | 91.9 |  |
| 4 dic 21h | 91.9 |  |
| 4 dic 22h | 91.9 |  |
| 4 dic 23h | 92 |  |
| 5 dic 00h | 92 |  |
| 5 dic 01h | 91.7 | 86 |
| 5 dic 02h | 89.9 | 86 |
| 5 dic 03h | 88.9 | 86 |
| 5 dic 04h | 88.1 | 86 |
| 5 dic 05h | 87.8 | 86 |
| 5 dic 06h | 89 |  |
| 5 dic 07h | 89.8 |  |
| 5 dic 08h | 90.2 |  |
| 5 dic 09h | 90.5 |  |
| 5 dic 10h | 90.8 |  |
| 5 dic 11h | 91 |  |
| 5 dic 12h | 91.2 |  |
| 5 dic 13h | 91.3 |  |
| 5 dic 14h | 91.5 |  |
| 5 dic 15h | 91.5 |  |
| 5 dic 16h | 91.5 |  |
| 5 dic 17h | 91.5 |  |
| 5 dic 18h | 91.5 |  |
| 5 dic 19h | 91.5 |  |
| 5 dic 20h | 91.5 |  |
| 5 dic 21h | 91.6 |  |
| 5 dic 22h | 91.7 |  |
| 5 dic 23h | 91.7 |  |


La forma è la stessa ogni giorno:

| | |
|---|---|
| Prima del ciclo (mezzanotte) | circa 92 % |
| Fine del ciclo (ore 5) | circa 88 % |
| Metà pomeriggio | di nuovo al 91,5 % |
| Energia | circa 0,7 kWh a notte, più o meno 0,11 € al prezzo della fascia ridotta |

**Il deumidificatore vince ogni notte. La cantina vince ogni giorno.** Otto ore dopo il ciclo, i quattro punti sono tornati.

La media settimanale si è mossa un po' (91,2 % la settimana prima, 90,0 % la prima settimana con il ciclo, 88,4 % il 7 dicembre), ma è cambiato anche il meteo, e le settimane precedenti salivano e scendevano di due punti da sole. Non lo chiamerei un risultato.

## Cosa dicono i dati della cantina

Questa curva è la cosa più utile che l'automazione abbia prodotto, e non parla del deumidificatore.

Una cantina che si asciuga di quattro punti in quattro ore e se li riprende in otto è una cantina dove **l'umidità entra più in fretta di quanto una macchina da 217 W riesca a toglierla**. Il vespaio, le bocche di lupo senza scarico, i muri contro terra: l'acqua arriva da qualche parte, sempre. Un deumidificatore più grosso sposterebbe la linea, non la causa.

Quindi i prossimi passi non sono in Home Assistant. Sono uno scarico per le bocche di lupo, l'apertura del vespaio, e i muri. Il lavoro di Home Assistant sarà misurare se ognuno di questi cambia la curva del pomeriggio. È la parte che gli affido.

## La ricetta per il vostro assistente

La vostra cantina, il vostro deumidificatore e la vostra tariffa non sono i miei. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant. Gli chiede di misurare prima e dopo, e di dirvi onestamente se la macchina sta vincendo.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: far girare un deumidificatore con il surplus solare e di notte in fascia ridotta, e misurare se vince (Home Assistant)
Fonte: https://blog.mornati.net/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant/

Mi aiuterai a costruirlo nel MIO Home Assistant. Non copiare le soglie di qualcun altro: parti dalla mia stanza, dalla mia presa e dalla mia tariffa.

PRIMA DI SCRIVERE QUALSIASI COSA
1. Trova: il o i sensori di umidità della stanza (e un secondo di riserva, se c'è), la presa del deumidificatore (interruttore, potenza, energia), la mia lettura di rete (prelievo/immissione, con la sua convenzione di segno), e come Home Assistant conosce la mia fascia ridotta (sensore di tariffa del contatore, programma, calendario).
2. Leggi la cronologia della potenza della presa: quanto assorbe quando il deumidificatore gira, e quando l'apparecchio si è fermato da solo (serbatoio pieno se ce l'ha, o il suo interruttore: la maggior parte allora non assorbe quasi niente). Chiedimi se ha un serbatoio o scarica direttamente.
3. Leggi almeno quattro settimane di umidità, ora per ora: il ciclo della giornata, le medie settimanali, e quanto in fretta risale dopo ogni passaggio del deumidificatore.
4. Elenca le automazioni che già comandano questa presa.
5. Fammi le domande utili, poi aspetta le mie risposte: l'umidità obiettivo, la durata massima accettata per notte, come voglio essere avvisato che l'apparecchio si è fermato.
Se non hai accesso al mio Home Assistant, chiedimi queste informazioni invece di supporle.

COSA VOGLIO
A. Un indicatore di surplus solare con isteresi, riutilizzabile da altri carichi: acceso quando la casa immette almeno 300 W per 5 minuti, spento quando preleva almeno 300 W per 10 minuti, invariato in mezzo. Soglie e ritardi in helper. Un contatore non disponibile rende l'indicatore non disponibile, mai "acceso".
B. Di giorno: deumidificatore acceso quando l'indicatore di surplus si accende e la stanza supera la soglia; spento quando l'indicatore si spegne.
C. Ciclo notturno: partenza all'inizio della fascia ridotta notturna se la stanza supera la soglia (85 % per cominciare) e la presa è spenta. Un flag "ciclo notturno avviato da noi" e la sua ora di partenza, entrambi in helper.
D. Arresto al primo tra: fine della fascia, tariffa che esce dalla fascia ridotta, durata massima (4 h per cominciare), stanza 5 punti sotto la soglia, oppure presa accesa ma sotto 10 W per 10 minuti (l'apparecchio si è fermato da solo: serbatoio pieno, guasto, blackout senza ripartenza; un avviso, nessun nuovo tentativo quella notte). Tieni questo controllo anche se l'apparecchio scarica direttamente..
E. Un contatore di energia giornaliero e mensile per la presa, e il suo costo al prezzo della fascia ridotta.
F. Un interruttore di pausa per il ciclo notturno.

PROTEZIONI (non negoziabili)
- Il ciclo notturno spegne solo quello che ha acceso (il suo flag). Se la presa era già accesa, non è nostra.
- Se qualcuno, o l'automazione diurna, spegne la presa durante il nostro ciclo, cancella semplicemente il nostro flag.
- Una rete di sicurezza ogni 15 minuti e all'avvio: il nostro flag acceso e la fascia finita (calcolata dall'ora di partenza, non da un trigger) o la durata massima superata -> arresto. Un trigger perso durante un riavvio non deve mai lasciarlo acceso tutto il giorno.
- Nessun valore di umidità su nessun sensore: nessuna partenza.
- L'indicatore di surplus non deve spegnersi a causa del carico che ha acceso.

CASI DI TEST (fatti reali, novembre-dicembre 2026, un deumidificatore da 217 W in una cantina di 50-60 m²)
1. 1:24, inizio della fascia notturna, cantina al 92 %, presa spenta -> partenza.
2. 5:24, quattro ore dopo, cantina all'88 % (obiettivo dell'80 % non raggiunto) -> arresto per durata massima.
3. Presa accesa, 3 W per 10 minuti -> apparecchio fermo: si spegne la presa, un avviso, nessuna nuova partenza quella notte.
4. Home Assistant si riavvia alle 5:20 e torna alle 5:40 -> la rete di sicurezza ferma il deumidificatore al primo controllo.
5. Immissione di 350 W per 4 minuti, poi il bollitore -> nessun surplus (5 minuti non raggiunti).
6. Surplus acceso, il deumidificatore parte e l'immissione scende a 100 W -> l'indicatore resta acceso (lo spegnimento richiede un prelievo di 300 W per 10 minuti).
7. Lettura di rete non disponibile -> l'indicatore è non disponibile e non si accende niente.

METODO
Dammi prima un piano breve e le tue domande. Poi scrivi le automazioni con le mie entità e spiega ogni soglia. Fallo girare una settimana, poi mostrami la curva di umidità ora per ora con i passaggi sopra, e dimmi chiaramente: quanti punti toglie durante un passaggio, e quante ore impiega la stanza a riprenderseli. Se la stanza risale entro la giornata, dillo: vuol dire che l'umidità entra più in fretta di quanto la macchina la tolga.
~~~~~


Due consigli. Guardate la curva ora per ora, non la media del giorno: la media nasconde sia l'effetto sia la risalita. E se l'umidità torna in poche ore ogni giorno, smettete di comprare macchine più grosse e andate a cercare l'acqua.

## Come è stato fatto

Il ciclo notturno è stato scritto in una sessione di Claude Code sul repository della mia configurazione di Home Assistant: il package, la rete di sicurezza e il test di replay, lasciando l'automazione estiva così com'era. Questo articolo è stato scritto da un'altra sessione, che ha riletto una settimana di umidità ora per ora e l'energia della presa per tirare fuori i numeri qui sopra. La mia parte: la cantina stessa, e la lista di cosa sistemare dopo.
