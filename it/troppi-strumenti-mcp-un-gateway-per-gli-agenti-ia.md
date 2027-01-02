---
title: "Troppi strumenti MCP: un gateway per gli agenti IA"
url: https://blog.mornati.net/it/troppi-strumenti-mcp-un-gateway-per-gli-agenti-ia/
author: Marco Mornati
date: 2026-01-11
language: it
description: "Meno strumenti nel contesto, agenti più efficaci: l'architettura a gateway di Nexus-Dev limita il numero di strumenti senza perdere prestazioni."
tags: ["ai","coding","mcp","mcp-server","mcp-client","ai-coding-agent"]
translations:
  en: https://blog.mornati.net/solving-the-mcp-tool-explosion-a-gateway-approach-for-ai-coding-agents.md
  fr: https://blog.mornati.net/fr/solving-the-mcp-tool-explosion-a-gateway-approach-for-ai-coding-agents.md
---

# Troppi strumenti MCP: un gateway per gli agenti IA

Se usate dei server MCP con Cursor, VS Code o altri IDE con l'IA, probabilmente avete già visto questo temuto avviso:

> ⚠️ "Avete configurato più di 50 strumenti. Le prestazioni potrebbero peggiorare."

Gli agenti IA moderni si collegano a più server MCP (Model Context Protocol): GitHub, PostgreSQL, Filesystem, Slack, Jira... Ogni server espone diversi strumenti. Senza accorgervene, siete a più di 50, e il vostro agente comincia a fare fatica.

In questo articolo spiego perché succede e come [Nexus-Dev](https://github.com/mmornati/nexus-dev) lo risolve con un'architettura a **gateway**, che riduce gli strumenti da più di 50 ad appena 11.

## In breve: cos'è MCP?

**MCP (Model Context Protocol)** è uno standard introdotto da Anthropic nel novembre 2024 che permette agli assistenti IA di collegarsi a strumenti e fonti di dati esterne. Quando installate il server MCP di GitHub, la vostra IA può creare issue, aprire PR e gestire repository.

Il problema? Ogni server MCP aggiunge strumenti al contesto della vostra IA, e c'è un limite a quanti possono funzionare bene insieme.

## Il problema: l'esplosione degli strumenti

### Come gli strumenti consumano il contesto

Quando configurate dei server MCP, la definizione di ogni strumento (nome, descrizione, parametri) viene inserita nella finestra di contesto dell'IA:

| Server MCP | Strumenti tipici |
| --- | --- |
| GitHub | 15-20 (issue, PR, repository...) |
| PostgreSQL | 5-10 (query, tabelle...) |
| Filesystem | 8-12 (lettura, scrittura, elenco...) |
| Slack | 10-15 (messaggi, canali...) |

**5 server × 10 strumenti = 50 strumenti** che consumano contesto prezioso.

### Perché le prestazioni peggiorano

Le ricerche mostrano che la precisione dell'IA può scendere dall'87% al 54% quando il contesto è sovraccarico. Ogni definizione di strumento toglie token al vostro codice e alla vostra conversazione. Per evitarlo, piattaforme come Cursor impongono un limite rigido intorno ai 40-50 strumenti.

### E la configurazione per progetto?

Gli IDE moderni permettono di configurare MCP a livello di progetto:

* **VS Code**: `.vscode/mcp.json`
* **Cursor**: `.cursor/mcp.json`

È meglio della configurazione globale: caricate solo i server utili a ogni progetto. Ma anche un normale progetto full-stack può aver bisogno di GitHub + database + cloud + monitoraggio + comunicazione. Sono ancora più di 40 strumenti per un solo progetto.

## La soluzione: Nexus-Dev come gateway

Invece di esporre direttamente tutti gli strumenti, Nexus-Dev fa da **gateway**: un solo server MCP che inoltra le richieste a quanti server volete.

![Il gateway sta tra l'agente IA e i server MCP: una sola connessione da una parte, GitHub, database, file e Slack dall'altra](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860138/blog/blog/solving-the-mcp-tool-explosion-a-gateway-approach-for-ai-coding-agents/00-8d26be15-c3f7-4ab5-961d-aac343c8df3d.png.jpg)

L'idea chiave: **il vostro agente IA vede solo 11 strumenti, ma può raggiungerli tutti grazie alla scoperta dinamica.**

### Come funziona

1. **L'IA chiede**: "Devo creare una issue su GitHub"
2. **Nexus-Dev cerca** nel suo indice RAG: trova `github.create_issue`
3. **L'IA chiama**: `invoke_tool("github", "create_issue", {...})`
4. **Nexus-Dev inoltra** la richiesta al server MCP di GitHub
5. **Il risultato** torna all'IA

Tutto con soli 11 strumenti, non 50.

## Gli 11 strumenti del gateway

Invece di avere davanti più di 50 strumenti, la vostra IA vede:

**Strumenti RAG (7)**: quelli dell'[articolo precedente](https://blog.mornati.net/it/basta-ripetersi-con-lia-un-rag-locale-per-gli-assistenti-di-programmazione/):

* `search_code`, `search_docs`, `search_lessons`, `search_knowledge`
* `index_file`, `record_lesson`, `get_project_context`

**Strumenti del gateway (4)**: per raggiungere qualsiasi server:

| Strumento | Cosa fa |
| --- | --- |
| `list_servers` | Mostra i server MCP disponibili |
| `search_tools` | Trova gli strumenti con la ricerca semantica |
| `get_tool_schema` | Restituisce lo schema completo dei parametri |
| `invoke_tool` | Esegue uno strumento su qualsiasi server |

## L'implementazione

### 1. Indicizzare la documentazione degli strumenti

Per prima cosa, indicizzate nel database RAG gli strumenti di tutti i vostri server MCP:

```bash
# Indicizza tutti i server configurati
nexus-index-mcp --all

# Oppure un server preciso
nexus-index-mcp --server github
```

Così la descrizione e lo schema di ogni strumento sono disponibili per la ricerca semantica.

### 2. Scoperta semantica degli strumenti

Quando l'IA si chiede "come creo una issue su GitHub?", chiama `search_tools`:

```python
# search_tools("create github issue")
# Restituisce: github.create_issue - Crea una nuova issue
#               Parametri: owner, repo, title, body...
```

L'IA trova lo strumento giusto dal significato, senza conoscere in anticipo tutti i nomi.

### 3. Chiamata degli strumenti con gestione degli errori

```python
# L'IA passa dal gateway
invoke_tool("github", "create_issue", {
    "owner": "mmornati",
    "repo": "nexus-dev",
    "title": "Fix login bug"
})
```

Nexus-Dev si occupa di:

* Pool di connessioni e loro riutilizzo
* Nuovi tentativi automatici con attesa esponenziale
* Timeout configurabili
* Messaggi di errore chiari

### 4. Configurazione dei server

I server si configurano in `.nexus/mcp_config.json`:

```json
{
  "version": "1.0",
  "servers": {
    "github": {
      "transport": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "${GITHUB_TOKEN}"
      }
    },
    "postgres": {
      "transport": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://..."]
    }
  }
}
```

Sono supportati due tipi di trasporto:

* **stdio**: processi locali (pacchetti npm, script Python)
* **sse**: server HTTP remoti (endpoint MCP ospitati nel cloud)

## Configurazione rapida

```bash
# Importa la vostra configurazione MCP globale
nexus-mcp init --from-global

# Oppure aggiungete i server a mano
nexus-mcp add github --command "npx" --args "-y" \
  --args "@modelcontextprotocol/server-github"

# Indicizza la documentazione di tutti gli strumenti
nexus-index-mcp --all
```

Poi configurate il vostro IDE per usare solo Nexus-Dev:

```json
{
  "mcpServers": {
    "nexus-dev": { "command": "nexus-dev" }
  }
}
```

Tutto qui. Un server. 11 strumenti. Accesso a tutto.

## Prima e dopo

### Prima: configurazione tradizionale

```plaintext
IDE Config:
  github:         (15 tools)
  postgres:       (8 tools)
  filesystem:     (10 tools)
  slack:          (12 tools)
  linear:         (8 tools)
  
Total: 53 tools in context
⚠️ Warning: Too many tools
```

### Dopo: il gateway

```plaintext
IDE Config:
  nexus-dev:      (11 tools)
  
✅ All 53+ tools accessible via gateway
✅ Minimal context usage
✅ No performance degradation
```

## Un esempio concreto

```plaintext
Voi: "Crea una issue GitHub per il bug del login"

IA: Cerco lo strumento giusto...
    [search_tools("create github issue")]
    
    Trovato: github.create_issue
    
    [invoke_tool("github", "create_issue", {
        "owner": "mmornati",
        "repo": "nexus-dev",
        "title": "Fix login redirect loop",
        "labels": ["bug"]
    })]
    
    ✅ Issue #42 creata
```

Tutto con gli 11 strumenti di Nexus-Dev.

## I vantaggi in sintesi

| Tradizionale | Gateway |
| --- | --- |
| Più di 50 strumenti nel contesto | 11 strumenti nel contesto |
| Ogni server va configurato nell'IDE | Si configura solo Nexus-Dev |
| Riavvio dell'IDE per aggiungere server | `nexus-mcp add`, in modo dinamico |
| L'IA deve conoscere i nomi esatti | La ricerca semantica trova gli strumenti |

## Conclusione

L'ecosistema MCP cresce in fretta, e l'esplosione degli strumenti è un problema reale. Con Nexus-Dev come gateway:

* Il vostro agente IA vede solo 11 strumenti
* Può raggiungerne più di 50 con la ricerca semantica
* L'uso del contesto resta minimo
* La configurazione resta semplice

Insieme alle funzioni RAG dell'[articolo precedente](https://blog.mornati.net/it/basta-ripetersi-con-lia-un-rag-locale-per-gli-assistenti-di-programmazione/), Nexus-Dev diventa una soluzione completa per rendere il vostro agente IA più intelligente ed efficiente.

---

**Nexus-Dev è open source:** [**github.com/mmornati/nexus-dev**](https://github.com/mmornati/nexus-dev)
