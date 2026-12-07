---
title: "Due auto, un contatore: riconoscerle dalla curva di ricarica"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- ev-charging
- energy
- shelly
- automation
- notifications
- ai
- prompt
date: '2026-12-10T07:00:00.000000+00:00'
draft: false
slug: due-auto-un-contatore-riconoscerle-dalla-curva-di-ricarica
translationKey: garage-charging-two-cars
cover: cover.jpg
showHero: true
keyfigure: 'Sotto i 2.180 W è l’Ami, sopra è la Fiat'
description: "Due piccole auto elettriche si ricaricano su normali prese nel mio garage, dietro un solo contatore di energia. Home Assistant vede una sola curva di potenza e deve rispondere a tre domande: quale auto sta caricando, quanta energia è andata in ciascuna, e una ricarica si è fermata quando non doveva? A quanto pare ogni auto firma la sua ricarica. Cosa ho misurato in due mesi, le regole, le trappole del freddo e una ricetta da dare al vostro assistente IA."
summary: "Una Citroën Ami e una Fiat 500e condividono le prese del garage e un solo canale Shelly. Le loro curve sono abbastanza diverse da distinguerle tre minuti dopo l'inizio di una ricarica: partenza dolce e plateau intorno a 2,0-2,1 kW per l'Ami, gradino immediato a 2,3 kW per la Fiat, circa 4,4 kW per entrambe. Da lì: l'energia per auto e per mese, un avviso quando una ricarica viene interrotta, e un promemoria alle 20 quando ci si è dimenticati dell'Ami. Due mesi di firme, le eccezioni dell'inverno e la ricetta."
projects:
- home-energy
---

Nel mio garage, due piccole auto elettriche si ricaricano su normali prese domestiche: una Citroën Ami e una Fiat 500e. La terza auto di casa ha la sua wallbox, che sa tutto delle sue sessioni. Queste due no: stanno dietro un solo canale di un contatore di energia, quello che misura le prese del garage.

Home Assistant vede quindi **una sola curva**. E volevo che rispondesse a tre domande solo da quella curva:

1. Quale auto sta caricando adesso?
2. Quanta energia è andata in ciascuna auto, questo mese?
3. Una ricarica si è fermata quando non doveva?

La terza è quella che conta. Un'Ami che ha smesso di caricare dieci minuti dopo essere stata attaccata è un'Ami che domattina non farà il tragitto.

## Ogni auto firma la sua ricarica

Prima di qualsiasi regola, ho chiesto la cronologia: tutte le ricariche su queste prese dal 18 settembre al 2 novembre. Ne sono uscite due firme molto diverse.

| | Citroën Ami | Fiat 500e |
|---|---|---|
| Partenza | Dolce: da 0 a 2 kW in circa 40 s | Gradino immediato |
| Plateau | da 2,00 a 2,13 kW | da 2,22 a 2,37 kW |
| Fine | Una discesa di circa un'ora, che finisce sempre con un gradino a 270-380 W per 10-20 minuti | Una breve discesa di circa 5 minuti |
| Per sessione | da 1,5 a 4 kWh | da 7 a 17 kWh |

Entrambe insieme: circa 4,4 kW, visto due volte in 45 giorni.

**La regola viene da sé.** Tre minuti dopo l'inizio di una ricarica (potenza sopra 1.800 W per tre minuti), l'auto viene fissata: sotto 2.180 W è l'Ami, tra 2.180 e 3.200 W la Fiat, sopra entrambe. I valori fissati da allora lasciano un margine comodo: da 1.924 a 2.125 W per l'Ami, da 2.276 a 2.299 W per la Fiat.

## L'inverno rompe il quadro pulito

Poi è arrivato novembre, e l'Ami ha cominciato a fare altro.

Una mattina fredda è partita bassa ed è rimasta lì: **860-907 W per due ore** prima di arrivare ai suoi soliti 2,1 kW. Un altro giorno ha fatto una piccola ricarica che non è mai andata sopra 1.800 W (1.170 W, scendendo fino a 328 W). Con la prima regola, queste ricariche non erano di nessuno.

La soluzione è arrivata dall'altra auto. In tutte le sessioni della Fiat da fine ottobre a metà novembre, la potenza è salita direttamente sopra 1.800 W: zero secondi sotto. Quindi **una ricarica che resta tra 300 e 1.800 W per cinque minuti è l'Ami**. Se poi sale al livello della Fiat, il blocco a 1.800 W corregge l'auto in Fiat. La parte bassa resta accreditata all'Ami, il che è giusto anche quando si attacca la Fiat mentre l'Ami finisce la sua coda.

## L'energia per auto

Ogni tratto di ricarica (un "segmento": dalla potenza che sale sopra 300 W al suo ritorno sotto 50 W per due minuti, o al cambio del mix di auto) viene accreditato all'auto fissata, usando il contatore di energia. Per un tratto "entrambe", la Fiat riceve 2,3 kW × la sua durata e l'Ami il resto. Un tratto breve mai fissato (un'Ami già carica, che fa solo la discesa) va all'Ami. Una sessione finisce dopo 25 minuti sotto 50 W, e la sua energia per auto viene inviata in quel momento.

Il 1° dicembre la serata è stata: l'Ami da sola, poi entrambe, poi la Fiat da sola, poi niente. Tre segmenti, due auto, un contatore, e ogni auto ha avuto la sua parte.

| Novembre 2026 | Energia |
|---|---|
| Citroën Ami | 77,9 kWh |
| Fiat 500e | 149,6 kWh |

## Una ricarica che si ferma quando non dovrebbe

Una fine normale è lenta: l'Ami passa dal suo gradino finale intorno ai 300 W, e la Fiat lascia i 1.500 W circa 100 secondi prima di arrivare a zero. Una ricarica interrotta è un precipizio: **da sopra 1.500 W a sotto 50 W**, oppure sotto 50 W meno di 60 secondi dopo aver lasciato i 1.500 W. Una finestra di due minuti segnalerebbe ogni fine normale della Fiat, quindi sono 60 secondi.

Poi la regola aspetta **15 minuti**. Se la potenza torna (qualcuno ha riattaccato l'auto), non parte niente. Altrimenti, un avviso. E se la ricarica riprende entro l'ora successiva, un messaggio lo dice e sostituisce l'avviso.

Due dettagli vengono da casi reali, non dal progetto:

*   **Qualcuno in garage non è il segno di uno stacco volontario, per l'Ami.** Le tre ricariche fallite dell'Ami a ottobre e novembre si sono tutte fermate pochi minuti dopo l'attacco, con qualcuno ancora in garage. I movimenti in garage vengono ignorati per l'Ami.
*   **Per la Fiat, sì.** Una ricarica della Fiat che si ferma entro cinque minuti da un movimento della porta del garage viene presa come l'auto staccata prima di partire. Riceve una nota discreta "staccata" invece di un avviso.

E un promemoria: l'Ami si ricarica quasi tutti i giorni. **Alle 20, se non ha caricato da mezzogiorno e non sta caricando niente, due telefoni ricevono un "è attaccata?"**. È il messaggio più semplice di tutto il package.

{{< dav file="garage-charging-flow" caption="Una curva, due auto, tre domande. L'animazione parte da sola; aprite il player per andare un passo alla volta." >}}

## Le notifiche

Ogni messaggio sostituisce il precedente dello stesso tipo: una ricarica interrotta, poi "è ripartita", è una notifica che cambia, non due. I messaggi dell'Ami vanno su due telefoni, quelli della Fiat solo a chi la guida. Priorità normale: non sono emergenze, sono cose da sapere prima di andare a letto.

Il package viene riprodotto nella stessa immagine di Home Assistant della casa, con il contatore di energia e la porta del garage simulati: **29 verifiche**, con le firme reali qui sopra (partenza dolce, gradino immediato, partenza bassa col freddo, entrambe le auto, un'interruzione, un riattacco entro 15 minuti, una Fiat staccata all'apertura della porta).

## La ricetta per il vostro assistente

Le vostre auto non sono le mie, le vostre prese nemmeno, e le firme qui sopra valgono solo per queste due auto a casa mia. Quello che viaggia è il metodo: misurare prima, trovare cosa fa ogni auto che l'altra non fa, e lasciare che gli avvisi nascano dai guasti veri. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant.

{{< ai-prompt >}}

Due consigli. Non indovinate le soglie: sono due mesi di cronologia a darvi un margine affidabile, e la prima ondata di freddo aggiungerà le eccezioni. E cominciate dal promemoria serale: non ha bisogno di nessuna firma.

## Come è stato fatto

Il package è stato scritto in sessioni di Claude Code sul repository della mia configurazione di Home Assistant, partendo da due mesi di cronologia della potenza delle prese del garage per misurare le firme, poi corretto a novembre con i casi del freddo man mano che arrivavano. La mia parte: decidere chi riceve quale messaggio, a priorità normale, e le tre ricariche fallite dell'Ami che hanno insegnato la regola del garage. La casa ha anche un [distacco dei carichi](/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/), che mette in pausa la wallbox solo come ultima risorsa; queste due prese non hanno nessun interruttore che potrebbe usare, quindi non le tocca mai.
