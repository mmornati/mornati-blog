---
title: "Attacchi ordinari, episodio 6: una password, mille porte"
categories:
- security
tags:
- security
- cybersecurity
- passwords
- credential-stuffing
- password-manager
- mfa
- ordinary-attacks
date: '2026-12-26T08:00:00+01:00'
draft: false
slug: una-password-mille-porte
translationKey: ordinary-attacks-06
series:
- Attacchi ordinari
series_order: 6
cover: cover.jpg
showHero: true
description: "Un forum che avevi dimenticato ti scrive: il suo database utenti è stato rubato. La password lì dentro è quella della tua posta, dei tuoi acquisti e della telecamera del soggiorno. Nel 2023 circa 14.000 account di un servizio di test del DNA sono stati aperti così, e attraverso di loro le informazioni di quasi sette milioni di parenti; nel 2019 degli sconosciuti hanno parlato attraverso telecamere di casa aperte con password riutilizzate. Nessun server forzato. Come le liste di password rubate vengono provate ovunque, perché una password unica e un secondo passaggio le fermano, e cosa fare."
summary: "Nessuno ha forzato il servizio di test del DNA, né il produttore di telecamere. Qualcuno ha semplicemente provato, su tutte le porte, la chiave che avevi lasciato a un forum dimenticato. Come le liste di password rubate vengono rigiocate su centinaia di siti, perché un gestore di password e un secondo passaggio le fermano, e cosa fare dopo un avviso di furto dati."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 6 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Lunedì mattina, una mail da un sito che avevi dimenticato: un vecchio forum su un hobby abbandonato da anni.

> *Abbiamo rilevato un accesso non autorizzato al nostro database utenti. Indirizzi email e password potrebbero essere stati esposti. Ti invitiamo a cambiare la password.*

Alzi le spalle: non ci vai da anni. Solo che la password che usavi lì è quella di sempre. Quella della posta. Quella del sito di acquisti con la carta salvata. Quella della telecamera del soggiorno.

Nessuno di quei siti è stato forzato. Non serve. Qualcuno ha il tuo indirizzo email e la tua password, insieme, su una lista, e li proverà ovunque.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-06-un-mot-de-passe/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 6: una password, mille porte" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 104 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Un servizio di test del DNA, 2023.** A ottobre 2023 dei profili di clienti di 23andMe sono comparsi in vendita online. L'azienda ha spiegato in una comunicazione all'autorità di borsa americana che l'attaccante aveva [aperto circa 14.000 account, lo 0,1% dei clienti, con password rubate da altri siti](https://www.engadget.com/23andme-hackers-accessed-ancestry-information-from-thousands-of-customers-and-their-dna-relatives-205758731.html). Nessun server forzato. Ma quegli account avevano accesso a una funzione che mostra i parenti genetici, e attraverso di essa l'attaccante ha raggiunto i profili di circa 5,5 milioni di persone, più gli alberi genealogici di altri 1,4 milioni. Quattordicimila password riutilizzate, quasi sette milioni di persone esposte.
- **Telecamere di casa, 2019.** A dicembre 2019 alcuni proprietari di telecamere Ring hanno scoperto che degli sconosciuti guardavano attraverso di esse, e a volte parlavano ai loro figli dall'altoparlante. Ring ha dichiarato che [i suoi sistemi non erano stati violati](https://blog.ring.com/?p=3061): gli account erano stati aperti con credenziali rubate altrove. L'[EFF](https://www.eff.org/deeplinks/2019/12/ring-throws-customers-under-bus-after-data-breach) ha risposto che un'azienda che non protegge da questo ha la sua parte di colpa. Due mesi dopo, Ring [ha reso obbligatoria la verifica in due passaggi per tutti gli account](https://ring.com/blog/about-ring/extra-layers-of-security-and-control).

In entrambi i casi, le vittime non avevano fatto niente di strano. Avevano riutilizzato una password, come la maggior parte delle persone.

## Come funziona, senza gergo

Quando un sito viene violato, la sua lista di indirizzi e password non resta al ladro. Viene venduta, unita ad altre liste, rivenduta. Alcune di queste raccolte contengono miliardi di coppie.

Poi un programma fa il resto. Prende ogni coppia, indirizzo e password, e la prova su centinaia di siti: posta, negozi, streaming, telecamere, banche. Lentamente, una volta per indirizzo, da tante connessioni diverse, così che niente sembri strano a nessun sito. Si chiama **credential stuffing**.

```mermaid
flowchart LR
  F[Il vecchio forum viene violato] --> L[Lista: email + password]
  L --> P[Un programma prova ogni coppia]
  P --> A[Sito dove l'hai riutilizzata: aperto]
  P --> B[Sito con una password unica: fallisce]
  P --> C[Sito con un secondo passaggio: bloccato]
```

Il programma non indovina niente. Non ha bisogno di essere furbo. Conta su un'abitudine: la stessa chiave su tante porte. **La tua password vale quanto il sito più debole a cui l'hai data.**

Due cose rompono la catena. **Una password diversa per ogni sito**: quella del forum apre solo il forum. E **un secondo passaggio** (un codice, una conferma nell'app, una passkey): anche con la password giusta, il programma si ferma alla seconda porta.

<details>
<summary><strong>Per i tecnici</strong></summary>

- Il traffico di credential stuffing è **lento e sparso**: un tentativo per account, distribuito su proxy residenziali, spesso con uno user agent valido. Il limite per IP non lo vede. Guarda il **tasso di fallimento globale**, i fallimenti raggruppati per impronta del client o per ASN, e la quota di tentativi su account che non esistono.
- **Rifiuta le password già rubate** alla registrazione e al cambio, per esempio con l'API a k-anonimato di Have I Been Pwned (solo i primi cinque caratteri dell'hash lasciano il tuo server). Il NIST SP 800-63B raccomanda proprio questo, e raccomanda di abbandonare i cambi forzati periodici.
- **MFA di default**, e passkey dove possibile. I codici via SMS restano molto meglio di niente contro lo stuffing, anche se non resistono al relè ([episodio 4](/it/la-tua-password-e-scaduta-il-falso-sms-dellit/)).
- **Limita quello che un account vede.** Il caso 23andMe mostra la portata di una funzione di condivisione: un account aperto esponeva centinaia di parenti. La visibilità tra account è una decisione di sicurezza, non solo di prodotto.
- Avvisa l'utente via email a ogni **accesso da un nuovo dispositivo**, e offri "esci da tutti i dispositivi".
</details>

## Perché funziona

- **Abbiamo troppi account per ricordare altrettante password.** Riutilizzare è la risposta logica a un compito impossibile, finché non hai uno strumento.
- **Dimentichiamo dove ci siamo iscritti.** Il vecchio forum, il negozio usato una volta, l'app di un viaggio: ognuno tiene una copia della chiave.
- **Il furto avviene altrove, e dopo.** Il sito violato non è quello che viene aperto, e può succedere anni dopo l'iscrizione. Nessuno collega le due cose.
- **I siti non vedono niente di strano.** Una password corretta, scritta una volta, da una connessione normale: per il sito sei tu.
- **Il secondo passaggio è facoltativo.** Quasi tutti i servizi lo offrono, pochi lo impongono, e poche persone lo attivano prima che succeda qualcosa.

## I segnali

- Un **avviso di furto dati** da un sito, anche da uno che non usi più.
- Una mail "**nuovo accesso da un nuovo dispositivo**" che non eri tu.
- Mail di **reimpostazione della password** che non hai chiesto.
- Ordini, messaggi o impostazioni che non riconosci in un account.
- Il tuo indirizzo compare su [Have I Been Pwned](https://haveibeenpwned.com/), il servizio gratuito che elenca i furti di dati conosciuti.

## Cosa fare

**Per te**
1. Usa un **gestore di password** (quello del browser o del telefono, o un'app dedicata). Crea e ricorda una password diversa per ogni sito. Tu ne ricordi una sola.
2. Comincia dagli account che contano: **prima la posta**, perché reimposta tutti gli altri, poi la banca, gli acquisti, le telecamere.
3. Dopo un avviso di furto, cambia la password **ovunque l'hai usata**, non solo sul sito violato.

**Per la famiglia**
1. Attivate il **secondo passaggio** dove esiste, cominciando dalla posta di ognuno.
2. Installate il gestore di password con chi ne ha bisogno, e condividete gli account di famiglia (streaming, fornitori) tramite lui invece che per SMS.
3. Registrate i vostri indirizzi su Have I Been Pwned per essere avvisati del prossimo furto.

**Se sei tecnico**
1. Rifiuta le password che compaiono già in furti conosciuti, alla registrazione e al cambio.
2. Sorveglia gli accessi falliti sparsi su migliaia di account, non solo per indirizzo.
3. Rendi il secondo passaggio l'impostazione predefinita, e manda una mail per ogni nuovo dispositivo.

## Se è già successo

- **Cambia la password** dell'account aperto, e di tutti quelli che usavano la stessa, cominciando dalla posta.
- **Esci da tutte le sessioni** e controlla le opzioni di recupero dell'account (telefono, email di riserva): un attaccante potrebbe aver messo le sue.
- Attiva subito il **secondo passaggio** su quegli account.
- Controlla cosa è stato fatto: ordini, messaggi inviati, metodi di pagamento, accessi condivisi (per una telecamera, la lista delle persone che possono guardare).
- Se c'era una carta salvata, controlla gli estratti conto e avvisa la banca al minimo dubbio.

## Vivilo in BREACH

Nello store della community di [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 21: twelve hundred cousins** si ispira al furto di dati del servizio DNA del 2023. Individui accessi falliti che arrivano una sola volta per indirizzo, misuri con `jq` quanti parenti vede un solo account aperto, poi sistemi la porta d'ingresso: secondo passaggio obbligatorio, password rubate rifiutate, una mail per ogni nuovo dispositivo. Il **Case file 33: the voice in the living room** parte dagli account delle telecamere del 2019: chiudi le sessioni aperte, riscrivi la politica di accesso, poi affronti una domanda più scomoda su chi, dentro l'azienda, può guardare i video dei clienti. Ognuno si chiude con una missione che racconta i fatti, con le fonti.

{{< alert "circle-info" >}}
**Da ricordare**

- La tua password vale quanto il sito più debole a cui l'hai data.
- Un gestore di password dà a ogni porta la sua chiave. Comincia dalla posta.
- Un secondo passaggio ferma una password giusta scritta dalla persona sbagliata.
{{< /alert >}}

*Prossimo episodio, lunedì: il chatbot che prometteva qualsiasi cosa.*

## Fonti

- Engadget, [23andMe hackers accessed ancestry information on millions of customers using a feature that matches relatives](https://www.engadget.com/23andme-hackers-accessed-ancestry-information-from-thousands-of-customers-and-their-dna-relatives-205758731.html) (dicembre 2023, dalla comunicazione dell'azienda alla SEC)
- Malwarebytes, [23andMe says, er, actually some genetic and health data might have been accessed in recent breach](https://www.malwarebytes.com/blog/news/2023/12/23andme-says-er-actually-some-genetic-and-health-data-might-have-been-accessed-in-recent-breach) (dicembre 2023)
- Ring, [Ring's services have not been compromised: here's what you need to know](https://blog.ring.com/?p=3061) (dicembre 2019)
- EFF, [Ring throws customers under the bus after data breach](https://www.eff.org/deeplinks/2019/12/ring-throws-customers-under-bus-after-data-breach) (dicembre 2019)
- Ring, [Extra layers of security and control](https://ring.com/blog/about-ring/extra-layers-of-security-and-control) (febbraio 2020)
