---
title: "Attacchi ordinari, episodio 35: gli script degli altri"
categories:
- security
tags:
- security
- web
- supply-chain
- browser-extensions
- ordinary-attacks
date: '2027-02-22T08:00:00+01:00'
draft: false
slug: gli-script-degli-altri
translationKey: ordinary-attacks-35
series:
- Attacchi ordinari
series_order: 35
cover: cover.jpg
showHero: true
description: "Scrivi il numero della carta su una pagina di pagamento che sembra quella dell'azienda. Ma carica decine di script di altre società, e ognuno gira con gli stessi poteri della pagina. Nel 2018 poche righe aggiunte alla pagina di pagamento di una compagnia aerea hanno copiato le carte dei clienti per circa due settimane (20 milioni di sterline di multa); nel 2024 uno script gratuito caricato da più di 100.000 siti ha cambiato proprietario e ha iniziato a reindirizzare i visitatori; a Natale 2024 decine di estensioni del browser sono state dirottate in una notte. Perché il codice preso in prestito è rischioso, e come invitare solo chi conosci."
summary: "Una pagina di pagamento che carica decine di script di altre società, un servizio di script gratuito comprato e poi intrappolato, estensioni del browser dirottate a Natale. Perché il codice preso da altrove può cambiare in qualsiasi momento, e la lista, l'hosting, l'impronta e la policy che lo tengono sotto controllo."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 35 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Scrivi il numero della carta su una pagina di pagamento. Sembra la pagina dell'azienda, con il suo logo e il suo lucchetto.

Ma dietro le quinte, quella pagina carica **decine di script di altre società**: statistiche, assistenza, pubblicità, caratteri, test A/B. Nessuno in azienda li ha scritti, e poche persone ne conoscono la lista completa.

E ognuno gira **con gli stessi poteri della pagina**. Può leggere quello che scrivi.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-35-les-scripts/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 35: gli script degli altri" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 106 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **British Airways, 2018.** Degli attaccanti hanno modificato uno script usato dal sito e dall'app della compagnia, in modo che i dati di pagamento scritti dai clienti finissero anche su un server da loro controllato, per circa due settimane. L'autorità britannica per la protezione dei dati [ha multato British Airways per 20 milioni di sterline](https://techcrunch.com/2020/10/16/uks-ico-downgrades-british-airways-data-breach-fine-to-20m-after-originally-setting-it-at-184m/) nel 2020; ha contato 429.612 clienti e dipendenti coinvolti.
- **polyfill.io, 2024.** Un servizio gratuito che distribuiva uno script di compatibilità molto usato è stato comprato da un nuovo proprietario. A giugno 2024 dei ricercatori hanno scoperto che [serviva codice modificato](https://www.bleepingcomputer.com/news/security/polyfillio-javascript-supply-chain-attack-impacts-over-100K-sites/) che reindirizzava alcuni visitatori da mobile verso siti di truffe e scommesse. Più di 100.000 siti lo caricavano.
- **Estensioni del browser, Natale 2024.** Una mail di phishing che si spacciava per il Chrome Web Store ha spinto degli sviluppatori di estensioni a dare accesso al loro account. L'azienda di sicurezza Cyberhaven [ha descritto](https://www.cyberhaven.com/engineering-blog/cyberhavens-preliminary-analysis-of-the-recent-malicious-chrome-extension) come una versione intrappolata della sua estensione sia stata spinta agli utenti il 25 dicembre; dei ricercatori hanno poi trovato [decine di altre estensioni](https://www.techtarget.com/searchsecurity/news/366617636/Dozens-of-Chrome-extensions-hacked-in-threat-campaign) colpite dalla stessa campagna.

## Come funziona, senza gergo

Uno script caricato da altrove **non è una copia**. Viene **preso a ogni visita**, dal server di qualcun altro.

```mermaid
flowchart LR
  V[Un visitatore apre la tua pagina di pagamento] --> P[La tua pagina]
  P -- a ogni visita --> T[Script sul server di qualcun altro]
  T -. cambiato stanotte .-> X[Stesso script, che ora copia ciò che si scrive]
  X --> P
```

Quindi chi controlla quel server, il fornitore, un nuovo proprietario, o un attaccante che ci è entrato, **può cambiarlo in qualsiasi momento, per tutti**, senza toccare il tuo sito. La tua revisione del codice non lo vede mai, perché non è nel tuo codice.

Vale anche per le **estensioni del browser**: possono leggere le pagine che visiti, e si aggiornano da sole. Un account sviluppatore dirottato significa un aggiornamento spinto a tutti gli utenti in una notte.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Inventario**: elencare ogni script di terzi sulle pagine sensibili (login, pagamento, account), con un responsabile e un motivo; i tag manager contano, e anche quello che caricano.
- **Ospitare in casa** gli script che si può, bloccati su una versione rivista; per quelli che devono restare esterni, usare **Subresource Integrity** (attributo `integrity` con un hash) perché un file modificato venga rifiutato.
- **Content Security Policy**: limitare `script-src` e `connect-src` alle origini note sulle pagine di pagamento; partire in modalità report-only e raccogliere le violazioni. PCI DSS v4.0 (requisiti 6.4.3 e 11.6.1) chiede ora un inventario, un'autorizzazione e il rilevamento dei cambiamenti degli script della pagina di pagamento.
- **Isolare il pagamento**: usare i campi o la pagina ospitati dal fornitore di pagamento, perché i dati della carta non passino mai da una pagina con i tuoi script di marketing.
- **Sorveglianza**: controllare i cambiamenti degli script serviti ai browser veri (non solo il tuo repository), e le nuove destinazioni in uscita.
- **Estensioni**: in azienda, gestire le estensioni con una lista consentita tramite le policy del browser; rivederne i permessi; per le tue estensioni, proteggere gli account sviluppatore con un'MFA resistente al phishing e sorvegliare le pubblicazioni inattese.
- **Domini**: quando un servizio di terzi cambia proprietario o chiude, toglierlo; i domini abbandonati si ricomprano.
</details>

## Perché funziona

- **Aggiungere uno script è facile.** Una riga, spesso aggiunta dal marketing, non dagli sviluppatori.
- **Nessuno tiene la lista.** Gli script di terzi si accumulano negli anni.
- **Cambiano senza avvisare.** Il file sul loro server non è nel tuo repository.
- **Le estensioni si aggiornano da sole.** Gli utenti controllano raramente cosa è cambiato.
- **I servizi gratuiti cambiano mano.** Un nuovo proprietario si ritrova tutti i siti che li caricano.

## I segnali

- Una pagina di pagamento o di login che carica script da **molti domini diversi**.
- Script che **nessuno sa spiegare**, o di un servizio che ha cambiato proprietario.
- Nuove **connessioni in uscita** dalle tue pagine verso domini sconosciuti.
- Un'estensione che chiede **nuovi permessi**, o cambia nome o comportamento dopo un aggiornamento.
- Clienti che segnalano **frodi dopo un acquisto** sul tuo sito.

## Cosa fare

**Per te**
1. Tieni **poche estensioni del browser**, di editori noti, e togli quelle che non usi.
2. Paga con una **carta virtuale** o con l'app della banca quando puoi; controlla gli estratti conto.
3. Se un'estensione cambia all'improvviso o chiede più permessi, **toglila**.

**Per il tuo team o la tua azienda**
1. **Elencate gli script esterni** delle pagine importanti, con un responsabile e un motivo.
2. **Togliete** quelli che nessuno usa, strumenti di marketing compresi.
3. Permettete solo una **lista di estensioni** sui browser di lavoro.

**Se sei tecnico**
1. **Ospita in casa** gli script che servono, o bloccali con un'impronta (Subresource Integrity).
2. **Limita cosa può caricare una pagina** e dove può mandare dati (Content Security Policy).
3. Usa i **campi ospitati** del fornitore di pagamento, perché i dati della carta non incrocino mai i tuoi script di marketing.

## Se è già successo

- **Togli o sostituisci** lo script subito, e svuota cache e CDN.
- **Stabilisci il periodo**: da quando veniva servita la versione modificata, e su quali pagine.
- **Avvisa il fornitore di pagamento** e le banche, perché sorveglino o rifacciano le carte.
- **Notifica** il Garante entro 72 ore e le persone coinvolte.
- Poi rivedi come arrivano gli script sulle tue pagine, e chi li approva.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), lo store della community ha tre case file su questo tema: **Case file 34: the stowaway** (ispirato alla compagnia aerea), **Case file 16: somebody else's script** (ispirato al servizio di script gratuito, fino a *Load only what you checked*) e **Case file 46: the Christmas extension** (*The store's notice*, *Version 3.10.4*).

{{< alert "circle-info" >}}
**Da ricordare**

- Ogni script sulla tua pagina è un ospite con le chiavi.
- Invita solo quelli che conosci, e blocca la loro versione.
- Anche le estensioni del browser sono ospiti.
{{< /alert >}}

*Prossimo episodio, mercoledì: dopo la fuga di dati, chi avvisare e in quanto tempo.*

{{< hunt n=5 >}}

## Fonti

- TechCrunch, [UK's ICO downgrades British Airways data breach fine to £20M](https://techcrunch.com/2020/10/16/uks-ico-downgrades-british-airways-data-breach-fine-to-20m-after-originally-setting-it-at-184m/) (ottobre 2020)
- BleepingComputer, [Polyfill.io JavaScript supply chain attack impacts over 100K sites](https://www.bleepingcomputer.com/news/security/polyfillio-javascript-supply-chain-attack-impacts-over-100K-sites/) (giugno 2024)
- Cyberhaven, [Cyberhaven's preliminary analysis of the recent malicious Chrome extension](https://www.cyberhaven.com/engineering-blog/cyberhavens-preliminary-analysis-of-the-recent-malicious-chrome-extension) (dicembre 2024)
- TechTarget, [Dozens of Chrome extensions hacked in threat campaign](https://www.techtarget.com/searchsecurity/news/366617636/Dozens-of-Chrome-extensions-hacked-in-threat-campaign) (gennaio 2025)
