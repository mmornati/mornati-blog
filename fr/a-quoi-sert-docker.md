---
title: "À quoi sert Docker ?"
url: https://blog.mornati.net/fr/a-quoi-sert-docker/
author: Marco Mornati
date: 2021-12-30
language: fr
description: "Ce que Docker apporte vraiment au développement et à la production : un environnement prêt tout de suite, la fin du « ça marchait sur mon portable », et une autre façon de penser que les machines virtuelles."
tags: ["docker","genie-logiciel","docker-images"]
translations:
  en: https://blog.mornati.net/what-docker-is-for.md
  it: https://blog.mornati.net/it/a-che-cosa-serve-docker.md
---

# À quoi sert Docker ?

Même en 2021, tout le monde dans l'informatique ne semble pas comprendre la puissance des conteneurs. Docker en est une implémentation, sans doute la plus connue et la plus utilisée sur les portables des développeurs aujourd'hui.

C'est mieux qu'il y a quelques années. Mais cette année encore, en discutant de développement comme de production, j'ai vu que tout le monde ne comprend pas pourquoi c'est devenu la base de tout.

Je reprends quelques exemples de mon [article précédent](https://blog.mornati.net/fr/sre-ou-pourquoi-les-pratiques-it-ont-change/).

## Les avantages sur le portable du développeur

Il y a longtemps, dans une galaxie lointaine (d'accord, c'était seulement en Italie, mais c'est loin quand même), je passais les X premiers jours à configurer mon portable à chaque changement de projet. Le serveur d'applications n'était pas toujours le même, la base de données non plus, ni ant ou maven, ni le JDK 1.3 ou 1.4 (oui, je vous ai déjà dit que je suis vieux ? 😅).

La première étape était donc : je suis administrateur système, et je dois comprendre comment installer tous les prérequis avant même de commencer à coder.

> Ah, tu es sous Linux ? Notre documentation est faite pour Windows, pourquoi tu es sous Linux ?

Et parfois, le projet ne marchait même pas le premier jour, parce que j'avais mal installé quelque chose. Le `DEV-LONGSTART.md` était toujours trop long, et la première semaine se perdait en général dans des choses inutiles.

Docker ajoute une couche d'abstraction au-dessus de tout ça. Aujourd'hui, je ne sais même plus comment installer la plupart des outils que j'utilise : PostgreSQL, un cluster Redis, RabbitMQ... J'enlève la partie administration système et j'ai enfin un fichier `DEV-QUICKSTART.md`. Il explique qu'il faut installer docker-engine, maven ou gradle, et quelle version du JDK utiliser (grâce à [sdkman](https://sdkman.io/), on peut même ignorer cette partie). Ensuite, vous lancez un `docker-compose` et vous pouvez tester en local tout ce que vous avez développé. La base contient quelques données de départ, le cache est configuré, etc.

Vous passez de `X jours` à `X heures` (ou même moins).

Ce n'est pas le seul avantage, mais c'est à mon avis le plus intéressant.

## Les avantages en production

> Ça marchait sur mon portable

Combien de fois avons-nous dit cette phrase, nous les développeurs ? Et c'était toujours vrai, mais pourquoi ? Parce que l'environnement de production n'était jamais comme le portable du développeur : Windows ou Linux, le JDK de Sun ou celui d'IBM/Oracle, un système de fichiers sensible à la casse ou non... « J'ai vu tant de choses que vous ne croiriez pas ».

Docker (ou plutôt `containerd`, car aujourd'hui beaucoup de systèmes de production n'utilisent plus le Docker Engine) aide à régler tous ces problèmes.

Le test qu'un développeur lance sur son portable, avec Docker si vous vous souvenez du point précédent, utilise le même binaire que la production. Ce qui tourne et est testé dans la CI est ce qui est déployé en production. Et si ça marchait ailleurs, la seule chose qui peut poser problème est la « configuration du système de production »... ça devrait être facile à déboguer.

Mais il faut quitter le modèle mental que nous avons toujours utilisé. **Un conteneur Docker n'est PAS une machine virtuelle.** Ne le comparez pas à VMware, et ne demandez jamais « comment je garde des choses dans un conteneur ? ».

L'**immutabilité** des images Docker nous aide : si ça a marché une fois, redémarrer le conteneur (ou mieux, le recréer à partir de l'image de base) doit marcher encore. Et si ce n'est pas le cas, cela vient sûrement de l'environnement et pas de l'image. Donc, même si on peut modifier le contenu d'un conteneur, installer de nouveaux paquets, etc., ce n'est pas comme ça qu'il faut travailler ! Changeons de modèle mental et créons dès le départ une image « prête à partir ». S'il me faut de nouveaux paquets, je crée une nouvelle image pour mon application.

Je ne veux pas entrer dans les détails techniques de Docker, ni dans les raisons de tout ce que je dis. Il y a des tonnes d'articles (même sur mon blog), de documentation, de livres...

Il est important de commencer à utiliser quelque chose en sachant **comment ça marche** : lire, comprendre... puis vérifier si cette nouvelle technologie **règle un de vos problèmes**. Si ce n'est pas le cas, vous n'en avez peut-être pas besoin. Passer de la techno A à la techno B juste parce que tout le monde l'utilise, ou pour embellir son CV, sans rien changer d'autre, ne vous aidera pas vraiment : vous ne deviendrez pas compétent et vous ne réglerez aucun problème. Vous risquez même d'en ajouter.
