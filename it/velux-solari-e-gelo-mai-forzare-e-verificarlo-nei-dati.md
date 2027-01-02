---
title: "Tapparelle Velux solari e gelo: mai forzare, chiudere prima, aprire dopo"
url: https://blog.mornati.net/it/velux-solari-e-gelo-mai-forzare-e-verificarlo-nei-dati/
author: Marco Mornati
date: 2026-12-03
language: it
description: "Una sera di novembre, tre delle mie tapparelle Velux solari si sono rifiutate di chiudersi: le guide erano gelate. Velux dice di non forzare mai. Home Assistant non vede il blocco, quindi gli ho insegnato a riconoscerlo, a chiudere prima del gelo e ad aprire dopo. Cinque giorni di dati veri, cosa funziona, cosa non funziona ancora, e una ricetta da dare al vostro assistente IA per fare la stessa cosa a casa vostra."
tags: ["home-assistant","velux","cover","frost","automation","homekit","ai","prompt"]
translations:
  en: https://blog.mornati.net/velux-solar-shutters-and-frost-never-force-and-check-it-in-the-data.md
  fr: https://blog.mornati.net/fr/velux-solaires-et-gel-ne-jamais-forcer-et-le-verifier-dans-les-donnees.md
---

# Tapparelle Velux solari e gelo: mai forzare, chiudere prima, aprire dopo

La sera del 23 novembre, alle 20:42, la casa ha chiuso le tapparelle delle camere come ogni sera. Sul tetto c'erano −1,2 °C. **Una tapparella si è chiusa. Le altre tre hanno fatto venticinque secondi di rumore, poi sono tornate esattamente dov'erano: tutte aperte.**

Ho fatto quello che fanno tutti. Ho riprovato. Quattro volte, tra le 20:44 e le 21:00. Altri quattro rifiuti.

Era la cosa peggiore da fare.

## Cosa dice Velux

Le mie cinque finestre da tetto hanno tapparelle solari Velux (la gamma SSL): un piccolo pannello, una batteria, un motore, nessun filo. Sono comandate dal gateway VELUX ACTIVE, che Home Assistant vede attraverso HomeKit.

Sul gelo il costruttore è chiaro, e il suo manuale pure:

*   dopo un periodo umido (pioggia, nebbia, o semplicemente l'aria di una camera che si arieggia), **la condensa si deposita sulle guide e sulle lamelle, poi gela**;
*   il motore ha una **protezione da sovraccarico**: se sente una resistenza anomala, si ferma per non rovinare il meccanismo ([manuale della tapparella SSL](https://www.bauhaus.ch/product-documents/velux_ssl_fr.pdf), in francese);
*   non bisogna **mai forzare**, e bisogna aspettare il disgelo. L'assistenza Velux consiglia al massimo di socchiudere la finestra, così il calore della stanza aiuta un po'.

Il ghiaccio può essere nelle guide e nel cassonetto senza che si veda da fuori. E secondo la scheda di un rivenditore, il motore resta bloccato una decina di minuti dopo un rifiuto: i miei quattro tentativi non avevano nessuna possibilità, hanno solo affaticato il meccanismo.

La batteria non c'entrava niente. Le tapparelle si erano mosse normalmente dopo diversi giorni grigi, e si sono rifiutate tutte proprio la prima sera di gelo.

## Cosa Home Assistant non vede

L'app Velux mostra «bloccato». Home Assistant, invece, non riceve niente. Ho verificato cosa pubblica il gateway in HomeKit per ogni tapparella: la posizione richiesta, la posizione attuale e lo stato del movimento. Nessun guasto, nessun ostacolo rilevato.

Ma il rifiuto lascia una **firma molto netta** nello storico:

| | Chiusura vera | Rifiuto |
|---|---|---|
| Stato | `closing` → `closed` | `closing` → `open` |
| Posizione | 100 → 34 → 0 | 100 → 100 |
| Durata | 13 secondi | da 20 a 60 secondi |

Una tapparella che parte, poi torna dov'era senza essersi mossa di più del 10 %, è una tapparella bloccata. Il rilevatore è tutto qui. Rieseguito su dieci giorni di storico, ha ritrovato i 7 rifiuti del 23 novembre senza un solo falso allarme sugli altri 55 movimenti.

## Tre regole

**1. Chiudere prima del gelo, una sola volta.** Appena fuori è buio (non si perde nessuna luce), se il gelo sta arrivando: 2 °C o meno, oppure 5 °C o meno con una minima prevista a 0 °C nella notte. Un comando, una volta per sera, e poi basta.

**2. Rimandare l'apertura del mattino.** Alle 7:15, nei giorni di scuola, gela ancora. L'apertura non viene inviata, viene messa in attesa. Parte una sola volta, più tardi, quando ci sono più di 1 °C, oppure già a 0 °C se è uscito il sole. Alle 15:00, se non è stato possibile fare niente, l'attesa viene abbandonata e ricevo un messaggio: le tapparelle restano chiuse.

**3. Non rilanciare mai.** Ogni movimento viene osservato. Un rifiuto fa scattare un avviso («gelo probabile, non riprovare»), e la tapparella viene segnata come bloccata per 12 ore: nessuna automazione le manderà un comando. Se qualcuno la rilancia a mano entro dieci minuti, un secondo messaggio ricorda perché è meglio aspettare.

E l'umidità? Fisicamente conta: senza acqua, niente ghiaccio. Ma da me, a novembre, è tra l'85 e il 96 % **tutte le sere**, comprese quelle in cui tutto si chiude senza problemi. Non distingue niente. Viene quindi annotata a ogni movimento, insieme al punto di rugiada, ma non fa parte della regola. A decidere è la temperatura.

## Cinque giorni di dati veri

| | Temperatura esterna (°C) | Chiusura riuscita | Apertura riuscita | Rifiuto (tapparella bloccata) |
|---|---:|---:|---:|---:|
| 23 11h | 2.8 |  |  |  |
| 23 12h | 4.1 |  |  |  |
| 23 13h | 5 |  |  |  |
| 23 14h | 5.8 |  |  |  |
| 23 15h | 4.6 |  |  |  |
| 23 16h | 3 |  |  |  |
| 23 17h | 1.4 |  |  |  |
| 23 18h | 0.2 |  |  |  |
| 23 19h | -0.5 |  |  |  |
| 23 20h | -1.2 |  |  | -1.2 |
| 23 21h | -1.5 |  |  |  |
| 23 22h | -1.8 |  |  |  |
| 23 23h | -1.9 |  |  |  |
| 24 00h | -2.4 |  |  |  |
| 24 01h | -2.6 |  |  |  |
| 24 02h | -2.7 |  |  |  |
| 24 03h | -2.9 |  |  |  |
| 24 04h | -2.9 |  |  |  |
| 24 05h | -3.1 |  |  |  |
| 24 06h | -3.1 |  |  |  |
| 24 07h | -2.9 |  |  |  |
| 24 08h | -2.9 |  |  |  |
| 24 09h | -2.5 |  |  |  |
| 24 10h | -0.9 |  |  |  |
| 24 11h | 0.8 |  |  |  |
| 24 12h | 2.4 |  |  |  |
| 24 13h | 3.9 |  |  |  |
| 24 14h | 5.2 |  |  |  |
| 24 15h | 4.3 |  |  |  |
| 24 16h | 2.9 |  |  |  |
| 24 17h | 1.7 | 2 |  |  |
| 24 18h | 1 |  |  |  |
| 24 19h | 0.5 |  |  |  |
| 24 20h | 0.1 |  |  |  |
| 24 21h | -0.3 |  |  |  |
| 24 22h | -0.7 |  |  |  |
| 24 23h | -0.9 |  |  |  |
| 25 00h | -1 |  |  |  |
| 25 01h | -1.1 |  |  |  |
| 25 02h | -1.1 |  |  |  |
| 25 03h | -1.2 |  |  |  |
| 25 04h | -1.5 |  |  |  |
| 25 05h | -1.8 |  |  |  |
| 25 06h | -1.7 |  |  |  |
| 25 07h | -1.8 |  |  |  |
| 25 08h | -1.6 |  |  |  |
| 25 09h | -1.6 |  |  |  |
| 25 10h | -0.5 |  |  |  |
| 25 11h | 1.4 |  | 0.4 |  |
| 25 12h | 1.9 |  |  |  |
| 25 13h | 1.6 |  |  |  |
| 25 14h | 1.4 |  |  |  |
| 25 15h | 1.5 |  |  |  |
| 25 16h | 1.3 | 1.2 |  |  |
| 25 17h | 1.1 |  |  |  |
| 25 18h | 1.1 |  |  |  |
| 25 19h | 1.1 |  |  |  |
| 25 20h | 1.4 |  |  |  |
| 25 21h | 1.3 |  |  |  |
| 25 22h | 1.4 |  |  |  |
| 25 23h | 1.3 |  |  |  |
| 26 00h | 1.2 |  |  |  |
| 26 01h | 1 |  |  |  |
| 26 02h | 0.8 |  |  |  |
| 26 03h | 0.6 |  |  |  |
| 26 04h | -0.3 |  |  |  |
| 26 05h | -1.1 |  |  |  |
| 26 06h | -1.6 |  |  |  |
| 26 07h | -1.9 |  |  |  |
| 26 08h | -2.2 |  |  |  |
| 26 09h | -2.3 |  |  |  |
| 26 10h | -1.1 |  |  |  |
| 26 11h | 0.2 |  | 0.1 | 0.1 |
| 26 12h | 1.3 |  |  |  |
| 26 13h | 2.3 |  |  |  |
| 26 14h | 3 |  |  |  |
| 26 15h | 1.9 |  |  |  |
| 26 16h | 0.3 |  |  |  |
| 26 17h | -0.9 | -0.5 |  |  |
| 26 18h | -1.4 |  |  |  |
| 26 19h | -1.7 |  |  |  |
| 26 20h | -2.2 |  |  |  |
| 26 21h | -2.7 |  |  |  |
| 26 22h | -3.1 |  |  |  |
| 26 23h | -2.6 |  |  |  |
| 27 00h | -1.8 |  |  |  |
| 27 01h | -1.2 |  |  |  |
| 27 02h | -1 |  |  |  |
| 27 03h | -0.9 |  |  |  |
| 27 04h | -0.9 |  |  |  |
| 27 05h | -2.3 |  |  |  |
| 27 06h | -3.2 |  |  |  |
| 27 07h | -3.7 |  |  |  |
| 27 08h | -4 |  |  |  |
| 27 09h | -4 |  |  |  |
| 27 10h | -1.8 |  |  |  |
| 27 11h | 0.7 |  | 0.1 | 0.1 |
| 27 12h | 2.6 |  |  |  |
| 27 13h | 3.8 |  |  |  |
| 27 14h | 4.5 |  |  |  |
| 27 15h | 3.3 |  |  |  |
| 27 16h | 1.6 |  |  |  |
| 27 17h |  | 0.9 |  |  |
| 27 18h | -1.4 |  |  |  |
| 27 19h | -1.6 |  |  |  |
| 27 20h | -1.8 |  |  |  |
| 27 21h | -2.2 |  |  |  |
| 27 22h | -2.9 |  |  |  |
| 27 23h | -3.1 |  |  |  |
| 28 00h | -2.6 |  |  |  |
| 28 01h | -2.2 |  |  |  |
| 28 02h | -2.1 |  |  |  |
| 28 03h | -2.3 |  |  |  |
| 28 04h | -2.4 |  |  |  |
| 28 05h | -3.2 |  |  |  |
| 28 06h | -3.2 |  |  |  |
| 28 07h | -3 |  |  |  |
| 28 08h | -2.8 |  |  |  |
| 28 09h | -2.4 |  | -2.5 | -2.5 |


| | Quando | Fuori | Risultato |
|---|---|---|---|
| 23 nov., chiusura abituale | 20:42 | −1,2 °C | **3 tapparelle su 4 si rifiutano**, poi 4 tentativi rifiutati |
| Dal 24 al 27 nov., chiusura prima del gelo | dalle 16:50 alle 17:10 | da −0,5 a 2,0 °C | **17 chiusure, 0 rifiuti** |
| Dal 24 al 27 nov., apertura rimandata | dalle 11:00 alle 11:20 | da 0,0 a 0,4 °C | 14 aperture, **2 rifiuti** |
| 28 nov., apertura a mano | 9:23 | −2,5 °C | 4 aperture, **1 rifiuto** |

La sera il problema è sparito. Eppure le notti sono scese fino a −4,5 °C, ma le tapparelle erano già giù da ore.

Il mattino è meno netto, ed è la parte interessante.

## La mattina del 28 novembre

Sabato, niente scuola, niente apertura automatica alle 7:15. Alle 9:23 qualcuno apre le cinque tapparelle a mano. Ci sono −2,5 °C. Secondo la mia regola, è troppo presto di tre gradi e mezzo.

**Quattro tapparelle si aprono senza fare storie. La quinta si rifiuta.** L'avviso arriva entro un minuto, nessuno la rilancia, è rimasta chiusa.

Messo accanto ai due rifiuti della settimana, comincia a delinearsi qualcosa:

*   le due aperture rifiutate all'automazione sono avvenute a **0,1 °C**, appena sopra la mia soglia «sole»;
*   i **tre rifiuti in apertura vengono dalle stesse due tapparelle**, quelle della falda nord-nord-est, dal lato opposto ai pannelli solari. Al mattino non vedono il sole;
*   le tapparelle della falda soleggiata, invece, si sono aperte a −2,5 °C.

La mia regola tratta le cinque tapparelle allo stesso modo, con un sensore di luce messo dal lato del sole. Per la falda nord non dice niente. La temperatura dell'aria non basta: quello che conta è cosa ha ricevuto il tetto.

## La data che dice dove cercare

La cosa che preferisco di questa automazione non è la regola. È il registro.

Ogni movimento di una tapparella produce un evento datato: quale tapparella, in che verso, riuscito o rifiutato, la temperatura, l'umidità, il punto di rugiada. **Quando una tapparella si blocca, non ho un vago ricordo («mi pare che si sia inceppata questa settimana»), ho una data e un'ora.** E con una data si sa esattamente dove andare a guardare nello storico: la luce in quel momento, la temperatura un'ora prima, cosa hanno fatto le altre tapparelle nello stesso secondo.

È così che sono venuti fuori i tre punti del paragrafo precedente: non ragionandoci sopra, ma rileggendo cinque giorni di eventi. Ed è questo che permette di correggere gli script sulla base dei fatti. Le prossime modifiche sono già in corso: una soglia di apertura più prudente, una condizione diversa per la falda nord, e una domanda su cui non ho ancora deciso (serve un secondo tentativo, uno solo, molto più tardi, per una tapparella rimasta chiusa?).

Questo registro serve anche a [Jev, il modello decisionale](https://blog.mornati.net/it/jev-home-assistant-un-modello-decisionale-per-le-mie-automazioni/) che interrogo in parallelo alle mie regole. Per ora osserva soltanto: con una sola sera di incidente in memoria, non può saperne più della regola. Ne riparleremo a fine inverno.

## Perché non pubblico più il mio YAML

Per anni ho incollato il codice delle mie automazioni negli articoli, [come per le tapparelle e il caldo](https://blog.mornati.net/it/tapparelle-e-temperatura-con-home-assistant-3-anni-dopo/). Non lo faccio più, e questa automazione mostra bene perché: 470 righe, piene di nomi di entità che esistono solo a casa mia, di soglie regolate per il mio tetto, di un sensore di luce che guarda la mia terrazza. Copiarvele non vi farebbe fare un passo avanti. Bisognerebbe riscrivere tutto.

Quello che si porta da una casa all'altra non è il codice. Sono **l'intenzione, le regole, i paletti e i casi andati male**. E oggi un assistente IA sa scrivere molto bene un'automazione Home Assistant partendo da lì, soprattutto se può guardare i vostri dispositivi.

Ecco quindi la ricetta di questo articolo. Datela al vostro assistente (Claude, ChatGPT, quello che usate), meglio se collegato al vostro Home Assistant. Gli chiede di partire dalle vostre tapparelle e dai vostri sensori, non dai miei, e contiene i miei casi reali come test.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: tapparelle da tetto motorizzate e gelo (Home Assistant)
Fonte: https://blog.mornati.net/it/velux-solari-e-gelo-mai-forzare-e-verificarlo-nei-dati/

Mi aiuterai a creare questa automazione nel MIO Home Assistant. Non copiare il codice di qualcun altro: parti dai miei dispositivi.

PRIMA DI SCRIVERE QUALSIASI COSA
1. Elenca le mie tapparelle da tetto (entità cover) e dimmi cosa espongono: posizione, stati opening/closing, un eventuale attributo di ostacolo o di guasto.
2. Trova le mie fonti per: la temperatura esterna, la previsione meteo ora per ora, la luce esterna (sensore di luminosità, altrimenti l'altezza del sole).
3. Guarda quali automazioni aprono o chiudono già queste tapparelle, e a che ora.
4. Fammi le domande utili, poi aspetta le mie risposte: orientamento di ogni tapparella (quale falda vede il sole al mattino), stanze interessate, ora in cui si può chiudere senza dare fastidio, come voglio essere avvisato.
Se non hai accesso al mio Home Assistant, chiedimi queste informazioni invece di supporle.

IL PROBLEMA
Quando l'umidità gela nelle guide, il motore della tapparella si rifiuta di muoversi (protezione da sovraccarico). Il costruttore dice di non forzare mai e di aspettare il disgelo. Riprovare non serve a niente e affatica il meccanismo.

COSA VOGLIO
A. Rilevare un rifiuto. Firma osservata: la tapparella passa a closing (o opening), poi torna al suo stato di partenza in meno di un minuto, con una posizione che si è mossa di meno del 10 %. Verifica questa firma nel MIO storico prima di fidarti. Una tapparella diventata non disponibile durante il movimento non è un rifiuto.
B. Chiudere prima del gelo. Quando fuori è buio e il gelo sta arrivando, chiudere le tapparelle ancora aperte, un solo comando, una sola volta per sera.
C. Rimandare l'apertura del mattino. Se gela all'ora prevista, non inviare il comando: metterlo in attesa e inviarlo una sola volta quando le condizioni sono buone. Superata un'ora limite, abbandonare e avvisarmi.
D. Tenere un registro. Ogni movimento: data e ora, tapparella, verso, riuscito o rifiutato, temperatura, umidità, punto di rugiada. Sarà questo registro a servire per correggere le soglie.

SOGLIE DI PARTENZA (da calibrare a casa mia, non darle per buone)
- Chiudere: temperatura <= 2 °C, oppure <= 5 °C con una minima prevista <= 0 °C nella notte.
- «Notte»: meno di 10 lx e sole sotto i 3° di altezza.
- Aprire: temperatura > 1 °C. Attenzione, «0 °C con il sole» si è rivelato troppo al limite.
- Tapparella rifiutata: considerata bloccata per 12 h, esclusa da tutti i comandi automatici.
- Abbandono dell'apertura in attesa: 15:00.
Tratta ogni falda separatamente: una tapparella all'ombra al mattino sgela molto più tardi di una tapparella al sole.

PALETTI (non negoziabili)
- Un comando per decisione. Mai un ciclo di tentativi ripetuti, da nessuna parte.
- Sensore di temperatura non disponibile o sconosciuto: non fare niente.
- Non bloccare mai un comando manuale. Se qualcuno rilancia una tapparella meno di 10 minuti dopo un rifiuto, inviare un promemoria, niente di più.
- Un blocco deve scadere da solo: una tapparella bloccata in chiusura resta aperta, e nessun movimento verrà a cancellarlo.

CASI DI TEST (fatti reali, novembre 2026)
1. 17:15, notte già calata, 1,6 °C, 85 % di umidità, minima prevista sotto 0 °C -> deve chiudere. (Senza la regola, la chiusura delle 20:42 a −1,2 °C è stata rifiutata da 3 tapparelle su 4.)
2. Tapparella al 100 %, passa a closing, torna a open al 100 % dopo 25 s -> rifiuto rilevato, avviso, nessun nuovo tentativo.
3. Tapparella 100 -> 34 -> 0 in 13 s -> movimento normale, nessun avviso.
4. 7:15, −3 °C -> apertura messa in attesa, nessun comando inviato.
5. 11:10, 0,1 °C, sole: 4 tapparelle si aprono, quella della falda nord si rifiuta -> la soglia di apertura di questa falda deve essere più prudente.
6. 15:00, pomeriggio luminoso, 1,5 °C -> non chiude (è giorno).
7. Sera a 9 °C, nessun gelo previsto -> nessuna azione.
8. Tre tapparelle si rifiutano nello stesso secondo -> tutte e tre vengono segnate come bloccate, nessuna viene dimenticata.

METODO
Proponimi prima un piano breve e le tue domande. Poi scrivi l'automazione con le mie entità, spiega ogni soglia e mostrami come testarla sul mio storico prima di attivarla. Comincia dal rilevatore e dal registro da soli (non inviano nessun comando), e aggiungi le chiusure e le aperture automatiche solo dopo.
~~~~~


Due consigli. Lasciate che l'assistente vi faccia le sue domande prima di scrivere qualsiasi cosa: è lì che il vostro impianto entra nell'automazione. E tenete il registro: sarà lui a dirvi, tra tre settimane, quale soglia era sbagliata.

## Come è stato fatto

L'automazione è stata progettata la sera stessa del 23 novembre, in una sessione Claude Code sul repository della mia configurazione Home Assistant: lettura dello storico dei dieci giorni precedenti, ricerca di cosa dice Velux, un piano con quattro domande per me, poi il codice e un test che riesegue gli stati reali. Questo articolo è stato scritto cinque giorni dopo, in un'altra sessione, che ha riletto lo storico di produzione (gli eventi di ogni movimento, le temperature ora per ora) per ricavarne i numeri qui sopra. È questa rilettura che ha fatto emergere la falda nord, e una terza sessione sta ora correggendo le regole. La mia parte: i tentativi inutili della prima sera, le risposte alle domande e l'orientamento del tetto.
