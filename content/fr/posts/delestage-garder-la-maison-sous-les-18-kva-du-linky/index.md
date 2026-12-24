---
title: "Délestage maison : rester sous les 18 kVA du Linky, une charge à la fois"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- linky
- load-shedding
- energy
- water-heater
- ev-charging
- automation
- ai
- prompt
date: '2026-12-08T07:00:00.000000+00:00'
lastmod: '2026-12-24T22:00:00+01:00'
draft: false
slug: delestage-garder-la-maison-sous-les-18-kva-du-linky
translationKey: load-shedding-linky
cover: cover.jpg
showHero: true
keyfigure: '3 charges, coupées une à une, rallumées dans l’ordre inverse'
description: "Deux cumulus, une pompe à chaleur, une borne de recharge, un sèche-linge : un soir d'hiver, une maison peut s'approcher de sa puissance souscrite, et le Linky coupe tout quand elle la dépasse. J'ai demandé à Home Assistant de couper avant, et de couper petit : une charge à la fois, dans un ordre fixe, puis de les rallumer une par une. Ce que j'ai mesuré, les règles, les pièges (redémarrages, autres automatisations, compteur muet), et une recette à donner à votre assistant IA pour faire la même chose chez vous."
summary: "Un délestage automatique dans Home Assistant, construit sur les relevés du Linky lui-même : un seuil sous les 18 kVA de l'abonnement, deux relevés de suite avant d'agir, une charge par étape (les cumulus d'abord, la borne en dernier), et une remise en marche dans l'ordre inverse après dix minutes calmes. Pourquoi c'est le total qui compte plus que chaque phase dans mes données, ce qui n'est jamais coupé et pourquoi, comment ça survit à vingt redémarrages par semaine, et la recette pour votre assistant."
projects:
- home-energy
---

Ma maison a un Linky triphasé et un abonnement de 18 kVA. Sur le papier, c'est beaucoup. En pratique, un soir d'hiver, la pompe à chaleur tourne, les deux cumulus démarrent leur chauffe en heures creuses, une voiture charge au garage et quelqu'un lance le sèche-linge. **Le Linky ne prévient pas : quand la maison tire plus que l'abonnement, il peut ouvrir son organe de coupure, et toute la maison s'éteint.** Congélateur, réseau, pompe à chaleur.

Je préfère ne jamais découvrir à quoi ressemble cette soirée-là.

La réponse classique, c'est un délesteur : un boîtier dans le tableau électrique qui coupe les cumulus quand la puissance monte trop. J'ai déjà tout ce qu'il lui faut. Le Linky dit à Home Assistant combien la maison consomme, et chaque grosse charge que je pourrais couper est déjà derrière un relais piloté par Home Assistant. Le délesteur est donc une automatisation.

## Ce que j'ai mesuré d'abord

Avant d'écrire la moindre règle, j'ai demandé une semaine de vrais relevés (du 22 au 29 novembre). Trois faits en sont sortis, et ils ont tout orienté.

**Le Linky est lent.** Ses relevés (puissance apparente totale, puissance et courant par phase) arrivent à peu près toutes les 60 secondes, et les trois phases sont décalées de 10 à 40 secondes. Rien de plus rapide qu'une minute n'est visible. C'est une protection lente : elle n'attrapera jamais un pic court. Elle gère la soirée où trois grosses charges se chevauchent pendant vingt minutes, pas la bouilloire.

**C'est le total qui compte, chez moi.** Le total le plus haut de la semaine : 15,5 kW. Mais certaines phases sont allées bien au-delà du tiers de l'abonnement (6 kVA) sans que rien ne se passe : une phase est restée entre 7,4 et 8,9 kVA pendant 85 minutes en pleine nuit. Le déclencheur, c'est donc le total face aux 18 kVA. Une limite par phase existe, en option, désactivée par défaut.

**Où sont les charges.** La carte des phases a été reconstituée depuis l'historique : les cumulus et la borne en monophasé partagent la même phase, le sèche-linge et le lave-linge sont sur une autre, la pompe à chaleur est sur les trois. Cette carte compte pour l'option par phase : si une seule phase dépasse, seules les charges de cette phase valent la peine d'être coupées.

## Ce qui est coupé, et ce qui ne l'est jamais

| Ordre | Charge | Puissance | Pourquoi |
|---|---|---|---|
| 1 | Cumulus du garage | ~2,4 kW | Stockage thermique : une heure d'arrêt ne change rien à la douche |
| 2 | Cumulus de la cave | ~2,9 kW | Pareil |
| 3 | Borne de recharge (en pause) | 3,3 à 10 kW | Dernier recours : elle module déjà son propre courant |

Une charge n'est candidate que si elle consomme vraiment en ce moment (son compteur au-dessus de 300 W et son interrupteur en position de marche). Couper un cumulus déjà chaud ne libère rien.

Et la liste de ce qui n'est **jamais** coupé compte tout autant :

*   **la pompe à chaleur** : c'est la charge de base, le confort en dépend, et un compresseur n'aime pas être coupé ;
*   **le sèche-linge et le lave-linge** : un cycle arrêté en plein milieu, c'est pire que le dépassement ;
*   **les prises du garage** où chargent les petites voitures : aucun interrupteur vérifié devant elles ;
*   **le sèche-serviettes** : 0,6 kW, et une autre automatisation le rallumerait de toute façon.

## Les règles

**Un seuil sous l'abonnement.** 16,5 kVA, réglable depuis le tableau de bord. Les 1,5 kVA de marge couvrent la minute pendant laquelle la maison est aveugle.

**Deux relevés, jamais un seul.** Le premier relevé au-dessus du seuil ne coupe rien : il note seulement son propre horodatage. Une charge n'est coupée que si un relevé suivant, plus récent d'au moins 30 secondes, est toujours au-dessus. L'horloge seule ne suffit jamais : un capteur qui ne se met plus à jour ne peut pas déclencher de coupure.

**Une charge par étape.** Après une coupure, au moins 90 secondes avant la suivante, pour que le relevé d'après montre l'effet de la première. Tout couper d'un coup, c'est facile. C'est aussi couper ce qui n'avait pas besoin de l'être.

**Retour dans l'ordre inverse, avec de la marge.** La dernière charge coupée est la première à revenir, et seulement quand la maison est restée sous (seuil − puissance de cette charge − 1 kVA) pendant dix minutes d'affilée. La suivante attend dix minutes de plus. Tout rallumer d'un coup, c'est exactement ce qui pourrait faire disjoncter le compteur.

**Un cumulus ne revient que s'il le doit encore.** S'il a été coupé en heures creuses et que les heures creuses sont toujours en cours, il est rallumé. Si elles se sont terminées entre-temps, il reste éteint et sa chauffe est marquée « incomplète » : le rattrapage qui existe déjà (solaire à midi, cycle de nuit) s'en chargera.

**Ne jamais se battre.** Si quelqu'un, ou une autre automatisation, rallume une charge délestée, le délesteur lâche prise : la charge est laissée tranquille pendant une heure. Si la maison dépasse toujours, il coupe la suivante de la liste.

**Plus rien à couper : prévenir un humain.** Une notification, avec le relevé et les gros consommateurs mesurés à ce moment-là, et pas de nouvelle avant 30 minutes.

**Pas de relevé, pas de décision.** Si le Linky ne répond plus, rien n'est coupé et rien n'est rallumé. Les charges déjà délestées le restent : c'est le côté sûr.

{{< dav file="load-shedding-flow" caption="Une charge à la fois, la dernière revient en premier. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

Et pour essayer les règles vous-même, sur une maison inventée :

{{< shedding >}}

## Le plus dur n'était pas la règle

La règle ci-dessus tient en quelques lignes. L'essentiel du travail était ailleurs.

**Home Assistant redémarre.** Chez moi, une vingtaine de fois par semaine (mises à jour, changements de configuration). Un délesteur qui oublie ce qu'il a coupé au redémarrage laisse un cumulus éteint jusqu'à ce que quelqu'un s'en aperçoive. L'état vit donc dans des helpers qui survivent au redémarrage : un drapeau par charge (« coupée par nous »), et l'heure de début de la période « calme ». Après un redémarrage, rien ne revient trop tôt, et rien n'est oublié.

**Les cumulus avaient déjà leurs automatisations.** Démarrage en heures creuses, prolongation solaire à midi, cycle de nuit intelligent, et un détecteur qui dit « le ballon est chaud » quand la puissance reste sous 50 W pendant cinq minutes. Un cumulus délesté consomme lui aussi moins de 50 W. Sans précaution, le délesteur aurait fait croire à la maison que les deux ballons étaient chauds. Chacune de ces automatisations a été relue, et deux d'entre elles ont reçu une condition : tant que le délesteur tient un cumulus, son silence ne veut rien dire.

**Les notifications.** Une seule notification tant que le délestage est actif, mise à jour sur place au fil des coupures et des remises en marche, et retirée quand tout est revenu. Pas de nouveau push à chaque remise en marche.

## Testé avant le premier vrai soir

Un délesteur qui se déclenche sur un vrai dépassement, ce n'est pas quelque chose que je veux découvrir en production. Le package est testé dans la même image Home Assistant que la maison, avec les relais et la borne remplacés par de faux interrupteurs, et avec les vraies automatisations des cumulus à côté. Le test envoie des relevés Linky horodatés dans le passé pour sauter les attentes, et redémarre vraiment Home Assistant au milieu d'une remise en marche.

**79 vérifications** : un seul relevé au-dessus (rien ne se passe), un dépassement qui dure (une charge par étape, dans le bon ordre), la remise en marche (la dernière d'abord, après dix minutes), le redémarrage au milieu, plus rien à couper, le Linky indisponible, la pause, quelqu'un qui rallume un cumulus à la main, et l'option par phase.

## Neuf jours en vrai

Il tourne depuis le 29 novembre. **Il n'a rien coupé.** La maison n'est jamais restée au-dessus de 16,5 kVA deux relevés de suite.

Ce n'est pas une déception, c'est à ça que ressemble une assurance. Mais ça veut aussi dire que cet article décrit des règles testées, pas encore vécues. Le premier vrai soir sera le vrai test, et le journal est prêt : chaque coupure et chaque remise en marche écrivent une ligne avec le relevé, le seuil et la raison. Je reviendrai avec les chiffres de ce soir-là.

## La recette pour votre assistant

Comme pour [mes volets de toit gelés](/fr/velux-solaires-et-gel-ne-jamais-forcer-et-le-verifier-dans-les-donnees/), je ne publie pas mon YAML. Ce sont 600 lignes pleines de mes relais, de mes phases et des automatisations de mes cumulus, et rien de tout ça n'existe chez vous. Ce qui voyage, c'est l'intention, l'ordre, les garde-fous et les cas à tester.

Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant. Elle lui demande de partir de votre compteur et de vos charges, et de vérifier ses hypothèses dans votre historique avant d'écrire quoi que ce soit.

{{< ai-prompt >}}

Deux conseils. Laissez-le mesurer d'abord : c'est la semaine d'historique qui vous dira si votre compteur coupe sur le total ou par phase, et quelles charges se chevauchent vraiment. Et restez lent : avec des relevés toutes les minutes, un délesteur qui veut aller vite ne fait que couper plus que nécessaire.

## Comment c'est fait

Le package a été écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant. La session a commencé par lire une semaine d'historique du Linky pour établir les faits ci-dessus (le rythme des relevés, le maximum de la semaine, les phases qui ont dépassé sans coupure, la phase de chaque charge), puis a proposé un plan avec ses questions. Ma part : l'ordre des charges, la liste de ce qui ne doit jamais être coupé, et le seuil. Ensuite sont venus le code et le test qui le rejoue dans la vraie image Home Assistant, et c'est là que les conflits avec les automatisations des cumulus sont apparus. Cet article a été écrit par une autre session, qui a relu le package, les tests et neuf jours de l'historique du délesteur lui-même.
