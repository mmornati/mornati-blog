---
title: "Il mio Home Assistant vive in Git: 236 pull request, uno smoke boot e agenti che non toccano mai il server"
url: https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/
author: Marco Mornati
date: 2026-12-12
language: it
description: "Ogni automazione degli ultimi quattro articoli è arrivata a casa mia nello stesso modo: una pull request su un repository Git, una CI che avvia la vera immagine di Home Assistant con la modifica, e un merge che il server scarica da solo. Anche le modifiche fatte dall'interfaccia tornano come pull request. Da luglio: 236 pull request, 134 aperte da agenti di codice, 95 backup di deriva uniti in automatico. Come funziona, cosa ha intercettato, e una ricetta per metterlo in piedi con il vostro assistente IA."
tags: ["home-assistant","gitops","github-actions","ci","docker","claude-code","ai","prompt"]
translations:
  en: https://blog.mornati.net/home-assistant-in-git-236-pull-requests-and-a-smoke-boot.md
  fr: https://blog.mornati.net/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot.md
---

# Il mio Home Assistant vive in Git: 236 pull request, uno smoke boot e agenti che non toccano mai il server

Gli ultimi quattro articoli di questo blog descrivevano automazioni: [il distacco dei carichi](https://blog.mornati.net/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/), [gli avvisi di perdita](https://blog.mornati.net/it/un-contatore-d-acqua-zigbee-e-avvisi-di-perdita-che-chiedono-prima-di-gridare/), [due auto su un contatore](https://blog.mornati.net/it/due-auto-un-contatore-riconoscerle-dalla-curva-di-ricarica/), [un deumidificatore](https://blog.mornati.net/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant/). Ognuno finisce con "scritto in una sessione di Claude Code sul repository della mia configurazione di Home Assistant". Questo articolo parla di quel repository, perché è il motivo per cui lascio che degli agenti di codice scrivano automazioni per casa mia.

**Nessun agente modifica mai un file sul server di Home Assistant.** Aprono pull request. Una macchina avvia Home Assistant con la modifica. Io faccio il merge. Il server scarica.

## Il giro

La configurazione (`configuration.yaml`, `automations.yaml`, i package, i template, gli script, le dashboard in YAML) vive in un repository GitHub privato. L'app HA GitOps (ne parlo più sotto) lo tiene sincronizzato con `/config`, nei due sensi:

*   **Da Git alla casa**: dopo un merge, l'add-on scarica i nuovi commit sul server. Ricarica le automazioni da solo; una mia piccola automazione ricarica il resto di quello che definiscono i package (template, helper, timer, script), così un package unito non gira senza i suoi helper fino al riavvio successivo.
*   **Dalla casa a Git**: quando qualcosa cambia in `/config` (ho modificato un'automazione dall'interfaccia, un aggiornamento HACS ha riscritto un file), l'add-on fa il commit su un branch `auto-backup/` e apre una pull request.

I segreti non vanno mai in Git. `secrets.yaml`, `.storage/`, i database e i log sono ignorati. Per la CI, un `secrets.fake.yaml` contiene un segnaposto per ogni chiave `!secret`, e la CI fallisce se un riferimento non ha il suo segnaposto.

![Da un branch alla casa, e dall'interfaccia di nuovo a Git. L'animazione parte da sola; aprite il player per andare un passo alla volta.](https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/ha-gitops-flow.svg)

## L'app: un fork, e cosa ha aggiunto

La sincronizzazione la fa **HA GitOps**, un'app di Home Assistant (un add-on, nel vecchio vocabolario). L'idea e le prime versioni non sono mie: vengono da [askb/ha-gitops](https://github.com/askb/ha-gitops), di Anil Belur. È lì che sono nati i principi di questo articolo: niente force-push, ogni deriva diventa una pull request, una CI con il controllo di configurazione di Home Assistant e uno smoke boot fa da cancello al merge, segreti finti in CI, e le PR unite tornano sulla box. Anche le regole che riconoscono un segreto scritto in chiaro in un file normale vengono da lì.

Lo uso tramite [il mio fork, mmornati/ha-gitops](https://github.com/mmornati/ha-gitops), che è quello che gira a casa oggi (0.7.0). Da ottobre ci sono entrati circa quarantacinque commit, quasi tutti perché qualcosa di reale era andato storto sulla mia box:

| Versione | Cosa ha aggiunto |
|---|---|
| 0.4.0 | La sincronizzazione in tempo reale (webhook GitHub firmato, un `git ls-remote` economico, un watcher dei file), una sola PR di backup che avanza invece di una nuova a ogni giro, la configurazione verificata prima di ogni ricarica, entità e pulsanti MQTT in Home Assistant, e il token GitHub tenuto fuori da `/config/.git` (quindi fuori dai backup di HA) |
| 0.4.1 – 0.4.3 | Correzioni dal campo: un lock che BusyBox capisce, niente più falsi "conflitti di stash" dopo un backup unito, una PR di backup che si apre anche quando tocca migliaia di file |
| 0.4.4 | Mai fare commit di copie di file segreti, e **trattenere** ogni file che sembra contenere un segreto: resta sulla box ed è elencato, mai inviato |
| 0.5.0 – 0.5.2 | Un pannello dentro Home Assistant: cosa c'è sulla box, in revisione, trattenuto, cosa è arrivato su main, con scarta, merge, revert e riavvio; segue il tema di Home Assistant |
| 0.6.0 | Il motore in bash sostituito da un pacchetto Python testato |
| 0.7.0 | Meno file trattenuti per niente, e una parola da dire su quelli che lo sono: *non è un segreto, fanne il backup*, o *ignora questo file* |

Ecco il pannello. Questi screenshot vengono dall'app vera, versione 0.7.0, fatta girare su una box demo usa e getta con le fixture di test del progetto stesso: una configurazione fittizia "Maison Démo", un GitHub finto e un Home Assistant finto. Nessun file, commit o nome viene da casa mia, e la "password" del file trattenuto è finta, scritta per la demo.

![Il pannello di HA GitOps: due file non ancora salvati, due nella PR di backup n. 1 con i controlli passati, un file trattenuto perché sembra contenere un segreto, e gli ultimi commit su main](https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/ha-gitops-panel.webp)

*La box contro GitHub a colpo d'occhio. Il `mqtt.yaml` trattenuto è aperto: la regola che l'ha trattenuto, e le due scelte aggiunte nella 0.7.0. Il suo contenuto non viene mai mostrato, né inviato a GitHub.*

![Lo stesso pannello su un telefono, con il tema scuro](https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/ha-gitops-panel-phone.webp)

*Su un telefono, con il tema scuro: il pannello segue il tema che usa Home Assistant.*

## Un solo job di CI, prima il più economico

Ogni pull request lancia un solo job, e i suoi passi si fermano al primo errore:

| Passo | Cosa intercetta |
|---|---|
| yamllint, Prettier, actionlint, zizmor | Sintassi, stile e workflow pericolosi |
| gitleaks | Un segreto committato per sbaglio |
| Controllo di configurazione di Home Assistant | Una configurazione non valida, per la versione di produzione |
| **Smoke boot** | Tutto quello che il controllo non vede |

Lo smoke boot è il passo che conta. Avvia **esattamente la versione di Home Assistant che gira in produzione** in Docker, con questa configurazione e i segreti finti, aspetta "Home Assistant initialized", aspetta altri 20 secondi per le integrazioni lente, interroga il frontend dall'interno del container e poi legge il log. **Qualsiasi riga ERROR o CRITICAL fa fallire la PR**, a meno che non corrisponda a uno dei 20 schemi precisi di una lista di eccezioni (niente broker MQTT in CI, niente dispositivi della rete locale, niente credenziali cloud). Lo script segnala anche le eccezioni che non hanno preso niente, così si tolgono quando non servono più.

Un controllo statico dice che lo YAML è valido. Uno smoke boot dice che Home Assistant si avvia con quello, e che niente si lamenta. Lo spazio tra i due è dove vivono gli errori di esecuzione: un template che fallisce solo quando viene calcolato, un helper usato prima di esistere, un'integrazione che rifiuta un'opzione all'avvio.

Oltre allo smoke boot, la maggior parte dei package ha il suo test di replay (30 cartelle sotto `tests/`), lanciato a mano o dall'agente prima della PR. Sono loro le "N verifiche" degli articoli precedenti.

## Chi fa il merge di cosa

**Le PR di deriva si uniscono da sole.** Una PR da un branch `auto-backup/` viene unita in automatico appena il job di CI è verde. È la casa che dice a Git cosa è cambiato, e gira già da un po'. Se fallisce la CI, resta aperta e la guardo.

**Quelle di persone e agenti mai.** Le leggo, e faccio io il merge. È tutto il contratto con gli agenti di codice: possono scrivere tutto, testare tutto e proporre tutto, ma l'unica strada verso la casa passa da una CI verde e dal mio clic.

## Dove gira la CI, e quanto costa

Il repository è privato, sul piano gratuito. GitHub fattura ogni job arrotondato al minuto superiore: job paralleli separati per ogni controllo costavano circa 11 minuti fatturati per push per 4 minuti di lavoro. Ora è un solo job, e non gira niente sul commit di merge (la PR ha già testato il risultato unito).

Il job può anche girare su un **runner self-hosted** su un mini-PC di casa, quando una variabile del repository lo dice. Gira in Docker con il suo demone Docker, dietro un firewall che lo tiene lontano dalla rete di casa. Un interruttore opzionale cambia la variabile in automatico quando i minuti gratuiti stanno per finire. Il token di scrittura dell'auto-merge non lascia mai i runner di GitHub.

## Il controllo prima di un aggiornamento

Un secondo workflow gira ogni giorno: lo stesso controllo e lo stesso smoke boot, ma con **l'ultima versione stabile** di Home Assistant invece di quella di produzione. Se fallisce, apre una issue con l'etichetta `ha-upgrade-blocker`: "non aggiornare il server finché questa non è chiusa". La issue si chiude da sola quando il controllo torna a passare, o quando la produzione ha raggiunto quella versione e i controlli delle PR la coprono.

È scattata una volta finora. Il 3 dicembre lo smoke boot della 2026.12.0 è fallito con questa configurazione. La issue me l'ha ricordato ogni giorno, e si è chiusa il 6 dicembre quando la produzione è passata alla 2026.12.0. Un terzo workflow, settimanale, cerca segreti in tutta la cronologia.

## I numeri

| Dal 19 luglio 2026 | |
|---|---|
| Pull request | 236 |
| Aperte da sessioni di Claude Code | 134 |
| Backup di deriva dalla casa | 95 |
| Dependabot (aggiornamenti dei workflow) | 4 |
| Unite | 218 |
| Issue "non aggiornare" | 1 |

La curva dice il resto: 4 pull request a luglio, 29 a settembre, 44 a ottobre, **131 a novembre**. È lì che è stato costruito quasi tutto quello che questo blog ha descritto ultimamente. Non sarebbe stato possibile, o comunque non sensato, modificando file sul server.

## La ricetta per il vostro assistente

Non vi serve il mio repository per farlo. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate); è la messa in opera, nell'ordine in cui la rifarei.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: mettere la mia configurazione di Home Assistant in Git, con una CI che la avvia prima che qualcosa arrivi a casa
Fonte: https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/

Mi aiuterai a metterlo in piedi per il MIO Home Assistant. Vai un passo alla volta, e aspetta la mia conferma prima di qualsiasi cosa che scriva sul mio server o su GitHub.

PRIMA DI FARE QUALSIASI COSA
1. Chiedimi: come è installato Home Assistant (HA OS con add-on, container, core), quale versione gira in produzione, se ho già un repository Git per la configurazione, e se uso GitHub (repository pubblico o privato, piano gratuito o no).
2. Elenca cosa c'è nel mio /config e ordinalo: la configurazione dichiarativa da tracciare (configuration.yaml, automazioni, script, package, template, blueprint, dashboard YAML, configurazione ESPHome e Zigbee2MQTT), i segreti, lo stato di esecuzione e i file generati da ignorare. Mostrami il .gitignore che proponi prima di crearlo.
3. Elenca ogni chiave !secret e ogni !include di un file che non sarà in Git.
4. Chiedimi se voglio che le modifiche fatte dall'interfaccia tornino in Git in automatico, e se ho una macchina a casa che potrebbe far girare job di CI.
Se non vedi la mia configurazione, chiedimi queste informazioni invece di supporle.

COSA VOGLIO
A. Un repository privato con solo la configurazione dichiarativa. Un secrets.fake.yaml con un segnaposto per ogni chiave !secret, e un segnaposto per ogni !include che resta sul server. Un controllo che fallisce se un riferimento non ha il suo segnaposto.
B. Una sincronizzazione nei due sensi tra /config e il repository (su HA OS: un'app GitOps come HA GitOps, https://github.com/mmornati/ha-gitops, fork di https://github.com/askb/ha-gitops; altrimenti un piccolo script con git pull e un commit programmato della deriva su un branch separato, aperto come PR).
C. Un solo job di CI per pull request, passi prima i più economici, stop al primo errore: yamllint e formattazione, un linter dei workflow e un audit di sicurezza dei workflow, una ricerca di segreti nei commit della PR, il controllo di configurazione di Home Assistant, poi uno smoke boot.
D. Smoke boot: avviare esattamente la versione di Home Assistant di produzione in Docker con la configurazione e i segreti finti, senza porte pubblicate; aspettare la riga "Home Assistant initialized", poi 20 secondi; interrogare il frontend dall'interno del container; fallire su qualsiasi riga ERROR o CRITICAL che non corrisponda a una lista di eccezioni fatta di espressioni regolari precise, ognuna con un commento che dice perché è attesa in CI. Segnalare le eccezioni che non hanno preso niente.
E. La versione di produzione letta da un file tracciato (Home Assistant scrive .HA_VERSION), mai scritta a mano.
F. Le PR di deriva (il branch usato dalla sincronizzazione) si uniscono da sole quando la CI è verde. Tutte le altre PR le unisce una persona.
G. Un workflow quotidiano che lancia gli stessi controlli con l'ultima versione stabile di Home Assistant e apre una issue "non aggiornare" quando falliscono, chiusa in automatico quando passano o quando la produzione raggiunge quella versione.
H. Una ricerca settimanale di segreti in tutta la cronologia.
I. Dopo una sincronizzazione che porta nuovi commit, ricaricare quello che definiscono i package (template, helper, script, timer), non solo le automazioni.

PROTEZIONI (non negoziabili)
- Niente da secrets.yaml, .storage, database, log o token va mai in Git. Lancia una ricerca di segreti sul primo commit prima di fare il push.
- Nessun agente di codice scrive sul server. Le modifiche arrivano a casa solo tramite una pull request unita.
- Mai unire in automatico altro che le PR di deriva.
- Nessuna eccezione generica ("ERROR"). Un messaggio, una voce, un commento.
- Un runner self-hosted, se ne voglio uno, gira in Docker con il suo demone Docker, senza accesso alla mia rete di casa oltre a quello che serve ai job, e non tiene mai un token di scrittura.
- Su un repository privato gratuito, tieni la CI in un solo job e non rilanciarla sul commit di merge: ogni job è fatturato arrotondato al minuto.

CASI DI TEST
1. Una PR con un template che usa un helper che non esiste -> il controllo di configurazione può passare, lo smoke boot deve fallire sulla riga del log.
2. Una PR che aggiunge "!secret new_key" senza segnaposto -> la CI fallisce e dice quale chiave.
3. Una PR che aggiunge una chiave API in chiaro -> la ricerca di segreti fallisce.
4. Un'automazione modificata dall'interfaccia -> compare una PR di deriva, la CI gira, e si unisce da sola quando è verde.
5. Una PR di deriva che rompe l'avvio -> resta aperta e vengo avvisato.
6. Una nuova versione stabile il cui smoke boot fallisce con la mia configurazione -> si apre una issue "non aggiornare", che si chiude da sola più tardi.

METODO
Mostrami prima il piano e i file che creeresti, e fammi le tue domande. Poi fallo in quest'ordine: .gitignore e primo commit (dopo una ricerca di segreti), i segreti finti, la CI con il controllo di configurazione, lo smoke boot con una lista di eccezioni vuota (aggiungi le voci una per una con me), la sincronizzazione, l'auto-merge della deriva, il controllo quotidiano. Fai un errore voluto in una PR di prova per dimostrare che lo smoke boot lo prende prima di contarci.
~~~~~


Due consigli. Cominciate dallo smoke boot con una lista di eccezioni vuota, e aggiungete le voci una per una, ognuna con un commento: è nella lista di eccezioni che i bug si nascondono se si è pigri. E lasciate che le PR di deriva si uniscano da sole solo dopo che la CI è stata rossa almeno una volta per un motivo vero, così sapete che morde.

## Come è stato fatto

La maggior parte della CI, dei test e del runner è stata scritta in sessioni di Claude Code sul repository stesso, come una parte delle modifiche del fork, il che fa un bel cerchio: gli agenti hanno costruito il cancello che ora devono passare. I numeri qui sopra vengono dall'API di GitHub e dal README del repository; la storia del fork dal suo changelog. Gli screenshot li ha fatti quella sessione sulla box demo descritta sopra. La mia parte: la regola che nessun agente tocca il server, la regola che solo la deriva si unisce da sola, e ogni merge che non era deriva.
