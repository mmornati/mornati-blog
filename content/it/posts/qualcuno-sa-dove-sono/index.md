---
title: "Attacchi ordinari, episodio 27: qualcuno sa dove sono?"
categories:
- security
tags:
- security
- privacy
- stalkerware
- trackers
- ordinary-attacks
date: '2027-02-06T08:00:00+01:00'
draft: false
slug: qualcuno-sa-dove-sono
translationKey: ordinary-attacks-27
series:
- Attacchi ordinari
series_order: 27
cover: cover.jpg
showHero: true
description: "Da settimane ha una sensazione: lui sembra sapere sempre dov'è; una sera il telefono mostra un avviso, un localizzatore sconosciuto si sposta con lei, ed è nella fodera della borsa. Nel 2024 Apple e Google hanno aggiunto lo stesso avviso anti-tracciamento su iPhone e Android, e nel 2023 una sola azienda di sicurezza ha trovato app spia sui telefoni di 31.031 suoi utenti. Le tre strade tipiche per sapere dove sei (un localizzatore, un'app, un account condiviso), i segnali, e perché, quando hai paura, la sicurezza viene prima della pulizia."
summary: "Un localizzatore in una borsa, un'app che nessuno ricorda di aver installato, un account condiviso che condivide ancora una posizione. Riconoscere i segni che qualcuno ti segue attraverso i tuoi dispositivi, e perché l'ordine giusto è: parlare con qualcuno, fare un piano, e solo dopo fare pulizia."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 27 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

{{< alert "triangle-exclamation" >}}
**Se sei in pericolo adesso, chiama il 112.** Per parlare con qualcuno: il **1522**, numero antiviolenza e stalking, gratuito e attivo 24 ore su 24. Questo episodio parla di riconoscere i segnali, non di come si sorveglia qualcuno.
{{< /alert >}}

## La scena

Da settimane ha una sensazione. Il suo ex sembra sapere sempre dov'è: il bar del martedì, da sua sorella la domenica. Si dice che se lo sta immaginando.

Una sera, il telefono mostra un avviso: *un localizzatore sconosciuto si sposta con te.* Svuota la borsa. Nella fodera, un piccolo dischetto rotondo.

E comincia a chiedersi: se ce n'era uno nella borsa, **e nel telefono?**

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-27-ou-je-suis/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 27: qualcuno sa dove sono?" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 97 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **I localizzatori, 2024.** Piccoli tag Bluetooth pensati per ritrovare le chiavi sono stati infilati anche nelle borse e nelle auto di altre persone. A maggio 2024, [Apple e Google hanno rilasciato un avviso comune](https://www.apple.com/it/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/) su iPhone (iOS 17.5) e Android (6.0 e successivi): se un localizzatore sconosciuto si sposta con te nel tempo, il telefono ti avvisa, qualunque sia la marca del telefono a cui è collegato.
- **Le app spia, 2023.** Nel suo rapporto [State of Stalkerware 2023](https://securelist.com/state-of-stalkerware-2023/112135/), l'azienda di sicurezza Kaspersky ha contato **31.031** suoi utenti con un'app spia trovata sul telefono, in 175 paesi. Sono solo i clienti di un'azienda; membri della Coalition Against Stalkerware stimano che il numero reale potrebbe essere molto più alto.

Il più delle volte, chi c'è dietro non è uno sconosciuto. È un partner, un ex, un familiare: qualcuno che ha avuto il telefono in mano una volta, o che conosce una password.

## Come funziona, senza gergo

Ci sono tre strade tipiche per sapere dove sei:

1. **Un localizzatore nelle tue cose**: una borsa, un cappotto, un'auto.
2. **Un'app sul telefono**, installata mentre era sbloccato, che invia la tua posizione, i messaggi o le chiamate.
3. **Un account condiviso** che condivide ancora la tua posizione: una condivisione in famiglia, un account cloud di cui conosce la password, l'app dell'auto, uno smartwatch.

```mermaid
flowchart LR
  F[Mi sento controllata] --> T[Parlarne con qualcuno o al 1522]
  T --> P[Fare un piano di sicurezza]
  P --> C[Poi: controllare e fare pulizia]
  F -. togliere tutto subito .-> W[La persona può accorgersene]
```

Ognuna si può trovare. Ma ecco la cosa importante: **toglierla può avvisare chi l'ha messa**. Un localizzatore che non si muove più, un'app che non manda più niente, una password che cambia all'improvviso: se ne accorge. Se quella persona è violenta, il momento in cui la tagli fuori può essere il più pericoloso.

Quindi, quando hai paura, l'ordine è: **parlare con qualcuno, fare un piano, poi fare pulizia.**

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Gli avvisi anti-tracciamento** seguono la specifica comune Apple/Google "Detecting Unwanted Location Trackers", ora all'IETF. I telefoni possono anche cercare manualmente i localizzatori sconosciuti nelle vicinanze.
- **Le app spia** di solito richiedono l'accesso fisico a un telefono sbloccato. Su Android spesso si nascondono dietro un'app dall'aspetto di sistema con permessi di accessibilità o di amministrazione; su iPhone il controllo passa più spesso dall'account iCloud (backup, condivisione della posizione) che da un'app installata.
- **Il controllo tramite gli account** è il più frequente e il meno visibile: condivisione della posizione, gruppi famiglia, regole di inoltro, dispositivi collegati e sessioni attive.
- **Controllare senza rischi** vuol dire controllare da un altro dispositivo se possibile, senza cambiare ancora niente, e annotare quello che trovi (screenshot) come prove.
- **Per chi progetta app e piattaforme**: rendi la condivisione visibile e verificabile (chi vede cosa, da quando), avvisa per ogni nuovo dispositivo e nuova sessione, ed evita funzioni silenziose che solo una delle due persone può vedere. La Coalition Against Stalkerware pubblica criteri di rilevamento per i produttori.
</details>

## Perché funziona

- **La vicinanza.** La persona ha spesso avuto accesso al telefono, alla borsa, alle password.
- **Strumenti legittimi.** Condivisione in famiglia, "trova il mio dispositivo", parental control: le stesse funzioni, usate contro qualcuno.
- **Il dubbio.** Alla vittima si dice che è paranoica, e finisce per crederci.
- **Impostazioni invisibili.** Condivisione della posizione, dispositivi collegati e sessioni sono sepolti in fondo ai menù.
- **Vergogna e paura.** Si esita a parlarne, così la situazione dura.

## I segnali

- Qualcuno **sa cose** che non dovrebbe sapere: dove eri, chi hai visto, cosa hai scritto.
- Un **avviso di localizzatore sconosciuto**, o un bip da un oggetto che non è tuo.
- Un'app che **non ricordi di aver installato**, o con permessi insoliti.
- I tuoi account mostrano **dispositivi o sessioni** che non riconosci, o la tua posizione è condivisa con qualcuno.
- Il telefono è stato **fuori dalle tue mani** con quella persona vicino, soprattutto sbloccato.

## Cosa fare

**Per te**
1. **Non ignorare mai un avviso di localizzatore.** Annota ora e luogo; fai uno screenshot.
2. Quando puoi farlo senza rischi, controlla **chi vede la tua posizione** e **quali dispositivi sono collegati** ai tuoi account principali.
3. Se hai paura della persona, **chiama il 1522 prima di togliere qualsiasi cosa**: ti aiuteranno a fare un piano e a conservare le prove.

**Per il tuo team o la tua azienda**
1. **Ascoltate senza giudicare** un collega che dice di sentirsi controllato. Raramente è paranoia.
2. Conoscete i **numeri di aiuto** e il supporto che offre l'azienda (HR, assistente sociale, congedi).
3. **Dispositivi aziendali**: nessun tracciamento dei dipendenti senza una base legale chiara e trasparenza.

**Se sei tecnico**
1. Nei tuoi prodotti, rendi la condivisione **visibile**: chi vede la posizione, da quando, e come fermarla.
2. **Avvisa** per ogni nuovo dispositivo, nuova sessione, nuova condivisione.
3. Quando ti chiedono di "guardare un telefono", guardalo **con la persona**, dalla sua parte, e non cambiare niente finché non c'è un piano.

## Se è già successo

- **Prima la tua sicurezza.** In caso di pericolo, chiama il 112.
- **Chiama il 1522**, gratuito e anonimo; i centri antiviolenza possono aiutarti anche con la parte digitale.
- **Conserva le prove**: screenshot degli avvisi, il localizzatore stesso (in un posto sicuro, lontano da te), appunti con le date.
- **Denuncia**: seguire qualcuno con un localizzatore nascosto o un'app spia è un reato (gli atti persecutori sono puniti dal codice penale).
- Poi, **con un aiuto**, fai pulizia: togliere l'app o ripristinare il telefono, cambiare le password da un dispositivo sicuro, rivedere condivisioni e sessioni.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **The Tag** si svolge in uno sportello di aiuto digitale. Si gioca solo dalla parte della persona che chiede aiuto, con il suo accordo, sui suoi dispositivi: **1. What travels with her**, **2. What the phone says**, e **3. Nadia's plan**, scritto con lei. Non si impara nessuna tecnica di sorveglianza. Si impara a riconoscere i segnali, e perché la sua sicurezza viene prima della pulizia.

{{< alert "circle-info" >}}
**Da ricordare**

- Se ti senti controllata, non è solo un'impressione.
- Un localizzatore, un'app, un account condiviso: ognuno si può trovare.
- Prima la sicurezza, poi la pulizia.
{{< /alert >}}

*Prossimo episodio, lunedì: la chiave API e la bolletta.*

## Fonti

- Apple Newsroom, [Apple e Google introducono il supporto per gli avvisi di tracciamento indesiderato su iOS e Android](https://www.apple.com/it/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/) (maggio 2024)
- Kaspersky / Securelist, [The State of Stalkerware in 2023](https://securelist.com/state-of-stalkerware-2023/112135/) (marzo 2024)
- Coalition Against Stalkerware, [stopstalkerware.org](https://stopstalkerware.org/)
- Dipartimento per le Pari Opportunità, [1522](https://www.1522.eu/)
