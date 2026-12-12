---
title: "Attacchi ordinari, episodio 12: l'autenticazione a due fattori non è magia"
categories:
- security
tags:
- security
- cybersecurity
- mfa
- passkeys
- phishing
- authentication
- ordinary-attacks
date: '2027-01-07T08:00:00+01:00'
draft: false
slug: lautenticazione-a-due-fattori-non-e-magia
translationKey: ordinary-attacks-12
series:
- Attacchi ordinari
series_order: 12
cover: cover.jpg
showHero: true
description: "L'una di notte, quindici richieste di accesso sul telefono, poi un messaggio dell'\"assistenza informatica\": approva e smetterà. Nel 2022 è così che un attaccante è entrato in una grande azienda di trasporto con autista; nel 2025 falsi inviti a riunioni facevano digitare un \"codice riunione\" sulla vera pagina di accesso e consegnare il proprio account, secondo fattore compreso. Cosa dimostra davvero un secondo fattore, perché alcuni si possono cedere e altri no, e le due regole che chiudono il buco: approva solo quello che hai avviato, non digitare mai un codice che ti hanno mandato."
summary: "L'autenticazione a due fattori ferma la maggior parte dei furti di account, ma non quelli in cui ti chiedono di aiutare. La raffica di richieste in un'azienda di trasporto nel 2022, il falso codice riunione del 2025, cosa dimostra davvero un secondo fattore, e perché passkey e chiavi di sicurezza sono quelle che non si possono cedere."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 12 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

1:03. Il telefono di lavoro si accende sul comodino: *Approvare l'accesso?* Non hai chiesto niente. Tocchi **No** e ti giri dall'altra parte.

Si riaccende. *Approvare l'accesso?* No. Di nuovo. E ancora. Dopo quindici, arriva un messaggio sulla tua app di messaggistica personale:

> *Ciao, è l'assistenza informatica. C'è un problema sul server di autenticazione, manda richieste a tutti. Approva la prossima e smetterà.*

Sei stanco. Il messaggio è gentile. Sa dove lavori. Arriva la richiesta successiva.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-12-mfa/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 12: l'autenticazione a due fattori non è magia" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 107 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Il pulsante Approva, 2022.** A settembre 2022 un attaccante è entrato nei sistemi interni di Uber. Secondo l'azienda, è partito dalla password di un collaboratore esterno, probabilmente comprata dopo che un malware aveva infettato il suo computer personale. L'account era protetto da un'approvazione sul telefono. L'attaccante ha mandato richiesta dopo richiesta; il collaboratore ha rifiutato. Poi l'attaccante lo ha [contattato su WhatsApp fingendosi l'assistenza informatica di Uber](https://www.darkreading.com/cyberattacks-data-breaches/uber-breach-external-contractor-mfa-bombing-attack), spiegando che le richieste sarebbero finite appena ne avesse approvata una. Ha approvato. Da lì l'attaccante ha raggiunto strumenti interni e ha pubblicato un messaggio nella chat aziendale.
- **Il codice della riunione, 2025.** A febbraio 2025 Microsoft ha descritto una campagna chiamata Storm-2372: [falsi inviti a riunioni Microsoft Teams](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) chiedevano di digitare un "codice riunione" sulla vera pagina di accesso di Microsoft. La pagina era autentica, il secondo fattore pure. Ma il codice era un *codice dispositivo* chiesto dall'attaccante: digitandolo e accedendo, la persona approvava un accesso per il dispositivo dell'attaccante. Nessuna password rubata, nessuna pagina falsa.

Entrambi gli account avevano l'autenticazione a due fattori. In entrambi i casi, alla persona è stato chiesto di usarla per l'attaccante.

## Come funziona, senza gergo

Un secondo fattore risponde a una domanda: **c'era la persona vera?** Non risponde a: **ha capito cosa stava approvando?**

Non tutti i secondi fattori resistono allo stesso modo:

1. **Un codice via SMS, un codice da app, un pulsante Sì.** Si possono *cedere*: letti al telefono, digitati in una pagina falsa, approvati per stanchezza o per fiducia. All'attaccante basta che tu collabori una volta.
2. **Un numero da ricopiare.** La schermata di accesso mostra un numero, e tu lo digiti sul telefono. Meglio: devi vedere lo schermo su cui si sta accedendo, quindi una richiesta che non hai avviato non ha niente da ricopiare. Ma una pagina falsa che stai guardando può ancora inoltrarlo.
3. **Una passkey o una chiave di sicurezza.** La chiave è legata all'indirizzo del sito vero. Risponde solo al sito vero, e solo dal dispositivo che hai davanti. Nessun codice da leggere, niente da approvare a distanza: **non c'è niente da cedere**.

```mermaid
flowchart LR
  P[Password rubata o comprata] --> R[Richiesta di accesso]
  R --> Q{Secondo fattore}
  Q -- Codice o pulsante Sì --> G[Si può cedere: stanchezza, fiducia]
  Q -- Numero da ricopiare --> B[Più difficile: devi vedere lo schermo]
  Q -- Passkey o chiave di sicurezza --> S[Risponde solo al sito vero]
```

Due regole coprono quasi tutto: **approva solo quello che hai avviato**, e **non digitare mai un codice che qualcuno ti ha mandato**, per mail, messaggio, invito o telefono.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Stanchezza da notifiche**: attiva il numero da ricopiare (predefinito nella maggior parte dei fornitori dal 2023), mostra luogo e applicazione nella richiesta, e limita o blocca dopo rifiuti ripetuti, con un allarme al team di sicurezza. Una raffica di rifiuti è un attacco in corso, non rumore.
- **MFA resistente al phishing** (passkey FIDO2/WebAuthn, chiavi di sicurezza, certificati) per admin, assistenza, finanza e chiunque tocchi la produzione. È l'unica legata all'origine. Pianifica il recupero: una chiave persa non deve ricadere sugli SMS.
- **Il flusso "device code"** (autorizzazione dispositivo OAuth 2.0) esiste per TV e strumenti da riga di comando. Se nessuno lo usa, bloccalo con l'accesso condizionale; altrimenti limitalo a utenti e reti noti. Stesso discorso per gli altri flussi rari (autenticazione legacy, password per app).
- **I token sopravvivono alla MFA**: dopo una compromissione, revoca i refresh token e le sessioni, non solo la password. Sorveglia i nuovi dispositivi registrati e i cambi di metodo MFA subito dopo un accesso.
- **L'help desk fa parte della MFA**: reimpostare un secondo fattore al telefono sulla base di un nome e una matricola è l'aggiramento più facile. Richiedi una richiamata verificata o un controllo di persona.
</details>

## Perché funziona

- **Ci hanno detto che i due fattori ci proteggono.** Quindi smettiamo di farci domande una volta attivati.
- **La stanchezza.** All'una di notte, dopo quindici richieste, "basta che smetta" vince su "pensiamoci".
- **L'"assistenza informatica" è un ruolo a cui si obbedisce.** Conosce l'azienda, è gentile, spiega. È l'[episodio 1](/it/il-falso-tecnico-al-telefono/), su un altro canale.
- **La pagina è vera.** Nel caso del codice riunione, tutto quello che la persona controlla (indirizzo, lucchetto, logo) è autentico.
- **Il pulsante non dice cosa apre.** "Approva l'accesso" non dice "per un portatile in un altro paese, per qualcuno che non sei tu".

## I segnali

- Una **richiesta di accesso che non hai avviato**, soprattutto di notte o a raffica.
- Qualcuno che ti **chiede di approvare** una richiesta, o di leggere o digitare un codice, "per risolvere un problema" o "per entrare in una riunione".
- Un invito che ti manda su una **vera pagina di accesso a digitare un codice** invece di aprire semplicemente la riunione.
- Un **nuovo dispositivo** o un nuovo metodo di accesso sul tuo account che non hai aggiunto tu.
- Un messaggio dell'"IT" su un **canale personale** (WhatsApp, SMS, mail personale).

## Cosa fare

**Per te**
1. Una richiesta che non hai avviato: **rifiutala**, poi **segnalala** all'IT. Vuol dire che qualcuno ha la tua password; cambiala.
2. **Non digitare mai un codice che ti hanno mandato**, e non leggerne mai uno al telefono, chiunque lo chieda.
3. Se il tuo account offre una **passkey** o una chiave di sicurezza, usala.

**Per il tuo team o la tua azienda**
1. Ditelo chiaramente e spesso: **la vera assistenza non chiede mai di approvare una richiesta né di dare un codice**.
2. Date **un modo semplice per segnalare** una richiesta strana, e ringraziate chi lo fa, anche all'una di notte.
3. Passate per primi i più esposti (admin, finanza, assistenza, dirigenti) alle **passkey o chiavi di sicurezza**.

**Se sei tecnico**
1. Attiva il **numero da ricopiare**, e metti allarme e blocco sulle **raffiche di rifiuti**.
2. **Blocca i metodi di accesso** che nessuno usa (device code, autenticazione legacy).
3. Dopo una compromissione, **revoca sessioni e token**, e controlla nuovi dispositivi e metodi MFA.

## Se è già successo

- **Chiama subito l'IT o la sicurezza**, anche se non sei sicuro: "ho approvato una richiesta che non avevo avviato" è la frase più utile che possano sentire.
- **Cambia la password** e chiedi la **revoca di tutte le sessioni**, non solo della password.
- **Controlla il tuo account**: nuovo dispositivo, nuovo metodo MFA, regole di inoltro, e rimuovili.
- Se era un codice digitato su una pagina di accesso, di' **quale invito** e a che ora: il team potrà ritrovare l'accesso e il dispositivo.
- Account personale? Stessi gesti: cambiare password, disconnettere tutte le sessioni, rivedere le impostazioni di sicurezza.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 04: the "Approve" button** si ispira all'intrusione del 2022 in un'azienda di trasporto con autista: su mandato, entri con una password in vendita, un telefono che squilla troppo e un file messo nel posto sbagliato, senza nessuna falla software, poi chiudi le tre porte. Il **Case file 45: the meeting's code** si gioca dalla parte della difesa: un falso invito a una videochiamata chiede di digitare un codice sulla vera pagina di accesso, e la persona apre la propria sessione all'attaccante, secondo fattore compreso. Leggi il registro degli accessi, chiudi le sessioni, poi scrivi la regola che riconosce questo flusso.

{{< alert "circle-info" >}}
**Da ricordare**

- Un secondo fattore dimostra che c'eri, non cosa approvavi.
- Approva solo quello che hai avviato tu. Non digitare mai un codice che qualcuno ti ha mandato.
- Passkey e chiavi di sicurezza sono quelle che non si possono cedere.
{{< /alert >}}

*Prossimo episodio, sabato: quando l'IA legge ordini nascosti.*

## Fonti

- Dark Reading, [Uber: Lapsus$ targeted external contractor with MFA bombing attack](https://www.darkreading.com/cyberattacks-data-breaches/uber-breach-external-contractor-mfa-bombing-attack) (settembre 2022)
- Microsoft Threat Intelligence, [Storm-2372 conducts device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) (febbraio 2025)
