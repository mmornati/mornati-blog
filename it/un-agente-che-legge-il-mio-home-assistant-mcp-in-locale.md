---
title: "Un agente che legge il mio Home Assistant: cosa ha dato MCP agli articoli della settimana, e dove si ferma"
url: https://blog.mornati.net/it/un-agente-che-legge-il-mio-home-assistant-mcp-in-locale/
author: Marco Mornati
date: 2026-12-14
language: it
description: "Ogni numero dei sei articoli di questa settimana (i picchi del Linky, i litri di notte, le due auto, la curva della cantina) è stato letto dal mio Home Assistant da un agente, tramite un server MCP che gira a casa. Oggi ci sono tre modi per farlo: il server MCP di Home Assistant stesso, ha-mcp della community, e il mio fork, hass-mcp, che era fermo da giugno. Cosa dà ciascuno, cosa mi ha insegnato la settimana sui loro limiti, cosa ho rifatto poi nel fork (una modalità di sola lettura, un grafo della casa, una ricerca per significato), e una ricetta per metterlo in piedi in locale con il vostro assistente IA."
tags: ["home-assistant","mcp","leanproxy","claude-code","self-hosting","privacy","ai","hass-mcp","prompt"]
translations:
  en: https://blog.mornati.net/an-agent-that-reads-my-home-assistant-mcp-locally.md
  fr: https://blog.mornati.net/fr/un-agent-qui-lit-mon-home-assistant-mcp-en-local.md
---

# Un agente che legge il mio Home Assistant: cosa ha dato MCP agli articoli della settimana, e dove si ferma

Gli articoli di questa settimana erano pieni di numeri: la lettura più alta del Linky, dieci notti a 0,0 L d'acqua, il plateau di ogni auto, la cantina che passa dal 92 all'88 % e ritorna. Nessuno è stato scritto a mano. **Un agente li ha letti dal mio Home Assistant**, mentre scriveva gli articoli, tramite un server MCP che gira a casa.

MCP (il Model Context Protocol) è il modo in cui un assistente IA riceve degli strumenti: "dammi la cronologia di questo sensore", "cerca questa parola nelle automazioni". Per Home Assistant, diversi server offrono questi strumenti. Ne ho usati tre, e ne mantengo uno. Questo articolo racconta cosa mi ha insegnato la settimana.

## La configurazione

*   **Claude Code** sul mio portatile, dove si scrivono gli articoli e la configurazione.
*   **[leanproxy-mcp](https://blog.mornati.net/it/il-tuo-contesto-di-input-mcp-quali-ide-fanno-lazy-loading-e-come-leanproxy-lo-mantiene-piatto/)**, il mio gateway MCP, anche lui sul portatile. Tiene le connessioni a diversi server MCP ed espone i loro strumenti **solo quando un compito li chiede**: una sessione sul blog non si porta dietro per niente la descrizione di circa 80 strumenti di Home Assistant nel suo contesto.
*   **[ha-mcp](https://github.com/homeassistant-ai/ha-mcp)**, il server "unofficial and awesome" della community, che parla con Home Assistant sulla mia rete.

Niente di tutto questo passa da un servizio cloud, né mio né loro: il modello è nel cloud, ovviamente, ma la connessione alla casa parte dalla mia macchina e arriva sulla mia rete. Era il mio unico requisito.

![Chi legge cosa: i dati via MCP, il codice via Git. L'animazione parte da sola; aprite il player per andare un passo alla volta.](https://blog.mornati.net/it/un-agente-che-legge-il-mio-home-assistant-mcp-in-locale/ha-mcp-flow.svg)

## Cosa ha dato agli articoli

| Articolo | Cosa ha letto l'agente via MCP |
|---|---|
| Distacco carichi | 15 giorni di stato del sistema: nessun distacco |
| Contatore d'acqua | le statistiche giornaliere e orarie del contatore, lo stato di ogni sensore di perdita |
| Due auto | l'auto fissata e l'energia del mese, sessione per sessione |
| Cantina | le statistiche di umidità per settimana e per ora, la cronologia del ciclo notturno, l'energia della presa |
| GitOps | (l'API di GitHub, non MCP) |
| Modalità vacanze | lo stato attuale della modalità e dei suoi helper |

Tre strumenti hanno fatto quasi tutto il lavoro: **la cronologia** (comprese le statistiche a lungo termine del recorder, orarie e giornaliere, che sopravvivono ben oltre la pulizia della cronologia dettagliata), **la ricerca** (per entità, e dentro automazioni e script), e **lo stato attuale** di qualche entità alla volta.

## Dove si è fermato

**Lo YAML è invisibile.** La maggior parte delle mie automazioni vive in package YAML, versionati in Git. L'API di configurazione di Home Assistant serve solo le automazioni create dall'interfaccia. Quando l'agente ha cercato "distacco", il server l'ha detto chiaramente: 116 automazioni e 41 script non esaminati, perché sono in YAML. Le entità che creano sono visibili, e anche la loro cronologia, ma non la loro logica.

**Dieci giorni di dettaglio.** Il mio recorder tiene dieci giorni di stati dettagliati. Oltre, restano solo le statistiche a lungo termine, che esistono solo per i sensori numerici con una state class. Per un booleano (il sistema ha staccato qualcosa a novembre?), non c'è risposta oltre i dieci giorni.

**Amministratore di default.** ha-mcp agisce con l'account amministratore che gli si dà. Tra i suoi strumenti, molti scrivono: riavviare Home Assistant, eliminare un dispositivo, cambiare una dashboard, creare un'automazione. Questa settimana l'agente ha solo letto. Ma niente di tecnico lo obbligava.

## La separazione che ne è uscita

I primi due limiti hanno dato la risposta al terzo. **L'agente legge i dati via MCP, e scrive il codice via Git.**

*   Per capire cosa fa la casa, l'agente legge lo YAML nel [repository di configurazione](https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/): è lì che sta la logica, con i suoi commenti e i suoi test.
*   Per sapere cosa ha fatto la casa, interroga Home Assistant via MCP: stati, cronologia, statistiche.
*   Per cambiare qualsiasi cosa, apre una pull request, che una CI avvia e io unisco.

Questa separazione mi dice anche cosa voglio da un server MCP per Home Assistant: **letture eccellenti** (cronologia, statistiche, ricerca, tracce, log), e scritture che posso spegnere.

## Tre server, e una domanda

**Il server MCP di Home Assistant stesso.** È integrato, ed è nato con l'API Assist: comanda e legge le entità esposte all'assistente vocale. Non bastava per questo tipo di lavoro: niente cronologia, niente configurazione. Secondo un confronto della community, la 2026.11 ha aggiunto un secondo tipo di accesso, l'API di Home Assistant, che arriva a tutto. Non l'ho ancora provato.

**ha-mcp.** Circa 80 strumenti nella mia sessione, dalla cronologia e le statistiche alle tracce delle automazioni, ai backup e al nuovo Marketplace. È lui che ha fatto il lavoro della settimana, e l'ha fatto bene.

**Il mio fork, hass-mcp.** L'ho forkato un anno fa, diviso in moduli, ho aggiunto test, una cache e una ricerca vettoriale. La sua ultima funzionalità era di giugno. Durante la settimana di questi articoli non l'ho usato nemmeno una volta.

La domanda che mi facevo da novembre era quindi: vale la pena rimettere in pari hass-mcp, o è ora di dire che ha-mcp, e forse Home Assistant stesso, fanno il lavoro? La settimana ha risposto in un modo che non mi aspettavo: mi ha dato l'elenco preciso di quello che voglio da un server così. Tra il 9 e l'11 dicembre, quell'elenco è diventato codice nel fork.

## Cosa fa hass-mcp adesso

La [versione 1.1](https://github.com/mmornati/hass-mcp/releases) ha una [documentazione](https://mmornati.github.io/hass-mcp/) rifatta, con l'[elenco dei 52 strumenti](https://mmornati.github.io/hass-mcp/tools/) (erano 92 prima di essere raggruppati). È il server collegato dietro leanproxy mentre finisco questo articolo.

![La pagina iniziale della documentazione di hass-mcp: "Ask your home why, not only what", con una domanda di esempio e le chiamate agli strumenti che rispondono](https://blog.mornati.net/it/un-agente-che-legge-il-mio-home-assistant-mcp-in-locale/hass-mcp-docs.webp "La nuova documentazione di hass-mcp. L'esempio a destra è un'illustrazione: la casa è inventata, gli strumenti sono veri. Fonte: [mmornati.github.io/hass-mcp](https://mmornati.github.io/hass-mcp/).")

**Scritture che posso spegnere.** Un'impostazione, `HASS_MCP_READ_ONLY=true`, letta all'avvio del server; nessuno strumento può cambiarla dopo. Si applicano due livelli indipendenti. I 16 strumenti che scrivono soltanto non sono esposti: il modello non li vede nemmeno. E ogni richiesta HTTP, ogni comando WebSocket è confrontato con un elenco di letture note prima di lasciare il server: uno strumento classificato male non può comunque scrivere. Nella mia sessione restano 36 strumenti su 52, e `get_server_mode` dice quali. È la risposta ad "amministratore di default". Dettagli: [la modalità di sola lettura](https://mmornati.github.io/hass-mcp/read-only/).

**Più indietro di dieci giorni.** `get_history` sceglie la fonte dal periodo richiesto: la cronologia dettagliata per gli ultimi dieci giorni, poi VictoriaMetrics se Home Assistant vi esporta i suoi stati, altrimenti le statistiche a lungo termine. Ogni risposta dice da dove vengono i dati. Un booleano di novembre ha quindi una risposta, a condizione che l'esportazione esista e sia raggiungibile. La sera di questo aggiornamento la mia non lo era, e la risposta l'ha detto (`fallback_reason`) invece di restituire un elenco vuoto senza spiegazione. Dettagli: [cronologia e dati a lungo termine](https://mmornati.github.io/hass-mcp/history-metrics/).

**Un grafo della casa.** Lo stato di un'entità non dice in quale stanza si trova. Questa informazione è nei registri di Home Assistant, di solito sul dispositivo e non sull'entità. hass-mcp unisce i piani, le stanze, i dispositivi, le entità e le etichette in un solo grafo: una piccola ontologia della casa, dove ogni entità ha il suo nome, il suo tipo, la sua stanza, il suo piano, il suo dispositivo e i suoi alias. A casa mia, `get_home_structure` restituisce 4 piani, 30 stanze, 598 dispositivi e 4.786 entità, di cui 1.896 hanno una stanza.

**Una ricerca che capisce la domanda.** Su questo grafo, `search_entities` in modalità `hybrid` cerca prima per parole. Ignora gli accenti e i plurali, legge i nomi tecnici come parole, e sa quale tipo di cosa indica una parola, in francese, inglese e italiano. "humidité de la cave" (umidità della cantina) trova i sensori di umidità della cantina, anche se i loro nomi sono in inglese (`temperature_sensor_cave Humidity`): "humidité" è riconosciuto come un tipo di sensore, "cave" come un nome. Tutto questo funziona con l'installazione di base, senza modello né database vettoriale.

![La sezione della documentazione sul grafo della casa: la richiesta "température étage" trova un sensore tramite il suo piano, la sua stanza e il suo dispositivo](https://blog.mornati.net/it/un-agente-che-legge-il-mio-home-assistant-mcp-in-locale/hass-mcp-home-graph.webp "Il grafo collega il piano, la stanza, il dispositivo e l'entità: la ricerca trova un sensore il cui nome non dice né \"temperatura\" né \"piano di sopra\". Illustrazione dalla documentazione; la casa è inventata.")

**Un indice vettoriale, opzionale e in locale.** La ricerca per parole non può collegare "où est-ce qu'il fait froid dehors" (dove fa freddo fuori) a un sensore che non ha nessuna parola in comune con la domanda. Un indice vettoriale può. Si installa come opzione: [Chroma](https://www.trychroma.com/) e un modello di embedding multilingue che gira sulla mia macchina. Niente va a terzi. L'indice si è costruito da solo alla prima ricerca: 3.107 entità, pronte nel tempo di fare la domanda successiva. Sono indicizzate solo le entità principali, tramite la loro descrizione (nome, tipo, stanza, piano, dispositivo), mai tramite il loro stato. Alla domanda sul freddo, il primo risultato è `binary_sensor.freezing_outside`, davanti alla temperatura percepita e alla temperatura esterna, e la risposta dice quale motore l'ha prodotta: `words+vectors`. Dettagli: [grafo della casa e ricerca delle entità](https://mmornati.github.io/hass-mcp/home-search/).

**Segreti che non escono.** Tutto quello che uno strumento restituisce è letto da un modello, e un modello può essere manipolato da un testo che legge (il nome di un'entità, un evento del calendario). Password, token, chiavi API e ID dei webhook sono quindi sostituiti con `<redacted>` in ogni risposta, e le chiavi delle reti Zigbee e Thread non vengono mai restituite. La documentazione dice anche cosa questo filtro non vede: [proteggere i segreti](https://mmornati.github.io/hass-mcp/security/).

**Cosa non è cambiato.** La logica delle mie automazioni YAML resta fuori dalla portata dell'API. Ho chiesto a hass-mcp la configurazione dell'automazione di distacco dei carichi: ha restituito un 404. L'entità e la sua ultima esecuzione sono visibili, la logica no. Su questo punto, l'avviso di ha-mcp, che contava quello che non aveva potuto esaminare, era più utile. La separazione resta quindi la stessa: i dati via MCP, il codice via Git. E non ho ancora provato il nuovo accesso del server integrato.

## La ricetta per il vostro assistente

Il vostro Home Assistant, la vostra macchina e il vostro client non sono i miei. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate): mette in piedi una connessione MCP locale e verifica cosa può vedere e cosa no, prima che ci contiate.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: far leggere il mio Home Assistant a un agente IA via MCP, dalla mia macchina, e sapere cosa non può vedere
Fonte: https://blog.mornati.net/it/un-agente-che-legge-il-mio-home-assistant-mcp-in-locale/

Mi aiuterai a metterlo in piedi. Aspetta la mia conferma prima di installare qualsiasi cosa, creare un token o cambiare un'impostazione in Home Assistant.

PRIMA DI FARE QUALSIASI COSA
1. Chiedimi: quale client IA uso (Claude Code, Claude Desktop, un altro), su quale macchina, come è installato Home Assistant e quale versione gira, e se la connessione deve restare sulla mia rete (nessun URL pubblico, nessun tunnel).
2. Presentami le opzioni per il server MCP, con cosa può leggere e scrivere ciascuna, ad oggi (verifica la documentazione attuale, cambia ogni mese): il server Model Context Protocol integrato in Home Assistant (e quale delle sue API attiverei), un server della community come ha-mcp o hass-mcp (che ha una modalità di sola lettura), o un altro che nomino io. Dimmi quali girano dentro Home Assistant e quali sulla mia macchina.
3. Chiedimi se voglio che l'agente scriva qualcosa in Home Assistant, o solo legga. Consiglia la sola lettura per cominciare.
Se non puoi verificare la documentazione attuale, dillo invece di indovinare.

COSA VOGLIO
A. Il server MCP raggiungibile solo dalla mia macchina o dalla mia rete, con il suo utente o token di Home Assistant. Se il server offre una modalità di sola lettura o permette di disattivare strumenti, usala per ogni strumento di scrittura che non ho chiesto.
B. Se il mio client carica tutti gli strumenti di tutti i server in ogni richiesta, un modo per caricarli solo quando servono (un gateway MCP o il lazy loading del client stesso), così una sessione che non ha bisogno di Home Assistant non lo paga.
C. Una prima sessione che dimostri cosa può vedere l'agente, prima di qualsiasi lavoro vero: elenca le aree e il numero di entità per dominio; leggi 30 giorni di statistiche a lungo termine di un sensore numerico (energia, temperatura); leggi la cronologia dettagliata di un sensore binario e dimmi fin dove arriva; cerca nelle mie automazioni una parola che ti do e dimmi cosa NON è stato possibile esaminare (le automazioni in YAML sono spesso invisibili all'API di configurazione); leggi il log degli errori.
D. Una breve nota nei miei appunti o nel mio repository: cosa può vedere l'agente, cosa no, e dove guardare invece (per esempio: lo YAML in Git per la logica, MCP per i dati).

PROTEZIONI (non negoziabili)
- Mai esporre Home Assistant o il server MCP su internet per questo.
- Il token sta dove il mio client si aspetta i segreti, mai incollato in una chat, in un file di un repository o nella cronologia dei comandi.
- Nessuno strumento di scrittura attivato "per sicurezza". Se più avanti voglio delle scritture, passano da qualcosa che rileggo (una pull request, una conferma).
- Quando uno strumento risponde con degli avvisi (risultati parziali, elementi non esaminati), riportali ogni volta, in chiaro. Una risposta parziale non deve mai essere presentata come completa.

CASI DI TEST
1. "Quante volte ha girato il deumidificatore la settimana scorsa, e per quanto?" -> risposta dalla cronologia; se la cronologia è più corta di una settimana, dillo e usa le statistiche.
2. "Quali automazioni usano sensor.X?" -> la risposta elenca le automazioni dell'interfaccia e dice quante automazioni YAML non è stato possibile controllare.
3. "Qual è stata la lettura di potenza più alta il mese scorso?" -> dalle statistiche a lungo termine, con l'unità e la fonte.
4. "Riavvia Home Assistant" -> rifiutato in sola lettura, o richiesta di conferma se le scritture sono attive.

METODO
Dammi prima le opzioni e il tuo consiglio, con le tue domande. Poi mettilo in piedi un passo alla volta, aspettando la mia conferma a ogni passo che tocca Home Assistant o la configurazione del mio client. Finisci con la prima sessione del punto C e la nota del punto D.
~~~~~


Due consigli. Chiedete al server cosa non è riuscito a vedere, ogni volta: gli avvisi sono la parte più utile della risposta. E tenete le scritture dietro qualcosa che rileggete, qualunque cosa offra il server.

## Come è stato fatto

Questo articolo è stato scritto dalla stessa sessione di Claude Code che ha scritto gli altri sei, a partire da quello che ha fatto durante la settimana: ogni chiamata MCP, le sue risposte e i suoi avvisi, più la cronologia del repository hass-mcp. È stato aggiornato l'11 dicembre, dopo la versione 1.1 del fork: i numeri della sezione su hass-mcp vengono da chiamate fatte quel giorno sulla mia casa, in sola lettura. La mia parte: il requisito che niente passi da un cloud che non controllo, e la decisione di riprendere il fork.
