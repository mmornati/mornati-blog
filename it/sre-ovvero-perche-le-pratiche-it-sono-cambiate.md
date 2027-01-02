---
title: "SRE, ovvero perché le pratiche dell'IT sono cambiate"
url: https://blog.mornati.net/it/sre-ovvero-perche-le-pratiche-it-sono-cambiate/
author: Marco Mornati
date: 2021-12-30
language: it
description: "Dai team Dev e SysAdmin a compartimenti stagni fino al DevOps e all'SRE: un viaggio personale nelle pratiche dell'IT, e perché continuiamo a reinventare il modo di costruire e far girare il software."
tags: ["software-development","devops","software-engineering"]
translations:
  en: https://blog.mornati.net/sre-or-why-it-practices-changed.md
  fr: https://blog.mornati.net/fr/sre-ou-pourquoi-les-pratiques-it-ont-change.md
---

# SRE, ovvero perché le pratiche dell'IT sono cambiate

Sono un **vecchio geek**, e lo ripeto sempre al mio team. Non perché mi piaccia essere vecchio, ma perché penso che mi aiuti a capire perché proponiamo nuovi metodi o tecnologie. La storia ci aiuta a evitare i problemi del passato, e vale anche per l'esperienza nell'IT.

Oggi si parla di SRE (Site Reliability Engineering) in molte aziende, diversi anni dopo gli Stati Uniti. Ma non sempre lo applichiamo conoscendo le basi (quale problema stiamo risolvendo?), e creiamo titoli professionali perché le "nuove generazioni" li vogliono.

Proverò a dare qualche esempio dalla mia carriera per spiegare perché introduciamo l'SRE (o il DevOps prima). Se cercate solo una guida completa, vi consiglio [questi ebook](https://sre.google/books/). Io ho letto questo:

![Pagina del libro Site Reliability Engineering, How Google Runs Production Systems (O'Reilly)](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860139/blog/blog/sre-or-why-it-practices-changed/00-bkkoysyBX.png.png)

ed è una lettura molto interessante.

Ma torniamo alla mia storia.

## All'inizio c'erano i Dev e i SysAdmin

Quando ho iniziato la mia carriera nell'IT, quella vera, con uno stipendio, era 17 anni fa 😱😱. Ero un semplice sviluppatore. Il mio lavoro era scrivere un pezzo di codice, farlo funzionare, e basta: qualcun altro si occupava di **compilare il binario finale**, e altri colleghi di installarlo e farlo girare in produzione.

L'**IT a silos**: avete i migliori esperti di ogni campo, ognuno responsabile di una sola parte dell'ambiente: il dev, l'ingegnere della CI, il SysAdmin. Che cosa può andare storto?

I problemi nascono tra un ruolo e l'altro. Il team di sviluppo configurava i portatili con una JVM che non era quella usata per la build e in produzione (perché era proprietaria, grazie IBM 😠). Nemmeno l'application server era lo stesso, per la stessa ragione e perché le risorse del portatile erano lontane da quelle della produzione.

Così a volte la build falliva, o non dava lo stesso risultato (quanti di voi hanno lavorato prima dell'invenzione delle annotazioni Java? E [XDoclet](https://xdoclet.sourceforge.net/xdoclet/index.html), vi dice qualcosa?). E una volta in produzione, il software poteva avere problemi che il team SysAdmin non sapeva risolvere, perché non dipendevano dall'application server, ma forse dall'applicazione, o dalla build. Come si fa a capirlo?

Un esempio classico, che mi è capitato più volte: dopo qualche giorno o settimana l'applicazione cadeva o si riavviava, di solito per il limite di memoria. Che cosa poteva fare il team SysAdmin?

* *Primo passo*: aggiungere RAM. Ma così il problema diventa solo meno frequente: ogni X giorni l'applicazione cade ancora e sveglia chi è reperibile.
* *Secondo passo*: creare un cronjob che riavvia l'applicazione e "risolve" il problema. 🤩😎

So che qualcuno di voi sta sorridendo, perché oggi non penseremmo più a questa soluzione (lo spero 😅). Ma come poteva il team SysAdmin sistemare qualcosa che non aveva creato? L'applicazione era sviluppata dal team dev (e compilata da quello della CI).
E allora? **Monitoraggio.** Il team SysAdmin installa strumenti per raccogliere dati e cercare di capire, poi obbliga il team dev a leggerli e a dargli la soluzione. 🤯

## La pratica DevOps

Visto che le cose non andavano bene, abbiamo introdotto qualcosa di diverso per eliminare questa terra di nessuno tra i ruoli.

> Il DevOps è un insieme di pratiche che unisce lo sviluppo del software (Dev) e le operazioni IT (Ops). Vuole accorciare il ciclo di sviluppo e consegnare in modo continuo software di alta qualità. Il DevOps è complementare allo sviluppo agile, da cui vengono diversi suoi aspetti.

*[Fonte, in inglese](https://en.wikipedia.org/wiki/DevOps)*

Possiamo definirlo in un altro modo: dare più potere al team di sviluppo, avvicinando la CI e i sistemi al codice e a chi lo scrive.
Ma secondo me non è andata come previsto: il DevOps è passato da pratica a titolo professionale. Poi si è trattato di automatizzare l'installazione dei sistemi (Ansible, Puppet...), e abbiamo cercato definizioni di ogni tipo per qualcosa che voleva essere solo un insieme di pratiche, per risolvere il problema descritto all'inizio.

Poi è arrivato il momento di Docker: bello, sul portatile dello sviluppatore possiamo far girare la stessa cosa che gira in produzione, e nello stesso modo. Basta con *sul mio portatile funzionava*. Ma passare a Docker senza un vero problema da risolvere ha prodotto cose completamente folli.

> Come faccio a salvare quello che è cambiato nella mia VM Docker (😩)?
>
> Non è come VMware.

Ma siccome a volte i container Docker cadevano, e non ripartivano da soli, è arrivato Kubernetes a sistemare la cosa. *Un orchestratore per domarli tutti.*
Siamo passati da un sistema semplice e un problema semplice a qualcosa di più complesso, senza sapere bene perché (per me K8s risolve un problema diverso da quello che descrivevo).

## L'SRE per sistemare tutto

Visto che il DevOps aveva fallito (in qualche modo), abbiamo introdotto qualcosa che viene dagli Stati Uniti e da Google, e se viene da Google di sicuro funziona meglio 😅

> Il Site Reliability Engineering (SRE) è un insieme di principi e pratiche che applica aspetti dell'ingegneria del software ai problemi di infrastruttura e di gestione dei sistemi. L'obiettivo principale è creare sistemi software scalabili e molto affidabili. L'SRE è molto vicino al DevOps, ed è stato anche descritto come una sua implementazione specifica.

*[Fonte, in inglese](https://en.wikipedia.org/wiki/Site_reliability_engineering)*

Leggendo la descrizione credo che siamo tutti d'accordo: è quasi la stessa cosa che voleva fare il DevOps.

Quello che cambia (un po') è come guardiamo l'applicazione in produzione: l'importante è avere un'applicazione che offre un servizio ai clienti e rispetta gli SLA definiti; automatizzare tutto per essere veloci in caso di problemi; osservare tutto per poter agire.

Un esempio: un'API del carrello che deve rispondere in meno di 20 ms, con una disponibilità del 99,9%. Questi sono i nostri SLA. Il passo successivo è seguire i valori in produzione: è facile, bastano gli access log di NGINX, BigQuery e Grafana. Quante chiamate non sono *2xx*, e quante superano i 20 ms richiesti?

Per vostra informazione, Google offre un bello strumento per questo, [slo-generator](https://github.com/google/slo-generator). Lo usiamo su tutte le nostre applicazioni e i risultati sono davvero notevoli. (*Dicembre 2026: nel frattempo Google ha archiviato il progetto.*)

![Dashboard Grafana di uno SLO: disponibilità tra 0,997 e 1, burn rate e numero di eventi buoni e cattivi, su 1 ora e 12 ore](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860140/blog/blog/sre-or-why-it-practices-changed/01-saFEbchup.png.png)

Ogni azione intorno all'ambiente dell'applicazione serve a rispettare il vostro SLA e a migliorare il vostro contratto.

Capire questo è **tutto**: immaginate di mettere in produzione una nuova pull request, e che il 20% delle chiamate HTTP risponda 400 o 500 (non importa, ma non 2xx). Tutto il tempo in cui questa versione resta online riduce la vostra disponibilità (e consuma il vostro **Error Budget**). Quanto tempo ci vorrà per sistemarla?

- Siete in grado di tornare indietro?
- Siete in grado di correggere il codice e mettere online una nuova versione?

Partendo da questo errore possiamo agire su:

* La qualità del codice: il processo di revisione delle PR, i test di non regressione...
* L'efficienza della CI: quanto dura la build? Quali passi sono automatici? C'è qualche passo manuale?
* L'efficienza della CD: come viene installata l'applicazione? C'è qualche passo manuale? C'è un monitoraggio che cerca i problemi e torna indietro da solo?
* L'osservabilità della produzione

L'obiettivo del DevOps e dell'SRE è l'**efficienza** della nostra IT. Il time to market è importante e l'automazione aiuta, ma per poter automatizzare tutto dobbiamo osservare i nostri ambienti.

I Dev e i SysAdmin esistono ancora, ma il mestiere negli anni è cambiato. Ed è cambiato per i problemi che ho provato a descrivervi. C'è chi si occupa solo di uno dei due mondi, ma ognuno dovrebbe avere almeno un po' di visibilità sull'altro.
Lavorare in silos completamente isolati può funzionare, ma quasi sempre non risolviamo la causa vera, perché nessuno guarda che cosa succede in mezzo.
