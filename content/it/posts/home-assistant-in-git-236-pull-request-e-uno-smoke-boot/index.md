---
title: "Il mio Home Assistant vive in Git: 236 pull request, uno smoke boot e agenti che non toccano mai il server"
categories:
- smart-home
- devops
tags:
- home-assistant
- gitops
- github-actions
- ci
- docker
- claude-code
- ai
- prompt
date: '2026-12-12T07:00:00.000000+00:00'
draft: false
slug: home-assistant-in-git-236-pull-request-e-uno-smoke-boot
translationKey: home-assistant-gitops
cover: cover.jpg
showHero: true
keyfigure: '236 PR da luglio, 134 da agenti di codice, 0 modifiche sul server'
description: "Ogni automazione degli ultimi quattro articoli è arrivata a casa mia nello stesso modo: una pull request su un repository Git, una CI che avvia la vera immagine di Home Assistant con la modifica, e un merge che il server scarica da solo. Anche le modifiche fatte dall'interfaccia tornano come pull request. Da luglio: 236 pull request, 134 aperte da agenti di codice, 95 backup di deriva uniti in automatico. Come funziona, cosa ha intercettato, e una ricetta per metterlo in piedi con il vostro assistente IA."
summary: "L'app HA GitOps (il mio fork di askb/ha-gitops) tiene /config e un repository GitHub privato sincronizzati nei due sensi. Ogni PR passa da un solo job di CI: lint, ricerca di segreti, il controllo di configurazione di Home Assistant e uno smoke boot della versione di produzione in Docker che fallisce su qualsiasi errore inatteso nel log. Le PR di deriva dall'interfaccia si uniscono da sole quando sono verdi; quelle di persone e agenti mai. Cosa ha aggiunto il fork, con screenshot del suo pannello su una box demo. Un controllo quotidiano avvia la prossima versione stabile e apre una issue prima di un aggiornamento. Il runner self-hosted, i costi, i numeri e la ricetta."
---

Gli ultimi quattro articoli di questo blog descrivevano automazioni: [il distacco dei carichi](/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/), [gli avvisi di perdita](/it/un-contatore-d-acqua-zigbee-e-avvisi-di-perdita-che-chiedono-prima-di-gridare/), [due auto su un contatore](/it/due-auto-un-contatore-riconoscerle-dalla-curva-di-ricarica/), [un deumidificatore](/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant/). Ognuno finisce con "scritto in una sessione di Claude Code sul repository della mia configurazione di Home Assistant". Questo articolo parla di quel repository, perché è il motivo per cui lascio che degli agenti di codice scrivano automazioni per casa mia.

**Nessun agente modifica mai un file sul server di Home Assistant.** Aprono pull request. Una macchina avvia Home Assistant con la modifica. Io faccio il merge. Il server scarica.

## Il giro

La configurazione (`configuration.yaml`, `automations.yaml`, i package, i template, gli script, le dashboard in YAML) vive in un repository GitHub privato. L'app HA GitOps (ne parlo più sotto) lo tiene sincronizzato con `/config`, nei due sensi:

*   **Da Git alla casa**: dopo un merge, l'add-on scarica i nuovi commit sul server. Ricarica le automazioni da solo; una mia piccola automazione ricarica il resto di quello che definiscono i package (template, helper, timer, script), così un package unito non gira senza i suoi helper fino al riavvio successivo.
*   **Dalla casa a Git**: quando qualcosa cambia in `/config` (ho modificato un'automazione dall'interfaccia, un aggiornamento HACS ha riscritto un file), l'add-on fa il commit su un branch `auto-backup/` e apre una pull request.

I segreti non vanno mai in Git. `secrets.yaml`, `.storage/`, i database e i log sono ignorati. Per la CI, un `secrets.fake.yaml` contiene un segnaposto per ogni chiave `!secret`, e la CI fallisce se un riferimento non ha il suo segnaposto.

{{< dav file="ha-gitops-flow" caption="Da un branch alla casa, e dall'interfaccia di nuovo a Git. L'animazione parte da sola; aprite il player per andare un passo alla volta." >}}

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

![Il pannello di HA GitOps: due file non ancora salvati, due nella PR di backup n. 1 con i controlli passati, un file trattenuto perché sembra contenere un segreto, e gli ultimi commit su main](ha-gitops-panel.webp)

*La box contro GitHub a colpo d'occhio. Il `mqtt.yaml` trattenuto è aperto: la regola che l'ha trattenuto, e le due scelte aggiunte nella 0.7.0. Il suo contenuto non viene mai mostrato, né inviato a GitHub.*

![Lo stesso pannello su un telefono, con il tema scuro](ha-gitops-panel-phone.webp)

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

{{< ai-prompt >}}

Due consigli. Cominciate dallo smoke boot con una lista di eccezioni vuota, e aggiungete le voci una per una, ognuna con un commento: è nella lista di eccezioni che i bug si nascondono se si è pigri. E lasciate che le PR di deriva si uniscano da sole solo dopo che la CI è stata rossa almeno una volta per un motivo vero, così sapete che morde.

## Come è stato fatto

La maggior parte della CI, dei test e del runner è stata scritta in sessioni di Claude Code sul repository stesso, come una parte delle modifiche del fork, il che fa un bel cerchio: gli agenti hanno costruito il cancello che ora devono passare. I numeri qui sopra vengono dall'API di GitHub e dal README del repository; la storia del fork dal suo changelog. Gli screenshot li ha fatti quella sessione sulla box demo descritta sopra. La mia parte: la regola che nessun agente tocca il server, la regola che solo la deriva si unisce da sola, e ogni merge che non era deriva.
