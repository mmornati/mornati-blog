---
title: "Blog Ghost sous Docker : mettre l'image au régime"
url: https://blog.mornati.net/fr/blog-ghost-docker-image-au-regime/
author: Marco Mornati
date: 2017-09-14
language: fr
description: "Comment réduire une image Docker de 1 Go pour un blog Ghost, avec une base Alpine et un build en plusieurs étapes."
tags: ["docker","ghost","alpine","multi-stage","optimisation"]
translations:
  en: https://blog.mornati.net/docker-ghost-blog-slim-down.md
  it: https://blog.mornati.net/it/ghost-su-docker-immagine-a-dieta.md
---

# Blog Ghost sous Docker : mettre l'image au régime

Une grosse image n'est pas idéale, surtout si elle contient les outils de build et de développement.

J'ai passé les deux derniers jours sur l'[image Docker de ce blog](https://github.com/mmornati/docker-ghostblog), en partant d'une idée simple :

> L'image utilisée pour le développement n'est peut-être pas la meilleure pour la production.

À la fin, une chose était claire : je n'avais pas besoin d'une image de **1 Go** juste pour faire tourner un blog Ghost.

![Image mmornati/docker-ghostblog v1.8.5 : 1,11 Go](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859983/blog/blog/docker-ghost-blog-slim-down/00-oaid9fkubxvnis2qagw5.png.png)

L'image contenait beaucoup de choses inutiles et beaucoup de couches intermédiaires.

![docker history de l'image : une trentaine de couches, dont 323 Mo et 123 Mo de paquets apt et 289 Mo pour l'installation de Ghost](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859984/blog/blog/docker-ghost-blog-slim-down/01-uzw5w5kftxcuywn2vdgg.png.png)

## Étape 1 : changer l'image de base

Avant, j'utilisais l'image [Node 6](https://github.com/nodejs/docker-node/blob/17c50cb300581280805a4183524fbf57840f3a7e/6.11/Dockerfile), très bien pour développer une application Node.js, mais pleine de choses inutiles en production.

J'ai décidé de passer à la version [alpine](https://github.com/nodejs/docker-node/blob/17c50cb300581280805a4183524fbf57840f3a7e/6.11/alpine/Dockerfile) de Node.

Quelle est la différence ? **265 Mo** contre **19 Mo** !

![Taille des images Node sur Docker Hub : 265 Mo pour 6.11.2, 87 Mo pour slim, 19 Mo pour alpine](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859984/blog/blog/docker-ghost-blog-slim-down/02-qe9i7koa9fagrdnwzgtb.png.png)

## Étape 2 : un build en plusieurs étapes

Depuis la version 17.05, Docker propose les [builds multi-stage](https://docs.docker.com/build/building/multi-stage/) : dans un même Dockerfile, vous pouvez mettre plusieurs instructions **FROM**. Chacune peut utiliser une image différente et démarre une nouvelle étape de build.

Vous pouvez ensuite copier des fichiers d'une étape à l'autre. Par exemple :

* **Étape 1** : construire l'application front à partir des sources
* **Étape 2** : construire l'application back en Java à partir des sources
* **Étape 3** : créer l'image finale avec les binaires des étapes 1 et 2

Ainsi, l'étape 1 a les paquets nécessaires pour construire et vérifier le front, l'étape 2 a les outils et bibliothèques Java... mais l'image finale, celle que vous déployez en production, n'a aucun de ces outils.

Le résultat de cette grosse refonte est dans ce [Dockerfile](https://github.com/mmornati/docker-ghostblog/blob/master/Dockerfile).

L'installation de Ghost avec GhostCLI ne marche pas correctement dans l'image Node alpine. Pour cette étape, j'ai gardé l'image Node standard, **mais ce n'est pas celle du conteneur final**.

## Étape 3 : séparer la migration

J'ai aussi décidé de séparer le script de migration de la base de données et le blog Ghost. Je n'ai utilisé ce script que deux fois jusqu'ici, alors qu'il prend beaucoup de place dans l'image du blog.

Il y a maintenant une nouvelle [image Docker](https://github.com/mmornati/docker-ghostdbmigrate) à utiliser quand une migration est nécessaire :

```bash
docker run -it --rm --name blogmigrate -e NODE_ENV=production -e DB_CURRENT_VERSION=1.0.2 -v /Users/mmornati/ghost-blog-test:/ghost-override mmornati/docker-ghostdbmigrate:v1.8.6
```

Utilisez la même version que celle du blog Ghost que vous voulez lancer !

## Résultat

![docker images : la v1.8.6 pèse 267 Mo, la v1.8.5 pesait 1,11 Go](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859985/blog/blog/docker-ghost-blog-slim-down/03-qbqcwuq7fw7uqhz3xulf.png.png)

Impressionnant, non ? :)
