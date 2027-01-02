---
title: "Basta ripetersi con l'IA: come ho costruito un RAG locale per gli assistenti di programmazione"
url: https://blog.mornati.net/it/basta-ripetersi-con-lia-un-rag-locale-per-gli-assistenti-di-programmazione/
author: Marco Mornati
date: 2026-01-11
language: it
description: "Un sistema RAG locale per dare agli assistenti di programmazione una memoria persistente e renderli più efficaci: presentazione di Nexus-Dev, una soluzione open source."
tags: ["ai","coding","rag"]
translations:
  en: https://blog.mornati.net/stop-repeating-yourself-to-ai-how-i-built-a-local-rag-system-for-coding-assistants.md
  fr: https://blog.mornati.net/fr/stop-repeating-yourself-to-ai-how-i-built-a-local-rag-system-for-coding-assistants.md
---

# Basta ripetersi con l'IA: come ho costruito un RAG locale per gli assistenti di programmazione

Se mi seguite, sapete che sono un grande fan degli assistenti di programmazione con l'IA. Li uso ogni giorno (GitHub Copilot, Cursor, Claude) e hanno davvero trasformato il mio modo di scrivere codice. Ma c'è una cosa che mi frustra da mesi: **questi assistenti non hanno memoria**.

Ogni volta che inizio una nuova sessione, il mio assistente deve imparare di nuovo il mio codice. Legge i file, mi fa le stesse domande e brucia token solo per capire un contesto che ieri conosceva già. È come lavorare con un collega brillante che ogni notte perde la memoria.

Così ho costruito [Nexus-Dev](https://github.com/mmornati/nexus-dev), un sistema RAG locale e open source che dà agli agenti IA una memoria persistente.

## Cos'è il RAG? (per chi è nuovo nell'IA)

Prima di cominciare, chiariamo qualche termine:

Il **RAG (Retrieval-Augmented Generation)** è una tecnica in cui, invece di dare in pasto all'IA un documento intero, conservate le informazioni in un database consultabile e recuperate solo i pezzi pertinenti quando servono. È come dare all'IA un indice intelligente del vostro codice, invece di farle leggere tutto.

L'**MCP (Model Context Protocol)** è uno standard aperto introdotto da Anthropic che permette agli agenti IA di collegarsi a strumenti e fonti di dati esterne. Se avete usato GitHub Copilot, Cursor o Claude con dei plugin, state già usando MCP.

Gli **embedding** sono rappresentazioni numeriche del testo che ne catturano il significato. Testi simili hanno embedding simili, e questo permette la ricerca semantica: trovare contenuti dal significato, non solo dalle parole chiave.

## Il problema: gli agenti IA soffrono di amnesia

### Nessuna memoria tra una sessione e l'altra

Quando chiudete l'IDE e lo riaprite il giorno dopo, il vostro assistente ha dimenticato tutto. Non ricorda le decisioni di architettura che avete preso, i bug che avete corretto insieme, le convenzioni del vostro codice.

### Il consumo di token si accumula

A ogni sessione, l'IA deve "scaldarsi" rileggendo il vostro codice. Questo consuma token, e i token costano. Le ricerche mostrano che dare *più* contesto agli agenti IA può addirittura *peggiorarne* i risultati: la precisione può scendere parecchio (dall'87% al 54%) per il sovraccarico di contesto.

### Le soluzioni esistenti sono nel cloud

Diverse soluzioni affrontano questo problema:

* [**Qodo**](https://qodo.ai): analisi del codice basata su RAG (proprietaria)
* [**Zep**](https://getzep.com) e [**Pieces**](https://pieces.app): piattaforme di memoria per agenti (nel cloud)

Ma io volevo qualcosa di **locale** (il mio codice non lascia mai la mia macchina), di **open source** (controllo io lo stack) e di **comune a tutti i progetti** (quello che si impara in un progetto aiuta gli altri).

## La soluzione: come funziona Nexus-Dev

![Indicizzazione: il codice passa dal chunker e dagli embedding fino a LanceDB. Ricerca: la domanda diventa un embedding e LanceDB restituisce i risultati pertinenti](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860154/blog/blog/stop-repeating-yourself-to-ai-how-i-built-a-local-rag-system-for-coding-assistants/00-f7da345c-9802-4c97-b9ce-ff21a30218e3.png.jpg)

Il diagramma mostra i due flussi principali:

* **Indicizzazione (flusso in alto)**: codice sorgente → chunker → embedding → LanceDB
* **Ricerca (flusso in basso)**: domanda → embedding → LanceDB → risultati pertinenti

### Passo 1: una suddivisione che capisce il linguaggio

La prima intuizione è che **dividere il testo in modo ingenuo non funziona con il codice**. Tagliare una funzione a metà ne distrugge il significato.

Nexus-Dev usa invece [tree-sitter](https://tree-sitter.github.io/tree-sitter/) per trasformare il codice in un albero sintattico astratto (AST) ed estrarne le unità semantiche: funzioni, classi e metodi.

```python
# Ogni chunk contiene metadati ricchi per una ricerca migliore
@dataclass
class CodeChunk:
    content: str           # Il codice vero e proprio
    chunk_type: ChunkType  # function, class, method
    name: str              # es. "authenticate_user"
    docstring: str | None  # La documentazione aiuta la ricerca!
    signature: str | None  # Firma della funzione
    start_line: int        # Posizione precisa
    end_line: int
```

Linguaggi supportati: Python, JavaScript/TypeScript, Java e Markdown/RST per la documentazione.

### Passo 2: embedding di più fornitori

Gli embedding convertono i pezzi di codice in vettori che ne catturano il significato. Nexus-Dev supporta diversi fornitori:

| Fornitore | Ideale per |
| --- | --- |
| **OpenAI** | Configurazione facile, uso generico |
| **Ollama** | Privacy, uso offline, gratuito |
| **Google/AWS** | Ambienti aziendali |
| **Voyage AI** | La migliore qualità per il RAG |

> ⚠️ **Importante**: gli embedding non si possono trasferire da un fornitore all'altro. Se cambiate, bisogna indicizzare tutto di nuovo.

Per i team attenti alla privacy, Ollama funziona interamente in locale:

```json
{
  "embedding_provider": "ollama",
  "embedding_model": "nomic-embed-text"
}
```

### Passo 3: l'archivio vettoriale con LanceDB

[LanceDB](https://lancedb.github.io/lancedb/) è un database vettoriale locale: nessun server da avviare, solo un file sul disco.

```python
# La ricerca semantica trova il codice dal significato, non dalle parole chiave
results = database.search(
    query="authentication middleware",
    doc_type=DocumentType.CODE,
    limit=5
)
# Restituisce le funzioni/classi più pertinenti
```

### Passo 4: l'arma segreta, le lezioni imparate

Dopo aver corretto un bug difficile, registratelo:

```python
record_lesson(
    problem="JWT validation fails with special characters",
    solution="Use base64url decode instead of base64",
    code_snippet="claims = base64url.decode(token.split('.')[1])"
)
```

La prossima volta che incontrerete un problema simile, l'IA troverà la soluzione da sola. Si crea così una **memoria collettiva** che sopravvive ai cambiamenti del team.

## Per cominciare

```bash
# Installazione
pip install nexus-dev

# Inizializzazione
cd your-project
nexus-init --project-name "my-project" --embedding-provider openai

# Chiave API
export OPENAI_API_KEY="sk-..."

# Indicizzazione del codice
nexus-index src/ docs/ -r

# Verifica
nexus-status
```

Aggiungete questo alla configurazione MCP del vostro IDE:

**Per Cursor** (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "nexus-dev": { "command": "nexus-dev" }
  }
}
```

**Per VS Code** (`.vscode/mcp.json`):

```json
{
  "mcpServers": {
    "nexus-dev": { "command": "nexus-dev" }
  }
}
```

## I 7 strumenti a disposizione della vostra IA

| Strumento | Cosa fa |
| --- | --- |
| `search_code` | Trova funzioni e classi dal significato |
| `search_docs` | Cerca nella documentazione |
| `search_lessons` | Trova soluzioni passate |
| `search_knowledge` | Cerca ovunque |
| `index_file` | Aggiunge file alla base di conoscenza |
| `record_lesson` | Salva quello che si è imparato durante il debug |
| `get_project_context` | Mostra le statistiche del progetto |

## Un esempio concreto

```plaintext
Voi: "Devo aggiungere l'autenticazione all'API"

IA: Cerco nel codice...
    [Chiama search_code("authentication middleware")]
    
    Trovati 3 risultati pertinenti:
    1. auth_middleware.py:15-45 - classe JWTAuthMiddleware
    2. user_service.py:23-67 - funzione authenticate_user
```

Basta leggere file interi. L'IA trova esattamente quello che serve.

## Risultati

Da quando uso Nexus-Dev:

* **Le sessioni partono più in fretta**: l'IA ha subito il contesto
* **Meno token**: si recupera solo quello che serve
* **Quello che si impara è condiviso**: le lezioni di un progetto aiutano gli altri
* **Tutto in locale**: niente cloud, nessun costo di API per l'archiviazione

---

**Nexus-Dev è open source:** [**github.com/mmornati/nexus-dev**](https://github.com/mmornati/nexus-dev)
