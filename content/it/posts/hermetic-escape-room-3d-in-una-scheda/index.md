---
title: "Hermetic: ho chiesto del 3D, poi ho controllato le ombre"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- threejs
- webgl
- 3d
- game
- javascript
- testing
- open-source
date: '2027-01-08T09:00:00+01:00'
draft: false
slug: hermetic-escape-room-3d-in-una-scheda
translationKey: hermetic-3d-escape-rooms
cover: cover.jpg
showHero: true
keyfigure: '10 stanze, 0 modelli 3D scaricati, 333 test'
description: "Tutti pubblicano scene 3D fatte dagli ultimi modelli, Claude Opus 5.6 e GPT-6.3 Astra. Volevo sapere cosa c'è dietro lo screenshot: ombre vere, riflessi veri, e una fluidità che permetta di giocare. Così ho costruito Hermetic con Claude, dieci escape room 3D in una scheda del browser. Cosa dicono i benchmark, come funziona il motore, quanto costa ogni effetto sul mio Mac, e come si prova un gioco a cui nessuno ha ancora giocato."
summary: "Un bello screenshot 3D dimostra poco. Hermetic è la mia prova di cosa sa fare Claude Opus 5.6 in 3D quando chiedi ombre vere, specchi veri e un gioco che si può finire: dieci escape room in three.js, senza build e senza grafica scaricata. Ho tolto gli effetti uno per uno per vedere cosa fanno e quanto costano, e il più caro non è quello che sembra. Con le regole tenute fuori dal 3D, robot che giocano ogni stanza fino in fondo, e una pagina che non parla con nessuno."
---

Dicembre è stato il mese del 3D. OpenAI ha pubblicato [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) l'11, Anthropic ha pubblicato [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) il 21, e da allora si vedono passare città, giochi di corse e sparatutto, spesso «con un solo prompt».

Gli screenshot fanno effetto. Ma uno screenshot non ti dice se l'ombra è calcolata o dipinta, se il riflesso è un vero riflesso, o se il tutto gira a 12 fotogrammi al secondo. Volevo controllare di persona, su qualcosa di divertente, e vedere anche come si comporta da vero gioco web.

Il risultato si chiama [**Hermetic**](https://hermetic.insertnocoin.eu/): dieci escape room in 3D, in una scheda del browser. Mi sono spinto un po' più in là del previsto.

## Cosa sanno fare i modelli, e cosa si vede male

**Chi li produce.** Anthropic mette la visione e il senso dello spazio tra i principali progressi di Opus 5.6, e dichiara il 91,4% su BenchCAD 2.1 con strumenti, contro il 65,3% di Opus 5.5. OpenAI parla di una migliore comprensione visiva del 3D per Astra, e cita i videogiochi tra i lavori creativi a cui punta. Sono numeri e parole di chi vende il modello.

**I progetti.** Alcuni che puoi aprire o leggere:

- [Black Ice](https://github.com/flxrnc/black-ice) (Opus 5.6): una passeggiata invernale dietro a una volpe fatta di aurora boreale, in three.js, con modelli creati da script Python in Blender. L'autore parla di circa un'ora per la prima versione, partendo da una scena già esistente.
- [Nocturne](https://patch.gg/play/blendi/nocturne) (GPT-6.3 Astra): una città aperta degli anni Trenta, con un tram e una ruota panoramica. Annunciata come cinque giorni di lavoro, non un prompt.
- [Afterlight](https://afterlight-piscine-des-ormes.openai.chatgpt.site/) (GPT-6.3 Astra): three.js per la camera, e codice proprio per calcolare i rimbalzi della luce. Circa tre ore di lavoro per il modello, con un umano che corregge la rotta.
- [Claude of Duty](https://github.com/mshumer/Claude-of-Duty), dell'estate scorsa, con Opus 5: uno sparatutto di circa 55.000 righe scritto da una flotta di agenti. Il suo README è il più utile di tutti. L'obiettivo era eguagliare un Call of Duty moderno, e l'autore scrive che non ci è riuscito. Racconta anche che un benchmark statico segnava 94 fotogrammi al secondo mentre il gioco era ingiocabile, tra 12 e 17.

**I ricercatori** sono più freddi:

- [WorldCoder-Bench](https://arxiv.org/abs/2606.01869) (2.026 compiti) esegue i mondi generati e controlla come si comportano. Sul gruppo principale di compiti, il migliore dei nove modelli arriva al 27,8%. Gli errori vengono soprattutto da catene di interazioni rotte, non da oggetti mancanti.
- [WorldBench](https://arxiv.org/abs/2610.10622) giudica mondi three.js due volte: dalle immagini e dal codice. I due giudizi non coincidono sul 32% degli elementi richiesti, per lo più codice che nessuna immagine mostra. E se rompi una funzione lasciando il suo codice nel file, un giudice che legge solo il codice le dà il punteggio pieno quattro volte su cinque.
- [GameBench](https://arxiv.org/abs/2612.01413) guarda giochi completi, e conclude che i sistemi attuali non li producono ancora in modo affidabile.

Quanto a chi sia il migliore, la [3D Worlds Arena](https://www.benchmarkalmanac.com/benchmarks/llm-3d-worlds-arena/) metteva GPT-6.3 Astra al primo posto il 25 dicembre. È un voto di preferenza, e Opus 5.6 non era ancora in tabella. Non ho confrontato io i due modelli: Hermetic è fatto con Claude, e questo non è un duello.

Quello che ne ricavo: **leggere il codice non basta, guardare l'immagine nemmeno**. Bisogna far girare la cosa, e togliere un pezzo per vedere se serviva davvero.

## Hermetic in un minuto

![Le dieci stanze di Hermetic: una stazione allagata, una serra in orbita, uno specchio tra due epoche, una torre dell'orologio, un treno notturno, una camera di motel, lo studio di un ebanista, un museo di notte, una base polare e un teatro](/images/hermetic-3d-escape-rooms/rooms.jpg)

Un luogo chiuso per episodio. Guardi, tocchi, raccogli oggetti, e capisci come uscire. Nessun obiettivo sullo schermo, nessun segnalino. Gli indizi ci sono, se li chiedi. È tutto in inglese e in francese (l'italiano ancora no), su computer o telefono, senza installare niente e senza account. Quattro stanze si giocano da soli, una solo in due, e cinque come preferisci.

Ogni stanza è costruita attorno a un'immagine forte, che fa anche parte dell'enigma:

- in **Undersong**, una stazione imbarca acqua, e l'acqua è uno specchio;
- in **Tain**, due giocatori stanno ai due lati di uno specchio, uno nel 1923, l'altro nel 1983, e ciascuno vede la stanza dell'altro;
- in **Standstill**, il tempo si è fermato e sei tu a spingerlo, avanti o indietro;
- in **Nightwatch**, un museo è senza corrente e hai solo una lampada.

Sugli enigmi non dico altro. Il [codice è aperto](https://github.com/mmornati/hermetic), ma i file `rules.js` contengono tutte le soluzioni: prima gioca.

## Gli effetti ci sono davvero?

Era lo scopo dell'esercizio. «Fammi del 3D» è facile da accontentare. Io volevo ombre che si muovono, riflessi che riflettono, e una luce che cambia la stanza.

Il controllo più semplice è spegnere. Ecco lo stesso fotogramma di Undersong, quattro volte:

![Undersong, lo stesso fotogramma quattro volte: A con tutto, B senza lo specchio, C senza le ombre, D senza specchio, ombre, luce ambientale e post-elaborazione](/images/hermetic-3d-escape-rooms/effects.jpg)

- **A**: tutto acceso.
- **B**: senza specchio. L'acqua diventa un telo scuro, e la console non ci si vede più.
- **C**: senza ombre. La luce attraversa i mobili, e il tubo a destra brilla come se davanti non ci fosse niente.
- **D**: niente specchio, niente ombre, niente riflessi d'ambiente, niente post-elaborazione. La stanza c'è ancora, ma il mare è sparito.

Quindi sì, sono veri. Dietro ci sono tecniche note, messe insieme con cura:

- **Lo specchio** disegna la stanza una seconda volta, vista da sotto l'acqua. Uno shader poi deforma l'immagine con le onde, e aggiunge cerchi e schiuma dove cadono le perdite.
- **Le ombre** vengono dalle «shadow map»: la scena è disegnata dal punto di vista della lampada, per sapere cosa può raggiungere. La lampada segue il tuo puntatore, quindi si muovono di continuo.
- **Le caustiche**, quelle linee di luce che danzano sui muri, sono aggiunte al materiale di ogni superficie, insieme alla riga bagnata lasciata dall'acqua.
- **In Tain**, lo specchio è un trucco. Nessuno trasmette video. Il tuo browser costruisce entrambe le stanze, e disegna l'altra dietro il vetro con la stessa camera. A viaggiare sono lo stato della partita e la posizione dell'altro giocatore.
- **In Standstill**, ogni ingranaggio, goccia e scheggia di vetro è una pura funzione dell'istante scelto. È quello che permette di far andare il temporale all'indietro.

Ed ecco la lampada del museo. Guarda l'ombra dello scheletro sul muro, una dipinta si tradirebbe subito:

<video controls muted loop playsinline preload="none" poster="/images/hermetic-3d-escape-rooms/lamp-poster.jpg" style="width:100%;border-radius:8px;margin:1.5rem 0">
  <source src="/videos/hermetic/nightwatch-lamp.mp4" type="video/mp4">
</video>

**Niente grafica scaricata**. Ruggine, rivetti, legno e pietra vengono da [uno script Python](https://github.com/mmornati/hermetic/blob/main/tools/textures.py) che scrive i file delle texture. Gli oggetti sono assemblati nel codice, con scatole, cilindri e curve. I suoni sono sintetizzati nel browser. La prima stanza pesa circa 4 MB quando arrivi.

## Quanto costa ogni effetto

Una bella stanza a 15 fotogrammi al secondo è una presentazione. Le note delle pull request ripetevano tutte la stessa frase: «non provato su una vera scheda grafica». I test automatici girano su server che non ne hanno una. Ho quindi misurato sul mio Mac (M4), sullo stesso fotogramma di Undersong, in una finestra di 1600 × 900:

| Tempo per disegnare un fotogramma | Schermo normale | Schermo Retina |
| --- | ---: | ---: |
| Tutto acceso | 11,6 ms | 33,7 ms |
| Senza lo specchio | 10,2 ms | 31,5 ms |
| Senza le ombre | 9,3 ms | 28,7 ms |
| Senza la post-elaborazione | 5,5 ms | 11,3 ms |
| Senza nessuno di questi | 2,6 ms | 6,3 ms |

*Mediana di 108 fotogrammi per riga, aspettando che la scheda grafica abbia finito. Per 60 fotogrammi al secondo servono meno di 16,7 ms.*

Lo specchio disegna la stanza due volte, quindi è il sospettato ideale. Non è lui. Su uno schermo Retina, **due terzi del tempo vanno nella post-elaborazione**: i bordi più morbidi, l'alone attorno alle luci, i colori, la grana. È un lavoro che dipende dal numero di pixel, e Retina ne ha quattro volte tanti.

Nessuno aprirà un menu di impostazioni per giocare venti minuti, quindi il motore si regola da solo. Fa la media su 50 fotogrammi, e se ci mettono più di 26 ms (circa 38 al secondo), rinuncia a qualcosa:

```js
const slow = acc / n > 26; acc = n = 0; if (!slow) return;
if (ratio > .7) { ratio = Math.max(.7, ratio * .82); resize(); }
else savings.shift()?.();
```

La risoluzione è la prima ad andarsene, a passi del 18%. Poi viene una lista decisa da ogni stanza: per Undersong lo specchio, poi le ombre. Nella mia finestra Retina il gioco è partito a 34 fotogrammi al secondo, ha abbassato la risoluzione una volta nei primi secondi (40), poi una seconda, e si è stabilizzato intorno a 55.

La tabella mostra anche cosa migliorare. Partire dalla risoluzione è la scelta giusta, ma rinunciare allo specchio fa guadagnare pochissimo sulla mia macchina, e la post-elaborazione non è nemmeno nella lista. È la prossima modifica da fare.

## Prima un motore, poi le stanze

La prima versione era una sola stanza. La parte interessante è arrivata con la seconda: cosa appartiene alla stanza, e cosa a tutte? Oggi il motore comune è di circa 90 KB di codice, per dieci stanze che insieme ne fanno 890.

La regola che regge tutto: **il 3D non decide niente**.

```mermaid
flowchart LR
  P[Clic, dito, tastiera] --> A["act('use', …)"]
  N[Secondo giocatore] --> A
  A --> R["rules.js<br/>niente 3D, solo uno stato"]
  R --> S[Nuovo stato]
  S --> V[Stanza: animazione, luce, suono]
  S --> B[Salvataggio nella scheda]
  S --> O[Relay verso l'altro giocatore]
```

Ogni stanza ha un piccolo file `rules.js`, di circa 65 righe. Riceve uno stato e un gesto, e dice cosa è successo. Non sa che three.js esiste. Il salvataggio, la ripresa dopo un ricaricamento, gli indizi e la modalità in due sono scritti una volta sola nel motore, perché hanno bisogno soltanto dello stato.

Il resto è questione di impostazioni:

- **L'immagine**: ogni stanza chiama `grade({...})` con le sue ombre, la saturazione, la grana e l'alone, e aggiunge un piccolo tema di colori per l'interfaccia.
- **Le lingue**: nessun testo nel codice, un file per lingua, comprese le etichette dipinte sulle macchine. Aggiungere una lingua vuol dire tradurre dei file e aggiungere una riga. I test rifiutano una frase dimenticata, e controllano che un documento tradotto porti ancora al codice giusto.
- **La pagina iniziale**: una riga in una lista. Se manca una stanza, i test falliscono.
- **La modalità in due**: un piccolo relay su Cloudflare collega due browser e ricorda l'ultimo stato. Degli enigmi non sa niente. Lo stesso codice gira su Node con `npm start`, quindi per provare bastano due schede.
- **Nessuna build**: semplici moduli JavaScript, con three.js e i caratteri dentro il repository. Cloni, `npm start`, giochi.

### Il personaggio con cui puoi parlare

Ogni stanza ha il suo personaggio. Di norma le sue battute sono scritte in anticipo. Se vuoi, puoi collegare il tuo modello: Anthropic, OpenAI, Mistral, o uno locale con Ollama. Allora gli parli davvero.

Due scelte, qui:

- **Il modello chiacchiera, il codice giudica.** Una risposta non può mai aprire una porta. E siccome un modello può sempre dire troppo, la sua risposta viene controllata prima di essere mostrata: se contiene una soluzione, la sostituisce una battuta scritta.
- **La tua chiave resta tua.** Vive in un worker separato, e va solo al fornitore che hai scelto. Se chiedi di conservarla, è cifrata sul tuo dispositivo con una passkey o una frase segreta. Perché la promessa sia credibile, la pagina non carica niente dall'esterno, e una politica di sicurezza rigida lo impone.

## Provare un gioco a cui nessuno ha giocato

Un agente che scrive un enigma conosce anche la risposta. È il peggior tester possibile. I controlli quindi non chiedono il suo parere:

1. **Le regole.** 333 test girano in meno di un secondo. Dimostrano che le soluzioni sono uniche e che gli indizi ci portano. In Vacancy si giocano 400 partite con gesti a caso, fino a 120 ciascuna, poi con la soluzione: la stanza deve sempre poter essere finita.
2. **Il gioco intero.** A ogni pull request, un robot apre un vero browser e gioca ogni stanza fino in fondo, una volta in formato computer e una in formato telefono, una in inglese e l'altra in francese. Per le partite in due apre due browser. Ricarica anche la pagina a metà strada, per controllare che la partita riprenda.
3. **Quello che l'occhio vedrebbe.** Per gli oggetti da trovare, il test lancia dei raggi dalla camera e conta i punti in cui l'oggetto è davvero davanti. Questo nasce da un errore vero: in Vacancy, l'etichetta di una valigia era stata modellata *dentro* il coperchio. Il robot riusciva a cliccarci, quindi il test era verde, e nessun umano poteva vederla.
4. **La politica di sicurezza**, ricalcolata per ogni pagina.

Ci vogliono una decina di minuti, e solo dopo il sito viene pubblicato.

Quello che questi test non dicono è se il gioco è **bello**. Quella parte toccava a me. Ho giocato a Standstill e l'ho trovato troppo facile: bastava far scorrere il tempo per leggere le risposte. Tre enigmi su quattro sono stati riscritti. Poi è arrivato il cambiamento più grosso. Le prime stanze ti dicevano cosa fare, con un obiettivo e un segnalino arancione. Una vera escape room non lo fa, quindi ne abbiamo costruita una in cui si cerca e basta, Vacancy, e poi abbiamo convertito le prime cinque.

## Cosa mi porto a casa

Il primo commit del repository è del 25 dicembre alle 8 di mattina. La decima stanza è stata integrata la sera stessa, e l'ultima conversione la mattina dopo. Il codice l'ha scritto Claude, e i commit che indicano un modello dicono Opus 5.6. Per me la domanda di partenza ha la sua risposta: sì, questi modelli ora sanno fare il 3D, con luce vera e ombre vere, non solo una bella immagine.

Ma la velocità non è la lezione principale. Me ne porto a casa tre:

- **Chiedi una prova, non la bellezza.** «Aggiungi dei riflessi» ti dà qualcosa che brilla. «Fammi vedere lo stesso fotogramma senza» ti dà una risposta.
- **Tieni le decisioni fuori dal 3D.** È quello che rende il gioco verificabile, traducibile e giocabile in due. È architettura ordinaria, e conta ancora di più quando il codice arriva così in fretta.
- **Misura su una macchina vera.** I test erano tutti verdi, e nessuno poteva dirmi che la post-elaborazione si mangiava due terzi del mio fotogramma.

E i limiti: i miei numeri vengono da un solo Mac e da un solo fotogramma. I robot giocano in formato telefono, che non è un telefono. E la difficoltà l'ha giudicata soprattutto un solo giocatore, io.

Quindi ho bisogno di te. [Scegli una stanza](https://hermetic.insertnocoin.eu/), porta qualcuno con te per Tain, e raccontami nei commenti dove ti sei bloccato, e se era un blocco piacevole. E se l'immagine diventa sfocata sul tuo telefono, ora sai perché: il motore scambia pixel con fluidità.
