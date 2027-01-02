---
title: "Distacco dei carichi in casa: restare sotto i 18 kVA del Linky, un carico alla volta"
url: https://blog.mornati.net/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/
author: Marco Mornati
date: 2026-12-08
updated: 2026-12-24
language: it
description: "Due boiler elettrici, una pompa di calore, una wallbox, un'asciugatrice: in una sera d'inverno una casa può avvicinarsi alla potenza contrattuale, e il contatore Linky stacca tutto quando la supera. Ho chiesto a Home Assistant di staccare prima, e di staccare poco: un carico alla volta, in un ordine fisso, e di riaccenderli uno per uno. Cosa ho misurato, le regole, le trappole (riavvii, altre automazioni, contatore muto) e una ricetta da dare al vostro assistente IA per fare la stessa cosa a casa vostra."
tags: ["home-assistant","linky","load-shedding","energy","water-heater","ev-charging","automation","ai","prompt"]
translations:
  en: https://blog.mornati.net/load-shedding-keep-the-house-under-the-linky-limit.md
  fr: https://blog.mornati.net/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky.md
---

# Distacco dei carichi in casa: restare sotto i 18 kVA del Linky, un carico alla volta

Casa mia ha un contatore Linky trifase e un contratto da 18 kVA. Sulla carta è tanto. In pratica, in una sera d'inverno, la pompa di calore gira, i due boiler elettrici partono con il riscaldamento in fascia ridotta, una macchina carica in garage e qualcuno accende l'asciugatrice. **Il Linky non avvisa: quando la casa assorbe più di quanto prevede il contratto, può aprire il suo organo di interruzione, e tutta la casa si spegne.** Congelatore, rete, pompa di calore.

Preferisco non scoprire mai com'è quella serata.

La risposta classica è un dispositivo di distacco carichi: una scatola nel quadro elettrico che stacca i boiler quando la potenza sale troppo. Ho già tutto quello che gli serve. Il Linky dice a Home Assistant quanto consuma la casa, e ogni carico grosso che potrei staccare è già dietro un relè comandato da Home Assistant. Quindi il dispositivo è un'automazione.

## Cosa ho misurato prima

Prima di scrivere una sola regola, ho chiesto una settimana di letture vere (dal 22 al 29 novembre). Ne sono usciti tre fatti, e hanno orientato tutto il resto.

**Il Linky è lento.** Le sue letture (potenza apparente totale, potenza e corrente per fase) arrivano più o meno ogni 60 secondi, e le tre fasi sono sfasate di 10-40 secondi. Niente di più rapido di un minuto è visibile. È una protezione lenta: non prenderà mai un picco breve. Gestisce la serata in cui tre carichi pesanti si sovrappongono per venti minuti, non il bollitore.

**A casa mia conta il totale.** Il totale più alto della settimana: 15,5 kW. Ma alcune fasi sono andate ben oltre un terzo del contratto (6 kVA) senza che succedesse niente: una fase è rimasta tra 7,4 e 8,9 kVA per 85 minuti in piena notte. Quindi il trigger è il totale rispetto ai 18 kVA. Un limite per fase esiste, come opzione, disattivato di default.

**Dove sono i carichi.** La mappa delle fasi è stata ricostruita dalla cronologia: i boiler e la wallbox in monofase condividono la stessa fase, asciugatrice e lavatrice sono su un'altra, la pompa di calore è su tutte e tre. Questa mappa conta per l'opzione per fase: se solo una fase è oltre, vale la pena staccare solo i carichi di quella fase.

## Cosa viene staccato, e cosa mai

| Ordine | Carico | Potenza | Perché |
|---|---|---|---|
| 1 | Boiler del garage | ~2,4 kW | Accumulo termico: un'ora spento non cambia niente per la doccia |
| 2 | Boiler della cantina | ~2,9 kW | Idem |
| 3 | Wallbox (in pausa) | da 3,3 a 10 kW | Ultima risorsa: modula già la propria corrente |

Un carico è candidato solo se sta davvero assorbendo potenza in quel momento (il suo misuratore sopra 300 W e l'interruttore in posizione di marcia). Staccare un boiler già caldo non libera niente.

E la lista di cosa non viene **mai** staccato conta altrettanto:

*   **la pompa di calore**: è il carico di base, il comfort dipende da lei, e a un compressore non piace essere staccato;
*   **asciugatrice e lavatrice**: un ciclo interrotto a metà è peggio del superamento;
*   **le prese del garage** dove caricano le piccole auto: nessun interruttore verificato davanti;
*   **lo scaldasalviette**: 0,6 kW, e un'altra automazione lo riaccenderebbe comunque.

## Le regole

**Una soglia sotto il contratto.** 16,5 kVA, regolabile dalla dashboard. I 1,5 kVA di margine coprono il minuto in cui la casa è cieca.

**Due letture, mai una.** La prima lettura sopra la soglia non stacca niente: annota solo il proprio orario. Un carico viene staccato solo se una lettura successiva, più recente di almeno 30 secondi, è ancora sopra. L'orologio da solo non basta mai: un sensore che non si aggiorna più non può far scattare un distacco.

**Un carico per passo.** Dopo un distacco, almeno 90 secondi prima del successivo, così la lettura seguente mostra l'effetto del primo. Staccare tutto insieme è facile. È anche staccare cose che non serviva staccare.

**Ritorno in ordine inverso, con margine.** L'ultimo carico staccato è il primo a tornare, e solo quando la casa è rimasta sotto (soglia − potenza di quel carico − 1 kVA) per dieci minuti di fila. Il successivo aspetta altri dieci minuti. Riaccendere tutto insieme è proprio quello che potrebbe far scattare il contatore.

**Un boiler torna solo se deve ancora scaldare.** Se è stato staccato in fascia ridotta e la fascia ridotta è ancora in corso, viene riacceso. Se nel frattempo è finita, resta spento e il suo riscaldamento viene segnato "incompleto": ci penserà il recupero che esiste già (solare a mezzogiorno, ciclo notturno).

**Mai combattere.** Se qualcuno, o un'altra automazione, riaccende un carico staccato, il sistema lascia perdere: quel carico viene lasciato in pace per un'ora. Se la casa è ancora oltre, stacca il successivo della lista.

**Niente più da staccare: avvisare un umano.** Una notifica, con la lettura e i grossi consumatori misurati in quel momento, e niente di nuovo per 30 minuti.

**Nessuna lettura, nessuna decisione.** Se il Linky non risponde più, non si stacca e non si riaccende niente. I carichi già staccati restano staccati: è il lato sicuro.

![Un carico alla volta, l'ultimo torna per primo. L'animazione parte da sola; aprite il player per andare un passo alla volta.](https://blog.mornati.net/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/load-shedding-flow.svg)

E per provare le regole da soli, su una casa inventata:

*Parte interattiva, sulla pagina web: https://blog.mornati.net/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/*


## La parte difficile non era la regola

La regola qui sopra sta in poche righe. Il grosso del lavoro era altrove.

**Home Assistant si riavvia.** Da me, una ventina di volte a settimana (aggiornamenti, modifiche di configurazione). Un sistema che al riavvio dimentica cosa ha staccato lascia un boiler spento finché qualcuno non se ne accorge. Lo stato vive quindi in helper che sopravvivono al riavvio: un flag per carico ("staccato da noi") e l'ora di inizio del periodo "tranquillo". Dopo un riavvio, niente torna troppo presto e niente viene dimenticato.

**I boiler avevano già le loro automazioni.** Avvio in fascia ridotta, prolungamento solare a mezzogiorno, ciclo notturno intelligente, e un rilevatore che dice "il serbatoio è caldo" quando la potenza resta sotto 50 W per cinque minuti. Anche un boiler staccato assorbe meno di 50 W. Senza attenzione, il sistema avrebbe fatto credere alla casa che entrambi i serbatoi fossero caldi. Ognuna di queste automazioni è stata riletta, e due hanno ricevuto una condizione: finché il distacco tiene un boiler, il suo silenzio non vuol dire niente.

**Le notifiche.** Una sola notifica finché il distacco è attivo, aggiornata sul posto a ogni distacco e riaccensione, e rimossa quando tutto è tornato. Nessun nuovo push a ogni riaccensione.

## Testato prima della prima vera sera

Un distacco che scatta su un vero superamento non è qualcosa che voglio scoprire in produzione. Il package è testato nella stessa immagine di Home Assistant della casa, con i relè e la wallbox sostituiti da finti interruttori, e con le vere automazioni dei boiler accanto. Il test invia letture del Linky con orari nel passato per saltare le attese, e riavvia davvero Home Assistant nel mezzo di una riaccensione.

**79 verifiche**: una sola lettura sopra (non succede niente), un superamento che dura (un carico per passo, nell'ordine giusto), la riaccensione (l'ultimo per primo, dopo dieci minuti), il riavvio nel mezzo, niente più da staccare, il Linky non disponibile, la pausa, qualcuno che riaccende un boiler a mano, e l'opzione per fase.

## Nove giorni dal vero

Gira dal 29 novembre. **Non ha staccato niente.** La casa non è mai rimasta sopra 16,5 kVA per due letture di fila.

Non è una delusione, è l'aspetto di un'assicurazione. Ma vuol anche dire che questo articolo descrive regole testate, non ancora vissute. La prima vera sera sarà il vero test, e il registro è pronto: ogni distacco e ogni riaccensione scrivono una riga con la lettura, la soglia e il motivo. Tornerò con i numeri di quella sera.

## La ricetta per il vostro assistente

Come per [le mie tapparelle da tetto ghiacciate](https://blog.mornati.net/it/velux-solari-e-gelo-mai-forzare-e-verificarlo-nei-dati/), non pubblico il mio YAML. Sono 600 righe piene dei miei relè, delle mie fasi e delle automazioni dei miei boiler, e niente di tutto questo esiste da voi. Quello che viaggia è l'intenzione, l'ordine, le protezioni e i casi da testare.

Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant. Gli chiede di partire dal vostro contatore e dai vostri carichi, e di verificare le sue ipotesi nella vostra cronologia prima di scrivere qualsiasi cosa.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: distacco automatico dei carichi sotto la potenza contrattuale del contatore (Home Assistant)
Fonte: https://blog.mornati.net/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/

Mi aiuterai a costruire questa automazione nel MIO Home Assistant. Non copiare il codice di qualcun altro: parti dal mio contatore e dai miei dispositivi.

PRIMA DI SCRIVERE QUALSIASI COSA
1. Trova le letture del mio contatore: potenza apparente totale (VA) e, se ci sono, potenza e corrente per fase. Dimmi ogni quanto si aggiorna davvero ciascuna (guarda la cronologia, non la documentazione).
2. Trova la mia potenza contrattuale (kVA) e se il mio impianto è monofase o trifase.
3. Elenca i carichi grossi che posso comandare da Home Assistant (boiler, wallbox, stufette...): l'interruttore che comanda ciascuno, il suo misuratore di potenza, la potenza abituale e la fase su cui si trova (deducila dalla cronologia: quale fase sale quando il carico parte).
4. Elenca le automazioni che già accendono o spengono questi carichi (fasce orarie, surplus solare, rilevatori "serbatoio caldo"...).
5. Leggi almeno una settimana di cronologia: massimo del totale, massimo per fase, e se una fase è già andata oltre (potenza contrattuale / 3) senza che il contatore staccasse.
6. Fammi le domande utili, poi aspetta le mie risposte: l'ordine dei carichi, cosa non va MAI staccato, la soglia, come voglio essere avvisato.
Se non hai accesso al mio Home Assistant, chiedimi queste informazioni invece di supporle.

COSA VOGLIO
A. Una soglia sotto la potenza contrattuale (parti da 1,5 kVA sotto), regolabile da un helper.
B. Superamento = il totale sopra la soglia. Opzionale: un limite di corrente per fase, disattivato di default.
C. Due letture, mai una: la prima lettura sopra registra il proprio orario (il last_reported del sensore, non now()). Un carico viene staccato solo su una lettura successiva, più recente di almeno 30 s, ancora sopra.
D. Un carico per passo, in un ordine fisso (prima l'accumulo termico, l'auto per ultima), almeno 90 s tra due distacchi. Un carico è candidato solo se assorbe adesso (misuratore > 300 W e interruttore in posizione di marcia). Se è oltre una sola fase, sono candidati solo i carichi di quella fase.
E. Riaccensione in ordine inverso (ultimo staccato, primo riacceso), uno alla volta, quando il totale è rimasto sotto (soglia - potenza di quel carico - 1 kVA) per 10 minuti di fila. La lettura deve avere meno di 3 minuti.
F. Un boiler viene riacceso solo se il ciclo che lo aveva acceso lo farebbe ancora funzionare adesso (fascia ridotta ancora in corso, riscaldamento solare ancora attivo). Altrimenti resta spento e il riscaldamento viene segnato incompleto per il recupero già esistente.
G. Una sola notifica finché il distacco è attivo, aggiornata sul posto, rimossa quando tutto è tornato. Se non resta niente da staccare ed è ancora oltre: un avviso con la lettura e i grossi consumatori, al massimo ogni 30 minuti.
H. Una riga di registro per ogni distacco e ogni riaccensione: carico, potenza, lettura, soglia, motivo.

PROTEZIONI (non negoziabili)
- Lettura del contatore non disponibile o non numerica: non staccare niente, non riaccendere niente. I carichi già staccati restano staccati.
- Lo stato ("staccato dal sistema", l'inizio del periodo tranquillo) vive in helper che sopravvivono al riavvio. Dopo un riavvio, niente torna troppo presto e niente viene dimenticato. All'avvio, un segno di superamento più vecchio di 3 minuti viene scartato.
- Mai combattere: se una persona o un'altra automazione riaccende un carico staccato, cancella il suo flag e lascialo in pace per un'ora.
- Controlla ogni automazione esistente di questi carichi: un carico staccato non deve essere preso per un carico che ha finito (un boiler sotto 50 W perché è staccato NON è un serbatoio caldo).
- Un interruttore di pausa: finché è attivo, niente di nuovo viene staccato; quello già staccato torna con la regola normale, mai tutto insieme.
- Mai staccare: la pompa di calore, una lavatrice o un'asciugatrice a metà ciclo, un carico senza interruttore verificato.

CASI DI TEST (fatti reali, novembre 2026, trifase 18 kVA)
1. Una lettura a 16,8 kVA, la successiva a 15,9 kVA -> non si stacca niente.
2. 17,1 kVA su due letture a 60 s di distanza, entrambi i boiler accesi -> viene staccato il primo boiler della lista, e solo quello.
3. Ancora sopra 90 s dopo -> viene staccato il secondo boiler. Ancora sopra dopo -> la wallbox va in pausa.
4. Totale a 12,4 kVA per 10 minuti, ultimo staccato = un boiler da 2,9 kW, soglia 16,5 -> torna (12,4 < 16,5 - 2,9 - 1 = 12,6). L'altro aspetta altri 10 minuti.
5. Home Assistant si riavvia 4 minuti dopo l'inizio di quei 10 minuti -> niente torna troppo presto, e il conteggio non si perde.
6. Un boiler staccato alle 23 in fascia ridotta, la fascia finisce alle 6:30 prima della riaccensione -> resta spento, segnato incompleto.
7. Qualcuno riaccende a mano un boiler staccato -> il sistema lascia perdere per un'ora e stacca il carico successivo se è ancora oltre.
8. Il contatore diventa non disponibile mentre due carichi sono staccati -> non cambia niente finché non torna.
9. Una fase tra 7,4 e 8,9 kVA per 85 minuti, totale sotto la potenza contrattuale, nessun distacco del contatore -> niente da fare (nei miei dati il contatore stacca sul totale). Verificalo nella TUA cronologia prima di basarti su questo.

METODO
Dammi prima un piano breve e le tue domande. Poi scrivi l'automazione con le mie entità e spiega ogni soglia. Comincia con una prova a vuoto: le stesse regole, ma solo righe di registro ("staccherebbe X"), per una settimana. Poi mostrami come testarla con letture finte (orari nel passato per saltare le attese, e un vero riavvio nel mezzo) prima di lasciarle comandare qualcosa.
~~~~~


Due consigli. Lasciatelo misurare prima: è la settimana di cronologia a dirvi se il vostro contatore stacca sul totale o per fase, e quali carichi si sovrappongono davvero. E restate lenti: con letture ogni minuto, un sistema che vuole essere veloce non fa che staccare più del necessario.

## Come è stato fatto

Il package è stato scritto in una sessione di Claude Code sul repository della mia configurazione di Home Assistant. La sessione è partita leggendo una settimana di cronologia del Linky per stabilire i fatti qui sopra (il ritmo delle letture, il massimo della settimana, le fasi andate oltre senza distacco, la fase di ogni carico), poi ha proposto un piano con le sue domande. La mia parte: l'ordine dei carichi, la lista di cosa non va mai staccato, e la soglia. Poi sono venuti il codice e il test che lo riproduce nella vera immagine di Home Assistant, ed è lì che sono emersi i conflitti con le automazioni dei boiler. Questo articolo è stato scritto da un'altra sessione, che ha riletto il package, i test e nove giorni di cronologia del sistema stesso.
