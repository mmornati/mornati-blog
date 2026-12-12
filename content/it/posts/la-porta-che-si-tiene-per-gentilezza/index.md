---
title: "Attacchi ordinari, episodio 31: la porta che si tiene per gentilezza"
categories:
- security
tags:
- security
- physical-security
- usb
- social-engineering
- ordinary-attacks
date: '2027-02-14T08:00:00+01:00'
draft: false
slug: la-porta-che-si-tiene-per-gentilezza
translationKey: ordinary-attacks-31
series:
- Attacchi ordinari
series_order: 31
cover: cover.jpg
showHero: true
description: "Con le braccia piene di scatoloni, qualcuno ti sorride davanti alla porta col badge e tu la tieni; nel parcheggio, una chiavetta USB con l'etichetta stipendi, riservato. Due piccole gentilezze, e due dei modi più vecchi per entrare in un'azienda. In uno studio universitario del 2016, tra il 45 e il 98% di circa 300 chiavette USB lasciate in giro sono state raccolte e collegate, e nel 2022 l'FBI ha avvisato che dei criminali spedivano chiavette USB alle aziende, travestite da regali. Perché entrambi i trucchi usano la nostra gentilezza, e come restare gentili lasciando che il badge e il reparto informatico facciano il controllo."
summary: "Una porta tenuta per chi ha le braccia piene, una chiavetta USB trovata nel parcheggio. Come la cortesia e la voglia di aiutare aprono la strada verso un ufficio e un computer, cosa hanno visto gli studi e l'FBI, e le regole cordiali che lasciano le persone gentili senza renderle diffidenti."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 31 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Le 8:50, l'ingresso principale. Dietro di te, qualcuno con le braccia piene di scatoloni sorride: *potresti?* Tieni la porta col badge. Ovviamente. Chiunque lo farebbe.

A pranzo, nel parcheggio, una chiavetta USB per terra. L'etichetta dice: *Stipendi · Riservato.* Qualcuno deve averla persa. Potresti collegarla, solo per vedere di chi è, e restituirla.

Due piccole gentilezze. E due dei **modi più vecchi per entrare in un'azienda**.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-31-la-porte-tenue/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 31: la porta che si tiene per gentilezza" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 106 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Le chiavette lasciate in giro, 2016.** In uno studio [presentato a IEEE Security and Privacy](https://research.google/pubs/users-really-do-plug-in-usb-drives-they-find/), dei ricercatori hanno lasciato **297 chiavette USB** in un campus universitario. Hanno stimato che **tra il 45 e il 98%** sono state raccolte e collegate, la prima in meno di sei minuti. La maggior parte delle persone ha detto che cercava di **ritrovare il proprietario**.
- **Le chiavette per posta, 2022.** L'FBI ha avvisato che un gruppo criminale [spediva chiavette USB alle aziende](https://www.bleepingcomputer.com/news/security/fbi-hackers-target-us-defense-firms-with-malicious-usb-packages/) di trasporti, assicurazioni e difesa, travestite da regali o lettere ufficiali. Una volta collegato, il dispositivo si fingeva una **tastiera** e scriveva comandi per installare un software malevolo.

Tenere una porta non ha un grande caso famoso: non ne ha bisogno. È così che iniziano la maggior parte dei test di intrusione fisica, perché funziona quasi sempre.

## Come funziona, senza gergo

Entrambi i trucchi usano la stessa cosa: **la nostra gentilezza**. Aiutiamo chi ha le braccia piene. Vogliamo restituire ciò che qualcuno ha perso.

```mermaid
flowchart LR
  K[Gentilezza: tenere la porta, restituire la chiavetta] --> D[Negli uffici: postazioni, schermi, prese di rete]
  K --> U[Chiavetta collegata: può fingersi una tastiera]
  D --> R[Accesso a persone e macchine]
  U --> R
```

Dietro la porta ci sono schermi sbloccati, documenti sulle scrivanie, e prese di rete nelle sale riunioni. E una chiavetta USB non è sempre una chiavetta: può **fingersi una tastiera** e scrivere comandi più veloce di quanto chiunque riesca a leggerli.

Quindi la regola non è "diffida delle persone". È: **lascia che il badge e il reparto informatico facciano il controllo.** Tu resti gentile; è il sistema che dice di no.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Badge**: disattivare subito i badge persi o delle persone uscite (collegamento automatico con le date di uscita HR); rivedere i log del controllo accessi per badge usati a orari strani o dopo una perdita segnalata; bussole o tornelli anti-accodamento dove il rischio lo giustifica.
- **Visitatori**: registrazione all'accoglienza, badge visitatore visibile, accompagnamento; prese di rete delle sale riunioni su una rete ospiti o isolata (802.1X / NAC sulle porte cablate).
- **USB**: policy di controllo dei dispositivi che bloccano le memorie di massa sconosciute e, soprattutto, i dispositivi **HID** sconosciuti (nuove tastiere), o almeno li segnalano; disattivare l'esecuzione automatica; allarmi EDR sugli schemi di keystroke injection (sequenze di comandi rapidissime subito dopo la comparsa di un nuovo HID).
- **Dispositivi trovati**: una cassetta di consegna semplice al reparto informatico; analisi su una macchina isolata, mai su una postazione di lavoro.
- **Esercitazioni**: test di intrusione fisica e di chiavette lasciate in giro, con l'accordo scritto della direzione, seguiti da un riscontro cordiale, mai da un'umiliazione pubblica.
</details>

## Perché funziona

- **La cortesia.** Chiudere la porta in faccia a qualcuno sembra maleducato.
- **Gli accessori.** Scatoloni, un giubbotto catarifrangente, un telefono all'orecchio: nessuno fa domande.
- **La voglia di aiutare.** Restituire una chiavetta persa sembra la cosa giusta da fare.
- **La curiosità.** "Stipendi" o "Riservato" su un'etichetta è difficile da ignorare.
- **Nessuna regola chiara.** Se nessuno sa cosa ci si aspetta, ognuno improvvisa.

## I segnali

- Qualcuno **senza un badge visibile** che segue da vicino.
- Un visitatore che gira **senza accompagnatore**.
- Una **chiavetta o un cavo USB** lasciato in un parcheggio, in ascensore, su una scrivania, o un pacco che nessuno ha ordinato.
- Un dispositivo "regalo" o una lettera che chiede di **collegare qualcosa**.
- Badge di ex dipendenti o badge persi **che funzionano ancora**.

## Cosa fare

**Per te**
1. **Lascia gentilmente che ognuno passi il suo badge**: "prego, passa il badge, ti aspetto" è cortese.
2. **Non collegare mai una chiavetta trovata.** Consegnala così com'è al reparto informatico.
3. Se qualcuno senza badge è dentro, **accompagnalo all'accoglienza**, con gentilezza.

**Per il tuo team o la tua azienda**
1. **Una regola chiara e cordiale** che tutti conoscono: tutti passano il badge, ogni volta, anche la direzione.
2. **Un'accoglienza** che riceve i visitatori e li fa accompagnare.
3. **Un punto di consegna** per i dispositivi trovati, e un grazie a chi lo usa.

**Se sei tecnico**
1. **Disattiva subito i badge persi**, e quelli di chi lascia l'azienda l'ultimo giorno.
2. **Blocca i dispositivi USB sconosciuti**, e segnala le nuove tastiere.
3. Metti le prese di rete delle sale riunioni su **una rete isolata**.

## Se è già successo

- **Chiavetta collegata?** Scollegala, stacca il computer dalla rete, e **chiama l'informatica**. Non spegnerlo prima che te lo dicano.
- **Uno sconosciuto dentro?** Avvisa la sicurezza o l'accoglienza; non affrontarlo da solo.
- **Badge perso?** Segnalalo subito, anche di notte.
- Consegna la chiavetta o il pacco per l'analisi, in una busta, senza collegarlo da nessuna parte.
- Niente vergogna: questi trucchi sono fatti per funzionare sulle persone gentili.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **The Badge** si svolge in uno studio di ingegneria: **1. The held door**, **2. The car park stick** e **3. The house rules**. Dal lato della difesa, senza nessuna tecnica di copia: leggi il log del controllo accessi, guardi una chiavetta trovata senza mai collegarla, poi scrivi le regole che reggono senza rendere le persone diffidenti.

{{< alert "circle-info" >}}
**Da ricordare**

- Resta gentile. Lascia che controlli il badge.
- Non collegare mai una chiavetta trovata: dalla all'informatica.
- Regole chiare e cordiali valgono più della diffidenza.
{{< /alert >}}

*Prossimo episodio, martedì: come un sito dovrebbe custodire la tua password.*

## Fonti

- Tischer, Durumeric, Foster, Duan, Mori, Bursztein, Bailey, [Users Really Do Plug in USB Drives They Find](https://research.google/pubs/users-really-do-plug-in-usb-drives-they-find/), IEEE Symposium on Security and Privacy (2016)
- BleepingComputer, [FBI: Hackers target US defense firms with malicious USB packages](https://www.bleepingcomputer.com/news/security/fbi-hackers-target-us-defense-firms-with-malicious-usb-packages/) (gennaio 2022)
