---
title: "Attacchi ordinari, episodio 5: il telefono della nonna, cinque SMS in tre giorni"
categories:
- security
tags:
- security
- cybersecurity
- smishing
- scams
- sim-swap
- voice-cloning
- ordinary-attacks
date: '2026-12-24T08:00:00+01:00'
draft: false
slug: il-telefono-della-nonna-cinque-sms-in-tre-giorni
translationKey: ordinary-attacks-05
series:
- Attacchi ordinari
series_order: 5
cover: cover.jpg
showHero: true
description: "Un pacco con 1,99 € di spese, una nipote con un \"numero nuovo\" che ha bisogno di 480 € oggi, un messaggio vocale con la sua voce, e un SMS dell'operatore su una nuova SIM. Cinque SMS in tre giorni sul telefono di una signora di 74 anni, tre truffe e due messaggi veri. In Australia più di 1.150 persone sono cadute nel messaggio \"Hi Mum\" in sette mesi del 2022; nel Regno Unito i cambi di SIM non richiesti si sono moltiplicati per undici nel 2024. Perché un nome, un link o una voce non provano niente, l'unica regola che funziona, e cosa mettere in piedi in famiglia."
summary: "Domenica dalla nonna: cinque SMS in tre giorni, tutti nelle stesse bolle. Un pacco, una nipote con un numero nuovo e una fattura urgente, un vocale con la sua voce, e un vero messaggio dell'operatore, il più pericoloso di tutti. Perché niente di tutto questo prova chi scrive, la regola che funziona per tutti, e la parola d'ordine di famiglia."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 5 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Domenica pomeriggio, da Odile. Settantaquattro anni, uno smartphone da due anni, e te lo passa sopra una fetta di crostata: "Puoi dare un'occhiata? Ho ricevuto dei messaggi strani."

Cinque SMS in tre giorni:

> *ColisPlus: il tuo pacco non è stato consegnato (spese 1,99 €). Riprogramma entro 24 h: colisplus-track.example*

> *Ciao nonna sono Léa, ho rotto il telefono, questo è il mio nuovo numero. Mi aiuti? Devo pagare una fattura di 480 € oggi, te li ridò lunedì. Non dirlo alla mamma*

> *Nonna ci sei? È urgente. Ti mando l'IBAN*

> *Nordtel: la tua richiesta di una nuova SIM è registrata. Attivazione entro 24 h. Non sei stato tu? Chiama il servizio clienti.*

E un messaggio della sua banca con un codice di conferma, di venerdì. C'è anche un vocale di nove secondi: "Nonna sono io, sono Léa. Per favore non richiamare, non posso parlare. Scrivimi." Odile dice che è proprio la sua voce. È questo che l'ha spaventata.

Non ha pagato niente. Non aspettava nessun pacco, e prima di mandare 480 € ha chiamato sua figlia.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-05-telephone-de-mamie/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 5: il telefono della nonna" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 111 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

Odile è inventata; le tre trappole sul suo telefono no.

- **Il figlio con il numero nuovo.** In Australia, l'autorità per i consumatori ha contato [più di 1.150 vittime del messaggio "Hi Mum" nei primi sette mesi del 2022](https://www.scamwatch.gov.au/about-us/news-and-alerts/accc-warning-of-suspicious-messages-as-%E2%80%9Chi-mum%E2%80%9D-scams-spike), con 2,6 milioni di dollari australiani persi. Il copione era sempre lo stesso: un telefono rotto, un numero nuovo, una fattura urgente, e la richiesta di non dire niente.
- **La voce.** A marzo 2023 la Federal Trade Commission americana ha avvisato che [i truffatori usano la clonazione della voce nelle false emergenze familiari](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes): basta un breve estratto pubblicato online per far dire altro a una voce. Una conversazione vera è più difficile da imitare, ed è per questo che il vocale della storia dice "non richiamare, scrivimi".
- **La SIM.** Nel Regno Unito, il servizio antifrode Cifas ha registrato [quasi 3.000 cambi di SIM che nessuno aveva chiesto nel 2024, contro 289 l'anno prima](https://www.cifas.org.uk/newsroom/huge-surge-see-sim-swaps-hit-telco-and-mobile), undici volte di più. Qualcuno convince un operatore a spostare il tuo numero su una nuova SIM, e da quel momento chiamate e SMS arrivano a lui. Compresi i codici che ti manda la banca.

L'SMS del pacco è il più comune di tutti e non ha bisogno di studi: punta al numero della carta, non a 1,99 €.

## Come funziona, senza gergo

Su un telefono, tutti i messaggi arrivano nella stessa bolla. Tre cose che sembrano prove non provano niente:

- **Il nome del mittente.** "ColisPlus", "Nordtel" o "La tua banca" al posto del numero è un testo libero: lo sceglie chi manda il messaggio. Può perfino finire nella stessa conversazione dei messaggi veri di quel mittente.
- **Il link.** Un sito può chiamarsi `colisplus-track.example` senza avere niente a che fare con il corriere. Il nome nell'indirizzo lo sceglie chi l'ha registrato.
- **La voce.** Pochi secondi di video pubblicati da un nipote bastano per farne una copia che dice altro. Non regge una conversazione, quindi la evita.

Quello che funziona ancora è una **strada che l'altro non ha scelto**: il numero già in rubrica, l'indirizzo che scrivi tu, il numero stampato sulla bolletta.

```mermaid
flowchart LR
  M[Un messaggio chiede soldi o un codice] --> Q{Come verifico?}
  Q -->|Rispondo, o chiamo il numero del messaggio| X[Trovo il truffatore]
  Q -->|Chiamo il numero che avevo già| OK[Trovo la persona vera]
```

Il quarto messaggio è diverso: è vero. Qualcuno è entrato in un negozio dell'operatore con la copia di un documento a nome di Odile e ha chiesto una nuova SIM. Una volta attivata, la vecchia SIM smette di funzionare e quella nuova riceve chiamate e SMS, compreso il codice che la banca manda per confermare un pagamento. Per questo il messaggio "non sei stato tu?" è il più importante dei cinque, e va verificato al numero della bolletta, non a quello del messaggio.

<details>
<summary><strong>Per i tecnici</strong></summary>

- I **nomi mittente** degli SMS sono alfanumerici e non autenticati nella maggior parte dei paesi. Alcuni (Singapore, o il Regno Unito con il suo SMS SenderID Protection Registry) bloccano i nomi di marchi protetti inviati da mittenti non registrati, ma niente lo garantisce da un capo all'altro.
- Il **SIM swap** e la **portabilità fraudolenta** sono furti di account presso l'operatore, non sul telefono. La difesa è un codice cliente o un blocco della portabilità, che molti operatori offrono su richiesta. Le regole cambiano da paese a paese.
- I **codici monouso via SMS** sono legati al numero, non al dispositivo. Un cambio di SIM li consegna all'attaccante. Per gli account importanti della famiglia (prima la posta, poi la banca), passa a un'app di autenticazione o alle passkey, e controlla che il recupero non ricada sull'SMS.
- La **clonazione della voce** richiede pochi secondi di audio pulito. I video pubblici di figli e nipoti bastano. Una parola d'ordine di famiglia è un segreto condiviso in anticipo: zero tecnologia, e funziona.
- In Italia, le truffe si segnalano alla Polizia Postale (sul [commissariato online](https://www.commissariatodips.it/)); nel Regno Unito e negli Stati Uniti si inoltrano gli SMS al **7726**, in Francia al **33700**.
</details>

## Perché funziona

- **Gioca sull'affetto e sull'abitudine.** Un nipote nei guai, un pacco in ritardo: due situazioni in cui vogliamo aiutare o sistemare in fretta.
- **Il segreto è incorporato.** "Non dirlo alla mamma" c'è per un solo motivo: impedire l'unica cosa che rompe la truffa, verificare con qualcun altro.
- **L'urgenza non lascia tempo.** "Oggi", "entro 24 h", "è urgente": ogni messaggio è scritto perché tu agisca prima di pensare.
- **Vero e falso sono mescolati.** I messaggi veri della banca e dell'operatore stanno accanto a quelli falsi, nella stessa app, con lo stesso aspetto. Il messaggio della SIM era vero, e sembrava il meno preoccupante.
- **La voce era la prova di cui ci fidavamo.** Per decenni riconoscere una voce bastava. Non è più così, e la maggior parte delle persone non lo sa ancora.

## I segnali

- Un **numero nuovo** di una persona cara, seguito presto da una richiesta di soldi.
- La richiesta di **mantenere il segreto**, o di non chiamare.
- **Piccole spese** da pagare tramite link per un pacco, una multa o un pedaggio che non aspettavi.
- Un messaggio del tuo **operatore su una SIM** o su un trasferimento di numero che non hai chiesto.
- Il telefono all'improvviso mostra **"nessun servizio"** o "solo chiamate di emergenza" mentre gli altri intorno hanno campo: il tuo numero potrebbe essere passato su un'altra SIM.

## Cosa fare

**Per te**
1. Un SMS che chiede soldi o un codice: non rispondere, richiama la persona **al numero che avevi già**. Se ha davvero cambiato telefono, capirà.
2. Non seguire mai un link ricevuto per SMS per pagare qualcosa. Apri l'app del corriere o della banca, o scrivi l'indirizzo tu.
3. Un messaggio dell'operatore o della banca che non capisci: chiama il numero sulla bolletta o sulla carta, mai quello del messaggio.

**Per la famiglia**
1. Mettetevi d'accordo su una **parola d'ordine**, a voce, a tavola, mai per iscritto. Chi chiede soldi in urgenza deve conoscerla.
2. Dillo chiaramente a genitori e nonni: "Non ti chiederò mai soldi per SMS. Se succede, chiamami."
3. Prendete l'abitudine di segnalare le truffe e di bloccare il mittente.

**Se sei il tecnico di famiglia**
1. Chiama l'operatore di ogni parente insieme a lui e chiedi un **codice o un blocco contro il cambio di SIM e il trasferimento del numero**. Nessuno lo propone, bisogna chiederlo.
2. Sostituisci i codici via SMS con un'app di autenticazione o le passkey su posta e banca, cominciando dalla posta: è lei che reimposta tutto il resto.
3. Controlla le opzioni di recupero degli account: un numero di telefono di recupero è un bersaglio per il SIM swap.

## Se è già successo

- **Soldi inviati?** Chiama subito la banca al numero della carta: a volte un bonifico si può fermare nelle ore successive. Poi fai denuncia, la banca ne avrà bisogno.
- **Numero della carta scritto su una pagina di pagamento?** Blocca la carta dall'app della banca o al numero sul retro, e controlla gli estratti conto.
- **Telefono all'improvviso senza rete?** Chiama subito l'operatore da un altro telefono: se è stata attivata una nuova SIM, può annullarla. Poi cambia la password della posta e della banca da un dispositivo di fiducia.
- Conserva i messaggi e i numeri: sono prove, e aiutano a bloccare l'ondata successiva.

## Vivilo in BREACH

Nella stagione 10 di [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), **The house**, la missione **5. The parcel and the voice** ti mette proprio al tavolo di cucina di Odile. Leggi i suoi cinque SMS con il comando `sms`, che mostra quello che lo schermo di un telefono non dice (il vero mittente, dove porta davvero un link). Chiami Léa al numero della rubrica, non a quello del messaggio, poi l'operatore al numero della bolletta, per annullare la SIM che qualcun altro ha chiesto. Il debriefing si chiude con una scheda "da fare a casa", e la missione successiva passa all'account che reimposta tutti gli altri: la posta della famiglia.

{{< alert "circle-info" >}}
**Da ricordare**

- Un nome, un link, una voce: niente di tutto questo prova chi scrive.
- Si verifica da una strada che l'altro non ha scelto: il numero che avevi già, l'indirizzo che scrivi tu.
- Una parola d'ordine di famiglia e un blocco SIM dall'operatore sono dieci minuti, e fermano la maggior parte di queste truffe.
{{< /alert >}}

*Prossimo episodio, sabato: una password, mille porte.*

## Fonti

- ACCC / Scamwatch, [ACCC warning of suspicious messages as "Hi Mum" scams spike](https://www.scamwatch.gov.au/about-us/news-and-alerts/accc-warning-of-suspicious-messages-as-%E2%80%9Chi-mum%E2%80%9D-scams-spike) (agosto 2022)
- Federal Trade Commission (Stati Uniti), [Scammers use AI to enhance their family emergency schemes](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) (marzo 2023)
- Cifas, [1,055% surge in unauthorised SIM swaps as mobile and telecoms sector hit hard by rising fraud](https://www.cifas.org.uk/newsroom/huge-surge-see-sim-swaps-hit-telco-and-mobile) (maggio 2025)
