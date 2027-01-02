---
title: "Scrivo i miei articoli con un'IA. Cambiare una parola non dovrebbe richiedere una pull request"
url: https://blog.mornati.net/it/scrivo-i-miei-articoli-con-unia-cambiare-una-parola-senza-pull-request/
author: Marco Mornati
date: 2026-12-23
language: it
description: "Gli articoli di questo blog nascono dai miei appunti e diventano articoli in ore, a volte giorni, di lavoro con Claude Code: ricerche, dati, verifiche, test, tre lingue. Rivederli con le pull request funzionava per i grandi cambiamenti e intralciava per quelli piccoli: una parola, un paragrafo che volevo scrivere io, una bozza che non ero pronto a pushare. Così ho costruito una scrivania di revisione: l'articolo si apre in locale come un foglio di carta, lo correggo sul posto o lascio note a margine, e un solo comando passa tutto a Claude, che lo applica nelle tre lingue e risponde a ogni nota."
tags: ["ai","claude-code","writing","blogging","code-review","python","workflow"]
translations:
  en: https://blog.mornati.net/i-write-my-posts-with-an-ai-changing-one-word-shouldnt-need-a-pull-request.md
  fr: https://blog.mornati.net/fr/jecris-mes-articles-avec-une-ia-changer-un-mot-sans-pull-request.md
---

# Scrivo i miei articoli con un'IA. Cambiare una parola non dovrebbe richiedere una pull request

La maggior parte degli articoli di questo blog è scritta con un'IA. Non lo nascondo, e molti finiscono con un breve "come è stato fatto". Ma "scritto con un'IA" dice pochissimo di come va davvero, e la parte che mi ha richiesto più tempo per farla funzionare bene non è la scrittura. È la **revisione**: leggere la bozza, cambiare quello che non mi piace, e ottenere una nuova versione senza ricominciare da capo.

Questo articolo parla di quel giro: da dove nasce un articolo, come lo rivedevo, perché non funzionava più per i piccoli cambiamenti, e il piccolo strumento che ho costruito in questo blog per risolverlo. Forse conoscete già l'idea dalle mie slide: è lo stesso problema che ho risolto con [Peitho](https://blog.mornati.net/it/peitho-slide-scritte-con-ia-un-errore-non-riscrive-tutto/), in forma molto più piccola.

## 1. Un articolo nasce dagli appunti

Quasi ogni articolo parte da un progetto o da un'idea, e da un file di appunti. A volte dieci righe, a volte tre pagine. Non sono scritti per un lettore: mezze frasi, link, numeri che ricordo, cose che voglio dire in un certo ordine.

Do questi appunti a Claude Code, nel repository del blog. E dentro gli appunti ci sono tante istruzioni quanto contenuto:

- "**fai una ricerca** su questo", quando so che un argomento esiste ma non cosa è stato pubblicato;
- "**trova dei dati** su questa parte", quando un'affermazione ha bisogno di un numero;
- "**verifica questo**", quando non sono sicuro di ricordare bene;
- "**fai un test**", quando la risposta si può misurare invece di discuterla.

È l'ultima ad aver cambiato di più le cose. I numeri della serie [Cercare in casa](https://blog.mornati.net/it/perche-un-llm-non-trova-la-luce-del-soggiorno/) vengono da un benchmark di 60 domande su una copia congelata della mia casa, costruito e lanciato mentre gli articoli venivano scritti. Nell'[articolo sul PC che esagera](https://blog.mornati.net/it/un-pc-che-esagera-lo-stesso-alert-analizzato-tre-volte-da-unia/), l'agente ha interrogato il mio strumento di osservabilità per verificare ogni affermazione delle analisi dell'IA. Per [Peitho](https://blog.mornati.net/it/peitho-slide-scritte-con-ia-un-errore-non-riscrive-tutto/), la ricerca di mercato è venuta prima della prima riga di codice.

Poi vengono ore di scambi, a volte diversi giorni. L'agente fa il lavoro di fondo: le fonti, i dati, i test, la prima bozza, le versioni francese e italiana. A me restano l'idea, le scelte, cosa condivido e cosa tengo fuori dal blog, e l'ultima parola su ogni frase.

È quell'ultima parola che si è complicata.

## 2. Il primo giro: una pull request

All'inizio, la revisione passava da una pull request. L'agente ne apriva una con le tre lingue, io leggevo il diff, lasciavo qualche commento e scrivevo "vai". Un nuovo commit, una nuova lettura, e così via.

Funziona, e per un grande cambiamento è ancora lo strumento giusto: una sezione da riscrivere, una struttura da ripensare, un articolo da dividere in due. Ma per gran parte della revisione era troppo pesante:

- **Non sempre ero pronto a pushare.** Una bozza si muove ancora molto. Aprire una pull request per qualcosa che riscriverò domani è cerimonia.
- **Per una parola, dovevo descrivere dov'era.** "Nel secondo paragrafo dopo la tabella, la parola 'probabilmente'". Di solito l'agente la trovava. A volte cambiava anche la frase accanto, o riscriveva più del richiesto.
- **A volte volevo solo scriverlo io.** Un paragrafo che non mi somiglia, una battuta che non funziona: più veloce da scrivere che da spiegare. Ma se correggevo il francese a mano, l'inglese e l'italiano ora dicevano un'altra cosa.
- **Ogni commento era un andata e ritorno.** Cinque osservazioni erano cinque piccole conversazioni, o un lungo messaggio in cui descrivevo cinque punti a parole.

Niente di drammatico. È attrito, e l'attrito sull'ultimo passaggio vuol dire che l'ultimo passaggio si finisce per farlo male.

## 3. Lo stesso muro delle mie slide

Avevo già preso questo muro con le presentazioni. È tutta la storia di [Peitho](https://blog.mornati.net/it/peitho-slide-scritte-con-ia-un-errore-non-riscrive-tutto/): una volta che un agente rende veloce la scrittura, la parte lenta è tutto quello che viene dopo, e soprattutto **la piccola modifica precisa**. Indicare un elemento invece di descriverlo. Correggere una parola senza rigenerare la slide.

Peitho lo risolve per deck rivisti da più persone: un server, account, versioni, un server MCP per l'agente. Per il mio blog la situazione è molto più semplice. Sono l'unico revisore, sul mio portatile, e gli articoli sono file Markdown in un repository Git. La risposta può essere una pagina su localhost.

## 4. La scrivania di revisione

```sh
make review
```

apre `http://127.0.0.1:8791`, una pagina che chiamo la **scrivania di revisione** (*review desk*). L'articolo appare come un foglio di carta, reso dal suo Markdown, con un margine a destra. Da lì, due gesti coprono quasi tutto.

**Correggere sul posto.** Un doppio clic su un paragrafo (o il tasto `E`) apre il suo Markdown in un editor. Cambio quello che voglio e salvo: il testo va **direttamente nel file**. Sotto l'editor, un campo facoltativo dice perché, per Claude: "al passato", "troppo formale", "qui il lettore deve sorridere".

![Correggere un paragrafo sul posto: il Markdown del blocco, e una nota facoltativa per Claude](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093621/blog/blog/review-desk-writing-workflow/edit-in-place.jpg.jpg)

**Lasciare una nota.** Si passa sopra un paragrafo e si preme la nota (o `N`), oppure si selezionano alcune parole e si annota su quelle, oppure si usa la parte alta del margine per una nota su tutto l'articolo. Le note restano nel margine, accanto al loro paragrafo, come post-it sulla carta. Le parole a cui si riferiscono restano evidenziate nel testo.

![Due note nel margine di un articolo, ognuna attaccata alle parole che riguarda](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093622/blog/blog/review-desk-writing-workflow/margin-notes.jpg.jpg)

Rivedo in una sola lingua, quella che sto leggendo. Spesso il francese, a volte l'inglese. Le altre seguono, come vedremo.

Il resto è comodità: `⌘K` elenca gli articoli (filtri per lingua, bozze, articoli con note), la pagina segue la modalità chiara o scura del sistema, e le correzioni appaiono come diff scritti a mano nella loro scheda a margine.

## 5. "Hand it to Claude"

Quando ho finito, il pulsante giallo in alto dice **Hand it to Claude**. Non invia niente: copia un comando.

![Il pannello Hand it to Claude: un comando da incollare in Claude Code](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093622/blog/blog/review-desk-writing-workflow/hand-it-to-claude.jpg.jpg)

```
/blog-review content/it/posts/<cartella>/index.md
```

Lo incollo in Claude Code. `/blog-review` è uno skill del repository, una cinquantina di righe di istruzioni, e fa un solo passaggio:

1. legge ogni elemento aperto con una piccola riga di comando (`review.py feedback`), ognuno con il suo paragrafo e le parole esatte selezionate;
2. legge **tutto l'articolo e le sue traduzioni** prima di cambiare qualsiasi cosa, perché una nota spesso tocca più del suo paragrafo: un termine rinominato, un'affermazione ripetuta nel riassunto o nella descrizione;
3. **applica tutto**. Una nota: fa quello che chiede. Una correzione: il mio testo è già nel file, quindi non lo tocca, corregge al massimo un errore evidente, e rende scorrevole il testo intorno;
4. **riporta ogni modifica nelle altre due lingue**, con lo stesso significato, non parola per parola;
5. **risponde a ogni elemento**: `resolve` con una riga che dice cosa ha fatto, oppure `ask` con una domanda quando una nota non è chiara, si contraddice, o quando non è d'accordo. Non tira a indovinare.

La pagina rilegge i file ogni due secondi, quindi vedo arrivare le risposte senza ricaricare. Le note fatte tornano timbrate, con la riga di Claude sotto. Le domande tornano in rosa, con un campo per rispondere: la mia risposta riapre la nota per il passaggio successivo.

![Dopo il passaggio: una correzione riportata nelle traduzioni, e una domanda che mi aspetta](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093619/blog/blog/review-desk-writing-workflow/after-the-pass.jpg.jpg)

E per vedere cosa è cambiato davvero, **Changes** (o `C`) mostra un diff per parole di tutto l'articolo dall'inizio del giro. È la parte che mi dà fiducia: se l'agente ha toccato qualcosa che nessuno ha chiesto, si vede.

![La vista Changes: un diff per parole di tutto quello che si è mosso dall'inizio del giro](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093620/blog/blog/review-desk-writing-workflow/changes.jpg.jpg)

### Una revisione vera

Eccone una vera, sull'[articolo del PC che esagera](https://blog.mornati.net/it/un-pc-che-esagera-lo-stesso-alert-analizzato-tre-volte-da-unia/). Ho rivisto la versione francese il 12 dicembre, dalle 16:39 alle 16:56: quattro note, in francese, in circa un quarto d'ora.

- **Due note riguardavano le parole.** La bozza diceva "pair-à-pair". La mia nota: in francese non si direbbe "peer-to-peer", è quella la parola comune? Claude era d'accordo, ha scritto "peer-to-peer (P2P)" la prima volta e "P2P" dopo, e ha fatto lo stesso in una citazione più in basso.
- **Una nota era un'ipotesi, ed era sbagliata.** La bozza diceva che l'IA non vedeva i nomi di dominio del PC e che non sapevo ancora perché, forse perché il PC è collegato con un powerline. La mia nota diceva che secondo me era quello: il Raspberry Pi che osserva il traffico vede il Wi-Fi, il powerline è collegato al modem del provider, dovrei spostare un cavo. Guarda il vecchio articolo sull'installazione, e la rete. Claude ha verificato, e ha risposto: non è il cablaggio, il traffico del PC passa dal mirror come quello di tutti. Il servizio che raccoglie i nomi esclude, apposta, i dispositivi di una lista che ho creato **io** a fine novembre. La sezione è stata riscritta intorno a questo. È diventata la parte migliore dell'articolo, e la sua descrizione: il "buco" che ha trovato era una mia regola. Claude ha anche scelto di non citare né quella lista né i suoi numeri, e l'ha detto nella risposta.
- **Una nota diceva "vai a verificare".** La bozza dava "circa 8 centesimi di dollaro" per analisi. La mia nota: questo puoi verificarlo sulla console di Claude Platform, te l'ho aperta in Chrome. La risposta: la console dà solo totali per giorno e per modello, quindi non c'è un costo per analisi da leggere; i prezzi pubblici confermano l'ordine di grandezza. Il testo ora dice "circa 8-9 centesimi" e spiega che è un calcolo, non una riga di fattura.

Le quattro note erano in francese. Lo stesso passaggio ha cambiato le tre lingue, in un solo commit.

Quello che mi ha colpito, rileggendo quel giro: **metà delle note non riguardavano la formulazione.** Erano richieste di ricerca, attaccate alla frase esatta a cui si riferivano. È così che erano i miei appunti all'inizio dell'articolo, "verifica questo", "trova dei dati", e la scrivania di revisione mi permette di continuare a chiederlo fino all'ultimo minuto, senza descrivere dove.

Gli screenshot di questo articolo rigiocano quel giro sulla versione inglese, con le mie note tradotte, più una correzione e una nota aggiunte per la demo.

### Il video

Come per [Peitho](https://blog.mornati.net/it/peitho-slide-scritte-con-ia-un-errore-non-riscrive-tutto/) e [Ichnos](https://blog.mornati.net/it/ichnos-il-codice-non-costa-piu-la-ci-si/), il video non è un file video: ogni fotogramma è disegnato in JavaScript su un canvas, su una voce sintetica ([come è fatto](https://blog.mornati.net/it/video-narrati-senza-file-video-canvas-javascript/)). Mostra tutto il giro: le note, una correzione, il passaggio a Claude, la revisione, i timbri e la domanda.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://blog.mornati.net/videos/review-desk/?embed=1&lang=it" title="La scrivania di revisione, spiegata" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#f6f9fc"></iframe>
</div>

*Premete Play (con l'audio). Cambiate lingua nella barra di controllo o attivate i sottotitoli. [Apritelo a pagina intera](https://blog.mornati.net/videos/review-desk/?lang=it) per avere l'elenco dei capitoli.*

## 6. Come è costruito

La scrivania di revisione è stata scritta con Claude Code, ovviamente, in una sola pull request a inizio dicembre. Sono circa 1.500 righe nel [repository del blog](https://github.com/mmornati/mornati-blog/tree/main/scripts/review), ed è piccola apposta:

- **Python, solo la libreria standard.** `review.py` è sia il server sia la riga di comando, `reviewlib.py` contiene la logica, e tutta l'interfaccia sta in un solo file HTML. Niente da installare.
- **Solo in locale.** Il server ascolta su `127.0.0.1`, rifiuta qualsiasi altro nome host, e rifiuta le scritture che arrivano da un altro sito. Una pagina aperta altrove nel mio browser non può scrivere nei miei articoli.
- **Un articolo è una lista di blocchi**: front matter, paragrafi, titoli, liste, codice, shortcode. Una nota è ancorata al **testo del suo blocco**, non a un numero di riga, quindi segue il paragrafo quando il testo sopra si sposta.
- **I dati di revisione vivono fuori dal contenuto**, in `.review/<lingua>/<articolo>.json`, ignorato da Git. Hugo non li vede mai, e non finiscono mai in un commit.
- **Una correzione va subito nel file**, e resta aperta finché l'agente non l'ha riportata nelle traduzioni.
- **Ogni giro ha una base**: il testo all'inizio del giro. È con quella che il diff per parole confronta. **New round** prende il testo attuale come nuova base e toglie le note fatte.
- **L'agente usa solo la riga di comando**: `pending`, `feedback`, `resolve`, `ask`. Non modifica mai a mano i file di revisione, e la pagina ci legge le sue risposte.

## 7. Limiti

- **Da solo, e in locale.** Niente account, niente colleghi, niente link condiviso. Per quello c'è Peitho, con il suo server.
- **Le ancore sono testo.** Quando Claude riscrive un paragrafo intero, le sue note perdono il posto e salgono in cima al margine, con la scritta "its paragraph was rewritten since". Per una nota fatta non importa. Per una aperta, bisogna ritrovarla.
- **Una correzione va direttamente nel file.** È lo scopo, e vuol dire che "annulla" è Git.
- **Non è un'anteprima del sito.** La pagina rende Markdown, non il mio tema Hugo: gli shortcode appaiono come codice, il front matter come è scritto. Abbastanza per leggere e correggere, non per giudicare l'impaginazione.
- **Qualche spigolo.** Quando un paragrafo ne diventa tre, la vista Changes mostra il diff e poi di nuovo i nuovi paragrafi. Selezionare parole proprio al bordo di una parola a volte prende una lettera o due di troppo.
- **Serve sempre un lettore.** I timbri dicono cosa ha fatto Claude, il diff lo mostra. Io lo leggo comunque.

## Chi scrive?

La risposta onesta: la prima bozza della maggior parte delle frasi di questo blog è scritta da un'IA, a partire dai miei appunti e con le mie fonti. Quello che la scrivania di revisione ha cambiato è il costo dell'ultimo passaggio. Scrivere una frase io ora costa meno che spiegare cosa voglio, quindi lo faccio più spesso. Un dubbio su un numero diventa una nota su quel numero, invece di un messaggio che scriverò più tardi. E le altre due lingue seguono, cosa che non facevano mai quando correggevo a mano.

È uno strumento piccolo. Ed è anche, credo, la forma giusta per lavorare con un agente su qualsiasi cosa vi stia a cuore: **voi indicate, lui fa il lavoro, vi dice cosa ha fatto, e potete vederlo.**

## Come è stato fatto

Questo articolo è partito da qualche riga dei miei appunti in una sessione di Claude Code. Claude Code ha letto il codice e la storia della scrivania di revisione, ha cercato una data libera nel calendario di pubblicazione, ha rigiocato una revisione vera su una copia dell'articolo del PC per gli screenshot e il video, e ha scritto la prima bozza nelle tre lingue. Poi l'articolo è passato dalla scrivania di revisione, come gli altri.
