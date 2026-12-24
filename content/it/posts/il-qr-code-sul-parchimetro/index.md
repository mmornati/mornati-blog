---
title: "Attacchi ordinari, episodio 26: il QR code sul parchimetro"
categories:
- security
tags:
- security
- qr-code
- quishing
- phishing
- ordinary-attacks
date: '2027-02-04T08:00:00+01:00'
draft: false
slug: il-qr-code-sul-parchimetro
translationKey: ordinary-attacks-26
series:
- Attacchi ordinari
series_order: 26
cover: cover.jpg
showHero: true
description: "Parcheggi di fretta; sul parchimetro un adesivo dice inquadra per pagare, senza app; la pagina sembra ufficiale, inserisci targa e carta, due euro, pagato; l'adesivo era stato attaccato quella mattina, il parchimetro non ha mai visto il tuo pagamento, e qualcun altro ora ha la tua carta. Nel 2024 e nel 2025, città da Nizza a Ginevra hanno trovato QR code falsi attaccati ai parchimetri, e Monaco ha ricordato che nessuno dei suoi 86 parchimetri ha un vero QR code. Perché un QR code è solo un link che non puoi leggere, perché un adesivo non costa niente, e il controllo di due secondi che lo ferma."
summary: "Un QR code è un link scritto perché solo il tuo telefono possa leggerlo, e un adesivo permette a chiunque di mettere il suo link sopra quello vero. Codici falsi sui parchimetri in tutta Europa, e le abitudini che li rendono innocui: tocca il codice, leggi l'indirizzo, usa l'app ufficiale."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 26 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

8:52. Parcheggi in una via laterale, già in ritardo. Sul parchimetro, un adesivo giallo: *Inquadra per pagare. Senza app.* Comodo.

Inquadri. Si apre una pagina pulita: *Pagamento sosta*. Targa, durata, numero di carta. Due euro. Tocchi **Paga**. Pagato.

L'adesivo era stato attaccato quella mattina, sopra le istruzioni del parchimetro. Il vero sistema della sosta non ha mai visto il tuo pagamento, quindi rischi comunque una multa. E qualcun altro ora ha il numero della tua carta, la scadenza e il codice di sicurezza.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-26-le-qr-code/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 26: il QR code sul parchimetro" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 98 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Da Nizza a Ginevra, 2024 e 2025.** Molte città europee hanno messo in guardia gli automobilisti contro QR code falsi attaccati ai parchimetri: Nizza, Marsiglia, Monaco, Lussemburgo, e [Ginevra](https://www.geneve.ch/actualites/faux-codes-colles-certains-horodateurs-geneve), tra le altre. Gli adesivi spesso copiano il logo di una vera app per la sosta e portano a una finta pagina di pagamento.
- **Monaco.** Dopo diversi casi, il Principato ha ricordato che [nessuno dei suoi 86 parchimetri ha un QR code legittimo](https://www.monaco-tribune.com/2025/11/fraude-aux-horodateurs-de-faux-qr-codes-piegent-les-automobilistes-a-monaco/): qualsiasi codice si veda lì è falso.
- **Anche altrove.** Negli Stati Uniti, la FTC ha pubblicato [un avviso ai consumatori](https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet) sullo stesso trucco, e diverse città hanno trovato decine o centinaia di adesivi nelle loro strade.

Si chiama **quishing**: phishing tramite QR code. Lo stesso trucco si trova su pacchi che nessuno ha ordinato, su manifesti, e in mail il cui unico "link" è l'immagine di un codice.

## Come funziona, senza gergo

Un QR code è **solo un link**, scritto in un modo che sa leggere solo il tuo telefono. Non puoi guardarlo e capire dove porta, come potresti (a volte) fare con un indirizzo scritto.

E un **adesivo non costa niente**. Chiunque può stamparne uno e attaccare il suo link sopra quello vero, su un parchimetro, un manifesto, il tavolo di un ristorante, una colonnina di ricarica.

```mermaid
flowchart LR
  S[Adesivo sopra quello vero] --> P[Il telefono legge il link]
  P --> F[Finta pagina di pagamento]
  F --> C[I dati della tua carta]
  P -. leggi prima l'indirizzo .-> X[Non è il sito del comune: chiudi]
```

Quindi il controllo è lo stesso di una mail: **leggi l'indirizzo** che mostra il telefono prima di aprirlo, e prima di scrivere qualsiasi cosa. Ancora meglio, ignora il codice e paga con **l'app ufficiale** o **alla macchina**.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Perché i QR code passano**: in una mail il link è dentro un'immagine, quindi gli analizzatori di link testuali non lo vedono, e la vittima lo apre sul telefono, fuori dal browser e dalla rete protetti dell'azienda.
- **Gateway di posta**: attiva l'analisi delle immagini che decodifica i QR code e controlla le URL come qualsiasi altro link; segnala le mail la cui unica azione è un'immagine di QR code.
- **Pubblicare QR code**: falli puntare a un dominio che possiedi e terrai per anni (un dominio perso su vecchi manifesti è un regalo ai truffatori); tieni URL brevi e leggibili; stampa l'indirizzo in chiaro accanto al codice; usa etichette antimanomissione sull'arredo urbano.
- **Monitoraggio**: tieni d'occhio i domini simili al tuo marchio e ai tuoi fornitori di pagamento; ispeziona regolarmente i QR code pubblici e togli gli adesivi.
- **Percorsi di pagamento**: se gestisci un servizio di sosta o di pagamento, di' pubblicamente e sulle macchine quali metodi sono ufficiali.
</details>

## Perché funziona

- **I QR code sono ovunque.** Menù, biglietti, manifesti: abbiamo imparato a inquadrare senza pensarci.
- **Non si possono leggere.** La destinazione è nascosta finché non l'hai già aperta.
- **Il telefono nasconde l'indirizzo.** Gli schermi piccoli mostrano poco della URL, e molti non la guardano mai.
- **Il contesto ispira fiducia.** È sulla macchina del comune, per strada, in pieno giorno.
- **Piccole somme.** Due euro non fanno scattare la prudenza di un pagamento grosso.

## I segnali

- Un QR code che è un **adesivo sopra** qualcosa, un po' storto, o che si stacca.
- Un indirizzo che non è il sito ufficiale **del comune o del gestore**.
- Una pagina che chiede **tutti i dati della carta** per una piccola sosta, o un "abbonamento".
- Un codice su una macchina che, per quanto ne sai, **non ne ha mai avuto uno**.
- Una mail il cui unico contenuto è un **QR code** da inquadrare "per sicurezza".

## Cosa fare

**Per te**
1. **Tocca il codice.** Un adesivo sopra è un allarme. Non inquadrarlo.
2. Paga con **l'app ufficiale**, installata dallo store, o **alla macchina**.
3. Se hai inquadrato, **leggi l'indirizzo** prima di scrivere qualsiasi cosa; nel dubbio, chiudi.

**Per il tuo team o la tua azienda**
1. Se stampate QR code, scrivete **l'indirizzo in chiaro** accanto, così si può controllare.
2. **Controllate spesso i vostri codici** nei luoghi pubblici, e togliete gli adesivi.
3. Dite agli utenti **quali metodi di pagamento sono ufficiali**, sulla macchina e online.

**Se sei tecnico**
1. Fai puntare i codici a **un dominio che terrai per anni**; non lasciare mai scadere un dominio stampato.
2. Attiva **l'analisi dei QR code** nella sicurezza della posta.
3. **Monitora i domini simili** al tuo marchio e ai tuoi servizi.

## Se è già successo

- **Chiama subito la banca**, blocca la carta e contesta il pagamento.
- **Controlla gli estratti conto** nelle settimane seguenti: prima arrivano piccoli pagamenti di prova.
- **Segnala l'adesivo** al comune o alla polizia locale, perché venga tolto prima del prossimo automobilista.
- **Segnala il sito falso** alla Polizia Postale (commissariatodips.it).
- Paga la vera sosta con l'app ufficiale, per evitare anche la multa.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **The Sticker** si svolge in una città immaginaria: **1. The parking meter**, **2. The parcel**, **3. The mail with no link**, e **4. Our own QR codes**, dove i manifesti del comune portano a un dominio che ha perso. Dal lato della difesa, leggi ogni QR code senza mai aprirlo, blocchi, rilevi, e scrivi le regole dei QR code della città.

{{< alert "circle-info" >}}
**Da ricordare**

- Un QR code è un link che non puoi leggere. Leggilo sul telefono prima di fidarti.
- Un adesivo sopra è un allarme.
- Per pagare: l'app ufficiale o la macchina.
{{< /alert >}}

*Prossimo episodio, sabato: qualcuno sa dove sono?*

{{< hunt n=3 >}}

## Fonti

- Ville de Genève, [De faux QR codes collés sur certains horodateurs à Genève](https://www.geneve.ch/actualites/faux-codes-colles-certains-horodateurs-geneve)
- Monaco Tribune, [Fraude aux horodateurs : de faux QR codes piègent les automobilistes à Monaco](https://www.monaco-tribune.com/2025/11/fraude-aux-horodateurs-de-faux-qr-codes-piegent-les-automobilistes-a-monaco/) (novembre 2025)
- Federal Trade Commission (Stati Uniti), [See a QR code parked somewhere? Don't scan it… yet](https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet)
