---
title: "Immagini Docker e chown dei file"
url: https://blog.mornati.net/it/immagini-docker-e-chown-dei-file/
author: Marco Mornati
date: 2017-11-05
language: it
description: "Come il comando chown influisce sulla dimensione di un'immagine Docker, e come evitare di sprecare spazio su disco capendo i layer e il copy-on-write."
tags: ["docker","chown","images","optimization","devops"]
translations:
  en: https://blog.mornati.net/docker-images-and-files-chown.md
  fr: https://blog.mornati.net/fr/images-docker-et-chown-des-fichiers.md
---

# Immagini Docker e chown dei file

## Introduzione

Non avevo mai pensato davvero all'impatto che il comando **chown** (che cambia il proprietario di un file) può avere sull'immagine Docker finale. Ora penso che vada evitato il più possibile, perché produce immagini più grandi del necessario.

Rivediamo insieme come funziona Docker, per capire quello che ho appena detto.

## I layer di un'immagine Docker

Come sicuramente sapete, un'immagine Docker è una pila di livelli (*layer*):

![Schema di un container basato su ubuntu:15.04: quattro layer dell'immagine in sola lettura, con sopra un sottile layer in lettura/scrittura](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859987/blog/blog/docker-images-and-files-chown/01-0_7afKkmuMtuOGywTq.jpg.jpg)

Ecco cosa dice la documentazione ufficiale di Docker (tradotta dall'inglese):

> *Un'immagine Docker è costruita a partire da una serie di layer. Ogni layer rappresenta un'istruzione del Dockerfile dell'immagine. Tutti i layer, tranne l'ultimo, sono in sola lettura. […] Ogni layer è solo un insieme di differenze rispetto al layer precedente.*

Ogni istruzione del vostro Dockerfile (e di tutte le immagini `FROM`) aggiunge un layer. Potete verificarlo con il comando **history**:

```bash
docker history mmornati/docker-ghostblog:1.16.0
```

```text
CREATED BY                                       SIZE
/bin/sh -c #(nop) CMD ["/bin/sh" "/ghost/...     0B
/bin/sh -c #(nop) VOLUME [/ghost-override]       0B
/bin/sh -c #(nop) HEALTHCHECK &{["CMD-SHE...     0B
/bin/sh -c #(nop) EXPOSE 2368                    0B
/bin/sh -c #(nop) ENV NODE_ENV=production        0B
/bin/sh -c #(nop) WORKDIR /ghost                 0B
/bin/sh -c #(nop) ENV HOME=/ghost                0B
/bin/sh -c #(nop) USER ghost                     0B
/bin/sh -c chown -R ghost:ghost /ghost && ...    108MB
/bin/sh -c #(nop) COPY dir:ec27a30893731c0...    108MB
/bin/sh -c addgroup -S -g 1276 ghost && ...      5.13kB
/bin/sh -c #(nop) LABEL maintainer=Marco ...     0B
/bin/sh -c #(nop) CMD ["node"]                   0B
/bin/sh -c apk add --no-cache --virtual .b...    3.91MB
/bin/sh -c #(nop) ENV YARN_VERSION=0.27.5        0B
/bin/sh -c addgroup -g 1000 node && ad...        45.6MB
/bin/sh -c #(nop) ENV NODE_VERSION=6.11.3        0B
/bin/sh -c #(nop) ENV NPM_CONFIG_LOGLEVEL...     0B
/bin/sh -c #(nop) CMD ["/bin/sh"]                0B
/bin/sh -c #(nop) ADD file:89e72bfc19e8162...    4.81MB
```

Nell'output si vedono la lista dei comandi e lo spazio su disco occupato da ciascuno. Il risultato va letto dal basso verso l'alto: l'ultima riga è il primo layer.

## Copy-on-write

Per gestire i file distribuiti in questi layer, Docker usa la strategia del *copy-on-write* (copia in scrittura):

> *Il copy-on-write è una strategia di condivisione e copia dei file per la massima efficienza. Se un file o una directory esiste in un layer inferiore dell'immagine e un altro layer (compreso quello scrivibile) deve leggerlo, usa semplicemente il file esistente. La prima volta che un altro layer deve modificare il file (durante la costruzione dell'immagine o l'esecuzione del container), il file viene copiato in quel layer e modificato. Questo riduce al minimo l'I/O e la dimensione di ciascuno dei layer successivi.*

In parole semplici, quando modificate un file che viene da un altro layer, Docker lo copia nel layer in cui lo state modificando. Nell'immagine finale il file è presente due volte e occupa il doppio dello spazio su disco (una volta per layer).

**E se dovete cancellare un file presente in un altro layer?** Secondo quello che abbiamo appena visto, il file è "nascosto" nel layer finale, perché l'avete cancellato, ma lo spazio su disco resta occupato, perché il file è ancora presente nel layer precedente! Per risparmiare spazio, quindi, cancellarlo è inutile.

È per questo che, per esempio, il **clean all** dei comandi seguenti è inutile se il vostro obiettivo è risparmiare spazio su disco:

```dockerfile
RUN yum -y install php
RUN yum clean all
```

Questo, invece, produce un solo layer, con il pacchetto PHP installato e la cache di yum correttamente pulita:

```dockerfile
RUN yum -y install php && yum clean all
```

## Il problema del chown

E il chown? Segue le stesse regole: per Docker, cambiare il proprietario di un file significa copiare quel file nel nuovo layer e cambiarne lì il proprietario. Ogni volta occupate più spazio su disco del necessario. Lo storico qui sopra ne contiene un esempio, preso dall'immagine che usavo per questo blog:

```text
/bin/sh -c chown -R ghost:ghost /ghost && ...    108MB
/bin/sh -c #(nop) COPY dir:ec27a30893731c0...    108MB
```

Dal basso verso l'alto, la prima riga copia una cartella nell'immagine (un layer) e la seconda cambia il proprietario dei suoi file (un altro layer). Risultato: 108 MB per la copia **+** 108 MB per il chown. **Stavo sprecando 108 MB di spazio per colpa del chown!**

## La soluzione

Per risparmiare spazio su disco bisogna sempre chiedersi **come ridurre il numero di layer**. Per il problema del chown in particolare, le versioni recenti di Docker permettono di indicare il proprietario dei file come parametro del comando `COPY` (`--chown=<user>`):

```dockerfile
COPY --from=plugin-builder --chown=node \
    /builder/cloudinary-store \
    $GHOST_INSTALL/current/core/server/adapters/storage/cloudinary-store
```

La copia e il cambio di proprietario avvengono nello stesso comando, e quindi in un solo layer.

Ecco il risultato dopo aver rivisto l'immagine di questo blog (circa 270 MB - 108 MB):

![Output di docker images: docker-ghostblog 1.16.2 occupa 164 MB, la versione 1.16.0 ne occupava 270](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859989/blog/blog/docker-images-and-files-chown/03-0_pPmGpr6TAHkvELrU.png.png)

Quando costruite immagini per la produzione, pensate allo spazio su disco e tenete presente che l'obiettivo è ridurre il numero di layer.
