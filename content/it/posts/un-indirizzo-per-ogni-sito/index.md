---
title: "Attacchi ordinari, episodio 23: un indirizzo per ogni sito"
categories:
- security
tags:
- security
- email
- privacy
- phishing
- data-breach
- ordinary-attacks
date: '2027-01-29T08:00:00+01:00'
draft: false
slug: un-indirizzo-per-ogni-sito
translationKey: ordinary-attacks-23
series:
- Attacchi ordinari
series_order: 23
cover: cover.jpg
showHero: true
description: "Una mail dice che il tuo tesseramento di tennis scade e chiede tre euro; il tuo nome, il tuo circolo, sembra giusta, ma è stata mandata all'indirizzo che hai dato solo alla federazione di tennis, quindi sai subito che non sono loro e che il loro archivio è uscito. Nel 2024 una catena francese ha perso i dati di contatto di circa 1,5 milioni di clienti, nel 2026 la Federazione francese di tennis quelli di circa 1,2 milioni di tesserati, e mesi dopo sono arrivate mail truffa mirate. Come un alias di posta per ogni sito ti trasforma in un rilevatore di fughe: vedi quale sito ha perso i dati, spegni quell'indirizzo, e nient'altro cambia."
summary: "Le fughe di dati non sono colpa tua, ma puoi renderle innocue. Un alias per ogni sito ti dice quale azienda ha perso i tuoi dati, rende riconoscibile il phishing che li usa, e ti permette di chiudere quella porta con un clic senza cambiare nient'altro."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 23 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Una mail stamattina: *Il tuo tesseramento di tennis scade. Rinnovalo subito per 3 €.* Il tuo nome, il tuo circolo, il logo della federazione. Una piccola somma, una richiesta ragionevole. Sembra giusta.

Ma guarda la riga **A**. Non è stata mandata al tuo indirizzo solito. È stata mandata a `tennis.k3@…`, un indirizzo che hai creato per un solo scopo e dato a un solo ente: la federazione di tennis.

Quindi sai due cose insieme. **Questa mail non viene da loro**: non ti chiederebbero mai di pagare un rinnovo con un link del genere. E **il loro archivio è uscito**: nessun altro aveva quell'indirizzo.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-23-une-adresse/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 23: un indirizzo per ogni sito" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 100 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Cultura, 2024.** A settembre 2024, la catena francese di libri, musica e giochi ha informato i clienti che dei dati personali erano stati rubati tramite un fornitore esterno: nomi, indirizzi e-mail e postali, numeri di telefono. Circa **1,5 milioni** di indirizzi e-mail unici sono finiti nella fuga, secondo [Have I Been Pwned](https://haveibeenpwned.com/Breach/Cultura).
- **La Federazione francese di tennis, 2026.** A gennaio 2026, la FFT ha [annunciato un attacco informatico](https://www.fft.fr/actualites/communique-cyber-malveillance-fft-2026) a una piattaforma usata dai suoi circoli, che ha esposto i dati di contatto di circa **1,2 milioni** di tesserati.
- **Mesi dopo**, nelle caselle sono arrivate mail truffa mirate che usavano questi dati. In [un articolo precedente di questo blog](/from-data-leak-to-phishing-campaign/) (in inglese), ne ho seguita una, intestazione per intestazione: era arrivata su un alias creato per un solo sito, che indicava la fonte della fuga a colpo d'occhio.

Nessuna di queste fughe era colpa dei clienti. Ma chi usava un indirizzo per ogni sito ha capito subito di quali messaggi diffidare, e ha chiuso la porta.

## Come funziona, senza gergo

Un **alias** è un indirizzo e-mail in più che inoltra alla tua casella solita. Ne crei uno per ogni sito o ente: uno per il negozio, uno per il circolo di tennis, uno per la banca, uno per i viaggi. Arriva tutto nello stesso posto; visti da fuori, sembrano persone diverse.

```mermaid
flowchart LR
  S1[Negozio] --> A1[alias negozio]
  S2[Tennis] --> A2[alias tennis]
  S3[Banca] --> A3[alias banca]
  A1 --> I[La tua casella solita]
  A2 -. uscito: spento .-> I
  A3 --> I
```

Tre effetti:

1. **Sai chi ha perso i dati.** Quando un alias comincia a ricevere mail strane, ce l'aveva un solo ente.
2. **Il phishing diventa più facile da riconoscere.** Una mail "della tua banca" che arriva sull'alias del negozio è falsa, comunque sia fatta.
3. **Chiudi una porta, e una sola.** Spegni quell'alias, creane uno nuovo per quel sito. Il tuo vero indirizzo e tutti gli altri alias restano uguali.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Servizi di alias**: diversi servizi e funzioni integrate creano e inoltrano alias (dal browser, dal gestore di password o dal provider di posta). Preferisci quelli che permettono di rispondere dall'alias, di disattivarlo con un clic, e che tengono nascosto il tuo vero indirizzo.
- **Il plus addressing** (`nome+negozio@provider`) ne è una versione leggera: mostra quale sito ha perso i dati, ma il tuo vero indirizzo è visibile, e alcuni siti tolgono o rifiutano il `+`.
- **Un tuo dominio con catch-all**: l'opzione più flessibile, e portabile se cambi provider. Attenzione allo spam su indirizzi a caso; preferisci alias espliciti.
- **Per le organizzazioni**: dai a ogni fornitore e strumento SaaS un indirizzo funzionale distinto, così una fuga presso uno è visibile e circoscritta.
- **Autenticazione della posta**: pubblica SPF, DKIM e una policy DMARC a `p=reject` per i tuoi domini, così nessuno può mandare mail a tuo nome; non ferma i domini somiglianti, ma chiude la strada facile.
- **Monitoraggio delle fughe**: servizi come Have I Been Pwned ti avvisano quando un indirizzo compare in una fuga nota, alias compresi.
</details>

## Perché funziona

- **Le fughe sono normali.** Negozi, federazioni, circoli, fornitori: prima o poi uno di loro perde l'archivio.
- **I dati rubati sembrano legittimi.** Con il tuo vero nome, il circolo e la città, una mail truffa sembra personale.
- **Un solo indirizzo ovunque, nessun indizio.** Se tutti i siti hanno lo stesso indirizzo, non puoi distinguere un messaggio vero da uno falso dal destinatario.
- **Cambiare indirizzo principale è faticoso.** Così si riceve phishing per anni; con gli alias, non serve mai.

## I segnali

- Una mail che arriva su un alias **da un mittente diverso** da quello a cui l'hai dato.
- Un'improvvisa ondata di **spam su un alias**.
- Un messaggio con **dettagli personali esatti** (circolo, acquisto, città) che chiede un piccolo pagamento o un accesso.
- Una notifica di violazione da un sito, o un avviso di un servizio di monitoraggio.

## Cosa fare

**Per te**
1. Scegli un **servizio di alias** (molti browser, gestori di password e provider di posta ne offrono uno) e usalo per la **prossima iscrizione**. Non serve migrare tutto in una volta.
2. Prendi l'abitudine di **guardare la riga "A"**: a quale indirizzo è stata mandata questa mail? Corrisponde al mittente?
3. Quando un alias è uscito, **spegnilo**, creane uno nuovo, e aggiorna solo quell'account.

**Per il tuo team o la tua azienda**
1. Dopo una fuga, **non chiedete mai ai clienti di pagare o accedere via mail**, e ditelo pubblicamente: rende il phishing più facile da riconoscere.
2. **Avvisate subito i clienti**, con precisione, di cosa è uscito, così sanno di cosa diffidare.
3. Usate **indirizzi distinti** per ogni fornitore e strumento, per vedere da dove arriva una fuga.

**Se sei tecnico**
1. **Un indirizzo per fornitore e per strumento SaaS** nella tua organizzazione.
2. Pubblica **SPF, DKIM e DMARC a reject** su ogni dominio, compresi quelli che non mandano posta.
3. Iscrivi i tuoi domini a un **monitoraggio delle fughe**.

## Se è già successo

- **Non cliccare, non pagare.** Nel dubbio, vai sul sito dell'ente scrivendo tu l'indirizzo.
- **Spegni l'alias uscito** e sostituiscilo su quell'account.
- Se usavi **la stessa password** altrove, cambiala ovunque (vedi l'[episodio 6](/it/una-password-mille-porte/)).
- **Segnala il phishing** al tuo provider di posta e alla Polizia Postale.
- Aspettati **altri tentativi** nei mesi seguenti: gli archivi rubati si rivendono.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), **Season 10 · 6. The family's accounts** mostra perché la posta è la chiave di tutto: una password rubata apriva anche una casella, e la casella permette di reimpostare tutti gli altri account. Conti gli account che condividono quella password, trovi la regola di inoltro lasciata dall'intruso, lo butti fuori, e scrivi un piano con la famiglia. Un indirizzo per ogni sito fa parte di quel piano.

{{< alert "circle-info" >}}
**Da ricordare**

- Le fughe non sono colpa tua, ma un indirizzo per ogni sito le rende visibili e innocue.
- La riga "A" ti dice chi ha perso i dati, e quali mail sono false.
- Spegni un alias; nient'altro cambia.
{{< /alert >}}

*Prossimo episodio, domenica: "funziona" non vuol dire "è sicuro".*

## Fonti

- Have I Been Pwned, [violazione di dati Cultura](https://haveibeenpwned.com/Breach/Cultura)
- Fédération Française de Tennis, [comunicato sull'attacco informatico](https://www.fft.fr/actualites/communique-cyber-malveillance-fft-2026) (gennaio 2026)
- Questo blog, [From data leak to phishing campaign](/from-data-leak-to-phishing-campaign/) (in inglese)
