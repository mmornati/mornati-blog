---
title: "Ghost su Docker: l'immagine a dieta"
url: https://blog.mornati.net/it/ghost-su-docker-immagine-a-dieta/
author: Marco Mornati
date: 2017-09-14
language: it
description: "Come ridurre un'immagine Docker da 1 GB per un blog Ghost, con una base Alpine e una build in più fasi."
tags: ["docker","ghost","alpine","multi-stage","optimization"]
translations:
  en: https://blog.mornati.net/docker-ghost-blog-slim-down.md
  fr: https://blog.mornati.net/fr/blog-ghost-docker-image-au-regime.md
---

# Ghost su Docker: l'immagine a dieta

Un'immagine grande non è l'ideale, soprattutto se contiene gli strumenti di build e di sviluppo.

Ho passato gli ultimi due giorni sull'[immagine Docker di questo blog](https://github.com/mmornati/docker-ghostblog), partendo da un'idea semplice:

> L'immagine usata per lo sviluppo forse non è la migliore per la produzione.

Alla fine una cosa era chiara: non mi serviva un'immagine da **1 GB** solo per far girare un blog Ghost.

![Immagine mmornati/docker-ghostblog v1.8.5: 1,11 GB](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859983/blog/blog/docker-ghost-blog-slim-down/00-oaid9fkubxvnis2qagw5.png.png)

L'immagine conteneva molte cose inutili e molti layer intermedi.

![docker history dell'immagine: una trentina di layer, tra cui 323 MB e 123 MB di pacchetti apt e 289 MB per l'installazione di Ghost](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859984/blog/blog/docker-ghost-blog-slim-down/01-uzw5w5kftxcuywn2vdgg.png.png)

## Passo 1: cambiare l'immagine di base

Prima usavo l'immagine [Node 6](https://github.com/nodejs/docker-node/blob/17c50cb300581280805a4183524fbf57840f3a7e/6.11/Dockerfile), ottima per sviluppare un'applicazione Node.js, ma piena di cose che in produzione non servono.

Ho deciso di passare alla versione [alpine](https://github.com/nodejs/docker-node/blob/17c50cb300581280805a4183524fbf57840f3a7e/6.11/alpine/Dockerfile) di Node.

Qual è la differenza? **265 MB** contro **19 MB**!

![Dimensione delle immagini Node su Docker Hub: 265 MB per 6.11.2, 87 MB per slim, 19 MB per alpine](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859984/blog/blog/docker-ghost-blog-slim-down/02-qe9i7koa9fagrdnwzgtb.png.png)

## Passo 2: una build in più fasi

Dalla versione 17.05 Docker offre le [build multi-stage](https://docs.docker.com/build/building/multi-stage/): nello stesso Dockerfile potete mettere più istruzioni **FROM**. Ognuna può usare un'immagine diversa e avvia una nuova fase di build.

Poi potete copiare i file da una fase all'altra. Per esempio:

* **Fase 1**: compilare l'applicazione front dai sorgenti
* **Fase 2**: compilare l'applicazione back in Java dai sorgenti
* **Fase 3**: creare l'immagine finale con i binari delle fasi 1 e 2

Così la fase 1 ha i pacchetti per compilare e controllare il front, la fase 2 ha gli strumenti e le librerie Java... ma l'immagine finale, quella che mettete in produzione, non ha nessuno di questi strumenti.

Il risultato di questo grosso lavoro è in questo [Dockerfile](https://github.com/mmornati/docker-ghostblog/blob/master/Dockerfile).

L'installazione di Ghost con GhostCLI non funziona bene nell'immagine Node alpine. Per questa fase ho tenuto l'immagine Node standard, **ma non è quella del container finale**.

## Passo 3: separare la migrazione

Ho anche deciso di separare lo script di migrazione del database dal blog Ghost. Finora l'ho usato solo due volte, ma occupa molto spazio nell'immagine del blog.

Adesso c'è una nuova [immagine Docker](https://github.com/mmornati/docker-ghostdbmigrate) da usare quando serve una migrazione:

```bash
docker run -it --rm --name blogmigrate -e NODE_ENV=production -e DB_CURRENT_VERSION=1.0.2 -v /Users/mmornati/ghost-blog-test:/ghost-override mmornati/docker-ghostdbmigrate:v1.8.6
```

Usate la stessa versione del blog Ghost che volete avviare!

## Risultato

![docker images: la v1.8.6 pesa 267 MB, la v1.8.5 pesava 1,11 GB](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859985/blog/blog/docker-ghost-blog-slim-down/03-qbqcwuq7fw7uqhz3xulf.png.png)

Impressionante, vero? :)
