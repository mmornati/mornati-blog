---
title: "Cercare in casa (4/4): parole e significato, la ricerca ibrida e i numeri"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- hybrid-search
- embeddings
date: '2026-12-21T18:00:00+01:00'
draft: false
slug: parole-e-significato-la-ricerca-ibrida-e-i-numeri
translationKey: home-search-04
series:
- Cercare in casa
series_order: 4
cover: cover.jpg
showHero: true
keyfigure: 'Ibrida 0,78, sole parole 0,78: migliore su 8 domande, peggiore su 7'
description: "Le parole trovano quello che nomini, i vettori trovano quello che intendi: la ricerca ibrida combina le due cose. Sulle 60 domande del mio banco di prova mette più spesso la risposta giusta al primo posto, vince nettamente sui comandi, eppure non sposta la media: migliora 8 domande e ne peggiora 7. Come hass-mcp fonde le due liste, perché la fusione per ranghi (RRF), raccomandata ovunque, a casa mia fa peggio, e cosa dice tutta la serie sul modo di dare una casa da leggere a un LLM."
summary: "Ultimo articolo della serie. Due modi di combinare due motori (sommare i punteggi, o i ranghi), il dettaglio della formula di hass-mcp, e il banco di prova completo: otto motori, intervalli di confidenza, guadagni e perdite domanda per domanda. Il problema trovato (due scale di punteggi che non si parlano), un test dall'inizio alla fine con Claude Sonnet sulla mia vera casa (97% di prime scelte giuste con l'ibrida, 92% con le sole parole), cosa non ho misurato, e le tre idee della serie in una pagina."
---

Due domande del banco di prova, due motori, e il primo risultato di ciascuno.

**«Éteins les spots du salon»** (spegni i faretti del soggiorno). La ricerca per parole di hass-mcp (grafo e vocabolario, [articolo 2](/it/una-casa-e-un-grafo-lontologia-spiegata-con-home-assistant/)) mette in testa `light.light_salon`, la plafoniera. Il primo faretto arriva solo secondo. La ricerca ibrida mette in testa `light.salon_spot_06`, poi `light.salon_spot_02`.

**«Coupe la prise du frigo du garage»** (spegni la presa del frigo del garage). La ricerca per parole mette in testa `switch.switch_frigo_garage_2`, la presa giusta. La ricerca ibrida mette in testa `script.garage_door_stop`, e la presa è sparita dai suoi primi dieci risultati.

Un assistente che agisce sul primo risultato spegne la plafoniera nel primo caso, e ferma la porta del garage nel secondo. Quest'ultimo articolo spiega come si combinano parole e significato, perché aiuta qui e nuoce là, e cosa dice il banco di prova completo.

## In parole semplici

### Due motori che non sbagliano negli stessi punti

I due articoli precedenti hanno mostrato due motori dai punti di forza opposti:

*   **Le parole** (con un'ontologia) trovano quello che **nomini**: un nome esatto, una stanza, un tipo di dispositivo, nelle tre lingue del loro vocabolario. Mancano quello che dici con altre parole.
*   **I vettori** trovano quello che **intendi**: «il bucato è asciutto» trova l'asciugatrice. Mancano i nomi senza significato (`switch_frigo_garage_2`), e non dicono mai «non lo so».

L'idea della **ricerca ibrida** è semplice: interrogare entrambi, e fondere le due liste. Se i loro errori non si sovrappongono, la lista fusa dovrebbe essere migliore di ciascuna.

### Fondere è come riunire due giurie

Immagina due giurie che votano gli stessi candidati. Una vota in trentesimi, l'altra in centesimi, e non sono severe allo stesso modo. Per fare una classifica comune ci sono due grandi strade:

1.  **Sommare i voti**, dopo averli riportati alla stessa scala. È preciso se ci si riesce, ma bisogna sapere quanto vale un 24/30 rispetto a un 60/100.
2.  **Sommare i posti**: il primo di ogni giuria prende tanti punti, il decimo pochi. Non si confrontano più i voti, solo le classifiche. È la **fusione per ranghi reciproci** (*Reciprocal Rank Fusion*, RRF), proposta nel 2009 da Gordon Cormack e colleghi, e diventata il metodo predefinito di molti motori ibridi.

hass-mcp fa la prima. Vedremo che la scala è esattamente il punto in cui si inceppa.

### Perché l'ibrido è ovunque

I vettori da soli mancano cose che le parole trovano, e viceversa. I grandi sistemi di ricerca per gli LLM combinano quindi le due cose. Nel 2024 Anthropic ha pubblicato delle misure sulla sua tecnica di *Contextual Retrieval*: sulle loro raccolte, aggiungere una ricerca per parole (BM25) alla loro ricerca per vettori «contestualizzata» portava la riduzione dei fallimenti di ricerca dal 35% al 49%, e un riordino finale la portava al 67%. Sono dati loro, non miei, ma il messaggio è lo stesso: i due motori sono complementari.

## Sotto il cofano

### La formula di hass-mcp

Per ogni domanda, hass-mcp chiede 50 candidati alle parole e 50 ai vettori. Ogni candidato ha quindi un **punteggio di parole** (tra 0 e 1, tanto più alto quanto più la domanda è coperta da campi importanti) e, se è stato trovato dai vettori, una **similarità** (il coseno dell'[articolo 3](/it/cercare-per-significato-gli-embedding-spiegati-con-home-assistant/)). Poi:

*   **Trovato da entrambi**: `parole + (1 − parole) × 0,5 × similarità`. Il significato colma una parte di ciò che manca al punteggio di parole. Un risultato già sicuro resta sicuro; un risultato medio, che il significato conferma, sale.
*   **Trovato solo dal significato**, con una similarità di almeno 0,35: `0,7 × similarità × a priori`. L'a priori favorisce le entità principali. Il fattore 0,7 dovrebbe tenere questi risultati sotto quelli che le parole confermano.
*   **Trovato solo dalle parole**: il punteggio di parole, così com'è.

Ogni risultato dice poi al modello come è stato trovato: le parole che hanno corrisposto (`matched`), la similarità, e il motore usato (`words+vectors`).

### Dove si rompe

Riprendiamo il frigo del garage. I punteggi reali:

| Candidato | Punteggio di parole | Similarità | Punteggio finale |
|---|---|---|---|
| `script.garage_door_stop` | nessuno | 0,59 | **0,415** (solo significato) |
| `script.garage_door_toggle` | nessuno | 0,56 | 0,389 |
| … altri sei trovati solo dal significato (script, timer, un'automazione, una tapparella) | nessuno | da 0,46 a 0,60 | da 0,32 a 0,37 |
| `switch.switch_frigo_garage_2` (quella giusta) | 0,223 | 0,32 (159ª, fuori dai 50 candidati) | **0,223** |

La presa giusta ha un punteggio di parole di 0,223, perché il suo nome e la sua stanza coprono solo una parte delle parole della domanda. È il miglior punteggio di parole della casa per questa domanda. Ma uno script trovato dal solo significato, con una similarità media, ottiene 0,7 × 0,59 ≈ 0,41. **Le due scale non si parlano**: un punteggio di parole di 0,22 è eccellente, una similarità di 0,59 è banale, e la formula li confronta come se fossero le stesse unità. Stessa cosa per «le robot a-t-il fini de nettoyer» (il robot ha finito di pulire?): `vacuum.roomba` è il primo delle parole con 0,032, e non pesa niente contro i vicini per significato.

È esattamente il problema delle due giurie. La fusione per ranghi dovrebbe evitarlo.

## I numeri

### Il banco di prova completo

Le 60 domande, otto motori, sulla stessa copia congelata di casa mia.

| Motore | MRR [intervallo al 95%] | 1° risultato giusto | Tra i primi 5 | Tempo (mediana) |
|---|---|---|---|---|
| Sottostringa | 0,17 [0,08; 0,27] | 17% | 17% | 0,7 ms |
| Parole, solo nome | 0,43 [0,32; 0,54] | 33% | 55% | 33 ms |
| Parole + grafo | 0,47 [0,35; 0,59] | 40% | 57% | 49 ms |
| **Parole + grafo + vocabolario** | **0,78** [0,69; 0,87] | 70% | **90%** | 176 ms |
| Solo vettori | 0,46 [0,34; 0,57] | 38% | 53% | 195 ms |
| **Ibrida (hass-mcp)** | **0,78** [0,68; 0,88] | **75%** | 83% | 192 ms |
| Ibrida, fusione per ranghi (k = 60) | 0,72 | 65% | 80% | |
| Ibrida, fusione per ranghi (k = 10) | 0,74 | 63% | 88% | |

E per famiglia di domande (MRR):

| Motore | Nomi esatti | Stanza e tipo | Altre lingue | Parafrasi | Comandi |
|---|---|---|---|---|---|
| Parole + grafo + vocabolario | 0,95 | 0,93 | **0,90** | **0,45** | 0,75 |
| Solo vettori | 0,54 | 0,56 | 0,30 | 0,30 | 0,63 |
| Ibrida (hass-mcp) | 0,95 | **0,96** | 0,83 | 0,40 | **0,85** |
| Fusione per ranghi (k = 60) | 0,77 | 0,87 | 0,74 | 0,43 | 0,85 |

### L'ibrida contro le sole parole

**In media non cambia niente**: +0,00 di MRR, intervallo da −0,08 a +0,08. Ma questa media nasconde due liste:

*   **8 domande migliorate**: i faretti del soggiorno, la VMC in velocità 2, le luci della terrazza in italiano, *basement humidity* (il rilevatore di perdite cede il primo posto al sensore di umidità), il consumo del garage, il bucato asciutto, l'acqua del giorno, l'erba tagliata.
*   **7 domande peggiorate**: la presa del frigo del garage, il robot che ha finito, i pannelli sul tetto, l'auto in carica, la box internet, due domande in italiano (*le tapparelle del soggiorno*, *l'umidità del bagno al piano di sopra*).

Il primo risultato è giusto un po' più spesso (75% contro 70%), e i comandi passano da 0,75 a 0,85. Ma l'intervallo dello scarto sul primo risultato va da −5 a +15 punti: con 60 domande non posso dire che sia reale. Quello che posso dire: **l'ibrida non è un miglioramento gratuito**. Scambia degli errori con altri.

### La fusione per ranghi fa peggio

Era il mio primo riflesso per correggere il problema delle scale. Risultato: 0,72 di MRR, cioè 0,06 in meno della formula di hass-mcp (intervallo da −0,16 a +0,03, migliore su 8 domande, peggiore su 11). Sistema il robot che ha finito, non il frigo del garage, e crea altri errori: sui nomi esatti scende da 0,95 a 0,77.

La ragione è simmetrica alla precedente. La fusione per ranghi dà **lo stesso peso alle due giurie**. Qui però una delle due (i vettori, 0,46) è nettamente più debole dell'altra (le parole, 0,78). Quando chiedi «prise cave à vin» (la presa della cantinetta), il primo delle parole è giusto; il primo dei vettori è una cosa qualsiasi, e prende altrettanti punti. La RRF è ottima per combinare motori di livello paragonabile, come nella maggior parte delle pubblicazioni. Lo è meno quando uno dei due è debole.

La fusione giusta, per questa casa, sta probabilmente nel mezzo: ranghi invece dei punteggi grezzi, con più peso alle parole, oppure punteggi di parole normalizzati per domanda. Ma con 60 domande, regolare questi pesi vorrebbe dire regolarli *sul* banco di prova: servirebbero prima più domande, tenendone una parte da parte per verificare.

### E con un vero assistente?

Il banco misura la sola ricerca. Un assistente invece sceglie le parole, filtra, riprova. Ho quindi fatto le 60 domande a **Claude Sonnet**, tramite Claude Code da riga di comando (`claude -p`). Aveva solo gli strumenti di hass-mcp, in sola lettura, collegati alla mia vera casa. Una conversazione per domanda, due configurazioni: solo parole (vettori spenti), e ibrida. Gli si chiedeva di finire con le entità che avrebbe usato.

| Per domanda (60 domande, una conversazione ciascuna) | Solo parole | Ibrida |
|---|---|---|
| Entità giusta al primo posto (lista originale) | 83% | 88% |
| Entità giusta al primo posto (dopo la rilettura) | 92% | **97%** |
| Entità giusta tra quelle citate (dopo la rilettura) | 98% | 97% |
| Chiamate di strumenti | 1,6 | 1,5 |
| Token letti dalla conversazione | 59.000 | 58.700 |
| di cui risposte degli strumenti (mediana) | 843 | 1.101 |
| Durata (mediana) | 7,4 s | 7,7 s |

La «rilettura» è lo stesso metodo del primo articolo. Su 6 domande il modello ha trovato risposte giuste che mancavano alla mia lista, e le ho verificate nei registri. Per esempio il gruppo MQTT che comanda tutti i faretti del soggiorno, o la potenza istantanea della casa misurata dall'Ecojoko. Altre risposte sono state rifiutate: il router al posto della box, le telecamere per «qualcuno si aggira».

Saltano all'occhio quattro cose.

**L'assistente fa molto meglio della sola ricerca**: dal 92 al 97% di prime scelte giuste, contro il 70-75% del banco. Non cerca la frase dell'utente, la riscrive. «Coupe la prise du frigo du garage» (spegni la presa del frigo del garage) diventa `prise frigo garage`: il verbo sparisce, e con lui il fallimento dell'ibrida visto sopra. Aggiunge un filtro (`domain: light`) quando la domanda parla di luci. Traduce, e rilancia una seconda ricerca quando la prima non lo convince. Ha scelto la modalità `hybrid` in più dell'80% delle ricerche senza che glielo chiedessimo, perché la descrizione dello strumento la consiglia.

**L'ibrida vince 3 domande e non ne perde nessuna.** Sono +5 punti di prime scelte giuste, con un intervallo da 0 a +12. È poco, ma stavolta tutto va nella stessa direzione. I tre guadagni sono istruttivi:
*   «Freezing Outside»: il nome esatto, che il modello stesso ha riscritto in `outdoor temperature`. Con le sole parole si è fermato alla temperatura esterna. Con l'ibrida, una seconda ricerca (`freeze frost outside`) ha trovato il sensore giusto per significato.
*   «Le linge est-il sec» (il bucato è asciutto?): solo i vettori trovano `binary_sensor.clothes_dryer`.
*   «La box internet marche bien» (la box internet funziona?): l'ibrida trova lo stato della connessione della Livebox. Con le sole parole trova quello del router.

**I token non sono dove ci si aspetta.** Una conversazione legge circa 59.000 token. Quasi tutti vengono dalle istruzioni di Claude Code e dalla descrizione dei 36 strumenti. La risposta della ricerca pesa circa 1.000 token. Scegliere un motore migliore non costa quasi niente in token. Un motore che sbaglia costa un'azione sbagliata.

**I fallimenti rimasti sono domande ambigue, non ricerche fallite.** Per «qualcuno si aggira intorno alla casa» il modello ha guardato le telecamere invece dei rilevatori di persone. Per «il vino è al fresco?» ha preso la temperatura della cantina invece della cantinetta. Anche una persona avrebbe potuto esitare.

### Cosa vuol dire per un assistente

*   **Il primo risultato conta più della media.** Un assistente che agisce («spegni», «stacca») prende spesso il primo. Una ricerca che mette la risposta giusta al secondo posto non è «quasi giusta»: spegne la luce sbagliata.
*   **Il contesto di ogni risultato aiuta il modello a dubitare.** Lo script della porta del garage arriva senza nessuna parola corrispondente (`matched` vuoto), solo con una similarità. Un modello ben istruito può notarlo, e chiedere conferma prima di fermare una porta.
*   **La dimensione della risposta non cambia.** Circa 1.000 token a ricerca, qualunque sia il motore. Il costo dell'ibrida è altrove: installare il modello, e 20 secondi per costruire l'indice.

### Cosa non ho misurato

*   **Più passaggi.** Ogni domanda è stata fatta all'assistente una volta sola, e un LLM non risponde sempre allo stesso modo. Lo scarto di 5 punti tra parole e ibrida meriterebbe tre o cinque passaggi.
*   **Altre case.** 60 domande scritte sulla *mia* casa, con i *miei* nomi. Una casa con nomi puliti nell'interfaccia, in una sola lingua, darebbe altri numeri, probabilmente più favorevoli alle parole.
*   **Altri modelli di embedding.** La classifica MTEB ne elenca decine, più grandi e spesso migliori. Il mio è stato scelto per le sue dimensioni e le sue lingue.

## Cosa dice la serie

Quattro articoli, tre idee.

1.  **Un LLM conosce solo quello che uno strumento gli dà da leggere.** Tutta casa mia sono 922.000 token. Una buona ricerca sono 1.000 token, con dentro la riga giusta. La qualità della ricerca fissa il tetto della risposta.
2.  **L'ontologia fa il grosso del lavoro.** Dire dove sono le cose (il grafo) e di che tipo sono (il vocabolario) porta la ricerca da 0,43 a 0,78, senza modello, in tre lingue. È il pezzo che rende di più, e quello di cui si parla di meno.
3.  **I vettori completano, non sostituiscono.** Da soli fanno 0,46. Aggiunti alle parole, vincono le parafrasi e i comandi che le parole mancano, e ne perdono altri. Combinare due motori richiede di sapere quanto vale ciascuno, e si può misurare.

Se colleghi un LLM ai tuoi dati, casa o no: comincia col descrivere cosa esiste e come si chiama. Aggiungi i vettori dopo, per quello che le parole non sanno fare. E costruisci un piccolo banco di prova prima di credere a qualsiasi cosa, compreso quello che scrivo qui.

Questo lavoro ha prodotto [una correzione per hass-mcp](https://github.com/mmornati/hass-mcp/pull/177): la classe `moisture` ora viene letta in base al dominio (un livello di umidità su un sensore, una perdita su un sensore binario). Sul banco, le parole passano da 0,78 a 0,80, e le domande «stanza e tipo» dell'ibrida arrivano a 1,00. Per la fusione ho provato tre varianti: punteggi di parole riportati alla stessa scala a ogni domanda, una fusione per ranghi che dà meno peso ai vettori, e un tetto per i risultati trovati dal solo significato. Nessuna fa meglio in modo misurabile, e la migliore rompe «il bucato è asciutto?». La fusione resta quindi com'è, in attesa di un banco più grande.

## Come è stato fatto

Il banco di prova è quello del [primo articolo](/it/perche-un-llm-non-trova-la-luce-del-soggiorno/): 60 domande in cinque famiglie, risposte giuste scelte nei registri e poi completate rileggendo i primi cinque risultati di ogni motore, una copia congelata di casa mia del 12 dicembre 2026, hass-mcp 1.1.3, un MacBook con chip M4. L'ibrida è la modalità `hybrid` di `search_entities`, come gira a casa mia. La fusione per ranghi combina le stesse due liste di 50 candidati, con la formula di Cormack e colleghi. Il test dall'inizio alla fine ha usato Claude Code 2.1.337 in modalità `claude -p`, con il modello Sonnet, senza strumenti integrati e senza altri server MCP oltre a hass-mcp 1.1.3 in sola lettura. Due server sono rimasti accesi per tutto il test, uno senza vettori e uno con l'indice pronto. Le 120 conversazioni sarebbero costate circa 3 dollari ai prezzi dell'API. Gli intervalli sono bootstrap appaiati a 10.000 estrazioni. Il testo è stato scritto con Claude Code, e ogni numero viene da una misura fatta quel giorno.

## Fonti

*   G. V. Cormack, C. L. A. Clarke, S. Büttcher, [*Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods*](https://doi.org/10.1145/1571941.1572114), SIGIR 2009.
*   Anthropic, [*Introducing Contextual Retrieval*](https://www.anthropic.com/news/contextual-retrieval), 19 settembre 2024.
*   N. Thakur et al., [*BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*](https://arxiv.org/abs/2104.08663), NeurIPS 2021 Datasets and Benchmarks.
*   S. Robertson, H. Zaragoza, [*The Probabilistic Relevance Framework: BM25 and Beyond*](https://doi.org/10.1561/1500000019), 2009.
*   N. Muennighoff et al., [*MTEB: Massive Text Embedding Benchmark*](https://arxiv.org/abs/2210.07316), EACL 2023.
*   K. Järvelin, J. Kekäläinen, [*Cumulated Gain-Based Evaluation of IR Techniques*](https://doi.org/10.1145/582415.582418), ACM TOIS, 2002 (il nDCG, calcolato anche dal banco).
*   B. Efron, R. J. Tibshirani, *An Introduction to the Bootstrap*, Chapman & Hall, 1993.
*   [hass-mcp: grafo della casa e ricerca di entità](https://mmornati.github.io/hass-mcp/home-search/).
