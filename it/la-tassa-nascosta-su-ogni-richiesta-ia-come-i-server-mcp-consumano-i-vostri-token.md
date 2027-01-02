---
title: "La tassa nascosta su ogni richiesta IA: come i server MCP consumano i vostri token"
url: https://blog.mornati.net/it/la-tassa-nascosta-su-ogni-richiesta-ia-come-i-server-mcp-consumano-i-vostri-token/
author: Marco Mornati
date: 2026-05-05
language: it
description: "4 server MCP aggiungono circa 16.300 token a ogni richiesta, prima di qualsiasi lavoro utile. Le misure fatte sulla mia configurazione mostrano quanto costa questa tassa sugli schemi."
tags: ["ai","openai","gemini","mcp","claude-code","token-optimization"]
translations:
  en: https://blog.mornati.net/the-hidden-tax-on-every-ai-request-how-mcp-servers-are-draining-your-token-budget.md
  fr: https://blog.mornati.net/fr/the-hidden-tax-on-every-ai-request-how-mcp-servers-are-draining-your-token-budget.md
---

# La tassa nascosta su ogni richiesta IA: come i server MCP consumano i vostri token

Il mese scorso ho pubblicato un confronto: [server MCP contro CLI](https://blog.mornati.net/it/il-futuro-degli-strumenti-per-agenti-server-mcp-contro-cli-un-confronto-basato-sui-dati/). Un solo server (GitHub), un test controllato e una conclusione chiara: in una sessione tipica, l'MCP nativo spreca il 99,7% dei token nella tassa sugli schemi.

Ma quello è un test di laboratorio. In realtà non uso un solo server MCP, ne uso quattro: GitHub, Garmin, Stitch e Intervals.icu. Due per lo sviluppo e due per pianificare e seguire il mio allenamento e la mia salute. E a volte non faccio attenzione ai server MCP e lancio le mie richieste con tutti attivi. E voi? Immagino che anche voi abbiate configurato diversi server MCP per poi dimenticarvene.

**Questo articolo porta la stessa domanda nel mondo reale:** misurare il consumo di token di una configurazione con più server, quella con cui si lavora ogni giorno. Non una prova di fattibilità, ma dati di produzione.

Ecco il problema: ogni server MCP attivo inserisce il suo **schema completo degli strumenti** in ogni singola richiesta, che lo usiate o no. E nell'era dell'IA pagata a consumo, questa tassa invisibile vi costa soldi veri.

## Il cambiamento di cui nessuno ci aveva avvisati

Vi ricordate gli abbonamenti mensili per le API di IA? Quei tempi sono finiti. Dall'inizio del 2026 il settore è passato del tutto ai [prezzi a consumo, calcolati sui token](https://www.stackspend.app/resources/blog/ai-api-pricing-guide-2026).

I grandi fornitori sono stati molto chiari:

| Fornitore | Input ($/1M token) | Output ($/1M token) | Nota |
| --- | --- | --- | --- |
| OpenAI GPT-5.4 | 2,50 $ | 15,00 $ | [In cache: 0,25 $](https://openai.com/api/pricing/) |
| Claude Sonnet 4.6 | 3,00 $ | 15,00 $ | Supplemento per i contesti lunghi, oltre 200K |
| Gemini 2.5 Pro | 2,00 $ | 12,00 $ | 2x oltre 128K token |

Ora ogni token conta. Ed ecco quello di cui nessuno parla: ogni server MCP che collegate brucia token in silenzio, a ogni prompt.

## L'ho misurato dal vivo sulla mia configurazione

Ho interrogato il mio ambiente di lavoro (personale) attraverso LeanProxy (il mio nuovo strumento) per avere numeri veri. Ecco cosa ho trovato:

| Server MCP | Strumenti disponibili | Token per richiesta |
| --- | --- | --- |
| Garmin | 100 | ~10.000 |
| GitHub | 41 | ~4.100 |
| Stitch (Google) | 12 | ~1.200 |
| Intervals.icu | 10 | ~1.000 |
| **Totale** | **163** | **~16.300 token** |

Sono circa **0,03-0,05 $ per richiesta** (a 2 o 3 $ per milione di token in input) solo per avere gli strumenti a disposizione. Anche se in una sessione usate GitHub soltanto due volte.

### Il costo reale: 3 sessioni di lavoro

Abbiamo simulato tre flussi di lavoro realistici.

#### Controllo sportivo del mattino (4 prompt)

```plaintext
garmin_get_stats → intervals_get_events → 
intervals_get_activity_intervals → intervals_add_or_update_event
```

Sono 4 chiamate a strumenti, ma un vero controllo del mattino non si ferma a 4 prompt. Guardate le statistiche, poi chiedete: "Ho recuperato?", "Sono pronto per allenarmi?", "Com'è rispetto alla settimana scorsa?", "Ci sono avvisi?", "Che intensità per oggi?", "Controlla l'effetto del meteo...", "Adatta il piano di domani di conseguenza...".

Più realisticamente: 15 prompt × 16.300 token = **~244.500 token**

* MCP nativo: ~244.500 token
* Con LeanProxy: ~2.000 token
* **Risparmio: ~99%**

#### Sessione di sviluppo (5 prompt)

```plaintext
github_search_repositories → github_get_file_contents → 
stitch_list_projects → stitch_generate_screen_from_text → 
github_create_pull_request
```

Ma una vera sessione di sviluppo non dura mai solo 5 prompt. Aprite l'IDE, chiedete una issue, ottenete il codice. Poi altri 10 prompt: "correggi questo bug", "aggiungi i test", "fai il refactoring", "perché fallisce?". Ognuno porta con sé lo schema MCP completo. Gli strumenti di GitHub e Stitch servono solo due volte, ma pagate per tutti i 163 strumenti a ogni singolo prompt.

Una ripartizione più realistica per una sessione di 15 prompt:

* Prompt 1-2: operazioni GitHub/Stitch (2 chiamate a strumenti)
* Prompt 3-15: codice, debug, refactoring (0 chiamate a strumenti)

Sono 15 prompt × 16.300 token (schema completo) = **244.500 token** solo per avere gli strumenti a disposizione.

* MCP nativo: ~244.500 token
* Con LeanProxy: ~2.500 token
* **Risparmio: ~99%**

#### Giornata completa (7 prompt)

```plaintext
garmin_get_training_readiness → intervals_get_events → 
stitch_list_projects → github_get_file_contents → 
stitch_generate_screen_from_text → garmin_log_food → github_push_files
```

Ma sono 7 chiamate a strumenti distribuite sulla giornata, non 7 prompt. Una vera giornata assomiglia piuttosto a questo:

* **Mattina** (prompt 1-3): guardare Garmin, pianificare la sessione in Intervals, rivedere la settimana scorsa
* **Metà giornata** (prompt 4-12): "Perché la mia frequenza cardiaca è salita?", "Com'erano distribuite le zone?", "Ho recuperato abbastanza?", "Pianifica la sessione di domani", "Adatta l'intensità in base al sonno"...
* **Sera** (prompt 13-15): registrare i pasti, rivedere l'effetto dell'allenamento, guardare la settimana prossima in Intervals
* **Sviluppo** (prompt 16-25): codice, correzioni, refactoring...

Sono 25 prompt × 16.300 token = **~407.500 token** solo per tenere caricati gli strumenti MCP.

* MCP nativo: ~407.500 token
* Con LeanProxy: ~4.000 token
* **Risparmio: ~99%**

## L'illusione della cache

Potreste pensare: "Ma c'è la cache dei prompt! 90% di sconto!"

[Non funziona così](https://www.aicosts.ai/learn/what-is-token-based-pricing). Le letture dalla cache (*cache hit*) si pagano comunque, non sono gratuite:

**Anthropic (Claude Sonnet 4.6)**:

| Categoria | Prezzo per 1M token |
| --- | --- |
| Input fuori cache | 3,00 $ |
| Scrittura in cache (5 min) | 3,75 $ (1,25x) |
| **Lettura dalla cache** | **0,30 $** (0,1x) |
| Output | 15,00 $ |

**OpenAI (GPT-4o)**:

| Categoria | Prezzo per 1M token |
| --- | --- |
| Input fuori cache | 2,50 $ |
| **Lettura dalla cache** | **1,25 $** (0,5x) |
| Output | 10,00 $ |

Le letture dalla cache NON sono gratuite, costano solo meno. E gli schemi degli strumenti MCP sono identici a ogni richiesta, quindi con il 100% di letture dalla cache avete:

```plaintext
16.300 token × costo della cache = token "effettivi" che continuate a pagare
Con Claude Sonnet: 16.300 × $0.30/M = ~$0.005/richiesta
Con GPT-4o: 16.300 × $1.25/M = ~$0.02/richiesta
```

Non è enorme, ma moltiplicato per tutte le sessioni sono soldi veri. E questo presuppone che la cache resti valida (il TTL è di 5 minuti con la maggior parte dei fornitori).

## Cosa cambia nel nostro modo di lavorare

Ecco il cambio di mentalità:

**Prima**: "Attivate tutti i server MCP, l'IA userà quello che le serve."

**Dopo**: "Attivate i server MCP su richiesta. L'IA chiederà quello che le serve."

Avere MCP pronto non significa caricare tutto in anticipo. Significa rendere disponibile la capacità attraverso un gateway intelligente, che carica gli schemi solo quando gli strumenti vengono davvero chiamati. Oppure... ricordarsi di attivare e disattivare i server secondo le necessità.

## Esistono altri proxy: perché crearne un altro?

Ci sono altre soluzioni di proxy MCP, ma ognuna ha i suoi limiti:

* [**dynamic-mcp**](https://github.com/asyrjasalo/dynamic-mcp): un approccio simile all'ottimizzazione dei token. All'inizio espone solo 2 strumenti (`get_dynamic_tools`, `call_dynamic_tool`) e carica il resto su richiesta. È scritto in Rust, supporta OAuth e ha lo stesso obiettivo. Non è molto diverso da LeanProxy, ma quando l'ho provato non sono riuscito a farlo funzionare bene con i server MCP che avevo. (Forse dovrei riprovare)

* [**mcp-proxy**](https://github.com/punkpeye/mcp-proxy): un proxy TypeScript per convertire stdio in HTTP/SSE. Utile per collegare trasporti diversi, ma senza ottimizzazione dei token: lascia passare tutti gli schemi.

* [**dynamic-mcp_route di LiteLLM**](https://github.com/BerriAI/litellm): fa parte del proxy LiteLLM. Ha [problemi noti di buffering SSE](https://github.com/BerriAI/litellm/issues/22073), quindi non è ideale per le risposte in streaming. Ed è piuttosto grande per un semplice proxy MCP da usare in locale (non è pensato per questo caso d'uso)

LeanProxy nasce per questo problema preciso: ridurre al minimo i token in eccesso supportando i trasporti stdio, HTTP e SSE, con la riga di comando al primo posto.

## LeanProxy: attenzione alle prestazioni

Scritto in Go per le prestazioni, non per la comodità di Python o Node:

```bash
# L'avvio è istantaneo
time leanproxy-mcp server run --stdio "npx -y @modelcontextprotocol/server-filesystem ./my-project"
# In pratica: <50 ms di avvio a freddo

# Prova a vuoto per il rapporto sui token risparmiati
leanproxy-mcp compactor --manifest ./mcp.json

# Gestione centralizzata dei server
leanproxy-mcp server list
```

Nessuna dipendenza pesante. Nessun npm install. Un solo binario.

## Esempi reali

### Prima: MCP nativo

```plaintext
$ leanproxy-mcp server list
# Mostra i 4 server configurati, ma con gli schemi completi
# in ogni prompt
NAME                 STATUS     TRANSPORT       COMMAND
--------------------------------------------------------------
garmin               enabled    stdio           uvx --python 3.12 --from git+https://github.com/Taxuspt/garmin_mcp garmin-mcp
Intervals.icu        enabled    stdio           /opt/homebrew/bin/uv run --with mcp[cli] --with-editable /opt/intervals-mcp-server mcp run /opt/intervals-mcp-server/src/intervals_mcp_server/server.py
stitch               enabled    http            https://stitch.googleapis.com/mcp
github               enabled    stdio           docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server

4 server(s)
```

### Dopo: con LeanProxy

```plaintext
$ leanproxy-mcp server run --stdio "npx -y @modelcontextprotocol/server-filesystem ./my-project"
# Solo lo schema del router: ~110 token

# Prima chiamata di uno strumento (es. garmin_get_stats):
# → Schema caricato su richiesta: ~500 token
# → Prompt successivi: in cache
```

### Vedere i token risparmiati

```plaintext
$ leanproxy-mcp compactor --manifest ~/.config/opencode/opencode.json
Token Report:
- Native MCP: 16,300 tokens/request
- LeanProxy: ~2,000 tokens/request
- Savings: 87%
```

## Perché è importante adesso

Nel 2026 le API di IA si pagano a consumo. Riprendiamo le sessioni misurate sopra, al prezzo di Claude Sonnet (3 $ per milione di token in input), con 4 server MCP attivi e senza cache:

| Uso | MCP nativo | Con LeanProxy | Differenza al mese (30 giorni) |
| --- | --- | --- | --- |
| La mia giornata completa (25 prompt) | 407.500 token, **~1,22 $/giorno** | ~4.000 token, ~0,01 $/giorno | **~36 $** |
| Giornata intensa (10 sessioni da 15 prompt) | 2.445.000 token, **~7,34 $/giorno** | ~25.000 token, ~0,08 $/giorno | **~218 $** |

Con una cache sempre valida, il costo nativo scende a circa un decimo. Non è una fortuna per una sola persona, ma ogni sviluppatore lo paga, ogni giorno, per strumenti che non servono quasi mai. E quei token occupano comunque il loro posto nella finestra di contesto.

*Correzione del 31 dicembre 2026: una prima versione di questo articolo parlava di ~515 $ al mese. Quel calcolo usava un prezzo per mille token circa 13 volte troppo alto.*

## Installare LeanProxy

Disponibile su GitHub: [https://github.com/mmornati/leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp)

> **Da leggere anche**: il [confronto tra MCP e CLI](https://blog.mornati.net/it/il-futuro-degli-strumenti-per-agenti-server-mcp-contro-cli-un-confronto-basato-sui-dati/), con le misure di laboratorio su un solo server. Questo articolo lo prosegue con misure in condizioni reali.

Per installarlo:

```bash
brew tap mmornati/leanproxy-mcp
brew install leanproxy-mcp

# Oppure scaricatelo dalle release
curl -fsSL https://github.com/mmornati/leanproxy-mcp/releases/latest/download/...
```

* * *

## E adesso?

Attivate i vostri server MCP con intelligenza. Tenete la capacità, eliminate la tassa.

Il futuro non è avere meno. È usare quello che serve, quando serve.
