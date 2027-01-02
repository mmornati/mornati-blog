---
title: "Cos'è uno sviluppatore quando si usano gli agenti di coding? Un giorno di esperimento con BMAD"
url: https://blog.mornati.net/it/cose-uno-sviluppatore-quando-si-usano-gli-agenti-di-coding-un-giorno-con-bmad/
author: Marco Mornati
date: 2026-03-14
language: it
description: "Scrivere codice è finito? Un giorno di esperimento con il metodo BMAD: perché il futuro è del supervisore di agenti e perché l'architettura è l'unico stack che conta."
tags: ["ai","development","developer","ai-coding-agent"]
translations:
  en: https://blog.mornati.net/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment.md
  fr: https://blog.mornati.net/fr/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment.md
---

# Cos'è uno sviluppatore quando si usano gli agenti di coding? Un giorno di esperimento con BMAD

Ho passato gran parte dell'ultimo anno a fare "vibecoding" con l'IA. Sul codice i risultati sono stati piuttosto buoni, ma di recente ho cercato di migliorare l'inizio del percorso: come passare senza intoppi da un'idea grezza a un progetto definito con rigore, "pronto da sviluppare", che faccia *esattamente* quello che voglio.

Per provarci ho deciso di dedicare una giornata intera ad approfondire il **metodo BMAD** (*Breakthrough Method for Agile AI-Driven Development*). Se non lo conoscete, BMAD è un framework open source che applica la disciplina Agile allo sviluppo con l'IA. Invece di trattare l'IA come un unico, caotico strumento di completamento, BMAD vi obbliga a interagire con "personaggi" specializzati (un analista, un product manager, un architetto). E vi fa produrre documenti rigorosi e versionati, come un PRD e un'architettura tecnica, *prima* di scrivere una sola riga di codice.

L'avevo già usato qualche volta e l'avevo trovato un po' lungo, ma questa volta gli ho dato il tempo che meritava. L'obiettivo? Portare un'idea grezza attraverso tutte le fasi della progettazione con questi agenti IA, fino al momento di scrivere il codice. Ecco com'è andata e, soprattutto, cosa mi ha insegnato sul futuro del nostro lavoro.

## Il percorso dall'idea all'MVP

![Il flusso di BMAD: dall'idea agli agenti analista, product manager e architetto, fino agli agenti di sviluppo](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714978/blog/blog/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/00-98800595-ad89-403a-9e15-ec74bdbc0497.webp.webp)

Con il metodo BMAD ho fatto passare la mia idea di prova attraverso cinque fasi:

* **1. La ricerca di mercato:** siamo onesti, la maggior parte delle nostre idee "geniali" l'ha già realizzata qualcun altro! L'agente analista vi guida in un'analisi di mercato completa, raccogliendo dati e risultati. È un primo confronto con la realtà, per capire se vale davvero la pena di portare avanti il progetto.

* **2. L'analista (costruire il PRD):** qui si costruisce il documento dei requisiti di prodotto (PRD), ed è dove ho passato *molto* tempo. Il metodo vi porta su strade diverse, fa domande senza tregua e si adatta alle vostre risposte. È stato affascinante, perché la mia idea si è davvero rafforzata lungo il percorso. Passo dopo passo, l'IA mi ha aiutato ad aggiungere nuove funzionalità per migliorare il cuore del prodotto.

* **3. Epic e user story:** una volta chiuso il PRD, entra in scena l'agente product manager per definire le epic e le user story dell'MVP. L'agente continua a guidarvi e a fare domande, ma avete il pieno controllo per adattare le sue proposte.

* **4. L'architetto tecnico:** qui si comincia a fare sul serio. Si passa dai requisiti funzionali e non funzionali a quelli tecnici. L'agente architetto propone stack e direzioni di architettura in base ai requisiti di SLA. Poi siete voi a guidarlo verso la soluzione che preferite: componenti, framework, versioni precise e strategie di deploy.

* **5. La UX:** la mia applicazione aveva un frontend, quindi sono passato alla fase di design. L'agente ha generato file Markdown con gli stili delle pagine e ha prodotto persino delle pagine HTML di esempio per vedere il risultato.

A questo punto chiedete all'agente un controllo finale (*readiness check*). Lui rilegge tutto, corregge gli ultimi problemi e, bum: la prima fase del vostro progetto è finita.

## Uscire dall'"estetica IA" con Stitch

C'è una realtà frustrante nel vibe coding: se non date all'IA prompt molto precisi, ricade sempre sullo stesso tema grafico. Tutte le applicazioni generate dall'IA finiscono per assomigliarsi in modo sospetto.

Per rimediare, ho dedicato un po' di tempo a un altro strumento per la UX. Ho un abbonamento Google AI, quindi mi sono buttato su **Stitch**. Sinceramente, mi ha colpito.

Ho preso i file Markdown generati nel passo precedente (con la descrizione del progetto e delle pagine) e ho chiesto all'LLM di disegnare le varie pagine. Stitch è quasi un Figma potenziato dall'IA. Potete ritoccare a mano testi, posizioni e immagini, oppure chiedere all'IA di modificarli per voi.

![La tela di Stitch con i documenti del progetto e le schermate generate](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861427/blog/blog/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/01-54453557-eacf-4b3d-b663-35c39b56ae9f.png.png)

**Un piccolo consiglio sugli strumenti:** per tutto questo lavoro di esplorazione e design ho usato solo `gemini-cli` (anche lui compreso nel mio abbonamento). Usa una quota diversa, e così ho potuto tenere tutti i miei token di `antigravity` per il lavoro pesante: la fase di sviluppo vera e propria.

Finito il design, i passi successivi sono quelli standard: dare agli agenti di sviluppo le informazioni sul prodotto e l'architettura, chiedere loro di generare storie tecniche molto dettagliate, "implementabili dall'IA", e lasciare che gli agenti scrivano il codice e lo provino.

## Quindi... gli sviluppatori vengono sostituiti?

Questo percorso mi ha fatto riflettere a fondo sulla situazione attuale dello "sviluppatore".

Oggi chiunque abbia un'idea solida e abbastanza conoscenza del settore per tenere testa a un'IA può fare quasi tutta la prima parte di questo processo... **tranne l'architettura tecnica.** Quando propone un'architettura, l'IA fa domande tecniche per andare avanti. Chiede indicazioni sul deploy, sui colli di bottiglia, sui flussi di dati, sulla scelta dei linguaggi. **È qui che le competenze tecniche sono ancora assolutamente necessarie.** I dati recenti del settore confermano questo cambiamento. Secondo i rapporti di fine 2025 e inizio 2026 di società come Gartner e DX:

* **La generazione di codice è ormai la norma, ma non è tutto il lavoro:** ~93% degli sviluppatori usa assistenti di coding IA. Inoltre, circa il **27% di tutto il codice in produzione** è ormai scritto interamente dall'IA.

* **Il mito dello "sviluppatore 10x" è morto:** l'IA accelera la scrittura del codice di circa il 26% (~3,6 ore risparmiate a settimana), ma la velocità di consegna complessiva dell'*organizzazione* è migliorata solo dell'8-10% circa. Perché? Perché il collo di bottiglia si è semplicemente spostato dalla *scrittura* del codice alla *revisione* e all'*architettura* dei sistemi.

* **Il problema del 70%:** l'IA vi porta al 70% del percorso a una velocità incredibile. Ma l'ultimo 30% (sistemare i casi limite, garantire la sicurezza, collegare tra loro microservizi complessi) richiede una profonda competenza umana. Anzi, è stato dimostrato che il codice scritto dall'IA senza supervisione introduce 1,7 volte più difetti.

![Come cambia il tempo dello sviluppatore: dalla scrittura del codice prima dell'IA ad architettura, prompt e revisione oggi](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714979/blog/blog/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/02-bc651568-36a0-4b96-aa6d-daee142bd23a.webp.webp)

Non sono più sicuro di voler chiamare "sviluppatore" chi non scrive codice. Forse stiamo diventando tutti "ingegneri del software" nel senso più vero del termine. O forse ci serve un titolo completamente nuovo: **Agent Supervisor**, supervisore di agenti? (Gartner prevede in effetti che entro il 2028 il ruolo dello sviluppatore passerà ufficialmente dall'*implementazione* all'*orchestrazione*. Quindi ci siamo già!)

### Il dilemma dei junior e quello dei PM

Questa evoluzione pone due domande enormi al settore:

1. **E i junior?** Come può diventare un supervisore di agenti "esperto" chi non conosce ancora l'architettura? Studi recenti mostrano una tendenza preoccupante: gli sviluppatori che usano l'IA solo per farsi generare il codice (senza capirlo) ottengono risultati nettamente *peggiori* nei test di comprensione. Se non si fanno le ossa sul codice, come imparano? La risposta è quella di sempre: leggere, rompere cose ed essere affiancati. Le persone devono lavorare insieme e condividere le esperienze. L'IA non sostituisce il rapporto tra senior e junior: lo rende più importante che mai.

2. **E i ruoli non tecnici?** È la pillola più difficile da mandare giù. Se un "supervisore di agenti" con competenze tecniche può usare l'IA per fare tutta l'esplorazione, la ricerca di mercato e l'analisi del PRD (come ho fatto io in un solo giorno), che ne è dei product manager tradizionali? Perché i tecnici non dovrebbero occuparsi direttamente della preparazione del prodotto e poi passare subito agli agenti di coding?

Il panorama cambia in fretta. Scrivere il codice sta diventando la parte facile. Il vero valore ora sta nella visione, nell'architettura e nella capacità di supervisionare con sicurezza la macchina che lo costruisce.
