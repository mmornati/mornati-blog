---
title: "Un agente che legge il mio Home Assistant: cosa ha dato MCP agli articoli della settimana, e dove si ferma"
categories:
- smart-home
- ai-coding-agents
tags:
- home-assistant
- mcp
- leanproxy
- claude-code
- self-hosting
- privacy
- ai
- prompt
date: '2026-12-14T07:00:00.000000+00:00'
draft: false
slug: un-agente-che-legge-il-mio-home-assistant-mcp-in-locale
translationKey: home-assistant-mcp-local
cover: cover.jpg
showHero: true
keyfigure: 'Circa 80 strumenti, caricati solo quando servono, niente in un cloud'
description: "Ogni numero dei sei articoli di questa settimana (i picchi del Linky, i litri di notte, le due auto, la curva della cantina) è stato letto dal mio Home Assistant da un agente, tramite un server MCP che gira a casa. Oggi ci sono tre modi per farlo: il server MCP di Home Assistant stesso, ha-mcp della community, e il mio fork, hass-mcp, fermo da giugno. Cosa dà ciascuno, cosa mi ha insegnato la settimana sui loro limiti, la domanda che non ho ancora risolto, e una ricetta per metterlo in piedi in locale con il vostro assistente IA."
summary: "La configurazione dietro questa settimana: Claude raggiunge Home Assistant tramite leanproxy-mcp sulla mia macchina, che carica gli strumenti di ha-mcp solo quando un compito ne ha bisogno. Cosa ha funzionato (cronologia e statistiche a lungo termine, ricerca tra entità e configurazione, stati attuali), cosa no (i package YAML sono invisibili all'API di configurazione, dieci giorni di cronologia dettagliata), la separazione che ne è uscita (l'agente legge i dati via MCP, e scrive il codice via Git), cosa è cambiato nel server MCP integrato di Home Assistant con la 2026.11, e perché il mio fork hass-mcp ora è una domanda."
projects:
- leanproxy-mcp
---

Gli articoli di questa settimana erano pieni di numeri: la lettura più alta del Linky, dieci notti a 0,0 L d'acqua, il plateau di ogni auto, la cantina che passa dal 92 all'88 % e ritorna. Nessuno è stato scritto a mano. **Un agente li ha letti dal mio Home Assistant**, mentre scriveva gli articoli, tramite un server MCP che gira a casa.

MCP (il Model Context Protocol) è il modo in cui un assistente IA riceve degli strumenti: "dammi la cronologia di questo sensore", "cerca questa parola nelle automazioni". Per Home Assistant, diversi server offrono questi strumenti. Ne ho usati tre, e ne mantengo uno. Questo articolo racconta cosa mi ha insegnato la settimana.

## La configurazione

*   **Claude Code** sul mio portatile, dove si scrivono gli articoli e la configurazione.
*   **[leanproxy-mcp](/it/il-tuo-contesto-di-input-mcp-quali-ide-fanno-lazy-loading-e-come-leanproxy-lo-mantiene-piatto/)**, il mio gateway MCP, anche lui sul portatile. Tiene le connessioni a diversi server MCP ed espone i loro strumenti **solo quando un compito li chiede**: una sessione sul blog non si porta dietro per niente la descrizione di circa 80 strumenti di Home Assistant nel suo contesto.
*   **[ha-mcp](https://github.com/homeassistant-ai/ha-mcp)**, il server "unofficial and awesome" della community, che parla con Home Assistant sulla mia rete.

Niente di tutto questo passa da un servizio cloud, né mio né loro: il modello è nel cloud, ovviamente, ma la connessione alla casa parte dalla mia macchina e arriva sulla mia rete. Era il mio unico requisito.

{{< dav file="ha-mcp-flow" caption="Chi legge cosa: i dati via MCP, il codice via Git. L'animazione parte da sola; aprite il player per andare un passo alla volta." >}}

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

*   Per capire cosa fa la casa, l'agente legge lo YAML nel [repository di configurazione](/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/): è lì che sta la logica, con i suoi commenti e i suoi test.
*   Per sapere cosa ha fatto la casa, interroga Home Assistant via MCP: stati, cronologia, statistiche.
*   Per cambiare qualsiasi cosa, apre una pull request, che una CI avvia e io unisco.

Questa separazione mi dice anche cosa voglio da un server MCP per Home Assistant: **letture eccellenti** (cronologia, statistiche, ricerca, tracce, log), e scritture che posso spegnere.

## Tre server, e una domanda

**Il server MCP di Home Assistant stesso.** È integrato, ed è nato con l'API Assist: comanda e legge le entità esposte all'assistente vocale. Non bastava per questo tipo di lavoro: niente cronologia, niente configurazione. Secondo un confronto della community, la 2026.11 ha aggiunto un secondo tipo di accesso, l'API di Home Assistant, che arriva a tutto. Non l'ho ancora provato.

**ha-mcp.** Circa 80 strumenti nella mia sessione, dalla cronologia e le statistiche alle tracce delle automazioni, ai backup e al nuovo Marketplace. È lui che ha fatto il lavoro della settimana, e l'ha fatto bene.

**Il mio fork, hass-mcp.** L'ho forkato un anno fa, diviso in moduli, ho riunito 92 strumenti in 15 strumenti unificati, aggiunto test, una cache e una ricerca vettoriale. La sua ultima funzionalità è di giugno. Questa settimana non l'ho usato nemmeno una volta.

Quindi la domanda che mi faccio da novembre ora è più netta: vale la pena rimettere in pari hass-mcp, o è ora di dire che ha-mcp, e forse Home Assistant stesso, fanno il lavoro? La settimana pende da una parte. Prima di decidere, vorrei provare il nuovo accesso del server integrato sugli stessi compiti.

## La ricetta per il vostro assistente

Il vostro Home Assistant, la vostra macchina e il vostro client non sono i miei. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate): mette in piedi una connessione MCP locale e verifica cosa può vedere e cosa no, prima che ci contiate.

{{< ai-prompt >}}

Due consigli. Chiedete al server cosa non è riuscito a vedere, ogni volta: gli avvisi sono la parte più utile della risposta. E tenete le scritture dietro qualcosa che rileggete, qualunque cosa offra il server.

## Come è stato fatto

Questo articolo è stato scritto dalla stessa sessione di Claude Code che ha scritto gli altri sei, a partire da quello che ha fatto durante la settimana: ogni chiamata MCP, le sue risposte e i suoi avvisi, più la cronologia del repository hass-mcp. La mia parte: il requisito che niente passi da un cloud che non controllo, e la domanda sul mio fork, a cui devo ancora rispondere.
