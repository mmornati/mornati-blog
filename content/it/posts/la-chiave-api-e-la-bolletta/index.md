---
title: "Attacchi ordinari, episodio 28: la chiave API e la bolletta"
categories:
- security
tags:
- security
- cloud
- api-keys
- secrets
- ai
- ordinary-attacks
date: '2027-02-08T08:00:00+01:00'
draft: false
slug: la-chiave-api-e-la-bolletta
translationKey: ordinary-attacks-28
series:
- Attacchi ordinari
series_order: 28
cover: cover.jpg
showHero: true
description: "La bolletta cloud del piccolo prototipo di IA del team di solito è venti euro al mese; questo mese sono migliaia e sale ancora, perché una chiave dimenticata in un vecchio codice fa girare modelli di IA a pagamento giorno e notte per qualcun altro. Nel 2024 dei ricercatori l'hanno chiamato LLMjacking, con una stima nel caso peggiore di oltre 46.000 dollari al giorno. Perché una chiave API è un rubinetto che chiunque la tenga può aprire, dove escono le chiavi, e perché la vera domanda è quanto una chiave può spendere prima che qualcuno se ne accorga."
summary: "Una chiave dimenticata in un vecchio prototipo, trovata da un robot, rivenduta, e usata per far girare l'IA di qualcun altro sulla tua bolletta. L'LLMjacking, le stime dei ricercatori, e le abitudini che mettono un budget, un avviso e una scadenza su ogni chiave."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 28 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Lunedì, 9:04. La bolletta cloud del piccolo prototipo di IA del team, quello fatto durante un hackathon la primavera scorsa, di solito è venti euro al mese.

Questo mese sono migliaia. E il contatore **sale ancora**, ogni ora.

Nessuno nel team tocca il prototipo da mesi. Ma la sua chiave, una chiave API con accesso a modelli di IA a pagamento, era ancora in un vecchio file di configurazione. Qualcuno l'ha trovata, e la usa **giorno e notte**, per sé e per altri a cui rivende l'accesso.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-28-la-facture/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 28: la chiave API e la bolletta" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 105 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **LLMjacking, maggio 2024.** Il team di ricerca di Sysdig [ha descritto un attacco](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/) in cui credenziali cloud rubate servivano a usare modelli di IA ospitati dai fornitori cloud, a spese del titolare dell'account, e l'ha chiamato **LLMjacking**. L'accesso veniva anche rivenduto ad altri. La loro stima nel caso peggiore per una vittima: **oltre 46.000 dollari al giorno**.
- **Peggio con i modelli recenti, settembre 2024.** Un [articolo successivo](https://sysdig.com/blog/growing-dangers-of-llmjacking) ha alzato la stima a **oltre 100.000 dollari al giorno** con i modelli più cari, e ha descritto attaccanti che si adattano in fretta: controllare quali modelli una chiave può raggiungere, attivarli, cancellare le tracce.

Sono stime dei ricercatori su quanto può costare una chiave aperta, non totali di perdite registrate. Ma il meccanismo è semplice, e non ha bisogno dell'IA per funzionare: ogni chiave che spende soldi funziona allo stesso modo.

## Come funziona, senza gergo

Una chiave API è un **rubinetto**. Chi la tiene può aprirlo, e **l'acqua la paghi tu**.

```mermaid
flowchart LR
  L[La chiave esce: codice, screenshot, vecchio progetto] --> B[Dei robot la trovano]
  B --> U[Modelli di IA a pagamento, giorno e notte]
  U --> F[La tua bolletta]
  C[Budget, avviso, scadenza] -. limita .-> U
```

Le chiavi escono in modi banali: caricate in un repository di codice, incollate in una chat, visibili in uno screenshot o in un video demo, dimenticate in un prototipo che nessuno guarda più. E **dei robot le cercano tutto il giorno**, sui siti di codice pubblici e altrove, pochi minuti dopo la fuga.

Quindi la domanda non è solo *dov'è la chiave?* È **quanto può spendere prima che qualcuno se ne accorga?** Una chiave senza budget, senza avviso e senza scadenza è un rubinetto senza limiti.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Catena tipica**: una chiave di accesso cloud o di un fornitore di IA a lunga durata esposta (repository, log della CI, immagine di container, codice lato client, app sfruttata); validazione automatica della chiave; elenco dei modelli raggiungibili; a volte attivazione di modelli spenti; poi traffico tramite un reverse proxy che rivende l'accesso.
- **Niente chiavi a lunga durata**: workload identity e credenziali di breve durata; i segreti rimasti in una cassaforte con rotazione; mai chiavi del fornitore nel browser o nelle app mobili, si passa dal proprio backend.
- **Minimo privilegio per l'IA**: limita il ruolo ai modelli e alle azioni necessari; vieta ai ruoli applicativi l'attivazione dei modelli e azioni di amministrazione simili; account separati per progetto.
- **Paletti di spesa**: budget e avvisi di anomalia per account e per progetto, quote per chiave, tetti di spesa lato fornitore dove esistono; tratta un picco di costo come un allarme di sicurezza, non contabile.
- **Rilevamento**: secret scanning con push protection nei repository; allarmi su chiamate ai modelli da regioni o IP insoliti, o con volumi insoliti; log delle chiamate alle API di IA.
- **Igiene**: un inventario delle chiavi con responsabili; cancellare chiavi e account dei prototipi morti.
</details>

## Perché funziona

- **I prototipi si dimenticano.** L'hackathon è finito; la chiave no.
- **Le chiavi non scadono** di default, e nessuno ne è responsabile quando il progetto si ferma.
- **I robot sono più veloci delle persone.** Una chiave uscita viene provata in pochi minuti.
- **Nessuno guarda i piccoli account.** Gli account di prova spesso non hanno nessun avviso di budget.
- **L'IA costa cara a chiamata.** Una chiave che costava poco può bruciare migliaia di euro in fretta.

## I segnali

- Un **picco di costo** su un account o un progetto che dovrebbe essere tranquillo.
- **Modelli di IA attivati** che il team non ha mai chiesto, o chiamate da **regioni** che non usi.
- Chiavi **più vecchie di un anno**, o senza un responsabile noto.
- Chiavi nel **codice, nei log della CI o nelle app client**, segnalate dalla ricerca dei segreti (o mai analizzate).
- Account cloud **senza budget né avviso**.

## Cosa fare

**Per te**
1. **Non incollare mai una chiave** nel codice, in una chat, in un ticket o in uno screenshot. Usa la cassaforte o l'ambiente previsto dal team.
2. Quando un progetto finisce, **cancella le sue chiavi** e chiudi i suoi accessi.
3. Se pensi che una chiave sia uscita, **dillo subito**: revocarla non costa niente, aspettare costa tanto.

**Per il tuo team o la tua azienda**
1. **Un budget e un avviso su ogni account cloud**, anche i piccoli account di prova, con qualcuno che lo riceve.
2. **Un inventario delle chiavi** con un responsabile e una scadenza.
3. Trattate un picco di costo inspiegabile come **un incidente di sicurezza**.

**Per la piattaforma**
1. **Credenziali di breve durata** e una cassaforte; nessuna chiave del fornitore lato client.
2. Chiavi **limitate a un modello** e a un progetto, con quote e **tetti di spesa**.
3. **Ricerca dei segreti** con push protection, e allarmi su un uso insolito dell'IA.

## Se è già successo

- **Revoca subito la chiave**, poi cercane altre nello stesso posto.
- **Controlla cosa è stato attivato**: modelli, nuovi ruoli, nuovi utenti; spegni quello che non hai chiesto.
- **Leggi i log** per sapere da quando e da dove è stata usata.
- **Contatta il supporto del fornitore** cloud o di IA: spiega che si tratta di un abuso; alcuni rivedono gli addebiti.
- Poi **chiudi la fuga**: togli la chiave dalla cronologia, rinnova i segreti collegati, e aggiungi i paletti qui sopra.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 11: the open tap** dello store della community si ispira all'attacco del 2024: in **1. The bill** leggi una fattura come un log, in **2. The open tap** trovi la chiave dimenticata e misuri quanto può spendere, e in **3. A budget on the tap** le dai dei limiti. L'ultima missione racconta i fatti, con la fonte.

{{< alert "circle-info" >}}
**Da ricordare**

- Una chiave senza limiti è un rubinetto aperto.
- Dai a ogni chiave un budget, un avviso, e una scadenza.
- Un picco di costo è un allarme di sicurezza.
{{< /alert >}}

*Prossimo episodio, mercoledì: la vecchia porta che nessuno ha chiuso.*

## Fonti

- Sysdig, [LLMjacking: Stolen Cloud Credentials Used in New AI Attack](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/) (maggio 2024)
- Sysdig, [The Growing Dangers of LLMjacking: Evolving Tactics and Evading Sanctions](https://sysdig.com/blog/growing-dangers-of-llmjacking) (settembre 2024)
