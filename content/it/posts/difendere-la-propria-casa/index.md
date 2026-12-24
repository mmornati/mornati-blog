---
title: "Attacchi ordinari, episodio 37: difendere la propria casa"
categories:
- security
tags:
- security
- habits
- family
- passwords
- ordinary-attacks
date: '2027-02-26T08:00:00+01:00'
draft: false
slug: difendere-la-propria-casa
translationKey: ordinary-attacks-37
series:
- Attacchi ordinari
series_order: 37
cover: cover.jpg
showHero: true
description: "L'ultimo episodio della serie. Trentasei casi reali (falsi messaggi, voci clonate, armadi aperti nel cloud, strumenti intrappolati, porte dimenticate) e dietro ognuno, nessun genio: un trucco ordinario, in un giorno ordinario. È la buona notizia: se gli attacchi sono ordinari, anche la difesa può esserlo. Le due abitudini che tornavano ancora e ancora, la tua casa difesa stanza per stanza, e tre cose da fare questo fine settimana."
summary: "Il finale della serie: cosa hanno in comune 36 casi reali, le due abitudini che avrebbero fermato o limitato la maggior parte di essi, una lista per la casa stanza per stanza (account, dispositivi, messaggi, famiglia, ricordi), e tre cose da fare questo fine settimana."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 37, l'ultimo, di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Trentasei episodi. Falsi messaggi, voci clonate, armadi aperti nel cloud, strumenti intrappolati, porte che nessuno aveva chiuso, colleghi che non esistevano.

Dietro ognuno, **nessun genio**. Solo un trucco ordinario, in un giorno ordinario: qualcuno di fretta, un'abitudine, una porta tenuta per gentilezza.

È la buona notizia. **Se gli attacchi sono ordinari, anche la difesa può esserlo.**

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-37-la-maison/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 37: difendere la propria casa" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 99 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa tornava, ancora e ancora

Rileggendo la serie, due abitudini tornano di continuo.

1. **Riattaccare, e richiamare un numero che già conosci.** Avrebbe fermato il [falso tecnico al telefono](/it/il-falso-tecnico-al-telefono/), la [falsa direttrice in videochiamata](/it/il-volto-della-direttrice-deepfake-e-truffa-del-ceo/), la [fattura con il nuovo IBAN](/it/la-fattura-con-il-nuovo-iban/) e la maggior parte degli SMS sul [telefono della nonna](/it/il-telefono-della-nonna-cinque-sms-in-tre-giorni/). L'attaccante controlla il messaggio; non controlla il numero che hai già.
2. **Ogni account la sua password, un secondo fattore, e una copia altrove.** Dove c'erano, i danni sono rimasti piccoli: nessuna [catena di porte aperte da una sola password](/it/una-password-mille-porte/), nessun account preso con la sola password ([anche se l'autenticazione a due fattori non è magia](/it/lautenticazione-a-due-fattori-non-e-magia/)), e nessun [ransomware](/it/lunedi-612-il-ransomware/) capace di prendere tutto, purché [il backup funzionasse davvero](/it/il-backup-che-era-vuoto/).

## La tua casa, stanza per stanza

```mermaid
flowchart LR
  H[La tua casa] --> A[Account: gestore di password e secondo fattore]
  H --> D[Dispositivi: aggiornamenti attivi, router controllato]
  H --> M[Messaggi: l'urgenza è un campanello d'allarme]
  H --> F[Famiglia: una parola d'ordine per le vere emergenze]
  H --> S[Ricordi: un backup irraggiungibile]
```

- **I tuoi account.** Un gestore di password, una password per sito, e un secondo fattore ovunque esista, partendo dall'email: è la chiave che reimposta tutte le altre.
- **I tuoi dispositivi.** Aggiornamenti automatici attivi, per telefoni, computer, e il [router e gli oggetti collegati](/it/chi-e-collegato-al-tuo-router/). Togli le app e le estensioni che non usi più.
- **I tuoi messaggi.** Urgenza, segreto, un nuovo metodo di pagamento: tre campanelli d'allarme. Non agire mai dal messaggio stesso; vai tu sull'app o sul sito ufficiale.
- **La tua famiglia.** Una **parola d'ordine** per le vere emergenze, perché una voce clonata o un "nuovo numero" si verifichi con una domanda. Mostra ai più anziani e ai più giovani come riattaccare e richiamare.
- **I tuoi ricordi.** Foto e documenti in **due posti**, di cui uno che nessun riscatto può raggiungere (una copia scollegata, o un servizio che tiene lo storico delle versioni). Prova un ripristino una volta.

<details>
<summary><strong>Per i tecnici</strong></summary>

Le stesse stanze esistono al lavoro, con altri nomi:

- **Account**: SSO, MFA resistente al phishing (passkey, chiavi di sicurezza) prima per gli admin, niente account condivisi, uscite gestite il giorno stesso.
- **Dispositivi**: gestione delle patch con scadenze, inventario di cosa è esposto su internet, EDR sulle postazioni.
- **Messaggi**: una procedura di richiamata verificata per ogni cambio di pagamento o di accesso, e un modo di segnalare senza colpe.
- **Persone**: un privilegio minimo che cresce col tempo, per umani, account di servizio e agenti IA.
- **Ricordi**: backup immutabili o scollegati, test di ripristino, e log conservati abbastanza per dire cosa è uscito ([episodio 36](/it/dopo-la-fuga-di-dati-chi-avvisare-e-in-quanto-tempo/)).
</details>

## Tre cose da fare questo fine settimana

**Per te**
1. Attiva il **secondo fattore sull'email**, la chiave di tutte le altre.

**Per la tua famiglia**
2. Concordate una **parola d'ordine**, e mostrate ai più anziani e ai più giovani come **riattaccare e richiamare**.

**Al lavoro**
3. Fai una domanda questa settimana: **"se domani uscissero i nostri dati, chi deciderebbe cosa fare?"** Se nessuno lo sa, è il prossimo progetto.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il finale è la **season 9, Silence**: una notte, alle 3:17, qualcuno si collega al tuo stesso studio. **1. Three seventeen**, **2. The rules we needed** e **3. Silence**: difendi la tua casa con tutto quello che le stagioni ti hanno insegnato (leggere i log, tagliare il più vicino possibile, scrivere le regole, consegnare un rapporto onesto). Nessun comando nuovo: è l'esame.

{{< alert "circle-info" >}}
**Da ricordare**

- Gli attacchi sono ordinari. Anche la difesa può esserlo.
- Riattacca e richiama. Una password per sito, un secondo fattore, un backup altrove.
- La sicurezza non è un prodotto. Sono poche abitudini, condivise.
{{< /alert >}}

*È la fine della serie. Grazie per averla seguita, episodio dopo episodio. Se uno di questi articoli ti è stato utile, o lo è stato a qualcuno vicino a te, mandalo alla persona successiva: è così che si diffonde la difesa ordinaria.*

{{< hunt n=6 >}}

## La serie

Tutti i 37 episodi sono sulla [pagina della serie](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), con le loro fonti.
