---
title: "Una chat non è un campo di testo: perché la mia app è passata da OpenCode a Crush"
categories:
- ai-coding-agents
tags:
- ai
- ai-agents
- opencode
- crush
- agent-harness
- mcp
- benchmark
- performance
- self-hosting
- claude-code
date: '2027-01-25T09:00:00+01:00'
draft: false
slug: una-chat-non-e-un-campo-di-testo-da-opencode-a-crush
translationKey: chat-harness-opencode-crush
cover: cover.jpg
showHero: true
keyfigure: 'La stessa chat, 890 MB con OpenCode, 146 MB con Crush'
description: "Volevo una chat in ai-running-coach, la mia app di coach per la corsa, e ci ho collegato OpenCode, l'agente di codice che usavo già. Funzionava, e non ho mai chiesto quanto costasse farla girare. Poi un server di casa si è bloccato. Ho misurato sei harness per agenti con lo stesso modello, gli stessi strumenti e gli stessi file: quello che avevo preso per abitudine vuole sei volte la memoria del più leggero. Cosa c'è davvero dietro una chat, i numeri, perché Crush, e cosa avrei dovuto chiedere a settembre."
summary: "Dietro una chat che sa leggere file, chiamare strumenti e chiedere un'autorizzazione c'è un agente completo. Avevo preso OpenCode perché lo conoscevo, e nessuno ha discusso l'idea, me compreso. Sei harness misurati fianco a fianco (Crush, Goose, Codex, pi, OpenCode 1.18 e 2), con un modello finto e poi uno vero: memoria, processore, tempo e token. Con il server che si è bloccato, il primo avvio da due minuti trovato per caso, e le ragioni per scegliere Crush oltre alla RAM."
projects:
- ai-running-coach
---

«Aggiungi una chat all'app.» Sembra il lavoro di un pomeriggio: un campo di testo, una chiave API, e la risposta appare parola dopo parola.

A ottobre ne ho aggiunta una a [ai-running-coach](https://github.com/mmornati/ai-running-coach), il mio coach di corsa open source ([l'ho presentato qui](/it/ai-running-coach-cinque-giorni-dopo-chat-materiale-mappa-video/)). Per farla girare ho preso uno strumento che usavo già per scrivere codice e che mi piaceva: OpenCode. Funzionava. Sono passato ad altro.

A fine dicembre un piccolo server di casa si è bloccato. Cercando il motivo, mi sono accorto di non aver mai fatto una domanda molto semplice: **quanto costa far girare questa chat?**

Questo articolo parla di quella domanda: cosa c'è dietro una chat, sei strumenti misurati fianco a fianco, perché ho scelto Crush, e cosa ne ricavo.

## 1. Cosa c'è dietro il campo di testo

Se la chat deve solo rispondere a delle domande, il pomeriggio basta. Il mio coach deve fare di più. Quando scrivo «ho dormito male, che facciamo con l'allenamento di oggi?», legge il mio piano, chiede a Garmin com'è andata la notte, applica le regole di una skill «controllo del mattino», propone di spostare l'allenamento, e aspetta il mio via libera prima di scrivere qualsiasi cosa.

```mermaid
flowchart LR
    U["Campo di testo"] <--> H["<b>L'harness</b><br/>ciclo dell'agente · skill<br/>permessi · approvazioni<br/>sessioni · streaming · costo"]
    H <--> M["Fornitore di modelli"]
    H <--> T["Strumenti MCP"]
    H <--> F["File"]
```

Il riquadro al centro è quello che oggi si chiama **harness**. Chiama il modello, esegue gli strumenti che il modello chiede, rimanda i risultati, e ricomincia finché non c'è una risposta. Attorno a questo ciclo deve:

- trovare le **skill** giuste e caricarle al momento giusto;
- avviare i **server MCP** e tenerli in vita;
- **fermarsi** prima di un'azione pericolosa e aspettare un essere umano;
- conservare la **conversazione**, e accorciarla quando diventa troppo lunga;
- mostrare la risposta **man mano che arriva**, contare il **costo**, e sopravvivere a un fornitore che non risponde più;
- parlare con **più fornitori**, perché voglio poter cambiare modello.

Niente di tutto questo si vede nell'interfaccia. Eppure è la maggior parte del lavoro.

## 2. Perché OpenCode

Quella parte non volevo scriverla. Avevo già uno strumento che faceva tutto: [OpenCode](https://opencode.ai). Lo usavo per scrivere codice, parla con quasi tutti i fornitori, e ha una [modalità server con un'API HTTP](https://opencode.ai/docs/server/). Il mio progetto aveva già agenti e skill nel formato giusto. Un piccolo adattatore in mezzo, e la chat c'era.

Sono andato a rileggere il piano scritto con Claude a fine settembre. OpenCode è l'opzione consigliata. C'è perfino una lista «da verificare»: l'API esatta, le skill, i sotto-agenti, i token, il costo di una conversazione.

**La memoria non è nella lista.** Nemmeno il processore. Claude non ne ha parlato, e io non ho chiesto.

## 3. La sera in cui il server si è bloccato

Il 29 dicembre lavoravo alla chat con Claude Code: stavamo provando nuovi modelli sul piccolo server di casa che la ospita. Nel mio strumento di osservabilità, la memoria del container della chat era questa:

| Ora | Memoria del container della chat |
| --- | ---: |
| Prima | 30 MB |
| 21:57 | 2,1 GB |
| Poco dopo | 5,2 GB |
| 22:01 | 5,8 GB |

Poi la macchina ha smesso di rispondere.

Preferisco essere preciso, perché «OpenCode ha mangiato 6 GB» sarebbe un bel titolo e sarebbe falso. **La causa diretta è il nostro script di test**: avviava server OpenCode e li lasciava aperti, uno dopo l'altro, in un container senza limite di memoria. È un difetto del test e un errore nella mia configurazione.

Ma una pila di server dimenticati è un problema solo se ognuno è pesante. Ne ho quindi guardato uno solo. Dopo un vero scambio nella chat, il container occupava **1.025 MB**. Per un utente, con una conversazione, a proposito di una corsa.

Non sono il solo. Il repository di OpenCode ha un ticket intitolato [«eating 70gb of memory?»](https://github.com/anomalyco/opencode/issues/5363), ora chiuso, dove un'altra persona segnala 5 GB in un container Docker. Parla di lunghe sessioni di codice sulla macchina di uno sviluppatore, che non è il mio caso. Mi ha comunque confermato che la domanda andava fatta.

## 4. Costruire o scegliere?

Nel 2026 la risposta che tenta è «mi faccio scrivere il mio ciclo». Un ciclo semplice è un centinaio di righe, e Claude lo scrive in pochi minuti.

Poi arrivano le skill, MCP, le approvazioni, le sessioni, il riassunto del contesto, i nuovi tentativi, e le differenze di ogni fornitore. Poi la manutenzione, ogni volta che uno di loro cambia. Il mio piano di settembre aveva già scartato questa opzione in due parole, «high maintenance», e su questo punto aveva ragione. Avrei rifatto, peggio, quello che diversi team fanno a tempo pieno.

Ho quindi cercato un harness più leggero, che un altro programma possa pilotare:

| Strumento | Scritto in | Come lo pilota un'app |
| --- | --- | --- |
| [Crush](https://github.com/charmbracelet/crush) | Go | Server HTTP ed eventi (sperimentale) |
| [Goose](https://github.com/aaif-goose/goose) | Rust | ACP, tramite standard input e output |
| [Codex](https://github.com/openai/codex) | Rust | `app-server`, tramite standard input e output |
| pi | TypeScript | RPC, tramite standard input e output |
| OpenCode 2 | TypeScript | Server HTTP ed eventi |
| OpenCode 1.18, la versione che usavo | TypeScript | Server HTTP ed eventi |

## 5. Le misure

Ho lanciato ogni strumento in un container Linux usa e getta sul mio Mac (M4), limitato a 2 processori e 3 GB. La memoria è quella di tutti i processi dello strumento, server MCP compreso, rilevata dieci volte al secondo.

### Stesso carico, modello finto

Un modello vero non risponde mai due volte allo stesso modo, il che è scomodo per confrontare degli strumenti. La prima serie usa quindi un **modello finto** che chiede sempre lo stesso lavoro: 3 conversazioni da 3 messaggi, 20 letture di file per messaggio, 40 strumenti MCP finti dichiarati, niente rete. Tre giri per strumento.

![Memoria al picco di sei harness per agenti sotto lo stesso carico: Crush 146 MB, Goose 208, Codex 210, pi 245, OpenCode 2 639, OpenCode 1.18 891](/images/chat-harness-opencode-crush/peak-it.png)

| Strumento | All'avvio (MB) | **Al picco (MB)** | 10 s dopo la fine (MB) | Tempo di processore |
| --- | ---: | ---: | ---: | ---: |
| **Crush 1.2.1** | 62-63 | **137-146** | 136-142 | 3,4-3,7 s |
| Goose 1.64.0 | 38 | 196-208 | 196-208 | 30-33 s |
| Codex 0.180.0 | 77-78 | 206-210 | 194-198 | 3,2-4,4 s |
| pi 1.12.0 | 95 | 234-245 | 124-128 | 3,5-4,0 s |
| OpenCode 2.7.0 | 138 | 600-639 | 375-422 | 10,7-11,3 s |
| OpenCode 1.18.35 | 318-320 | **881-891** | 699-798 | 33-36 s |

OpenCode 1.18 prende **sei volte** la memoria di Crush e circa dieci volte il suo tempo di processore. Prima ancora della prima parola, occupa già il doppio di quello che Crush chiede al suo massimo.

Avevo fatto un confronto simile sul server di casa, un Intel N100: da 830 a 838 MB per OpenCode, da 148 a 151 MB per Crush. Altro processore, stesso risultato.

### Modello vero, lavoro piccolo

Un modello finto non dice nulla sulle risposte. Ho quindi fatto una seconda serie con uno vero, Claude Haiku 5.5, su un piccolo progetto inventato: leggere il piano e annotare l'allenamento di giovedì, fare il controllo del mattino (una skill, uno strumento MCP), poi scrivere un riassunto. Tre giri per strumento. **Tutti sono finiti con il verdetto giusto.**

| Strumento | Picco (MB) | Tempo per i 3 messaggi | Token in ingresso |
| --- | ---: | ---: | ---: |
| **Crush** | **101-104** | **7,4-8,5 s** | 89.000 |
| pi | 130-131 | 9,4-9,9 s | **39.000** |
| Goose | 223-224 | 8,7-9,8 s | 66.000 |
| OpenCode 2 | 326-332 | 9,5-11,2 s | 93.000 |
| OpenCode 1.18 | 590-594 | 10,5-11,4 s | 109.000-121.000 |

Codex manca perché parla un'altra API, che il mio relay di test non offriva. La riga di OpenCode 1.18 mostra lo strumento nel suo stato normale, passato il primo avvio. È un dettaglio che conta, come vedrai.

### Il messaggio da due minuti

Al primo tentativo con il modello vero, OpenCode 1.18 sembrava bloccato. Un messaggio ha richiesto **125 secondi**, tre volte su tre. Il processo occupava un core intero, non rispondeva più alle richieste HTTP, e saliva tra 1,1 e 1,6 GB.

Ho sospettato del mio server MCP finto, poi della skill. Non era né l'uno né l'altra. Al primo avvio con una cartella di configurazione vuota, OpenCode 1.18 installa dei pacchetti npm in background, **dentro il processo del server**. La mia prima serie era senza rete, quindi lì non era mai successo. Al secondo avvio tutto torna normale.

Succede una volta sola per ogni cartella nuova. Ma in un container, una cartella che non sta in un volume torna nuova ogni volta che il container viene ricreato. Non ho dimostrato che la mia installazione ne abbia sofferto. Vale la pena controllare la tua.

### Cosa non dicono questi numeri

- **I carichi sono vicini, non identici.** Goose e Codex leggono i file tramite la shell e accorciano gli output lunghi, quindi hanno trasportato meno testo. Goose ha anche fatto 30 letture per messaggio invece di 20, per come conta il mio modello finto, e questo pesa sul suo tempo di processore.
- **Goose avvia un server MCP per conversazione** e lo tiene. Dopo dieci conversazioni arrivava a 402 MB, contro i 149 di Crush. C'è [un ticket aperto](https://github.com/aaif-goose/goose/issues/14593) su questo.
- **OpenCode 2 è nettamente più leggero della 1.18.** Se usi OpenCode, è un motivo in più per guardare la nuova versione. Il mio adattatore era scritto per la vecchia API.
- **Altri trovano altri valori.** [Un benchmark dell'autore di jcode](https://botmonster.com/coding/jcode-ram-usage-coding-agent-benchmark/), uno strumento concorrente, dà 372 MB per una sessione OpenCode e 3,2 GB per dieci, contro 140 e 335 MB per Codex. I valori assoluti dipendono dal metodo. Anche lì Codex e pi sono più leggeri di OpenCode. Non ho trovato nessun numero pubblico per Crush.

## 6. Perché Crush, e non solo per la memoria

Guarda di nuovo la tabella: Crush è primo, ma Goose, Codex e pi avrebbero tutti risolto il mio problema. **La memoria esclude OpenCode 1.18. Non basta per scegliere Crush.**

Cosa ha deciso:

- **Si pilota via HTTP, con degli eventi**, come OpenCode. Il mio adattatore ha mantenuto la stessa forma.
- **Un solo server MCP per progetto**, condiviso da tutte le conversazioni.
- **Posso mettere le mie regole davanti a ogni chiamata di strumento.** Crush lancia un hook prima di ognuna. Il mio interroga le regole della chat, poi l'atleta se serve, e blocca la chiamata se qualcosa si rompe.
- **La qualità è paragonabile.** Sulle mie 16 verifiche con DeepSeek v4.1 Flash, Crush ne ha superate 15 e OpenCode 14. Attraverso la chat completa, con tutte le sue regole, Crush ne ha superate 13, e la maggior parte degli errori che ho guardato veniva dal test stesso. Non nominerei un vincitore.

E quanto costa:

- **Senza quell'hook, non è sicuro per questo uso.** Nella modalità che serve a un'app, quando nessuno è davanti a un terminale, Crush ha letto un file `.env` senza chiedere. Con l'hook, le 11 azioni vietate che ho provato sono state tutte bloccate.
- **Anche l'hook aveva un buco.** Crush è scritto in Go, che ignora maiuscole e minuscole nelle chiavi JSON. Una chiamata con sia `command` sia `COMMAND` poteva mostrare un comando alle mie regole ed eseguire l'altro. Lo abbiamo riprodotto, poi corretto: ogni chiamata ambigua ora viene rifiutata.
- **La modalità server è ancora indicata come sperimentale.** Io fisso la versione.
- **Niente sotto-agenti personalizzati.** Il coach legge la scheda dello specialista e recita lui la parte.
- **La licenza è FSL-1.1-MIT**: il codice sorgente è disponibile, e ogni versione diventa MIT dopo due anni. Non è open source in senso stretto.
- **pi invia meno della metà dei token.** Se la fattura conta più della RAM, guarda prima pi. Non ne ho provato né la sicurezza né la qualità, quindi non posso consigliarlo, ma è un candidato serio.

## 7. Cosa è cambiato in ai-running-coach

- **Crush è un backend della chat**, una riga nella configurazione, accanto a OpenCode e Claude. Per tornare indietro, è la stessa riga.
- **Un'immagine Docker per backend.** La prima immagine conteneva tutto. Ora prendi quella di Crush o quella di OpenCode, e non arriva nient'altro.
- **Il container ha un limite di memoria**, senza swap. Prima non c'era. Se qualcosa va di nuovo storto, si ferma la chat e il server resta in piedi. Il valore predefinito è 2 GB, perché OpenCode ha bisogno di spazio; **a Crush bastano 512 MB** per un atleta.
- **OpenCode si ferma dopo 10 minuti di silenzio** e torna al messaggio successivo, nella stessa conversazione. Il container passa da 1.025 MB a 240. Aiuta tra uno scambio e l'altro, non durante.

Con Crush, l'intero container (il servizio di chat, l'harness e il vero server Garmin) è stato misurato a 248 MB: la stessa chat, con un quarto della memoria.

Se hai un server grande, forse non ti interessa, e hai ragione. Su una macchina piccola che divide la memoria con tutto il resto della casa, 750 MB sono diversi altri servizi.

## 8. Cosa ne ricavo

**OpenCode non è un cattivo strumento.** Sul mio portatile, con una sessione aperta davanti a me, non ho mai notato il suo peso. È fatto per quello. L'ho tolto dal suo posto, l'ho messo dietro una pagina web su un piccolo server, e mi sono stupito che si comportasse come uno strumento da scrivania.

L'errore è mio, ed è molto comune. Ho avuto un'idea: «conosco OpenCode, ha un'API, usiamolo». Era semplice, era ragionevole, e **nessuno l'ha discussa**. È finita in un piano, il piano nel codice, e il codice in produzione.

L'IA rende questo più facile, non più difficile. Prima, due settimane di integrazione lasciavano a qualcuno il tempo di chiedere «a proposito, quanto occupa?». Ora l'idea funziona il giorno stesso, e ciò che funziona è difficile da mettere in dubbio. Claude ha costruito quello che chiedevo, e l'ha costruito bene. Ha elencato quello che poteva impedire all'integrazione di funzionare. Non mi ha detto che la scelta stessa meritava una misura, e toccava a me dirlo.

La buona notizia è che la stessa IA rende la misura quasi gratuita. Un modello finto, sei strumenti, dei container usa e getta: non ci avrei mai speso una settimana per un progetto personale. Con Claude Code ci sono volute poche ore, e avrei potuto farlo a settembre.

Quindi ora aggiungo una riga a ogni piano, prima della prima riga di codice: **quanto costa farlo girare, e con cosa l'abbiamo confrontato?** Se la risposta è «con niente, ma questo strumento lo conosco bene», l'idea non è per forza sbagliata. Semplicemente non è ancora validata.

## Come è stato fatto questo articolo

L'incidente, il confronto e il nuovo backend vengono dalle mie sessioni di lavoro con Claude Code di fine dicembre. Il banco di prova è stato scritto e lanciato con lui il 30 dicembre, con le versioni indicate nelle tabelle. I numeri sono quelli registrati dagli script, compresi quelli che non mi fanno comodo. Io ho dato l'idea e le conclusioni, Claude ha scritto una prima bozza in tre lingue, e io l'ho riletta.

## Fonti

- ai-running-coach: [repository](https://github.com/mmornati/ai-running-coach), [documentazione della chat](https://mmornati.github.io/ai-running-coach/dashboard/chat/) (in francese)
- [Crush](https://github.com/charmbracelet/crush) e la sua [modalità server](https://crush.charm.land/server)
- [Server OpenCode](https://opencode.ai/docs/server/) e [SDK](https://opencode.ai/docs/sdk/)
- OpenCode, [ticket 5363](https://github.com/anomalyco/opencode/issues/5363) sulla memoria
- Goose, [ticket 14593](https://github.com/aaif-goose/goose/issues/14593) sui server MCP per conversazione
- [Il benchmark di memoria di jcode](https://botmonster.com/coding/jcode-ram-usage-coding-agent-benchmark/) (agosto 2026)
