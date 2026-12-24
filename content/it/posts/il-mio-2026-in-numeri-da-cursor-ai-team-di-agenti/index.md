---
title: "Il mio 2026 in numeri: da Cursor ai team di agenti"
categories:
- ai-coding-agents
tags:
- ai
- open-source
- home-assistant
- openrouter
- claude
- blogging
- retrospective
date: '2026-12-25T09:00:00+01:00'
draft: false
slug: il-mio-2026-in-numeri-da-cursor-ai-team-di-agenti
translationKey: year-in-review-2026
cover: cover.jpg
showHero: true
description: "Un anno fa, durante le vacanze di Natale, scrivevo con Cursor un gioco per aiutare mio figlio a imparare Python. Un anno dopo, guido team di agenti. Cosa è successo nel mezzo, con i numeri veri: GitHub, l'integrazione Hitachi per Home Assistant, 4,1 miliardi di token su OpenRouter, i progetti e il blog."
summary: "Da 1.124 a 10.161 contributi GitHub sui progetti personali, da 4 a 88 articoli, 4,1 miliardi di token su OpenRouter per 341 dollari. Il bilancio di un anno passato a imparare a lavorare con gli agenti, compresi i numeri che restano piccoli."
keyfigure: "10.161 contributi, 88 articoli, 4,1 miliardi di token"
---

Buon Natale!

Un anno fa, durante queste stesse vacanze, stavo scrivendo un gioco. Mio figlio iniziava Python a scuola, e volevo aiutarlo con qualcosa di più divertente degli esercizi. Era la scusa ufficiale. L'altro motivo è che volevo andare più lontano con il codice agentico: fino ad allora l'IA mi aiutava soprattutto a completare e a capire il codice.

Sono andato a cercare cosa è successo da allora nei miei commit, nelle mie fatture e nelle mie statistiche. Tutti i numeri si fermano al 24 dicembre 2026.

## L'anno in una tabella

| | 2025 | 2026 |
|---|---:|---:|
| Contributi GitHub, progetti personali | 1.124 | **10.161** |
| Contributi GitHub, lavoro | 803 | **2.617** |
| Pull request aperte (personali) | 161 | **2.995** |
| Issue aperte (personali) | 215 | **948** |
| Articoli su questo blog | 4 | **88**, con questo |

{{< chart >}}
type: 'bar',
data: {
  labels: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
  datasets: [
    { label: "Progetti personali", data: [337, 325, 67, 51, 792, 92, 100, 973, 885, 1924, 3102, 1513], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 },
    { label: "Lavoro", data: [8, 135, 50, 64, 595, 387, 323, 69, 252, 206, 154, 374], backgroundColor: '#e8590c', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { stacked: true, beginAtZero: true, title: { display: true, text: "Contributi al mese" } }, x: { stacked: true, grid: { display: false } } },
  plugins: { legend: { display: true, position: 'bottom' } }
}
{{< /chart >}}

Non è stato un anno regolare. Sul lato personale, a parte un maggio intenso, da marzo a luglio non succede quasi niente. In arancione si vede perché: da maggio a luglio è stato un periodo molto intenso al lavoro. A giugno e luglio ho fatto lì addirittura tre o quattro volte più contributi che sui miei progetti. Quello che ho fatto lì è un'altra storia.

Tutti gli altri numeri GitHub di questo post riguardano i miei progetti personali. Lì gli ultimi tre mesi da soli fanno il 64% del totale. La serie più lunga va dal 15 settembre al 13 dicembre: 90 giorni di fila con almeno un contributo. E più del 40% dei contributi cade di sabato o di domenica, perché tutto questo succede nel mio tempo personale.

Questi numeri vanno letti per quello che sono. Non ho lavorato nove volte di più. Una gran parte dei commit e delle pull request dei miei progetti è stata scritta da agenti, con il mio account. Il grafico mostra soprattutto il momento in cui è cambiato il mio modo di lavorare.

## È cominciato prima di Natale, con una pompa di calore

Ricordavo il gioco come l'inizio. I miei commit raccontano un'altra storia.

[home-assistant-csnet-home](https://github.com/mmornati/home-assistant-csnet-home) è l'integrazione Home Assistant che pilota la mia pompa di calore Hitachi. L'ho creata il 31 dicembre 2024. Fino a metà ottobre 2025 andava avanti piano: 61 commit in nove mesi e mezzo. Poi, dal 19 ottobre alla fine dell'anno, 109.

È stata l'IA a fare la differenza. Hitachi non documenta la sua API. Bisognava capire cosa significava ogni campo restituito dalla pompa di calore, ed è esattamente quello che Claude mi ha aiutato a fare, leggendo il JavaScript del sito ([l'ho raccontato qui, in inglese](/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration/)). La prima traccia di un agente in questo repository è quella di Copilot, il 20 ottobre 2025. Cursor compare nove giorni dopo, in un commit intitolato "cursor review problem fixed".

Questo progetto mi ha accompagnato tutto l'anno:

- **42 versioni pubblicate** nel 2026, e 155 pull request integrate;
- **23 persone** oltre a me hanno aperto una issue o una pull request dall'inizio, e cinque di loro hanno del codice nel progetto. Grazie in particolare a [davigar1391](https://github.com/davigar1391), con 17 pull request integrate, e a [CrazYoshi](https://github.com/CrazYoshi), con 5;
- **68 installazioni attive** nelle [statistiche di Home Assistant](https://analytics.home-assistant.io/custom_integrations.json). Questo contatore vede solo chi ha accettato di condividere i propri dati. L'ultima versione è stata scaricata 287 volte in tre giorni, quindi il numero vero è probabilmente più alto.

Io ho una sola pompa di calore. Tutto quello che riguarda gli altri modelli viene da chi ha testato, mandato i propri dati e aspettato le mie correzioni. L'IA ha reso questo supporto molto più facile, ma senza quei riscontri non avrebbe avuto niente da leggere.

E il progetto mi ha restituito il favore: a novembre, è grazie ai suoi dati che Claude ha confermato che [i miei circuiti di riscaldamento erano invertiti da cinque anni](/it/cinque-anni-di-circuiti-invertiti-la-mia-pompa-di-calore-rivista-con-claude/). Avevo ragione fin dall'inizio, e ne sono ancora molto contento.

## Il gioco di Natale

[Cyber Code Academy](https://play.pygame.ovh/) è partito il 21 dicembre 2025, con Cursor e GitHub Copilot. Dopo cinque giorni, nel repository c'erano già più di 250 commit. Sull'intero mese, un quarto porta la firma dell'agente di Copilot. Lo chiamavo ["pure vibe coding"](/building-cyber-code-academy-a-pure-vibe-coding-experiment/).

A novembre 2026 ho chiesto a Opus 5.5 di rileggere tutto il codice con un solo prompt. Ha trovato [50 problemi, di cui due critici](/it/un-anno-dopo-un-modello-piu-forte-rivede-la-mia-app-vibe-coded/): chiunque poteva cancellare gli esercizi. I test di sicurezza dell'epoca verificavano gli attacchi che avevo immaginato io, non il codice. È la migliore misura che ho di quello che è cambiato in un anno.

## Un anno di strumenti

| Quando | Con cosa | Cosa è cambiato per me |
|---|---|---|
| Autunno 2025 | Copilot e Cursor | Passo dal completamento a compiti interi |
| Dicembre 2025 | Cursor e Copilot | Un'applicazione completa in cinque giorni |
| Gennaio | Antigravity | [Test di intrusione](/vibe-coding-custom-penetration-tests-when-ai-becomes-your-security-partner/), e [Nexus-Dev](/from-tools-to-agents-the-evolution-of-nexus-dev/) per dare una memoria agli agenti |
| Marzo | BMAD, poi OpenCode e OpenRouter | [Specificare prima di scrivere codice](/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/), e scegliere io il modello |
| Da maggio a settembre | OpenCode e modelli open-weight | Guardare i token, gli strumenti, la cache e il prezzo |
| Da fine settembre | Claude Code | Team di agenti, [una board condivisa](/it/un-umano-una-board-e-un-team-di-agenti/), revisioni incrociate |

All'inizio scrivevo tutto in un `AGENTS.md` e guidavo il modello un compito alla volta. Oggi discuto una specifica, approvo i ticket e decido le questioni aperte. A ottobre, [un piano previsto per due o tre ingegneri in sei settimane](/it/sei-settimane-in-una-notte-costruire-un-prodotto-nellera-degli-agenti/) è stato costruito in una notte. Il collo di bottiglia non è sparito: sono io.

## 4,1 miliardi di token su OpenRouter

Da marzo a settembre ho lavorato soprattutto con OpenCode collegato a OpenRouter. È la parte dell'anno in cui ho imparato di più su come funzionano i modelli, perché nei log si vede tutto: cosa entra nel contesto, quali strumenti vengono chiamati, cosa arriva dalla cache e quanto costa ogni richiesta.

È anche il periodo in cui contribuisco di meno ai miei progetti, e non solo per via del lavoro. Quando paghi di tasca tua ogni token per dei progetti personali, stai attento. Mi sono limitato a usi semplici, concentrato su quello di cui avevo davvero bisogno. Mi ha insegnato a guardare la fattura, ma di sicuro ha limitato quello che avrei potuto imparare in più.

{{< chart >}}
type: 'bar',
data: {
  labels: ["mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
  datasets: [
    { label: "Token OpenRouter (milioni)", data: [115, 181, 491, 258, 416, 1040, 1480, 58, 31, 29], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Milioni di token al mese" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

In un anno:

- **4,1 miliardi di token** e 98.200 richieste, per **340,68 dollari**;
- **87,6% del contesto servito dalla cache**. È quello che spiega un prezzo medio di 0,08 dollari per milione di token;
- **98% dei token su modelli open-weight**, secondo il riepilogo annuale di OpenRouter;
- due famiglie fanno più del 90% del volume: **MiniMax** (2,1 miliardi, di cui 1,4 per M3) e **DeepSeek** (1,7 miliardi, quasi tutto V4 Flash).

Leggendo quei log ho capito che pagavo soprattutto contesto ripetuto, e spesso descrizioni di strumenti che nessuno usava. Da lì vengono [LeanProxy](https://github.com/mmornati/leanproxy-mcp) e i miei articoli sulla [tassa nascosta dei server MCP](/the-hidden-tax-on-every-ai-request-how-mcp-servers-are-draining-your-token-budget/).

Il crollo di ottobre non è una disintossicazione. Sono passato a Claude Code, con un abbonamento. Pagare ogni token ha poco senso finché i fornitori ce ne regalano la maggior parte. E ho smesso di limitarmi: sul mio Mac i suoi log sommano almeno 7,2 miliardi di token da ottobre, di cui solo 23 milioni scritti dai modelli. Quasi tutto il resto è contesto, riletto a ogni passo.

OpenRouter mi serve ancora, per altro: i [piccoli modelli di decisione](/it/48-modelli-di-decisione-in-tre-mesi-jev-non-e-piu-solo-ne-primo/) che giudicano le mie automazioni. Nell'ultimo mese, 28.700 richieste sono costate 1,59 dollari.

## I progetti

GitHub conta 48 repository creati quest'anno, fork compresi. Ho anche aperto tre organizzazioni, per i progetti troppo grandi per un solo repository:

- [**Horae**](https://github.com/horae-dev) (ottobre): un agente personale self-hosted e prevedibile, con i suoi plugin;
- [**Angelia**](https://github.com/angelia-dev) (ottobre): un bus di eventi che avvisa la CI quando esce una nuova versione;
- [**BREACH**](https://github.com/breach-game) (novembre): un gioco per capire come funzionano gli attacchi veri.

E sul mio account, quelli su cui ho passato più tempo o che uso di più:

| Progetto | A cosa serve | Commit 2026 | Stelle |
|---|---|---:|---:|
| [ai-running-coach](https://github.com/mmornati/ai-running-coach) | Il mio coach di trail, collegato a Garmin | 449 | 32 |
| [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) | Meno token sprecati da MCP | 391 | 5 |
| [nexus-dev](https://github.com/mmornati/nexus-dev) | Una memoria locale per gli agenti | 314 | 8 |
| [graft](https://github.com/mmornati/graft) | La revisione delle pull request degli agenti | 305 | 12 |
| [proton-faces](https://github.com/mmornati/proton-faces) | Cercare nelle mie foto Proton | 195 | 1 |
| [home-assistant-csnet-home](https://github.com/mmornati/home-assistant-csnet-home) | La mia pompa di calore in Home Assistant | 151 | 17 |
| [paeon](https://github.com/mmornati/paeon) | Un collega di reperibilità per il mio server | 130 | 2 |
| [ai-finance-coach](https://github.com/mmornati/ai-finance-coach) | Il bilancio della famiglia | 63 | 9 |
| [vigie](https://github.com/mmornati/vigie) | Controllare un negozio prima di pagare | 45 | 3 |

Le stelle restano modeste, e il mio repository più popolare è ancora [docker-mock-rpmbuilder](https://github.com/mmornati/docker-mock-rpmbuilder), con 62 stelle. È del 2015. Gli agenti non c'entrano niente.

Quello che mi ha portato più lontano non si misura in stelle. Il 13 settembre ho corso i [110 km del Trail Côte d'Opale](/it/preparare-un-ultra-trail-con-ai-running-coach/) in 15 ore e 26. La preparazione è cominciata ben prima del progetto: un piano scritto a febbraio, in un repository privato, con Gemini. Da fine marzo ho continuato con OpenCode e OpenRouter. Per tutto l'anno ho discusso con i miei agenti e adattato i miei allenamenti, in semplici file Markdown. ai-running-coach è la versione pubblica di quel repository, uscita cinque giorni dopo la gara.

## Il blog

Ad agosto ho lasciato Hashnode per [un sito Hugo self-hosted](/migrating-from-hashnode-to-hugo-with-coolify/). Il 16 agosto è anche il mio record dell'anno su GitHub: 686 contributi in un giorno. Da allora, quasi tutto esce in inglese, francese e italiano.

Misuro il pubblico in questo modo solo dall'8 novembre. In poco meno di sette settimane: **3.778 sessioni e 5.812 pagine viste**, comprese le mie visite. È un piccolo blog, e mi va bene così. I tre articoli più letti sono stati letti tutti in francese:

1. [Cinque anni di circuiti invertiti](/it/cinque-anni-di-circuiti-invertiti-la-mia-pompa-di-calore-rivista-con-claude/), la pompa di calore;
2. [Hai provato a spegnere e riaccendere?](/it/hai-provato-a-spegnere-e-riaccendere-monitorare-la-rete-di-casa/), il monitoraggio della rete;
3. [Chi usa davvero la mia fibra?](/it/chi-usa-davvero-la-mia-fibra-copiare-il-traffico-di-casa-su-un-raspberry-pi/), il traffico di casa.

Scrivo soprattutto di agenti, e quello che si legge di più sono le storie di casa.

## LinkedIn e Mastodon

Circa il 30% delle sessioni del blog arriva da LinkedIn. I miei post che hanno girato di più parlavano dell'uso dell'IA più che dei miei progetti: 53.000 visualizzazioni per ["usa l'IA per costruire lo strumento, non per essere lo strumento"](/it/usa-lia-per-costruire-lo-strumento-non-per-essere-lo-strumento/), 41.000 per le sei settimane in una notte.

La settimana scorsa ho comunque deciso di smettere di pubblicare lì. Ho già fatto un'eccezione, per Vigie. I miei appunti hanno il loro posto qui, e [ho spiegato perché](/it/un-quaderno-lasciato-aperto-perche-scrivo-e-creo-cosi-tanto/). Su [Mastodon](https://mastodon.social/@mmornati) ho unito i miei due account a dicembre. Ho 186 follower e molte meno visualizzazioni, ma anche vere domande tecniche in risposta.

## Cosa mi porto via da quest'anno

**Scrivere il codice non è più la parte cara.** Sapere cosa costruire, verificare, e rispondere di quello che gira in produzione, sì.

**Un modello più forte non sostituisce un metodo.** Piccole pull request, un revisore indipendente e una CI che blocca hanno recuperato errori tutto l'anno, quelli degli agenti e i miei.

**Guardare i log cambia il modo di lavorare.** Non avrei mai capito dove finivano i miei token senza leggerli.

**Un utente che risponde vale più di un contatore.** Il progetto che mi ha accompagnato tutto l'anno ha 17 stelle, e persone che mi scrivono quando la loro pompa di calore fa qualcosa di strano.

L'anno scorso in questi giorni scoprivo che si poteva costruire un'applicazione in cinque giorni. Non ho idea di cosa scriverò tra un anno, ed è quello che mi piace.

Grazie a chi ha letto, testato, aperto una issue o mandato del codice. Buone feste, e spegnete un po' gli schermi. Ci proverò anch'io.

## Da dove vengono i numeri

Claude Code ha raccolto i dati partendo dai miei appunti: l'API GitHub, la cronologia git, le statistiche di Home Assistant, il mio account OpenRouter, la misura del pubblico del blog, e i miei post LinkedIn e Mastodon. I contributi GitHub includono i miei repository privati. Quelli del lavoro vengono dal mio profilo GitHub e sono contati a parte. Il totale di Claude Code viene dai log ancora presenti su un solo computer, quindi è un minimo.
