---
title: "Lavorare dal telefono come davanti al PC: Claude Code tra il cloud, un Mac e un Linux senza schermo"
categories:
- ai-coding-agents
tags:
- ai
- claude-code
- remote-control
- ai-agents
- linux
- systemd
- self-hosting
- security
- workflow
date: '2027-01-04T09:00:00+01:00'
draft: false
slug: claude-code-dal-telefono-al-server-cloud-mac-linux
translationKey: claude-code-phone-cloud-devices
cover: cover.jpg
showHero: true
description: "Sempre più spesso mando una richiesta a Claude dal telefono, senza aprire un PC. Il cloud ne fa una buona parte, ma non vede la mia rete, i miei servizi né i miei dati. Ecco come Claude Code passa dal cloud a una delle mie macchine, come ho trasformato un piccolo Linux senza schermo in una macchina sempre disponibile (servizio systemd compreso), e dove mettere i segreti perché Claude li usi senza leggerli."
summary: "Tre modi per dare una vera macchina a Claude da un telefono: una sessione cloud che prende in prestito il tuo computer, un progetto che gli manda un compito, o una sessione aperta direttamente lì. Cosa chiede ognuno, come configurare un ambiente cloud e i suoi segreti di rete, come installare Remote Control come servizio permanente su un Linux senza schermo, e i limiti da conoscere prima di lasciar lavorare un agente in casa."
keyfigure: 'Un telefono, un cloud, due macchine'
---

Un anno fa, chiedere qualcosa a un agente di codice voleva dire aprire il portatile, aprire un terminale, andare nella cartella giusta. Oggi mi capita sempre più spesso di non aprire nessun PC. Scrivo la richiesta sul telefono, lo metto via, e rileggo il risultato più tardi.

Per il codice che vive su GitHub, il cloud basta. Per tutto il resto, Claude deve lavorare **su una macchina mia**. Da fine ottobre è il mio MacBook: l'app Claude Desktop resta aperta, e io piloto le sue sessioni dal telefono. Funziona molto bene, a una condizione: lasciare il portatile acceso, e consumare la batteria per niente. Così ho appena aggiunto una seconda macchina, un piccolo Linux che è già sempre acceso.

Questo articolo spiega cosa si può fare, come scegliere e come configurarlo.

Uso Claude perché è il mio abbonamento personale. Altri strumenti vanno nella stessa direzione, ma i dettagli che seguono sono quelli di Claude Code, verificati nella sua documentazione a fine dicembre 2026. Le cose cambiano in fretta: tieni i link a portata di mano.

## 1. 2026, l'anno in cui l'agente è uscito dal terminale

Qualche data per misurare la strada fatta:

- **26 novembre 2025.** Anthropic pubblica [un articolo sugli *harness*](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) per gli agenti che lavorano a lungo. L'harness è tutto ciò che sta intorno al modello: gli strumenti, le regole, le verifiche, la memoria tra una sessione e l'altra.
- **Gennaio 2026.** [OpenClaw](https://en.wikipedia.org/wiki/OpenClaw), un agente autonomo open source che si pilota dalla propria app di messaggistica, prende il 30 il suo nome attuale, il terzo del mese.
- **2 febbraio.** OpenAI pubblica [l'app Codex](https://openai.com/index/introducing-the-codex-app/) per macOS.
- **5 e 11 febbraio.** Mitchell Hashimoto parla di [«harness engineering»](https://mitchellh.com/writing/my-ai-adoption-journey): quando l'agente sbaglia, si corregge ciò che gli sta intorno perché l'errore non torni. Sei giorni dopo, OpenAI riprende il termine e racconta [un prodotto di circa un milione di righe](https://openai.com/index/harness-engineering/), costruito in cinque mesi senza una riga scritta a mano.
- **25 febbraio.** Claude Code riceve [Remote Control](https://www.helpnetsecurity.com/2026/02/25/anthropic-remote-control-claude-code-feature/): una sessione gira sulla tua macchina e tu la piloti dal telefono.
- **24 marzo.** Arriva [la modalità auto](https://claude.com/blog/auto-mode), in cui un classificatore controlla ogni azione al posto di una richiesta di autorizzazione.
- **Agosto.** Una macchina che fa girare Remote Control [appare come un dispositivo](https://code.claude.com/docs/en/whats-new/2026-w34) nell'app mobile. Ci si apre una sessione senza averla preparata.
- **30 novembre.** Le sessioni cloud possono [eseguire comandi sul tuo computer](https://claude.com/changelog/local-folders-in-cloud-sessions).

In un anno siamo passati da «l'agente è nel mio terminale» a «l'agente lavora da qualche parte, e io scelgo dove».

Il mio uso, invece, resta abbastanza semplice. Ho qualche attività automatica, ma il più delle volte sono ancora io a chiedere. Quello che è cambiato è **da dove chiedo**.

## 2. Cosa fa bene il cloud, e dove si ferma

Una sessione cloud è una macchina virtuale nuova da Anthropic, con il tuo repository GitHub clonato dentro. Va avanti anche quando metti via il telefono. Per correggere un bug, scrivere dei test, aggiornare una dipendenza o aprire una pull request è perfetta, e nessuna delle mie macchine deve essere accesa.

Poi arrivano le altre richieste:

- «Il server di casa è a corto di memoria da stamattina, trova perché.»
- «Installa questo servizio, e controlla che riparta da solo.»
- «Prova questo script sui miei dati veri, non su un esempio.»
- «Questo sensore non risponde più, guarda i log.»
- «Lancia la build dell'app sul Mac.»

Il cloud da solo non può farci niente. Non vede la mia rete locale, né i miei log, né i miei container, né Xcode. E i miei dati non hanno motivo di finire in un repository solo perché lui possa leggerli.

La domanda quindi non è «cloud o PC?». È: **come passo dall'uno all'altro senza alzarmi?**

## 3. Tre modi per dare una macchina a Claude

È la parte in cui è facile confondere tutto, perché i tre modi si somigliano sullo schermo del telefono.

```mermaid
flowchart TD
  T[Telefono] --> C[Sessione cloud]
  T --> P[Progetto]
  T --> R[Dispositivo, nella scheda Code]
  C -- tramite l'app Claude Desktop --> M[Mac]
  P -- tramite Remote Control --> M
  P -- tramite Remote Control --> L[Linux senza schermo]
  R -- tramite Remote Control --> M
  R -- tramite Remote Control --> L
```

| | Dove gira la sessione | Cosa serve sulla macchina | Per cosa |
| --- | --- | --- | --- |
| **Una sessione cloud prende in prestito il computer** | Nel cloud, con comandi sulla macchina | L'app Claude Desktop aperta (macOS o Linux, Windows in arrivo) | Un lavoro soprattutto nel cloud, con un passaggio locale |
| **Un progetto gli manda un compito** | Sulla macchina | Claude Desktop, o `claude remote-control` | Un flusso di compiti, alcuni dei quali hanno bisogno di casa tua |
| **Apri tu la sessione lì** | Sulla macchina | Claude Desktop, o `claude remote-control` | Tutto succede sulla macchina |

### La sessione cloud che prende in prestito il tuo computer

Parti nel cloud e scrivi «lancia la build sul mio Mac». Claude chiede allora di usare una cartella del computer, tu accetti, e lui continua: esegue il comando da te, legge il risultato, e riprende il lavoro nel cloud.

Quindi sì, passa da solo, ma non alle tue spalle: [chiede prima l'accesso alla cartella](https://code.claude.com/docs/en/claude-code-on-the-web#use-a-folder-on-your-computer-from-a-cloud-session), e il nome della macchina resta in cima alla sessione, con un pulsante per scollegarla. Attenzione a un dettaglio: una volta dato l'accesso, i comandi *partono* da quella cartella, ma possono uscirne.

### Il progetto che sceglie la macchina

Un [progetto](https://code.claude.com/docs/en/claude-projects) (in beta pubblica) è una lunga conversazione in cui Claude distribuisce i compiti in thread paralleli. Di default girano nel cloud. Puoi dirgli che un compito deve girare sul tuo computer, e definire in anticipo le cartelle che può usare senza chiedere di nuovo. Una parte delle mie sessioni sul Mac parte già così.

### La sessione aperta direttamente sulla macchina

Nell'app, scheda **Code**, l'elenco **Devices** mostra le mie macchine. Tocco quella giusta, scelgo una cartella, scrivo. La sessione gira laggiù, con i file, gli strumenti e i server MCP di quella macchina. Il telefono è solo una finestra.

È la strada che uso per il server. Come i progetti, funziona **senza schermo e senza app desktop**. La sessione cloud che prende in prestito il computer, invece, ha bisogno di Claude Desktop.

## 4. Preparare il cloud: gli ambienti

Prima delle macchine c'è il cloud stesso. Ogni sessione cloud parte in un [ambiente](https://code.claude.com/docs/en/cloud-environments), che si modifica dal selettore sotto la casella del messaggio su claude.ai/code. Contiene quattro cose:

- **L'accesso alla rete**: nessuno, limitato (i registri di pacchetti, GitHub e i domini che aggiungi) o completo.
- **Delle variabili d'ambiente**, in formato `.env`.
- **Uno script di avvio**, per installare quello che manca. Gira come root su Ubuntu, e il suo risultato viene messo in cache.
- **Dei segreti di rete.**

Uno script di avvio può stare in due righe:

```bash
#!/bin/bash
apt update && apt install -y shellcheck
```

### Dove mettere un segreto

È il punto da non sbagliare, perché le due caselle si somigliano:

| | Variabile d'ambiente | Segreto di rete |
| --- | --- | --- |
| Claude può leggere il valore | **Sì**, come tutti i comandi che esegue | **No** |
| Dove si trova | Dentro la macchina virtuale | Fuori dalla macchina virtuale |
| Per cosa | `LOG_LEVEL=debug`, un fuso orario | Una chiave API, un token |

Con un [segreto di rete](https://code.claude.com/docs/en/cloud-environments#add-network-secrets) dai una chiave e l'elenco dei domini per cui vale. Claude chiama l'API senza chiave, e un proxy la aggiunge alla richiesta **dopo** l'uscita dalla macchina virtuale. La usa, ma non può mostrarla, né scriverla in un log, né copiarla in un commit.

Due limiti. L'API deve essere raggiungibile da Internet, quindi un servizio che esiste solo sulla tua rete locale resta fuori portata. E un segreto di rete protegge **la chiave, non quello che permette di fare**: se può cancellare tutto, può farlo anche Claude. Una chiave in sola lettura resta la protezione migliore.

## 5. Il Mac: qualche impostazione

Sul Mac succede tutto nell'app Claude Desktop, in **Settings > Code**, gruppo **Remote Control**:

1. **Use Remote Control from your phone and other devices**: scegli **Continue and start new sessions**. Il telefono può allora riprendere una sessione in corso e aprirne una nuova.
2. **Folders**: aggiungi le cartelle in cui Claude ha il diritto di partire. Meglio qualche progetto preciso che tutta la tua cartella personale.
3. **Let cloud sessions use this computer**: da attivare solo se vuoi che le sessioni cloud prendano in prestito la macchina.
4. **Keep computer awake for Claude Code**: su **While Remote Control is on**, per evitare la sospensione automatica.

È veloce, ed è quello che uso da fine ottobre. Ma funziona solo se il Mac è acceso, e un portatile si chiude e finisce in uno zaino. Tenerlo sveglio tutto il giorno nel caso mi venga una domanda vuol dire consumare la batteria per niente. Da qui l'altra macchina.

## 6. Il Linux senza schermo: un servizio che non si ferma

A casa ho un piccolo server Linux sempre acceso. Niente schermo, niente tastiera, solo SSH. L'idea: che appaia nell'elenco dei dispositivi del telefono, tutti i giorni, senza che io ci pensi.

### Installare e accedere

Servono un Linux recente (almeno Ubuntu 20.04 o Debian 10) e 4 GB di memoria.

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

```bash
claude auth login
```

Senza browser sul server, apri il link mostrato su un'altra macchina, poi incolla il codice nel terminale. Remote Control vuole questo accesso completo: una chiave API o un token creato con `claude setup-token` non funziona.

### Una prima prova a mano

```bash
cd ~/projects && claude remote-control --name home-server
```

Questo primo avvio va fatto in un vero terminale, perché pone due domande a cui un servizio non saprebbe rispondere: se attivare Remote Control, e se fidarsi della cartella. Poi la barra spaziatrice mostra un QR code. Manda un messaggio dal telefono, per esempio «come si chiama questa macchina?». Se risponde, `Ctrl+C`, e si passa al servizio.

### Farne un servizio

La documentazione consiglia `tmux` o `screen` per tenere aperta la sessione. Sopravvive a una disconnessione SSH, ma non a un riavvio. E il server Remote Control si ferma da solo dopo una decina di minuti senza rete. Un servizio systemd risolve entrambe le cose. Questa soluzione è mia, non è nella documentazione ufficiale.

In `~/.config/systemd/user/claude-remote.service`:

```ini
[Unit]
Description=Claude Code Remote Control
# Il server esce dopo ~10 min senza rete: riavviarlo sempre
StartLimitIntervalSec=0

[Service]
WorkingDirectory=%h/projects
Environment=PATH=%h/.local/bin:/usr/local/bin:/usr/bin:/bin
# Una chiave presente qui sostituirebbe l'accesso claude.ai
UnsetEnvironment=ANTHROPIC_API_KEY ANTHROPIC_AUTH_TOKEN ANTHROPIC_BASE_URL CLAUDE_CODE_OAUTH_TOKEN
ExecStart=%h/.local/bin/claude remote-control --name home-server --spawn same-dir --capacity 2 --permission-mode default
Restart=always
RestartSec=60
# Proteggere gli altri servizi della macchina
MemoryHigh=1536M
MemoryMax=2G
OOMPolicy=continue

[Install]
WantedBy=default.target
```

Poi si autorizzano i servizi di questo utente a partire senza una sessione aperta, e si attiva:

```bash
sudo loginctl enable-linger "$USER"
```

```bash
systemctl --user daemon-reload && systemctl --user enable --now claude-remote.service
```

Le scelte che contano:

- **`--capacity 2`**: due sessioni alla volta. Il valore predefinito è 32, decisamente troppo per una piccola macchina che ha altro da fare.
- **`--spawn same-dir`**: le sessioni condividono la stessa cartella. Se la tua è un repository Git, usa piuttosto `worktree`, così ognuna ha la sua copia.
- **`--permission-mode default`**: Claude chiede prima di agire, e io rispondo dal telefono.
- **Il limite di memoria**: una sessione che scappa di mano viene fermata prima di disturbare il resto.

Per provarlo ho ucciso il processo. Un minuto dopo il servizio era tornato e aveva ripreso la stessa sessione. Poi la macchina si è riavviata davvero, il 29 dicembre: il servizio è tornato da solo, circa un minuto dopo l'avvio.

### Pensare all'accesso che scade

L'accesso a Claude ha una data di fine, e usarlo non la sposta. Da me è circa un mese. Il giorno in cui scade, la macchina sparisce dal telefono, ed è sempre il giorno in cui serve.

```bash
claude auth status --text
```

Questo comando mostra la data. Ho aggiunto un piccolo controllo quotidiano che mi manda una notifica una settimana prima.

## 7. Tenerlo d'occhio

Se un agente lavora su un server senza schermo, voglio poter rileggere quello che ha fatto. Claude Code sa esportare metriche, log e tracce in [OpenTelemetry](https://code.claude.com/docs/en/monitoring-usage), verso qualsiasi strumento compatibile. Qualche riga in più nel servizio:

```ini
Environment=CLAUDE_CODE_ENABLE_TELEMETRY=1
Environment=OTEL_METRICS_EXPORTER=otlp OTEL_LOGS_EXPORTER=otlp
Environment=OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf
Environment=OTEL_EXPORTER_OTLP_ENDPOINT=https://collector.example.com
Environment=OTEL_LOG_TOOL_DETAILS=1
Environment=OTEL_RESOURCE_ATTRIBUTES=host.name=home-server
# L'header di autenticazione, in un file leggibile solo da te
EnvironmentFile=%h/.config/claude-remote.env
```

Con `host.name` confronto il Mac e il Linux nella stessa dashboard: sessioni, strumenti usati, errori, token.

Di default, il testo delle richieste e il dettaglio dei comandi non vengono inviati. `OTEL_LOG_TOOL_DETAILS` aggiunge i comandi, e altre opzioni aggiungono le richieste e le risposte. È molto utile per capire, ma **un segreto mostrato da un comando finisce allora nei tuoi log**. Da attivare solo verso uno strumento che controlli tu, con una conservazione breve.

## 8. Prima di lasciar entrare un agente in casa

Dal lato della rete è una soluzione sana: la macchina non apre nessuna porta, fa solo connessioni HTTPS in uscita. La conversazione, invece, con quello che gli strumenti restituiscono, viene salvata da Anthropic finché Remote Control è collegato. L'esecuzione resta da te, la trascrizione no.

Il vero tema è cosa può fare l'agente una volta lì:

- **L'utente del servizio.** Claude ha i diritti dell'account che lo avvia. Se quell'account è nel gruppo `docker`, è quasi root. È il mio caso, perché voglio gestire i miei container dal telefono, ed è per questo che tengo le richieste di autorizzazione. Se vuoi solo scrivere codice, crea un utente dedicato, senza `sudo` né `docker`.
- **Il telefono.** Diventa un telecomando del tuo server. Attiva **Require trusted devices** nelle impostazioni di Claude: solo i dispositivi registrati potranno pilotare le tue sessioni.
- **La modalità auto.** Un thread di progetto che gira sulla tua macchina usa di default la modalità auto, anche se il servizio parte in modalità `default`. Per evitarlo, la documentazione propone di passare un file `--settings` con `disableAutoMode`.
- **I segreti locali.** Qui non c'è nessun proxy magico: quello che il tuo utente può leggere, Claude può leggerlo.

Per quest'ultimo punto, un minimo in `~/.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "Read(~/.ssh/**)",
      "Read(~/.config/claude-remote.env)",
      "Read(//**/.env)"
    ]
  }
}
```

Queste regole bloccano gli strumenti di lettura di Claude, ma non uno script che aprisse il file da solo. Per andare oltre c'è la [sandbox](https://code.claude.com/docs/en/sandboxing) dei comandi, oppure un utente che semplicemente non ha accesso a quei file. La seconda è più semplice da capire, quindi più difficile da sbagliare.

## Allora, quale scegliere?

La mia regola sta in tre righe:

- **Il codice è su GitHub**: il cloud. Niente da accendere.
- **Serve il Mac** (Xcode, un'app, una cartella di lavoro): una sessione cloud che lo prende in prestito, o una sessione direttamente lì.
- **Serve la casa** (un servizio, dei log, dati veri): il Linux, sempre lì.

La cosa più divertente è che niente di tutto questo è davvero nuovo. Una macchina accesa, un servizio che riparte, un utente con i diritti giusti: è amministrazione di sistema classica. La novità è che dall'altra parte non c'è più un terminale minuscolo sullo schermo di un telefono, ma qualcuno a cui spiegare il problema.

E una domanda che mi viene lontano dalla scrivania non aspetta più che io torni a casa.

## Come è stato fatto

Il servizio descritto qui è stato installato con Claude Code, da una conversazione sul Mac: l'agente ha letto la documentazione, controllato lo stato del server, scritto il servizio e provato il riavvio automatico. Questo articolo parte dai miei appunti e da quella sessione. Ogni funzione è stata verificata di nuovo nella documentazione ufficiale il 21 dicembre 2026. I nomi delle macchine, i percorsi e gli indirizzi degli esempi sono inventati.

## Fonti

- Claude Code: [Remote Control](https://code.claude.com/docs/en/remote-control), [sessioni cloud](https://code.claude.com/docs/en/claude-code-on-the-web), [ambienti cloud](https://code.claude.com/docs/en/cloud-environments), [progetti](https://code.claude.com/docs/en/claude-projects), [app mobile](https://code.claude.com/docs/en/mobile), [app desktop](https://code.claude.com/docs/en/desktop), [autenticazione](https://code.claude.com/docs/en/authentication), [permessi](https://code.claude.com/docs/en/permissions), [telemetria](https://code.claude.com/docs/en/monitoring-usage)
- Anthropic, [Local tools are now available in Claude Code cloud sessions](https://claude.com/changelog/local-folders-in-cloud-sessions) (30 novembre 2026) e [Auto mode](https://claude.com/blog/auto-mode) (24 marzo 2026)
- Anthropic, [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) (26 novembre 2025)
- OpenAI, [Harness engineering](https://openai.com/index/harness-engineering/) (11 febbraio 2026) e [Introducing the Codex app](https://openai.com/index/introducing-the-codex-app/) (2 febbraio 2026)
- Mitchell Hashimoto, [My AI Adoption Journey](https://mitchellh.com/writing/my-ai-adoption-journey) (5 febbraio 2026)
- Help Net Security, [Remote Control per Claude Code](https://www.helpnetsecurity.com/2026/02/25/anthropic-remote-control-claude-code-feature/) (25 febbraio 2026)
- Wikipedia, [OpenClaw](https://en.wikipedia.org/wiki/OpenClaw)
