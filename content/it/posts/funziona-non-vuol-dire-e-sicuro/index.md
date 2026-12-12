---
title: "Attacchi ordinari, episodio 24: \"funziona\" non vuol dire \"è sicuro\""
categories:
- security
tags:
- security
- vibe-coding
- ai
- access-control
- web-security
- ordinary-attacks
date: '2027-01-31T08:00:00+01:00'
draft: false
slug: funziona-non-vuol-dire-e-sicuro
translationKey: ordinary-attacks-24
series:
- Attacchi ordinari
series_order: 24
cover: cover.jpg
showHero: true
description: "In un weekend, con un assistente di programmazione, costruisci l'app di prenotazione del tuo circolo: iscrizione, accesso, pagamenti, funziona; lunedì un socio apre gli strumenti del browser, trova una chiave nella pagina, e il database risponde a chiunque. Nel 2026 un social network costruito con l'IA ha lasciato il database aperto così, circa 1,5 milioni di chiavi d'accesso leggibili da tutti; nel 2025 il portale di amministrazione di un chatbot per le assunzioni teneva un account di prova con la password 123456. Perché \"funziona?\" e \"è sicuro?\" sono due test diversi, perché gli assistenti superano il primo, e il test dello sconosciuto da fare prima che si iscrivano persone vere."
summary: "Gli assistenti di programmazione fanno in fretta app che funzionano. Che siano sicure è un altro test che nessuno ha chiesto. Un database aperto dietro una chiave pubblica, un account di prova con la password 123456, e i controlli semplici che separano una demo da uno strumento a cui affidare dei dati."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 24 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

In un weekend, con un assistente di programmazione, costruisci l'app di prenotazione del tuo circolo sportivo. Descrivi quello che vuoi; lui scrive il codice. L'iscrizione funziona. L'accesso funziona. Prenotare un campo funziona. I pagamenti funzionano. Provi tutto due volte. **Funziona.**

Lunedì il circolo manda il link. Quattrocento soci si iscrivono in una settimana. Tutti contenti.

Poi un socio che lavora nell'informatica apre gli strumenti per sviluppatori del browser, per curiosità. Nella pagina c'è una chiave del database. Con quella chiave, e senza essere collegato, il database risponde a tutto: nome, e-mail e telefono di ogni socio, ogni prenotazione, ogni messaggio.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-24-ca-marche/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 24: funziona non vuol dire è sicuro" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 105 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Un social network costruito con l'IA, 2026.** A febbraio 2026, i ricercatori di Wiz [hanno scoperto che Moltbook](https://www.wiz.io/it-it/blog/exposed-moltbook-database-reveals-millions-of-api-keys), un social network per agenti IA costruito in gran parte con l'aiuto dell'IA, aveva la chiave del database nel codice della pagina e le regole d'accesso del database disattivate. Chiunque poteva leggere e scrivere nel database di produzione: circa **1,5 milioni** di chiavi d'accesso API, decine di migliaia di indirizzi e-mail, e messaggi privati, alcuni con dentro le chiavi di altri servizi. È stato corretto dopo la segnalazione, e Wiz non ha trovato segni di abuso prima.
- **Il portale di un chatbot per le assunzioni, 2025.** A metà 2025, due ricercatori di sicurezza hanno scoperto che il portale di amministrazione del chatbot per le assunzioni usato da una grande catena di ristorazione teneva ancora **un account di prova con nome utente e password "123456"**, senza secondo fattore. Dentro, le candidature erano numerate una dopo l'altra: cambiando il numero si vedeva quella di qualcun altro. I ricercatori hanno detto che erano raggiungibili decine di milioni di candidature; il fornitore, Paradox.ai, ha affermato che solo una manciata è stata davvero consultata, dai ricercatori, e ha chiuso l'account il giorno stesso ([SecurityWeek](https://www.securityweek.com/mcdonalds-chatbot-recruitment-platform-leaked-64-million-job-applications/)).

Nessuna delle due app era "rotta". Funzionavano perfettamente per le persone a cui erano destinate. Semplicemente nessuno le aveva mai provate dal punto di vista di chi non doveva entrare.

## Come funziona, senza gergo

Ci sono due test, e non sono lo stesso.

- **"Funziona?"** lo provi **tu**, collegato, facendo quello che avevi previsto: iscriverti, prenotare, pagare. Se funziona, lo vedi subito.
- **"È sicuro?"** lo prova **qualcun altro**, o **nessuno collegato**, chiedendo ciò che non è suo: la prenotazione di un altro socio, l'elenco completo, la pagina di amministrazione. Se risponde, tu non vedi niente, a meno di provarci.

```mermaid
flowchart LR
  A[Tu, collegato] -->|la tua prenotazione| OK[Funziona ✓]
  B[Qualcun altro] -->|la tua prenotazione| Q{Il server controlla?}
  N[Nessuno collegato] -->|tutto l'elenco| Q
  Q -->|no| L[Risponde: fuga di dati]
  Q -->|sì| R[Rifiutato ✓]
```

Gli assistenti di programmazione sono bravissimi nel primo test: scrivono quello che descrivi, e tu descrivi quello che deve succedere. Raramente fanno il secondo da soli, perché nessuno descrive quello che *non deve* succedere. Così si salta, e l'app va online.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Permessi controllati sul server, a ogni richiesta**: il client non decide niente. Le piattaforme backend-as-a-service (Supabase, Firebase e simili) sono sicure con una chiave pubblica solo se la sicurezza a livello di riga o le regole di sicurezza sono **attive e provate**.
- **Proprietà degli oggetti (IDOR/BOLA)**: ogni `GET /prenotazioni/123` deve verificare che 123 appartenga a chi chiama. ID sequenziali rendono il buco evidente, ID casuali lo nascondono soltanto.
- **Segreti fuori dal bundle**: solo chiavi davvero pubbliche nel codice client; le chiavi di servizio restano sul server. Scansiona il bundle costruito, non solo il repository.
- **Account di prova e demo**: eliminali prima del lancio, o almeno disattivali in produzione, e richiedi la verifica in due passaggi su ogni admin.
- **Test a due utenti in CI**: un test automatico che entra come utente B e prova a leggere i dati di A, più uno senza sessione. Prende la maggior parte di questi buchi.
- **Chiedilo**: chiedi esplicitamente all'assistente le regole d'accesso e dei test negativi, poi rileggili tu.
</details>

## Perché funziona

- **Le demo provano solo il percorso felice.** Si mostra cosa fa, non cosa rifiuta.
- **L'assistente segue la descrizione.** Nessuno ha scritto "e i soci non devono vedere i dati degli altri".
- **Le impostazioni predefinite sono permissive.** Molti backend partono aperti perché la prima demo funzioni.
- **La velocità cancella la revisione.** Costruito in un weekend, usato lunedì: non c'è stato un momento per un secondo sguardo.
- **I resti dei test restano.** L'account demo, l'admin di prova, la pagina di debug: comodi, dimenticati.

## I segnali

- **Chiavi o segreti** visibili nel sorgente della pagina o nelle richieste di rete.
- Dati che si caricano **senza essere collegati**, o cambiando un numero nell'indirizzo.
- **Account di prova o demo** ancora attivi in produzione.
- Nessuno oltre all'autore ha **mai provato a romperlo**.
- Regole d'accesso descritte come "l'app mostra solo i tuoi dati", cioè li nasconde **lo schermo**, non il server.

## Cosa fare

**Per te**
1. Prima di andare online, **crea un secondo account** e prova a vedere i dati del primo. Poi prova **senza essere collegato**.
2. Chiedi all'assistente: *"Chi può leggere questa tabella? Mostrami le regole, e un test in cui un altro utente viene rifiutato."*
3. Non mettere **dati di persone vere** in un'app che nessun altro ha riletto.

**Per il tuo team o la tua azienda**
1. **Qualcun altro rilegge** prima che si iscrivano persone vere, anche per un piccolo strumento interno.
2. **Gli account di prova e demo spariscono** prima del lancio; gli account admin hanno un secondo fattore.
3. Tenete una breve **lista "prima di andare online"**: regole d'accesso, segreti, account di prova, backup.

**Se sei tecnico**
1. **Controlla i permessi sul server** per ogni richiesta e ogni oggetto.
2. **Tieni i segreti fuori dalla pagina**, e scansiona bundle e repository prima di ogni rilascio.
3. Aggiungi **test negativi** (altro utente, nessuna sessione) nella pipeline.

## Se è già successo

- **Chiudi prima la porta**: attiva le regole d'accesso, cambia le chiavi esposte, disattiva gli account di prova.
- **Leggi i log** per sapere chi ha avuto accesso a cosa, e quando; conservali.
- **Cambia ogni segreto** che era leggibile, comprese le chiavi di altri servizi trovate nei dati.
- **Valuta e notifica**: se sono stati esposti dati personali valgono gli obblighi abituali (Garante entro 72 ore, e le persone coinvolte se il rischio è alto).
- **Spiega chiaramente agli utenti** cosa è successo e cosa devono fare.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la **Season 12: the prototype** racconta proprio questa storia: un'app di aiuto tra vicini scritta in un weekend con un assistente di programmazione, quattrocento iscritti, e una settimana di audit su quello che nessuno ha riletto: **1. The key in the bundle**, **2. Every row to everyone**, **3. The demo account**, **4. The shared conversation**, poi **5. Review what the AI wrote** e **6. Write the rules**. Nello store della community, il **Case file 43: the test account** si ispira al chatbot per le assunzioni del 2025: un account di prova aperto da anni, e **2. Whose file is this**, dove ogni candidatura è solo un numero.

{{< alert "circle-info" >}}
**Da ricordare**

- "Funziona" è il tuo test. "È sicuro" è il test di uno sconosciuto. Falli tutti e due.
- Un secondo account, poi nessuno collegato: se vedono i tuoi dati, non è pronto.
- Account di prova e chiavi visibili non vanno online.
{{< /alert >}}

*Prossimo episodio, martedì: l'armadio aperto nel cloud.*

## Fonti

- Wiz, [Hacking Moltbook: the AI social network any human can control](https://www.wiz.io/it-it/blog/exposed-moltbook-database-reveals-millions-of-api-keys) (febbraio 2026)
- SecurityWeek, [McDonald's chatbot recruitment platform leaked 64 million job applications](https://www.securityweek.com/mcdonalds-chatbot-recruitment-platform-leaked-64-million-job-applications/) (luglio 2025)
- Malwarebytes, [McDonald's AI bot spills data on job applicants](https://www.malwarebytes.com/blog/news/2025/07/mcdonalds-ai-bot-spills-data-on-job-applicants) (luglio 2025)
