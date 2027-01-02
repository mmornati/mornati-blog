---
title: "Images Docker et chown des fichiers"
url: https://blog.mornati.net/fr/images-docker-et-chown-des-fichiers/
author: Marco Mornati
date: 2017-11-05
language: fr
description: "Comment la commande chown influence la taille d'une image Docker, et comment éviter de gaspiller de l'espace disque en comprenant les couches et le copy-on-write."
tags: ["docker","chown","images","optimization","devops"]
translations:
  en: https://blog.mornati.net/docker-images-and-files-chown.md
  it: https://blog.mornati.net/it/immagini-docker-e-chown-dei-file.md
---

# Images Docker et chown des fichiers

## Introduction

Je n'avais jamais vraiment réfléchi à l'impact que la commande **chown** (qui change le propriétaire d'un fichier) peut avoir sur l'image Docker finale. Je pense maintenant qu'il faut l'éviter autant que possible, parce qu'elle produit des images plus grosses que nécessaire.

Revoyons ensemble comment fonctionne Docker, pour comprendre ce que je viens de dire.

## Les couches d'une image Docker

Comme vous le savez sûrement, une image Docker est un empilement de couches (*layers*) :

![Schéma d'un conteneur basé sur ubuntu:15.04 : quatre couches d'image en lecture seule, avec une fine couche en lecture/écriture au-dessus](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859987/blog/blog/docker-images-and-files-chown/01-0_7afKkmuMtuOGywTq.jpg.jpg)

Voici ce que dit la documentation officielle de Docker (traduit de l'anglais) :

> *Une image Docker est construite à partir d'une série de couches. Chaque couche représente une instruction du Dockerfile de l'image. Toutes les couches, sauf la toute dernière, sont en lecture seule. […] Chaque couche n'est qu'un ensemble de différences par rapport à la couche précédente.*

Chaque instruction de votre Dockerfile (et de toutes les images `FROM`) ajoute une couche. Vous pouvez le vérifier avec la commande **history** :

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

On y voit la liste des commandes et l'espace disque pris par chacune. Le résultat se lit de bas en haut : la dernière ligne est la première couche.

## Copy-on-write

Pour gérer les fichiers répartis dans ces couches, Docker utilise la stratégie du *copy-on-write* (copie à l'écriture) :

> *Le copy-on-write est une stratégie de partage et de copie des fichiers pour une efficacité maximale. Si un fichier ou un répertoire existe dans une couche inférieure de l'image et qu'une autre couche (y compris celle en écriture) a besoin de le lire, elle utilise simplement le fichier existant. La première fois qu'une autre couche doit modifier le fichier (à la construction de l'image ou à l'exécution du conteneur), il est copié dans cette couche puis modifié. Cela réduit les entrées/sorties et la taille de chacune des couches suivantes.*

En clair, quand vous modifiez un fichier qui vient d'une autre couche, Docker le copie dans la couche où vous le modifiez. Dans l'image finale, le fichier est présent deux fois et prend deux fois l'espace disque (une fois par couche).

**Et si vous devez supprimer un fichier présent dans une autre couche ?** D'après ce qu'on vient de voir, le fichier est « caché » dans la couche finale, puisque vous l'avez supprimé, mais l'espace disque reste occupé, parce que le fichier est toujours présent dans la couche précédente ! Pour gagner de la place, le supprimer ne sert donc à rien.

C'est pour cela que, par exemple, le **clean all** des commandes suivantes est inutile si votre but est d'économiser de l'espace disque :

```dockerfile
RUN yum -y install php
RUN yum clean all
```

Celle-ci, au contraire, produit une seule couche, avec le paquet PHP installé et le cache de yum bien nettoyé :

```dockerfile
RUN yum -y install php && yum clean all
```

## Le problème du chown

Et le chown ? Il suit les mêmes règles : pour Docker, changer le propriétaire d'un fichier revient à copier ce fichier dans la nouvelle couche et à y changer son propriétaire. À chaque fois, vous prenez plus d'espace disque que nécessaire. L'historique ci-dessus en contient un exemple, tiré de l'image que j'utilisais pour ce blog :

```text
/bin/sh -c chown -R ghost:ghost /ghost && ...    108MB
/bin/sh -c #(nop) COPY dir:ec27a30893731c0...    108MB
```

De bas en haut, la première ligne copie un dossier dans l'image (une couche) et la seconde change le propriétaire de ses fichiers (une autre couche). Résultat : 108 Mo pour la copie **+** 108 Mo pour le chown. **Je gaspillais 108 Mo à cause du chown !**

## La solution

Pour économiser de l'espace disque, il faut toujours se demander **comment réduire le nombre de couches**. Pour le problème du chown en particulier, les versions récentes de Docker permettent d'indiquer le propriétaire des fichiers en paramètre de la commande `COPY` (`--chown=<user>`) :

```dockerfile
COPY --from=plugin-builder --chown=node \
    /builder/cloudinary-store \
    $GHOST_INSTALL/current/core/server/adapters/storage/cloudinary-store
```

La copie et le changement de propriétaire se font dans la même commande, et donc dans une seule couche.

Voici le résultat après avoir retravaillé l'image de ce blog (environ 270 Mo - 108 Mo) :

![Sortie de docker images : docker-ghostblog 1.16.2 fait 164 Mo, la version 1.16.0 en faisait 270](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859989/blog/blog/docker-images-and-files-chown/03-0_pPmGpr6TAHkvELrU.png.png)

Quand vous construisez des images pour la production, pensez à l'espace disque et gardez en tête que le but est de réduire le nombre de couches.
