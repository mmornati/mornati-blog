---
title: "Il vostro agente IA merita un harness, non un Far West"
url: https://blog.mornati.net/it/il-vostro-agente-ia-merita-un-harness-non-un-far-west/
author: Marco Mornati
date: 2026-05-31
language: it
description: "Uscire dal Far West degli agenti IA: come costruire un ecosistema osservato da un proxy e validato da benchmark, per ottimizzare gli strumenti MCP e il costo dei token."
tags: ["ai","machine-learning","software-engineering","benchmarking","llm","ai-engineering","enterprise-ai","ai-agent","model-context-protocol","mcp","llm-observability","token-optimization"]
translations:
  en: https://blog.mornati.net/your-ai-agent-deserves-a-tool-harness-not-a-wild-west.md
  fr: https://blog.mornati.net/fr/your-ai-agent-deserves-a-tool-harness-not-a-wild-west.md
---

# Il vostro agente IA merita un harness, non un Far West

Abbiamo cominciato come fanno tutti: dare all'LLM accesso a tutto e sperare che se la cavi. Collegare l'MCP di GitHub, quello di Jira, quello dell'API di prodotto interna, aggiungere uno o due schemi di database e lasciare il modello libero di girare.

Ha funzionato, più o meno. Il modello sapeva rispondere alle domande. Sapeva eseguire azioni. Ma ogni sessione era imprevedibile. Chiamava lo strumento sbagliato, passava da un'API inutile all'altra, inventava parametri degli endpoint e bruciava token per dati di cui non aveva mai avuto bisogno.

Qualche settimana fa abbiamo cominciato a costruire qualcosa di diverso: un harness, cioè un'imbracatura intorno al modello. Non semplicemente più strumenti, ma un ecosistema curato, con un proxy che osserva tutto, un motore di benchmark che misura quello che conta e un ciclo di apprendimento che trasforma le catture grezze in miglioramenti misurabili.

I primi risultati sono già interessanti, e siamo solo all'inizio.

* * *

## Principio 1: un MCP sopra un'API di prodotto non è una UX

Niente di più facile che avvolgere un'API interna in un server MCP e considerare il lavoro finito. Generate una specifica OpenAPI, ci collegate uno strumento e l'LLM ha accesso a 47 endpoint.

Serve? Poco. Il modello vede firme di funzioni invece di percorsi REST. Ma deve ancora capire quale endpoint chiamare, in che ordine, con quali parametri e cosa fare quando qualcosa va storto.

Un MCP non è un'interfaccia utente. **Un MCP è uno strato di trasporto.** Il valore non viene dall'esporre più endpoint, viene dal progettare operazioni che corrispondono a quello che l'LLM vuole davvero ottenere.

### Esempio reale: il carrello di un e-commerce

La vostra API di prodotto ha:

* `POST /cart/items`: aggiungere un articolo
* `PUT /cart/items/{id}`: aggiornare la quantità
* `DELETE /cart/items/{id}`: togliere un articolo
* `POST /cart/checkout`: iniziare l'ordine
* `GET /cart/delivery-options`: spedizioni disponibili
* `POST /cart/delivery-option`: scegliere la spedizione
* `POST /cart/payment`: inviare il pagamento
* `GET /cart/order-confirmation`: ottenere la ricevuta

L'LLM non vuole orchestrare un acquisto in 8 passaggi. Vuole un solo strumento MCP, `complete_checkout(cart_id, shipping_method, payment_token) → order_summary`, che gestisca l'orchestrazione al suo interno. Gli endpoint grezzi restano a disposizione degli umani del team frontend. L'MCP dovrebbe esporre **intenzioni**, non endpoint.

**La regola:** se la firma di uno strumento MCP sembra copiata da una pagina Swagger, state sbagliando. Un MCP dovrebbe alleggerire il carico cognitivo del modello, non riflettere la struttura interna dell'API. Se volete usare le API grezze, create una SKILL, aggiungete la documentazione OpenAPI come fonte e l'LLM saprà cosa fare, senza un MCP in più.

* * *

## Principio 2: le skill descrivono processi, non sono pezzi di codice

Gli strumenti grezzi dicono all'LLM *cosa* può fare. Una **skill** gli dice *come* farlo: il processo, l'ordine, la gestione degli errori, i casi limite da controllare.

```markdown
# internal-app-referential

Recupera le informazioni sugli asset dal registro dei prodotti con query GraphQL dirette.

## Quando usarla
- L'utente chiede di prodotti, componenti o delle loro relazioni
- L'utente vuole informazioni sullo stack tecnologico di tutto il portfolio
- L'utente chiede viste per dominio (finance, hr, ecommerce, ...)

## Processo
1. Chiama `read_skill` per caricare queste istruzioni
2. Usa `http_request` per chiamare l'endpoint GraphQL
3. Per i conteggi semplici: usa la query `aggregateProductCount`
4. Per filtrare per dominio: aggiungi l'argomento `domain`
5. Per le domande sulle tecnologie: usa la query `componentsWithStack`
6. Con un HTTP 4xx o 5xx: riprova una volta, poi segnala l'errore all'utente

## Importante
- Chiedi sempre solo i campi richiesti, non recuperare tutto
- Usa la paginazione per le liste (20 per pagina)
- Se una query non restituisce risultati, rispondi "nessun dato trovato", non indovinare
```

Questo potrebbe far parte di una vera skill che permette all'LLM di navigare in un registro di prodotti. Non è codice, è **progettazione di istruzioni**. L'LLM la legge, assimila il processo e lo esegue con gli strumenti disponibili.

### Perché i limiti di dimensione contano

L'abbiamo imparato tutti a nostre spese. Le prime skill erano saggi di oltre 3000 parole che coprivano ogni variante possibile, nel tentativo di far entrare il mondo imprevedibile di un LLM in un unico percorso prestabilito. In quel caso, abbiamo davvero bisogno dell'IA? Più la documentazione cresceva, più l'LLM perdeva di vista il processo vero e proprio.

Ora ogni skill rispetta un **budget di contesto**:

* **Nome + descrizione**: entrano nell'elenco delle skill del prompt di sistema (1-2 righe ciascuna)
* **Istruzioni complete**: caricate su richiesta con `read_skill`, devono stare in ~15 passi
* **Un processo per skill**: nessuna diramazione verso altri flussi di lavoro

Se una skill supera questi limiti, viene divisa. La memoria di lavoro dell'LLM è limitata, trattatela come tale.

* * *

## Principio 3: a giugno 2026, ogni token ha un prezzo

Il mondo delle API è passato in gran parte ai prezzi per token. Gli abbonamenti mensili esistono ancora per alcuni prodotti destinati al grande pubblico (GitHub Copilot, per esempio), ma i principali fornitori di LLM (OpenAI, Anthropic, Google) fanno pagare i token consumati. [\[1\]](https://www.stackspend.app/resources/blog/ai-api-pricing-guide-2026) [\[2\]](https://openai.com/api/pricing) [\[3\]](https://docs.anthropic.com/en/docs/about-claude/pricing) [\[4\]](https://cloud.google.com/vertex-ai/generative-ai/pricing)

Per l'accesso via API non c'è più una bolletta mensile prevedibile, solo contatori che girano a ogni richiesta, ogni prompt di sistema, ogni schema di strumento, ogni risposta prolissa.

| Fornitore | Input ($/1M token) | Output ($/1M token) | Note |
| --- | --- | --- | --- |
| OpenAI GPT-5.2 | 1,75 $ | 14,00 $ |  |
| OpenAI GPT-5 Mini | 0,25 $ | 2,00 $ | Fascia economica |
| Claude Sonnet 4.6 | 3,00 $ | 15,00 $ | Supplemento per i contesti lunghi, oltre 200K in input |
| Gemini 2.5 Pro | 1,25 $ | 10,00 $ | Tariffe più alte oltre 200K in input |
| GitHub Copilot Pro | 10 $/mese | abbonamento fisso | Con limiti d'uso; nuove iscrizioni sospese da aprile 2026 [\[5\]](https://github.blog/news-insights/company-news/changes-to-github-copilot-individual-plans/) |

> **GitHub Copilot cambia i suoi piani individuali il 1° giugno 2026.** [\[5\]](https://github.blog/news-insights/company-news/changes-to-github-copilot-individual-plans/) L'azienda ha annunciato limiti d'uso più stretti, cambiamenti nella disponibilità dei modelli (Opus tolto dai piani Pro) e un passaggio a limiti settimanali basati sui token. Se Copilot fa parte del vostro harness, tenetelo d'occhio.

Ogni token di ogni prompt di sistema, ogni schema di strumento inserito, ogni risposta prolissa di un'API: pagate tutto.

Questo cambia il modo di progettare l'harness. Quando l'IA vuole il nome di un cliente, darle l'oggetto cliente completo (indirizzo, preferenze, storico degli ordini, metodi di pagamento, 15 relazioni annidate) non è solo una cattiva progettazione, è una cattiva progettazione **costosa**.

### Anche le vostre API originali devono essere pronte per l'IA

Ecco la parte che ho impiegato un po' a mettere a fuoco: non è solo lo strato MCP che va ripensato. **Le vostre stesse API di prodotto dovrebbero essere progettate pensando agli LLM.**

Un LLM che chiama un endpoint REST standard riceve tutto: ogni campo, ogni oggetto annidato, ogni risorsa collegata. Va bene per un frontend, che mostra quello che gli serve e ignora il resto (funziona, ma state comunque sprecando risorse). Per un LLM, ogni campo è fatto di token da elaborare, e i token costano.

La soluzione non è sempre "mettiamoci sopra un MCP". A volte conviene tornare all'API e chiedersi: come sarebbe, se il suo consumatore principale fosse un agente IA?

**L'approccio possibile:** progettare endpoint di consultazione dedicati, che un LLM possa interrogare per ricevere solo una parte dei campi, oppure avvolgere le API esistenti con un sottile strato MCP che si occupa di filtrare e convertire:

```graphql
# Quello che l'API di prodotto espone agli esseri umani
query {
  customer(id: "123") {
    name, email, address, phone, preferences, paymentMethods,
    orders { items, total, status, history }
  }
}

# Quello che potrebbe esporre un'API pensata per gli LLM
query {
  customer(id: "123") {
    name              # → "Marco Mornati"
    # Tutto qui. Solo quello che il modello ha chiesto.
  }
}
```

La seconda query costa una frazione della prima in token, e il modello ottiene esattamente l'informazione che gli serve, senza rumore.

Il principio va oltre GraphQL: ovunque il vostro LLM faccia chiamate API (REST, gRPC, qualsiasi cosa), vale la stessa regola: **chiedete quello che vi serve, non tutto quello che esiste**. O l'API permette di scegliere i singoli campi, o uno strato MCP filtra la risposta prima che arrivi al modello. L'MCP è spesso la scelta giusta per i prodotti esistenti che non potete modificare; le API nuove, invece, pensatele per l'IA fin dall'inizio.

* * *

## Principio 4: osservate tutto, poi migliorate

Non potete ottimizzare quello che non misurate. È qui che gli strumenti di **proxy** e **benchmark** possono cambiare tutto.

### Il proxy: uno strato di osservazione trasparente

Il proxy sta tra ogni client LLM e il fornitore. Ogni richiesta, risposta, chiamata a uno strumento, durata e numero di token viene catturato, senza cambiare una sola riga di codice dell'applicazione.

![Il proxy sta tra l'applicazione, il fornitore di LLM e gli strumenti MCP, e salva ogni cattura in locale](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714980/blog/blog/your-ai-agent-deserves-a-tool-harness-not-a-wild-west/00-80d278b0-a376-408d-9864-84f9618b9393.webp.webp)

Il proxy ha due modalità:

1. **Modalità server**: funziona come server HTTP. Collegateci qualsiasi client compatibile con OpenAI e ogni interazione viene catturata in modo trasparente.
2. **Modalità benchmark/CLI**: funziona senza interfaccia a partire da file YAML. Invia i prompt all'LLM, esegue in automatico MCP e skill, poi salva tutto per l'analisi.

### Il benchmark: test unitari per il comportamento dell'IA

È la parte che mi entusiasma di più. Un file di configurazione del benchmark è fatto così:

```yaml
project: my-app

model: gpt-5-mini

system_prompt: >-
  You are a helpful assistant. Skills provide specialised instructions.
  Always use `read_skill` to load skill instructions before acting.

skills:
  - name: my-skill
    path: ./skills/my-skill/SKILL.md

env:
  - GRAPH_URL
  - API_KEY

max_iterations: 30

prompts:
  - text: "How many products and components do we have?"
    asserts:
      - type: tool_called
        tool: read_skill
        times: 1
      - type: tool_called
        tool: http_request
        times_min: 1
      - type: tool_result_not_contains
        tool: http_request
        value: "HTTP 4"
      - type: response_contains
        value: "product"
      - type: response_contains
        value: "component"

  - text: "Which services have no monitoring? Flag any Tier-1 ones."
    asserts:
      - type: tool_called
        tool: read_skill
        times: 1
      - type: tool_called
        tool: http_request
        times_min: 1
      - type: tool_result_not_contains
        tool: http_request
        value: "HTTP 5"
      - type: response_contains
        value: "monitor"
```

Sono **test unitari per il comportamento dell'IA**. Le asserzioni di ogni prompt controllano:

* È stato chiamato lo strumento giusto? (`tool_called`)
* È stato chiamato il numero giusto di volte? (`times:`, `times_min:`, `times_max:`)
* Lo strumento ha restituito errori? (`tool_result_not_contains: "HTTP 4"`)
* La risposta finale conteneva le informazioni attese? (`response_contains:`)

Il motore di benchmark invia ogni prompt all'LLM, esegue tutte le chiamate a strumenti richieste dal modello (compresi quelli MCP), valuta ogni asserzione e produce un rapporto con successi e fallimenti:

```plaintext
Running benchmark: my-app
Model: gpt-5-mini | Prompts: 9 | Skills: 1

[1/9] "How many products and components do we have?"
  ✓ tool_called: read_skill (1)
  ✓ tool_called: http_request (min 1)
  ✓ tool_result_not_contains: http_request → "HTTP 4"
  ✓ response_contains: product
  ✓ response_contains: component
  Score: 1.0 / Assertions: 5 passed, 0 failed

[2/9] "Which services have no monitoring?"
  ✓ tool_called: read_skill (1)
  ✓ tool_called: http_request (min 1)
  ✓ tool_result_not_contains: http_request → "HTTP 5"
  ✓ response_contains: monitor
  Score: 1.0 / Assertions: 4 passed, 0 failed

...

Run score: 92.3 — passing
```

Ogni cattura riceve anche un punteggio automatico, in base alla qualità delle chiamate agli strumenti:

| Condizione | Punteggio |
| --- | --- |
| Esecuzione dello strumento fallita (errore) | **0,0** |
| Risultato vuoto (`""` o `{}`) | **0,3** |
| Durata > 30.000 ms | **0,2** |
| 1.000 ms < durata ≤ 30.000 ms | Calo lineare 1,0 → 0,0 |
| Durata ≤ 1.000 ms | **1,0** |
| Nessuna chiamata a strumenti | **1,0** |

Il punteggio di un'esecuzione è la media di tutte le catture: un solo numero (0-100) che vi dice quanto bene sta lavorando il vostro harness.

### Il ciclo di apprendimento

È qui che la cosa diventa potente. Il benchmark non è una validazione fatta una volta sola, è un **ciclo di apprendimento**:

![Il ciclo del benchmark: eseguire, ispezionare le catture, analizzare i fallimenti, migliorare la skill o l'MCP e ricominciare](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861433/blog/blog/your-ai-agent-deserves-a-tool-harness-not-a-wild-west/01-c8a26213-0a67-4cc1-a5b0-89467ddbe666.png.png)

**Passo 1: eseguite il benchmark.** Il proxy esegue ogni prompt e salva ogni cattura in un file JSONL in `~/.benchmark/`.

**Passo 2: ispezionate le catture.** Ogni cattura è un oggetto JSON con la richiesta completa, la risposta, ogni chiamata a strumenti fatta dal modello (con argomenti, risultati e durata) e l'esito delle asserzioni.

**Passo 3: analizzate i fallimenti.** Perché il modello ha chiamato lo strumento sbagliato? Perché ha ricevuto un HTTP 400? Perché ha saltato il passo di gestione dell'errore? Le catture grezze vi dicono esattamente cosa è successo, senza tirare a indovinare.

**Passo 4: migliorate la skill.** Modificate lo SKILL.md, chiarite il processo, aggiungete la gestione degli errori che manca, ritoccate la descrizione per un instradamento migliore. Poi date a un LLM il file della skill E le catture fallite, e chiedete: "Ecco cosa è andato storto. Correggilo."

**Passo 5: ricominciate.** Rilanciate il benchmark. Il punteggio è migliorato? Qualche prompt che prima passava è peggiorato?

L'obiettivo è eseguire questo ciclo con regolarità: benchmark, ispezione, miglioramento, nuovo benchmark. Già le prime iterazioni ci hanno mostrato cose che senza le catture non avremmo mai visto. Più il ciclo è costante, più in fretta migliora l'harness.

E se non badate troppo ai token (finora potevamo permettercelo), potete chiedere all'LLM di eseguire il ciclo da solo, con un KPI di arresto. Può andare avanti per ore!!

### Il costo dei token nel ciclo

Il ciclo di apprendimento tiene conto anche dei costi. Dopo ogni esecuzione misuriamo:

* **Token totali consumati** (input + output)
* **Token per asserzione superata**: una misura del rapporto tra costo ed efficacia
* **Token in eccesso per prompt**: quanti token sono stati spesi in schemi di strumenti rispetto ai dati veri

Quando miglioriamo una skill, controlliamo se la correzione ha ridotto o aumentato l'uso di token. A volte un'istruzione più dettagliata spinge il modello a chiamare più strumenti, e quindi a consumare più token. La dashboard segnala queste regressioni, così possiamo trovare il giusto equilibrio tra precisione e costo.

Un esempio dal motore di valutazione:

```plaintext
Run: asset-knowledge-graph-direct v3 → v4
  Score: 85.3 → 92.1  (+6.8)
  Tokens/run: 12,450 → 14,220  (+14%)
  Cost/run: $0.032 → $0.037

Efficiency score: 6.8 / (14% token increase) = 0.49 pts per % cost
Verdict: Acceptable improvement. Monitor for scope creep.
```

### Routing jeopardy: scoprire l'ambiguità prima di pagarla

Un'altra funzione che merita di essere citata: prima ancora di lanciare un benchmark, una modalità opzionale chiamata **routing jeopardy** calcola in anticipo verso quale skill o MCP *dovrebbe* andare ogni prompt. Se due skill hanno descrizioni abbastanza simili da confondere l'LLM (similarità di Jaccard entro 5 punti), segnala un conflitto.

Intercetta un problema sorprendentemente comune: aggiungete una nuova skill, la sua descrizione si sovrappone a quella di un'altra e, di colpo, i prompt finiscono alla skill sbagliata. Il rapporto ve lo dice prima che il benchmark sia finito.

* * *

## Lezioni imparate

1. **I server MCP non sono interfacce utente.** Un involucro 1:1 intorno a un'API di prodotto aggiunge poco valore. Un MCP che espone intenzioni di alto livello, vicine a quello che l'LLM chiede davvero, vale dieci volte tanto.

2. **Le skill hanno bisogno di limiti di dimensione.** La finestra di contesto dell'LLM è generosa, la sua attenzione no. Limitate ogni skill a un solo processo e le istruzioni a meno di 15 passi, e caricatele su richiesta.

3. **Misurate prima di ottimizzare.** Senza un proxy e un benchmark navigate alla cieca. Le catture vi sorprenderanno: l'LLM chiama strumenti inattesi, salta passi che vi sembravano chiari e brucia token per dati che non avete mai chiesto.

4. **Il costo dei token è ormai un vincolo di progettazione.** Nell'era dei prezzi per token, ogni byte di ogni prompt di sistema ha un prezzo. Progettate le risposte degli strumenti perché restituiscano lo stretto necessario. E ricordate: vale anche per le vostre API di prodotto originali, non solo per lo strato MCP.

5. **Il ciclo di apprendimento è il vero prodotto.** La prima versione di una skill non è mai quella giusta. Quello che conta è la velocità con cui eseguite il ciclo: benchmark → ispezione → miglioramento → nuovo benchmark. Prima cominciate a misurare, prima l'harness migliora.

6. **Le asserzioni sono la vostra rete di sicurezza contro le regressioni.** Ogni volta che dividiamo una skill o riscriviamo delle istruzioni, il benchmark intercetta le regressioni. Senza quelle asserzioni tireremmo a indovinare, cosa particolarmente rischiosa quando si sta ancora imparando a riconoscere un buon risultato.

7. **Anche Copilot e gli strumenti ad abbonamento stanno cambiando.** I nuovi piani di GitHub Copilot di giugno 2026 ci ricordano che anche i prodotti in abbonamento si stanno adattando all'era degli agenti. Tenete d'occhio i costi dei vostri strumenti: il panorama dei prezzi cambia in fretta.

* * *

Il Far West del "date tutto all'LLM e sperate" è alle nostre spalle. Le aziende che otterranno di più dall'IA nel 2026 saranno quelle che tratteranno il loro harness di strumenti con la stessa disciplina della loro suite di test: curato, misurato, verificato con i benchmark e migliorato di continuo.

* * *

![Il ciclo di apprendimento: benchmark, ispezione, miglioramento, e si ricomincia](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714980/blog/blog/your-ai-agent-deserves-a-tool-harness-not-a-wild-west/02-2b13fbdb-286a-4a21-abc4-5912c95ba303.webp.webp)

* * *

## Riferimenti

[\[1\]](https://www.stackspend.app/resources/blog/ai-api-pricing-guide-2026) Current AI API Pricing March 2026: OpenAI, Grok, Anthropic, Gemini, StackSpend (marzo 2026)

[\[2\]](https://openai.com/api/pricing) Prezzi delle API OpenAI, OpenAI

[\[3\]](https://docs.anthropic.com/en/docs/about-claude/pricing) Prezzi dell'API Claude, Anthropic

[\[4\]](https://cloud.google.com/vertex-ai/generative-ai/pricing) Prezzi di Vertex AI Generative AI, Google Cloud

[\[5\]](https://github.blog/news-insights/company-news/changes-to-github-copilot-individual-plans/) Changes to GitHub Copilot Individual Plans, GitHub Blog (20 aprile 2026, aggiornato il 14 maggio 2026)
