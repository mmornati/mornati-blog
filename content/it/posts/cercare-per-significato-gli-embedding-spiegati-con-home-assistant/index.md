---
title: "Cercare in casa (3/4): cercare per significato"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- embeddings
- vector-search
date: '2026-12-19T18:00:00+01:00'
draft: false
slug: cercare-per-significato-gli-embedding-spiegati-con-home-assistant
translationKey: home-search-03
series:
- Cercare in casa
series_order: 3
cover: cover.jpg
showHero: true
keyfigure: '3.105 entità, 384 numeri ciascuna, 9,7 MB, costruito in 20 secondi'
description: "Un embedding trasforma una frase in una lista di numeri, in modo che due frasi che vogliono dire la stessa cosa finiscano vicine. È quello che permette a «il bucato è asciutto?» di trovare il sensore dell'asciugatrice, e ad «accendi le luci della terrazza» di trovare le luci della mia terrazza, senza nessuna parola in comune. Cos'è, come lo usa hass-mcp in locale, quanto costa, e cosa ne dice il banco di prova: da soli, i vettori fanno peggio delle parole."
summary: "Dai vettori di parole del 2013 ai modelli di frasi multilingui, in parole semplici. Cosa hass-mcp dà da leggere al modello (la descrizione di ogni entità, mai il suo stato), dove vivono i vettori (Chroma, sulla mia macchina), e quanto costa. Poi i numeri: MRR 0,46 per i soli vettori contro 0,78 per le parole, le domande in cui vince il significato, quelle in cui sbaglia con sicurezza, e un esperimento che contraddice la mia intuizione su cosa dargli da leggere."
---

I primi due articoli ([il problema](/it/perche-un-llm-non-trova-la-luce-del-soggiorno/), poi [l'ontologia](/it/una-casa-e-un-grafo-lontologia-spiegata-con-home-assistant/)) si sono fermati sullo stesso limite: una ricerca per parole, anche molto ben attrezzata, non capisce una frase che non contiene nessuna delle parole giuste.

**«Le linge est-il sec ?»** (il bucato è asciutto?). La ricerca per parole di hass-mcp risponde `binary_sensor.pompe_cave_a_sec`, il rilevatore di marcia a secco della pompa della mia cantina. Ha trovato *sec*, secco. La risposta giusta, `binary_sensor.clothes_dryer`, non contiene né «bucato» né «secco» in francese.

**«Accendi le luci della terrazza.»** La ricerca per parole non trova nessuna risposta giusta nei primi dieci risultati.

La ricerca per significato le trova entrambe al primo posto. Vediamo come.

## In parole semplici

### Dalle parole ai numeri

L'idea di partenza è vecchia in linguistica: **una parola si conosce dalla compagnia che frequenta.** «Caffè» e «tè» compaiono nelle stesse frasi (una tazza di…, bere un…), quindi vogliono dire cose vicine.

Nel 2013 un gruppo di Google (Tomas Mikolov e colleghi) ha mostrato che si poteva ricavare, da miliardi di frasi, **una lista di qualche centinaio di numeri per ogni parola**: le sue coordinate in uno spazio dove le parole di significato vicino sono vicine. È **word2vec**. L'esempio che l'ha reso famoso: prendendo le coordinate di «re», togliendo quelle di «uomo» e aggiungendo quelle di «donna», si cade vicino a «regina». Le direzioni di questo spazio hanno un senso.

Queste liste di numeri si chiamano **vettori**, o **embedding** (le parole vengono «immerse» in uno spazio).

### Dalle frasi ai numeri

Una parola non basta: serve una lista di numeri per una frase intera, e che due frasi con lo stesso significato cadano nello stesso punto. Nel 2019 Nils Reimers e Iryna Gurevych hanno pubblicato **Sentence-BERT**, un modello addestrato esattamente per questo. Il loro argomento: con il modello BERT originale, trovare le due frasi più vicine tra 10.000 richiedeva circa **65 ore** di calcolo, perché bisognava confrontare ogni coppia. Con Sentence-BERT si calcola una volta il vettore di ogni frase, poi si confrontano liste di numeri: **5 secondi**.

Nel 2020 gli stessi autori hanno reso questi modelli **multilingui**: un modello «allievo» impara a mettere una frase tradotta nello stesso punto in cui un modello «maestro» mette l'originale inglese. Risultato: «accendi le luci della terrazza», *«turn on the terrace lights»* e *«allume les lumières de la terrasse»* cadono nello stesso punto. È proprio quello che serve a una casa a cui si parla in tre lingue e i cui dispositivi hanno nomi in due.

### Cercare è misurare un angolo

Una volta che ogni entità ha il suo vettore, cercare diventa geometria: si calcola il vettore della domanda, e si prendono le entità il cui vettore **punta nella stessa direzione**. La misura si chiama **similarità del coseno**: 1 se i due vettori sono allineati, 0 se non hanno niente a che fare.

```mermaid
flowchart LR
  Q["«il bucato è asciutto?»"] --> M[Modello di embedding<br/>locale]
  M --> V["384 numeri"]
  V --> C{I vettori più<br/>vicini}
  I[(Indice:<br/>3.105 entità,<br/>384 numeri ciascuna)] --> C
  C --> R["binary_sensor.clothes_dryer"]
```

Niente in questo calcolo guarda le parole. È la sua forza («bucato» e *clothes dryer* non hanno niente in comune, a parte il significato) e, lo vedremo, la sua debolezza.

### Perché è interessante per un LLM

Un modello di linguaggio fa le sue domande in linguaggio naturale, spesso con le parole dell'utente: «fa freddo fuori?», «il robot ha finito?». Una ricerca per significato accetta queste domande così come sono, in tutte le lingue del modello di embedding, senza un dizionario da scrivere. È il mattone di base della maggior parte dei sistemi di RAG.

## Sotto il cofano

### Cosa hass-mcp dà da leggere al modello

Per ogni entità principale (3.105 a casa mia, su 4.784: le entità di diagnostica, di configurazione e quelle nascoste vengono lasciate da parte), hass-mcp scrive **una breve descrizione** a partire dal grafo della casa, ed è questa che viene trasformata in vettore:

```text
light_salon. light  lumiere lampe lamp eclairage lighting. Salon, Rez-de-chaussé
switch_frigo_garage. switch  interrupteur commutateur interruttore. Garage, Dehors. Prise
Freezing Outside. binary sensor cold
```

Il nome, il tipo (con qualche parola del vocabolario dell'[articolo precedente](/it/una-casa-e-un-grafo-lontologia-spiegata-con-home-assistant/)), la stanza, il piano, il dispositivo. **Mai lo stato.** Una temperatura cambia ogni minuto; cosa è il sensore, e dove si trova, non cambia. Non si indicizza ciò che si muove.

Ogni descrizione ha un'impronta. Quando il grafo cambia (un'entità rinominata, un dispositivo spostato), vengono ricalcolate solo le entità la cui descrizione è cambiata.

### Il modello e l'indice

*   **Il modello**: `paraphrase-multilingual-MiniLM-L12-v2`, della famiglia Sentence-Transformers. Produce **384 numeri** per testo, legge al massimo 128 token, ed è stato addestrato su una cinquantina di lingue. Con circa 118 milioni di parametri è piccolo: gira sul processore di un portatile, senza scheda grafica e senza mandare niente a nessuno.
*   **L'indice**: [Chroma](https://www.trychroma.com/), un database di vettori che sta in una cartella, configurato per la similarità del coseno. Per trovare i vicini senza confrontare la domanda con ogni vettore, Chroma usa **HNSW** (Malkov e Yashunin): un grafo di scorciatoie su più livelli, in cui si scende verso la zona più vicina come quando si zooma su una mappa. Con 3.105 entità andrebbe bene anche un confronto completo; con milioni di documenti, è ciò che rende possibile la ricerca.
*   **La soglia**: un risultato trovato per significato viene tenuto solo se la sua similarità supera 0,35. Sotto, è rumore.

## I numeri

### Quanto costa

| | Misurato a casa mia (MacBook con chip M4) |
|---|---|
| Entità indicizzate | 3.105 |
| Prima costruzione dell'indice | circa 20 secondi |
| Dimensione su disco | 9,7 MB |
| Una ricerca (mediana / 95° percentile) | 195 ms / 381 ms |
| Cosa bisogna installare | un'opzione di hass-mcp (`[vectordb]`), con il modello e le sue dipendenze |

È poco. L'indice si costruisce da solo alla prima ricerca, e il tempo di risposta è dello stesso ordine di quello della ricerca per parole (176 ms).

### Cosa trova

Sulle 60 domande del banco di prova, i soli vettori (la modalità `semantic` di hass-mcp):

| Motore | MRR [intervallo al 95%] | 1° risultato giusto | Tra i primi 5 |
|---|---|---|---|
| Parole + grafo + vocabolario (articolo 2) | **0,78** [0,69; 0,87] | **70%** | **90%** |
| Solo vettori | 0,46 [0,34; 0,57] | 38% | 53% |

| Famiglia di domande | Parole | Vettori |
|---|---|---|
| Nomi esatti | 0,95 | 0,54 |
| Stanza e tipo | 0,93 | 0,56 |
| Altre lingue | 0,90 | 0,30 |
| Parafrasi | 0,45 | 0,30 |
| Comandi | 0,75 | 0,63 |

Il verdetto è netto: **da soli, i vettori fanno peggio delle parole, ovunque.** Lo scarto è di 0,33 di MRR (intervallo da +0,20 a +0,46); le parole fanno meglio su 31 domande, i vettori su 6. Anche sulle parafrasi, il terreno dove ci si aspettavano i vettori, in media non vincono.

Non è una stranezza di casa mia. Nel 2021 il banco di prova **BEIR** ha confrontato dei motori su 18 raccolte molto diverse, e la sua conclusione principale è che **BM25, la buona vecchia ricerca per parole, resta una base solida** che molti motori a vettori non battono fuori dal dominio su cui sono stati addestrati. Un modello generalista non sa cos'è `switch_frigo_garage_2`. Un dizionario scritto per la casa sì.

### Le sei domande in cui vince il significato

Quattro sono esattamente quelle per cui si vorrebbero i vettori:

*   **«Le linge est-il sec ?»** (il bucato è asciutto?): `binary_sensor.clothes_dryer` al primo posto (le parole: il rilevatore di marcia a secco della pompa).
*   **«Accendi le luci della terrazza»**: una luce della terrazza al primo posto (le parole: nessuna risposta giusta).
*   **«Consommation électrique du garage»** (consumo elettrico del garage): le prese del garage al primo posto (le parole: il frigo del garage, poi la risposta giusta).
*   **«L'herbe a été coupée»** (l'erba è stata tagliata): il tosaerba al terzo posto (le parole: niente).

Le altre due sono più modeste: un nome esatto («porte garage», la porta del garage) trovato primo invece che secondo, e il consumo d'acqua del giorno trovato al quinto posto invece che per niente.

### E quelle in cui sbaglia con sicurezza

*   **«Est-ce qu'une fenêtre est restée ouverte ?»** (è rimasta aperta una finestra?): le tapparelle. Nello spazio dei significati finestre e tapparelle vivono insieme. Ma una tapparella non è una finestra aperta.
*   **«Combien consomme la maison en ce moment ?»** (quanto consuma la casa adesso?): il costo dell'energia del giorno. È vicino (energia, casa, consumo), ma è un costo, non una potenza, ed è la giornata, non adesso.
*   **«Coupe la prise du frigo du garage»** (spegni la presa del frigo del garage): gli script della porta del garage. «Garage» si è preso tutto il senso della frase.
*   **«Le vin est-il au frais ?»** (il vino è al fresco?): niente sopra la soglia. La presa della mia cantinetta si chiama `switch.prise_cave_a_vin`; le parole la trovano al primo posto.

I vettori non dicono mai «non lo so»: restituiscono sempre i vicini più prossimi, anche quando il più prossimo è lontano. Per un LLM è una trappola: una lista di risultati plausibili e sbagliati somiglia a una risposta.

### Un esperimento che contraddice la mia intuizione

Ero convinto che bisognasse dare al modello di embedding più contesto possibile: la stanza, il piano, il dispositivo. Ho rifatto l'indice dandogli **solo i nomi**.

| Cosa legge il modello di embedding | Solo vettori, MRR | 1° risultato giusto |
|---|---|---|
| Nome, tipo, stanza, piano, dispositivo | 0,46 | 38% |
| Solo il nome | 0,51 | 42% |

Il solo nome fa un po' *meglio*: +0,05, migliore su 13 domande, peggiore su 4. Ma l'intervallo va da −0,01 a +0,11: con 60 domande non posso affermare che lo scarto sia reale. Una spiegazione plausibile: 176 entità indicizzate sono nel «Salon», al «Rez-de-chaussé». Scrivere questo contesto in ognuna delle loro descrizioni le avvicina tutte tra loro, e confonde ciò che le distingue. La stanza è utilissima per *filtrare*; lo è meno per *descrivere*.

È il genere di risultato che non si ottiene senza un banco di prova. Ed è una pista concreta per hass-mcp, da confermare con più domande.

## Da ricordare

*   Un embedding è **una lista di numeri che colloca un testo in uno spazio dove i significati vicini sono vicini**. I modelli multilingui mettono nello stesso punto una frase e le sue traduzioni.
*   Cercare per significato vuol dire cercare **i vettori che puntano nella stessa direzione** della domanda. Funziona senza nessuna parola in comune, e in tutte le lingue del modello.
*   A casa mia costa 20 secondi di costruzione, 10 MB di disco e 0,2 secondi a ricerca, in locale.
*   **Da soli, i vettori fanno peggio delle parole** (0,46 contro 0,78), come in molti altri banchi di prova. Vincono su qualche parafrasi e sulle lingue che il vocabolario non copre, e sbagliano con sicurezza sul resto.
*   Non dicono mai «non lo so». Tocca allo strumento dirlo per loro.

**Prossimo e ultimo articolo, lunedì:** parole e significato. Come hass-mcp combina i due, cosa guadagna e cosa perde la combinazione, domanda per domanda, e la fusione per ranghi, il metodo raccomandato ovunque, che a casa mia fa peggio.

## Come è stato fatto

I numeri vengono dal banco di prova del primo articolo: 60 domande, una copia congelata di casa mia del 12 dicembre 2026, hass-mcp 1.1.3 e il suo indice Chroma costruito in una cartella separata da quella del vero server, su un MacBook con chip M4. I soli vettori sono la modalità `semantic` di `search_entities`. Per l'indice «solo nome», il banco cancella stanza, piano, dispositivo, produttore, etichette e alias di ogni entità prima di costruire l'indice. Gli intervalli sono bootstrap appaiati a 10.000 estrazioni. Il testo è stato scritto con Claude Code.

## Fonti

*   T. Mikolov et al., [*Efficient Estimation of Word Representations in Vector Space*](https://arxiv.org/abs/1301.3781), 2013; T. Mikolov, W. Yih, G. Zweig, [*Linguistic Regularities in Continuous Space Word Representations*](https://aclanthology.org/N13-1090/), NAACL 2013 (l'esempio re, uomo, donna, regina).
*   N. Reimers, I. Gurevych, [*Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks*](https://arxiv.org/abs/1908.10084), EMNLP 2019.
*   N. Reimers, I. Gurevych, [*Making Monolingual Sentence Embeddings Multilingual using Knowledge Distillation*](https://arxiv.org/abs/2004.09813), EMNLP 2020.
*   [`sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2`](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2), scheda del modello.
*   Yu. A. Malkov, D. A. Yashunin, [*Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs*](https://arxiv.org/abs/1603.09320), IEEE TPAMI (online nel 2018).
*   Chroma, [configurare una collezione](https://docs.trychroma.com/docs/collections/configure) (distanze `l2`, `cosine`, `ip`).
*   N. Thakur et al., [*BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*](https://arxiv.org/abs/2104.08663), NeurIPS 2021 Datasets and Benchmarks.
*   N. Muennighoff et al., [*MTEB: Massive Text Embedding Benchmark*](https://arxiv.org/abs/2210.07316), EACL 2023 (per confrontare modelli di embedding).
*   [hass-mcp: l'indice vettoriale](https://mmornati.github.io/hass-mcp/home-search/).
