---
title: "Débogueur professionnel"
url: https://blog.mornati.net/fr/debogueur-professionnel/
author: Marco Mornati
date: 2021-10-02
language: fr
description: "Comment je suis passé de développeur à « débogueur » : des missions courtes, l'enseignement et la chasse aux pannes ont façonné ma carrière."
tags: ["developpeur","debogage","code","genie-logiciel"]
translations:
  en: https://blog.mornati.net/professional-debugger.md
  it: https://blog.mornati.net/it/debugger-di-professione.md
---

# Débogueur professionnel

D'où vient cette passion, et quand a-t-elle commencé ? Je repense parfois à tout ce que j'ai fait dans ma carrière, et à ce que chaque étape a apporté à ce que je suis aujourd'hui.

## Les premières années

Dans les premières années de ma carrière, quand j'étais un « simple » développeur qui codait et apprenait toute la journée, j'ai commencé à sortir de ma zone de confort. Coder avec son équipe est « facile » (oui, je sais, pas toujours, mais c'est mon histoire et j'emploie les mots que je veux 😂). Mais enseigner à d'autres ? Partir pour de courtes missions afin d'aider à corriger des bugs ? C'est ce que j'ai fait et, croyez-moi, ce n'était pas facile pour le jeune que j'étais.

Mon entreprise de l'époque ([Bytecode](https://www.byte-code.com/), si cela intéresse quelqu'un) était partenaire de Red Hat. Grâce à cela, j'ai commencé à enseigner « tout ce qui tourne autour de Java » : surtout la formation JBoss, mais Red Hat en a d'autres dans le monde Java. Et avec les semaines de formation, j'ai commencé aussi le conseil. On peut résumer mon travail ainsi : « venez nous aider à comprendre ce que nous n'arrivons pas à comprendre ».
À l'époque, je trouvais les deux activités très stressantes : **on ne peut pas se préparer à l'inconnu**. Aujourd'hui, je sais que c'était la meilleure chose à faire pour devenir plus solide et élargir vite mes connaissances.

## Le débogueur

Les missions duraient toujours environ une semaine, avec le même déroulé :

* **Le premier matin** : une réunion technique pour connaître l'architecture, le code et le problème.
* **Le premier après-midi** : préparer le portable avec tout ce qu'il faut pour déboguer.
* Déboguer, tester, vérifier, demander... c'était ma semaine.
* **Le dernier jour** : un rapport sur la solution, quand je l'avais trouvée, ou sur une piste pour que l'entreprise corrige le bug elle-même.

Bien sûr, chaque fois, un gars avec 3 ou 4 ans d'expérience qui arrive au milieu de vétérans est mal vu. Et je pensais comme eux : qu'est-ce que j'ai à apprendre à ces gens ? Ils travaillent sur ce projet tous les jours, dans un framework qu'ils maîtrisent, et ils ont plus d'expérience que moi. Chaque fois... partout en Europe.
Ce qui m'a aidé, c'est de me dire : « ils sont compétents, c'est sûr, mais s'ils ont appelé quelqu'un de l'extérieur, c'est qu'ils n'ont pas trouvé le problème eux-mêmes ». Alors allons-y...

En quelques heures, je devais comprendre comment ils codaient le projet, comment ils configuraient les serveurs (les clouds n'étaient alors que dans le ciel 😂), comment accéder à tout, puis commencer à déboguer, lancer des tests de charge, relire le code... Un « gars avec 3 ou 4 ans d'expérience » !
Je ne me souviens pas si j'ai réussi à chaque fois, mais je suis sûr que, le plus souvent, j'ai aidé l'entreprise à corriger le problème ou à trouver une solution possible. En tout cas, ils étaient contents que j'aie pu les aider.
Moi aussi j'étais content, et surpris de voir jusqu'où je pouvais aller pour déboguer et trouver la cause profonde. Chaque fois, c'était un vrai plaisir.
Pour un développeur, c'est le même sentiment que lorsqu'on trouve la correction qu'on a cherchée toute la journée, mais 10 fois plus fort. Parce que j'étais un développeur qui devait comprendre bien plus qu'un bout de code : les réseaux, la configuration des serveurs et des JVM, les bases de données... et tout ce qui touche à des applications développées et déployées par quelqu'un d'autre.

## Aujourd'hui

Mon travail est maintenant un peu différent, mais quand l'occasion se présente, j'aide toujours à déboguer. Sans le stress d'avant, mais avec le même plaisir, et toujours un grand sourire à la fin.

Je dirige des profils techniques, la nouvelle génération de développeurs : les « Cloud Developers »... et je n'arrive pas toujours à leur faire aimer cette partie du métier. Le code, c'est cool, bien sûr : c'est ce qu'on voit et ce que nos « clients » utilisent. Mais si on n'arrive pas à le faire bien tourner en production, ou même juste à l'y déployer, tout ce qu'on a fait devient inutile.

Alors, « jeune développeur », crois-moi : la production n'est pas seulement l'affaire des administrateurs système, surtout aujourd'hui, quand tout est géré par quelqu'un à l'extérieur de l'entreprise. De la même façon que tu débogues ton code, en vérifiant « pas à pas » la valeur de chaque variable, tu peux déboguer ton infrastructure. Trouver à quelle étape un appel se bloque ; comprendre par quels composants un appel HTTP arrive à ton serveur web ; comprendre comment le serveur d'applications le traite ; l'usage de la mémoire et du CPU ; les appels à la base de données... il y a des tonnes de choses à savoir 😱😅🤩. Ne regarde pas que ton IDE... le monde peut être encore plus beau dehors.

Et quand tu reviendras à ton IDE, tu sauras. Tu sauras comment ton code va se comporter en production. Tu sauras écrire un code meilleur et plus rapide.

Crois-moi : toute l'informatique n'est qu'amour et plaisir 😎
