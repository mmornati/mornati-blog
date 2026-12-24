---
title: "80.000 foto cifrate, ritrovate in un attimo: cosa aggiunge proton-faces davanti a Proton"
categories:
- programming
- devops
tags:
- proton
- self-hosted
- open-source
- performance
- machine-learning
- semantic-search
- privacy
- n100
date: '2027-01-12T09:00:00+01:00'
draft: false
slug: proton-photos-proton-faces-prestazioni-n100
translationKey: proton-faces-performance
cover: cover.jpg
showHero: true
keyfigure: '80.290 foto, 0,35 s per tornare al 2008'
description: "Proton tiene le mie foto cifrate, quindi non può guardarci dentro. proton-faces fa questa parte in casa, su un piccolo Intel N100. Ho cronometrato i due nello stesso browser su 80.290 foto, ho capito perché la mia applicazione era lenta (non Python: un disco rigido) e ho più che raddoppiato le probabilità di trovare subito la foto giusta cambiando modello di ricerca. I numeri, quanto costano e cosa non dicono."
summary: "Aprire la libreria, tornare al 2008, cercare una spiaggia, aprire le 13.289 foto di una persona: Proton Drive web e proton-faces, cronometrati fianco a fianco su 80.290 foto. Perché questo confronto non è una gara, come una pagina di foto è passata da 3 secondi a 62 ms senza riscrivere niente in Rust, e come la ricerca è passata da «tutte le case» a «la casa nel nostro paese». Con i 550 GB che il mio indicizzatore ha scritto per niente."
projects:
- proton-photos
---

Ad agosto raccontavo [come ho costruito proton-faces](/it/proton-faces-search-proton-photos/): una piccola applicazione self-hosted che aggiunge ricerca, volti e luoghi alla mia libreria Proton Photos. Alla fine l'indice funzionava. Restava la domanda che conta ogni giorno: **è piacevole da usare?**

Così ho tirato fuori il cronometro. Questo articolo racconta cosa ho misurato, cosa ho dovuto sistemare in casa mia e come la ricerca è migliorata molto a dicembre.

## Non è una gara

Comincio da quello che è facile leggere male. Più in basso ci sono due colonne di numeri, e una è sempre più piccola dell'altra. Questo non significa che Proton sia lento, o fatto male.

Proton Photos è **cifrato end-to-end**. I server di Proton conservano file che non possono aprire. È il motivo per cui ho messo lì le mie foto, e la conseguenza è diretta: nessun server di Proton può riconoscere un volto o una spiaggia, né preparare in anticipo una pagina di miniature. È il vostro browser che riceve dati cifrati e li decifra, foto dopo foto. L'attesa che vedete è il prezzo del lucchetto.

proton-faces si prende l'altra metà del lavoro. Gira in casa mia, con la mia sessione. Legge ogni foto una volta, conserva una piccola miniatura decifrata e un indice, e non riscrive mai niente.

```mermaid
flowchart LR
    P["Proton<br/>originali, cifrati"] -->|"sola lettura, una volta per foto"| N["Intel N100 in casa<br/>miniature + indice"]
    N -->|"pagine, volti, ricerca"| B["Browser"]
    P -.->|"foto intera, su richiesta"| N
```

La domanda quindi non è «chi programma meglio». È: **cosa si guadagna mettendo una piccola macchina propria davanti a un servizio cifrato?**

## Il film

Ne ho fatto uno breve, un minuto e mezzo, con i tempi misurati che scorrono sullo schermo. Ogni foto e ogni nome è sfocato, i numeri sono veri.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://mmornati.github.io/proton-faces/video/performance.html?embed=1&lang=en" title="Proton Drive e Proton Faces, cronometrati su 80.290 foto" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 44px);border:0;border-radius:8px;background:#050505"></iframe>
</div>

*Premete Play (con l'audio). [Aprirlo sulla sua pagina](https://mmornati.github.io/proton-faces/video/performance.html?lang=en). Solo in inglese e francese. Non è un file video: ogni immagine è [disegnata in JavaScript](/it/video-narrati-senza-file-video-canvas-javascript/).*

## I numeri

Misurati il 21 dicembre 2026, uno dopo l'altro, nello stesso Chrome sullo stesso Mac. La libreria contiene 80.290 foto su 27 anni. Solo la ricerca è del 24 dicembre: nel frattempo avevo cambiato modello, ci torno più sotto.

| | Proton Drive web | proton-faces |
|---|---:|---:|
| Aprire la libreria, prime miniature | 3,4 s | 1,4 s |
| Tornare molto indietro, fino a schermo pieno | da 4,2 a 7,1 s | 0,35 s |
| Cercare «plage» (spiaggia) | nomi dei file | circa 0,4 s, per contenuto |
| Aprire una persona (13.289 foto) | – | 0,4 s |
| Volti trovati | – | 144.840 |
| Persone raggruppate | – | 11.164 |

![A sinistra, Proton Drive mentre decifra le miniature di novembre 2023; a destra, proton-faces a dicembre 2008. Tutte le foto sono sfocate](/images/proton-faces-performance/jump.jpg)

È il salto nel tempo quello che sento di più. Scorrere una cronologia è una serie di tentativi: un po' più in là, no, prima, ecco. A cinque secondi per tentativo si lascia perdere. A un terzo di secondo si va a zonzo, e andare a zonzo è metà del piacere delle vecchie foto.

Anche la ricerca merita una precisazione. Proton Drive sa cercare, e lo fa rispettando la cifratura: il browser costruisce un indice sulla vostra macchina, poi cerca nei nomi dei file. Per un documento che si chiama `assicurazione-2026.pdf` è perfetto. Per `IMG_4032.jpg` non può esserlo.

Cosa non dicono questi numeri:

- Vengono da **una casa, una connessione, un giorno**. I vostri saranno diversi.
- proton-faces parte in vantaggio: le sue miniature sono già decifrate. Il primo passaggio sulla libreria è stato pagato una volta: circa una giornata di calcolo.
- Anche Proton va avanti. La sua [roadmap](https://proton.me/drive/roadmap) indica un caricamento più rapido delle foto sul web a maggio 2026, e il supporto di foto e album nello strumento ufficiale a riga di comando a luglio.

## Quello lento ero io

A novembre l'applicazione lenta era la mia. Avevo ridotto il numero di processi per risparmiare memoria, e la navigazione era diventata pesante. Ho chiesto a Claude Code un audit completo, con un'idea già in testa: è Python, riscriviamolo in Rust o in Go.

Le misure sul server hanno detto altro. Una pagina di 200 foto impiegava **da 1,9 a 3,5 secondi la prima volta, e 7 ms la seconda**. Un linguaggio non fa così. Un disco sì.

L'indice e le miniature stavano su un grosso disco rigido meccanico, condiviso con altre applicazioni. Contare i volti di 200 foto richiede circa 200 letture casuali, e un disco meccanico impiega più o meno 10 ms per ognuna. Ecco i miei due secondi. La macchina aveva anche un NVMe, con 323 GB liberi.

Quanto al machine learning, gira già in C++, dentro ONNX Runtime. Una riscrittura sarebbe costata mesi per guadagnare qualche millisecondo, e il disco sarebbe rimasto lì.

Cosa abbiamo fatto invece:

- spostato l'indice, le miniature e la cache dell'SDK Proton sull'NVMe, circa 6 GB;
- aggiunto una cache su disco per le foto intere già aperte;
- tenuto le miniature nel browser, che le riscaricava ogni ora perché gli indirizzi firmati cambiavano;
- dato un po' più di memoria a SQLite.

| Misurato dentro il server | Prima | Dopo |
|---|---:|---:|
| Una pagina di 200 foto | da 1,9 a 3,5 s (a freddo) | **62 ms** (mediana) |
| Una miniatura | circa 26 ms | 3 ms |
| Foto intera, prima apertura | passa da Proton | 1,6 s, sempre da Proton |
| Foto intera, aperture successive | come la prima | **8 ms** |

La prima apertura di una foto intera non è cambiata, ed è normale: l'originale sta da Proton, cifrato, e da qualche parte deve pur scendere.

## Cercare come si ricorda

Nessuno ricorda il nome di un file. Si ricorda «il cane sulla spiaggia», «l'albero di Natale nella vecchia casa», «la torta di compleanno della nonna». È questa la ricerca che volevo, e a dicembre l'ho messa davvero alla prova.

Mi ha deluso tre volte.

**Capiva solo l'inglese.** «Chien sur la plage» restituiva cose a caso. La soluzione: un codificatore di testo multilingue, addestrato a parlare la stessa «lingua» del modello di immagini. Nessuna foto da reindicizzare.

**Non conosceva casa mia.** Ho scritto «maison» pensando alla nostra. Ho avuto belle cascine, costruzioni nuove e una casa a Stoccolma. Il modello aveva ragione: sa com'è fatta una casa, non quale sia la mia. Ora quindi l'applicazione legge prima la richiesta. In «maison à» seguito dal nome del nostro paese, il paese diventa un filtro sul luogo, e il modello ordina solo le foto scattate lì. Nessuna nuova IA, meno di novanta righe di codice normale.

**Aveva spesso ragione più o meno.** Qui era il modello stesso. CLIP è del 2021, quindi l'ho confrontato con **SigLIP 2** di Google, prima su una raccolta pubblica di 3.600 foto con didascalie in francese:

| | CLIP, multilingue | SigLIP 2 |
|---|---:|---:|
| La foto giusta al primo posto, da una frase intera | 31% | **68%** |
| Foto giuste tra le prime 20, da una parola | 10 | **15** |
| Tempo per indicizzare una foto, un thread, sulla macchina di prova | 0,13 s | 0,42 s |
| Memoria del codificatore di testo | circa 0,2 GB | circa 0,6 GB |

Un benchmark pubblico non è la mia famiglia. Il secondo test è girato quindi sull'N100, su 3.000 delle mie foto e dieci ricerche. SigLIP 2 era migliore in otto. Quasi pari su «tramonto», un po' peggio su «torta di compleanno». Il caso più netto: «albero di Natale». CLIP non ne trovava nemmeno uno, SigLIP 2 trovava quasi solo quelli.

Un dettaglio che mi piace. Così com'era, il nuovo codificatore di testo occupava 1,2 GB di memoria. Comprimerlo tutto a 8 bit faceva perdere una decina di punti. Comprimere **solo la sua tabella del vocabolario** ha dimezzato la memoria, con punteggi identici.

### Il conto

Una ricerca migliore non è gratis. Ecco la fattura:

- **Circa 22 ore di calcolo**, una volta sola, per reindicizzare 80.283 foto. Il vecchio modello ha continuato a rispondere finché il nuovo non era pronto. Una foto nuova richiede circa un secondo.
- **Una ricerca più lenta.** Con CLIP, «plage» rispondeva in 0,09 s nel browser. Quando ho cronometrato di nuovo i due modelli dentro il server, su dieci ricerche, ho trovato 23 ms con CLIP e **0,34 s con SigLIP 2**. Gli 0,4 s della tabella e del film sono una stima: il tempo del server per «plage» (0,30 s), più la rete e la visualizzazione. Do volentieri un terzo di secondo per avere la foto giusta.
- **Circa 550 GB scritti su disco per niente.** In quelle 22 ore il mio indicizzatore ha riscritto i suoi file per intero ogni minuto. Se n'è accorta la mia osservabilità, non io. La versione 1.7.1 scrive un solo file, ogni quarto d'ora.

E nessun database vettoriale: confrontare una ricerca con le 80.288 foto, una per una, richiede 18 ms su questa macchina.

## Tutto questo su un N100

La macchina è un mini-PC con un Intel N100, quattro piccoli core e 16 GB di RAM, che fa girare parecchie altre cose. Il giorno in cui scrivo, per proton-faces:

| | |
|---|---:|
| Memoria, i tre container | circa 1,6 GB |
| CPU quando nessuno naviga | meno dell'1% |
| Disco, tutto compreso | 6,3 GB |
| di cui miniature | 3,0 GB |

Sei gigabyte per sfogliare e cercare in una libreria i cui originali restano da Proton. Nessuna scheda grafica, nessuna API nel cloud.

## Cosa si accetta in cambio

Mettere qualcosa davanti a un servizio cifrato sposta una parte della fiducia, e sarebbe disonesto non dirlo.

- **Le miniature sono decifrate in casa.** Anche i volti e i nomi. La cifratura da Proton non è cambiata, ma questa macchina ora va protetta come le foto stesse: aggiornamenti, disco cifrato, nessuna esposizione distratta su Internet.
- **Custodisce una sessione Proton.** L'applicazione legge e basta, ma il file di sessione è una chiave. Va trattato come tale.
- **I luoghi sono parziali.** Solo 17.463 delle mie foto hanno una posizione, recuperata dal mio vecchio export di Google. Una ricerca per luogo non può trovare una foto che non sa dove è stata scattata.
- **È una cosa in più da far girare.** Se si ferma, non si perde niente: gli originali sono da Proton.

## Esiste altrove?

Sì, ed è una buona notizia: cifratura e ricerca possono convivere, a patto che il calcolo avvenga dalla vostra parte.

- **[Ente](https://ente.com/help/photos/features/search-and-discovery/machine-learning)** è un servizio di foto cifrato end-to-end, con volti e ricerca per descrizione integrati. I modelli girano sul vostro telefono o computer, e gli indici sono sincronizzati cifrati. Non funziona nella loro versione web, per lo stesso motivo di sempre: qualcuno il calcolo deve farlo.
- **[Immich](https://docs.immich.app/features/smart-search)** è il riferimento se volete ospitare tutto voi, originali compresi. È un'altra scelta: nessun servizio cifrato dietro, il servizio siete voi. L'export di SigLIP 2 che uso viene dal loro lavoro.
- **[Un client Android non ufficiale](https://github.com/gitakoos/proton-photos)** per Proton Photos ha aggiunto a settembre i volti e la ricerca per descrizione, direttamente sul telefono.
- **[Proton Photo Hub](https://github.com/fareslassoued/proton-photo-hub)** ha un'idea molto vicina alla mia, ed è giovanissimo.

Proton potrebbe farlo un giorno sul dispositivo, come Ente? Tecnicamente sì. Non ho trovato annunci in merito, e la scelta spetta a loro. Quello che noto è che hanno lasciato la porta aperta: il loro [SDK](https://github.com/ProtonDriveApps/sdk) è pubblico, e senza di esso proton-faces non esisterebbe.

## Cosa mi porto a casa

Non ho lasciato Google Photos per trovare un Google Photos più veloce. Me ne sono andato perché le mie foto fossero mie, e Proton fa esattamente questo. Quello che mancava non può vivere sui loro server, per scelta di progetto. Può vivere a casa mia, in una scatola grande come un panino.

Proton custodisce le foto. La piccola macchina le ritrova. Insieme mi danno qualcosa che non cambierei con quello che avevo prima.

Il codice è [su GitHub](https://github.com/mmornati/proton-faces), con una modalità demo che non richiede un account Proton. SigLIP 2 è opzionale: `SEARCH_MODEL=siglip2`, e una notte di pazienza.

## Come è fatto

L'audit, le correzioni, i test di ricerca e il film sono stati fatti con Claude Code tra il 22 novembre e il 21 dicembre. È stato lui a dissuadermi da Rust, numeri alla mano, ed è stato sempre lui a scrivere l'indicizzatore che riscriveva tutto ogni minuto. Questo articolo è stato scritto a partire da quelle sessioni. Verificandolo, abbiamo visto che il tempo di ricerca del film era precedente al cambio di modello: l'abbiamo misurato di nuovo e abbiamo corretto il film.
