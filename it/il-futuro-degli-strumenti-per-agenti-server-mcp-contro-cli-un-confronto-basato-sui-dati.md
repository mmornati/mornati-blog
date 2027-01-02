---
title: "Il futuro degli strumenti per agenti: server MCP contro CLI, un confronto basato sui dati"
url: https://blog.mornati.net/it/il-futuro-degli-strumenti-per-agenti-server-mcp-contro-cli-un-confronto-basato-sui-dati/
author: Marco Mornati
date: 2026-04-27
language: it
description: "In una sessione di sviluppo tipica, l'MCP nativo costa 137 volte più token della CLI. Misure reali e un metodo per scegliere strumenti che non sprecano token."
tags: ["ai","github","cli","llm","ai-agents","mcp","developers-tools","token-optimization"]
translations:
  en: https://blog.mornati.net/the-future-of-agentic-tooling-mcp-servers-vs-cli-a-data-driven-comparison.md
  fr: https://blog.mornati.net/fr/the-future-of-agentic-tooling-mcp-servers-vs-cli-a-data-driven-comparison.md
---

# Il futuro degli strumenti per agenti: server MCP contro CLI, un confronto basato sui dati

Mentre i grandi modelli linguistici (LLM) diventano agenti di sviluppo autonomi, una delle decisioni di architettura più importanti sembra semplicissima: **come deve parlare un agente IA con i servizi esterni?**

Finora davamo agli LLM l'accesso al terminale e li lasciavamo usare le interfacce a riga di comando (CLI). Ma alla fine del 2024 Anthropic ha introdotto il **Model Context Protocol (MCP)**, presentato come la "USB-C dell'IA": un'alternativa strutturata che permette agli agenti di interagire con i servizi attraverso schemi JSON tipizzati, invece che con comandi shell e output in testo semplice. L'entusiasmo è stato immediato ed enorme. In poche settimane sono stati pubblicati migliaia di server MCP, e ogni assistente IA si è affrettato a supportarli.

## La reazione contro MCP: perché gli sviluppatori mettono in dubbio l'entusiasmo

Nel 2025, però, è cominciata a emergere una silenziosa controcorrente. Chi costruiva sistemi di agenti veri ha iniziato a notare qualcosa di scomodo: **più server MCP collegava, più i suoi agenti diventavano lenti, stupidi e costosi.**

La critica principale è quella che gli ingegneri hanno cominciato a chiamare **"context window bloat"**, il rigonfiamento della finestra di contesto. A differenza degli strumenti CLI, che un LLM può esplorare quando serve con `--help`, MCP richiede di inserire in anticipo nel prompt di sistema gli schemi di tutti gli strumenti registrati. Un solo server MCP di GitHub, con ~35 endpoint, aggiunge circa **3.000 token** di definizioni a ogni singola richiesta, prima che l'agente scriva una sola riga. Collegate cinque server MCP (GitHub, Slack, Kubernetes, Linear, Postgres) e bruciate **oltre 15.000 token per richiesta** solo per descrivere strumenti che l'agente potrebbe non chiamare mai. Su larga scala, questo può consumare il 25-50% dell'intera finestra di contesto prima che l'agente cominci a ragionare.

I ricercatori di [lunar.dev](https://lunar.dev) hanno documentato un altro problema: l'**interferenza nello spazio degli strumenti**. Con l'aumentare del numero di strumenti, gli agenti faticano a distinguere quelli con nomi simili (per esempio `get_status`, `fetch_status`, `query_status`), con scelte sbagliate ed errori a catena. Intanto, nelle discussioni su [Reddit](https://reddit.com) e in comunità come [The New Stack](https://thenewstack.io) ci si chiede sempre più spesso se il peso architetturale di MCP sia giustificato per flussi di lavoro locali o con un solo servizio.

La comunità ha notato anche che i modelli più avanzati sono **già molto addestrati sugli strumenti CLI più comuni**, come `git`, `gh`, `kubectl` e `curl`, e spesso conoscono i flag giusti senza nessuna descrizione di schema. Come ha osservato [chrlschn.dev](https://chrlschn.dev): *"La scoperta progressiva con* `--help` *potrebbe in realtà consumare meno token che caricare uno schema da 3.000 token usato una volta sola."*

Quindi: la reazione contro MCP è giustificata? O gli sviluppatori stanno buttando via il bambino con l'acqua sporca? **Abbiamo fatto un vero esperimento per scoprirlo**, eseguendo le stesse operazioni GitHub con quattro approcci diversi e misurando i token.

* * *

## L'esperimento

Abbiamo provato quattro modalità diverse per completare le stesse operazioni GitHub:

| ID | Approccio | Descrizione |
| --- | --- | --- |
| **A** | `gh` CLI (grezza) | Comandi shell, output in testo semplice |
| **A2** | `gh` CLI + Skill | Comandi shell guidati da un file `skill.md` |
| **B** | MCP GitHub nativo | Schemi JSON degli strumenti inseriti direttamente |
| **C** | Gateway Nexus-Dev | Un solo strumento di instradamento, schemi caricati su richiesta |

### Il flusso di lavoro

Ogni modalità ha eseguito le stesse quattro operazioni:

1. Creare un nuovo repository pubblico
2. Creare una issue: *"Test Issue for Evaluation"*
3. Pubblicare un commento sulla issue
4. Elencare e leggere le issue aperte

Tutte e quattro le fasi sono riuscite senza errori. Ma il consumo di token racconta una storia molto diversa.

* * *

## Consumo di token: i numeri veri

> **Metodo di misura:** caratteri divisi per 4, l'approssimazione del tokenizer cl100k_base usata dalla maggior parte degli LLM più avanzati.

### Token per interazione (le 4 operazioni qui sopra)

| Modalità | Token di input | Token di output | **Totale** |
| --- | --- | --- | --- |
| CLI (grezza) | 74 | 150 | **224** |
| CLI + Skill | 95 | 149 | **244** |
| MCP nativo | 86 | 121 | **207** |
| Gateway Nexus | 135 | 111 | **246** |

### Costo fisso di contesto (caricato una volta per sessione)

| Modalità | Peso degli schemi |
| --- | --- |
| CLI (grezza) | **0 token** — nessuno schema iniziale |
| CLI + Skill | **480 token** — file della skill caricato una volta |
| MCP nativo | **~3.062 token** — 35 schemi di strumenti sempre presenti |
| Gateway Nexus | **~20 token** — solo lo schema del router |

### Formula del costo totale

Per una sessione con **N** operazioni:

| Modalità | Formula | N=10 | N=50 | N=200 |
| --- | --- | --- | --- | --- |
| CLI (grezza) | `224N` | 2.240 | 11.200 | 44.800 |
| CLI + Skill | `480 + 244N` | 2.920 | 12.680 | 49.280 |
| MCP nativo | `3.062 + 207N` | 5.132 | 13.412 | **44.462** |
| Gateway Nexus | `20 + 246N` | 2.480 | 12.320 | 49.220 |

* * *

## Il file skill: una via di mezzo

Prima che MCP si diffondesse, i team hanno creato i **file skill**: documenti markdown strutturati, inseriti nel contesto dell'LLM, che descrivono i comandi esatti, i flag e i formati di output. Pensateli come un piccolo manuale che l'agente legge prima di agire.

> Il file skill completo usato in questo esperimento è disponibile in un Gist pubblico: [**github-cli.skill.md**](https://gist.github.com/mmornati/2bba07f11d6e80075cb54f2cf10fa0fb)

### Cosa offre la skill per la CLI di GitHub

```markdown
# Skill: GitHub CLI (`gh`) Operations
## Issue Operations
# Always prefer --json for structured output:
gh issue list -R <owner>/<repo> --json number,title,body,state,comments
gh issue create -R <owner>/<repo> --title "<title>" --body "<body>"
gh issue comment <issue-number> -R <owner>/<repo> --body "<comment>"
```

### Effetto sulla qualità dell'output

**Senza la skill** (`gh issue list`), l'LLM riceve:

```plaintext
Showing 1 of 1 open issue in mmornati/mcp-cli-test-repo

ID  TITLE                      LABELS  UPDATED               
#1  Test Issue for Evaluation          less than a minute ago
```

→ Una tabella ASCII allineata con gli spazi. Nessuna struttura leggibile da una macchina. Date relative ("less than a minute ago"), non timestamp utilizzabili. E in più il rumore degli avvisi di aggiornamento.

**Con la skill** (`gh issue list --json number,title,body,state,comments`):

```json
[{"body":"This is a test issue created via CLI with Skill","comments":[{"id":"IC_kwD...","body":"This is a comment via CLI with Skill","createdAt":"2026-04-27T19:04:12Z"}],"number":1,"state":"OPEN","title":"Test Issue for Evaluation"}]
```

→ Strutturato, facile da elaborare, senza rumore. Timestamp assoluti. ID leggibili da una macchina.

### Il punto di pareggio

Il file skill costa **480 token all'inizio**. In cambio, la qualità dell'output di ogni operazione migliora parecchio.

* **Punto di incontro tra CLI e CLI+Skill:** sulle sole operazioni non c'è: con questi numeri la skill costa sempre più token della CLI semplice (`480 + 244N` contro `224N`).
* **Il vero vantaggio della skill non sono solo i token**: elimina il ciclo di scoperta in cui l'LLM deve lanciare `gh --help` o `gh issue --help` per trovare i flag. Ogni chiamata all'aiuto costa di solito altri **400-800 token** di output da analizzare.

* * *

## MCP: strutturato per progetto

### MCP nativo (schemi inseriti direttamente)

Con il server MCP di GitHub, l'LLM non deve scoprire nulla. Ogni strumento è già descritto nel prompt di sistema:

```json
// Input: compatto e tipizzato
{"body": "This is a test issue", "method": "create", "owner": "mmornati", "repo": "mcp-native-test-repo", "title": "Test Issue for Evaluation"}

// Output: JSON pulito, senza formattazione a tabella
{"id": "4338179062", "url": "https://github.com/mmornati/mcp-native-test-repo/issues/1"}
```

Il costo in token per interazione è il **più basso delle quattro modalità (207 token)**. Il **costo fisso di 3.062 token**, però, è rilevante e c'è sempre, anche quando l'agente non usa affatto GitHub.

Se il vostro assistente IA ha 5 server MCP attivi (GitHub, Slack, Kubernetes, Linear, Postgres), pagate **oltre 15.000 token per richiesta** solo per descrivere strumenti che l'agente potrebbe non chiamare mai. Su larga scala e con sessioni lunghe, diventa in fretta il costo dominante.

### Gateway Nexus-Dev (schemi caricati su richiesta)

L'approccio del gateway [Nexus-Dev](https://github.com/mmornati/nexus-dev) è elegante: inserire un **solo strumento di instradamento** (`invoke_tool`), con ~20 token di schema, e lasciare che l'agente chieda gli schemi degli altri strumenti quando gli servono.

```json
// L'agente si rivolge a qualsiasi server con un solo strumento:
{"server": "github", "tool": "issue_write", "arguments": {"owner": "mmornati", ...}}
```

I token per operazione sono un po' di più (**246**), perché ogni chiamata contiene l'involucro di instradamento, ma il costo fisso è praticamente zero, qualunque sia il numero di server configurati dietro.

* * *

## La vera sessione di sviluppo: un quadro completamente diverso

Tutti i numeri qui sopra misurano il costo *di chiamare GitHub*. Ma le vere sessioni di sviluppo non funzionano così.

Quando uno sviluppatore apre Claude Code, Cursor o Antigravity e comincia una funzionalità, succede piuttosto questo:

> **Prompt 1:** *"Leggi la issue #42 e aiutami a pianificare l'implementazione"* → **1 operazione GitHub**  
> **Prompt 2-19:** *Codice, debug, refactoring, test, domande di code review* → **0 operazioni GitHub**  
> **Prompt 20:** *"Crea una PR con le mie modifiche e collegala alla issue"* → **1 operazione GitHub**

In questa sessione da 20 prompt, GitHub è stato chiamato **due volte**. Ma alcune delle nostre modalità vi fanno pagare GitHub a *ogni singolo prompt*, che lo chiamiate o no.

È la domanda cruciale: **quando si paga il costo fisso?**

| Modalità | Quando si paga il costo fisso? |
| --- | --- |
| CLI (grezza) | Solo quando si esegue davvero un comando `gh` |
| CLI + Skill (su richiesta) | Una volta, quando lo sviluppatore la richiama |
| CLI + Skill (sempre attiva, es. in `.cursorrules`) | **A ogni prompt** |
| MCP GitHub nativo | **A ogni prompt** (schemi sempre nel prompt di sistema) |
| Gateway Nexus | A ogni prompt, ma solo ~20 token |

### Il costo in token di un'intera sessione di sviluppo (G=2 operazioni GitHub)

La tabella mostra il costo totale reale in token di una sessione in cui GitHub viene chiamato esattamente **due volte** (leggere la issue + creare la PR) e tutto il resto è sviluppo puro:

| Lunghezza della sessione | CLI (grezza) | CLI+Skill (su richiesta) | CLI+Skill (sempre attiva) | MCP GitHub nativo | Gateway Nexus |
| --- | --- | --- | --- | --- | --- |
| N=5 prompt | 448 | 968 | 2.888 | 15.724 | 592 |
| N=10 prompt | 448 | 968 | 5.288 | 31.034 | 692 |
| N=20 prompt | 448 | 968 | 10.088 | **61.654** | 892 |
| N=50 prompt | 448 | 968 | 24.488 | **153.514** | 1.492 |
| N=100 prompt | 448 | 968 | 48.488 | **306.614** | 2.492 |

> **Dati generati da** `session_token_model.py`. Approssimazione: 1 token ≈ 4 caratteri.

I numeri sono impressionanti. In una **sessione di sviluppo da 50 prompt** con **2 operazioni GitHub**:

* La **CLI (grezza)** costa in tutto **448 token** per GitHub, esattamente quelli che servono per le 2 chiamate.
* Il **Gateway Nexus** costa **1.492 token**, ancora trascurabile.
* L'**MCP GitHub nativo** costa **153.514 token**, di cui il **99,7% sprecato in descrizioni di schemi** che per 48 prompt su 50 non servivano a nulla.

### La tassa sugli schemi: è davvero così grave?

Per una sessione da 20 prompt con 2 operazioni GitHub, ecco la ripartizione per l'MCP nativo:

|  | Token | % del totale |
| --- | --- | --- |
| Peso degli schemi (3.062 × 20 prompt) | 61.240 | **99,3%** |
| Lavoro GitHub effettivo (2 op. × 207 token) | 414 | 0,7% |
| **Totale** | **61.654** |  |

> **Per ogni token di vero lavoro su GitHub, l'MCP nativo vi fa pagare 148 token di tassa sugli schemi.**

### E se GitHub viene usato di più?

Per completezza, ecco la stessa sessione (N=20 prompt) con frequenze diverse di chiamate a GitHub:

| Operazioni GitHub (G) | CLI (grezza) | CLI+Skill (su richiesta) | MCP GitHub nativo | Gateway Nexus |
| --- | --- | --- | --- | --- |
| G=1 (solo lettura) | 224 | 724 | 61.447 | 646 |
| G=2 (lettura + PR) | 448 | 968 | 61.654 | 892 |
| G=5 (uso attivo) | 1.120 | 1.700 | 62.275 | 1.630 |
| G=10 (uso intenso) | 2.240 | 2.920 | 63.310 | 2.860 |
| G=20 (ogni prompt) | 4.480 | 5.360 | 65.380 | 5.320 |

Notate che passare da G=1 a G=20 chiamate cambia appena il totale dell'MCP nativo (61.447 → 65.380), perché il peso degli schemi domina completamente. Il Gateway Nexus, invece, cresce quasi in proporzione all'uso reale.

### Nota importante sui file skill

Quando un file skill sta in una configurazione di progetto (come `.cursorrules` di Cursor, `CLAUDE.md` di Claude Code o il registro delle skill di Antigravity), viene inserito automaticamente in **ogni prompt**: si comporta quindi come **sempre attivo** e costa 480 token × N prompt. Se invece lo sviluppatore richiama il file solo per le operazioni GitHub (su richiesta), costa 480 token una volta per sessione. Il modello su richiesta è molto più efficiente, ma richiede disciplina.

* * *

## Sintesi: quale approccio usare?

### Matrice di decisione

| Criterio | CLI | CLI + Skill | MCP nativo | MCP gateway |
| --- | --- | --- | --- | --- |
| Complessità di configurazione | ✅ Nessuna | ✅ Minima | ⚠️ Scrittura degli schemi | ⚠️ Configurazione del gateway |
| Token per operazione | ✅ Bassi | ✅ Bassi | ✅ I più bassi | ⚠️ Moderati |
| Costo fisso per prompt | ✅ Zero | ✅ Zero (su richiesta) | ❌ ~3.062 token | ✅ ~20 token |
| Costo della sessione (N=20, G=2) | ✅ 448 | ✅ 968 | ❌ 61.654 | ✅ 892 |
| Affidabilità dell'output | ❌ Testo fragile | ⚠️ Migliore con `--json` | ✅ JSON tipizzato | ✅ JSON tipizzato |
| Più servizi | ✅ Bene | ✅ Bene | ❌ Fa esplodere il contesto | ✅ Cresce in modo lineare |
| Costo di scoperta | ❌ Alto (cicli di `--help`) | ✅ Eliminato | ✅ Eliminato | ✅ Su richiesta |
| Ideale per un rapporto G/N | < 5% | 5–15% | \> 40% | 5–40% |

### Raccomandazioni

**Usate la CLI grezza** quando:

* Il servizio ha G/N < 5% (chiamato di rado in una sessione).
* Eseguite script una tantum in ambienti con vincoli.

**Usate la CLI + Skill (su richiesta)** quando:

* Il servizio ha G/N < 15%, ma vi serve un output strutturato e affidabile.
* Volete zero costi fissi tranne quando il servizio viene davvero chiamato.
* ⚠️ **Non** mettete il file skill in `.cursorrules` o `CLAUDE.md`: diventerebbe sempre attivo e costerebbe 480 token × N prompt.

**Usate l'MCP nativo** quando:

* Il servizio ha G/N > 40% (chiamato in quasi ogni prompt).
* Avete meno di 2-3 server MCP caricati insieme.
* Esempi: strumenti per i file, memoria/contesto, database locali nelle sessioni centrate sui dati.

**Usate un MCP gateway** quando:

* L'agente usa molti servizi diversi, con frequenze diverse.
* Volete output strutturati della qualità di MCP per servizi di frequenza media (G/N 5-40%).
* **È l'architettura predefinita consigliata per gli agenti di sviluppo generici.**

* * *

## Configurare un ambiente di sviluppo che non spreca token

A partire da tutto quello che abbiamo misurato, ecco un metodo pratico per configurare il vostro ambiente di sviluppo con l'IA, che usiate Claude Code, Cursor, Antigravity o un agente simile.

### La decisione centrale: il rapporto G/N

Per ogni servizio esterno, chiedetevi: **"In una sessione tipica di N prompt, quanti prompt (G) chiameranno davvero questo servizio?"**

| Rapporto G/N | Interpretazione | Approccio consigliato |
| --- | --- | --- |
| \> 40% | Al centro di quasi ogni prompt | **MCP nativo** (il costo fisso si ammortizza in fretta) |
| 15–40% | Usato con regolarità, ma non sempre | **MCP gateway** |
| 5–15% | Uso occasionale | **MCP gateway** o CLI+Skill (su richiesta) |
| < 5% | Uso raro, a inizio e fine sessione | **CLI** o skill su richiesta |

Per dare un'idea: in una normale sessione di sviluppo di una funzionalità, GitHub ha G/N ≈ 10% (2 operazioni in 20 prompt). Siamo in piena zona "uso occasionale", ed è per questo che l'MCP nativo è una scelta così cattiva, nonostante la sua efficienza per operazione.

### I servizi per frequenza d'uso

I servizi non sono tutti uguali. Ecco come si distribuiscono quelli più comuni compatibili con MCP, secondo il loro G/N tipico:

#### 🟢 Frequenza alta (G/N > 40%) → l'MCP nativo è giustificato

| Servizio | Perché è frequente | Alternativa CLI |
| --- | --- | --- |
| **File system / ricerca nel codice** | Chiamato in quasi ogni prompt di sviluppo | `find`, `grep`, `cat` |
| **Memoria / contesto** (es. Nexus) | Interrogati di continuo per il contesto del progetto | — |
| **Browser / rendering web** | Frequente nelle sessioni frontend | `curl` (limitato) |
| **Database locale** | Centrale quando la sessione riguarda i dati | `psql`, `sqlite3` |
| **Indice del codice / embedding** | Interrogato a ogni richiesta "trova simili" | — |

Per questi, il peso degli schemi si ammortizza in fretta e gli output strutturati dell'MCP nativo danno un valore reale a ogni prompt.

#### 🟡 Frequenza media (G/N 5-40%) → MCP gateway

| Servizio | Uso tipico | Operazioni per sessione |
| --- | --- | --- |
| **Linear / Jira** | Leggere la board + aggiornare i ticket | ~5–10 op. |
| **Slack / Teams** | Leggere un thread, pubblicare un aggiornamento | ~2–5 op. |
| **Notion / Confluence** | Cercare documenti, aggiornare note | ~2–5 op. |
| **Sentry / Datadog** | Analizzare gli errori durante il debug | ~3–8 op. |
| **Registri npm / PyPI** | Controllare le versioni quando si aggiungono dipendenze | ~2–6 op. |

Per questi, il peso degli schemi dell'MCP nativo è difficile da giustificare. Un MCP gateway vi dà output strutturati senza il costo fisso.

#### 🔴 Frequenza bassa (G/N < 5%) → CLI o skill su richiesta

| Servizio | Uso tipico in una sessione | Approccio migliore |
| --- | --- | --- |
| **GitHub** | Leggere la issue all'inizio, creare la PR alla fine | CLI + skill su richiesta |
| **Kubernetes / Helm** | Un deploy alla fine di una funzionalità | `kubectl` + skill |
| **AWS / GCP / Azure** | Provisioning dell'infrastruttura, raramente a metà sessione | `aws`/`gcloud` CLI |
| **Stripe / API di pagamento** | Verificare ogni tanto i pagamenti di prova | `curl` verso l'API |
| **Strumenti DNS / domini** | Ricerche una tantum | `dig`, `nslookup` |

Per questi, la tassa sugli schemi dell'MCP nativo è quasi tutta sprecata. La CLI con un file skill caricato su richiesta non costa nulla a riposo e fornisce JSON pulito e strutturato quando la chiamate.

### Guida pratica alla configurazione

**Passo 1: controllate la vostra configurazione MCP.** Per ogni server, stimate G/N. Una configurazione tipica che carica 5 server senza pensarci spreca ~15.000 token a ogni prompt:

```json
// PRIMA: 5 server = ~15.000 token/prompt solo di schemi
{
  "mcpServers": {
    "github":     { "command": "npx", "args": ["@github/mcp-server"] },
    "kubernetes": { "command": "npx", "args": ["mcp-server-kubernetes"] },
    "slack":      { "command": "npx", "args": ["@slack/mcp-server"] },
    "aws":        { "command": "npx", "args": ["awslabs.aws-mcp-servers"] },
    "linear":     { "command": "npx", "args": ["linear-mcp-server"] }
  }
}
```

**Passo 2: applicate il rapporto G/N:**

```json
// DOPO: configurazione che risparmia token
{
  "mcpServers": {
    // ✅ MCP nativo: G/N > 40%, al centro di ogni prompt
    "memory":        { "command": "npx", "args": ["@modelcontextprotocol/server-memory"] },
    "filesystem":    { "command": "npx", "args": ["@modelcontextprotocol/server-filesystem"] },

    // ✅ Gateway: instrada verso slack, linear, sentry su richiesta; un solo schema da ~20 token
    "nexus-gateway": { "command": "npx", "args": ["nexus-dev-gateway"] }

    // ✅ github, kubernetes, aws → spostati sulla CLI con file skill su richiesta
  }
}
```

**Passo 3: tenete un file skill per servizio e richiamatelo quando serve:**

```plaintext
project/
├── .skills/
│   ├── github-cli.skill.md       ← per le operazioni GitHub
│   ├── kubernetes.skill.md       ← per i deploy
│   └── aws-cli.skill.md          ← quando toccate l'infrastruttura  
├── CLAUDE.md                     ← solo le regole davvero globali (il minimo)
```

> ⚠️ Non mettete mai i file skill in `.cursorrules` o `CLAUDE.md`, a meno che non li vogliate caricati a ogni prompt. I file skill sempre attivi si comportano come schemi MCP in miniatura e costano 480 token × N prompt lungo tutta la sessione.

* * *

## Altri servizi da provare

Il ragionamento sulla frequenza d'uso vale per tutto l'ecosistema:

| Servizio | CLI | Server MCP | G/N tipico | Consiglio |
| --- | --- | --- | --- | --- |
| **GitHub** | `gh` | github-mcp-server | ~5–10% | CLI + skill su richiesta |
| **Kubernetes** | `kubectl` | kubernetes-mcp-server | ~2–5% | CLI + skill su richiesta |
| **PostgreSQL** | `psql` | postgres-mcp-server | ~40–80% (sessioni sui dati) | MCP nativo se con molti dati |
| **Slack** | `curl` + API | slack-mcp-server | ~10–20% | MCP gateway |
| **Linear / Jira** | `curl` + API | linear-mcp-server | ~15–25% | MCP gateway |
| **AWS** | `aws` CLI | awslabs aws-mcp | ~2–5% | CLI + skill su richiesta |
| **Sentry** | `curl` + API | sentry-mcp-server | ~10–30% | MCP gateway |
| **File system / memoria** | `find`, `cat` | mcp-server-memory | ~60–90% | MCP nativo |

La risposta giusta dipende dal **tipo di sessione**. Una sessione di analisi dei dati centrata su PostgreSQL ha un profilo G/N completamente diverso da una sessione in cui sviluppate una funzionalità e toccate il database solo alla fine, per una migrazione dello schema.

* * *

## L'ipotesi del caso ideale: cosa non includono questi numeri

Tutto quello che abbiamo misurato finora presuppone che l'LLM **scelga sempre lo strumento giusto, usi i flag corretti e generi parametri validi al primo tentativo**. In realtà non è così.

È una precisazione importante. I nostri numeri sono limiti inferiori: rappresentano il caso ideale. Le sessioni reali con gli agenti sono più disordinate.

### Cosa dice la ricerca sulla precisione degli LLM con gli strumenti

La [Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) è il benchmark più citato per la precisione nell'uso degli strumenti. I risultati principali del 2024-2025:

* **Chiamate di funzione semplici, in un solo turno:** i modelli migliori (GPT-4o, Claude 3.5/4, Gemini) superano il **90% di precisione** in scenari ben definiti e isolati.
* **Compiti complessi, in più turni, con agenti:** la precisione scende parecchio. BFCL v4 (2025-2026) mostra una **media di ~58%** su tutti i modelli, con i migliori a **~73%** sull'intera suite di test.
* **Riconoscere la pertinenza** (sapere quando *non* chiamare uno strumento) resta un punto debole costante.

Questi numeri non corrispondono direttamente ai nostri scenari, ma danno un riferimento importante: **in ambienti complessi e con molti strumenti, anche i modelli migliori sbagliano la scelta o la chiamata dello strumento nel 10-40% dei casi.**

### Quanto costa un errore in token

Quando un agente sceglie lo strumento sbagliato o usa parametri errati, il ciclo tipico è questo:

```plaintext
1. L'agente genera una chiamata o un flag sbagliato     → ~100 token di output
2. Lo strumento restituisce un messaggio di errore      → ~50-200 token di input
3. L'agente ragiona sull'errore e riprova               → ~150 token di output
4. (1-3 si ripetono fino al successo o al limite di tentativi)
```

Un singolo errore recuperabile costa circa **300-600 token in più**. Le ricerche sugli agenti in stile ReAct mostrano che in alcune pipeline oltre il **90% dei nuovi tentativi riguarda errori strutturalmente impossibili da correggere** (nomi di strumenti inventati, parametri non validi): l'agente brucia token in cicli che possono finire solo con un intervento umano o ripartendo da zero.

### Come cambia per ogni modalità

| Modalità | Errore principale | Costo dei nuovi tentativi | Perché |
| --- | --- | --- | --- |
| **CLI (grezza)** | Flag inventati, sottocomando sbagliato | **Alto** | Interfaccia solo testuale; l'agente deduce la sintassi dai soli dati di addestramento |
| **CLI + Skill** | Flag sbagliato nonostante la skill | **Medio** | La skill previene gli errori più comuni; restano alcuni casi limite |
| **MCP nativo** | Strumento sbagliato scelto in uno schema grande | **Medio-basso** | Lo schema tipizzato evita gli errori nei parametri; il rischio di confusione cresce con la dimensione dello schema |
| **Gateway Nexus** | Richiesta instradata male | **Basso** | Un solo router con nomi chiari; schema verificato a valle |

> **Il risultato controintuitivo della ricerca:** a parità di servizio, l'MCP nativo ha in realtà *meno* errori nei parametri della CLI grezza, perché l'LLM riceve una firma di funzione precisa e tipizzata invece di dedurre i flag dalla documentazione. Il peso degli schemi costa caro, ma riduce davvero una categoria di errori.

### Una stima del costo reale

Senza dati precisi sui nostri flussi di lavoro, possiamo stimare il costo corretto per gli errori con un'ipotesi prudente: in una sessione vera, l'agente commette **~1 errore recuperabile ogni 5 operazioni GitHub** (un tasso del 20%, in linea con i risultati medi di BFCL sui compiti con agenti).

Con G=2 operazioni GitHub per sessione, significa circa un errore con nuovo tentativo ogni 2-3 sessioni: il costo aggiuntivo per sessione è piccolo, ma non nullo.

| Modalità | Costo ideale della sessione (N=20, G=2) | Stima corretta per gli errori (+1 nuovo tentativo per sessione, 400 token) |
| --- | --- | --- |
| CLI (grezza) | 448 | **848** (+89%) |
| CLI + Skill (su richiesta) | 968 | **1.168** (+21%) |
| MCP nativo | 61.654 | **61.954** (+0,5%) |
| Gateway Nexus | 892 | **1.092** (+22%) |

**Osservazione chiave:** in termini relativi, gli errori pesano soprattutto sulla CLI grezza (+89%), perché non c'è uno schema che intercetti i parametri sbagliati prima dell'esecuzione. Per l'MCP nativo la correzione è statisticamente invisibile (0,5%), perché la tassa sugli schemi domina già di diversi ordini di grandezza.

> ⚠️ **Nota sul metodo:** tutti i numeri di token di questo articolo rappresentano il **caso ideale, riuscito al primo tentativo**. Le stime corrette per gli errori sono estrapolate dai dati del benchmark BFCL e dalla ricerca generale sugli agenti in stile ReAct. Sono approssimazioni, non valori misurati. I tassi di errore reali variano molto secondo il modello, la qualità del prompt, la chiarezza dello schema e l'ambiguità del compito. I vostri risultati saranno diversi.

* * *

## Conclusione

Il nostro esperimento con operazioni GitHub reali (creare repository, aprire issue, pubblicare commenti e leggere i risultati) conferma che la reazione contro MCP **ha in parte ragione, ma non coglie la vera soluzione**.

### I numeri che contano di più

Il costo isolato per operazione racconta una storia:

| Modalità | Token per operazione | Costo fisso della sessione |
| --- | --- | --- |
| CLI (grezza) | 224 | 0 |
| CLI + Skill (su richiesta) | 244 | 480 (una volta) |
| MCP GitHub nativo | **207** | **3.062 per prompt** |
| Gateway Nexus | 246 | 20 per prompt |

Ma il **costo della vera sessione di sviluppo** (N=20 prompt, G=2 operazioni GitHub, leggere la issue + creare la PR) racconta la storia che conta davvero:

| Modalità | Costo reale della sessione | rispetto alla CLI |
| --- | --- | --- |
| CLI (grezza) | **448 token** | — |
| CLI + Skill (su richiesta) | **968 token** | 2,2× |
| Gateway Nexus | **892 token** | 2,0× |
| CLI + Skill (sempre attiva) | **10.088 token** | 22× |
| MCP GitHub nativo | **61.654 token** | **137×** |

Con N=50 prompt, l'MCP nativo arriva a **153.514 token** per le stesse 2 chiamate a GitHub, con il **99,7% sprecato in descrizioni di schemi mai servite**.

### Tre conclusioni

**1. La reazione contro MCP è reale, ma il bersaglio è sbagliato.** Il problema non è il protocollo. È l'*inserimento nativo*, che carica ogni schema in ogni prompt. Tornare alla CLI grezza sostituisce un insieme di problemi (il peso degli schemi) con un altro (output testuale fragile, cicli di scoperta con `--help`).

**2. La frequenza d'uso (rapporto G/N) è la variabile che manca in ogni dibattito MCP contro CLI.** In una sessione tipica GitHub ha G/N ≈ 5-10%: il suo posto è nella zona CLI+skill. Gli strumenti per i file e la memoria hanno G/N > 60%: il loro posto è nella zona MCP nativo. Costruite la vostra cassetta degli attrezzi intorno al vostro uso reale, non alla moda del momento.

**3. Il gateway è la giusta architettura predefinita.** Costo fisso quasi nullo (~20 token/prompt), output strutturati della qualità di MCP e crescita lineare, qualunque sia il numero di servizi configurati. Abbinatelo a file skill su richiesta per i servizi CLI poco usati, e tenete l'MCP nativo solo per gli strumenti che il vostro agente chiama in quasi ogni prompt.

La domanda che ogni team che costruisce agenti IA dovrebbe farsi non è "dobbiamo usare MCP?", ma: **"Qual è il rapporto G/N di questo servizio nelle nostre sessioni, e stiamo pagando la tassa sugli schemi per niente?"**

* * *

*Tutti i test sono stati eseguiti su macOS con GitHub CLI v2.89.0, il* `github-mcp-server` *e il gateway* `nexus-dev`*. Il file skill per la CLI è pubblicato in un* [*Gist pubblico*](https://gist.github.com/mmornati/2bba07f11d6e80075cb54f2cf10fa0fb)*. Le stime usano l'approssimazione 1 token ≈ 4 caratteri (cl100k_base).*
