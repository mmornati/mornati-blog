---
title: "SRE, ou pourquoi les pratiques de l'IT ont changé"
url: https://blog.mornati.net/fr/sre-ou-pourquoi-les-pratiques-it-ont-change/
author: Marco Mornati
date: 2021-12-30
language: fr
description: "Des équipes Dev et SysAdmin en silos jusqu'au DevOps et au SRE : un parcours personnel à travers les pratiques de l'IT, et pourquoi nous réinventons sans cesse notre façon de construire et de faire tourner les logiciels."
tags: ["developpement-logiciel","devops","genie-logiciel"]
translations:
  en: https://blog.mornati.net/sre-or-why-it-practices-changed.md
  it: https://blog.mornati.net/it/sre-ovvero-perche-le-pratiche-it-sono-cambiate.md
---

# SRE, ou pourquoi les pratiques de l'IT ont changé

Je suis un **vieux geek**, et je le répète tout le temps à mon équipe. Ce n'est pas que j'aime être vieux, mais je pense que cela m'aide à comprendre pourquoi on propose de nouvelles méthodes ou technologies. L'histoire nous aide à éviter les problèmes du passé, et c'est vrai aussi pour l'expérience dans l'IT.

On parle aujourd'hui de SRE (Site Reliability Engineering) dans beaucoup d'entreprises, plusieurs années après les États-Unis. Mais nous ne l'appliquons pas toujours en connaissant les bases (quel problème cherche-t-on à résoudre ?), et nous créons des intitulés de poste parce que les « nouvelles générations » les veulent.

Je vais donner quelques exemples tirés de ma carrière pour expliquer pourquoi nous introduisons le SRE (ou le DevOps avant lui). Si vous cherchez simplement un guide complet, je vous conseille [ces livres en ligne](https://sre.google/books/). J'ai lu celui-ci :

![Page du livre Site Reliability Engineering, How Google Runs Production Systems (O'Reilly)](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860139/blog/blog/sre-or-why-it-practices-changed/00-bkkoysyBX.png.png)

et c'est une lecture très intéressante.

Mais revenons à mon histoire.

## Au début, il y avait les Dev et les SysAdmin

Quand j'ai commencé ma carrière dans l'IT, la vraie, avec un salaire, c'était il y a 17 ans 😱😱. J'étais un simple développeur. Mon travail consistait à écrire du code, à le faire marcher, et c'est tout : quelqu'un d'autre s'occupait de **construire le binaire final**, et d'autres collègues de le déployer et de le faire tourner en production.

L'**IT en silos** : vous avez les meilleurs experts de chaque domaine, chacun responsable d'une seule partie de l'environnement : le dev, l'ingénieur CI, le SysAdmin. Qu'est-ce qui peut mal se passer ?

Les problèmes naissent entre les rôles. L'équipe de développement configurait ses portables avec une JVM qui n'était ni celle du build ni celle de la production (parce que c'était une JVM propriétaire, merci IBM 😠). Le serveur d'applications n'était pas le même non plus, pour la même raison et parce que les ressources du portable étaient loin de celles de la production.

Parfois, le build échouait donc, ou ne donnait pas le même résultat (combien d'entre vous ont travaillé avant l'invention des annotations Java ? Et [XDoclet](https://xdoclet.sourceforge.net/xdoclet/index.html), ça vous dit quelque chose ?). Et une fois en production, le logiciel pouvait avoir des problèmes que l'équipe SysAdmin ne savait pas corriger, parce que cela ne venait pas du serveur d'applications, mais peut-être de l'application, ou du build. Comment savoir ?

Un exemple classique, que j'ai vécu plusieurs fois : après quelques jours ou semaines, l'application plantait ou redémarrait, en général à cause de la limite de mémoire. Que pouvait faire l'équipe SysAdmin ?

* *Première étape* : ajouter de la RAM. Mais cela rend seulement le problème moins fréquent : tous les X jours, l'application plante encore et réveille l'astreinte.
* *Deuxième étape* : créer un cronjob qui redémarre l'application et « corrige » le problème. 🤩😎

Je sais que certains d'entre vous sourient, parce qu'aujourd'hui on ne penserait plus à cette solution (j'espère 😅). Mais comment l'équipe SysAdmin pouvait-elle corriger quelque chose qu'elle n'avait pas créé ? L'application était développée par l'équipe dev (et construite par celle de la CI).
Alors ? **Du monitoring.** L'équipe SysAdmin installe des outils pour récolter des données et essayer de comprendre, puis oblige l'équipe dev à lire ces données et à lui donner la solution. 🤯

## La pratique DevOps

Comme les choses ne marchaient pas bien, on a introduit quelque chose de différent pour supprimer ce no man's land entre les rôles.

> Le DevOps est un ensemble de pratiques qui réunit le développement logiciel (Dev) et l'exploitation (Ops). Il vise à raccourcir le cycle de développement et à livrer en continu un logiciel de grande qualité. Le DevOps complète le développement agile, dont viennent plusieurs de ses aspects.

*[Source, en anglais](https://en.wikipedia.org/wiki/DevOps)*

On peut le définir autrement : donner plus de pouvoir à l'équipe de développement, en rapprochant la CI et les systèmes du code et de ceux qui l'écrivent.
Mais à mon avis, cela n'a pas marché comme prévu : le DevOps est passé de pratique à intitulé de poste. Il s'est ensuite agi d'automatiser l'installation des systèmes (Ansible, Puppet...), et on a cherché toutes sortes de définitions pour quelque chose qui voulait seulement être un ensemble de pratiques, afin de régler le problème décrit au début.

Puis est venu le temps de Docker : super, on peut lancer sur le portable du dev la même chose qu'en production, et de la même façon. Plus de *ça marchait sur mon portable*. Mais passer à Docker sans avoir de vrai problème à régler a produit des choses complètement folles.

> Comment sauvegarder ce qui a changé dans ma VM Docker (😩) ?
>
> Ce n'est pas comme VMware.

Mais comme les conteneurs Docker plantaient parfois, et ne redémarraient pas tout seuls, Kubernetes est arrivé pour régler ça. *Un orchestrateur pour les gouverner tous.*
Nous sommes passés d'un système simple et d'un problème simple à quelque chose de plus complexe, sans vraiment savoir pourquoi (car pour moi, K8s règle un autre problème que celui que je décrivais).

## Le SRE pour tout réparer

Comme le DevOps avait échoué (d'une certaine façon), on a introduit quelque chose venu des États-Unis et de Google, et si ça vient de Google, ça marche sûrement mieux 😅

> Le Site Reliability Engineering (SRE) est un ensemble de principes et de pratiques qui applique des aspects du génie logiciel aux problèmes d'infrastructure et d'exploitation. Son but principal est de créer des systèmes logiciels évolutifs et très fiables. Le SRE est très proche du DevOps, et a aussi été décrit comme une implémentation particulière du DevOps.

*[Source, en anglais](https://en.wikipedia.org/wiki/Site_reliability_engineering)*

En lisant cette description, je crois que nous serons tous d'accord : c'est presque la même chose que ce que voulait faire le DevOps.

Ce qui change (un peu), c'est le regard sur l'application en production : l'important est d'avoir une application qui rend un service à nos clients et respecte les SLA définis ; de tout automatiser pour aller vite en cas de problème ; de tout observer pour pouvoir agir.

Un exemple : une API de panier qui doit répondre en moins de 20 ms, avec une disponibilité de 99,9 %. Ce sont nos SLA. L'étape suivante est de suivre les valeurs en production : c'est facile, rien qu'avec les access logs de NGINX, BigQuery et Grafana. Combien d'appels ne sont pas en *2xx*, et combien dépassent les 20 ms demandées ?

Pour information, Google fournit un outil sympa pour cela, [slo-generator](https://github.com/google/slo-generator). Nous l'utilisons sur toutes nos applications, et les résultats sont vraiment impressionnants. (*Décembre 2026 : Google a depuis archivé le projet.*)

![Tableau de bord Grafana d'un SLO : disponibilité entre 0,997 et 1, burn rate et nombre d'événements bons et mauvais, sur 1 heure et 12 heures](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860140/blog/blog/sre-or-why-it-practices-changed/01-saFEbchup.png.png)

Toute action autour de l'environnement de l'application sert à respecter votre SLA et à améliorer votre contrat.

Comprendre cela, c'est **l'essentiel** : imaginez que vous déployez une nouvelle pull request en production, et que 20 % des appels HTTP répondent alors 400 ou 500 (peu importe, mais pas 2xx). Tout le temps que cette version reste en ligne réduit votre disponibilité (et entame votre **Error Budget**). Combien de temps faudra-t-il pour corriger ?

- Pouvez-vous revenir en arrière ?
- Pouvez-vous corriger le code et mettre une nouvelle version en ligne ?

À partir de cet échec, on peut agir sur :

* La qualité du code : le processus de revue des PR, les tests de non-régression...
* L'efficacité de la CI : combien de temps dure le build ? Quelles étapes sont automatisées ? Y a-t-il une étape manuelle ?
* L'efficacité de la CD : comment l'application est-elle déployée ? Y a-t-il une étape manuelle ? Un monitoring cherche-t-il les problèmes pour revenir en arrière tout seul ?
* L'observabilité de la production

Le but du DevOps comme du SRE est l'**efficacité** de notre IT. Le time to market est important et l'automatisation y contribue, mais pour tout automatiser, il faut observer nos environnements.

Les Dev et les SysAdmin existent toujours, mais le métier a changé avec les années. Et il a changé à cause des problèmes que j'ai essayé de vous décrire. Certaines personnes ne s'occupent que d'un des deux mondes, mais chacune devrait avoir au moins un peu de visibilité sur l'autre.
Travailler dans des silos complètement isolés peut marcher, mais le plus souvent, on ne règle pas la cause profonde, parce que personne ne fait attention à ce qui se passe au milieu.
