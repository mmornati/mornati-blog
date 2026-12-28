---
title: "13 GB in 17 giorni: cosa invia la mia XPENG, e la risposta di XPENG"
categories:
- smart-home
tags:
- xpeng
- electric-car
- privacy
- gdpr
- data-act
- networking
- monitoring
date: '2027-02-19T09:00:00+01:00'
draft: false
slug: 13-gb-in-17-giorni-cosa-invia-la-mia-xpeng
translationKey: xpeng-app-uploads
cover: cover.jpg
showHero: true
keyfigure: '13,4 GB inviati in 17 giorni'
description: "Il mio monitoring di rete ha visto il mio iPhone inviare 13,4 GB verso uno storage di XPENG in 17 giorni. Ho scritto al costruttore, con le mie misure e sei domande. Ha risposto a tutte. Cosa contengono questi invii, l'impostazione che li spegne, cosa resta vago, e come fare la domanda al vostro costruttore."
summary: "Un avviso di rete, un telefono che invia fino a 3,7 GB in un giorno, e una domanda a XPENG. La risposta: dati di strada per migliorare l'assistenza alla guida, che possono contenere immagini delle telecamere esterne, e un'impostazione nell'auto che avevo attivato senza ricordarmene. Un supporto che risponde davvero, e una piccola guida per scrivere al vostro."
---

Questa settimana ho raccontato [come recupero i dati della mia XPENG](/it/dati-xpeng-tre-modi-per-recuperarli/), poi [cosa mi insegnano](/it/un-teslamate-per-la-mia-xpeng/). Resta l'altra direzione: quello che invia l'auto.

Avevo promesso questo seguito. All'inizio di dicembre, nell'[articolo sui miei avvisi](/it/paeon-dieci-giorni-di-reperibilita-cosa-mi-hanno-insegnato-gli-alert-veri/), un dispositivo sconosciuto inviava circa 1 GB in un colpo solo verso uno storage il cui nome faceva pensare a XPENG. Il dispositivo sconosciuto era il mio iPhone. E alla domanda «cosa c'è dentro?» rispondevo: non lo so ancora.

Adesso lo so. L'ho chiesto, e XPENG mi ha risposto.

## Quello che vedevo

A casa mia [un Raspberry Pi riceve una copia del traffico di casa](/it/chi-usa-davvero-la-mia-fibra-copiare-il-traffico-di-casa-su-un-raspberry-pi/). Non legge il contenuto, che è cifrato. Vede chi parla con chi, quando, e quanto.

A novembre succedeva questo: quando il telefono ritrovava il Wi-Fi di casa dopo un viaggio, a volte inviava file grossi, da 30 a 360 MB ciascuno, verso uno storage di Alibaba Cloud a Francoforte. Nello stesso momento contattava i server di XPENG.

![I dieci giorni di invio, dal più piccolo al più grande: da 41 MB a 3,7 GB, 13,4 GB in tutto](/images/xpeng-app-uploads/uploads-it.png)

*I giorni sono ordinati per dimensione, non per data: la vera curva direbbe quando prendo l'auto.*

**13,4 GB in 17 giorni.** Non è telemetria. La velocità e la batteria stanno in pochi megabyte. Con queste dimensioni si pensa a dei video.

## La domanda

Avrei potuto scrivere un articolo preoccupato. Ho scritto un'e-mail.

Dentro c'erano le mie misure, quello che sapevo e quello che non sapevo. Avevo letto la loro informativa sulla privacy e la loro pagina Data Act, senza trovarci quello che vedevo. Ho aggiunto che non ero contrario al principio: se questi dati aiutano a migliorare l'auto, perché no. Poi sei domande:

1.  Quali dati, e per fare cosa?
2.  Vengono dal telefono o dall'auto?
3.  Ci sono immagini delle telecamere?
4.  Su quale base, e dove rivedere la mia scelta?
5.  Conservati per quanto tempo, dove, e chi può accedervi?
6.  Quale impostazione li controlla?

Ho anche chiesto una copia dei miei dati. La conferma di ricezione è arrivata due giorni dopo, con un grazie per il lavoro di ricerca. La risposta completa è seguita a dicembre.

## La risposta

Sei risposte, in ordine, senza frasi vuote. In breve:

*   **Sono dati di strada.** XPENG li chiama *Road Segment Data*, segmenti di strada. Servono ad addestrare e migliorare XPILOT, l'assistenza alla guida.
*   **Vengono dall'auto.** Il telefono si limita a trasportarli.
*   **Sì, possono esserci immagini e video**, ripresi dalle telecamere esterne.
*   **Sono de-identificati e cifrati nell'auto**, prima di arrivare sul telefono, e non sono legati né al numero di telaio, né all'account.
*   **È un programma a cui si partecipa per scelta**, con un interruttore sullo schermo dell'auto.

{{< dav file="upload-flow" caption="Il percorso dei dati, secondo la risposta di XPENG. Al passo 3, quello che vedo da casa: la dimensione, non il contenuto." >}}

Questo spiega anche perché lo vedevo: se l'auto passa dal telefono, e il telefono dal mio Wi-Fi, tutto finisce sulla mia fibra.

## L'impostazione che avevo dimenticato

L'interruttore si chiama «Road Segment Data Sharing» e si trova sullo schermo dell'auto, in **Settings → General → Privacy & Security**. Se è spento, questa funzione non invia più niente.

Era attivo, quindi era una mia scelta. Non me lo ricordavo: probabilmente una schermata confermata troppo in fretta, il giorno in cui si scopre un'auto nuova e si vuole soprattutto guidarla. La colpa è mia. **Sorveglio ogni pacchetto della mia rete, e non avevo riguardato le impostazioni della mia auto.**

Se avete una XPENG, andate a vedere. Non per forza per spegnerlo: per sapere.

## Quello che tengo a mente

Queste sono le risposte di XPENG. Non ho modo di verificarle: da casa vedo la dimensione e la destinazione, mai il contenuto. Due punti restano aperti.

*   **La durata.** I dati vengono cancellati regolarmente, secondo le esigenze dell'addestramento. Non c'è una cifra.
*   **Il luogo.** Sono conservati soprattutto a Francoforte. Ma possono anche essere trattati fuori dall'Europa, compresa la sede in Cina, con le clausole contrattuali previste dal GDPR e un accesso riservato ai team che addestrano i modelli.

Niente di nascosto: l'hanno scritto loro, perché l'ho chiesto. Ognuno può decidere se gli va bene.

E un'assistenza alla guida migliora con strade vere. Preferisco che me lo dicano, e poter dire sì o no.

## Bravo al supporto

Bisogna dirlo anche quando le cose vanno bene. Ho inviato una domanda tecnica, lunga, con nomi di server e megabyte. Qualcuno l'ha letta, l'ha passata ai team giusti e mi ha risposto punto per punto. Non tutti i supporti lo fanno.

La risposta conteneva anche due cose in più: una copia dei dati del mio account, in un file cifrato la cui password è arrivata a parte, e il link al portale Data Act. È lui a dare quell'export con una riga al secondo, da cui è partito tutto l'articolo di lunedì.

Avevo scritto per capire cosa usciva dalla mia auto. Me ne sono andato con il modo di recuperare i miei dati.

## Scrivere al vostro costruttore

Vale per un'auto, ma anche per una telecamera, un orologio o un robot aspirapolvere.

*   **Trovate l'indirizzo giusto.** Quello della protezione dei dati, nell'informativa sulla privacy, piuttosto che il supporto generico.
*   **Date dei fatti.** Date, volumi, una destinazione. E dite quello che non sapete.
*   **Numerate le domande.** È più difficile dimenticarne una.
*   **Citate i vostri diritti, senza minacciare.** L'[articolo 15 del GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj) per una copia dei vostri dati personali, l'articolo 4 del [Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj) per quelli che produce l'oggetto. Per il GDPR la risposta è dovuta entro un mese, prorogabile se la richiesta è complessa.
*   **Restate curiosi.** Ho chiesto per capire, non per avere ragione. Meno male: metà della risposta era nelle mie impostazioni.

E se non avete un Raspberry Pi che sorveglia la vostra rete, cominciate da qualcosa di più semplice: fate il giro delle impostazioni sulla privacy della vostra auto. Cinque minuti, da fermi.

*Articolo scritto con l'aiuto di Claude Code, a partire dalle mie misure e dal mio scambio con XPENG, che riassumo. Non ho nessun legame con XPENG, a parte la mia G6.*
