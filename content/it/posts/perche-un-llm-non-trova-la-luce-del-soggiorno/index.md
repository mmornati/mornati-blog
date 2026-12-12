---
title: "Cercare in casa (1/4): perché un LLM non trova la luce del soggiorno"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- rag
date: '2026-12-15T18:00:00+01:00'
draft: false
slug: perche-un-llm-non-trova-la-luce-del-soggiorno
translationKey: home-search-01
series:
- Cercare in casa
series_order: 1
cover: cover.jpg
showHero: true
keyfigure: 'Tutta la casa: circa 920.000 token. Una ricerca: circa 1.000.'
description: "«Spegni la luce del soggiorno.» Per un assistente IA collegato a Home Assistant la frase è semplice, il problema no: tra 4.782 entità deve trovare quella che si chiama light.light_salon. Dargli tutto costa circa 920.000 token e annega l'informazione. Lasciargli indovinare il nome funziona una volta su sei. Primo articolo di una serie in quattro parti che parte da casa mia per spiegare in modo semplice l'ontologia, la ricerca vettoriale e la ricerca ibrida, con numeri misurati."
summary: "Un LLM non conosce casa mia: legge quello che gli si dà, in una finestra limitata, e legge peggio quello che sta nel mezzo. In Home Assistant i nomi li scrivono le integrazioni, metà in inglese, e la stanza è quasi sempre registrata sul dispositivo, non sull'entità. Quanto costa dargli tutto, perché la ricerca per sottostringa sbaglia cinque volte su sei, e il banco di prova di 60 domande che farà da filo conduttore alla serie."
---

Dici al tuo assistente: **«Spegni la luce del soggiorno.»** Lui chiama uno strumento di Home Assistant, la luce si spegne, tutti contenti. Nel mezzo, però, ha dovuto rispondere a una domanda tutt'altro che ovvia: **quale, tra le 4.782 cose che casa mia conosce, è «la luce del soggiorno»?**

A casa mia la risposta si chiama `light.light_salon` (*salon* è il soggiorno in francese: vivo in Francia). Avrebbe potuto chiamarsi `light.hue_color_lamp_3`, oppure `switch.cave_02` (è il caso di una luce della mia cantina, collegata a un interruttore). Il modello non lo sa. Non conosce casa mia: conosce solo quello che gli si dà da leggere.

Questa serie parte da questo problema molto concreto per spiegare tre idee che si incontrano ovunque appena si collega un LLM a dei dati: **l'ontologia**, **la ricerca vettoriale** e **la ricerca ibrida**. Il terreno è casa mia e [hass-mcp](https://github.com/mmornati/hass-mcp), il server MCP per Home Assistant che mantengo, la cui versione 1.1 fa esattamente questo lavoro ([l'ho presentata ieri](/it/un-agente-che-legge-il-mio-home-assistant-mcp-in-locale/)). Ogni articolo parte dalle basi e finisce con i numeri. Puoi fermarti alla fine di «In parole semplici»: avrai l'essenziale.

1. **Perché un LLM non trova la luce del soggiorno** (questo articolo): il problema, e come si misura.
2. **Una casa è un grafo**: cos'è un'ontologia, e cosa cambia per la ricerca.
3. **Cercare per significato**: gli embedding, cosa trovano e cosa mancano.
4. **Parole e significato**: la ricerca ibrida, e il banco di prova completo.

## In parole semplici

### Un LLM legge, non fruga

Un modello di linguaggio non va a guardare dentro il tuo Home Assistant. Riceve testo, produce testo. Tutto quello che sa di casa tua in un dato momento è quello che si trova nella sua **finestra di contesto**: la conversazione, la descrizione degli strumenti che ha a disposizione, e quello che questi strumenti gli hanno restituito.

Per questo esistono gli strumenti, e il protocollo che li trasporta, **MCP** (il Model Context Protocol, pubblicato da Anthropic a fine 2024). Il modello non fruga: chiede. «Cerca le entità che corrispondono a *luce del soggiorno*.» Un programma fa la ricerca e gli restituisce qualche riga. Il modello legge quelle righe, sceglie, e chiama lo strumento successivo («spegni `light.light_salon`»).

```mermaid
sequenceDiagram
  participant T as Tu
  participant L as LLM
  participant S as Server MCP (hass-mcp)
  participant H as Home Assistant
  T->>L: «Spegni la luce del soggiorno»
  L->>S: search_entities("luce del soggiorno")
  S->>H: registri e stati
  S-->>L: 10 risultati, ~1.000 token
  L->>S: call_service(light.turn_off, light.light_salon)
  S->>H: light.turn_off
  L-->>T: «Fatto.»
```

Tutto il problema sta nella freccia di mezzo: **quelle dieci righe devono contenere quella giusta**. Se l'entità giusta non c'è, il modello non può inventarla. Prenderà la meno peggio, o ti farà una domanda, o si scuserà. Il lavoro dello strumento di ricerca è trovare 10 righe giuste tra 4.782.

In gergo si chiama **recupero dell'informazione** (*retrieval*), ed è la «R» di **RAG** (*Retrieval-Augmented Generation*): prima di generare una risposta si vanno a cercare i pezzi di informazione giusti e li si mette sotto gli occhi del modello. Una casa connessa è un caso di scuola: tanti oggetti, nomi poco parlanti, e domande fatte nella lingua di tutti i giorni.

### Perché non dargli tutto?

La tentazione è ovvia: se il modello vede solo quello che gli si dà, diamogli tutta la casa. Ho misurato cosa vuol dire a casa mia.

| Cosa si dà al modello | Dimensione | Token (circa) |
|---|---|---|
| Tutti gli stati, con i loro attributi (`/api/states`) | 2,37 MB | **922.000** |
| Solo l'identificativo, il nome e lo stato di ogni entità | 574 KB | 183.000 |
| Una risposta di ricerca di hass-mcp (10 risultati) | da 2 a 3 KB | **da 700 a 1.000** |

Un **token** è l'unità in cui un modello legge il testo: grosso modo un pezzo di parola. Si paga a token, e la finestra di contesto ha un limite, spesso 200.000. La tabella completa quindi non ci sta. Anche la versione ridotta all'osso, senza nessun attributo, ne occuperebbe quasi tutto lo spazio, a ogni domanda.

E anche quando ci sta, non funziona bene. Nel 2023 alcuni ricercatori di Stanford hanno mostrato che un modello a cui si danno 20 documenti, di cui uno solo contiene la risposta, trova la risposta il **75,8%** delle volte quando quel documento è il primo, e il **53,8%** quando è nel mezzo. È meno del 56,1% che ottiene senza nessun documento. L'articolo si intitola, appunto, *Lost in the Middle*. Annegare il modello di informazioni è quindi peggio che non dargli niente.

Da qui il principio che guida tutta la serie: **dare poco, ma giusto.** Circa 1.000 token invece di 920.000, a patto che le righe giuste ci siano.

### Perché è difficile in una casa

Trovare «la luce del soggiorno» sembra banale. Tre cose lo rendono difficile.

**I nomi non sono i tuoi.** Li scrivono le integrazioni, spesso in inglese, spesso a partire dal modello del dispositivo. Il mio sensore di umidità della cantina si chiama `sensor.temperature_sensor_cave_humidity`. E casa mia mescola francese e inglese: *cave* è la cantina, *salon* il soggiorno, *volets* le tapparelle.

**Le parole della domanda non sono quelle del nome.** Chiedi «la luce», il nome dice `light`. Chiedi «i faretti», il nome dice `salon_spot_01`. Chiedi «le tapparelle del soggiorno», il nome dice `cover.volets_salon`. Chiedi «dove fa freddo fuori», e la risposta giusta si chiama `binary_sensor.freezing_outside`: nessuna parola in comune.

**La stanza non è dove la cerchi.** In Home Assistant la stanza di un'entità è quasi sempre registrata sul suo **dispositivo**. A casa mia 1.896 entità hanno una stanza. Per 1.880 di loro la stanza viene dal dispositivo, e solo 16 l'hanno ricevuta direttamente. Uno strumento che guarda solo l'entità e il suo stato non sa quasi mai dove si trova.

## Sotto il cofano

### Cosa fa la ricerca più semplice

La maggior parte dei server MCP per Home Assistant offre una ricerca per **sottostringa**: si tengono le entità il cui identificativo o nome contiene il testo richiesto. È veloce (meno di un millisecondo) e perfettamente prevedibile. Se chiedi `salon`, avrai tutto quello che contiene `salon`.

Ma un modello non chiede `salon`. Fa la domanda che gli è stata fatta, o una riformulazione: «luce del soggiorno». Nessun nome contiene questa stringa esatta, e la ricerca restituisce una lista vuota. Il modello può riprovare con altre parole, e lo fa spesso: `soggiorno`, poi `salon`, poi `light salon`. Ogni tentativo è un'andata e ritorno, e ognuno costa tempo e token. E quando alla fine chiede `salon`, riceve 243 entità (casse, tapparelle, sensori, automazioni) senza sapere quale sia la luce.

### Misurare invece di indovinare

Per sapere se una ricerca è migliore di un'altra servono domande e risposte giuste note in anticipo. Ho quindi costruito un **banco di prova** su una copia congelata di casa mia (presa il 12 dicembre 2026: 4 piani, 30 stanze, 598 dispositivi, 3.105 entità indicizzabili).

*   **60 domande**, in cinque famiglie: 10 **nomi esatti** («prise cave à vin», la presa della cantinetta), 14 **stanza e tipo** («humidité de la cave», umidità della cantina), 12 **altre lingue** (in inglese e in italiano, su una casa con nomi in francese e in inglese), 14 **parafrasi** («il bucato è asciutto?») e 10 **comandi** («spegni i faretti del soggiorno»). La maggior parte è in francese, la lingua in cui la mia famiglia parla alla casa.
*   **Le risposte giuste** sono state scelte leggendo i registri di Home Assistant, non guardando cosa trovava un motore. Poi, come nelle campagne di valutazione TREC, ho messo insieme i primi cinque risultati di ogni motore e riletto quelli che non erano nella lista. Questa rilettura ha aggiunto 36 risposte giuste che avevo dimenticato (le tre luci della cucina, per esempio), su 16 domande. Senza, un motore sarebbe stato penalizzato per aver trovato una risposta giusta che io non avevo visto.
*   **Le misure**: il primo risultato è giusto (*hit@1*)? C'è una risposta giusta tra i primi cinque (*hit@5*)? E il **MRR** (*Mean Reciprocal Rank*): una domanda vale 1 se la prima risposta giusta è in testa, 1/2 se è seconda, 1/3 se è terza, 0 se non viene trovata, e si fa la media. Per un assistente che prende spesso il primo risultato, è la misura che conta.
*   **I margini di errore**: 60 domande sono poche. Ogni numero della serie ha un intervallo di confidenza al 95%, calcolato con il *bootstrap* (si estraggono a caso 60 domande tra le 60, con reinserimento, 10.000 volte, e si guarda quanto varia il risultato). Quando due motori sono a meno di 0,05 l'uno dall'altro, dirò che non so quale sia migliore.

## I numeri

Il primo motore del banco è la ricerca per sottostringa.

| Famiglia di domande | MRR della sottostringa |
|---|---|
| Nomi esatti | 1,00 |
| Stanza e tipo | 0,00 |
| Altre lingue | 0,00 |
| Parafrasi | 0,00 |
| Comandi | 0,00 |
| **Le 60 domande** | **0,17** (intervallo da 0,08 a 0,27) |

È netto: **la sottostringa trova quello che nomini esattamente, e nient'altro.** Una domanda su sei. Le dieci che azzecca sono quelle in cui ho ricopiato un pezzo del nome. Appena la domanda somiglia a una vera frase, fallisce.

All'altro estremo, il motore attuale di hass-mcp (parole, un grafo della casa, un vocabolario multilingue e, come opzione, i vettori) ottiene un MRR di **0,78** sulle stesse domande, con la risposta giusta in testa tre volte su quattro. Per circa 1.000 token a risposta, e circa 190 millisecondi a ricerca sul mio portatile.

I prossimi tre articoli smontano questo divario, pezzo per pezzo. Con una sorpresa: il pezzo che rende di più non è quello che ci si aspetta.

## Da ricordare

*   Un LLM conosce di casa tua solo quello che uno strumento gli restituisce. **La qualità della ricerca fissa il tetto della risposta.**
*   Dargli tutto non funziona: 922.000 token a casa mia, e un modello che legge peggio il centro di un testo lungo.
*   In Home Assistant i nomi li scrivono le macchine, e la stanza è quasi sempre sul dispositivo. Una ricerca che guarda solo il nome dell'entità si perde quasi tutto.
*   La ricerca per sottostringa risponde giusto a una domanda su sei. Si può misurare meglio di «sembra funzionare»: 60 domande, risposte verificate, e margini di errore.

**Prossimo articolo, giovedì:** una casa è un grafo. Cos'è un'ontologia, spiegata con piani, stanze e lampadine, e quanto rende in numeri.

## Come è stato fatto

Le dimensioni vengono da una lettura di `/api/states` su casa mia, il 12 dicembre 2026. I token sono contati con il tokenizer `o200k_base` di tiktoken. Quello di Claude è diverso, ma l'ordine di grandezza è lo stesso. Il banco di prova è uno script Python che chiama il codice di hass-mcp 1.1.3 su una copia congelata dei registri, su un MacBook con chip M4. Le domande e le risposte giuste le ha scritte Claude a partire dai registri, e le ho rilette io. Il testo è stato scritto con Claude Code, e ogni numero viene da una misura fatta quel giorno.

## Fonti

*   N. F. Liu et al., [*Lost in the Middle: How Language Models Use Long Contexts*](https://arxiv.org/abs/2307.03172), TACL 12, 2024. Le cifre citate vengono dall'esperimento a 20 documenti con GPT-3.5-Turbo.
*   P. Lewis et al., [*Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*](https://arxiv.org/abs/2005.11401), NeurIPS 2020.
*   Anthropic, [*Introducing the Model Context Protocol*](https://www.anthropic.com/news/model-context-protocol), 25 novembre 2024.
*   E. M. Voorhees, [*The TREC-8 Question Answering Track Report*](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf), TREC-8, 1999 (definizione del MRR).
*   B. Efron, R. J. Tibshirani, *An Introduction to the Bootstrap*, Chapman & Hall, 1993.
*   Home Assistant, [i registri di entità, dispositivi, stanze e piani](https://www.home-assistant.io/blog/2024/04/03/release-20244/) (piani ed etichette dalla 2024.4).
*   [hass-mcp](https://github.com/mmornati/hass-mcp) e la sua [documentazione sulla ricerca](https://mmornati.github.io/hass-mcp/home-search/).
