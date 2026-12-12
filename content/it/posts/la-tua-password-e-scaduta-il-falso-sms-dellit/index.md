---
title: "Attacchi ordinari, episodio 4: \"la tua password è scaduta\", il falso SMS dell'IT"
categories:
- security
tags:
- security
- cybersecurity
- phishing
- smishing
- mfa
- passkeys
- ordinary-attacks
date: '2026-12-22T08:00:00+01:00'
draft: false
slug: la-tua-password-e-scaduta-il-falso-sms-dellit
translationKey: ordinary-attacks-04
series:
- Attacchi ordinari
series_order: 4
cover: cover.jpg
showHero: true
description: "Un venerdì pomeriggio, un SMS dall'\"IT\": la tua password è scaduta, accedi di nuovo entro le 17. Nell'estate del 2022 lo stesso tipo di SMS ha raggiunto i dipendenti di più di 130 aziende e rubato quasi 10.000 credenziali, la maggior parte con il codice monouso. In un'azienda, tre dipendenti hanno scritto la password, e nessun account è stato aperto. Perché il codice ricevuto per SMS non ferma tutto questo, cosa lo ferma, i segnali, e cosa fare, per te, il tuo team e i lettori tecnici."
summary: "Venerdì, 16:30, un SMS dall'IT, una pagina con il logo della tua azienda, la password, poi il codice. Nel 2022 ha funzionato in più di 130 aziende. In una, tre persone ci sono cascate e non hanno perso niente. Come una pagina falsa rigioca il tuo codice in tempo reale, perché chiavi di sicurezza e passkey rompono la catena, e cosa fare nei dieci minuti dopo."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 4 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Venerdì, quattro e mezza. Stai finendo un'ultima e-mail quando il telefono vibra:

> *SEMAPHORE IT: la tua password è scaduta. Accedi di nuovo entro le 17 per mantenere l'accesso: semaphore-sso.example/login*

È plausibile. Le password scadono, succede. Il nome dell'azienda è giusto, l'indirizzo contiene perfino "sso", che hai già visto sulla vera pagina di accesso. Tocchi il link. La pagina ha il logo, i colori, lo stesso modulo di ogni mattina. Scrivi utente e password. La pagina chiede il codice che hai appena ricevuto per SMS, come sempre. Lo scrivi.

"Grazie, puoi chiudere questa pagina." La chiudi. Torni a casa. Non succede niente, almeno non dalla tua parte.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-04-mot-de-passe-expire/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 4: la tua password è scaduta" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 100 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

Nell'estate del 2022, un gruppo poi soprannominato "0ktapus" ha condotto esattamente questa campagna.

- **Più di 130 aziende.** Group-IB, l'azienda di sicurezza che ha ricostruito la campagna, ha contato [9.931 credenziali rubate in più di 130 organizzazioni](https://www.group-ib.com/media-center/press-releases/0ktapus-campaign/), più della metà con il codice monouso che le accompagnava. Gli SMS imitavano l'IT e la pagina di accesso di ogni azienda, con un dominio registrato per l'occasione.
- **Un'azienda di comunicazioni.** In Twilio, diversi dipendenti hanno scritto le loro credenziali. Gli attaccanti sono entrati in strumenti interni e, secondo il [rapporto sull'incidente](https://www.twilio.com/blog/august-2022-social-engineering-attack) dell'azienda, hanno raggiunto i dati di 163 suoi clienti. Da lì, sono andati a cercare alcuni utenti di quei clienti.
- **Un'azienda di rete che non ha perso niente.** Cloudflare ha ricevuto lo stesso tipo di SMS: [76 dipendenti l'hanno ricevuto in circa un minuto](https://blog.cloudflare.com/2022-07-sms-phishing-attacks), anche alcuni loro familiari. Tre hanno scritto la password sulla pagina falsa. Nessun account è stato aperto, perché ogni dipendente accede con una chiave di sicurezza fisica, e una chiave non dà niente a un sito falso.

Lo stesso SMS, lo stesso errore umano in entrambe le aziende. La differenza non l'ha fatta l'attenzione delle persone. L'ha fatta quello che il loro strumento permetteva di consegnare.

## Come funziona, senza gergo

La pagina falsa non è solo una trappola che raccoglie la tua password per dopo. È un **relè**: tutto quello che scrivi viene rigiocato dall'attaccante sulla pagina vera, in pochi secondi.

```mermaid
sequenceDiagram
  participant Tu
  participant Falsa as Pagina falsa
  participant Attaccante
  participant Vera as Pagina di accesso vera
  Tu->>Falsa: utente + password
  Falsa->>Attaccante: li inoltra
  Attaccante->>Vera: li scrive
  Vera-->>Tu: ti manda un codice per SMS
  Tu->>Falsa: scrivi il codice
  Falsa->>Attaccante: lo inoltra
  Attaccante->>Vera: scrive il codice (ancora valido)
  Vera-->>Attaccante: sessione aperta
```

Ecco perché il codice via SMS, o le sei cifre di un'app, non lo fermano. Il codice è valido trenta secondi o qualche minuto, ed è più che abbastanza. **Un codice che si può leggere si può leggere per qualcun altro.** Sei tu a consegnarlo, in buona fede, su una pagina che sembra giusta.

Una **chiave di sicurezza** (un piccolo oggetto USB o NFC) o una **passkey** (la stessa cosa, integrata nel telefono o nel computer) funziona in un altro modo: non c'è niente da leggere né da scrivere. La chiave controlla l'indirizzo del sito che la interroga, e risponde solo a quello vero. Su una pagina falsa, resta muta. Non c'è niente da rigiocare.

<details>
<summary><strong>Per i tecnici</strong></summary>

- È **phishing adversary-in-the-middle (AitM)**: un reverse proxy o un kit che inoltra credenziali e codici monouso in tempo reale, spesso tramite un bot di messaggistica. Codice SMS, TOTP e notifiche push sono tutti rigiocabili. Il push aggiunge la **MFA fatigue** (richieste ripetute finché qualcuno accetta), che il number matching corregge solo in parte.
- **FIDO2 / WebAuthn** lega l'autenticazione all'origine: il browser include l'origine del sito in ciò che l'autenticatore firma, quindi una risposta prodotta su `semaphore-sso.example` non vale niente sul vero identity provider. È quello che CISA e NIST chiamano MFA resistente al phishing.
- **Un recupero debole annulla tutto.** Se "ho perso la chiave" ricade sull'SMS o su una telefonata all'help desk, l'attaccante passerà da lì (è l'[episodio 1](/it/il-falso-tecnico-al-telefono/)). Due chiavi a persona, e un recupero almeno solido quanto l'accesso.
- **Rilevamento**: più account che accedono dallo stesso nuovo IP o AS in pochi minuti, un nuovo dispositivo registrato subito dopo un accesso, e domini simili appena registrati. Poter revocare tutte le sessioni di un account con un solo comando conta più di una dashboard perfetta.
- L'accesso condizionato (dispositivo gestito, luogo noto) limita cosa può fare una sessione rubata, ma i token possono ancora essere rubati una volta aperta la sessione: accorcia la loro durata sulle applicazioni sensibili.
</details>

## Perché funziona

- **Sembra routine.** Le password scadono, l'IT manda messaggi, le pagine di accesso chiedono un codice. Niente nell'SMS è fuori dall'ordinario, quindi niente fa scattare il sospetto.
- **Il momento è scelto.** Venerdì pomeriggio, una scadenza alle 17: si vuole chiudere prima del weekend, e l'IT è più difficile da raggiungere per verificare.
- **La pagina è una copia perfetta.** Copiare una pagina di accesso richiede pochi minuti. L'indirizzo è l'unica cosa diversa, e sul telefono la barra degli indirizzi è corta.
- **Ci hanno detto che il codice ci protegge.** L'autenticazione a due fattori è un buon consiglio, e ferma davvero una password rubata mesi fa. Non ferma un codice scritto adesso, sulla pagina sbagliata.
- **Ci si vergogna e si aspetta.** Chi si accorge venerdì di aver scritto la password spesso non dice niente fino a lunedì. Sono sessanta ore per l'attaccante.

## I segnali

- Un SMS o un'e-mail che ti chiede di **accedere tramite un link**, soprattutto per una scadenza, un account sospeso o una "attività insolita".
- **Urgenza con una scadenza**: "entro le 17", "entro 24 ore", "o perderai l'accesso".
- Un indirizzo che **contiene il nome dell'azienda ma non è il suo dominio abituale** (`azienda-sso.example`, `azienda.supporto-it.example`).
- Una pagina di accesso che **chiede il codice subito dopo la password**, da un link che non sei andato a cercare.
- Ti arriva un **codice di accesso che non hai chiesto**: qualcuno sta scrivendo la tua password da qualche parte.

## Cosa fare

**Per te**
1. Non accedere mai da un link ricevuto per SMS o e-mail. Apri l'app o il portale dell'azienda dai preferiti, o scrivi l'indirizzo tu stesso. Se la password è davvero scaduta, lo vedrai lì.
2. Non scrivere mai un codice di un accesso che non hai avviato tu.
3. Se hai scritto qualcosa, avvisa l'IT o la sicurezza **subito**, anche il venerdì sera. Dieci minuti contano più dell'imbarazzo: possono chiudere le tue sessioni prima che l'attaccante le usi.

**Per il tuo team o la tua azienda**
1. Scrivete una volta, e ripetete, come l'IT contatta davvero le persone: "non mandiamo mai link di accesso per SMS". Poi rispettatelo.
2. Rendete la segnalazione facile e senza colpe: un pulsante o un numero, e un grazie ogni volta. Il collega che segnala in cinque minuti è quello che salva la giornata.
3. Fate un'esercitazione realistica una volta l'anno, e misurate il tempo fino alla segnalazione, non il tasso di clic.

**Se sei tecnico**
1. Distribuisci chiavi di sicurezza o passkey, partendo dagli account che aprono più porte: amministratori, supporto, finanza, direzione. Due chiavi a persona.
2. Rendi il recupero solido quanto l'accesso: niente ritorno all'SMS né a una telefonata senza richiamata.
3. Imposta allarmi su più account che accedono da uno stesso nuovo indirizzo, e sappi revocare tutte le sessioni e i token di un account in un solo passo.

## Se è già successo

- **Cambia la password** dal portale vero, con l'indirizzo scritto a mano, e chiudi tutte le sessioni se l'opzione esiste.
- **Avvisa subito l'IT o la sicurezza**, con l'SMS (uno screenshot), l'ora in cui hai scritto e l'indirizzo della pagina. Devono revocare le sessioni, verificare cosa è stato consultato e avvisare i colleghi che hanno ricevuto lo stesso SMS.
- Se **usavi quella password anche altrove**, cambiala anche lì, partendo dalla posta.
- Tieni l'SMS, non cancellarlo: l'indirizzo e il numero del mittente aiutano a bloccare l'ondata successiva. Puoi segnalarlo anche alla [Polizia Postale](https://www.commissariatodips.it).

## Vivilo in BREACH

Nello store della community di [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 38: your password has expired** si ispira alla campagna dell'estate 2022. Nella parte 1 sei dalla parte della difesa: leggi l'SMS su un telefono di test, trovi dove porta il link, conti gli account che accedono da un indirizzo sconosciuto e li chiudi. Nella parte 2 guardi il team pilota che stava provando le chiavi di sicurezza: stesso SMS, stessi errori, niente perso. Poi riscrivi la policy di accesso e decidi chi riceve una chiave per primo. L'ultima missione racconta i fatti, con le fonti.

{{< alert "circle-info" >}}
**Da ricordare**

- Un link in un SMS non è mai la porta d'ingresso. Apri l'app o scrivi l'indirizzo.
- Un codice che si può leggere si può leggere per qualcun altro. Chiavi di sicurezza e passkey non si rigiocano.
- Hai scritto qualcosa? Dillo adesso. Contano i minuti, non le colpe.
{{< /alert >}}

*Prossimo episodio, giovedì: il telefono della nonna, cinque SMS in tre giorni.*

## Fonti

- Group-IB, [campagna 0ktapus: Twilio, Cloudflare e più di 130 altre vittime](https://www.group-ib.com/media-center/press-releases/0ktapus-campaign/) (agosto 2022)
- Twilio, [rapporto sull'incidente: compromissione di account di dipendenti e clienti](https://www.twilio.com/blog/august-2022-social-engineering-attack) (da agosto a ottobre 2022)
- Cloudflare, [i meccanismi di una truffa di phishing sofisticata, e come l'abbiamo fermata](https://blog.cloudflare.com/2022-07-sms-phishing-attacks) (agosto 2022)
