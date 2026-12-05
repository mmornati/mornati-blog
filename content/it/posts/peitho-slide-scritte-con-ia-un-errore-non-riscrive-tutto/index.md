---
title: "L'IA scrive le mie slide in pochi minuti. Correggere una parola non dovrebbe riscrivere tutta la presentazione: Peitho"
categories:
- ai-coding-agents
tags:
- ai
- claude-code
- mcp
- slides
- presentations
- open-source
- golang
- software-engineering
date: '2026-12-06T07:00:00.000000+00:00'
draft: false
slug: peitho-slide-scritte-con-ia-un-errore-non-riscrive-tutto
translationKey: peitho-release
cover: cover.jpg
showHero: true
description: "L'IA ha reso le mie slide veloci da fare, ma per un periodo le ha anche rese di qualcun altro. Generatori come NotebookLM o Gemini riscrivevano una slide intera, o tutta la presentazione, per cambiare una frase. Passare a presentazioni HTML scritte con un agente di coding mi ha ridato il controllo, ma le piccole correzioni e i commenti dei colleghi restavano un problema. Peitho, uno strumento open source, dà a ogni elemento di una presentazione un id stabile, raccoglie i commenti sulla presentazione pubblicata e lascia che Claude Code o Copilot correggano esattamente quello che è stato indicato, via MCP."
summary: "Come l'IA ha cambiato il mio modo di fare slide, in tre tappe, e il muro che ho trovato alla terza. I generatori ti danno una presentazione che non è più tua; le presentazioni HTML scritte con un agente te la restituiscono, finché non devi correggere una parola o leggere il commento di un collega. Peitho (Πειθώ, la persuasione) è la mia risposta open source. Markdown in ingresso, un solo file HTML in uscita, id stabili su ogni elemento, review sulla presentazione pubblicata, e un agente di coding che legge i commenti via MCP, corregge il sorgente e risponde a ogni discussione. Il mercato, come è stato costruito, i concorrenti e i limiti."
keyfigure: 'Un commento, un elemento, una correzione'
projects:
- peitho
- graft
- ichnos
---

Faccio qualche talk all'anno, e preparo molte più presentazioni di così: per i clienti, per i colleghi, per i meetup. Negli ultimi due anni il mio modo di farle è cambiato completamente, tre volte. Ogni volta l'IA le ha rese più veloci. Ma un problema mi ha seguito in tutte e tre le versioni, ed è peggiorato ogni volta: **cambiare una piccola cosa, e sentire cosa ne pensano gli altri.**

Questo articolo racconta queste tre tappe, cosa ho trovato quando ho cercato di capire se il problema era solo mio, e lo strumento che ho costruito per risolverlo: **[Peitho](https://github.com/mmornati/peitho)**, ora alla [v1.1](https://github.com/mmornati/peitho/releases/tag/v1.1.0), con un [sito](https://mmornati.github.io/peitho/), la [documentazione](https://mmornati.github.io/peitho/docs/) e un video narrato.

## 1. Tre modi in cui ho fatto slide

### Tappa 1: Google Slides, a mano

Per anni le mie presentazioni sono state Google Slides. Avevo il controllo completo ed era facile condividerle: i colleghi aprivano il link, lasciavano un commento su un riquadro, io correggevo. La parte di collaborazione era davvero molto buona.

Il prezzo era il tempo. La maggior parte del lavoro non era il contenuto, era l'impaginazione: allineare i riquadri, sistemare i font dopo un copia-incolla, rifare lo stesso diagramma per la quinta volta.

### Tappa 2: i generatori IA

Poi sono arrivati i generatori. [Gemini Canvas](https://workspaceupdates.googleblog.com/2025/10/generate-presentations-in-gemini-app.html) costruisce una presentazione da un prompt o da un documento e la esporta in Google Slides (ottobre 2025). [NotebookLM](https://support.google.com/notebooklm/answer/16757456) trasforma le vostre fonti in una presentazione. Gamma, Beautiful.ai, Copilot in PowerPoint: fanno tutti "prompt in ingresso, presentazione in uscita". E la prima bozza è impressionante, ogni volta.

Il problema comincia con la seconda bozza. La presentazione vi piace, volete solo rendere più incisiva una frase della slide 4. Allora chiedete. E l'IA vi restituisce una nuova slide 4, con la frase cambiata, ma anche un altro titolo, un'altra immagine, un punto elenco sparito. Con NotebookLM si vede ancora di più: da febbraio 2026 si può [scrivere una richiesta per ogni slide](https://9to5google.com/2026/02/20/notebooklm-slide-prompts), ma poi si preme "Generate revised deck", e **tutta la presentazione viene generata di nuovo**. Non c'è modifica manuale: per correggere un refuso si [ripassa dall'IA](https://www.androidauthority.com/notebooklm-slide-deck-editing-3641895). E l'esportazione in PowerPoint dà [slide che sono immagini](https://getalai.com/blog/how-to-edit-notebooklm-slides), quindi nemmeno lì si può correggere il testo.

Quindi ogni piccola modifica voleva dire rileggere tutta la presentazione, controllare cos'altro si era spostato, e decidere se accettare la nuova versione o tenere la vecchia. Era frustrante in un modo difficile da spiegare finché non lo si vive: **non era più la nostra presentazione. Era la presentazione dell'IA**, e noi la stavamo revisionando.

### Tappa 3: presentazioni HTML, scritte con un agente di coding

Con Claude Code, l'app di Copilot o Codex, buona parte del mio lavoro avviene nello stesso posto, e la voglia di non cambiare strumento, nemmeno per una presentazione, è forte. Ma il motivo più importante è un altro: **il contenuto delle mie slide spesso è già lì.** Il codice che voglio mostrare, i dati, i numeri, la connessione ai servizi con cui lavoro: l'agente può leggere tutto. Per costruire una presentazione a partire da quel materiale, lì fa il lavoro meglio che altrove.

Quello che non funzionava era l'ultimo passo. Quando l'agente portava quel contenuto in uno strumento standard come Google Slides, il risultato era nella media: impaginazioni generiche, testo che esce dai riquadri, una presentazione da sistemare comunque a mano. Così ho chiesto altro: **presentazioni HTML in una sola pagina**. Un file, le slide in HTML e CSS, un po' di JavaScript per la tastiera, la vista d'insieme e le note del relatore. Facili da fare, leggere, e facili da condividere: un link o un file, niente da installare. Il mio ultimo talk, sull'IA nello sport, l'ho fatto così.

È qui che l'IA funziona davvero per le slide, e credo che il motivo sia importante: **il risultato è completamente sotto controllo.** L'agente non pilota un editor visuale attraverso un'API, scrive del testo che posso leggere, confrontare, versionare in git e modificare io stesso. Il tema è un file CSS. La struttura è visibile. Se una frase non mi piace, posso aprire il file e cambiarla. La presentazione era di nuovo mia, e fatta più in fretta che mai.

### E poi il muro

Finché la presentazione non doveva cambiare.

Per una piccola correzione dovevo comunque tornare dall'agente e **descrivere a parole** di quale elemento parlavo: "il secondo punto sulla slide della frequenza cardiaca, non il titolo, quello sotto il grafico". A volte l'agente lo trovava, a volte cambiava quello accanto, a volte riscriveva più del necessario. Meglio della tappa 2, ma lo stesso problema, in piccolo.

E la collaborazione della tappa 1 era sparita del tutto. Un collega che voleva dare un parere non aveva dove metterlo: screenshot su Slack con un cerchio rosso, un messaggio tipo "slide 12, il numero sembra sbagliato", una mail con cinque punti che dovevo trasformare in prompt. Poi dovevo mandare un nuovo file e loro dovevano cercare cosa era cambiato.

È la stessa forma che avevo descritto per il codice con [Graft](/it/non-serve-scion-graft-review-delle-pull-request-degli-agenti/) e [Ichnos](/it/ichnos-il-codice-non-costa-piu-la-ci-si/): **quando l'agente rende veloce la scrittura, la parte lenta è tutto quello che viene dopo.** Per le slide, sono le modifiche precise e i commenti delle altre persone.

## 2. Sono l'unico?

Prima di scrivere una riga di codice, volevo sapere se era un problema mio o di tutti. La risposta breve: tutti rendono la creazione più veloce, quasi nessuno lavora su quello che viene dopo.

**Il mercato "dal prompt alla presentazione" è in pieno boom.** Gamma ha superato i 100 milioni di dollari di ricavi annui restando in utile e [ha raccolto fondi con una valutazione di 2,1 miliardi](https://siliconangle.com/2025/11/10/ai-powered-visual-presentation-platform-gamma-raises-68m-2-1b-valuation/) a novembre 2025. Beautiful.ai [ha raccolto 45 milioni](https://www.beautiful.ai/blog/beautiful-ai-launches-context-aware-ai-workflow-and-secures-45m-investment-from-general-catalyst-to-accelerate-global-growth) a marzo 2026. Google Slides ora [genera presentazioni native con Gemini](https://workspaceupdates.googleblog.com/2026/06/create-fully-native-and-editable-presentations-with-Gemini-in-Google-Slides.html), Anthropic ha lanciato [Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) ad aprile. Non tutti ce l'hanno fatta: Tome ha chiuso il suo prodotto per le slide ad aprile 2025.

**Anche le slide come codice si sono adattate agli agenti.** [Slidev](https://sli.dev/guide/work-with-ai), quasi 50.000 stelle su GitHub, ora ha delle skill ufficiali per gli agenti e il suo server MCP. reveal.js e Marp sono ancora molto attivi. Quindi "un agente può scrivere le mie slide" non è più una funzionalità. È il minimo.

**Il problema che ho descritto è documentato.** Uno studio accademico con utenti di giugno 2026, [ECHO](https://arxiv.org/pdf/2606.09851), elenca esattamente i problemi delle tappe 2 e 3: le modifiche funzionano solo a livello di slide intera, quindi una piccola richiesta rigenera contenuti che l'utente aveva già approvato; una modifica inattesa rompe la fiducia in tutta la slide; e descrivere a parole l'obiettivo ("il riquadro blu sotto il grafico") spesso colpisce l'elemento sbagliato. Un articolo di settembre, [ReDeck](https://arxiv.org/pdf/2609.00194), propone di dividere le revisioni in piccole modifiche atomiche, verificate sul rendering.

**E il costo è reale.** Il Social Media Lab di Stanford e BetterUp l'hanno chiamato ["workslop"](https://www.axios.com/2025/09/24/ai-workslop-workplace-efficiency-study): lavoro generato dall'IA che sembra buono ma scarica il vero sforzo su chi lo riceve. Le presentazioni fatte con l'IA ci rientrano esplicitamente. Il 40% dei 1.150 lavoratori intervistati ne aveva ricevuto nel mese precedente, e ogni caso costava loro circa due ore.

Quindi il vuoto è chiaro. Gli strumenti si sfidano sulla prima bozza. Il ciclo che segue, **un commento su un elemento preciso, una correzione mirata, una nuova versione visibile a tutti**, si fa ancora quasi sempre a mano.

## 3. Peitho

### Prima di tutto, il nome (sì, ancora greco)

Dopo [Horae](/it/projects/horae/), [Angelia](/it/projects/angelia/), [Paeon](/it/paeon-un-collega-di-reperibilita-per-il-mio-server-di-casa/) e [Ichnos](/it/ichnos-il-codice-non-costa-piu-la-ci-si/), conoscete il rito.

**Peitho** (Πειθώ) è la dea greca della **persuasione**, della parola che convince. Accompagna spesso Afrodite, e gli oratori la invocavano prima di parlare. Il suo nome è la radice del verbo *peithein*, persuadere. Aristotele non ne ha fatto una dea, ma la sua *Retorica* le ha dato tre strumenti: l'**ethos** (la credibilità di chi parla), il **pathos** (l'emozione del pubblico) e il **logos** (la logica dell'argomento).

È a questo che serve una presentazione. Ed è per questo che la presentazione di esempio nel repository parla di lei.

### Il bisogno, scritto prima del codice

Ho cominciato con un messaggio a Claude: faccio sempre più slide in JavaScript, commentarle o correggere un testo vuol dire tornare al mio prompt, e quando i commenti arrivano da qualcun altro la collaborazione non funziona. Esiste già uno strumento open source che lo fa? Facciamo la ricerca di mercato e definiamo insieme il bisogno prima di scrivere codice.

Qualche botta e risposta dopo, le decisioni erano prese:

- **Formato: Markdown.** Strutturato, leggibile, facile da modificare per un agente, e si può comunque trasformare in un solo file HTML.
- **Tante persone, non solo io**: accesso tramite SSO (OpenID Connect, SAML, Google Workspace).
- **La correzione avviene quando qualcuno la chiede.** I colleghi fanno la review, poi qualcuno dice "fix deck 123" in Claude Code o Copilot. Se sono io, lo chiedo nella stessa sessione e tengo il contesto; se è qualcun altro, l'agente lavora solo a partire dai commenti. Le modifiche manuali restano tracciate, così l'agente può seguirle. È il flusso di Google Slides, con un agente alla fine.
- **Linguaggio: Go**, per avere un solo binario. **Licenza: Apache 2.0.**
- **Design system**, così chiunque può aggiungere il proprio stile e sceglierne uno con una riga.

Un piccolo scambio che mi piace: il primo piano proponeva di passare una settimana a provare due framework open source esistenti. Ho chiesto perché, visto che non c'entrava con quello che stavamo costruendo. L'abbiamo tolto. Conoscere il mercato è utile; copiarne la forma no.

### Come funziona

```mermaid
flowchart LR
  A["slides.md<br/>(Markdown, in git)"] -->|peitho build| B["index.html<br/>un solo file, id stabili"]
  B -->|peitho publish| C["Server di review<br/>versione N"]
  C --> D["Colleghi<br/>commentano, modificano il testo"]
  D --> E["Agente via MCP<br/>get_feedback"]
  E -->|corregge il Markdown| A
  E -->|risponde, risolve| C
```

**Markdown in ingresso, un solo file HTML in uscita.** Una presentazione è un `slides.md`: le slide separate da `---`, layout e note in commenti HTML, così il file resta leggibile. `peitho build` produce un solo file HTML autonomo: CSS, JavaScript e immagini sono dentro, funziona offline, si apre in qualsiasi browser e si stampa in PDF.

**Un id stabile su ogni elemento.** È il cuore di tutto, e la risposta diretta alle tappe 2 e 3. Ogni blocco di ogni slide riceve un `data-sid`, tipo `results.p2` per il secondo paragrafo della slide `results`. Un commento non *descrive* un elemento, **lo indica**. L'agente non deve indovinare di quale punto parlavate, e non ha motivo di toccare gli altri.

**La review sulla presentazione pubblicata.** `peitho serve` avvia il server di review, `peitho publish` invia una nuova versione. Chi fa la review apre il link, preme **C**, clicca su un elemento qualsiasi e lascia un commento o corregge direttamente il testo. Vede chi altro è sulla presentazione e su quale slide, come in Google Slides.

![Un revisore commenta un elemento della slide: il grande "3" da solo non dice niente](/images/peitho-slides-as-code-review-loop-for-coding-agents/review-live.jpg)

**L'agente chiude il ciclo via MCP.** Peitho è anche un server MCP. In Claude Code (o Copilot, o Codex) dite "fix deck 1". L'agente chiama `get_feedback`, che restituisce i commenti aperti e le modifiche in attesa raggruppati per slide, con il Markdown di ogni slide. Modifica il sorgente, pubblica la versione 2, e risponde a ogni discussione con quello che ha fatto: `resolve_comment` quando ha finito, `reply_comment` per chiedere quando un commento non è chiaro.

![Versione 2: l'agente ha applicato il commento e ha risposto nella discussione](/images/peitho-slides-as-code-review-loop-for-coding-agents/review-v2.jpg)

**Si vede esattamente cosa è cambiato.** È la parte che chiude la frustrazione della tappa 2. Ogni versione viene conservata, e la vista delle modifiche ne confronta due qualsiasi: le slide affiancate con le modifiche evidenziate, un diff per parole, un diff del Markdown, e i commenti collegati a ogni modifica. Per i cambiamenti che il testo non mostra, un tema o uno stile, una **sovrapposizione** mette il nuovo rendering sopra il vecchio (differenza, dissolvenza, scorrimento). Se l'agente ha toccato qualcosa che nessuno aveva chiesto, si vede in pochi secondi.

![Diff del testo tra due versioni, con i commenti della review che spiegano ogni modifica](/images/peitho-slides-as-code-review-loop-for-coding-agents/diff-text.jpg)

![Sovrapposizione: la versione 2 a sinistra della linea, la versione 3 (tema scuro) a destra](/images/peitho-slides-as-code-review-loop-for-coding-agents/diff-overlay.jpg)

**Design system, in una riga.** Il Markdown non contiene mai stili. `theme: agora` (business, sobrio), `nyx` (talk tecnici, scuro, monospace) o `fresco` (keynote, serif, grandi immagini). Aggiungete il vostro marchio con `brand:` (colori, font, logo), oppure scrivete il vostro tema con dei design token che fa `extends:` di uno integrato. `peitho themes preview` mostra la stessa presentazione con ogni tema.

**Pensato per gli agenti fin dall'inizio.** `peitho new` scrive un `AGENTS.md` accanto alla presentazione, c'è una skill per Claude Code, `peitho lint --json` segnala quello che rende una presentazione difficile da revisionare (colori scritti a mano, slide troppo dense, immagini mancanti), e una presentazione Slidev esistente si costruisce così com'è.

**E per un team:** SSO con OpenID Connect, SAML 2.0 o GitHub, ruoli per presentazione (viewer, commenter, editor, owner), OAuth sul server MCP con lo stesso SSO, webhook Slack o Google Chat, riepiloghi via email, un'immagine Docker e lo storage su PostgreSQL.

### Come è stato costruito

Peitho è stato scritto con Claude Code, per piccole versioni. Ognuna doveva essere utilizzabile da sola, e le ho provate tutte io stesso prima di andare avanti:

| Versione | Cosa ha aggiunto |
|---|---|
| v0.1 | il formato Markdown, l'HTML in un solo file, tre temi, la CLI e il linter |
| v0.2 | il server di review, il widget di review e il ciclo di correzione via MCP. La prima cosa che ho fatto è stata provare tutto il ciclo da utente: un commento, "fix the deck", la versione 2 |
| v0.3 | SSO con OpenID Connect, ruoli per presentazione, OAuth sul server MCP, Docker, PostgreSQL, webhook |
| v1.0 | i diff tra le versioni e la sovrapposizione al pixel, l'input Slidev, SAML, i riepiloghi via email, la review in diretta, e una promessa di stabilità per il formato, gli id, la CLI, l'API e gli strumenti MCP |
| v1.1 | l'accesso con GitHub, e una revisione completa dei diritti di accesso |

Oggi sono circa **15.000 righe di Go**, di cui 4.500 di test. La CI esegue il lint, i test unitari su Linux, macOS e Windows, il fuzzing sul parser, `govulncheck`, CodeQL, e test end-to-end con Playwright in Chromium, Firefox e WebKit.

Quello che la tabella non mostra è la parte che contava di più: **i momenti in cui sono dovuto intervenire.** La prima pull request è tornata rossa, con avvisi di sicurezza, perché l'agente aveva usato versioni di Go e delle librerie che non erano le più recenti. Poi è comparso un avviso CodeQL su GitHub, e ho chiesto di analizzarlo e correggerlo. Il tag 1.0 era stato creato prima che la sua pull request fosse unita, e l'ho fatto cancellare e rifare. E prima di dichiarare finito il lavoro, ho chiesto una revisione completa dei diritti di accesso: un utente senza accesso a una presentazione non deve nemmeno sapere che esiste (lo stesso `404` di una presentazione inesistente, come fa GitHub), e un agente che usa gli strumenti MCP di qualcuno che non può modificare una presentazione non deve poterla cambiare. Quella revisione ha trovato problemi veri: un account rimosso dai domini autorizzati conservava i suoi token fino alla scadenza, e il flusso della review in diretta non si fermava quando una presentazione non era più condivisa. Entrambi sono corretti nella 1.1, con test che chiamano ogni route e ogni strumento MCP con ogni ruolo.

L'agente scrive il codice. Decidere cosa vuol dire "finito", e cosa vuol dire "sicuro", resta il mio lavoro.

### Il video

Come per [Ichnos](/it/ichnos-il-codice-non-costa-piu-la-ci-si/), il video non è un file video: ogni fotogramma è disegnato in JavaScript su un canvas, sopra una voce sintetica ([come è fatto](/it/video-narrati-senza-file-video-canvas-javascript/)). Mostra tutto il ciclo: la scrittura della presentazione, la review, "fix deck 1", la nuova versione per tutti, e la notifica.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://mmornati.github.io/peitho/video/?embed=1" title="Peitho, explained" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#2a201c"></iframe>
</div>

*Premete Play (con l'audio). [Apritelo nella sua pagina](https://mmornati.github.io/peitho/video/). Video solo in inglese.*

## 4. Uno sguardo onesto

### Altri hanno avuto la stessa idea

Quando sono arrivati i risultati della ricerca, sono rimasto un po' sorpreso: lo schema "commento su un elemento, l'agente corregge, l'agente risponde" si sta diffondendo in fretta, e Peitho non è il solo.

| Progetto | Cosa fa | La differenza che vedo |
|---|---|---|
| [Decks](https://github.com/paulmil11/decks) | presentazioni HTML con la loro storia git; si commenta sotto una slide, Claude Code o Codex la modifica e risponde | il più vicino nello spirito; gira in locale, commenti per slide |
| [deckmark](https://github.com/sowenzhang/deckmark) | si clicca su un elemento qualsiasi, il commento ne cattura il selettore; l'agente legge le annotazioni via MCP e modifica il Markdown | molto vicino come concetto, molto giovane |
| [Maple](https://mcpservers.org/servers/maple-kit/maple) | commenti sulle anteprime pubblicate di applicazioni web, leggibili e risolvibili dagli agenti via MCP | non riguarda le slide, stesso ciclo |
| Slidev | skill per gli agenti e un server MCP per scrivere e modificare presentazioni | scrittura, non review |

Dove Peitho prova ad andare più lontano: un **server condiviso** con SSO e ruoli, così chi fa la review non deve installare niente; le **versioni** con diff del testo, del Markdown e dei pixel; gli **id stabili** integrati nel formato; e una promessa di stabilità per la 1.x. Mi baso su quello che questi progetti descrivono, non su lunghe prove di ognuno. Se ne usate uno, mi piacerebbe sapere come si confronta.

Anzi, lo trovo un buon segno. Quando più persone costruiscono la stessa cosa nello stesso momento senza conoscersi, di solito vuol dire che il bisogno è reale.

### Limiti

- **Un progetto giovane.** Peitho ha i suoi test e la sua CI, ma ancora nessun utente oltre a me. La promessa della 1.x è una promessa, non uno storico.
- **Per collaborare serve un server.** Il file HTML funziona da solo, ma la review ha bisogno di `peitho serve` da qualche parte dove i colleghi possano raggiungerlo (Docker, Compose con HTTPS, una guida per Coolify nella documentazione).
- **Si modifica direttamente solo il testo.** Chi fa la review può commentare qualsiasi cosa, ma le modifiche dirette sono solo sul testo: niente spostare un'immagine o cambiare un layout nel browser. Quello passa da un commento e dall'agente.
- **In diretta, ma non in co-editing.** Vedete gli altri e i loro commenti in tempo reale, non quello che digitano. È uno strumento di review, non Google Slides.
- **L'agente ha ancora bisogno di qualcuno che legga.** I diff rendono il controllo veloce, ma qualcuno dovrebbe controllare.

## 5. Provatelo

```sh
go install github.com/mmornati/peitho/cmd/peitho@latest

peitho new my-talk --theme agora      # una presentazione di partenza che mostra ogni layout
peitho build my-talk/slides.md        # -> my-talk/dist/index.html

peitho serve                          # server di review su http://127.0.0.1:8790
peitho publish my-talk/slides.md      # versione 1, stampa l'URL della review
claude mcp add --transport http peitho http://127.0.0.1:8790/mcp
```

Aprite il link, premete **C**, lasciate un commento su un elemento. Poi, in Claude Code: **"fix deck 1"**. Per vedere tutto il ciclo su una presentazione già pronta, pubblicate la demo in [`examples/demo`](https://github.com/mmornati/peitho/tree/main/examples/demo). Tutto il resto è sul [sito](https://mmornati.github.io/peitho/) e nella [documentazione](https://mmornati.github.io/peitho/docs/).

Nella tappa 2 l'IA ha reso veloci le mie slide, e me le ha portate via. La tappa 3 me le ha restituite. Con Peitho provo a tenerle mie *e* a far entrare gli altri: l'agente fa il lavoro, ma solo su quello che qualcuno ha indicato, e ogni modifica resta visibile.
