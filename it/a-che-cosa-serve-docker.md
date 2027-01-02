---
title: "A che cosa serve Docker?"
url: https://blog.mornati.net/it/a-che-cosa-serve-docker/
author: Marco Mornati
date: 2021-12-30
language: it
description: "Che cosa dà davvero Docker allo sviluppo e alla produzione: un ambiente pronto subito, la fine del «sul mio portatile funzionava», e un modo di pensare diverso dalle macchine virtuali."
tags: ["docker","software-engineering","docker-images"]
translations:
  en: https://blog.mornati.net/what-docker-is-for.md
  fr: https://blog.mornati.net/fr/a-quoi-sert-docker.md
---

# A che cosa serve Docker?

Anche nel 2021 non tutti, nell'informatica, sembrano capire la potenza dei container. Docker ne è un'implementazione, di sicuro la più nota e la più usata oggi sui portatili degli sviluppatori.

Va meglio di qualche anno fa. Ma anche quest'anno, parlando sia di sviluppo sia di produzione, mi sono accorto che non tutti capiscono perché è diventato la base di tutto.

Riprendo qualche esempio dal mio [articolo precedente](https://blog.mornati.net/it/sre-ovvero-perche-le-pratiche-it-sono-cambiate/).

## I vantaggi sul portatile dello sviluppatore

Tanto tempo fa, in una galassia lontana lontana (va bene, era solo l'Italia, ma è lontana lo stesso), passavo i primi X giorni a configurare il portatile ogni volta che cambiavo progetto. L'application server non era sempre lo stesso, il database nemmeno, né ant o maven, né il JDK 1.3 o 1.4 (sì, vi ho già detto che sono vecchio? 😅).

Il primo passo quindi era: sono un sistemista, e devo capire come installare tutti i requisiti prima ancora di iniziare a scrivere codice.

> Ah, sei su Linux? La nostra documentazione è solo per Windows, perché sei su Linux?

E a volte il progetto non funzionava nemmeno il primo giorno, perché avevo installato male qualcosa. Il `DEV-LONGSTART.md` era sempre troppo lungo, e la prima settimana di solito andava persa in cose inutili.

Docker aggiunge uno strato di astrazione sopra tutto questo. Oggi non so nemmeno come si installa la maggior parte degli strumenti che uso: PostgreSQL, un cluster Redis, RabbitMQ... Tolgo la parte da sistemista e ho finalmente un file `DEV-QUICKSTART.md`. Spiega che bisogna installare docker-engine, maven o gradle, e quale versione del JDK usare (grazie a [sdkman](https://sdkman.io/) questa parte si può anche ignorare). Poi lanciate un `docker-compose` e siete pronti a provare in locale tutto quello che avete sviluppato. Il database contiene qualche dato di base, la cache è configurata, ecc.

Si passa da `X giorni` a `X ore` (o anche meno).

Non è l'unico vantaggio, ma secondo me è il più interessante.

## I vantaggi in produzione

> Sul mio portatile funzionava

Quante volte noi sviluppatori abbiamo detto questa frase? Ed era sempre vero, ma perché? Perché l'ambiente di produzione non era mai come il portatile dello sviluppatore: Windows o Linux, il JDK di Sun o quello di IBM/Oracle, un file system che distingue le maiuscole oppure no... "Ho visto cose che voi umani non potreste immaginarvi".

Docker (o meglio `containerd`, perché oggi molti sistemi di produzione non usano più il Docker Engine) aiuta a risolvere tutti questi problemi.

Il test che uno sviluppatore lancia sul portatile, con Docker se ricordate il punto precedente, usa lo stesso binario che andrà in produzione. Quello che gira ed è testato nella CI è quello che viene messo in produzione. E se da un'altra parte funzionava, l'unica cosa che può essere sbagliata è la "configurazione del sistema di produzione"... dovrebbe essere facile da trovare.

Però dobbiamo abbandonare il modello mentale che abbiamo sempre usato. **Un container Docker NON è una macchina virtuale.** Non confrontatelo con VMware, e non chiedete mai "come faccio a salvare le cose dentro un container?".

L'**immutabilità** delle immagini Docker ci aiuta: se ha funzionato una volta, riavviando il container (o meglio, ricreandolo dall'immagine di base) deve funzionare ancora. E se non è così, dipende di sicuro dall'ambiente e non dall'immagine. Quindi, anche se si può modificare il contenuto di un container, installare nuovi pacchetti ecc., non è così che si lavora! Cambiamo modello mentale e creiamo fin dall'inizio un'immagine "pronta all'uso". Se mi servono nuovi pacchetti, creo una nuova immagine per la mia applicazione.

Non voglio entrare nei dettagli tecnici di come funziona Docker e del perché dico tutte queste cose. Ci sono tantissimi articoli (anche sul mio blog), documentazione, libri...

È importante iniziare a usare qualcosa sapendo **come funziona**: leggere, capire... e poi verificare se questa nuova tecnologia **risolve uno dei vostri problemi**. Se non lo fa, forse non vi serve. Passare dalla tecnologia A alla B solo perché la usano tutti, o per abbellire il curriculum, senza cambiare altro, non vi aiuterà davvero: non diventerete più bravi e non risolverete nessun problema. Potreste perfino aggiungerne.
