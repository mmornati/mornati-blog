---
title: "L'orchestratore IA: perché la delega intelligente è il pezzo mancante dei vostri strumenti"
url: https://blog.mornati.net/it/lorchestratore-ia-perche-la-delega-intelligente-e-il-pezzo-mancante/
author: Marco Mornati
date: 2026-06-28
language: it
description: "Nessun modello di IA è il migliore in tutto, né vale il suo prezzo per ogni attività. Come un piccolo router manda ogni richiesta al modello giusto, e che cosa ho imparato costruendo AI Dispatch."
tags: ["ai","model-context-protocol","mcp","ai-routing"]
translations:
  en: https://blog.mornati.net/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain.md
  fr: https://blog.mornati.net/fr/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain.md
---

# L'orchestratore IA: perché la delega intelligente è il pezzo mancante dei vostri strumenti

## 1. Introduzione: l'era dell'abbondanza dei modelli

A metà del 2026 il mondo degli assistenti IA è quello dell'abbondanza. La maggior parte delle aziende usa l'IA in una forma o nell'altra, e il numero di modelli disponibili è esploso. La scelta fa girare la testa: GPT-4.1, Claude 4 Sonnet, DeepSeek-V3, Gemini 2.5 Pro, Llama 4, Mistral Large 2 e decine di altri. Ognuno ha i suoi punti di forza, il suo prezzo e la sua latenza. La reazione naturale è la "paralisi da scelta": trovare il modello *giusto* per un'attività è diventato un problema a sé.

Il nocciolo della questione è che nessun modello eccelle in tutto. Usare un costoso "super-modello" per ogni cosa, dalla formattazione di una docstring al debug di un memory leak, è uno spreco. Aumentano i costi e la latenza, spesso senza un risultato migliore.

Questo articolo sostiene un'idea: la **delega intelligente**, cioè il routing e l'orchestrazione dei modelli, è il pezzo mancante per uno sviluppo con l'IA economico e di qualità. Invece di affidare tutto a un solo modello, possiamo costruire un piccolo "router" che manda ogni attività al modello più adatto. L'obiettivo: costi più bassi e risposte più veloci, a parità di qualità. Vediamo come.

## 2. Quanto valgono davvero i modelli

### 2.1. Nessun campione universale

Nei benchmark nessun modello vince ovunque, e le distanze sono spesso più piccole delle differenze di prezzo. Nella [sua stessa tabella di benchmark](https://github.com/deepseek-ai/DeepSeek-V3), DeepSeek-V3 ottiene 82,6 su HumanEval-Mul (generazione di codice), contro 81,7 di Claude 3.5 Sonnet e 80,5 di GPT-4o. In altri test della stessa tabella l'ordine cambia. **Conta più l'adattamento al compito che la dimensione.**

E molte attività quotidiane non hanno niente a che fare con i benchmark. Generare uno schema JSON da una dataclass Python, o sistemare una docstring, è ampiamente alla portata di un modello piccolo.

### 2.2. Differenze di prezzo enormi

La distanza economica è enorme. Un modello di punta come Claude Opus 4.8 costa [5 $ per milione di token in input](https://platform.claude.com/docs/en/about-claude/pricing), uno piccolo come GPT-4o mini [0,15 $](https://platform.openai.com/docs/pricing): circa 33 volte meno. Attività semplici come il linting, il codice ripetitivo o la formattazione della documentazione non hanno bisogno di un'intelligenza di punta. Pagare un modello di fascia alta per completare una docstring è come usare una Ferrari per andare a fare la spesa.

La ricerca sul routing va nella stessa direzione. [RouteLLM](https://arxiv.org/abs/2406.18665) addestra un router a scegliere tra un modello forte e uno debole, e in alcuni casi riduce i costi di più di due volte senza perdere qualità. [FrugalGPT](https://arxiv.org/abs/2305.05176) usa una cascata di modelli ed eguaglia il miglior modello singolo con un costo fino al 98% più basso sui suoi dataset di prova.

### 2.3. Latenza o precisione

I modelli leggeri di solito rispondono più in fretta di quelli di punta, soprattutto quando questi "ragionano" prima di rispondere. In una chat in tempo reale il ritardo si nota e infastidisce. Eppure molte attività, come scrivere un breve messaggio di commit o riformattare una funzione, non ne hanno bisogno. Mandando le attività rapide ai modelli veloci e i ragionamenti complessi a quelli più lenti ma più potenti, il tempo medio di risposta scende.

## 3. La delega: che cos'è e come funziona

### 3.1. L'agente router

Al centro della delega c'è un **orchestratore** leggero: un piccolo modello o un servizio deterministico che riceve ogni richiesta. La classifica secondo più dimensioni: il tipo di attività (generazione di codice, risposta a una domanda, riassunto), la complessità (semplice formattazione o ragionamento in più passi) e il dominio (Python o un testo legale, per esempio). Poi la manda al modello più adatto.

Prendiamo una richiesta: *"Scrivi un test unitario per questa funzione Python."* Il router vede `task_type = "code generation"`, `sub_type = "testing"`, `complexity = "moderate"`. La manda a DeepSeek-V3, non a un modello di scrittura creativa. Se poi la stessa persona chiede *"Spiega perché questa ricorsione è inefficiente"*, il router riconosce una domanda di ragionamento e la manda a Claude 4 Sonnet.

![Il router classifica ogni richiesta per tipo di attività, complessità e dominio, poi la manda a uno specialista del codice, a un modello di ragionamento, a uno creativo o a uno economico](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861416/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/00-02aa3a59-523a-45ad-a618-b2857ab9d013.png.png)

### 3.2. Tre modi di costruire il router

* **Con delle regole**: parole chiave, classificatori di prompt o espressioni regolari associano le richieste ai modelli. È semplice, prevedibile e ideale per attività ben definite ("se la richiesta inizia con 'Scrivi un test per', mandala a DeepSeek-V3"). Il costo aggiuntivo è trascurabile.
* **Con un router addestrato**: un classificatore leggero (una regressione logistica o un piccolo modello BERT) impara dallo storico di richieste e risultati. Si adatta quando cambiano gli usi, ma bisogna raccogliere dati di continuo.
* **Con un'orchestrazione ad agenti**: strumenti come [LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents) e i [pattern di Anthropic](https://www.anthropic.com/engineering/building-effective-agents) permettono workflow in più passi. Il router può chiedere prima una risposta veloce a un modello piccolo, e passare a uno più grande se la fiducia è bassa. Può anche concatenare i modelli: generare il codice con DeepSeek-V3, controllare la sintassi, poi formattare con GPT-4o mini.

### 3.3. Il ripiego e la qualità

Nessun router è perfetto. Quando la risposta del primo modello sembra poco affidabile (log-probabilità, lunghezza anomala, auto-verifica esplicita), l'orchestratore passa a un modello di ripiego. Per esempio, un router a regole manda per errore una domanda di ragionamento complesso a GPT-4o mini. La risposta ha una probabilità bassa, quindi l'orchestratore gira la domanda a Claude 4 Opus. Questa rete di sicurezza limita i danni di una scelta sbagliata.

![Il ripiego: un controllo di fiducia accetta la risposta del primo modello, oppure manda la richiesta a un modello di punta](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861417/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/01-92321a68-045c-499d-9d48-562a65ff001e.png.png)

## 4. I vantaggi concreti

### 4.1. Ridurre i costi

Prendiamo un ambiente di sviluppo tipico: il 70% delle richieste è semplice (linting, formattazione, piccoli completamenti) e va a un modello da 0,15 $ per milione di token. Il restante 30% richiede un modello di punta da 5 $. Il costo medio diventa:

```plaintext
0,70 × 0,15 $  +  0,30 × 5 $  =  0,105 $ + 1,50 $ = 1,605 $/M token
```

Da confrontare con i 5 $ di un modello costoso usato per tutto: **il 68% in meno** sui token di input. È solo aritmetica: il numero reale dipende dalle vostre richieste, dai token di output e dagli errori del router. Ma è dello stesso ordine del "più di due volte" di [RouteLLM](https://arxiv.org/abs/2406.18665).

### 4.2. Risposte più adatte

Quando il modello giusto fa il lavoro giusto, le risposte sono più adatte. Una code review può andare a un modello bravo a trovare i bug, la bozza di un articolo a uno che scrive bene. Niente è automatico: tocca a voi misurare, sulle vostre attività, che il modello più economico sia abbastanza buono.

### 4.3. Risposte più veloci

L'esecuzione in parallelo cambia le cose. Mentre un modello di ragionamento lavora su un problema di logica, uno piccolo può formattare il risultato. Per un'attività in più passi ("genera una vista Django e scrivi i test"), il router può affidare nello stesso momento la vista a uno specialista del codice e i test a un altro modello.

## 5. Portare la delega nei vostri strumenti

### 5.1. Scegliere un router

Avete diverse opzioni:

* **Il routing a livello di API**: [OpenRouter](https://openrouter.ai/) offre un [Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router) che valuta ogni richiesta, poi sceglie un modello in base a questa valutazione, ai prezzi del momento e a un livello di costo che decidete voi.
* **I framework open source**: [LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents) permette di scrivere il routing come un grafo di passi, e LangChain documenta diversi [pattern multi-agente](https://docs.langchain.com/oss/python/langchain/multi-agent), tra cui un router.
* **I pattern dei fornitori**: Anthropic descrive un [workflow di routing](https://www.anthropic.com/engineering/building-effective-agents) che manda le domande facili a un modello piccolo e quelle difficili a uno più grande.
* **Il fai da te**: un piccolo servizio Python o TypeScript che chiama gli SDK dei fornitori. Avete il pieno controllo sulle regole di routing e di ripiego.

Per iniziare, OpenRouter è la strada più corta: mandate una richiesta e il modello lo sceglie lui. Più avanti, un router su misura dà un controllo più fine.

### 5.2. Dove collegarlo

* **Nell'IDE**: le richieste degli assistenti come Copilot o Continue.dev passano dall'orchestratore, che le manda al modello giusto e restituisce il completamento.
* **Nella CI/CD**: code review, generazione di test e documentazione vengono instradate in automatico. Un push può avviare una revisione in cui DeepSeek-V3 analizza il diff e GPT-4o mini scrive il riassunto.
* **In una chat**: un solo punto di accesso nasconde tutti i modelli. La persona fa la domanda, l'orchestratore sceglie il modello e restituisce la risposta.

### 5.3. Misurare e correggere

Il routing non si imposta una volta per tutte. Seguite l'uso per modello, i costi, la latenza e gli errori. Confrontate due configurazioni con un test A/B: metà delle richieste con l'una, metà con l'altra, poi misurate la qualità. Col tempo potrete regolare le soglie, aggiungere modelli e togliere i peggiori.

## 6. Le trappole da evitare

### 6.1. Un router che sbaglia

È il rischio maggiore: scambiare un'attività difficile per una semplice, e mandarla a un modello troppo debole. Usate delle **soglie di fiducia**: se la certezza del router è inferiore, per esempio, a 0,8, chiedete a una persona o passate al modello di punta. Per le attività delicate (rivedere un contratto) usate sempre un modello forte, anche se costa.

### 6.2. La latenza in più

L'orchestrazione stessa richiede tempo: quasi niente con delle regole, una chiamata intera quando è un piccolo modello a classificare. È trascurabile per le attività in background, ma si nota in una chat in tempo reale. Potete mettere in cache le decisioni per le richieste frequenti, o preparare regole per le intenzioni già note.

### 6.3. Modelli e API che cambiano

I modelli vanno e vengono. Un router fissato su `gpt-4-turbo-2024-04-09` si romperà quando quella versione sparirà. Passate da un'API come OpenRouter, o tenete aggiornato un registro che associa i tipi di attività ai nomi dei modelli.

### 6.4. Privacy e residenza dei dati

Mandare richieste a più fornitori può portare i dati in paesi che le vostre regole di conformità vietano. Tenete una lista dei modelli autorizzati in base alla residenza dei dati. Per il codice sensibile usate un modello in casa (per esempio un modello a pesi aperti servito da vLLM), e mai un'API esterna.

## 7. Il prototipo: AI Dispatch

Tutto questo è convincente in teoria, ma in pratica? Per scoprirlo ho costruito [**AI Dispatch**](https://github.com/mmornati/ai-dispatch), un [server MCP](https://modelcontextprotocol.io) open source che porta questo modello di delega in OpenCode, un assistente di programmazione da riga di comando. È un'implementazione di riferimento: un orchestratore leggero e locale, che mette le idee delle sezioni da 2 a 5 in codice funzionante.

### 7.1. L'architettura

AI Dispatch è scritto in TypeScript (Node 24, ESM). Espone degli strumenti (`agent/run`, `agent/delegate`, `task/status`, `kb/read` ecc.) con il Model Context Protocol, lo stesso protocollo della modalità agente di VS Code, di Copilot e di OpenCode. Il server gira come processo figlio con stdio, oppure da remoto con SSE e OAuth2 opzionale.

![Architettura di AI Dispatch: OpenCode e la CI alimentano l'orchestratore MCP, che carica gli agenti, mette in coda le attività, le esegue e controlla i risultati](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861418/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/02-b588cb44-bf56-4ab7-b478-ba23367cd7bc.png.png)

Il flusso è questo:

1. Arriva una richiesta da OpenCode o dalla CI.
2. L'agente orchestratore, un modello piccolo e veloce (DeepSeek V4 Flash), classifica l'intenzione con un prompt di decisione.
3. Chiama `agent/run` per affidare l'attività all'agente specialista giusto.
4. Lo specialista lavora con il suo modello, il suo prompt di sistema e i suoi permessi.
5. Se è configurato, un revisore "specchio" valida il risultato e chiede correzioni.
6. I risultati vengono scritti nella base di conoscenza condivisa, `_kb/outbox/`.

### 7.2. Un modello per ogni livello

Ogni agente ha il suo modello, dichiarato in un file `.agent.md`:

| Agente | Modello | Ruolo | Fascia di prezzo |
| --- | --- | --- | --- |
| Orchestratore (router) | DeepSeek V4 Flash | Classificazione delle intenzioni, chiamate agli strumenti | Economica |
| `code-review` | Claude Sonnet 4 | Analisi del codice, ricerca di bug | Premium |
| `code-review-auditor` | Claude Sonnet 4 | Validazione a specchio della revisione | Premium |
| `docs-sync` | GPT-4o mini | Formattazione della documentazione, changelog | Economica |
| `incident-response` | Claude Sonnet 4 | Triage, analisi delle cause, postmortem | Premium |
| `onboarding` | GPT-4o mini | Piani di onboarding | Economica |

È la strategia a livelli della sezione 2, in configurazioni reali. Il modello economico classifica e chiama gli strumenti (meno di 0,15 $/M token), quelli premium ragionano sul codice e controllano (~3 $/M token). Lo strumento giusto per ogni lavoro.

### 7.3. Una code review, dal prompt al risultato

Il modo migliore per capire è seguire una richiesta dall'inizio alla fine. Ecco una code review in AI Dispatch:

**Passo 1, il prompt**: lo sviluppatore scrive "Review this pull request" in OpenCode, con un diff.

**Passo 2, la classificazione**: l'orchestratore (DeepSeek V4 Flash) legge il prompt, individua `domain = "code review"` e sceglie l'agente `code-review`. Chiama:

```plaintext
agent/run({ agent: "code-review", input: { diff: "...", files: [...] } })
```

**Passo 3, la coda**: il server MCP carica la configurazione da `agents/code-review.agent.md`, trova il modello (Claude Sonnet 4, temperatura 0,3) e mette l'attività in coda.

**Passo 4, la revisione**: l'agente riceve il diff, cerca bug, problemi di sicurezza e violazioni di stile, e scrive un rapporto in `_kb/outbox/review-{task-id}.md`.

**Passo 5, l'audit a specchio**: `code-review.agent.md` dichiara `mirror: code-review-auditor`. Quando l'agente ha finito, l'orchestratore avvia il revisore con l'input e l'output del primo. Il revisore cerca analisi incomplete, gravità assegnate male e falsi positivi.

**Passo 6, la correzione**: se il revisore risponde `needs-revision` con un commento ("manca l'analisi del middleware di autenticazione"), l'orchestratore rilancia l'agente con quel commento. Il ciclo si ripete al massimo `maxRetries` volte (qui 2).

**Passo 7, il rapporto**: l'orchestratore legge il rapporto finale in `_kb/outbox/` e lo presenta allo sviluppatore.

![Sequenza di una code review: richiesta, invio, revisione, audit, correzione e rapporto finale](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861419/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/03-223b25b3-d668-444b-81d2-8cc90536f62e.png.png)

Non è uno schema teorico: è il vero percorso del codice in `packages/mcp-orchestrator/src/`. La cartella `mirror/` contiene il ciclo di revisione, `dag/` i workflow in più passi e `queue/` il ciclo di vita delle attività.

### 7.4. Workflow in più passi (DAG)

Instradare verso un solo agente è già utile, ma la vera leva è concatenarli. AI Dispatch supporta dei DAG definiti nella configurazione: grafi aciclici orientati di attività dipendenti, eseguite in ordine topologico e in parallelo quando si può.

Per esempio, un workflow "revisione e documentazione":

```json
{
  "agent": "review-and-document",
  "dag": [
    { "id": "review",   "agent": "code-review", "input": { "diff": "..." } },
    { "id": "docs",     "agent": "docs-sync",   "input": "{{review.output}}", "depends_on": ["review"] },
    { "id": "notify",   "agent": "meeting-prep", "input": "{{docs.output}}",  "depends_on": ["docs"] }
  ]
}
```

L'orchestratore valida il DAG (cerca i cicli con un ordinamento topologico), esegue in parallelo i nodi pronti e conserva una traccia in `_kb/sessions/`.

![Workflow di tre agenti in catena: code-review, poi docs-sync, poi meeting-prep](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861419/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/04-4e1565e2-3d1a-4413-aab1-3af470e8c457.png.png)

Ogni nodo può usare un modello diverso, quindi ritroviamo la delega a livelli: il modello costoso ragiona al passo 1, quelli più economici si occupano di formattazione e notifica ai passi 2 e 3.

### 7.5. L'agente predefinito di OpenCode

In `opencode.json` l'orchestratore è l'**agente predefinito**:

```json
{
  "default_agent": "orchestrator",
  "agent": {
    "orchestrator": {
      "mode": "primary",
      "model": "openrouter/deepseek/deepseek-v4-flash",
      "prompt": "{file:.opencode/prompts/orchestrator.txt}"
    },
    "code-review-agent": {
      "model": "openrouter/anthropic/claude-opus-4.8",
      "hidden": true
    },
    "docs-sync-agent": {
      "model": "openrouter/openai/gpt-4o-mini",
      "hidden": true
    }
  }
}
```

Ogni richiesta in OpenCode, che sia una code review, un aggiornamento della documentazione o una domanda generica, passa quindi prima da lui. Decide se rispondere direttamente (chat, informazioni sul progetto) o affidare il lavoro a uno specialista con `agent/run`. Gli specialisti hanno `hidden: true`, quindi l'utente non li vede mai.

Il server MCP è dichiarato in `.vscode/mcp.json` e `.copilot/mcp-config.json`, quindi è disponibile sia nell'IDE sia da riga di comando. È il doppio ingresso della sezione 5: lo stesso motore serve allo sviluppo interattivo e alla CI/CD.

### 7.6. Che cosa dimostra (proiezioni e test locali)

AI Dispatch è un prototipo, fatto per provare il routing prima di andare oltre. Non ho metriche di produzione con centinaia di utenti, ma i miei primi test e simulazioni, in un fine settimana, sono incoraggianti:

* **Risparmio stimato:** circa il 65-70% delle mie richieste di prova va ai modelli economici (GPT-4o mini, DeepSeek V4 Flash). Con i prezzi della sezione 4.1, il costo medio in input sta tra 1,60 e 1,85 $/M token. È un risparmio teorico del 63-68% rispetto a mandare tutto a Claude Opus.
* **Qualità e audit:** nei miei scenari locali il revisore a specchio ha trovato analisi incomplete e casi limite sfuggiti al primo passaggio. Un ciclo di revisione automatico è quindi praticabile per le code review.
* **Latenza percepita:** le attività semplici (documentazione, piani di onboarding) finiscono in meno di 2 secondi. Le revisioni complesse richiedono 10-15 secondi per via della catena di modelli, ma la maggior parte delle interazioni resta immediata.
* **Precisione del router:** la classificazione con un prompt funziona molto bene per i domini ben definiti. Ha sbagliato solo in una piccola parte dei miei test, e il ripiego ha recuperato quei casi.

Il progetto non è pronto per la produzione: mancano log strutturati, dashboard e scalabilità orizzontale. Ma mostra che la delega intelligente non è solo teoria: è pratica, flessibile, e si costruisce con uno sforzo modesto sopra MCP.

## 8. Il futuro: dalla delega all'autonomia

Penso che la domanda passerà presto da "quale modello?" a "quale workflow di agenti?". Dei router che imparano dall'uso e regolano da soli le proprie regole sono il passo logico successivo. Vedremo squadre di agenti specializzati lavorare in parallelo su progetti complessi: uno scrive i test, un altro fa refactoring, un terzo cerca le vulnerabilità.

Gli sviluppatori passeranno dall'uso diretto dei modelli al ruolo di **orchestratori di IA**: definiranno il workflow, fisseranno qualità e budget, e lasceranno al router la distribuzione del lavoro.

## In sintesi

L'abbondanza dei modelli è qui per restare, e la paralisi da scelta anche. La delega intelligente, un router che manda ogni attività al modello più adatto, evita di pagare un "super-modello" per tutto. Capendo i punti di forza dei modelli, con un orchestratore leggero e delle misure, un team può ridurre i costi di più della metà e rispondere più in fretta, senza perdere qualità dove conta. Il futuro non è del modello più grande, ma della delega più intelligente.

E come mostra il prototipo AI Dispatch, questo futuro si può già costruire: un server MCP, qualche file di agenti e una strategia di routing chiara.

* * *

## Fonti

* [RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665): un router tra un modello forte e uno debole.
* [FrugalGPT](https://arxiv.org/abs/2305.05176): cascate di modelli per ridurre il costo degli LLM.
* [DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3): la tabella di benchmark citata nella sezione 2.1.
* Prezzi: [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI](https://platform.openai.com/docs/pricing), [OpenRouter](https://openrouter.ai/models) (verificati a dicembre 2026).
* [Building Effective Agents, Anthropic](https://www.anthropic.com/engineering/building-effective-agents): il workflow di routing e altri pattern.
* [Workflow e agenti con LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents) e [pattern multi-agente di LangChain](https://docs.langchain.com/oss/python/langchain/multi-agent).
* [Auto Router di OpenRouter](https://openrouter.ai/docs/guides/routing/routers/auto-router).
* [AI Dispatch](https://github.com/mmornati/ai-dispatch): l'implementazione presentata nella sezione 7.
* [Specifica del Model Context Protocol](https://modelcontextprotocol.io): lo standard MCP per esporre strumenti e risorse.

*Correzione del 31 dicembre 2026: una prima versione di questo articolo citava cifre e fonti che non le confermavano (un articolo scientifico sbagliato, vecchi prezzi, link morti). Sono state tolte o sostituite, e i risparmi ricalcolati.*
