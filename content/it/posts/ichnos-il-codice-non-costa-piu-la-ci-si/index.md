---
title: "Il codice non costa più niente, la CI sì: Ichnos segue le impronte dei vostri test"
categories:
- ai-coding-agents
tags:
- ai
- claude-code
- ci-cd
- github-actions
- testing
- ebpf
- open-source
- software-engineering
date: '2026-11-29T20:00:00.000000+00:00'
draft: false
slug: ichnos-il-codice-non-costa-piu-la-ci-si
translationKey: ichnos-release
cover: cover.jpg
showHero: true
description: Con gli agenti di coding, scrivere il codice non è più la parte lenta della consegna. Il tempo si sposta su quello che viene dopo, la review e la CI. Graft era il mio esperimento sulla review; Ichnos, pubblicato oggi come v0.1.0, è quello sulla CI. Salta il lavoro i cui input non sono cambiati, senza un path filter da scrivere a mano, osservando quali file legge davvero ogni comando. Come funziona, cosa ho misurato sui miei repository (8.126 skip verificati, nessuno sbagliato), e cosa è ancora sperimentale.
summary: Gli agenti scrivono codice in fretta, quindi l'attesa si sposta sulla review e sulla CI. Ichnos (ἴχνος, l'impronta) è il mio esperimento open source sul lato CI. Traccia quello che un comando legge con strace o eBPF, ricorda questa impronta accanto al risultato positivo, e salta il comando finché niente al suo interno cambia. La modalità più sicura, chiedere a GitHub se la pull request è già passata sugli stessi file, è in servizio su quattro dei miei repository. Le ricerche su dove va il tempo della consegna, come funziona il tracing, le misure, il video e i limiti.
keyfigure: 'La CI su main dopo un merge: 6,0 min → 17 s'
projects:
- ai-running-coach
- ichnos
- leanproxy-mcp
---

Qualche settimana fa ho pubblicato [Graft](/it/non-serve-scion-graft-review-delle-pull-request-degli-agenti/), un livello di review per le pull request scritte dagli agenti. L'idea di fondo era semplice: quando un agente scrive il codice in dieci minuti, la parte lenta del lavoro non è più scrivere. È tutto quello che viene dopo. Qualcuno deve capire la modifica, e qualcosa deve controllare che funzioni.

Graft era il mio esperimento sulla prima metà, la review. Questo articolo parla della seconda metà: la **continuous integration**. Il progetto si chiama **[Ichnos](https://github.com/mmornati/ichnos)**, e la sua prima versione, la [v0.1.0](https://github.com/mmornati/ichnos/releases/tag/v0.1.0), è uscita oggi con un [sito](https://mmornati.github.io/ichnos/), la documentazione e un video narrato.

{{< alert "circle-info" >}}
**Ichnos è un prototipo agli inizi.** La sua modalità più sicura gira oggi su quattro dei miei repository. La modalità più ambiziosa, tracciare ogni test, è corretta su un progetto reale ma non fa ancora risparmiare tempo dappertutto. Tutti i numeri qui sotto vengono dai miei repository pubblici: finora nessun altro progetto l'ha usato.
{{< /alert >}}

## Prima di tutto, il nome (sì, ancora greco)

Dopo [Horae](/it/projects/horae/), [Angelia](/it/projects/angelia/) e [Paeon](/it/paeon-un-collega-di-reperibilita-per-il-mio-server-di-casa/), conoscete il rito. Un po' di cultura non ha mai fatto male a nessuno.

**Ichnos** (ἴχνος) vuol dire **traccia, impronta**: il segno che un piede lascia sul terreno. La parola sopravvive ancora nell'*icnologia*, la scienza delle tracce fossili, che studia i dinosauri dalle loro impronte invece che dalle ossa.

La storia più bella sulle impronte nella mitologia greca è raccontata nell'*Inno omerico a Ermes*. Il giorno stesso in cui nasce, il piccolo Ermes ruba cinquanta vacche a suo fratello Apollo. Per coprire le sue tracce, fa camminare la mandria all'indietro e si lega dei rami sotto i piedi. Apollo segue comunque quelle strane impronte, trova il ladro nella culla, e la faccenda finisce davanti a Zeus. Sofocle ne ha poi fatto un dramma satiresco, gli *Ichneutae*, "I segugi", dove un coro di satiri cerca le vacche seguendone le tracce.

È proprio il lavoro di questo progetto: **leggere le tracce che un comando si lascia dietro**, e dedurne se ha davvero bisogno di girare di nuovo. Nessun dio coinvolto, solo un sacco di chiamate `openat`.

## 1. Dove va il tempo quando il codice costa poco

Sui miei progetti ho questa sensazione, ma una sensazione non è una misura. Così ho cercato dei numeri. Raccontano tutti la stessa storia: **gli agenti fanno più modifiche, modifiche più grandi, e il tempo si sposta su quello che viene dopo il codice.**

**Più modifiche che mai.** L'[Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) di GitHub (ottobre 2026) conta **1,3 miliardi di pull request unite** in un anno, più del triplo di due anni prima. A settembre, **più del 40% delle pull request è stato avviato con un agente**, contro il 17% di marzo. E **GitHub Actions ha eseguito 1.440 job al secondo**, 124 milioni al giorno, più del triplo dell'anno precedente.

**La review è la nuova coda.** Faros AI l'ha misurato due volte sulla telemetria di migliaia di team. Nel [2025](https://www.faros.ai/blog/ai-productivity-paradox-report-2025), i team con un'alta adozione dell'AI hanno fatto il merge del **98% di pull request in più**, ognuna **più grande del 154%**, e il tempo di review è salito del **91%**. Nell'[edizione 2026](https://www.faros.ai/blog/ai-acceleration-whiplash-takeaways) (22.000 sviluppatori), il tempo mediano che una pull request passa in review è aumentato del **441%**, e le pull request unite senza nessuna review sono aumentate del 31%. I [benchmark 2026 di LinearB](https://linearb.io/blog/engineering-benchmarks-report) (8,1 milioni di pull request) dicono che le pull request aperte dagli agenti aspettano **5,3 volte di più** prima che qualcuno le prenda in mano.

**Anche la CI paga il conto.** Lo [State of Software Delivery 2026](https://circleci.com/blog/five-takeaways-2026-software-delivery-report) di CircleCI (28,7 milioni di workflow) vede le esecuzioni giornaliere dei workflow salire del **59% in un anno**, il salto più grande che abbiano mai misurato. Ma il tasso di successo sul branch principale è sceso al **70,8%**, il più basso in cinque anni, e per il team mediano il throughput sui feature branch è salito del 15% mentre quello su `main` è *sceso* del 7%. Entra più codice, ne esce meno verde.

**E all'estremo, Anthropic.** Nell'articolo da cui è partito Graft, [Anthropic spiega](https://www.anthropic.com/engineering/redesigning-source-control) di essere passata da circa 2.500 modifiche unite al giorno a maggio 2026 a più di 30.000 a settembre, con **circa 25 milioni di checkout al giorno per la CI**. La loro risposta comprendeva l'abbandono del lock globale della merge queue e i test dopo il merge.

I report DORA di Google mostrano la stessa tensione da un'altra angolazione: nel [2024](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report), più AI andava insieme a una stabilità della consegna stimata *inferiore* del 7,2%; nel [2025](https://www.infoq.com/news/2025/09/dora-state-of-ai-in-dev-2025), il throughput sale ma "l'instabilità continua ad aumentare". L'AI, scrivono, è un amplificatore.

Due avvertenze su queste fonti. Faros, LinearB e CircleCI vendono strumenti proprio per questo problema, quindi hanno interesse a descriverlo. E sono correlazioni, non esperimenti controllati. Ma puntano nella stessa direzione, e quella direzione corrisponde a quello che vedo sui miei repository: **l'agente scrive la modifica in pochi minuti, poi la modifica aspetta un umano e la pipeline.**

Per questo faccio due esperimenti, uno per lato:

| Fase | Cosa è diventato più lento con gli agenti | Il mio esperimento |
|---|---|---|
| Scrivere il codice | niente, è la parte che è diventata veloce | |
| Review | più pull request, e più grandi, per gli stessi umani | [Graft](/it/non-serve-scion-graft-review-delle-pull-request-degli-agenti/): leggere una scheda d'intento verificata prima del diff |
| CI | più esecuzioni, gli stessi test rilanciati a ogni modifica, `main` rosso | **Ichnos**: non eseguire quello che non può essere cambiato |

## 2. Come lavoro su questi progetti

Una parola sul metodo, perché conta più dello strumento.

Graft, Paeon, Ichnos: tutti questi progetti sono **esperimenti che faccio sui miei progetti open source**. Ho una quindicina di repository pubblici, quasi tutti con agenti che aprono pull request ogni giorno, e sono il mio banco di prova. Un'idea entra in uno di questi solo dopo che ho misurato che ne vale la pena, e ci resta solo se mantiene la promessa sulla storia reale.

Il codice di Ichnos è stato scritto con Claude Code, in un'unica lunga sessione. Ma "l'ha scritto un agente" non garantisce niente. La regola che mi do è la stessa che per un collega umano: **non lascio saltare nessun test finché non posso dimostrare che uno skip non è mai sbagliato.** Quindi la maggior parte del lavoro su questo progetto non è stata scrivere lo strumento, ma verificarlo: rigiocare merge reali, eseguire comunque ogni test saltato, confrontare i risultati. Questo audit ha trovato tre bug che i test unitari non avevano visto. Ci torno più avanti.

## 3. La domanda da cui sono partito

Tutto è cominciato con una domanda molto pratica su uno dei miei repository: *in GitHub Actions, c'è un modo semplice per sapere, per ogni commit, quali parti del workflow vale la pena eseguire?*

La risposta classica è un **path filter**: `paths:` nel trigger, o action come `dorny/paths-filter`. "Esegui il job docker solo se sono cambiati `Dockerfile`, `scripts/` o `web/`." Il primo giorno funziona. Poi il progetto vive: un test comincia a leggere una nuova cartella di configurazione, uno script si sposta, compare un template. Nessuno aggiorna il filtro, perché quando è sbagliato non si rompe niente. Smette solo di eseguire un test che avrebbe dovuto eseguire. **Un path filter è una mappa delle dipendenze scritta a mano, e invecchia in silenzio.**

La mia prima idea è stata mettere un LLM davanti alla pipeline: dargli il diff e lasciargli decidere cosa eseguire. L'ho abbandonata presto. Costa soldi a ogni commit, non è deterministico, e soprattutto è il tipo di strumento sbagliato per questo lavoro: la domanda "da quali file dipende questo test?" ha una risposta esatta. Non serve indovinarla, si può **osservare**.

Guardando i miei repository, mi sono accorto che l'informazione c'era già, sparpagliata: una riga `COPY` in un Dockerfile, una lista di file copiati in una sandbox di test, un `mkdocs.yml`. Ogni job dichiara o rivela già i suoi input da qualche parte. Solo che la CI non li legge mai.

## 4. Come funziona Ichnos

### Una sola regola

Tutto si regge su una frase:

> **Un comando che è passato non viene rieseguito finché tutto quello che ha letto resta invariato.**

Non c'è nessuna mappa da imparare e nessun diff da calcolare. Quando un comando gira, Ichnos osserva quali file tocca. Se passa, quell'insieme, l'**impronta**, viene salvato accanto al risultato. La volta dopo, prima di eseguire il comando, Ichnos confronta l'impronta con i file attuali. Non è cambiato niente? Il comando viene saltato. È cambiato qualcosa? Gira, e la nuova esecuzione registra una nuova impronta.

### Cosa contiene un'impronta

Leggere i file non basta. Un test può dipendere anche dal contenuto di una cartella, o dal fatto che un file *non* esista. Quindi un'impronta contiene quattro tipi di voci:

| Voce | Registrata quando il comando... | Si riesegue quando... |
|---|---|---|
| `files` | legge o esegue un file | il suo contenuto cambia o sparisce |
| `exists` | guarda solo un percorso (`stat`, `access`) | il percorso sparisce o cambia tipo |
| `listings` | elenca una cartella | viene aggiunta o tolta una voce |
| `absent` | cerca un percorso che non c'è | il percorso compare |

Le ultime due sono quelle sottili. Un test che gira su "ogni skill in `skills/`" dipende dalla lista dei nomi in quella cartella: aggiungere una skill deve farlo ripartire, anche se nessun file esistente è cambiato. E Python che cerca un modulo in cinque posti prima di trovarlo dipende dai quattro posti in cui *non* c'era: create un file con quel nome prima nel path, e l'import cambia.

Le voci vengono confrontate con i file che git vede: i file tracciati, e i file non tracciati che non sono ignorati. I file ignorati sono considerati output della build, non input. Il contenuto viene confrontato tramite gli hash dei blob di git stesso, quindi controllare le impronte di 1.140 classi di test richiede da 2 a 3 secondi.

### Perché non può invecchiare

È la parte che preferisco, ed è il motivo per cui non c'è una fase di "apprendimento". Un comando deterministico può cominciare a dipendere da un nuovo file **solo se cambia qualcosa che già legge**: un nuovo import arriva da un file sorgente modificato, una nuova chiave di configurazione da una configurazione modificata. Quella modifica è nella vecchia impronta, quindi il comando riparte, e la nuova esecuzione registra la nuova impronta. Il controllo "non è cambiato niente nell'impronta" garantisce anche che l'impronta stessa sia ancora giusta.

Nella prima versione del piano c'era un passaggio separato per imparare una mappa delle dipendenze, aggiornata ogni settimana. L'ho misurato: dopo una settimana, la mappa si era persa **395 dipendenze reali**. Ricordare i risultati con la loro impronta, invece di mantenere una mappa, ha fatto sparire il problema.

### Come vedere cosa legge un comando

Lo si chiede al kernel. Ogni volta che un programma apre, elenca o cerca un file, fa una system call (`openat`, `getdents64`, `newfstatat`...). Ichnos registra queste chiamate, con due tracer possibili:

| | eBPF (`bpftrace`) | `strace` |
|---|---|---|
| Serve | root, o `sudo` senza password (i runner di GitHub ce l'hanno) | niente |
| Come | il kernel segnala ogni chiamata quando ritorna; non si ferma niente | ferma il processo a ogni chiamata |
| Costo sui runner di GitHub | circa **1,3×** il tempo di esecuzione | **da 1,8× a 2×** |

Tutti e due producono la stessa lista di chiamate, lette con le stesse regole. Senza nessuno dei due, o su macOS, il comando semplicemente gira e non viene mai saltato.

```mermaid
flowchart TD
    A["ichnos run --id tests -- pytest"] --> B{"Risultato ricordato<br/>per questo comando?"}
    B -- no --> R["Esegui sotto il tracer<br/>(eBPF o strace)"]
    B -- sì --> C{"L'impronta regge ancora?<br/>files · exists · listings · absent"}
    C -- sì --> S["Salta: passato sugli stessi input"]
    C -- no --> R
    R --> D{"Passato, e<br/>niente di dubbio?"}
    D -- sì --> M["Ricorda il risultato<br/>con la sua impronta"]
    D -- no --> N["Segnalalo, non ricordare niente<br/>(un fallimento non permette mai uno skip)"]
```

### Le trappole

Leggere le syscall è facile. Trasformarle in un'impronta corretta è dove sta il lavoro. Alcuni casi che ho dovuto gestire, quasi tutti trovati su repository reali:

- **Le copie non sono dipendenze.** Una delle mie suite di test copia l'intera cartella `scripts/` in una sandbox prima di lanciare un installer. A una lettura ingenua, ogni test dipende da ogni script: una mediana di **225 file** per test. Ichnos segue le copie (`sendfile`, `copy_file_range`, e `cp`/`install`/`mv` per nome) e tiene solo gli originali dei file che poi sono stati letti nella sandbox: **42 file**. Una copia che non riconosce conta come lettura, il che costa in precisione ma mai in correttezza.
- **Il bytecode sta per il suo sorgente.** Leggere `__pycache__/x.cpython-312.pyc` vuol dire dipendere da `x.py`.
- **Un'esecuzione che modifica un file che ha letto non viene ricordata.** Il suo risultato dipende dalla sua stessa storia.
- **Qualsiasi dubbio vuol dire "esegui, ma non ricordare".** Eventi persi dal tracer, un percorso troppo lungo, un file descriptor sconosciuto: il test gira e il motivo viene stampato.
- **io_uring, `chroot` e i programmi a 32 bit** vengono rilevati con eBPF e mai ricordati. Con `strace` passano inosservati. Su un progetto reale, eBPF ha trovato **3 classi di test che usavano io_uring** e che `strace` aveva ricordato senza vedere cosa leggevano.

Alcune cose non si possono tracciare per niente: le versioni degli strumenti, l'immagine del runner, la rete, l'orologio. Queste vanno nella chiave con `--key "$(python --version)"`, e un'esecuzione schedulata con `--no-skip` prende il resto.

### Dove vive la memoria

I risultati devono essere condivisi tra le esecuzioni della CI: la pull request esegue i test, `main` dovrebbe poterli riusare. La cache di Actions non va bene: una cache creata da una pull request è leggibile solo da quella stessa pull request, e le voci vengono eliminate dopo 7 giorni.

Così Ichnos salva la sua memoria **nel repository git del progetto stesso**, sotto un ref dedicato, `refs/ichnos/memo`. Nessun branch o tag ci punta, i clone non lo scaricano, ed è un unico commit senza genitori, sostituito a ogni pubblicazione, quindi il repository non cresce. Fare il commit della memoria su un branch era escluso: sul mio repository più grande sono circa 8 KB per classe di test, e la maggior parte cambia ogni settimana.

E siccome **chi può scrivere la memoria può far saltare un test alla CI**, i record possono essere firmati con un secret (`ICHNOS_SIGNING_KEY`) che le pull request dai fork non possono leggere. I record non firmati vengono allora ignorati. Questa è venuta fuori da una review di sicurezza automatica durante lo sviluppo, e aveva ragione.

## 5. Tre modi di usarlo, dal più sicuro

Misurando, mi sono accorto che il guadagno più grande non aveva bisogno di nessun tracing. Così Ichnos offre tre modalità.

**1. Chiedere a GitHub cosa ha passato la pull request.** Quando una pull request era aggiornata rispetto a `main`, il push che segue il suo merge ha **esattamente gli stessi file** dell'ultimo commit della pull request. I test su `main` ripetono un'esecuzione appena passata. Ichnos fa tre domande a GitHub: questo commit è il merge di una pull request, l'ultimo commit di quella pull request ha lo stesso tree git, e i job indicati sono andati a buon fine lì? Se sì, vengono saltati. Non si salva niente, non serve nessun accesso in scrittura, e qualsiasi dubbio o errore dell'API fa eseguire tutto.

```yaml
jobs:
  changes:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      actions: read        # the jobs of the pull request's run
      pull-requests: read  # which pull request this commit merged
    outputs:
      seen: ${{ steps.ichnos.outputs.seen == 'true' }}
    steps:
      - uses: actions/checkout@v7
        if: github.event_name == 'push'
      - id: ichnos
        if: github.event_name == 'push'
        uses: mmornati/ichnos@v0
        with:
          passed-in-pull-request: |
            test

  test:
    needs: changes
    if: needs.changes.outputs.seen != 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: make test
```

**2. Ricordare che un intero tree è passato.** Una build docker o un test nel browser non si possono seguire file per file. Ichnos può comunque ricordare, nella memoria condivisa, che *esattamente questo insieme di file* ha già passato un job: un solo hash su tutti i file che git vede. Salta le riesecuzioni di un commit invariato e l'esecuzione su `main` dopo un merge.

**3. Tracciare ogni comando.** La modalità completa descritta sopra: `ichnos run --id tests -- pytest`, oppure `ichnos batch` per dividere una suite di test in unità (una per classe `unittest` o per file `pytest`) ed eseguire solo quelle che una modifica può raggiungere. Questa è quella sperimentale.

## 6. Cosa ho misurato

### Uno skip è mai sbagliato?

È l'unica domanda che conta davvero. Uno strumento che salta un test che sarebbe fallito è peggio di nessuno strumento.

Ho preso gli ultimi 12 merge di `ai-running-coach` (1.130 classi di test, molte delle quali testano un installer in una sandbox). A ogni merge, Ichnos girava con la memoria costruita fino a quel momento. Poi **ogni classe saltata è stata eseguita comunque**, e il suo risultato e la sua impronta confrontati.

| Audit finale | |
|---|---|
| Skip verificati (eseguiti comunque) | **8.126**, su 13.537 esecuzioni di classi |
| Classi saltate fallite quando eseguite | **0** |
| Classi saltate con un'impronta diversa | **0** |
| Tempo di test saltato | 43% |

La parola *finale* è importante. L'audit è stato fatto tre volte, e le prime due hanno trovato bug veri:

1. **Copiare un `.pyc` contava come leggere il suo sorgente.** Alcune impronte passavano da circa 15 file a circa 100. Un errore sicuro (esecuzioni inutili), ma un errore.
2. **`strace` riempie le righe corte con degli spazi, e Ichnos le scartava.** Circa una chiamata su mille andava persa. Una lettura persa vuol dire un file mancante nell'impronta, quindi uno skip sbagliato era possibile. È saltato fuori come 10 impronte diverse tra due esecuzioni dello stesso test.
3. **Un test instabile è stato saltato una volta.** `ReviewFixTests` fallisce nel container 12 volte su 13. È passato una volta per fortuna, il successo è stato ricordato, e il merge successivo l'ha saltato. Adesso Ichnos ricorda anche i fallimenti: due risultati diversi sugli stessi file segnano un test come instabile, e lo fanno girare sempre per 14 giorni. Un successo subito dopo un fallimento deve ripetersi due volte prima di poter essere saltato.

Nessuno di questi tre bug è stato preso dai test unitari di Ichnos. Sono stati presi **facendo girare lo strumento sulla storia reale e verificando ogni decisione**. È tutto il senso del metodo.

### Quanto tempo fa risparmiare?

Ecco la parte in cui devo essere onesto: **su `ai-running-coach`, tracciare ogni test non fa risparmiare tempo di attesa.** Saltare il 43% del lavoro dei test è reale, ma una manciata di moduli (`coach_config.py`, `arc_contract.py`) è letta da più di 800 classi, e 18 degli ultimi 100 commit ne toccano uno. Quei merge eseguono tutto, con il costo del tracing in più, e annullano il guadagno degli altri. È l'accoppiamento nel codice, non le regole di tracing, a fissare il limite.

Il costo del tracing in sé, misurato su tre runner ospitati da GitHub sull'intera suite (1.140 classi, 4 alla volta):

| Runner | Senza | eBPF | `strace` | Seconda esecuzione, tutto saltato |
|---|---|---|---|---|
| 1 | 461 s | 586 s (1,27×) | 823 s (1,79×) | 2 s |
| 2 | 631 s | 840 s (1,33×) | 1.237 s (1,96×) | 3 s |
| 3 | 445 s | 573 s (1,29×) | 853 s (1,92×) | 2 s |

I due tracer sono d'accordo su 1.136 impronte su 1.137. L'unica differenza è un test che scrive il proprio `fetch-sparkle.sh` in una cartella temporanea: il lettore di `strace` l'ha confuso con il file del repository con lo stesso nome, eBPF no.

La modalità sicura è un'altra storia. Sui miei altri repository, **tra il 37% e il 98% dei merge produce esattamente i file su cui la pull request era già stata testata**. Ho aggiunto la modalità 1 a quattro di loro, e ogni volta il merge della pull request che la aggiungeva è stato il primo vero test:

| Repository | Esecuzione su `main` dopo il merge | Prima |
|---|---|---|
| `graft` | **17 s**: tutto saltato | 6,0 min di mediana |
| `ai-running-coach` | **18 s**: l'intero workflow Tests saltato | da 3 a 11 min |
| `ai-nutrition-coach` | **3,7 min**: test saltati, build e pubblicazione dell'immagine eseguite comunque | 5,9 min di mediana |
| `leanproxy-mcp` | Lint **30 s** invece di 2,5 min; Test invariato | |

Su `leanproxy-mcp` ho lasciato di proposito il job `test` in esecuzione su `main`: il suo report di coverage è la base con cui Codecov confronta le pull request. Su `ai-nutrition-coach` l'immagine viene ancora costruita, così quello che viene pubblicato viene da layer testati. Sapere cosa *non* saltare fa parte del lavoro.

Tutti i miei repository sono pubblici, quindi i runner di GitHub per me sono gratis: quello che risparmio è tempo di attesa, non soldi. Su un repository privato gli stessi minuti finirebbero in fattura.

## 7. Gli altri che l'hanno risolto prima

Non ho inventato io l'idea di saltare quello che non è cambiato. Prima di scrivere una riga, ho guardato cosa esiste. La famiglia è grande, e la differenza sta sempre in **cosa lo strumento chiede al vostro repository** in cambio:

| Strumento | Come decide | Cosa gli serve |
|---|---|---|
| **Bazel, Buck2, Pants** (cache remota) | hash degli input dichiarati di ogni target | un grafo di build completamente dichiarato ed ermetico |
| **Nx `affected`, Turborepo** | grafo dei progetti, hash degli input di ogni task | un workspace monorepo e la sua configurazione |
| **Gradle Develocity** Predictive Test Selection | un modello addestrato sulla storia delle build | Gradle o Maven, un server Develocity, una licenza a pagamento |
| **CloudBees Smart Tests** (ex Launchable) | un modello addestrato sulla storia dei test | risultati dei test caricati sul loro SaaS |
| **Meta** [Predictive Test Selection](https://engineering.fb.com/2018/11/21/developer-tools/predictive-test-selection/) | un modello sulle modifiche passate; ha dimezzato il costo dell'infrastruttura di test prendendo più del 99,9% delle modifiche difettose | la storia e il grafo di build alla scala di Meta |
| **Datadog** [Test Impact Analysis](https://docs.datadoghq.com/tests/test_impact_analysis/how_it_works/) | code coverage per test; salta un test passato quando i suoi file sono identici | il tracer di Datadog, per linguaggio; file di dati e dipendenze non vengono visti |
| **pytest-testmon** | Coverage.py, test per test | solo Python e pytest |
| **[fabricate](https://github.com/brushtechnology/fabricate)**, memoize.py | `strace` su un comando di build, hash dei file che ha aperto | è uno strumento di build, non di CI |
| **[skip-duplicate-actions](https://github.com/fkirc/skip-duplicate-actions)**, [skip-if-passed](https://github.com/kibalabs/github-action-skip-if-passed) | salta un job GitHub già andato a buon fine sullo stesso tree git | GitHub Actions |
| **dorny/paths-filter** | glob sui file modificati | regole scritte e mantenute a mano |

Saltano all'occhio due cose. I grandi sistemi (Bazel, Develocity, Meta) sono eccellenti, ma vi chiedono o di dichiarare tutto il vostro grafo delle dipendenze, o di mandare la vostra storia a un modello. È un prezzo ragionevole per un'azienda con migliaia di ingegneri, non per un repository con tre workflow. E l'antenato più vicino di Ichnos, **fabricate**, aveva avuto la stessa idea più di quindici anni fa con `strace`, ma per le build.

Quindi Ichnos si mette in un piccolo spazio libero: **dipendenze osservate (nessun grafo da dichiarare, nessun modello da addestrare), applicate ai comandi e ai test della CI, con la memoria nel vostro repository.** Per la modalità 1, l'idea dello "stesso tree git" esiste già in `skip-duplicate-actions`; Ichnos guarda job per job: il commit deve essere il merge di quella pull request, e ogni job indicato deve aver davvero girato ed essere passato lì. Un job che la pull request ha saltato non conta.

## 8. Il video

Come [quello di Graft](/it/non-serve-scion-graft-review-delle-pull-request-degli-agenti/), il video non è un file video: ogni fotogramma è disegnato in JavaScript su un canvas, sopra una voce sintetica Kokoro ([come è fatto](/it/video-narrati-senza-file-video-canvas-javascript/)). Ottanta secondi, sette scene: il problema, la regola, l'impronta, le tre modalità, cosa è stato misurato, cosa è ancora sperimentale.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://mmornati.github.io/ichnos/videos/ichnos-explained/?embed=1&lang=en" title="Ichnos, explained" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#ecebe6"></iframe>
</div>

*Premete Play (con l'audio). [Apritelo nella sua pagina](https://mmornati.github.io/ichnos/videos/ichnos-explained/) per i capitoli e i sottotitoli. Video solo in inglese.*

## 9. Limiti, onestamente

- **Il tracing funziona solo su Linux.** Su macOS e Windows i comandi girano senza tracing e non vengono mai saltati.
- **Il tracing costa tempo**: circa 1,3× con eBPF, 2× con `strace`, quasi 3× su una suite di test Node. Su codice molto accoppiato, la maggior parte dei test gira comunque, quindi il costo non viene ripagato.
- **Non tutto è un file.** Le versioni degli strumenti, la rete, l'orologio e le variabili d'ambiente sono invisibili. Tenete un'esecuzione schedulata con `--no-skip`.
- **I test con un limite di tempo** possono andare in timeout sotto tracing: un test da 5 secondi è fallito in un'esecuzione tracciata su due.
- **Solo i miei repository.** Nessun altro l'ha usato. L'audit è stato fatto su un solo progetto Python; Go e Rust non sono stati provati.
- **Versione 0.** Le opzioni e il formato della memoria possono ancora cambiare, e non è ancora su PyPI (il nome `ichnos` lì è già preso; il pacchetto si chiamerà `ichnos-ci`).

## 10. Provatelo

- **Cominciate dalla modalità 1.** Poche righe in un workflow, niente salvato, nessun accesso in scrittura. La pagina [getting started](https://mmornati.github.io/ichnos/docs/getting-started/) ha il workflow e le tre decisioni da prendere (un solo check obbligatorio, i job che devono girare davvero su `main`, i job che dipendono dal mondo esterno).
- **Leggete il [design](https://github.com/mmornati/ichnos/blob/main/docs/design.md) e i [findings](https://github.com/mmornati/ichnos/blob/main/docs/findings.md)** prima di usare la modalità di tracing: c'è tutto quello che ho misurato, compreso quello che non ha funzionato.
- **Sulla vostra macchina**: `pip install git+https://github.com/mmornati/ichnos@v0.1.0`, poi `ichnos doctor` vi dice quale tracer può usare, e `ichnos estimate` rigioca la vostra storia git per prevedere il risparmio prima di cambiare qualsiasi cosa.

Il codice non costa più niente. La review e la CI sì. Con Graft e Ichnos provo a far scendere il peso dove si può, ma sempre nello stesso modo: prima misurare, dimostrare che non si rompe niente, e solo dopo lasciare che una macchina decida al posto mio.
