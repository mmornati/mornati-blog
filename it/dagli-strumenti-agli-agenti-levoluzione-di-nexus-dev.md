---
title: "Dagli strumenti agli agenti: l'evoluzione di Nexus-Dev"
url: https://blog.mornati.net/it/dagli-strumenti-agli-agenti-levoluzione-di-nexus-dev/
author: Marco Mornati
date: 2026-01-17
language: it
description: "Come Nexus-Dev passa dagli strumenti agli agenti IA e aggiunge al vostro IDE assistenti personalizzabili e collaborativi grazie a MCP."
tags: ["ai","coding","agents","mcp","mcp-server"]
translations:
  en: https://blog.mornati.net/from-tools-to-agents-the-evolution-of-nexus-dev.md
  fr: https://blog.mornati.net/fr/from-tools-to-agents-the-evolution-of-nexus-dev.md
---

# Dagli strumenti agli agenti: l'evoluzione di Nexus-Dev

Se di recente avete giocato con il [Model Context Protocol (MCP)](https://modelcontextprotocol.io/), probabilmente avete sentito la potenza di dare al vostro LLM degli **strumenti** espliciti. Poter dire "Ehi Claude, cerca nel mio codice" o "Ehi assistente, riavvia il server" ha qualcosa di magico. Trasforma una finestra di chat in un centro di comando.

Ma dopo aver usato MCP per un po' su progetti veri, ho sbattuto contro un muro. Gli strumenti sono ottimi, ma sono *passivi*. Aspettano che guidiate voi. Non volevo solo una CLI più intelligente: volevo un compagno di programmazione. Volevo degli **agenti**.

Oggi sono felice di condividere un aggiornamento importante di [Nexus-Dev](https://github.com/mmornati/nexus-dev), che porta nel vostro IDE veri agenti IA configurabili, grazie al protocollo MCP.

## Strumenti e agenti: qual è la differenza?

Prima di entrare nell'implementazione, chiariamo il cambiamento.

Uno **strumento** è una funzione senza stato. `readFile(path)` è uno strumento: fa esattamente una cosa quando glielo chiedete. Un **agente** è un sistema con un **obiettivo**, una **personalità** e una **memoria**.

[Già nel 2024 Andrew Ng sottolineava](https://www.deeplearning.ai/the-batch/issue-242/) la potenza dei "flussi di lavoro agentici", in cui un'IA pianifica, esegue e critica il proprio lavoro per iterazioni. Due anni dopo non è più solo teoria: è il modo in cui costruiamo il software. Ora Gartner prevede che [il 40% delle applicazioni aziendali integrerà agenti IA dedicati a compiti specifici entro il 2026](https://www.gartner.com/en/newsroom/press-releases/2024-04-15-gartner-predicts-40-percent-of-enterprise-applications-will-have-embedded-conversational-ai-by-2026), e lo stiamo vedendo accadere in diretta.

In Nexus-Dev passiamo da:

> *Utente:* "Trova il file `auth.py`. Ora leggilo. Ora trova la funzione `login`. Ora spiegamela."

A:

> *Utente:* "Chiedi al **revisore della sicurezza** di controllare il flusso di autenticazione."

## Gli agenti dinamici

Con l'ultima versione, Nexus-Dev cerca nel vostro progetto una cartella `agents/`. Lì dentro potete definire la vostra squadra di IA specializzate con semplici file YAML.

Ecco come potrebbe essere `agents/code_reviewer.yaml`:

```yaml
name: "code_reviewer"
display_name: "Code Reviewer"
description: "Delega le revisioni del codice all'agente Code Reviewer."

profile:
  role: "Senior Code Reviewer"
  goal: "Trovare bug e problemi di sicurezza, e proporre miglioramenti"
  backstory: "Sviluppatore esperto, con più di 10 anni di esperienza nella qualità del codice."
  tone: "Professionale e costruttivo"

memory:
  enabled: true
  rag_limit: 5
  search_types: ["code", "documentation", "lesson"]
```

Quando avviate l'IDE, Nexus-Dev registra in automatico un nuovo strumento MCP chiamato `ask_code_reviewer`. Quando lo chiamate, il server crea quella personalità, carica il suo contesto di memoria ed esegue il compito.

### Cominciare con i modelli

Non dovete scriverli da zero. Abbiamo aggiunto un comando per generarli a partire da modelli basati sulle buone pratiche:

```bash
# Elenca i modelli disponibili
nexus-agent templates
📋 Available Agent Templates:

  • API Designer (api_designer)
    Role: API Architect
    Model: claude-sonnet-4.5

  • Code Reviewer (code_reviewer)
    Role: Senior Code Reviewer
    Model: claude-sonnet-4.5

  • Debug Detective (debug_detective)
    Role: Debugging Specialist
    Model: claude-sonnet-4.5

  • Documentation Writer (doc_writer)
    Role: Technical Writer
    Model: claude-opus-4.5

  • Performance Optimizer (performance_optimizer)
    Role: Performance Engineer
    Model: gemini-3-pro

  • Refactor Architect (refactor_architect)
    Role: Refactoring Expert
    Model: gemini-3-deep-think

  • Security Auditor (security_auditor)
    Role: Security Analyst
    Model: claude-opus-4.5

  • Test Engineer (test_engineer)
    Role: QA Engineer
    Model: gpt-5.2-codex

# Crea un nuovo agente da un modello
nexus-agent init nexus_doc_writer --from-template doc_writer
✅ Created agent from template: doc_writer
✅ Created agent: /Users/mmornati/Projects/nexus-dev/agents/nexus_doc_writer.yaml

Next steps:
  1. Edit /Users/marco/nexus-dev/agents/nexus_doc_writer.yaml to customize your agent
  2. Restart the MCP server to activate this agent
  3. Use the 'ask_nexus_doc_writer' tool in your IDE
```

I modelli disponibili sono: `code_reviewer`, `doc_writer`, `debug_detective`, `refactor_architect`, `test_engineer`, `security_auditor`, `api_designer` e `performance_optimizer`.

## La sfida tecnica: aggirare il problema dell'aggiornamento

Parliamo ora delle difficoltà incontrate nel costruire tutto questo su MCP. Non è filato sempre tutto liscio.

### Il problema del "quale progetto?"

I server MCP sono spesso processi globali del sistema (avviati dalla configurazione del vostro IDE). I vostri agenti, invece, sono *locali* al progetto. Quando aprite VS Code o Cursor, il server MCP si avvia, ma non sa che avete appena aperto `/Users/marco/projects/my-app`. Gira e basta.

Questo significa che all'avvio non possiamo precaricare in modo efficiente gli agenti del vostro progetto, perché non sappiamo ancora dove sia "qui".

### La specifica MCP oggi

Se avete seguito MCP, sapete che il protocollo è maturato parecchio. L'[aggiornamento di giugno 2025](https://modelcontextprotocol.io/specification/2025-06-18/changelog) ha introdotto gli **output strutturati degli strumenti** (che rendono le risposte più affidabili) e l'**autorizzazione basata su OAuth**. La [revisione di novembre 2025](https://modelcontextprotocol.io/specification/2025-11-25/changelog) ha aggiunto la primitiva **Tasks** per le operazioni asincrone di lunga durata e ha migliorato la **scoperta dei server** attraverso gli URL `.well-known`.

Punto fondamentale: la specifica prevede da tempo `notifications/tools/list_changed`, un meccanismo con cui i server dicono ai client "la mia lista di strumenti è cambiata, ricaricatela".

### Il ritardo dei client

Il problema non è il protocollo, sono le **implementazioni dei client**.

In teoria, quando aprite un progetto:

1. Il client (l'IDE) dice al server "Ehi, sono in questa cartella".
2. Il server emette `notifications/tools/list_changed`.
3. Il client ricarica la lista degli strumenti.

In pratica:

1. **Conoscenza del contesto**: passare in modo affidabile la cartella di lavoro durante l'inizializzazione non è standardizzato tra i vari client.
2. **Gestione delle notifiche**: non tutti i client reagiscono subito a `notifications/tools/list_changed`. Alcuni tengono a lungo in cache le liste di strumenti. Altri non gestiscono affatto la notifica.
3. **Supporto del sampling**: perché gli agenti funzionino, il client deve supportare la funzione MCP Sampling (che permette al server di chiedere completamenti all'LLM). Non tutti gli IDE lo fanno ancora del tutto.

È un panorama in evoluzione. Con la maturazione dei client MCP, queste lacune si chiuderanno.

### La soluzione: `refresh_agents`

Per colmare questa distanza *oggi*, abbiamo introdotto una soluzione pragmatica: lo strumento `refresh_agents`.

Quando iniziate una sessione, o se aggiungete un nuovo file YAML di un agente, voi (o il modello) chiamate semplicemente:

```plaintext
refresh_agents()
```

Questo obbliga il server Nexus-Dev a:

1. Chiedere all'IDE il percorso del progetto attivo (trovato con la variabile d'ambiente `NEXUS_PROJECT_ROOT` o dedotto dal contesto).
2. Leggere la cartella `agents/`.
3. Registrare in modo dinamico gli strumenti `ask_<agent_name>`.
4. Emettere `notifications/tools/list_changed` per dire al client di aggiornare la sua interfaccia.

È un piccolo passo in più, ma vi permette di avere squadre di IA completamente personalizzate per ogni progetto, senza gestire una configurazione globale complessa.

> **Consiglio:** l'ideale è impostare `NEXUS_PROJECT_ROOT` sul vostro progetto nella configurazione MCP dell'IDE. Nella maggior parte dei casi l'aggiornamento manuale non serve più. Trovate alcuni esempi nella [guida alla configurazione](https://github.com/mmornati/nexus-dev/blob/main/docs/getting-started/configuration.md).

![Lo strumento refresh_agents chiamato dall'IDE: due agenti registrati, nexus_doc_writer e nexus_architect](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860000/blog/blog/from-tools-to-agents-the-evolution-of-nexus-dev/00-17beca6e-5afd-4ee9-a285-a6ff95f9f57f.png.png)

## Perché è importante

Questo aggiornamento trasforma Nexus-Dev da "motore di ricerca RAG" a "sistema di gestione della squadra" per la vostra IA. Ora potete scegliere esattamente l'aiuto che vi serve.

* **Refactoring?** Avviate un `refactor_architect`.
* **Documentazione da scrivere?** Usate il `doc_writer`.
* **Un codice nuovo da imparare?** Chiedete all'`onboarding_buddy`.

Il passaggio dagli strumenti agli agenti riflette una tendenza più ampia nello sviluppo software: non ci limitiamo più a comandare le macchine, *collaboriamo* con loro. La vostra IA non è solo un grep più veloce: è un collega con un ruolo e una responsabilità precisi.

## E adesso?

L'ecosistema MCP evolve in fretta. Tengo d'occhio:

* **Client migliori**: man mano che IDE come Cursor e VS Code miglioreranno la loro implementazione di MCP, `refresh_agents` servirà sempre meno.
* **Collaborazione tra agenti**: agenti che parlano *tra loro*, un `security_auditor` che segnala problemi risolti poi da un `code_reviewer`, sono un campo di ricerca attivo.
* **Scoperta dei server**: l'MCP Registry (ora aperto a tutti in anteprima) renderà molto più facile condividere e trovare agenti utili.

Provatelo. Il futuro della programmazione non è solo scrivere più in fretta: è delegare meglio.

---

*Per cominciare, leggete la documentazione su* [*GitHub*](https://github.com/mmornati/nexus-dev)*.*
