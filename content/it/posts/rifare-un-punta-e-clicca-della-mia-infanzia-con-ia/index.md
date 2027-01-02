---
title: "Rifare un punta e clicca della mia infanzia, con l'IA"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- game
- point-and-click
- typescript
- pixijs
- testing
- open-source
date: '2027-01-18T09:00:00+01:00'
draft: false
slug: rifare-un-punta-e-clicca-della-mia-infanzia-con-ia
translationKey: odilon-point-and-click-with-ai
cover: cover.jpg
showHero: true
keyfigure: '8 episodi, 7,4 milioni di azioni provate, 0 vicoli ciechi'
description: "Da bambino adoravo le avventure punta e clicca. Ho voluto vedere se potevo rifarne una con l'IA, guidandola con le mie idee. Il risultato è un gioco gratuito in otto episodi, nel browser. Come si guida l'IA, come il motore rende più semplice ogni nuovo episodio, come un robot prova tutte le azioni, e a che punto è oggi questo genere di gioco."
summary: "Un villaggio dove è martedì da quarant'anni, un eroe incapace di mentire, e un motore di 2.200 righe che non sa niente della storia. The Lost Property Office è il mio tentativo di ritrovare i punta e clicca della mia infanzia, con Claude per scrivere, disegnare e programmare. L'ottavo e ultimo episodio ha richiesto solo 77 righe in più nel motore. Che cosa è diventato facile, e che cosa ancora non lo è."
---

Da bambino adoravo le avventure punta e clicca. Si clicca su tutto, si raccoglie un oggetto assurdo, si prova a usarlo con chiunque, e si ride della risposta.

Da solo non avrei mai fatto un gioco così. Bisogna scrivere, disegnare, animare, comporre, programmare, tradurre. Ho quindi voluto vedere se potevo ritrovare quello spirito con l'IA, guidandola con le mie idee.

Il risultato si chiama [**The Lost Property Office**](https://odilon.insertnocoin.eu/), l'ufficio degli oggetti smarriti. È gratuito, si gioca nel browser, in inglese o in francese, e la serie è completa, in otto episodi.

## Un eroe che non sa mentire

Odilon Passavant lavora all'ufficio degli oggetti smarriti. Viaggia per restituire oggetti a persone che non li rivogliono. Nel primo episodio arriva in un villaggio dove è martedì da quarant'anni.

Il suo problema: è **incapace di mentire**. Quando una bugia gli farebbe comodo, la frase appare barrata. Per poterla dire, deve prima renderla vera.

![La porta del villaggio: Barnabé, una guardia dalla lunga barba bianca, risponde a Odilon che è riservato, ma che può lamentarsi dei ritardatari](/images/odilon-point-and-click/gate-en.jpg)

Questa idea regge tutto il gioco. Una frase barrata è un obiettivo, e un obiettivo divertente. Il resto segue poche regole semplici:

- non si può morire, e non si può restare bloccati;
- ogni idea sbagliata ha la sua risposta, non un « non funziona »;
- il mondo è assurdo, ma resta logico;
- il taccuino di Odilon dà un indizio quando ci si perde.

La storia, i personaggi e i luoghi sono originali. Volevo ritrovare un piacere, non copiare un gioco.

## Guidare l'IA, nell'ordine giusto

Ho lavorato con Claude. Si potrebbe pensare che basti scrivere « fammi un gioco d'avventura ». Quello che ha contato è l'ordine:

1. **La bibbia.** Un documento con il tono, la regola della bugia, i personaggi, il riassunto dei tre atti e gli enigmi. È stato scritto prima del codice.
2. **I bozzetti.** Prima i personaggi, poi le schermate. Si approva lo stile prima di produrre.
3. **I dialoghi** del primo atto, comprese le risposte agli errori.
4. **Il motore e un solo atto**, da provare davvero.
5. **Il seguito**, solo dopo.

Per gli episodi successivi, ogni copione ha avuto una scheda di sviluppo: i luoghi, gli oggetti, le bugie e la condizione che le rende vere, l'ordine degli enigmi, i test da aggiungere. Comincia dall'unico punto rischioso dell'episodio, per risolverlo per primo.

È questa la vera differenza rispetto a un solo prompt. Una frase come « la battuta deve dare un indizio » serve per ogni battuta, in ogni episodio. L'IA produce, e le mie idee, le mie scelte e queste regole tengono insieme il tutto.

Anche i disegni sono codice. Ogni sfondo e ogni personaggio è un disegno vettoriale descritto in JavaScript, poi trasformato in immagine. Così i personaggi hanno lo stesso tratto ovunque, e si può correggere un paio di baffi senza rifare tutto. I cartelli sono scritti dal gioco, nella lingua del giocatore, mai dentro l'immagine. La musica è suonata dal browser, senza nessun file audio.

## Un motore che non conosce la storia

Il codice è in TypeScript, con [PixiJS](https://pixijs.com/) per la grafica. È diviso in due:

```text
packages/engine  regole, dialoghi, suono
episodes/ep01    copione, testi, immagini
episodes/ep02
…
episodes/ep08
apps/web         la pagina iniziale
```

Il motore è lungo circa 2.200 righe. Sa che cosa sono un luogo, un oggetto, un dialogo o una bugia, ma non sa niente della storia.

Un episodio è soprattutto una **descrizione**. Ecco un elemento cliccabile del secondo episodio, un hotel:

```ts
{
  id: 'hotel',
  rect: [30, 230, 560, 750],      // zona da cliccare
  stand: [280, 1195],             // posto di Odilon
  verbs: {
    look: ['o:hotel.regard'],     // Odilon parla
    use: [{ go: 'hall' }],        // si entra
  },
  items: { _: ['o:hotel.objet'] }, // oggetto inutile
}
```

La battuta non è lì: `hotel.regard` è una chiave, e la frase si trova in un file per lingua. Aggiungere una lingua vuol dire quindi aggiungere un file di testi per episodio, e uno per l'interfaccia.

E per aggiungere un episodio al gioco servono la sua cartella e una voce:

```ts
{ id: 'ep03', name: { fr: '3. L’écho de personne', en: '3. Nobody’s Echo' },
  load: () => import('@odilon/ep03') },
```

Il browser carica solo l'episodio scelto.

![Le schermate del titolo degli episodi 2 e 3: The Sea Is Closed e Nobody's Echo](/images/odilon-point-and-click/episodes-en.jpg)

## Funziona davvero?

Un motore riutilizzabile lo promettono tutti al primo episodio. La storia del codice permette di verificare:

| Episodio aggiunto | Righe aggiunte nell'episodio | Righe aggiunte nel motore |
| --- | ---: | ---: |
| 2. The Sea Is Closed | 5.153 | 54 |
| 3. Nobody's Echo | 4.676 | 173 |
| 4. The Suitcase from Carriage 6 | 4.654 | 135 |
| 5. The Forgotten Planet | 4.405 | 45 |
| 6. The Grand Prix of Fibs | 4.501 | 86 |
| 7. Odilon in Triplicate | 4.451 | 153 |
| 8. Box No. 0 | 3.492 | 77 |

In sette episodi il motore è cresciuto di 723 righe, mentre ogni episodio ne porta tra 3.500 e 5.200. Il terzo e il settimo hanno chiesto di più, ed è normale: ognuno porta un nuovo modo di giocare. In uno, un'eco chiusa in un barattolo ripete solo la fine delle frasi. Nell'altro si guidano tre Odilon a turno. Una volta nel motore, queste aggiunte servono a tutti gli episodi seguenti.

**E per un altro gioco?** Il principio è lo stesso: altri luoghi, altri personaggi, altri testi, e lo stesso motore, il cui codice è [sotto licenza MIT](https://github.com/mmornati/odilon). Non l'ho ancora fatto, quindi resto prudente. Rileggendo il codice, rimane qualche traccia di Odilon: l'eroe porta il suo nome, la sua camminata è descritta nel motore, e anche i salvataggi cominciano con « odilon ». Bisognerebbe toglierle da lì. E servono soprattutto nuovi disegni e una buona storia, che restano la parte più grande del lavoro.

L'idea non è nuova. [Adventure Game Studio](https://github.com/adventuregamestudio/ags) esiste da molto tempo, [Visionaire](https://www.visionaire-studio.net/) permette di creare un'avventura senza programmare, [Popochiu](https://github.com/carenalgas/popochiu) aiuta a farne una in Godot, e [JSGAM](https://kreezii.github.io/jsgam/) descrive già un gioco in JSON per il browser. Se volete disporre i vostri luoghi con il mouse, cominciate da lì. Un piccolo motore fatto in casa ha un altro vantaggio: l'IA può leggerlo per intero, e si può aggiungere esattamente la regola che manca.

## Il robot che prova tutto

Il peggior difetto di un gioco d'avventura è il vicolo cieco: avete mangiato il panino nel primo atto, e vi serviva nel terzo.

Poiché le regole sono separate dalla grafica, un programma può giocare senza schermo. Parte dall'inizio di ogni atto, prova tutte le azioni possibili, poi ricomincia da ogni nuova situazione, finché non ha visto tutto.

| Episodio | Situazioni visitate | Azioni provate | Soluzione più corta |
| --- | ---: | ---: | ---: |
| 1 | 71.552 | 4.025.120 | 121 azioni |
| 2 | 12.998 | 563.961 | 120 azioni |
| 3 | 5.192 | 166.918 | 105 azioni |
| 4 | 21.850 | 444.922 | 102 azioni |
| 5 | 49.003 | 1.220.522 | 139 azioni |
| 6 | 14.822 | 286.950 | 136 azioni |
| 7 | 58.852 | 612.717 | 132 azioni |
| 8 | 4.792 | 65.698 | 78 azioni |

Sono quasi 7,4 milioni di azioni, in meno di quaranta secondi sul mio Mac. Il test fallisce se una sola situazione non permette più di finire, se un'azione resta senza risposta, se una battuta non può mai essere sentita, o se manca un testo in una lingua.

Poi, prima di ogni pubblicazione, un altro robot gioca fino in fondo gli atti degli episodi modificati, con clic veri, in Chromium, Firefox e WebKit, il motore di Safari. Se è cambiato il motore del gioco, rigioca tutti i 24 atti.

Per me è la parte più utile di tutto il progetto. Quando l'IA scrive migliaia di righe, non posso rileggerle tutte. Ma posso chiederle una prova.

## Un genere di nicchia, ma vivo

Qualcuno ci gioca ancora? Sì, ma bisogna essere onesti sulle dimensioni:

- **I giochi sono tanti.** Steam ne elenca circa [12.000 con il tag « Point & Click »](https://store.steampowered.com/search/?tags=1698&category1=998). Il tag è ampio, e non sono tutti vere avventure all'antica.
- **Pochissimi si fanno notare.** Secondo [How To Market A Game](https://howtomarketagame.com/2025-01-15/what-the-hell-happened-in-2024/), su 1.499 avventure punta e clicca uscite su Steam nel 2024, due hanno superato le 1.000 recensioni. È il tasso più basso tra i generi misurati.
- **Ma un successo resta possibile.** Nell'agosto 2026 Servant of the Lake, dello studio Rusty Lake, ha riunito [quasi 30.000 giocatori nello stesso momento](https://mein-mmo.de/en/in-times-of-aaa-flops-i-never-thought-that-a-point-and-click-would-pull-30000-players-at-launch-on-steam,1582533/) su Steam all'uscita.

Per viverci è quindi una scommessa difficile. Per un progetto personale, non ha nessuna importanza.

## Perché tutto nel browser

Un gioco in cui si clicca su delle immagini non ha bisogno di installazione. Basta un link, sul computer come sul telefono.

Non sono l'unico a pensarlo. Su itch.io circa [la metà dei giochi](https://itch.io/games/html5) ha una versione da giocare nel browser, e vale anche per [i punta e clicca](https://itch.io/games/html5/tag-point-and-click). In [un'indagine del 2026](https://gamedevreports.substack.com/p/poki-web-gaming-perceptions-in-2026) su 2.000 giocatori web, il 58% dice di giocarci perché è gratis, il 56% perché l'accesso è facile, e il 34% perché non c'è niente da scaricare. L'indagine è stata commissionata da Poki, un portale di giochi web, quindi va letta tenendolo presente.

Dal lato tecnico è molto leggero. Il sito è una cartella di file, pubblicata su GitHub Pages, senza server e senza account. Tutte le immagini di un episodio stanno in circa 3 MB in formato AVIF.

Ci sono due trappole da conoscere:

- **I salvataggi.** Restano nel browser. Ma Safari [cancella questi dati](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) dopo sette giorni di uso del browser senza che tocchiate il sito. Il gioco permette quindi di esportare la partita in un file.
- **Il suono.** I browser [di solito lo bloccano](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) finché il giocatore non ha cliccato. Qui ci pensa il pulsante « Play ».

## Che cosa è diventato facile, e che cosa no

**Facile: produrre.** Il primo episodio è stato pubblicato il 26 dicembre nel pomeriggio, e l'ottavo e ultimo la sera stessa, poco prima di mezzanotte. La scrittura e i bozzetti erano cominciati prima, quindi non è « un gioco in un giorno ». Ma gli otto episodi contengono circa 100.000 parole in francese, quasi altrettante in inglese, e 80 sfondi. Da solo non avrei finito il primo.

**Non facile: sapere se è bello.** Il robot dimostra che il gioco si può finire. Non dimostra che un enigma sia intelligente, né che una battuta faccia ridere. E l'umorismo non è il punto forte di questi modelli: in [uno studio del 2024](https://arxiv.org/abs/2405.20956), con i modelli di allora, venti comici professionisti li hanno trovati soprattutto insipidi. Ecco perché contano le regole sul tono, e una persona che legge e che gioca.

**Non facile nemmeno: l'accoglienza.** In [un'indagine di Quantic Foundry](https://www.gamesmarket.global/quantic-foundry-most-gamers-are-negative-about-the-use-of-gen-ai-in-video-games) su 1.799 giocatori volontari, l'85% ha un'opinione negativa dell'IA generativa nei giochi. Preferisco quindi dirlo chiaramente: in questo gioco il codice, i disegni, la musica e i testi sono stati fatti con l'IA. È un esperimento gratuito, non un prodotto.

## Che cosa ne ricavo

- **Cominciate da un'idea forte, non dal codice.** Un eroe che non può mentire dà enigmi, battute e un'interfaccia.
- **Scrivete le regole prima di produrre.** Servono a ogni nuova richiesta.
- **Separate il motore dalla storia.** È architettura classica, ed è ciò che permette di aggiungere un episodio senza toccare tutto.
- **Chiedete una prova.** Un robot che prova tutto vale più di una promessa.

La serie è finita, e gli otto episodi sono online. Allora [andate a restituire un oggetto smarrito](https://odilon.insertnocoin.eu/), poi ditemi nei commenti dove siete rimasti bloccati, e quale battuta vi ha fatto ridere. Se ce n'è stata una.
