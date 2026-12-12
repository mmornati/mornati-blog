---
title: "Attacchi ordinari, episodio 32: come un sito dovrebbe custodire la tua password"
categories:
- security
tags:
- security
- passwords
- hashing
- password-manager
- ordinary-attacks
date: '2027-02-16T08:00:00+01:00'
draft: false
slug: come-un-sito-dovrebbe-custodire-la-tua-password
translationKey: ordinary-attacks-32
series:
- Attacchi ordinari
series_order: 32
cover: cover.jpg
showHero: true
description: "Un giorno una copia della tabella utenti di un sito esce dall'azienda: un backup, un vecchio export, un file di log. Tutto dipende allora da una colonna: in chiaro le password si leggono in un secondo, come impronta lenta e salata servono anni. Nel 2024 un social network ha ricevuto in Europa una multa di 91 milioni di euro per password conservate in chiaro su sistemi interni, e nel 2022 a un gestore di password sono stati rubati i backup delle casseforti dei clienti. Come un sito dovrebbe custodire la tua password (un'impronta, salata, lenta apposta), e cosa puoi fare dalla tua parte."
summary: "Un sito non dovrebbe mai conservare la tua password, solo un'impronta lenta e salata. Una multa di 91 milioni di euro per password in chiaro, i backup delle casseforti rubati a un gestore di password, e le regole di conservazione che rendono una copia rubata quasi inutile."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 32 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Un giorno, una copia della tabella utenti di un sito esce dall'azienda. Non serve un attacco spettacolare: un backup su una cartella condivisa dimenticata, un vecchio export per una migrazione, un file di log mandato a un fornitore per il debug.

Da quel momento, tutto dipende da **una colonna**: come sono state scritte le password.

- **In chiaro**, si leggono in un secondo.
- Come **impronta veloce**, la maggior parte si ritrova in poche ore.
- Come **impronta lenta e salata**, servono anni, per ognuna.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-32-le-coffre/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 32: come un sito dovrebbe custodire la tua password" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 101 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Meta, sanzionata nel 2024.** Nel 2019, Meta ha segnalato all'autorità irlandese per la protezione dei dati che alcune password di utenti di Facebook erano state **conservate in chiaro** sui suoi sistemi interni. A settembre 2024, l'autorità [le ha inflitto una multa di 91 milioni di euro](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta), ricordando che è "ampiamente accettato" che le password non vadano conservate in chiaro.
- **LastPass, 2022.** Il gestore di password ha annunciato che un attaccante aveva copiato **i backup delle casseforti dei clienti**. Il contenuto delle casseforti era cifrato: la loro protezione dipendeva allora **dalla password principale di ogni cliente** e da quanto era lenta la derivazione della chiave. Nel 2023, [dei ricercatori di sicurezza hanno sospettato](https://krebsonsecurity.com/2023/09/experts-fear-crooks-are-cracking-keys-stolen-in-lastpass-breach/) che alcune di quelle casseforti venissero violate, dopo una serie di furti di criptovalute.

La prima storia è ciò che un sito non deve mai fare. La seconda mostra che anche quando le cose sono fatte bene, la solidità della protezione dipende ancora da alcune impostazioni e dalla password dell'utente.

## Come funziona, senza gergo

Un sito non dovrebbe **mai conservare la tua password**. Dovrebbe conservare solo un'**impronta**: un valore calcolato dalla password, che non si può ritrasformare in password. Quando accedi, il sito ricalcola l'impronta e confronta.

```mermaid
flowchart LR
  P[La tua password] --> F[Macchina per impronte lenta]
  S[Un pizzico di sale, diverso per ogni account] --> F
  F --> H[Impronta conservata]
  H -. copia rubata .-> A[Attaccante: miliardi di tentativi, ognuno lento]
```

Due dettagli fanno tutta la differenza:

1. **Un pizzico di sale.** Un valore casuale aggiunto a ogni password prima di calcolare l'impronta, perché due password uguali diano due impronte diverse, e le tabelle precalcolate non servano a niente.
2. **Lenta apposta.** La macchina per impronte è progettata per metterci una frazione di secondo: niente per te al login, ma enorme per chi prova miliardi di combinazioni.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Algoritmi**: prima Argon2id; scrypt o bcrypt dove Argon2 non c'è; PBKDF2 con molte iterazioni solo se la conformità FIPS lo impone. Mai MD5, SHA-1 o un SHA-256 semplice, nemmeno salato: sono fatti per essere veloci. L'[OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) dà i parametri attuali.
- **Sale**: unico per password, casuale, conservato accanto all'hash (va bene così). Un **pepe** opzionale (un segreto tenuto fuori dal database, in un HSM o in un gestore di segreti) protegge in più se esce solo il database.
- **Aggiornamento**: conserva algoritmo e parametri con ogni hash; ricalcola al prossimo login riuscito quando alzi i parametri; per i vecchi hash veloci, avvolgili subito (hash del vecchio hash) invece di aspettare.
- **Log e telemetria**: mai registrare il corpo delle richieste di login, registrazione o reset; mascherare i campi password, secret, token; verificare che non compaiano nelle tracce d'errore.
- **Backup**: cifrati, con chiavi conservate separatamente; l'accesso ai backup sorvegliato come la produzione.
- **Casseforti lato client**: una derivazione della chiave robusta, con parametri alzati nel tempo, e la migrazione dei parametri dei vecchi account.
</details>

## Perché funziona

- **Il chiaro è comodo.** Debug, assistenza, mail di "promemoria password".
- **Veloce di default.** Molti sviluppatori usano la funzione di hash che conoscono, non quella fatta per le password.
- **Le vecchie impostazioni restano.** Parametri scelti dieci anni fa vengono alzati raramente.
- **Le copie si moltiplicano.** Backup, export, database di test, log: ognuna è una nuova porta.
- **Le persone riusano le password.** Una password violata ne apre altre ([episodio 6](/it/una-password-mille-porte/)).

## I segnali

- Un sito che può **rimandarti la tua password** per mail: la conserva in forma leggibile.
- Una **lunghezza massima** della password corta, o caratteri vietati.
- Estrazioni del database o export in **cartelle condivise** o nei ticket.
- Log che contengono **il corpo delle richieste** della pagina di login.
- Nessuno sa **quale algoritmo** conserva le password, né con quali parametri.

## Cosa fare

**Per te**
1. **Una password per ogni sito**, generata e conservata in un gestore di password.
2. Proteggi il gestore con una **lunga frase principale** (più parole senza legame) e un **secondo fattore** ([episodio 12](/it/lautenticazione-a-due-fattori-non-e-magia/)).
3. Se un sito ti rimanda la password per mail, **cambiala** e mettine una unica.

**Per il tuo team o la tua azienda**
1. Chiedete a ogni fornitore **come conserva le password**. In chiaro o con un'impronta veloce: no.
2. Preferite **il single sign-on**, perché meno applicazioni conservino password.
3. Trattate **export e backup** del database come sensibili quanto la produzione.

**Per la piattaforma**
1. **Un algoritmo lento e salato** (Argon2id, scrypt, bcrypt), con un percorso di aggiornamento.
2. **Nessuna password nei log**, mai: mascherare e verificare.
3. **Backup cifrati**, con chiavi tenute a parte e accessi sorvegliati.

## Se è già successo

- **Stabilisci cosa è uscito**: quale tabella, quale colonna, quale algoritmo, quali parametri.
- Se le password erano in chiaro o con un hash veloce, **forza il reset** di tutti gli account coinvolti.
- **Invalida sessioni e token** legati a quegli account.
- **Notifica** il Garante entro 72 ore e le persone coinvolte, dicendo loro di cambiare la password ovunque l'abbiano riusata.
- Poi **correggi la conservazione** e le copie (log, backup, export) che l'hanno permesso.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **the Vault** si svolge in una piccola mutua sanitaria: **1. The forgotten copy**, **2. The guessable link** e **3. A slow vault**, dove migri verso una conservazione lenta e salata, senza mai cercare la password di un iscritto. Nello store della community, il **Case file 18: the key at home** si ispira al furto dei backup di un gestore di password nel 2022: **1. What stays in clear**, **2. 3 a.m.** e **3. Keys kept apart**.

{{< alert "circle-info" >}}
**Da ricordare**

- Un giorno la copia uscirà.
- Conserva solo un'impronta lenta e salata, mai la password.
- Dalla tua parte: una password per sito, un gestore, un secondo fattore.
{{< /alert >}}

*Prossimo episodio, giovedì: quando lo strumento di fiducia è una trappola.*

## Fonti

- Data Protection Commission (Irlanda), [Irish Data Protection Commission fines Meta Ireland €91 million](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta) (settembre 2024)
- KrebsOnSecurity, [Experts fear crooks are cracking keys stolen in LastPass breach](https://krebsonsecurity.com/2023/09/experts-fear-crooks-are-cracking-keys-stolen-in-lastpass-breach/) (settembre 2023)
- OWASP, [Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
