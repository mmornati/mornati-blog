---
title: "Dentro la scatola nera di Copilot: l'osservabilità della generazione di codice"
url: https://blog.mornati.net/it/dentro-la-scatola-nera-di-copilot-losservabilita-della-generazione-di-codice/
author: Marco Mornati
date: 2026-06-15
language: it
description: "Quali strumenti ha chiamato Copilot, in che ordine e con quale contesto? Due modi per scoprirlo: le viste di debug di VS Code e una pipeline OpenTelemetry con la dashboard Aspire."
tags: ["ai","debugging","observability","llm","copilot","open-telemetry"]
translations:
  en: https://blog.mornati.net/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation.md
  fr: https://blog.mornati.net/fr/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation.md
---

# Dentro la scatola nera di Copilot: l'osservabilità della generazione di codice

## Introduzione: la scatola nera della generazione di codice

Quando chiedete a GitHub Copilot di scrivere una funzione, rifattorizzare un modulo o spiegare un codice complesso, la risposta esce da un modello probabilistico. Un programma classico dà sempre lo stesso risultato per lo stesso input. Un LLM (Large Language Model) invece genera ogni token secondo una distribuzione di probabilità sul suo vocabolario. Lo stesso prompt può dare risposte diverse, e il ragionamento che ha portato a scegliere uno strumento o una sequenza di passi resta opaco.

È un vero problema per chi deve fidarsi di Copilot, farne il debug o controllarlo. Quali strumenti ha chiamato davvero l'LLM? Come è stato costruito il prompt a partire dal vostro contesto e dalla vostra domanda? L'agente ha seguito i passi previsti, o ha preso una scorciatoia che può portare a un deploy sbagliato o a un rischio di sicurezza?

L'osservabilità permette di guardare dentro. Raccogliendo una telemetria strutturata (tracce, span e attributi), vediamo che cosa ha fatto l'LLM: quali strumenti ha chiamato, in che ordine, con quali parametri, e come è nata la risposta. Questo articolo presenta due approcci: le viste di debug integrate in VS Code e una pipeline OpenTelemetry (OTEL) completa. Entrambi si preparano senza grande fatica.

## Il "pensiero" dell'LLM e l'osservabilità

### Che cosa vuol dire "pensare" per un modello probabilistico

Viene spontaneo parlare di "pensiero" o "ragionamento" per un LLM. In realtà non ragiona come una persona: genera un token dopo l'altro, con una probabilità che dipende dal prompt e dai token già generati. Quello che possiamo osservare non è questo processo interno, ma le decisioni di alto livello: quali strumenti chiamare, in che ordine e con quale contesto.

Per esempio, se qualcuno chiede "Fai il deploy in produzione", l'LLM può chiamare uno strumento `bash` per lanciare uno script, poi `read_bash` per leggere il risultato, e infine una skill aziendale che impone un'approvazione. Ognuno di questi passi è un'azione distinta, che si può registrare in una traccia. Il ragionamento che a volte compare nella risposta ("Prima controllo il branch...") fa parte del testo generato: non ha un suo span, e si vede solo se la cattura del contenuto è attiva.

### Che cosa mostra l'osservabilità (e che cosa no)

**Visibile:**

* Quali strumenti sono stati chiamati, in che ordine e con quali parametri (per esempio il comando passato a `bash`).
* Come è stato costruito il prompt a partire dalla domanda, dal contesto dell'editor e dai file recuperati.
* Le chiamate agli agenti: quale agente è stato usato, e il tipo di operazione (`invoke_agent`, `chat`, `execute_tool`).
* I tempi: quanto è durata ogni chiamata a uno strumento o ogni passo.

**Non visibile:**

* La generazione interna, token per token. La cattura del contenuto registra il prompt e la risposta, non quello che succede in mezzo.
* Perché l'LLM ha scelto uno strumento invece di un altro. Si vede che `bash` è stato chiamato, non il motivo.
* La distribuzione di probabilità o il livello di fiducia di ogni token: la strumentazione attuale di Copilot non li espone.

È importante capire questi limiti: l'osservabilità dà un registro dettagliato di quello che è successo, non il ragionamento interno del modello. È uno strumento di diagnosi, non una macchina per leggere nel pensiero.

## Metodo 1: le viste di debug di VS Code

VS Code ha [due viste di debug](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view) per esaminare una sessione di chat e vedere come sono stati trattati i vostri prompt e il contesto. Aprite la Command Palette (`Ctrl+Shift+P` o `Cmd+Shift+P`) e lanciate uno di questi comandi:

* **"Developer: Open Agent Debug Logs"** mostra gli eventi di una sessione in ordine: richieste al modello, chiamate agli strumenti, input e output. Ha anche un diagramma degli agenti, e può esportare la sessione in un file JSON OpenTelemetry.
* **"Developer: Show Chat Debug View"** mostra i dettagli di ogni richiesta al modello: prompt di sistema, prompt dell'utente, contesto, definizioni degli strumenti, risposta e risposte degli strumenti.

Queste viste sono molto utili per vedere esattamente quale contesto è stato inviato, o verificare che un'istruzione sia stata seguita. Hanno anche dei limiti:

* Lavorano su una sessione alla volta, sulla vostra macchina.
* Non aggregano metriche tra sessioni o utenti, e non c'è uno storico da interrogare.
* Esistono solo in VS Code, non nell'app desktop di Copilot né in altri editor.

Quando usarle: per un controllo rapido, senza installare niente. Per esempio, per confermare che l'LLM veda il contenuto giusto di un file, o capire perché un prompt è stato frainteso. Per confrontare le sessioni e conservare i dati serve la pipeline completa.

## Metodo 2: osservabilità completa con OpenTelemetry

### L'architettura

```plaintext
Copilot (VS Code o app desktop)
    → Esportatore OTLP (HTTP o gRPC)
    → OpenTelemetry Collector
    → Dashboard Aspire (o un altro backend)
```

Copilot invia le tracce a un indirizzo OTLP. L'OpenTelemetry Collector le riceve, le elabora (raggruppamento, filtri, arricchimento) e le passa a uno strumento di visualizzazione. In locale, la dashboard Aspire è un'interfaccia semplice e autonoma che mostra tracce, span e metriche.

Le variabili d'ambiente principali:

* `COPILOT_OTEL_ENABLED`: `true` per attivare l'esportazione OpenTelemetry.
* `OTEL_EXPORTER_OTLP_ENDPOINT`: l'URL del ricevitore OTLP (per esempio `http://localhost:4318`). Il protocollo predefinito è HTTP; per gRPC impostate `COPILOT_OTEL_PROTOCOL` a `grpc` e usate la porta `4317`.
* `COPILOT_OTEL_CAPTURE_CONTENT`: `true` per aggiungere il testo completo di prompt e risposte agli attributi degli span. **Usatela con cautela**: le tracce diventano molto grandi e possono esporre codice sensibile.

> **Nota:** queste opzioni cambiano in fretta: confrontatele con la pagina ufficiale di VS Code, [Monitor agent usage with OpenTelemetry](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents). A dicembre 2026 documenta due famiglie di impostazioni. `github.copilot.chat.otel.*`, usata qui, riguarda le sessioni locali e quelle delle estensioni; le locali sono deprecate, con rimozione annunciata per febbraio 2027. `chat.agentHost.otel.*`, ancora sperimentale, riguarda le nuove sessioni Agent Host, con le stesse chiavi `enabled`, `exporterType`, `otlpEndpoint` e `captureContent`.

### Configurare VS Code

In VS Code si fa tutto in `settings.json`, con le chiavi `github.copilot.chat.otel.*`:

```json
{
  "github.copilot.chat.otel.enabled": true,
  "github.copilot.chat.otel.exporterType": "otlp-http",
  "github.copilot.chat.otel.otlpEndpoint": "http://localhost:4318",
  "github.copilot.chat.otel.captureContent": true
}
```

Sostituite l'indirizzo con quello del vostro collector. Per gRPC impostate `exporterType` a `otlp-grpc` e la porta a `4317`. Lasciate `captureContent` a `false` se non volete prompt e codice nelle tracce.

Se dopo una domanda in chat non arriva nessuna traccia, lanciate "Developer: Reload Window" e riprovate.

### Configurare l'app desktop di Copilot (macOS)

Per l'app desktop di Copilot non ho trovato una pagina ufficiale su OpenTelemetry. Quello che segue le dà le stesse variabili d'ambiente di VS Code, con un file plist LaunchAgent. Vale solo per macOS; per Windows e Linux vedete le considerazioni pratiche.

1. Create il file `~/Library/LaunchAgents/com.github.copilot.otel.plist` con questo contenuto:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.github.copilot.otel</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/bin/open</string>
        <string>/Applications/GitHub Copilot.app</string>
    </array>
    <key>EnvironmentVariables</key>
    <dict>
        <key>COPILOT_OTEL_ENABLED</key>
        <string>true</string>
        <key>OTEL_EXPORTER_OTLP_ENDPOINT</key>
        <string>http://localhost:4318</string>
        <key>COPILOT_OTEL_CAPTURE_CONTENT</key>
        <string>false</string>
    </dict>
    <key>RunAtLoad</key>
    <true/>
</dict>
</plist>
```

2. Chiudete l'app Copilot, poi caricate il LaunchAgent:

    ```bash
    launchctl load ~/Library/LaunchAgents/com.github.copilot.otel.plist
    ```

    `RunAtLoad` apre l'app con le variabili.

Le variabili arrivano all'app solo se è il LaunchAgent ad avviarla: chiudetela quindi prima di caricare il file. Per verificare, guardate l'ambiente del processo con `ps eww $(pgrep -f "GitHub Copilot")`.

**Nota:** su Windows impostate le variabili in "Proprietà del sistema → Variabili d'ambiente" o con uno script di avvio. Su Linux usate un override di un servizio systemd, o uno script che esporta le variabili prima di avviare l'app.

### Un collector locale con Docker

Per raccogliere e vedere le tracce in locale servono un OpenTelemetry Collector e una dashboard. La strada più semplice è Docker Compose, con la distribuzione Contrib del collector e la dashboard Aspire.

Create un file `docker-compose.yml`:

```yaml
services:
  otel-collector:
    image: otel/opentelemetry-collector-contrib:latest
    command: ["--config=/etc/otel-collector-config.yaml"]
    volumes:
      - ./otel-collector-config.yaml:/etc/otel-collector-config.yaml:ro
    ports:
      - "127.0.0.1:4317:4317"   # gRPC
      - "127.0.0.1:4318:4318"   # HTTP
    depends_on:
      - aspire-dashboard

  aspire-dashboard:
    image: mcr.microsoft.com/aspire/dashboard:latest
    ports:
      - "127.0.0.1:18888:18888"   # Interfaccia della dashboard
    environment:
      # Nessun login: va bene solo su localhost
      ASPIRE_DASHBOARD_UNSECURED_ALLOW_ANONYMOUS: "true"
```

Poi il file di configurazione del collector, `otel-collector-config.yaml`:

```yaml
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: "0.0.0.0:4317"
      http:
        endpoint: "0.0.0.0:4318"

processors:
  batch:
    timeout: 1s
    send_batch_size: 1024

connectors:
  span_metrics:
    dimensions:
      - name: gen_ai.operation.name
        default: unknown
      - name: gen_ai.tool.name
        default: unknown
      - name: github.copilot.tool.parameters.skill_name
        default: unknown

exporters:
  otlp/aspire:
    endpoint: "aspire-dashboard:18889"   # Porta OTLP gRPC del container Aspire
    tls:
      insecure: true

  debug:
    verbosity: basic

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [batch]
      exporters: [otlp/aspire, span_metrics, debug]
    metrics:
      receivers: [otlp, span_metrics]
      processors: [batch]
      exporters: [otlp/aspire]
```

Le dimensioni importanti per un LLM:

* `gen_ai.operation.name`: il tipo di operazione (`invoke_agent`, `chat`, `execute_tool`).
* `gen_ai.tool.name`: il nome dello strumento chiamato (per esempio `read_file`, `file_search`, `bash`).
* `github.copilot.tool.parameters.skill_name`: per una skill, il suo nome.

Il [connettore `span_metrics`](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/connector/spanmetricsconnector/README.md) (chiamato `spanmetrics` nelle vecchie versioni) genera metriche a partire dalle tracce: è un esportatore della pipeline delle tracce e un ricevitore di quella delle metriche. Permette di seguire nel tempo l'uso degli strumenti e i tipi di operazione.

### Avviare e verificare

1. Lanciate `docker compose up` nella cartella del file `docker-compose.yml`.
2. Aspettate che collector e dashboard siano partiti (cercate "Everything is ready" nei log).
3. Aprite la dashboard Aspire su `http://localhost:18888`.
4. In VS Code o nell'app Copilot (con OTEL attivo) fate una domanda. Le tracce dovrebbero comparire in pochi secondi.

Un clic su una traccia mostra i suoi span a cascata, ognuno con i suoi attributi. Nell'esempio qui sotto, lo span radice `invoke_agent` ha uno span figlio per ogni chiamata al modello (`chat`) e per ogni chiamata a uno strumento (`execute_tool`). Ci sono la durata, i parametri dello strumento e, se la cattura del contenuto è attiva, il testo completo del prompt e della risposta.

![Traccia di una richiesta a Copilot nella dashboard Aspire: uno span invoke_agent di 17 secondi con i suoi span figli embeddings, chat ed execute_tool](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860075/blog/blog/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation/00-36dfb6ae-e059-4779-bfb3-bee7cd22f303.png.png)

## Capire i dati di una traccia

### Che cosa rappresenta ogni span

Una traccia tipica di Copilot è organizzata così:

* **Lo span radice**, `invoke_agent <agente>`: un'esecuzione dell'agente. Tra gli attributi ci sono `gen_ai.operation.name` (`invoke_agent`), `gen_ai.agent.name` e `gen_ai.conversation.id`, l'identificativo della sessione.
* **Gli span figli**:
    * `chat <modello>`: una chiamata al modello, con `gen_ai.request.model`, `gen_ai.usage.input_tokens` e `gen_ai.usage.output_tokens`.
    * `execute_tool <strumento>`: una chiamata a uno strumento, con `gen_ai.tool.name`. Con la cattura del contenuto attiva, `gen_ai.tool.call.arguments` e `gen_ai.tool.call.result` contengono i parametri e il risultato.
    * Per una skill, `github.copilot.tool.parameters.skill_name` contiene il suo nome.
* **I sotto-agenti**: un nuovo span `invoke_agent`, sotto lo span `execute_tool` che lo ha avviato.
* **Le chiamate MCP**: anche loro span `execute_tool`, con `github.copilot.tool.parameters.mcp_tool_name`.

> **Nota:** i nomi degli attributi possono cambiare con la versione di Copilot. L'elenco aggiornato è nella [pagina ufficiale](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents).

### Leggere il filo del "pensiero"

Leggendo gli span in ordine ricostruite il percorso dell'LLM. Per esempio:

1. L'utente chiede: "Fai il deploy in produzione."
2. Span radice: `invoke_agent`.
3. Span figlio: `execute_tool bash` con il comando `git status`.
4. Span figlio: `execute_tool read_bash` con l'output "On branch main, clean working tree."
5. Span figlio: `execute_tool bash` con il comando `./deploy.sh`.
6. Span figlio: `execute_tool` con la skill aziendale `deploy_approval`.

Questa traccia mostra che l'LLM ha prima controllato il branch, poi lanciato lo script di deploy, e infine chiamato la skill di approvazione. Con la cattura del contenuto attiva, gli attributi danno anche i comandi e i parametri esatti, il prompt che ha portato a ogni chiamata e la risposta che ha generato il passo successivo.

Non sono i "pensieri" del modello, ma un registro preciso delle sue azioni. È prezioso quando l'LLM chiama uno strumento che non vi aspettavate, o salta un controllo importante.

### Metriche dalle tracce

Il connettore `span_metrics` produce due metriche dalle tracce, `traces.span.metrics.calls` e `traces.span.metrics.duration`, divise secondo le dimensioni viste sopra. Copilot invia anche le sue metriche, come `gen_ai.client.token.usage` e `copilot_chat.tool.call.count`. Potete vederle nella dashboard Aspire, o esportarle verso Prometheus e Grafana. Per esempio:

* **Numero di chiamate agli strumenti** per `gen_ai.tool.name`: quante volte è stato usato ognuno.
* **Distribuzione delle operazioni** per `gen_ai.operation.name`: la quota di span `chat`, `invoke_agent` ed `execute_tool`.
* **Uso delle skill** per `github.copilot.tool.parameters.skill_name`: quali servono di più.
* **Percentili di durata** delle chiamate agli strumenti e delle sessioni.

Queste metriche aiutano a capire come lavora un team, e a scovare i rallentamenti o uno strumento usato in modo inatteso.

## Considerazioni pratiche

### L'effetto sulle prestazioni

Senza la cattura del contenuto, l'esportazione OpenTelemetry costa pochissimo: gli span partono a gruppi, in modo asincrono. Con `COPILOT_OTEL_CAPTURE_CONTENT` le tracce possono diventare enormi (migliaia di token per prompt e risposta), e pesano sulla memoria del collector e sulla rete.

**Il mio consiglio:** attivate la cattura del contenuto solo durante una sessione di debug mirata. Tenete il processore `batch` per ridurre il numero di richieste. In produzione, valutate il campionamento (per esempio l'1% delle tracce).

### Sicurezza e privacy

Il file Docker Compose qui sopra pubblica le porte solo su `127.0.0.1`, e la dashboard non ha login. Va bene per lo sviluppo locale, ma su una macchina condivisa o in produzione dovreste:

* Limitare l'accesso di rete, e togliere `ASPIRE_DASHBOARD_UNSECURED_ALLOW_ANONYMOUS` per riavere il token di accesso.
* Aggiungere TLS e una chiave API al ricevitore OTLP.
* Usare un'estensione di autenticazione nel collector.

La cattura del contenuto può registrare codice sensibile, segreti o informazioni interne. Pensate a quanto tempo conservare i dati, e scegliete un archivio che sappia cancellarli in automatico. Non lasciate mai questa cattura attiva in un ambiente condiviso senza controllare che cosa viene registrato.

### Le differenze tra piattaforme

* **VS Code**: la configurazione è la stessa su Windows, macOS e Linux, in `settings.json`.
* **App desktop di Copilot**: il LaunchAgent vale solo per macOS. Su Windows passate dalle variabili d'ambiente di sistema, o da uno script che fa `set COPILOT_OTEL_ENABLED=true` prima di avviare l'app. Su Linux usate un override systemd con `Environment=`, o uno script che esporta le variabili.
* **Collector e dashboard**: Docker Compose funziona ovunque. Se VS Code gira in un dev container, `localhost` è quel container: usate `host.docker.internal` per l'indirizzo OTLP.

## Per andare oltre

### Altri strumenti di visualizzazione

La dashboard Aspire è comoda in locale, ma va bene qualsiasi backend compatibile con OpenTelemetry:

* **Jaeger**: un classico del tracing distribuito, con buone ricerche e grafi delle dipendenze. Riceve direttamente OTLP: tenete l'esportatore `otlp` e cambiate l'indirizzo.
* **Zipkin**: simile a Jaeger, con un'interfaccia più semplice.
* **Grafana Tempo**: un archivio di tracce economico e scalabile, integrato con Grafana.

Aspire è il più semplice (una sola immagine Docker). Jaeger e Tempo offrono più ricerche e aggregazioni, soprattutto con grandi volumi. Per un team, Grafana Tempo con il resto dello stack Grafana riunisce metriche, log e tracce.

### Collegare una traccia a una sessione di chat

Per fare debug di uno scambio preciso bisogna ritrovare la sua traccia. Copilot aggiunge agli span un `gen_ai.conversation.id`, oltre all'identificativo della traccia. Potete cercarlo nella dashboard, o esportare le tracce verso un sistema di log.

Per andare più a fondo, aggiungete i vostri attributi con la variabile `OTEL_RESOURCE_ATTRIBUTES` (il nome di un team o di una macchina, per esempio).

### I vostri agenti e server MCP

Se avete costruito agenti o server MCP usati da Copilot, strumentateli con OpenTelemetry per avere tracce complete:

* Aggiungete attributi agli span dei vostri strumenti, con l'SDK OpenTelemetry del vostro linguaggio (Python, Node.js, Go ecc.).
* Se la richiesta arriva con un header `traceparent` (HTTP), usatelo come padre dei vostri span.
* Mandate i vostri span allo stesso collector, e verificate che compaiano sotto la traccia di Copilot.

Così vedrete tutto il percorso: dalla domanda dell'utente alla scelta degli strumenti da parte di Copilot, fino al vostro codice.

## Riassunto e consigli

**Le viste di debug di VS Code, quando:**

* Fate un debug rapido di un solo scambio.
* Non volete installare niente.
* Vi basta una sessione alla volta, senza metriche né storico.

**La pipeline OTEL completa, quando:**

* Volete conservare le tracce e confrontare le chiamate agli strumenti tra le sessioni.
* Volete aggregare metriche su più sessioni o utenti.
* Fate debug di scambi complessi, con skill aziendali o strumenti MCP.
* Costruite i vostri agenti.

**Partenza rapida con VS Code:**

1. Aggiungete le quattro impostazioni `github.copilot.chat.otel.*` a `settings.json`.
2. Lanciate il Docker Compose della sezione sul collector locale.
3. Usate Copilot: le tracce compaiono su `http://localhost:18888`.

**Per un team:**

* Installate il collector come servizio condiviso (in un cluster Kubernetes o su una VM).
* Scegliete un backend scalabile come Grafana Tempo o Jaeger.
* Attivate la cattura del contenuto solo su richiesta, con regole di conservazione.
* Strumentate i vostri agenti e server MCP.

Guardando dentro la scatola nera di Copilot avrete gli elementi per verificare i suoi risultati, capire i suoi errori e migliorare il vostro modo di sviluppare con l'IA.

## Fonti

* [Documentazione di OpenTelemetry](https://opentelemetry.io/docs/): configurazione del collector e protocollo OTLP.
* [Monitor agent usage with OpenTelemetry, VS Code](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents): impostazioni, variabili d'ambiente, span e metriche.
* [Dashboard Aspire in modalità autonoma](https://aspire.dev/dashboard/standalone/): immagine, porte e login.
* [OpenTelemetry Collector Contrib](https://github.com/open-telemetry/opentelemetry-collector-contrib): il connettore `span_metrics` e il processore `batch`.
* [Debug chat interactions, VS Code](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view): le due viste di debug.

*Correzione del 31 dicembre 2026: le impostazioni, la configurazione del collector, i nomi degli span e i comandi di debug della prima versione non corrispondevano alla documentazione ufficiale. Sono stati corretti a partire da questa.*
