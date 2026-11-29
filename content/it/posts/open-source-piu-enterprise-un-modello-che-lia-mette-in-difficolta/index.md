---
title: "Open source + Enterprise: un modello che l'IA mette in difficoltà"
categories:
- ai-coding-agents
tags:
- ai
- open-source
- licensing
- business-model
- self-hosting
- software-engineering
date: '2026-12-04T06:00:00.000000+00:00'
draft: false
slug: open-source-piu-enterprise-un-modello-che-lia-mette-in-difficolta
translationKey: open-source-plus-enterprise-a-model-ai-puts-under-pressure
cover: cover.jpg
showHero: true
description: Molti progetti open source vivono di un'edizione gratuita e di un'edizione a pagamento che aggiunge qualche funzione. In SaaS si paga la gestione e il modello regge. In self-hosting, un agente di codice oggi può scrivere la funzione mancante in un pomeriggio. Una panoramica degli esempi del 2025 e 2026, di cosa permettono davvero le licenze, e di chi rischia di più.
summary: Un'edizione gratuita con licenza libera, un'edizione Enterprise a pagamento con SSO, audit e console di amministrazione. Questo modello fa vivere molti produttori open source. Che fine fa quando un agente di codice può scrivere la funzione mancante? Esempi recenti (Tailwind, Cal.com, MinIO, chardet), una lettura delle licenze, e perché mi preoccupo più dei produttori che dell'open source.
keyfigure: 'Tailwind: circa 80% di ricavi in meno, 75 milioni di download al mese'
---

Installate uno strumento open source sul vostro server. Fa quello che volete, tranne una cosa: l'accesso con l'account aziendale, oppure il registro di audit, oppure i ruoli dettagliati. La funzione esiste, ma nell'edizione Enterprise. Due anni fa avevate due scelte: pagare, o farne a meno. Oggi ce n'è una terza, e richiede un pomeriggio: chiedere a un agente di codice di scrivere quello che manca.

Questo articolo è una riflessione, non un tutorial. Mi chiedo che fine fa il modello economico «una versione gratuita, una versione a pagamento con qualche funzione in più» quando scrivere quelle funzioni non costa quasi più niente. Ho cercato esempi e riletto le licenze. Avviso subito: sull'argomento ci sono molte opinioni e pochissimi numeri.

## 1. Il modello in due minuti

Si chiama **open core**. Il produttore pubblica il cuore del prodotto con una licenza libera. Poi vende una di queste due cose, spesso entrambe:

- **un servizio ospitato** (SaaS): fa girare il prodotto al posto vostro;
- **un'edizione Enterprise self-hosted**: la fate girare voi, con una chiave di licenza che sblocca delle funzioni.

Quello che sta dietro il pedaggio si somiglia da un prodotto all'altro: SSO (SAML, SCIM), registro di audit, permessi dettagliati, console di amministrazione, alta disponibilità. L'SSO a pagamento è abbastanza diffuso da avere un soprannome, la «SSO tax», e [un sito che elenca i produttori che la applicano](https://sso.tax/). Grafana e Metabase, per esempio, riservano SAML alle offerte a pagamento.

## 2. In SaaS, il modello regge

Quando si paga un servizio ospitato, non si paga del codice. Si pagano server, backup, aggiornamenti, qualcuno che si alza di notte quando cade tutto. Un agente di codice non fa niente di questo al posto vostro. Questo modello mi sembra quindi solido, finché il prezzo resta in rapporto con il costo della gestione.

Non è però al riparo da tutto. A febbraio 2026 i titoli del software sono scesi molto in borsa, sull'idea che le aziende avrebbero costruito i propri strumenti in casa con l'IA. Altri analisti, [come SaaStr](https://www.saastr.com/the-2026-saas-crash-its-not-what-you-think), ci vedono soprattutto una crescita che rallenta e budget spostati verso l'IA. Non prendo posizione. Noto solo che la domanda «costruire o comprare» si ripropone ovunque.

## 3. In self-hosting, il calcolo è cambiato

Il caso che mi interessa è l'altro: ospito io lo strumento, e il produttore mi vende una chiave per sbloccare una funzione.

Questo modello si reggeva su un calcolo semplice. Scrivere da soli l'SSO o il registro di audit richiedeva settimane a uno sviluppatore che conosceva il progetto. La licenza costava meno. Con un agente di codice, la prima metà del calcolo è cambiata: l'agente legge il codice del progetto, capisce dove innestare la funzione, e la scrive.

Non ho trovato nessun numero che mostri un calo delle vendite di edizioni Enterprise. Quello che ho trovato sono persone che ci provano:

- A luglio 2026, [Magnus Hedemark](https://magnus919.com/2026/07/vibe-coding-open-core-out-of-its-lockbox-i-use-the-source/) ha analizzato Meetily, un assistente per riunioni con licenza MIT e un'offerta Pro a pagamento. Ha fatto scrivere a un agente un'esportazione PDF in un solo passaggio: 611 righe di Rust in 7 file. Precisa che il modulo non compila ancora così com'è e che andrebbe testato. E classifica lui stesso SSO, multiutente e audit come sforzo «alto» o «molto alto».
- A ottobre 2026, [Ed Huang, CTO di PingCAP](https://www.pingcap.com/blog/open-source-agents-write-code/), scrive che una dashboard più bella è diventata banale per un agente, e che le funzioni periferiche non trattengono più i clienti. Aggiunge che le aziende tengono sempre più spesso le proprie modifiche in fork privati, senza rimandare niente al progetto.

Sono due testimonianze, non una tendenza misurata. Ma descrivono bene quello che chiunque può provare a casa.

## 4. Fork, patch o modulo a fianco

Ci sono tre modi di colmare una mancanza, e nel tempo non costano uguale.

**Il fork.** Si copia il progetto e se ne modifica il codice. È il più potente e il più caro: a ogni nuova versione bisogna riportare le proprie modifiche. Esiste perfino un'organizzazione GitHub, [withsso](https://github.com/withsso), che mantiene fork di progetti con l'SSO aggiunto.

**La patch.** Si tiene il progetto ufficiale e si applica qualche modifica sopra a ogni aggiornamento. Più leggero, ma si rompe appena il codice intorno si muove.

**Il modulo a fianco.** Non si tocca il progetto. Si aggiunge qualcosa intorno: un plugin se il progetto ha un sistema di estensioni, un piccolo servizio che legge il suo database o la sua API, oppure un proxy messo davanti. Per l'SSO è una pratica vecchia: si mette un proxy di autenticazione davanti all'applicazione, e l'applicazione riceve un utente già identificato. Un'esportazione, un report, un avviso, una sincronizzazione degli utenti: tutto questo può vivere fuori dal progetto.

È questa terza strada che l'IA rende davvero accessibile. Un modulo separato è piccolo, ha un confine chiaro, e sopravvive meglio agli aggiornamenti. È esattamente il tipo di lavoro che un agente fa bene. Devo essere onesto: non ho trovato un esempio pubblicato e documentato di questo approccio. È logico, perché chi lo fa non ha nessun motivo di dirlo.

## 5. Cosa dicono le licenze

«Ne ho il diritto?» La risposta dipende da cosa si fa esattamente. Non sono un giurista, e quello che segue è la mia lettura dei testi.

| Famiglia | Esempi | Scrivere la propria funzione | Sbloccare o copiare il codice a pagamento |
|---|---|---|---|
| Cuore permissivo + cartella `ee/` proprietaria | GitLab (MIT + licenza EE), Langfuse | Permesso | Vietato senza abbonamento |
| Cuore copyleft + `ee/` | Documenso, Docmost, Cal.com fino al 2026 | Permesso, con gli obblighi dell'AGPL | Vietato senza abbonamento |
| Source-available | Elastic License 2.0, n8n, Open WebUI | Permesso per uso interno, nei limiti della licenza | Vietato, a volte in modo esplicito |

Qualche precisazione utile:

- **Scrivere non è sbloccare.** In molti progetti il codice a pagamento è visibile nel repository, in una cartella `ee/`. Leggerlo è facile, usarlo no. [La licenza EE di GitLab](https://gitlab.com/gitlab-org/gitlab/-/raw/master/ee/LICENSE) permette di copiare e modificare quel codice per sviluppo e test, ma l'uso in produzione richiede un abbonamento valido, e questo vale anche per le vostre modifiche a quel codice. Riscrivere la funzione da zero nel cuore sotto MIT è un'altra cosa.
- **L'Elastic License 2.0** pone [tre limiti](https://www.elastic.co/licensing/elastic-license): non offrire il software a terzi come servizio ospitato, non aggirare la chiave di licenza, non togliere le note di licenza. Il secondo riguarda direttamente il «disattivo il controllo».
- **L'AGPL** permette di modificare e far girare la propria versione senza distribuirla (sezione 2). Ma se degli utenti vi si collegano in rete, [la sezione 13](https://www.gnu.org/licenses/agpl-3.0.html) vi obbliga a offrire loro il codice sorgente della vostra versione modificata. Cosa significhi quando quegli utenti sono solo i vostri colleghi non mette tutti d'accordo.
- **n8n** [permette l'uso interno](https://docs.n8n.io/n8n-community-license/sustainable-use-license) con la sua Sustainable Use License, e mette i file con `.ee.` nel nome sotto una licenza Enterprise separata.

E poi c'è la zona grigia. A marzo 2026 il manutentore di [chardet](https://simonwillison.net/2026/Mar/5/chardet), una libreria Python, ha pubblicato una versione 7 riscritta con l'aiuto di un'IA e l'ha fatta passare dalla LGPL alla licenza MIT. L'autore originale ha contestato il suo diritto di farlo. La Free Software Foundation ha risposto che un modello che ha ingerito il codice originale non produce una riscrittura pulita. Nessun tribunale si è pronunciato. «L'ha scritto l'IA» non è quindi una risposta giuridica.

## 6. Cosa l'IA non sostituisce

Prima di concludere che le edizioni a pagamento sono morte, bisogna guardare cosa si compra davvero.

- **La manutenzione.** Scrivere la funzione costa un pomeriggio. Tenerla funzionante a ogni aggiornamento del progetto, per anni, costa molto di più.
- **La sicurezza.** Autenticazione e permessi sono proprio i punti in cui un errore costa caro. In un articolo di luglio 2026, [Thoughtworks](https://www.thoughtworks.com/insights/blog/open-source/zero-cost-fallacy-open-source-agentic-era) ricorda che reimplementare ha un costo in tempo, denaro e sicurezza, e che certo codice, come la crittografia, non si riscrive in modo affidabile.
- **La conformità.** Una certificazione non si aggiunge con una patch.
- **La responsabilità.** È la parola che sceglie Ed Huang: un contratto, un impegno di servizio, qualcuno che risponde quando si rompe. Una grande azienda compra qualcuno da chiamare.

Per una banca, questi quattro punti bastano per continuare a pagare. Per un piccolo team o un privato che ospita i propri strumenti, pesano molto meno. Il modello si consuma quindi prima dal basso del mercato.

## 7. Il vero perdente: il produttore «open source + Enterprise»

È la mia preoccupazione principale. Chi rischia di più non sono né gli utenti né l'open source in generale. Sono le aziende il cui fatturato si regge su questo modello.

L'esempio meglio documentato è vicino al mio argomento. A gennaio 2026, [Tailwind Labs](https://www.devclass.com/ai-ml/2026/01/08/tailwind-labs-lays-off-75-percent-of-its-engineers-thanks-to-brutal-impact-of-ai/4079571) ha licenziato tre dei suoi quattro ingegneri. Il fondatore parla di circa l'80% di ricavi in meno e di un traffico sulla documentazione sceso di circa il 40% dall'inizio del 2023, mentre il framework arriva a circa 75 milioni di download al mese. Gli assistenti scrivono Tailwind senza che nessuno passi dal sito, ed era il sito a vendere i prodotti a pagamento. Qui l'IA non ha riscritto niente: ha tagliato la strada tra il progetto gratuito e l'offerta a pagamento.

Dal lato degli economisti, [un articolo di gennaio 2026](https://arxiv.org/abs/2601.15494) modellizza lo stesso meccanismo: quando gli utenti passano da un agente, i manutentori perdono il contatto diretto che li faceva vivere, e si pubblicano meno progetti. È un modello teorico, non una misura.

Come reagiscono i produttori? Diversi si sono allontanati dall'open source negli ultimi due anni:

- **Cal.com** ha chiuso il codice di produzione ad aprile 2026 e ha lasciato una versione comunitaria, Cal.diy, sotto MIT. Il [motivo dichiarato](https://cal.com/blog/cal-com-goes-closed-source-why) è la sicurezza: l'IA oggi sa cercare falle in un codice pubblico. [Discourse ha risposto](https://blog.discourse.org/2026/04/discourse-is-not-going-closed-source) che era una decisione commerciale presentata come una decisione di sicurezza.
- **MinIO** ha tolto la console di amministrazione dall'edizione comunitaria nel 2025, poi ha [smesso di pubblicare immagini Docker](https://linuxiac.com/minio-steering-users-toward-paid-subscriptions/), indirizzando gli utenti verso l'offerta a pagamento.
- **Open WebUI** ha aggiunto nel 2025 una [clausola sul marchio](https://docs.openwebui.com/license/): oltre un certo numero di utenti, togliere il logo richiede una licenza Enterprise.
- **NocoDB** sarebbe passato dall'AGPL a una licenza «fair-code» a gennaio 2026 (per questo punto ho solo una fonte secondaria).

Sulla causa bisogna restare prudenti. Uno solo di questi produttori, Cal.com, cita l'IA, e non per proteggere le vendite. La grande ondata precedente (Elastic, Redis, HashiCorp) era rivolta ai fornitori cloud che rivendevano quei progetti come servizio ospitato. Non posso quindi scrivere «lasciano l'open source a causa dell'IA». Posso scrivere che il riflesso di chiudere esiste già, e che l'IA dà loro un motivo in più.

Quel riflesso ha un prezzo, e l'abbiamo già visto. Quando Elasticsearch, Redis e Terraform hanno cambiato licenza, sono nati dei fork: OpenSearch, Valkey, OpenTofu. Una parte della comunità se n'è andata con loro. Elastic ha [riaggiunto l'AGPL nel 2024](https://www.infoworld.com/article/3499400/elastics-return-to-open-source.html), Redis [nel 2025](https://www.theregister.com/2025/05/01/redis_returns_to_open_source/). Sono tornati indietro.

Il produttore è quindi preso da due lati. Se resta aperto, le sue funzioni a pagamento diventano facili da rifare. Se chiude, invita qualcuno a riprendere l'ultima versione libera e a continuare senza di lui. E con un agente di codice, mantenere un fork richiede meno persone di prima.

## 8. L'open source, lui, può continuare

È la parte che mi rassicura. L'IA che indebolisce il produttore è anche quella che rende l'open source meno caro da produrre.

Riscrivere un progetto intero era un lavoro di squadra di diversi anni. Oggi degli sviluppatori lo fanno con un agente, spesso senza dirlo. Niente impedisce loro di pubblicare il risultato con una licenza interamente libera, senza un'edizione a pagamento da proteggere. Se un progetto si chiude o svuota la versione gratuita, l'alternativa può arrivare in pochi mesi, portata avanti da due o tre persone.

Due riserve, per non vendere sogni. La prima è giuridica: il caso chardet mostra che una riscrittura fatta dall'IA di un codice che si ha sotto gli occhi non cancella per forza la licenza originale. La seconda è umana: scrivere un progetto è veloce, mantenerlo per dieci anni richiede ancora delle persone, e quelle persone devono vivere di qualcosa. Se «open source + Enterprise» non paga più, bisognerà trovare un altro modello.

## 9. Limiti di questa riflessione

- **Nessun dato di vendita.** Tutto quello che ho trovato sull'erosione delle edizioni Enterprise è opinione o testimonianza. L'unico numero solido, Tailwind, riguarda un meccanismo diverso.
- **Fonti spesso secondarie.** Ho letto i testi delle licenze citate e l'annuncio di Cal.com, ma diversi fatti (MinIO, NocoDB, Open WebUI) vengono dalla stampa specializzata.
- **Non sono un giurista.** La sezione sulle licenze è una lettura, non un parere. Le licenze cambiano: rileggete il file `LICENSE` del progetto che vi interessa.
- **Un saggio che non ho potuto leggere.** Un articolo spesso citato sull'argomento descrive un agente che ricostruisce funzioni a pagamento in due ore. Il sito non me l'ha lasciato leggere, quindi non mi ci appoggio.

## 10. Per concludere

Sono combattuto. Sono preoccupato per le aziende che hanno costruito il proprio fatturato su un'edizione gratuita e un'edizione a pagamento che aggiunge funzioni. Vendevano codice difficile da scrivere, e quel codice sta diventando facile da scrivere. Resta loro da vendere quello che un agente non produce: la gestione, la garanzia, la responsabilità. Alcune ci riusciranno. Altre chiuderanno il codice, e scopriranno che non protegge più come prima.

Per l'open source in sé, sono piuttosto fiducioso. Non è mai dipeso da un solo modello economico, e non è mai costato così poco produrlo. Mi preoccuperebbe di più che ci si abituasse a versioni gratuite sempre più vuote, dicendosi che il resto lo colmerà l'agente.

E voi, avete già fatto scrivere a un agente una funzione che il produttore vendeva? Sono curioso di sapere com'è andata al primo aggiornamento.
