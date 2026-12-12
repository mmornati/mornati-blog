---
title: "Attacchi ordinari, episodio 21: il guasto senza attaccante"
categories:
- security
tags:
- security
- resilience
- business-continuity
- updates
- ordinary-attacks
date: '2027-01-25T08:00:00+01:00'
draft: false
slug: il-guasto-senza-attaccante
translationKey: ordinary-attacks-21
series:
- Attacchi ordinari
series_order: 21
cover: cover.jpg
showHero: true
description: "Venerdì mattina, tutti gli schermi del check-in dell'aeroporto diventano blu, poi quelli della clinica, poi quelli della banca, e nessuno è entrato: un aggiornamento di sicurezza inviato a tutte le macchine insieme le ha fatte cadere tutte insieme. A luglio 2024, un solo file difettoso di un fornitore di sicurezza ha bloccato circa 8,5 milioni di computer Windows, da riparare uno per uno, a mano, spesso con una chiave di ripristino conservata su una macchina anch'essa ferma. Perché la disponibilità fa parte della sicurezza, perché gli anelli battono \"tutti insieme\", e la domanda da risolvere prima di quel giorno: se è tutto fermo, come continuiamo a lavorare?"
summary: "Non tutti gli incidenti hanno un attaccante. Un aggiornamento di sicurezza che ha bloccato 8,5 milioni di computer in una mattina, chiavi di ripristino chiuse dentro le macchine che ne avevano bisogno, e come anelli, un piano su carta e una prova trasformano \"si ferma tutto\" in \"alcune cose rallentano\"."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 21 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Venerdì, 7:10. All'aeroporto, tutti gli schermi del check-in diventano blu, si riavviano, poi tornano blu. Le code si allungano. Il personale comincia a scrivere a mano le liste d'imbarco.

Alla clinica accanto, lo stesso. Appuntamenti, ricette, lo schermo della sala d'attesa: tutto blu. E in banca. E alla televisione locale.

Nessuno è entrato. Nessuna richiesta di riscatto, nessun dato rubato. Un aggiornamento di sicurezza, inviato a tutte le macchine nello stesso minuto, le ha fatte cadere tutte nello stesso minuto.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-21-la-panne/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 21: il guasto senza attaccante" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 98 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

Il 19 luglio 2024, CrowdStrike, un fornitore di sicurezza il cui software di protezione gira su molti computer aziendali, ha inviato un normale aggiornamento di contenuto ai suoi sensori Windows. Il file era difettoso. Le macchine che lo hanno ricevuto si sono bloccate, riavviate, e bloccate di nuovo.

- Microsoft ha stimato [circa 8,5 milioni di dispositivi Windows](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) colpiti, meno dell'1% di tutte le macchine Windows, ma concentrati in aziende che fanno girare servizi critici: compagnie aeree, ospedali, banche, televisioni.
- La correzione non poteva essere inviata a distanza a una macchina che non si avviava più. Molte sono state riparate **una per una, a mano**, in modalità di ripristino, e le macchine protette dalla cifratura del disco chiedevano la loro **chiave di ripristino**. In alcune aziende, quelle chiavi erano conservate in un sistema anch'esso fermo.
- [L'analisi delle cause pubblicata da CrowdStrike](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/) descrive una discrepanza tra il file e il codice che lo leggeva, un validatore che l'ha lasciato passare, e una distribuzione a tutti in un colpo solo. Tra le correzioni: una **distribuzione graduale ad anelli**, a partire da un piccolo gruppo di prova (il "canarino"), e più controllo per i clienti su quando arrivano gli aggiornamenti di contenuto.

Nessun attaccante, eppure uno dei più grandi incidenti informatici di sempre. La sicurezza non è solo tenere fuori gli intrusi; è anche far sì che le cose continuino a funzionare.

## Come funziona, senza gergo

Quando tutto riceve la stessa modifica nello stesso momento, un solo errore diventa il problema di tutti in un colpo. Non c'è tempo per accorgersene, non resta una macchina intatta su cui ripiegare.

**Gli anelli** cambiano le cose. L'aggiornamento va prima a poche macchine (il canarino), poi a un gruppo più ampio, poi a tutti, con in mezzo il tempo di osservare e di fermarsi.

```mermaid
flowchart LR
  U[Aggiornamento] --> C[Canarino: poche macchine]
  C -->|tutto bene| R[Anello 2: 10%]
  R -->|tutto bene| A[Tutti]
  C -->|blocco| S[Ci si ferma e si torna indietro]
```

E siccome certi giorni niente basterà, l'altra metà della risposta è una domanda da risolvere prima: **se è tutto fermo, come continuiamo a lavorare?**

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Anelli per i tuoi rilasci**: host canarino, poi gruppi, con controlli di salute automatici e un interruttore di arresto. Per patch di sistema, modifiche di configurazione, aggiornamenti di agenti.
- **Politiche di aggiornamento dei fornitori**: molti fornitori di EDR e SaaS ora permettono di scegliere la versione N-1 o canali di contenuto graduali. Usali per la produzione, e tieni qualche macchina sulla corsia veloce per vedere i problemi per prima.
- **Chiavi di ripristino fuori dal raggio d'impatto**: chiavi BitLocker/FileVault depositate in un posto che non dipende dalle macchine da riparare (export offline, tenant separato, stampate in una cassaforte), con un accesso provato.
- **Accesso fuori banda**: console remote, IPMI/iLO, o una procedura documentata di "avvio in ripristino" che non dipende dall'agente rotto.
- **Ricostruire da zero**: saper reinstallare in fretta trasforma la riparazione a mano in automazione.
- **Esercitazione**: una simulazione a tavolino con lo scenario "tutti i PC Windows sono fermi", compreso chi ha le chiavi e chi decide.
</details>

## Perché funziona

- **La velocità è una caratteristica.** I fornitori di sicurezza spingono i contenuti in fretta per bloccare le nuove minacce, ed è anche per questo che un file sbagliato si diffonde in fretta.
- **Lo stesso software ovunque.** Un parco uniforme è facile da gestire, e cade tutto insieme.
- **Gli aggiornamenti fidati saltano la coda.** Le modifiche di un fornitore di sicurezza raramente sono distribuite a tappe come le tue.
- **Il piano B dipende dal guasto.** Chiavi di ripristino, procedure, persino la pagina di stato stanno sui sistemi fermi.
- **Nessuno prova "tutto".** I piani coprono un server fermo, non l'intero ufficio.

## I segnali

- Tutte le macchine ricevono **ogni aggiornamento nello stesso momento**, senza tappe.
- **Chiavi di ripristino** conservate solo in un sistema che richiede computer funzionanti per accedervi.
- Nessuno sa dire **come lavora il team** se il sistema principale è fermo per un giorno.
- Il **piano di continuità** è un documento che nessuno ha più aperto da quando è stato scritto.
- Nessun elenco di **numeri o procedure essenziali** su carta.

## Cosa fare

**Per te**
1. Tieni **un modo per lavorare senza il sistema**: un elenco di contatti stampato, il numero dell'assistenza informatica, un modulo di carta per l'essenziale.
2. Sappi **chi chiamare** quando il computer non si avvia più, e non provare riparazioni trovate a caso su internet.
3. Se viaggi o hai una visita quel giorno, tieni **l'essenziale offline**: biglietti stampati, codici di prenotazione, ricette.

**Per il tuo team o la tua azienda**
1. Scrivete un **piano "è tutto fermo"**: cosa si ferma, cosa continua su carta, chi decide, come si comunica.
2. **Provatelo una volta all'anno**, anche solo per un'ora.
3. Tenete **chiavi di ripristino e procedure in un posto che funziona ancora** quando il sistema principale no.

**Se sei tecnico**
1. **Distribuisci ogni aggiornamento ad anelli**, i tuoi e quelli dei fornitori quando puoi scegliere.
2. Tieni un **accesso fuori banda** e un modo provato per ricostruire in fretta le macchine.
3. **Prova** l'accesso alle chiavi di ripristino dall'esterno dell'ambiente principale.

## Se è già successo

- **Ferma la distribuzione** se è tua; sospendi gli aggiornamenti se è di un fornitore e puoi farlo.
- **Passa al piano B**: carta, telefoni, procedure manuali. Di' alle persone cosa fare, non solo che è rotto.
- **Dai priorità** alle macchine che contano di più (cure, pagamenti, sicurezza) e ripara in quell'ordine.
- **Tieni traccia delle chiavi di ripristino**: chi ha chiesto quale, per cambiare poi le chiavi sensibili.
- Dopo, scrivi **cosa ti è mancato**, e correggi il piano, non solo le macchine.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 24: the Friday of the counters** dello store della community si ispira al guasto di luglio 2024, senza alcun attaccante. In **1. Every counter at once** trovi il file colpevole nel giornale di un banco bloccato in modalità di ripristino, in **2. The keys in the safe** ripari nell'ordine giusto, e in **3. The rings** imposti gli anelli di distribuzione perché il prossimo aggiornamento sbagliato si fermi al canarino.

{{< alert "circle-info" >}}
**Da ricordare**

- Non tutti gli incidenti hanno un attaccante. Far funzionare le cose fa parte della sicurezza.
- Aggiornamenti ad anelli: prima poche macchine, con il tempo di fermarsi.
- Preparati al giorno in cui tutto si ferma, e tieni le chiavi in un posto che funziona ancora.
{{< /alert >}}

*Prossimo episodio, mercoledì: "Non sono un robot… ora incolla questo".*

## Fonti

- Microsoft, [Helping our customers through the CrowdStrike outage](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) (20 luglio 2024)
- CrowdStrike, [Channel File 291 incident: root cause analysis is available](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/) (agosto 2024)
