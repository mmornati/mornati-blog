---
title: "Attacchi ordinari, episodio 29: la vecchia porta che nessuno ha chiuso"
categories:
- security
tags:
- security
- api
- access-control
- idor
- ordinary-attacks
date: '2027-02-10T08:00:00+01:00'
draft: false
slug: la-vecchia-porta-che-nessuno-ha-chiuso
translationKey: ordinary-attacks-29
series:
- Attacchi ordinari
series_order: 29
cover: cover.jpg
showHero: true
description: "Ricevi un link al tuo documento, con un numero alla fine; per curiosità cambi una cifra, e si apre il documento di qualcun altro: nessuna password, nessun attacco, solo una porta che nessuno ha pensato di chiudere. Nel 2019 un assicuratore immobiliare americano lasciava circa 885 milioni di documenti a un numero di distanza l'uno dall'altro, e nel 2022 l'interfaccia dimenticata di un operatore australiano ha esposto più di 9,5 milioni di clienti, secondo il regolatore. Le due porte (un link che si indovina, un vecchio ingresso che nessuno controlla) e l'unica domanda che le chiude entrambe: il sistema controlla chi chiede, ogni volta?"
summary: "Un link in cui cambiare una cifra apre la pratica di qualcun altro, e una vecchia interfaccia che nessuno controlla più. Due porte semplicissime dietro enormi fughe di dati, e l'abitudine che le chiude: controllare chi chiede, a ogni richiesta, a ogni porta, anche quelle vecchie."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 29 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Ricevi una mail: *il tuo documento è pronto.* Clicchi. L'indirizzo finisce con un numero: `...?id=104817`.

Per curiosità, o per un errore di battitura, cambi l'ultima cifra in 8. Si apre un altro documento. Un nome che non conosci, un indirizzo, dati bancari. **La pratica di qualcun altro.**

Nessuna password, nessun attacco, nessuno strumento speciale. Solo una porta che nessuno ha pensato di chiudere.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-29-la-vieille-porte/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 29: la vecchia porta che nessuno ha chiuso" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 103 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **First American, 2019.** Il sito di questo assicuratore immobiliare americano permetteva a chiunque di vedere documenti legati a mutui, fino al 2003, **semplicemente cambiando un numero in un link**: circa **885 milioni** di documenti con numeri di conto, documenti fiscali e d'identità, [ha rivelato KrebsOnSecurity](https://krebsonsecurity.com/2019/05/first-american-financial-corp-leaked-hundreds-of-millions-of-title-insurance-records/). Il team di sicurezza dell'azienda aveva individuato il problema mesi prima. Nel 2021, l'autorità di borsa americana (SEC) [ha sanzionato l'azienda](https://krebsonsecurity.com/2021/06/first-american-financial-pays-farcical-500k-fine/) per non averlo fatto arrivare ai vertici.
- **Optus, 2022.** Dall'operatore australiano, sono stati consultati i dati di **più di 9,5 milioni** di clienti attuali ed ex. Secondo il [regolatore delle telecomunicazioni ACMA](https://www.acma.gov.au/acma-statement-2022-optus-data-breach), è passato da un'interfaccia su un dominio rimasto online per anni, il cui controllo d'accesso era stato indebolito da un errore di codice nel 2018; lo stesso errore è stato corretto sul sito principale nel 2021, ma non su quel dominio. Optus ha detto che si sarebbe difesa.

Nessuno dei due casi ha richiesto un attacco sofisticato. Erano **porte che esistevano, che funzionavano, e che nessuno controllava**.

## Come funziona, senza gergo

Ci sono due tipi di vecchie porte.

1. **Un link che si indovina.** Il sito mostra il documento numero 104818 a chi lo chiede, senza controllare che appartenga a chi lo chiede. I numeri si seguono: basta provare il successivo.
2. **Un vecchio ingresso.** Un indirizzo di prova, un'interfaccia per una vecchia app partner, una versione 1 che nessuno usa più. È ancora online, ancora collegata ai dati veri, e nessuno la controlla, la aggiorna o la testa.

```mermaid
flowchart LR
  R[Una richiesta] --> Q{Il sistema controlla chi chiede?}
  Q -->|sì, ogni volta| OK[Solo i tuoi dati]
  Q -->|no, o non su questa vecchia porta| ALL[I dati di tutti, uno per uno]
```

In entrambi i casi, la domanda è la stessa: **a ogni richiesta, il sistema controlla chi la fa, e se ne ha il diritto?** Non solo al login. Non solo sul sito principale. A ogni richiesta, a ogni porta.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **IDOR / autorizzazione a livello di oggetto difettosa**: è il primo rischio dell'OWASP API Security Top 10 (API1); un endpoint prende un identificativo di oggetto dal client e restituisce l'oggetto senza controllare a chi appartiene.
- **Correggere alla fonte**: un controllo di autorizzazione a ogni accesso a un oggetto, lato server, legato all'identità autenticata; centralizzarlo in uno strato comune invece che in ogni handler; scrivere test che chiedono l'oggetto di un altro utente e si aspettano un rifiuto.
- **Identificativi non indovinabili** (UUID casuali, link firmati con scadenza) frenano l'enumerazione, ma **non sostituiscono** il controllo di autorizzazione.
- **API fantasma e zombie**: tenere l'inventario di ogni dominio, endpoint e versione di API esposti (dal DNS, dai gateway, dai load balancer cloud, dai certificati), con un responsabile; dismettere le vecchie versioni; far passare tutto dallo stesso gateway e dalla stessa autenticazione.
- **Rilevamento**: limiti di frequenza e allarmi su accessi sequenziali, su molti identificativi diversi per client, e sul traffico verso endpoint che dovrebbero essere morti.
- **Propagare le correzioni**: quando si corregge un tipo di bug in un punto, lo si cerca dappertutto (variant analysis).
</details>

## Perché funziona

- **Il controllo si dimentica facilmente.** La pagina funziona benissimo per l'utente giusto; nessuno prova con quello sbagliato.
- **I numeri sono comodi.** Gli identificativi in sequenza sono l'impostazione di default della maggior parte dei database.
- **Le vecchie porte sono invisibili.** Nessuno le elenca, quindi nessuno le testa né le controlla.
- **Le correzioni non viaggiano.** Un bug corretto sul sito principale resta aperto sulla copia accanto.
- **Gli avvisi si perdono.** In entrambi i casi, il problema era già stato notato internamente.

## I segnali

- Link o indirizzi con **numeri in sequenza** per documenti personali.
- Domini tipo `test.`, `old.`, `v1.` o col nome di un vecchio partner, **che rispondono ancora**.
- Nessuno sa dare **l'elenco completo** dei vostri indirizzi e interfacce esposti.
- Problemi di sicurezza che restano **"in corso"** per mesi.
- Traffico su endpoint che, ufficialmente, **nessuno usa**.

## Cosa fare

**Per te**
1. Se vedi i dati di qualcun altro, **non esplorare oltre**. Fermati.
2. **Prendi nota** di quello che hai visto (l'indirizzo, l'ora), senza scaricare niente.
3. **Segnalalo** all'azienda (contatto di sicurezza, responsabile della protezione dei dati). Molte hanno una pagina apposta.

**Per il tuo team o la tua azienda**
1. Tenete **l'elenco di ogni indirizzo e interfaccia esposti**, con un responsabile, rivisto regolarmente.
2. **Chiudete quello che non serve più**: vecchie versioni, indirizzi di prova, interfacce di ex partner.
3. Date ai problemi di sicurezza **una scadenza e un responsabile**, e fate salire la questione quando si sfora.

**Se sei tecnico**
1. **Controlla l'autorizzazione a ogni richiesta**, lato server, per ogni oggetto.
2. Usa **identificativi impossibili da indovinare**, e link firmati che scadono.
3. **Testa anche le vecchie porte**: ogni versione, ogni dominio, ogni interfaccia partner.

## Se è già successo

- **Chiudi la porta** (o mettila dietro un'autenticazione) subito, anche prima di aver capito tutto.
- **Leggi i log** per sapere chi ha consultato cosa, e quanti oggetti.
- **Cerca lo stesso bug altrove**: altri endpoint, altre versioni, altri domini.
- **Notifica**: il Garante entro 72 ore, e le persone coinvolte se il rischio è alto.
- **Ringrazia e proteggi** chi l'ha segnalato; è così che anche il prossimo verrà segnalato.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), lo store della community ha entrambe le porte. Il **Case file 10: one number away** si ispira all'assicuratore del 2019: **1. The link in the email**, **2. One number away** e **3. For whom**. Il **Case file 35: the domain nobody owned** si ispira all'operatore del 2022: **1. Three nights in September** e **2. The domain nobody owned**. Nel gioco principale, la **Season 11: the counter** ha la sua versione, in **2. The account next door**.

{{< alert "circle-info" >}}
**Da ricordare**

- Una porta che nessuno controlla resta una porta.
- Controlla chi chiede, ogni volta, a ogni porta.
- Quando correggi un bug, cerca i suoi gemelli.
{{< /alert >}}

*Prossimo episodio, venerdì: l'allarme che nessuno ha letto.*

{{< hunt n=4 >}}

## Fonti

- KrebsOnSecurity, [First American Financial Corp. leaked hundreds of millions of title insurance records](https://krebsonsecurity.com/2019/05/first-american-financial-corp-leaked-hundreds-of-millions-of-title-insurance-records/) (maggio 2019)
- KrebsOnSecurity, [First American Financial pays farcical $500K fine](https://krebsonsecurity.com/2021/06/first-american-financial-pays-farcical-500k-fine/) (giugno 2021)
- ACMA, [Statement on 2022 Optus data breach](https://www.acma.gov.au/acma-statement-2022-optus-data-breach)
- iTnews, [Optus breach allegedly enabled by access control coding error](https://www.itnews.com.au/news/optus-breach-allegedly-enabled-by-access-control-coding-error-608985) (giugno 2024)
- OWASP, [API Security Top 10: API1 Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
