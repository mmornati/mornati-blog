---
title: "Attacchi ordinari, episodio 14: la patch mai applicata"
categories:
- security
tags:
- security
- devsecops
- patching
- vulnerability-management
- sbom
- log4j
- ordinary-attacks
date: '2027-01-11T08:00:00+01:00'
draft: false
slug: la-patch-mai-applicata
translationKey: ordinary-attacks-14
series:
- Attacchi ordinari
series_order: 14
cover: cover.jpg
showHero: true
description: "Un bollettino di sicurezza il lunedì, falla critica, patch disponibile; un ticket che dice \"dopo il rilascio\"; e due mesi dopo, una richiesta sul portale clienti che nessuno riconosce. Nel 2017 un'agenzia di valutazione del credito ha ricevuto l'allerta a marzo ed è stata violata a maggio dall'unico portale che nessuno aveva aggiornato, esponendo 145 milioni di persone; nel 2021, sei mesi dopo la correzione di Log4Shell, degli attaccanti entravano ancora da server non aggiornati. Perché la patch è una corsa, che tu lo voglia o no, e le tre cose che la vincono: sapere dov'è il componente, cominciare da ciò che è esposto su Internet, e controllare cosa gira davvero."
summary: "La maggior parte delle intrusioni non ha bisogno di una falla nuova, solo di una vecchia con una patch che nessuno ha installato. Cosa hanno mostrato un'agenzia di credito e il dopo-Log4Shell, perché gli attaccanti leggono gli stessi bollettini che leggi tu, e perché \"distribuito\" non vuol dire \"in funzione\"."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 14 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Lunedì mattina, giorno 1. Arriva un bollettino di sicurezza: *falla critica nel framework web, patch disponibile, sfruttamento atteso a breve*. Qualcuno apre un ticket: *Applicare la patch. Da fare, dopo il rilascio.*

Il rilascio slitta di una settimana. Poi di un'altra. Poi le ferie. Il ticket resta nella colonna dove i ticket aspettano.

Giorno 62. Nei log del portale clienti, una richiesta che nessuno riconosce: un parametro strano, una risposta `200 OK`. La patch è disponibile da due mesi. Non gira ancora.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-14-le-correctif/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 14: la patch mai applicata" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 113 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Un'agenzia di credito, 2017.** Il 7 marzo 2017 il progetto Apache Struts ha annunciato una falla critica e [pubblicato la correzione lo stesso giorno](https://news.apache.org/foundation/entry/media-alert-the-apache-software). Equifax è stata avvisata il giorno dopo e ha inoltrato l'allerta internamente, ma il suo portale online per le contestazioni, che girava su Struts, non è mai stato aggiornato. Da metà maggio degli attaccanti sono entrati da quel portale e ci sono rimasti 76 giorni, lanciando migliaia di interrogazioni ai database. Secondo la Corte dei conti americana (GAO), [i dati personali di almeno 145,5 milioni di persone](https://www.gao.gov/assets/gao-18-559-highlights.pdf) sono stati esposti. Un certificato scaduto su un apparato di ispezione ha inoltre impedito di vedere i dati che uscivano.
- **Una libreria di log, 2021.** A dicembre 2021 Log4Shell ha colpito Log4j, una libreria di log nascosta in migliaia di prodotti, molti dei cui proprietari non sapevano di averla. Sei mesi dopo, a giugno 2022, l'agenzia americana per la cybersicurezza CISA avvertiva che degli attaccanti [la sfruttavano ancora su server esposti non aggiornati](https://www.cisa.gov/news-events/alerts/2022/06/23/malicious-cyber-actors-continue-exploit-log4shell-vmware-horizon), e chiedeva a chi non aveva aggiornato di considerarsi compromesso.

Nessuno dei due attacchi ha avuto bisogno di una falla nuova e sconosciuta. La correzione era pubblica. Semplicemente non era installata.

## Come funziona, senza gergo

Quando esce una patch, **anche gli attaccanti leggono il bollettino**. La correzione stessa mostra dov'era il buco. In pochi giorni, a volte poche ore, c'è un codice d'attacco funzionante, e dei robot scandagliano tutto Internet in cerca dei sistemi che rispondono con la vecchia versione.

```mermaid
flowchart LR
  B[Bollettino e patch pubblicati] --> A1[Gli attaccanti studiano la correzione]
  A1 --> A2[Attacco funzionante in pochi giorni]
  A2 --> A3[Tutto Internet scandagliato]
  B --> Y1[Dove lo usiamo?]
  Y1 --> Y2[Prima ciò che è esposto]
  Y2 --> Y3[Controllare cosa gira davvero]
```

Sei quindi in una corsa, che tu lo voglia o no. Tre cose la decidono:

1. **Sapere dov'è il componente.** Log4j era dentro prodotti comprati, dentro altre librerie. Senza un elenco di quello che gira da te, la prima settimana passa a cercare.
2. **Cominciare da ciò che è esposto su Internet.** I punteggi di gravità sono uguali per tutti; l'esposizione no. Una falla critica su un server raggiungibile solo dall'interno può aspettare qualche giorno; il portale clienti no.
3. **Controllare cosa gira davvero.** "Distribuito" è quello che dice il robot di rilascio. "In funzione" è quello che risponde il server quando gli chiedi la versione. Un rilascio fallito, una vecchia immagine in cache da qualche parte, un server che nessuno ha elencato: la patch può essere "fatta" e comunque assente.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Una SBOM a ogni build** (CycloneDX o SPDX), salvata con l'artefatto, così "siamo coinvolti?" diventa un'interrogazione, non un'indagine. Includi il software acquistato: chiedi la loro ai fornitori.
- **Dai priorità in base a sfruttamento ed esposizione**, non solo al CVSS: il [catalogo delle vulnerabilità sfruttate della CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) e i punteggi EPSS dicono cosa viene usato adesso; il tuo inventario dice cosa è raggiungibile.
- **Fissa scadenze in base all'esposizione**: esposto su Internet e sfruttato in giorni (o ore), interno in settimane, con un responsabile e un processo di deroga che scade.
- **Verifica la versione in funzione** dopo ogni rilascio (un endpoint di versione, una query sui pacchetti dell'host, un controllo del digest dell'immagine), e metti un allarme quando non corrisponde al rilascio.
- **Quando non puoi aggiornare**: mitiga (regola WAF, disattivazione della funzione, isolamento dell'host), poi cerca tracce di intrusione dalla data in cui la falla è diventata pubblica, non da quando hai aggiornato. Era esattamente il consiglio della CISA per Log4Shell: presumere la compromissione.
- Sorveglia i sorveglianti: il punto cieco di Equifax era un apparato di ispezione con un certificato scaduto da mesi.
</details>

## Perché funziona

- **La patch è in concorrenza con tutto il resto.** Le funzionalità hanno scadenze e responsabili; il ticket della patch né l'una né l'altro.
- **"Se funziona, non toccarlo."** Gli aggiornamenti possono rompere qualcosa, quindi si aspetta, e l'attesa diventa il rischio.
- **Nessuno sa cosa c'è dentro.** Una libreria dentro un prodotto dentro un server: il bollettino non dice "tu", quindi nessuno si sente coinvolto.
- **Gravità senza contesto.** Centinaia di allerte "critiche" al mese, tutte con lo stesso bollino rosso, e nessun modo di vedere quale sia esposta.
- **Il robot dice "riuscito".** Tutti si fidano della spunta verde, nessuno chiede al server.

## I segnali

- Ticket **"applicare la patch"** vecchi di più di un mese, soprattutto su sistemi esposti.
- Un **bollettino** su un componente che non sei "sicuro" di usare.
- Server o apparati **senza responsabile** nell'inventario, o assenti dall'inventario.
- Una versione dichiarata dal server che **non corrisponde** a quella rilasciata.
- Richieste strane nei log **subito dopo** un bollettino pubblico su un prodotto che usi.

## Cosa fare

**Per te**
1. Accetta gli **aggiornamenti** di telefono, computer e router, e non rimandare il riavvio per settimane: è lì che la patch si applica davvero.
2. Sostituisci dispositivi e app che **non ricevono più aggiornamenti**.
3. Al lavoro, se vedi un bollettino di sicurezza su uno strumento del tuo team, **dillo**. Nessuno se la prenderà per un doppione.

**Per il tuo team o la tua azienda**
1. Tenete **l'elenco di quello che possedete e fate girare**: server, applicazioni, apparati, e i principali componenti che contengono.
2. Fissate **scadenze in base all'esposizione**: giorni, non mesi, per ciò che è su Internet; date un responsabile a ogni patch.
3. Trattate una patch in ritardo come un **rischio accettato da qualcuno che ne ha l'autorità**, non come un ticket che invecchia in silenzio.

**Per la piattaforma**
1. Produci una **distinta dei componenti a ogni build** e interrogala quando arriva un bollettino.
2. Usa l'**elenco delle falle sfruttate** come prima priorità, prima della gravità grezza.
3. **Controlla la versione in funzione** dopo ogni rilascio, e metti un allarme in caso di differenza.

## Se è già successo

- **Aggiorna o mitiga subito** (disattivare la funzione, filtrare la richiesta, isolare l'host) su tutto ciò che è esposto.
- **Risali dalla data del bollettino**, non da oggi: cerca nei log i tentativi di sfruttamento da quando la falla è pubblica.
- Se trovi tracce di ingresso, **trattalo come un'intrusione**: isolare, cambiare le credenziali, chiedere aiuto (il tuo fornitore di risposta agli incidenti, e CSIRT Italia se sei soggetto a notifica).
- **Trova tutti gli altri posti** dove gira lo stesso componente, compresi i prodotti acquistati: chiedi ai fornitori.
- Dopo, scrivi **perché la patch ha aspettato**, e correggi quello, non solo il server.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **The Friday patch** segue un piccolo produttore di software con tre bollettini di sicurezza nella stessa settimana: in **1. Three alerts** fai l'inventario dei prodotti con `sbom --vuln` e decidi in base all'esposizione, in **2. What really runs** scopri che il rilascio "riuscito" del venerdì non è mai arrivato e trovi perché è tornata la vecchia versione, e in **3. The patch policy** scrivi le regole. Nello store della community, il **Case file 20: the forgotten patch** si ispira all'agenzia di credito del 2017 (il componente dimenticato, l'apparato di ispezione accecato), e il **Case file 25: the remote lookup** a Log4Shell: trovare i server coinvolti, anche dentro il software acquistato, proteggere ciò che non si può aggiornare, e cercare chi è passato prima.

{{< alert "circle-info" >}}
**Da ricordare**

- Quando esce una patch, anche gli attaccanti leggono il bollettino. È una corsa.
- Sappi cosa possiedi, comincia da ciò che è esposto su Internet.
- Distribuito non vuol dire in funzione: controlla la versione che il server risponde davvero.
{{< /alert >}}

*Prossimo episodio, mercoledì: il backup che era vuoto.*

## Fonti

- The Apache Software Foundation, [Media alert: the Apache Software Foundation confirms Equifax data breach due to failure to install patches provided for Apache Struts exploit](https://news.apache.org/foundation/entry/media-alert-the-apache-software) (settembre 2017)
- US Government Accountability Office, [Data protection: actions taken by Equifax and federal agencies in response to the 2017 breach, GAO-18-559](https://www.gao.gov/assets/gao-18-559-highlights.pdf) (agosto 2018)
- CISA, [Malicious cyber actors continue to exploit Log4Shell in VMware Horizon systems](https://www.cisa.gov/news-events/alerts/2022/06/23/malicious-cyber-actors-continue-exploit-log4shell-vmware-horizon) (giugno 2022)
