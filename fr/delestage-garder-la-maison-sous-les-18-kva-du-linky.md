---
title: "Délestage maison : rester sous les 18 kVA du Linky, une charge à la fois"
url: https://blog.mornati.net/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/
author: Marco Mornati
date: 2026-12-08
updated: 2026-12-24
language: fr
description: "Deux cumulus, une pompe à chaleur, une borne de recharge, un sèche-linge : un soir d'hiver, une maison peut s'approcher de sa puissance souscrite, et le Linky coupe tout quand elle la dépasse. J'ai demandé à Home Assistant de couper avant, et de couper petit : une charge à la fois, dans un ordre fixe, puis de les rallumer une par une. Ce que j'ai mesuré, les règles, les pièges (redémarrages, autres automatisations, compteur muet), et une recette à donner à votre assistant IA pour faire la même chose chez vous."
tags: ["home-assistant","linky","load-shedding","energy","water-heater","ev-charging","automation","ai","prompt"]
translations:
  en: https://blog.mornati.net/load-shedding-keep-the-house-under-the-linky-limit.md
  it: https://blog.mornati.net/it/distacco-carichi-restare-sotto-i-18-kva-del-linky.md
---

# Délestage maison : rester sous les 18 kVA du Linky, une charge à la fois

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

![Une charge à la fois, la dernière revient en premier. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape.](https://blog.mornati.net/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/load-shedding-flow.svg)

Et pour essayer les règles vous-même, sur une maison inventée :

*Partie interactive, sur la page web : https://blog.mornati.net/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/*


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

Comme pour [mes volets de toit gelés](https://blog.mornati.net/fr/velux-solaires-et-gel-ne-jamais-forcer-et-le-verifier-dans-les-donnees/), je ne publie pas mon YAML. Ce sont 600 lignes pleines de mes relais, de mes phases et des automatisations de mes cumulus, et rien de tout ça n'existe chez vous. Ce qui voyage, c'est l'intention, l'ordre, les garde-fous et les cas à tester.

Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant. Elle lui demande de partir de votre compteur et de vos charges, et de vérifier ses hypothèses dans votre historique avant d'écrire quoi que ce soit.

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : délestage automatique sous la puissance souscrite du compteur (Home Assistant)
Source : https://blog.mornati.net/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/

Tu vas m'aider à construire cette automatisation dans MON Home Assistant. Ne copie pas le code de quelqu'un d'autre : pars de mon compteur et de mes appareils.

AVANT D'ÉCRIRE QUOI QUE CE SOIT
1. Trouve les relevés de mon compteur : puissance apparente totale (VA) et, si elles existent, puissance et courant par phase. Dis-moi à quel rythme chacun se met vraiment à jour (regarde l'historique, pas la documentation).
2. Trouve ma puissance souscrite (kVA) et si mon installation est en monophasé ou en triphasé.
3. Liste les grosses charges que je peux piloter depuis Home Assistant (cumulus, borne de recharge, radiateurs...) : l'interrupteur qui commande chacune, son compteur de puissance, sa puissance habituelle et la phase sur laquelle elle est (déduis-la de l'historique : quelle phase monte quand la charge démarre).
4. Liste les automatisations qui allument ou éteignent déjà ces charges (heures creuses, surplus solaire, détecteurs « ballon chaud »...).
5. Lis au moins une semaine d'historique : maximum du total, maximum par phase, et si une phase a déjà dépassé (puissance souscrite / 3) sans que le compteur coupe.
6. Pose-moi les questions utiles, puis attends mes réponses : l'ordre des charges, ce qui ne doit JAMAIS être coupé, le seuil, comment je veux être prévenu.
Si tu n'as pas accès à mon Home Assistant, demande-moi ces informations au lieu de les supposer.

CE QUE JE VEUX
A. Un seuil sous la puissance souscrite (commence à 1,5 kVA en dessous), réglable depuis un helper.
B. Dépassement = le total au-dessus du seuil. En option : une limite de courant par phase, désactivée par défaut.
C. Deux relevés, jamais un seul : le premier relevé au-dessus enregistre son propre horodatage (le last_reported du capteur, pas now()). Une charge n'est coupée que sur un relevé suivant, plus récent d'au moins 30 s, toujours au-dessus.
D. Une charge par étape, dans un ordre fixe (le stockage thermique d'abord, la voiture en dernier), au moins 90 s entre deux coupures. Une charge n'est candidate que si elle consomme maintenant (compteur > 300 W et interrupteur en position de marche). Si une seule phase dépasse, seules les charges de cette phase sont candidates.
E. Remise en marche dans l'ordre inverse (dernière coupée, première rallumée), une à la fois, quand le total est resté sous (seuil - puissance de cette charge - 1 kVA) pendant 10 minutes d'affilée. Le relevé doit dater de moins de 3 minutes.
F. Un cumulus n'est rallumé que si le cycle qui l'avait allumé le ferait encore tourner maintenant (heures creuses toujours en cours, chauffe solaire toujours active). Sinon il reste éteint et sa chauffe est marquée incomplète pour le rattrapage existant.
G. Une seule notification tant que le délestage est actif, mise à jour sur place, retirée quand tout est revenu. S'il ne reste rien à couper et que ça dépasse toujours : une alerte avec le relevé et les gros consommateurs, au plus toutes les 30 minutes.
H. Une ligne de journal pour chaque coupure et chaque remise en marche : charge, puissance, relevé, seuil, raison.

GARDE-FOUS (non négociables)
- Relevé du compteur indisponible ou pas un nombre : ne rien couper, ne rien rallumer. Les charges déjà coupées le restent.
- L'état (« coupée par le délestage », le début de la période calme) vit dans des helpers qui survivent au redémarrage. Après un redémarrage, rien ne revient trop tôt et rien n'est oublié. Au démarrage, une marque de dépassement de plus de 3 minutes est abandonnée.
- Ne jamais se battre : si une personne ou une autre automatisation rallume une charge coupée, efface son drapeau et laisse-la tranquille pendant une heure.
- Vérifie chaque automatisation existante de ces charges : une charge coupée ne doit pas être prise pour une charge qui a terminé (un cumulus à moins de 50 W parce qu'il est coupé n'est PAS un ballon chaud).
- Un interrupteur de pause : tant qu'il est activé, rien de nouveau n'est coupé ; ce qui est déjà coupé revient selon la règle normale, jamais tout d'un coup.
- Ne jamais couper : la pompe à chaleur, un lave-linge ou un sèche-linge en plein cycle, une charge sans interrupteur vérifié.

CAS DE TEST (faits réels, novembre 2026, triphasé 18 kVA)
1. Un relevé à 16,8 kVA, le suivant à 15,9 kVA -> rien n'est coupé.
2. 17,1 kVA sur deux relevés à 60 s d'écart, les deux cumulus en marche -> le premier cumulus de la liste est coupé, et lui seul.
3. Toujours au-dessus 90 s plus tard -> le second cumulus est coupé. Toujours au-dessus ensuite -> la borne est mise en pause.
4. Total à 12,4 kVA pendant 10 minutes, dernière charge coupée = un cumulus de 2,9 kW, seuil 16,5 -> il revient (12,4 < 16,5 - 2,9 - 1 = 12,6). L'autre attend 10 minutes de plus.
5. Home Assistant redémarre 4 minutes après le début de ces 10 minutes -> rien ne revient trop tôt, et le décompte n'est pas perdu.
6. Un cumulus coupé à 23 h en heures creuses, les heures creuses finissent à 6 h 30 avant la remise en marche -> il reste éteint, marqué incomplet.
7. Quelqu'un rallume à la main un cumulus coupé -> le délestage lâche prise pendant une heure et coupe la charge suivante si ça dépasse toujours.
8. Le compteur devient indisponible pendant que deux charges sont coupées -> rien ne change jusqu'à son retour.
9. Une phase entre 7,4 et 8,9 kVA pendant 85 minutes, total sous la puissance souscrite, aucune coupure du compteur -> rien à faire (dans mes données, le compteur coupe sur le total). Vérifie-le dans TON historique avant de t'appuyer dessus.

MÉTHODE
Donne-moi d'abord un plan court et tes questions. Ensuite écris l'automatisation avec mes entités et explique chaque seuil. Commence par un mode à blanc : les mêmes règles, mais seulement des lignes de journal (« couperait X »), pendant une semaine. Puis montre-moi comment la tester avec de faux relevés (horodatages dans le passé pour sauter les attentes, et un vrai redémarrage au milieu) avant de la laisser piloter quoi que ce soit.
~~~~~


Deux conseils. Laissez-le mesurer d'abord : c'est la semaine d'historique qui vous dira si votre compteur coupe sur le total ou par phase, et quelles charges se chevauchent vraiment. Et restez lent : avec des relevés toutes les minutes, un délesteur qui veut aller vite ne fait que couper plus que nécessaire.

## Comment c'est fait

Le package a été écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant. La session a commencé par lire une semaine d'historique du Linky pour établir les faits ci-dessus (le rythme des relevés, le maximum de la semaine, les phases qui ont dépassé sans coupure, la phase de chaque charge), puis a proposé un plan avec ses questions. Ma part : l'ordre des charges, la liste de ce qui ne doit jamais être coupé, et le seuil. Ensuite sont venus le code et le test qui le rejoue dans la vraie image Home Assistant, et c'est là que les conflits avec les automatisations des cumulus sont apparus. Cet article a été écrit par une autre session, qui a relu le package, les tests et neuf jours de l'historique du délesteur lui-même.
