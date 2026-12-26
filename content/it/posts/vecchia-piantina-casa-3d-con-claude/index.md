---
title: "Da una piantina quasi illeggibile a una casa che visito in 3D"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- threejs
- webgl
- 3d
- javascript
- floor-plan
- photogrammetry
- home
date: '2027-01-14T09:00:00+01:00'
draft: false
slug: vecchia-piantina-casa-3d-con-claude
translationKey: old-floor-plan-to-3d-house
cover: cover.jpg
showHero: true
keyfigure: '1 vecchia scansione, 20 minuti per la prima visita'
description: "Avevo una brutta scansione della piantina di casa e un mucchio di foto normali. Le ho date a Claude Opus 5.6 per provare le sue capacità in 3D: 20 minuti dopo avevo delle piante pulite e una casa da visitare nel browser. Come ha fatto, quali script si è scritto, una foto del drone confrontata con il 3D dalla stessa posizione, cosa fanno gli altri strumenti, e cosa è ancora sbagliato."
summary: "La mia casa è del 1972, è stata ristrutturata verso il 2007, e l'unica piantina è una scansione piena di buchi. L'ho data a Claude Opus 5.6 insieme alle mie foto, per vedere fin dove arrivava in 3D. Ha ridisegnato le piante, costruito una visita 3D che funziona offline nel browser, e scritto da solo i suoi strumenti, dal calcolo della luce al controllo che nessun letto blocchi una porta. Con una vera foto del drone accanto alla vista 3D, gli altri strumenti che ho trovato, e gli errori che ho lasciato."
---

La mia casa è stata costruita nel 1972. Il vecchio proprietario l'ha ristrutturata verso il 2007 o 2008, e ci ha lasciato l'unica piantina che abbiamo: un foglio A4 scansionato, con i colori pieni di buchi, quote troppo piccole per essere lette e qualche numero aggiunto a penna. La cantina è contata nella superficie totale, ma nessuno l'ha disegnata.

Ho anche quello che hanno tutti: le foto. Quelle della visita prima dell'acquisto, del trasloco, dei lavori sulla facciata, qualche ripresa col drone, la cantina.

Pochi giorni dopo l'uscita di [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) ho voluto provarlo in 3D su qualcosa di reale. In [Hermetic](/it/hermetic-escape-room-3d-in-una-scheda/) le stanze le inventava lui, e nessuno poteva dire che erano sbagliate. Casa mia è diversa: ci abito, e vedo ogni errore.

Quindi ho chiesto due cose: delle vere piante riutilizzabili e, «se possibile», una mappa 3D da visitare, dentro e fuori.

## Stesso drone, stessa posizione

Comincio dal risultato. Sopra, una foto scattata con il mio drone. Sotto, la casa in 3D, vista dallo stesso punto:

![Sopra, una foto della casa scattata con il drone. Sotto, il modello 3D visto dalla stessa posizione, con lo stesso tetto, lo stesso parcheggio e lo stesso vialetto](/images/old-floor-plan-to-3d-house/drone-photo-vs-3d.jpg)

*Ho sfocato una persona e le targhe. Niente è stato spostato, in nessuna delle due immagini.*

La camera della seconda immagine non è messa a occhio. Durante il lavoro Claude ha calcolato dove si trovava il drone, partendo dagli angoli del tetto visibili nella foto: a circa 33 metri di altezza, dal lato della strada. Per il confronto ho riusato quella posizione.

Il tetto, l'ingresso, il vialetto, il parcheggio e il laboratorio a destra sono al loro posto. Una precauzione per leggere questa immagine: il giardino è stato posizionato *usando* questa foto e una seconda, quindi è normale che corrisponda. La casa, invece, viene dalla piantina.

Si può anche giocare a trovare le differenze. Le finestre del tetto sono un po' spostate. Le siepi sono più magre delle mie. E l'albero piangente dietro casa è calvo, anche se ha le sue foglie quando ci cammini accanto.

## Cosa ho dato, cosa ho ricevuto

**In ingresso**: la scansione, un messaggio e l'accesso alle mie foto. Ho un mio strumento di ricerca davanti alle foto di Proton, [proton-faces](/it/proton-faces-search-proton-photos/), e Claude ci ha trovato gli album giusti da solo, in sola lettura. Ha lavorato soprattutto su miniature da 512 pixel.

**In uscita**, venti minuti dopo il mio messaggio:

- un PDF di sei pagine A3: i piani, le facciate, una sezione e una lista di 14 punti da misurare;
- dei file DXF, per un programma di disegno;
- un file HTML che si apre nel browser, offline, dove si cammina dal giardino alla cantina e fino al primo piano.

Ecco lo stesso angolo della casa, prima e dopo:

![A sinistra, la vecchia scansione con i colori bucati e i numeri a mano. A destra, la pianta ridisegnata con muri, porte e quote pulite](/images/old-floor-plan-to-3d-house/old-plan-new-plan.jpg)

Il dettaglio che preferisco è il colore delle quote. **Nero**: letto sulla piantina originale. **Blu**: misurato sulla scansione, con 5 cm di margine. **Arancione**: stimato dalle foto, da verificare. Una pianta che dice da dove vengono i suoi numeri è molto più utile di una pianta che sembra sicura di sé.

Ha anche confrontato le superfici disegnate con quelle scritte sulla scansione. Quasi tutte le stanze del piano terra stanno entro il 2%. Alcune no: 10% di differenza per l'ingresso, 27% per un bagnetto al primo piano. Lì il disegno e i numeri dell'originale semplicemente non vanno d'accordo.

## Come si passa da immagini piatte al 3D?

Non c'è un passaggio magico in cui le foto diventano una casa. Ogni fonte fa un lavoro:

- **la piantina** dà i muri e la scala;
- **le foto** danno quello che una piantina non dice mai: i materiali, i mobili, la pendenza del tetto, l'aspetto della cantina;
- **io** do il resto, perché la casa la conosco.

Tutto finisce poi in un solo piccolo file, in metri. Un muro è un rettangolo, con le sue aperture:

```js
// una porta, da 13,10 m a 13,90 m lungo il muro, alta 2,04 m
w([12.80,6.36,16.42,6.46], [['porte',13.10,13.90,0,2.04]]),
```

Questo file è lungo 113 righe, ed è lui il vero prodotto. Le piante, i DXF e il 3D sono tutti generati da lì:

```mermaid
flowchart LR
  S[Vecchia scansione] --> M["modele.mjs<br/>la casa, in metri"]
  P[Foto] --> M
  U[Le mie correzioni] --> M
  M --> A[Piante PDF e DXF]
  M --> B[Visita 3D nel browser]
  M --> C[GLB per un programma 3D]
```

Quindi, quando correggo una porta, la correggo dappertutto.

## «Si può fare tutto molto più realistico?»

La prima versione 3D era giusta, ma sembrava un gioco degli anni '90. Ho scritto una sola frase: perfetto, ma si può fare tutto molto più realistico e definito? Ventisei minuti dopo:

![Il soggiorno nella prima versione, con colori piatti e un blocco al posto del divano, poi nella versione finale con luce vera, muro di mattoni, tende e piante](/images/old-floor-plan-to-3d-house/living-room-first-version-vs-final.jpg)

Prima è tornato a guardare le foto, stanza per stanza. Il muro di mattoni bianchi, il parquet di rovere in mezzo alle piastrelle grigie e il muro blu vicino alla finestra stretta sono davvero i miei. I divani e le piante si ispirano alle foto, non sono copie.

![Sei viste della visita 3D: la cucina, la sala da pranzo, la cantina, la terrazza, una camera al primo piano e l'ingresso](/images/old-floor-plan-to-3d-house/rooms.jpg)

Nel file non c'è nessuna foto, e nessun modello 3D scaricato. Il legno, le piastrelle, i mattoni, le foglie e i mobili sono tutti fatti dal codice.

## Gli strumenti che si è costruito

È la parte che mi ha sorpreso di più. Io non ho installato programmi 3D, e nemmeno Claude. Ha cercato Blender sul mio Mac, non l'ha trovato, ed è andato avanti senza. Quando gli serviva uno strumento, lo ha scritto:

| Serviva... | Quindi ha scritto... |
| --- | --- |
| Disegnare le piante | un generatore per le pagine e i file DXF |
| Avere una luce realistica | un piccolo ray tracer, che segue la luce mentre rimbalza tra più di un milione di triangoli |
| Sapere da dove è stata scattata una foto | uno script che ritrova la posizione della fotocamera partendo da punti conosciuti |
| Guardare il proprio lavoro | uno script che apre Chrome, visita le stanze e fa gli screenshot |
| Controllare che si possa visitare tutto | un robot che cammina dal giardino fino a ognuno dei 24 luoghi |

La luce viene calcolata una volta sola, in circa 25 secondi, poi salvata nella pagina. Per questo la visita gira a 60 fotogrammi al secondo sul mio Mac.

Non è andato tutto liscio. Il primo calcolo della luce era così lungo che è stato fermato, e un altro dava immagini rotte. La causa: una manciata di superfici con una direzione non valida, quindi qualche valore «non è un numero» che contaminava tutto quello che toccava. Corretto l'errore, lo stesso calcolo è passato da 52 secondi a 6. Senza guardare i propri screenshot, avrebbe consegnato quello.

### Misurare con una foto

Lo script più utile è quello della fotocamera. Prendete una foto in cui si riconoscono alcuni punti presenti anche sulla piantina: l'angolo di un muro, il telaio di una porta. C'è una sola posizione da cui quei punti cadono al posto giusto nell'immagine. Trovatela, e la foto diventa un metro.

È servito tre volte:

- **Il laboratorio.** Ho detto che era nel posto sbagliato, e più in basso del parcheggio. Due foto del drone sono bastate per metterlo al punto giusto.
- **Il pilastro.** La scansione mostra un grosso blocco tra il soggiorno e la sala da pranzo. Ho detto che era un pilastro, «40 per 40 direi». Due foto hanno dato tra 36 e 46 cm.
- **La porta della cucina.** Ho detto soltanto che la doppia porta scorrevole era molto più larga e centrale. Due foto hanno dato 1,90 m, con circa 10 cm di margine. Nella prima versione era 1 m.

## Le correzioni, ovvero perché serve ancora una persona

Dopo la prima versione ho lasciato dei commenti direttamente sul PDF, come farei con un collega: «questa si apre verso l'interno, cerniere a sinistra». Otto commenti, più qualche messaggio nella conversazione. Quasi tutti parlavano di porte. Una piantina bucata non dice da che parte si apre una porta, quindi Claude aveva scelto, e spesso male.

Due meritano di essere raccontati.

**Le facciate allo specchio.** Due delle quattro facciate erano disegnate al contrario, destra e sinistra invertite. Il 3D era giusto, e questo mi ha confuso: ho chiesto se era voluto. Non lo era. La piantina ha il sud in alto, una trappola perfetta.

**Il letto davanti al bagno.** Nel 3D il mio letto bloccava una porta:

![A sinistra, il letto e il comodino bloccano la porta del bagno. A destra, il letto è spostato e la porta è libera](/images/old-floor-plan-to-3d-house/bed-in-front-of-the-door.jpg)

Nessun test poteva vederlo, perché nessuno lo cercava. Claude ha spostato il letto seguendo le mie foto, poi ha scritto un nuovo controllo: nessun mobile davanti a un'apertura, in tutta la casa. **Una mia osservazione è diventata una regola per tutte le stanze.** Per me è questo il modo giusto di lavorare con un agente.

## Allora i programmi non servono più?

Ho guardato cosa fanno gli altri. L'idea non è nuova, e si muove in fretta.

**Gli strumenti classici** ci sono sempre. [Sweet Home 3D](https://www.sweethome3d.com/) è gratuito e open source, e la casa la disegni tu. [openPlan3D](https://github.com/laanlabs/openPlan3D) lo fa nel browser, anche lui open source, e accetta le scansioni di un iPhone recente. [Polycam](https://poly.cam/blog/2d-to-3d-home-layouts-a-beginner-s-guide) può partire dalla foto di una piantina o da una scansione col telefono, e per la scansione dichiara una precisione di poco più di un centimetro. Per delle quote esatte, andrei lì.

**La stessa cosa con Claude** ha già i suoi tutorial, come [quello di fal.ai](https://fal.ai/learn/tools/floor-plan-to-3d-home-with-claude), che va da una piantina a una pagina HTML. MeltFlex, che vende un servizio concorrente, [l'ha provata con diversi modelli](https://www.meltflexai.com/blog/claude-house-design), Opus 5.6 compreso. Le stanze sono al posto giusto. Ma una piantina non dice niente dell'esterno, quindi Claude ha inventato un rivestimento, un tetto e un camino. È esattamente quello che le mie foto hanno cambiato.

**La ricerca** è più prudente. [Blueprint-Bench](https://arxiv.org/abs/2509.25229) chiedeva ai modelli di disegnare la pianta di un appartamento partendo da una ventina di foto, e nient'altro. A settembre 2025 la maggior parte non faceva meglio del caso. Da allora i modelli sono cambiati, ma la lezione la tengo: le foto da sole non bastano, e anche una brutta piantina vale molto. [Pano2BIM](https://arxiv.org/abs/2611.00097) combina una piantina e una foto a 360°, come ho fatto io con foto normali, e presenta i suoi risultati come preliminari.

La mia risposta, quindi: **per un bisogno occasionale come il mio, non cerco più per prima cosa il programma**. Ho descritto quello che volevo, e gli strumenti sono stati scritti per il mio caso. Ma non direi che sostituisce gli altri:

- con Sweet Home 3D il divano lo sposterei io, con il mouse. Qui devo chiedere;
- una scansione col telefono misura. Claude deduce;
- e nessuno dei due sostituisce un architetto. Non ordinerò una cucina su questa pianta prima di aver misurato il muro.

## Cosa è ancora sbagliato

Potrei continuare a correggere, e so come: una frase e una foto ogni volta. Per una prova, mi sono fermato qui. Nella lista:

- **la cantina** è un'ipotesi. Nessuna piantina la mostra, e i suoi muri sono stati dedotti dalle foto;
- **le altezze** e la pendenza del tetto sono stimate;
- **il laboratorio** è chiuso: nessuna foto dell'interno, quindi niente è stato inventato;
- **il giardino** è un'approssimazione, con un albero calvo quando lo guardi dal cielo;
- **sul telefono**, la visita è stata solo simulata sul Mac.

Le 14 misure dell'ultima pagina aspettano ancora me e il mio metro.

Una parola sulla privacy. Il file della visita funziona offline e non contiene foto. Ma per costruirlo il modello ha dovuto guardare immagini di casa mia, ed è una scelta da fare sapendolo. Per le immagini di questo articolo sono più tranquillo: la casa era in vendita quando l'abbiamo visitata, nella primavera del 2020, quindi il suo annuncio online l'ha già avuto. Ho chiesto a Claude di cercarlo. Non ha ritrovato né l'annuncio né le foto, ma la vendita sì: l'indirizzo, la data, la superficie e il prezzo sono pubblici, come per la maggior parte delle vendite in Francia.

Il file della visita, invece, resta a casa mia. Un annuncio mostra qualche stanza; una visita completa, con tutte le porte, non ha bisogno di stare online.

## Cosa mi porto a casa

Dal mio primo messaggio all'ultima correzione sono passati 1 ora e 40 minuti, il 24 dicembre. Il codice finale pesa circa 155 KB, e non ne ho scritto una riga.

Il 3D fa effetto, ma ricorderò un'altra cosa. La vecchia piantina era brutta, le foto erano piccole, e nessuna era stata scattata per questo. Messe insieme, con qualcuno che conosce la casa per dire «no, non lì», sono bastate.

Se avete una vecchia piantina in un cassetto, provate. Date anche le foto, chiedete cosa è misurato e cosa è indovinato, e ditemi nei commenti quale porta si apriva dalla parte sbagliata.
