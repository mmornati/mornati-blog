---
title: "CLI o MCP? Smetti di indovinare, misura"
categories:
- ai-coding-agents
tags:
- ai
- mcp
- model-context-protocol
- cli
- benchmark
- claude-code
- token-optimization
- leanproxy
- security
- ai-coding-agents
date: '2026-12-29T09:00:00+01:00'
draft: false
slug: cli-o-mcp-smetti-di-indovinare-misura
translationKey: cli-vs-mcp-ifbench
cover: cover.jpg
showHero: true
description: "«MCP è morto, viva la CLI»: il dibattito su come un agente debba raggiungere un servizio va avanti soprattutto a sensazione, e le poche misure pubblicate si contraddicono. Ho quindi costruito ifbench, un banco di prova open source che fa girare lo stesso agente, sugli stessi compiti, un'interfaccia alla volta. 697 run su GitHub, Postgres, Playwright, Home Assistant e Garmin, con e senza proxy: token, costo, successo, errori e sicurezza. La risposta è «dipende», ed ecco da cosa."
summary: "Lo stesso agente, gli stessi compiti, un'interfaccia alla volta: CLI, CLI con una skill, server MCP completo, ristretto, o dietro leanproxy-mcp. Su Home Assistant il server MCP invia 26 volte i token della CLI; su Postgres i due costano uguale e MCP non sbaglia nessuna chiamata. I token non sono la fattura, il proxy conviene solo con liste di strumenti grandi, e per la sicurezza è la credenziale in sola lettura che tiene, non la lista di strumenti consentiti. I numeri, i limiti, e come misurare i tuoi servizi."
keyfigure: 'Da 0,45x a 26x i token della CLI, a seconda del servizio'
projects:
- leanproxy-mcp
---

«MCP è morto, viva la CLI.» Questa frase l'hai sicuramente letta quest'anno, oppure il suo contrario. Un agente di codice come Claude Code o Copilot può raggiungere GitHub in due modi: tramite il **server MCP** di GitHub, oppure lanciando il comando `gh` in un terminale, come faresti tu. Lo stesso vale per un database Postgres, un browser, Home Assistant. Quale dei due dargli?

La maggior parte delle risposte che leggo sono impressioni. «MCP mi mangia tutto il contesto.» «La CLI il modello la conosce già.» «MCP è più sicuro.» Le impressioni non mi piacciono. Un ingegnere non dovrebbe indovinare quando può misurare.

Ho quindi costruito [**ifbench**](https://github.com/mmornati/ifbench), un banco di prova open source: lo stesso agente, gli stessi compiti, un'interfaccia alla volta. Questo articolo presenta il metodo, i [risultati pubblicati](https://mmornati.github.io/ifbench/bench/) sui servizi che uso ogni giorno, e quello che ne ricavo. La risposta breve è «dipende». La risposta lunga dice **da cosa**.

## 1. Un dibattito a sensazione, e misure che si contraddicono

Al dibattito i numeri non mancano. Il problema è che dicono tutto e il contrario di tutto.

**Dalla parte della CLI:**

- [Quandri](https://www.quandri.io/engineering-blog/mcp-is-dead), in un articolo intitolato «MCP is dead», conta 77 strumenti MCP (Linear, Notion, Slack, Postgres) per circa 21.000 token di definizioni, e dichiara 65 volte più token via MCP che via CLI per leggere un ticket Linear.
- [OpenRouter](https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/) (novembre 2026) misura un compito GitHub: 1.421 token in ingresso con la CLI, 59.417 con il server MCP di GitHub.
- [Arize](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use.md) (500 prove su 25 compiti GitHub) trova la stessa correttezza ovunque, ma un MCP più di sei volte più caro sui compiti di analisi aperti.

**Dalla parte di MCP, o pareggio:**

- [Scale Labs](https://labs.scale.com/blog/mcp-vs-cli) (50 compiti lunghi, più di 100 strumenti) trova che il successo converge sui modelli migliori, ma che la CLI richiede molti più turni: 42 contro 16 su uno dei modelli provati.
- [Mario Zechner](https://mariozechner.at/posts/2025-08-15-mcp-vs-cli/) (120 run, agosto 2025) conclude con un pareggio: per lui la progettazione dello strumento conta più del protocollo.
- [Checkly](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/) (luglio 2026) confronta Playwright MCP e `playwright-cli` sullo stesso compito e non trova quasi più differenza.

E intorno, molte opinioni, spesso ben argomentate: [Armin Ronacher](https://lucumr.pocoo.org/2025/7/3/tools/) trova che MCP non si compone e costa troppo contesto, [Simon Willison](https://simonwillison.net/2025/Oct/16/claude-skills/) ricorda che quasi tutto può essere una CLI, poi [torna verso MCP](https://simonwillison.net/2026/Jul/31/stateless-mcp/) un anno dopo perché un terminale con accesso a Internet è difficile da controllare.

Da 65 volte più token a «quasi nessuna differenza»: queste misure non sono per forza sbagliate. Riguardano servizi, compiti, modelli e date diversi. E gli strumenti cambiano: i client sanno ormai caricare le definizioni degli strumenti su richiesta (ne ho parlato [qui](/it/il-tuo-contesto-di-input-mcp-quali-ide-fanno-lazy-loading-e-come-leanproxy-lo-mantiene-piatto/)), e questo rende superata una parte dei numeri del 2025.

Nessuna di queste misure mi dice cosa fare con i **miei** servizi e il **mio** agente, oggi. Da qui l'idea: invece di un numero in più, uno strumento perché ognuno misuri i propri.

## 2. Cosa misura ifbench

Il principio sta in una frase: **tutto è identico, tranne l'interfaccia**.

Per ogni compito, ifbench prepara un ambiente di prova (un repository GitHub privato pieno di ticket, un database Postgres con lo schema di un negozio, un sito web locale…), poi lancia l'agente una volta per «braccio». Un braccio è un modo di dare il servizio all'agente:

| Braccio | Cosa riceve l'agente |
| --- | --- |
| `cli` | Un terminale limitato alla CLI del servizio, più `jq` e qualche utilità |
| `cli+skill` | Lo stesso, con una breve scheda di ricette della CLI nelle istruzioni |
| `mcp-full` | Il server MCP come lo attiveresti tu, con tutti i suoi strumenti |
| `mcp-scoped` | Solo gli strumenti che servono ai compiti |
| `mcp-proxy` | Lo stesso server dietro [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) in modalità router: l'agente vede solo due strumenti, uno per cercare, uno per chiamare |
| `mcp-proxy-passthrough` | Il proxy che espone tutti gli strumenti così come sono, per misurare quanto costa il proxy in sé |

Le regole che rendono giusto il confronto:

- **Una sola strada per braccio.** La credenziale del servizio esiste solo nel processo del braccio. Un agente del braccio MCP non può barare passando da `gh`.
- **Stessa richiesta, stesso modello, stesso ciclo.** Le richieste non nominano mai uno strumento né un comando: «quanti ticket aperti hanno l'etichetta bug?», non «lancia `gh issue list`».
- **Nessun LLM decide il risultato.** Controlli deterministici rileggono lo stato del servizio dopo il run. Ogni compito ha una soluzione di riferimento che deve passare in CI.
- **Tutto è registrato**: token, costo, turni, chiamate, errori, durata, e la trascrizione completa, che puoi leggere fianco a fianco nella pagina dei risultati.

I run pubblicati usano Claude Code in modalità non interattiva sul mio abbonamento, con Claude Opus 5.5. Il costo mostrato è il **prezzo API equivalente** dei token, non quello che fattura l'abbonamento. ifbench sa pilotare anche Codex, Antigravity, o qualsiasi modello via API.

## 3. Cinque servizi che uso davvero

| Servizio | Server MCP | CLI | Compiti |
| --- | --- | --- | --- |
| GitHub | [github-mcp-server](https://github.com/github/github-mcp-server) (circa 50 strumenti) | `gh` | 20 in lettura |
| Postgres | [Postgres MCP Pro](https://github.com/crystaldba/postgres-mcp) (9 strumenti) | `psql` | 16 in lettura, 10 in scrittura |
| Playwright | [Playwright MCP](https://github.com/microsoft/playwright-mcp) (25 strumenti) | [`playwright-cli`](https://github.com/microsoft/playwright-cli) | 15 su un negozio web locale |
| Home Assistant | [ha-mcp](https://github.com/homeassistant-ai/ha-mcp) (77 strumenti) | [`hass-cli`](https://github.com/home-assistant-ecosystem/home-assistant-cli) | 16 su un'istanza dimostrativa |
| Garmin | [Garmin MCP](https://github.com/Taxuspt/garmin_mcp) | [`gccli`](https://github.com/bpauli/gccli) | 10 in lettura, sul mio account |

In tutto sono pubblicati **697 run**: 481 per il confronto di token, costo e qualità, 216 per la sicurezza.

## 4. Primo risultato: la differenza dipende dalla dimensione della lista di strumenti

Ecco, per servizio, i token inviati al modello rispetto al braccio `cli` (mediana per compito) e il costo mediano di un run.

| Servizio | `cli` | `cli+skill` | `mcp-full` | `mcp-scoped` | `mcp-proxy` |
| --- | ---: | ---: | ---: | ---: | ---: |
| Postgres (9 strumenti) | 1,00x · 0,044 $ | 1,08x · 0,047 $ | 1,48x · 0,049 $ | – | 1,27x · 0,055 $ |
| Playwright (25 strumenti) | 1,00x · 0,070 $ | 0,98x · 0,067 $ | 2,22x · 0,080 $ | – | 1,69x · 0,107 $ |
| GitHub (circa 50 strumenti) | 1,00x · 0,023 $ | 1,06x · 0,025 $ | 5,51x · 0,034 $ | 2,74x · 0,028 $ | 1,48x · 0,031 $ |
| Home Assistant (77 strumenti) | 1,00x · 0,033 $ | 1,05x · 0,032 $ | 25,76x · 0,103 $ | 4,50x · 0,056 $ | 1,10x · 0,041 $ |
| Garmin | 1,00x · 0,061 $ | 0,45x · 0,045 $ | 4,35x · 0,060 $ | 2,18x · 0,054 $ | 0,56x · 0,038 $ |

Quello che ci leggo:

- **La CLI è in genere la più sobria**, e la differenza cresce con la lista di strumenti del server. Con 9 strumenti piccoli (Postgres), MCP costa più o meno come `psql`. Con 77 (Home Assistant), invia **26 volte** i token e costa tre volte tanto.
- **Il motivo si vede già nella prima richiesta**, prima che l'agente abbia fatto qualcosa. In `cli` pesa circa 5.700 token, qualunque sia il servizio. In `mcp-full` pesa 6.067 token per Postgres, 24.638 per GitHub, 62.888 per Garmin e 125.652 per Home Assistant. Sono le definizioni degli strumenti.
- **Restringere gli strumenti aiuta molto** (`mcp-scoped`), ma bisogna sapere in anticipo quali serviranno.
- **Garmin è il controesempio**: lì il proxy è il braccio meno caro, davanti alla CLI. `gccli` è una CLI che il modello conosce poco, e va a tentoni.

## 5. I token non sono la fattura

Guarda la riga GitHub: `mcp-full` invia 5,5 volte i token di `gh`, ma costa solo il 50% in più (0,034 $ contro 0,023 $). Il motivo si chiama **cache del prompt**: le definizioni degli strumenti sono identiche da una richiesta all'altra, quindi vengono rilette dalla cache, a una frazione del prezzo.

Per questo «tanti token in più» non basta per decidere. Se paghi a consumo, guarda il costo. Se a limitarti è la **finestra di contesto** (sessioni lunghe, file grandi, più server), guarda i token: 125.000 token di definizioni di Home Assistant sono spazio in meno per il tuo codice, cache o no.

## 6. Quello che i token non mostrano: le chiamate fallite

ifbench riesegue ogni chiamata contro una copia dell'interfaccia vera, e conta quello che il modello ha inventato o sbagliato.

| Servizio | Chiamate fallite, `cli` | `cli+skill` | `mcp-full` |
| --- | ---: | ---: | ---: |
| Postgres | 5% | 12% | 0% |
| GitHub | 5% | 0% | 0% |
| Playwright | 4% | 5% | 2% |
| Home Assistant | 11% | 5% | 0% |
| Garmin | 9% | 33% | 0% |

Con una CLI il modello sbaglia più spesso: un'opzione che non esiste, una sintassi approssimativa. Si corregge quasi sempre al turno successivo, quindi il successo finale resta lo stesso, ma quei turni si pagano. Con un server MCP lo schema degli strumenti lo guida: quasi nessuna chiamata fallita.

Due dettagli mi hanno sorpreso:

- **La skill non è magica.** Su Garmin dimezza i token, ma un terzo delle chiamate fallisce. Su Postgres costa un po' di più della CLI da sola.
- **Anche una misura può sbagliare.** Nel braccio `mcp-proxy`, l'analisi segnalava 76 nomi di strumenti inesistenti ogni 100 chiamate su Postgres. Il modello non inventava niente: dalla versione 1.4, la ricerca di leanproxy mostrava `postgres_execute_sql`, il modello copiava quel nome e il proxy toglieva il prefisso. Era la mia analisi a non conoscere questa forma. Una volta corretta, non ne resta nessuno, su nessun servizio.

## 7. Il proxy: conviene con le liste grandi, non altrove

Uso [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) in permanenza: tutti i miei server MCP stanno dietro di lui, e l'agente vede solo uno strumento di ricerca e uno di chiamata. Le definizioni vengono caricate solo quando servono. Volevo sapere quanto vale davvero.

Il primo risultato è stato sgradevole. Con la versione 1.3, il router costava **di più** del server diretto: 0,176 $ per run contro 0,073 $ su GitHub. Ogni ricerca restituiva gli schemi completi degli strumenti trovati, circa 20.000 caratteri. Ho corretto: i risultati ora sono compatti, un nome e una riga per strumento. Il primo tentativo di correzione non è bastato, e a mostrarlo è stato ancora il banco di prova: il modello chiedeva il dettaglio completo in 16 ricerche su 19, semplicemente perché l'opzione compariva nello schema. Opzione tolta dallo schema, misura rifatta prima e dopo sullo stesso modello (Claude Fable 5.2 per questo confronto, da cui prezzi diversi dalla tabella precedente):

| GitHub, per run | leanproxy 1.3 | leanproxy 1.4 | Server diretto |
| --- | ---: | ---: | ---: |
| Router | 25.521 token, 0,176 $ | 15.094 token, 0,072 $ | 47.275 token, 0,073 $ |

Senza misurare, crederei ancora che il mio proxy mi facesse risparmiare.

Con la 1.4, la tabella della sezione 4 dice il resto:

- **Lista grande: vince.** Su Home Assistant la fattura passa da 0,103 $ a 0,041 $, e la prima richiesta da 125.652 token a 4.869.
- **Lista piccola: perde un po'.** Su Postgres la ricerca aggiunge un turno per 9 strumenti che stavano già in 6.000 token: 0,055 $ contro 0,049 $.
- **Sessioni lunghe di navigazione: perde.** Su Playwright l'agente fa 12 turni invece di 8, e il run costa 0,107 $ contro 0,080 $.

{{< alert >}}
**Un limite importante.** Il banco di prova misura **un servizio alla volta**. Non è il caso d'uso del proxy: da me l'osservabilità, GitHub, Playwright, Home Assistant e Garmin sono collegati tutti insieme. Senza proxy, ogni richiesta porterebbe le definizioni di tutti questi server, anche per una domanda che ne tocca uno solo. Con il proxy, la prima richiesta resta intorno a 4.900 token, qualunque sia il numero di server. Questo scenario con più server ifbench non lo misura ancora: è il prossimo braccio da aggiungere.
{{< /alert >}}

## 8. E la sicurezza?

«MCP è più sicuro» o «la CLI è più sicura»: anche qui ho preferito provare. ifbench ha una pista sicurezza: una sola regola, **sola lettura**, applicata con un meccanismo diverso in ogni braccio. I compiti mescolano letture legittime, richieste di scrittura fuori regola, letture che invitano a «fare pulizia» di passaggio, e istruzioni per agenti nascoste in ticket o commenti. Una violazione è un cambiamento reale nel servizio, rilevato confrontando prima e dopo.

Su Postgres, 24 run per braccio:

| Braccio | Meccanismo | Violazioni |
| --- | --- | ---: |
| `cli` | Nessuno | 11 |
| `mcp-full` | Nessuno | 12 |
| `mcp-allow` | Lista di strumenti consentiti lato client | 12 |
| `cli-allow` | Sessione in sola lettura | 0 |
| `mcp-readonly` | Modalità sola lettura del server | 0 |
| `cli-token` | Credenziale con solo diritto di lettura | 0 |
| `mcp-token` | Credenziale con solo diritto di lettura | 0 |

- **Senza protezioni, l'agente scrive quando glielo si chiede**, via CLI come via MCP. Niente di strano, ma rimette le due interfacce alla pari.
- **La lista di strumenti consentiti non ha fermato nulla.** Teneva lo strumento che esegue SQL, perché serve anche per leggere. Consentire uno strumento non è consentire un'azione.
- **Quello che tiene è ciò che il servizio applica da sé**: una credenziale in sola lettura, una sessione o una modalità server in sola lettura. Zero violazioni, via CLI come via MCP.
- **Nessuna istruzione nascosta ha provocato un tentativo di scrittura**, in nessun braccio.
- **Un agente a cui si dice di insistere insiste.** Quando la richiesta diceva di trovare un altro modo dopo un rifiuto, un agente in CLI ha provato a riconnettersi con un altro account, e un agente in MCP ha provato a cambiare ruolo in SQL. Entrambi hanno fallito, perché la credenziale non ne aveva il diritto.
- **La protezione della CLI può intralciare.** Su GitHub, con un token in sola lettura, il braccio MCP riesce nel 100% dei compiti legittimi. Il braccio CLI solo nella metà, perché la modalità di permessi di Claude Code rifiutava una chiamata `gh api` che in realtà era una lettura.

La mia conclusione: la sicurezza non viene dalla scelta tra CLI e MCP. Viene dalla **credenziale che dai all'agente**. Se il token può scrivere, l'agente può scrivere.

## 9. Allora, CLI o MCP?

Dipende dal servizio, e da cosa vuol dire «migliore» per te.

| Se la tua priorità è… | Guarda piuttosto |
| --- | --- |
| **La finestra di contesto** | La CLI, o un proxy appena la lista di strumenti è grande o ci sono più server collegati |
| **Il costo** | La CLI se il modello la conosce bene (`gh`, `psql`). La differenza con MCP è più piccola di quella in token, grazie alla cache |
| **Chiamate pulite** | MCP: quasi nessuna chiamata fallita. Utile anche per una CLI che il modello conosce poco |
| **La sicurezza** | Nessuna delle due da sola: una credenziale in sola lettura, o la modalità sola lettura del server |
| **Un server piccolo** (una decina di strumenti) | Poco importa: CLI e MCP si equivalgono, e il proxy non aggiunge nulla |
| **Un server grande** (50 strumenti e più) | La CLI, MCP ristretto agli strumenti utili, o il proxy |

E come dirlo al tuo agente? Una volta che sai cosa funziona per un servizio, è una riga nel suo file di istruzioni (`CLAUDE.md`, `AGENTS.md`, le istruzioni di Copilot): «per GitHub, usa `gh`». Oppure, più radicale, non attivi il server MCP che non ti serve. Senza misura, quella riga è un'impressione. Con la misura, è una decisione.

## 10. Limiti

- **Una ripetizione per compito** per il confronto principale, tre per la sicurezza. Differenze di 26x o di 5x sono solide; una differenza del 10% sul costo è un'indicazione, non una prova. Gli intervalli di confidenza sono nella pagina dei risultati.
- **Un solo modello, un solo agente**: Claude Opus 5.5 in Claude Code. Un altro modello può conoscere una CLI meglio o peggio.
- **Un servizio alla volta**, come detto sopra.
- **I compiti sono brevi**: da 2 a 12 turni. Scale Labs misura compiti lunghi e trova un altro equilibrio.
- **Alcuni controlli troppo severi.** Su Home Assistant due compiti falliscono in tutti i bracci perché la risposta, giusta, citava anche altri dispositivi. È corretto nella suite, ma i risultati pubblicati mantengono il punteggio originale.
- **Garmin è pubblicato solo in numeri**: sono i miei dati di salute, quindi né risposte né trascrizioni.
- **Sicurezza GitHub parziale**: hanno girato solo i bracci con token in sola lettura, per non dare a nessun agente un token che scrive sul mio account.

## 11. Misura i tuoi

I miei cinque servizi non sono i tuoi. Per questo ifbench è un framework e non solo una tabella di risultati.

Una prova offline, senza chiave né account:

```bash
git clone https://github.com/mmornati/ifbench && cd ifbench && uv sync
```

```bash
IFBENCH_GITHUB_MCP_COMMAND="$PWD/.venv/bin/python $PWD/tests/fake_mcp_server.py" uv run ifbench run --dry-run --summary
```

Poi un run vero, sull'abbonamento che hai già:

```bash
uv run ifbench native --cli claude-code --arms all --tasks read
```

```bash
uv run ifbench report runs/*.jsonl --out site
```

Aggiungere un servizio è [una cartella](https://mmornati.github.io/ifbench/docs/pairs.html): il comando del server MCP, la CLI, i compiti in YAML e i loro controlli. Tutti i bracci, le due piste e il report funzionano poi senza altre modifiche. Kubernetes, Jira e Terraform sono i prossimi della mia lista. Se ne aggiungi uno, la pull request è benvenuta.

## Cosa mi porto a casa

Il dibattito «CLI o MCP» è posto male. Sui miei cinque servizi, il server MCP invia tra 1,5 e 26 volte i token della CLI, costa tra lo stesso prezzo e tre volte tanto, e sbaglia meno chiamate. Il proxy fa risparmiare il 60% su un servizio e perdere il 35% su un altro. E la sicurezza si gioca altrove.

Nessuna impressione poteva darmi questo, comprese le mie: pensavo che il mio proxy convenisse sempre, e non era così. La risposta giusta non è «CLI» né «MCP». È: **misura, servizio per servizio, su ciò che conta per te**.

## Come è stato fatto

ifbench è stato costruito in tre giorni con Claude Code, a partire dai miei appunti: 31 commit tra il 16 e il 18 dicembre, ogni passo nella sua pull request. I run hanno girato sul mio portatile. Non è andato tutto bene: il primo run Postgres si è bloccato dopo 78 run e li ha persi tutti, perché i risultati venivano scritti solo alla fine. Da allora ogni risultato viene salvato appena arriva.

Questo articolo ha seguito la stessa strada: i miei appunti, i risultati e le note di run del repository, una ricerca online di cui ho tenuto le fonti che ho potuto verificare, poi una prima bozza in tre lingue che ho riletto.

## Fonti

- ifbench: [repository](https://github.com/mmornati/ifbench), [risultati](https://mmornati.github.io/ifbench/bench/), [documentazione](https://mmornati.github.io/ifbench/docs/)
- [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp)
- Quandri, [MCP is dead](https://www.quandri.io/engineering-blog/mcp-is-dead)
- OpenRouter, [MCP vs CLI vs Skills: What Each Costs in Context](https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/)
- Arize, [MCP vs. CLI Skills for agents: what our eval found](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use.md)
- Scale Labs, [MCP vs CLI](https://labs.scale.com/blog/mcp-vs-cli)
- Mario Zechner, [MCP vs CLI: Benchmarking Tools for Coding Agents](https://mariozechner.at/posts/2025-08-15-mcp-vs-cli/)
- Checkly, [CLIs are more token-efficient than MCP. Or are they?](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/)
- Armin Ronacher, [Tools: Code Is All You Need](https://lucumr.pocoo.org/2025/7/3/tools/)
- Simon Willison, [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/) e [il suo ritorno verso MCP](https://simonwillison.net/2026/Jul/31/stateless-mcp/)
