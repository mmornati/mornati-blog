---
title: "Cercare in casa (2/4): una casa è un grafo"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- ontology
date: '2026-12-17T18:00:00+01:00'
draft: false
slug: una-casa-e-un-grafo-lontologia-spiegata-con-home-assistant
translationKey: home-search-02
series:
- Cercare in casa
series_order: 2
cover: cover.jpg
showHero: true
keyfigure: 'Il grafo e 28 concetti: MRR da 0,43 a 0,78, senza nessun modello'
description: "Un'ontologia è una descrizione esplicita di cosa esiste in un dominio e di come le cose sono collegate. In una casa: piani che contengono stanze, stanze che contengono dispositivi, dispositivi che espongono entità, e parole per indicare ogni tipo di cosa. Cosa vuol dire, perché Home Assistant ne ha già una senza dirlo, come hass-mcp la usa per cercare, e quanto rende: su 60 domande la ricerca passa da un MRR di 0,43 a 0,78, senza un modello di IA."
summary: "La parola fa paura, l'idea è semplice: dire cosa esiste, di che tipo è, e come è collegato. Gruber, Brick, SAREF, Matter e SKOS in poche righe, poi la piccola ontologia che hass-mcp costruisce dai registri di Home Assistant, e la ricerca per parole che ci si appoggia. I numeri riservano una sorpresa: il grafo da solo non porta quasi niente, è con il vocabolario che cambia tutto. E un errore di vocabolario, trovato dal banco di prova."
---

Nel [primo articolo](/it/perche-un-llm-non-trova-la-luce-del-soggiorno/) abbiamo visto il problema: perché un assistente IA trovi «la luce del soggiorno» tra le 4.782 entità di casa mia, serve uno strumento che gli restituisca dieci righe giuste. E la ricerca più semplice, per sottostringa, ne trova una buona solo una volta su sei.

Prendiamo una domanda del banco di prova: **«humidité de la cave»**, umidità della cantina (casa mia parla francese). Il sensore che risponde si chiama `sensor.temperature_sensor_cave_humidity`. Niente nell'entità stessa dice che è in cantina: è il suo dispositivo a essere registrato nella stanza «Cave». E in una domanda in italiano («umidità della cantina») nessuna parola corrisponderebbe. Per trovarlo bisogna sapere due cose che il nome non dice: **dove si trova**, e **di che tipo è**.

È esattamente quello che porta un'ontologia.

## In parole semplici

### Un'ontologia dice cosa esiste e come è collegato

La parola viene dalla filosofia, dove indica lo studio di ciò che esiste. In informatica la definizione più citata è quella di Tom Gruber, del 1993: **una specificazione esplicita di una concettualizzazione**. Detto in altro modo: si scrive nero su bianco come si divide un dominio in cose, tipi di cose e relazioni tra loro, perché dei programmi (e delle persone) lo condividano.

Una casa si presta benissimo. La si può descrivere con quattro tipi di cose e qualche relazione:

```mermaid
flowchart LR
  F[Piano<br/>Piano terra] -->|contiene| A[Stanza<br/>Salon]
  A -->|contiene| D[Dispositivo<br/>light_salon]
  D -->|espone| E[Entità<br/>light.light_salon]
  E -->|è di tipo| K[Luce<br/>dominio light]
  K -.->|si dice anche| W[«luce», «lampada»,<br/>«light», «lumière»]
  E -.->|porta| L[Etichette, alias]
```

Ci sono tre ingredienti, e ognuno conta:

*   **Dei tipi** (si dice anche *classi*): piano, stanza, dispositivo, entità, e per le entità tipi più fini (luce, tapparella, sensore di umidità, presa).
*   **Delle cose** (delle *istanze*): *il mio* soggiorno, *la mia* lampada del soggiorno.
*   **Delle relazioni**: un piano *contiene* stanze, un dispositivo *espone* entità, un'entità *è di tipo* luce.

Disegnate, le relazioni formano un **grafo**: nodi collegati da frecce. Da qui il titolo.

Spesso si aggiunge un quarto ingrediente, più modesto: **un vocabolario**. Il tipo «luce» ha un nome ufficiale e dei sinonimi, in più lingue. È l'idea dello standard **SKOS** del W3C (2009): ogni concetto ha un'etichetta preferita (`prefLabel`) ed etichette alternative (`altLabel`), e i concetti possono essere più ampi o più stretti l'uno dell'altro.

### Ne usi già una

L'edilizia e la domotica hanno le loro ontologie ufficiali. **Brick** (2016) descrive le apparecchiature di un edificio e le loro relazioni, perché i software di gestione tecnica parlino la stessa lingua. **SAREF**, normalizzata all'ETSI nel 2015, descrive gli apparecchi connessi e cosa sanno fare. E **Matter**, lo standard della casa connessa, ha il suo modello: un dispositivo è un *nodo* con dei *punti di accesso*, che portano dei *cluster* (accendere, regolare la luminosità), e un «tipo di dispositivo» (una lampada dimmerabile, per esempio) è definito dai cluster che deve avere.

Home Assistant non pronuncia mai la parola. Ma i suoi **registri** sono un'ontologia: il registro dei piani, delle stanze, dei dispositivi, delle entità e delle etichette (piani ed etichette sono arrivati con la 2024.4). Ogni entità ha un **dominio** (`light`, `cover`, `sensor`) e spesso una **classe di dispositivo** (`humidity`, `temperature`, `moisture`) che dicono di che tipo è. C'è tutto. Manca solo qualcuno che metta insieme i pezzi.

### Perché è utile a un LLM

Un modello non vede i registri. Vede quello che lo strumento gli restituisce. Un'ontologia cambia tre cose:

1.  **Lo strumento può cercare con quello che il nome non dice.** «cantina» trova un sensore il cui solo dispositivo è in cantina. «umidità» trova un sensore la cui sola classe dice `humidity`.
2.  **La risposta porta con sé il suo contesto.** Invece di `light.light_salon`, il modello riceve «light_salon, una luce, nel Salon, al piano terra». Può scegliere tra due candidati, e spiegare la sua scelta.
3.  **Il modello può filtrare.** «Le luci del primo piano» diventa una ricerca con un filtro `floor`, invece di dieci richieste a caso.

È la stessa intuizione di approcci più ambiziosi come **GraphRAG** di Microsoft (2024), che costruisce un grafo di conoscenza a partire da documenti per cercarci meglio. Qui non serve costruirlo con un modello: la casa ce l'ha già.

## Sotto il cofano

### Il grafo di hass-mcp

hass-mcp legge i registri di Home Assistant e li unisce in un solo grafo. Ogni entità riceve il suo nome, dominio, classe, stanza, piano, dispositivo, produttore, etichette e alias. La regola importante è l'**ereditarietà**: quando l'entità non ha una stanza, prende quella del suo dispositivo. A casa mia è il caso di 1.880 delle 1.896 entità che hanno una stanza.

Una chiamata a `get_home_structure` restituisce tutta la casa: 4 piani, 30 stanze, 598 dispositivi, 4.784 entità (il 12 dicembre). Una ricerca restituisce, per ogni risultato, questo contesto e cosa ha corrisposto:

```json
{
  "entity_id": "light.light_salon",
  "domain": "light",
  "area": "Salon",
  "floor": "Rez-de-chaussé",
  "device": "light_salon",
  "score": 0.96,
  "matched": { "lumiere": "concept", "salon": "name" }
}
```

`matched` dice al modello *perché* questo risultato è lì: «lumière» (luce) è stato riconosciuto come un tipo (un concetto), «salon» è stato trovato nel nome.

### La ricerca per parole sul grafo

Il motore di parole di hass-mcp fa quello che i motori di ricerca classici fanno da trent'anni, adattato a una casa:

*   **Normalizzare.** Tutto in minuscolo, senza accenti («umidità» diventa `umidita`), plurali semplificati («volets roulants» diventa `volet roulant`), e le parole vuote tolte (159 in francese, inglese e italiano: «est-ce que le», «the», «del»).
*   **Cercare in campi pesati.** Una parola trovata nel nome, in un alias o nel tipo vale 3. Nella stanza, 2,5. Nell'identificativo, in un'etichetta o nel dominio, 2. Nel piano o nel dispositivo, 1,5. Nel produttore, 1. È l'idea di **BM25F** (Robertson e Zaragoza, 2004): una parola non vale lo stesso a seconda di dove la si trova.
*   **Premiare le parole rare.** A casa mia «sensor» compare in più di 2.000 identificativi e non dice quasi niente. «humidity» compare in 34 e dice molto di più. Ogni parola è pesata per la sua rarità, come in BM25.
*   **Esigere che la domanda sia coperta.** Il punteggio è moltiplicato per il quadrato della quota di parole della domanda che sono state trovate. Un'entità che risponde a «umidità» e a «cantina» passa molto avanti a una che risponde solo a «cantina».

### Il vocabolario: 28 concetti

È la parte dell'ontologia che dice «di che tipo». hass-mcp ha **28 concetti**, e ognuno collega delle parole, in tre lingue, a domini e classi di dispositivo di Home Assistant. Il concetto «luce» raggruppa 16 parole (lumière, lampe, éclairage, spot, plafonnier, ampoule, light, lamp, bulb, luce, luci, lampada…) e punta al dominio `light`. Il concetto «umidità» punta al dominio `humidifier` e alle classi `humidity` e `moisture`.

Accanto, **32 gruppi di sinonimi** collegano le parole di una stessa idea: salon, séjour, living room, lounge, soggiorno. È l'`altLabel` di SKOS, fatto in casa.

Quando chiedi «luce del soggiorno», «luce» non ha bisogno di comparire nel nome: basta che l'entità sia del dominio `light`.

## I numeri

Per isolare quanto rende ogni pezzo, ho fatto girare il motore di parole di hass-mcp sulle 60 domande del banco, aggiungendo i pezzi uno alla volta.

| Cosa vede il motore | MRR [intervallo al 95%] | 1° risultato giusto |
|---|---|---|
| Sottostringa nel nome | 0,17 [0,08; 0,27] | 17% |
| Parole, solo su nome e identificativo | 0,43 [0,32; 0,54] | 33% |
| + il grafo (stanza, piano, dispositivo, etichette, alias) | 0,47 [0,35; 0,59] | 40% |
| + il vocabolario (28 concetti, 32 gruppi di sinonimi) | **0,78** [0,69; 0,87] | **70%** |

E per famiglia di domande (MRR):

| Cosa vede il motore | Nomi esatti | Stanza e tipo | Altre lingue | Parafrasi | Comandi |
|---|---|---|---|---|---|
| Solo nome | 1,00 | 0,36 | 0,09 | 0,33 | 0,48 |
| + grafo | 1,00 | 0,48 | 0,09 | 0,36 | 0,53 |
| + vocabolario | 0,95 | **0,93** | **0,90** | 0,45 | 0,75 |

Saltano all'occhio tre cose.

**Il grafo da solo rende poco.** +0,04 di MRR (intervallo da +0,01 a +0,08): reale, ma piccolo. Migliora 5 domande e ne peggiora una. Sapere che un sensore è in cantina non serve a molto se non si sa che `humidity` vuol dire «umidità».

**Con il vocabolario cambia tutto.** +0,32 (intervallo da +0,20 a +0,43), 25 domande migliorate, 5 peggiorate. Le domande «stanza e tipo» passano da 0,48 a 0,93, e quelle in inglese e in italiano da 0,09 a 0,90. Il grafo dice *dove*, il vocabolario dice *cosa*, ed è insieme che rispondono. Sono le due metà della stessa ontologia.

**Non c'è ancora nessun modello di IA.** Tutto questo gira con l'installazione di base di hass-mcp: un dizionario di 28 concetti e dei registri uniti. Il prezzo è il tempo: 33 ms a ricerca sul solo nome, 176 ms con tutto (mediana sul mio portatile), perché ogni entità ha molti più campi da esaminare.

### Cosa non fa l'ontologia

**Non capisce le frasi.** Le parafrasi restano a 0,45. «Le linge est-il sec ?» (il bucato è asciutto?) trova per primo `binary_sensor.pompe_cave_a_sec`, il rilevatore di marcia a secco della pompa della cantina: la parola *sec* (secco) c'è, il senso no. «Combien consomme la maison en ce moment ?» (quanto consuma la casa adesso?) trova `media_player.maison`, una cassa che si chiama «Maison».

**Codifica delle scelte, e una scelta può essere sbagliata.** Alla domanda «humidité de la cave» il primo risultato è `binary_sensor.water_sensor_cave_water_leak`, il mio rilevatore di perdite d'acqua. Perché? In Home Assistant la classe `moisture` di un sensore binario vuol dire «bagnato o asciutto», cioè una perdita. Il vocabolario di hass-mcp l'ha messa sia in «umidità» sia in «perdita». Il banco di prova l'ha mostrato in una riga, e la correzione è una riga anche lei. È il grande vantaggio di un'ontologia: quando sbaglia, si vede dove, e si sa come correggere.

## Da ricordare

*   Un'ontologia vuol dire **dire cosa esiste, di che tipo è, e come è collegato**, in modo abbastanza esplicito perché un programma se ne serva.
*   Home Assistant ne ha già una: i registri di piani, stanze, dispositivi ed entità, i domini e le classi. La maggior parte degli strumenti non mette insieme i pezzi.
*   La sola struttura (dove sta cosa) rende poco. **Struttura e vocabolario (di che tipo, e come si dice) portano il MRR da 0,43 a 0,78**, senza modello di IA, in tre lingue.
*   Un'ontologia sbaglia in modo leggibile. Il banco di prova ha trovato un errore di vocabolario, e l'ha localizzato.
*   Quello che non sa fare: capire una frase che non contiene nessuna delle parole giuste. È il tema del prossimo articolo.

**Prossimo articolo, sabato:** cercare per significato. Cos'è un embedding, come «dove fa freddo fuori» trova `binary_sensor.freezing_outside` senza nessuna parola in comune, e perché i vettori da soli fanno peggio di questo dizionario di 28 concetti.

## Come è stato fatto

I numeri vengono dal banco di prova descritto nel primo articolo: 60 domande su una copia congelata di casa mia del 12 dicembre 2026, il codice di hass-mcp 1.1.3, un MacBook con chip M4. Per togliere il vocabolario, il banco sostituisce le funzioni di concetti e sinonimi di hass-mcp con funzioni vuote. Per togliere il grafo, cancella stanza, piano, dispositivo, produttore, etichette e alias di ogni entità. Gli intervalli sono bootstrap appaiati a 10.000 estrazioni. Il testo è stato scritto con Claude Code.

## Fonti

*   T. R. Gruber, *A Translation Approach to Portable Ontology Specifications*, Knowledge Acquisition 5(2), 1993, [doi:10.1006/knac.1993.1008](https://doi.org/10.1006/knac.1993.1008).
*   B. Balaji et al., [*Brick: Towards a Unified Metadata Schema For Buildings*](https://doi.org/10.1145/2993422.2993577), BuildSys 2016, e [brickschema.org](https://brickschema.org/).
*   ETSI, [SAREF, *Smart Applications REFerence ontology*](https://saref.etsi.org/), TS 103 264 (prima versione nel 2015).
*   W3C, [*SKOS Simple Knowledge Organization System Reference*](https://www.w3.org/TR/skos-reference/), 2009.
*   Connectivity Standards Alliance, specifica Matter, capitolo «Data Model»; [una presentazione leggibile del modello di dati](https://handbook.buildwithmatter.com/how-it-works/data-model/).
*   Home Assistant, [note di rilascio 2024.4](https://www.home-assistant.io/blog/2024/04/03/release-20244/) (piani ed etichette).
*   S. Robertson, H. Zaragoza, M. Taylor, [*Simple BM25 Extension to Multiple Weighted Fields*](https://doi.org/10.1145/1031171.1031181), CIKM 2004; S. Robertson, H. Zaragoza, [*The Probabilistic Relevance Framework: BM25 and Beyond*](https://doi.org/10.1561/1500000019), 2009.
*   D. Edge et al., [*From Local to Global: A Graph RAG Approach to Query-Focused Summarization*](https://arxiv.org/abs/2404.16130), preprint, 2024.
*   [hass-mcp: grafo della casa e ricerca di entità](https://mmornati.github.io/hass-mcp/home-search/).
