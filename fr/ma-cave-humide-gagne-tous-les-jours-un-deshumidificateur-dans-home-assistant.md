---
title: "Ma cave humide gagne tous les jours : un déshumidificateur, le surplus solaire et la nuit en heures creuses"
url: https://blog.mornati.net/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant/
author: Marco Mornati
date: 2026-12-11
language: fr
description: "Ma cave tourne autour de 90 % d'humidité relative toute l'année. Un petit déshumidificateur sur une prise connectée devait tourner sur le surplus solaire, et en hiver il n'y a presque pas de surplus, donc il ne tournait presque jamais. Je lui ai donné une seconde vie la nuit en heures creuses, avec des garde-fous pour un appareil qui s'arrête tout seul et un redémarrage raté. Une semaine plus tard, les données sont claires : il enlève quatre points chaque nuit, et la cave les reprend dans l'après-midi. Pourquoi je le publie quand même, et une recette pour votre assistant IA."
tags: ["home-assistant","humidity","dehumidifier","solar","off-peak","automation","ai","prompt"]
translations:
  en: https://blog.mornati.net/my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant.md
  it: https://blog.mornati.net/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant.md
---

# Ma cave humide gagne tous les jours : un déshumidificateur, le surplus solaire et la nuit en heures creuses

Ma cave fait 50 à 60 m², à moitié enterrée, avec une ouverture sur le vide sanitaire qui court sous toute la maison et quelques petites fenêtres sur des puits de lumière qui récupèrent la pluie. Elle tourne autour de **90 % d'humidité relative, toute l'année**, et les outils rangés là rouillent.

Il y a un petit déshumidificateur en bas, sur une prise connectée Zigbee. Il consomme environ 217 W quand il tourne, et il n'a pas de bac à vider : son eau part directement à l'évacuation.

## L'automatisation qui ne tournait (presque) jamais

La première automatisation était la plus évidente : faire tourner le déshumidificateur avec l'électricité gratuite. Quand les panneaux solaires injectent plus que la maison ne consomme et que la cave dépasse 90 %, on l'allume ; quand le surplus s'arrête, on l'éteint.

En été, ça marche. En hiver, il n'y a presque pas de surplus, donc il **ne tourne presque jamais**. La cave est passée de 89 % en octobre à 93-94 % dans la seconde moitié de novembre.

## Un indicateur de surplus qui ne clignote pas

Avant d'arriver à l'hiver, une partie de l'automatisation d'été mérite d'être gardée, parce que beaucoup d'autres charges peuvent s'en servir : l'indicateur de surplus.

Un « injection > 0 » naïf bascule à chaque fois qu'une bouilloire démarre. L'indicateur a donc une **hystérésis**, sur la propre mesure réseau du compteur :

*   **éteint → allumé** : la maison injecte au moins 300 W pendant 5 minutes ;
*   **allumé → éteint** : la maison soutire au moins 300 W pendant 10 minutes ;
*   entre les deux (petite injection, petit soutirage), il garde son état.

Le seuil d'extinction est un soutirage, exprès : la charge qu'il allume (le déshumidificateur, 217 W) mange une partie du surplus, et ne doit pas s'éteindre elle-même en le faisant. Et un compteur qui ne répond plus rend l'indicateur indisponible, jamais « surplus » : une première version lisait une valeur morte comme 0, décidait que 0 ≥ 0, et allumait des charges.

## Le cycle de nuit

L'hiver demandait un second déclencheur. L'électricité est moins chère la nuit en heures creuses, alors le déshumidificateur tourne aussi à ce moment-là :

*   **Démarrage** au début de la plage d'heures creuses de nuit, si la cave dépasse **85 %** (réglable) et que la prise est éteinte. Si elle est déjà allumée (quelqu'un, ou l'automatisation solaire, la fait tourner), ce n'est pas la nôtre et on n'y touche pas.
*   **Arrêt** au premier de : la fin de la plage, le compteur qui quitte les heures creuses, **quatre heures** (réglable), la cave à 80 % (5 points sous le démarrage), ou **une prise qui consomme moins de 10 W pendant 10 minutes** alors qu'elle est allumée.

Ce dernier cas est un filet de sécurité. Beaucoup de déshumidificateurs s'arrêtent tout seuls quand leur bac est plein, et la prise le voit : allumée, mais elle ne consomme rien. Le mien est relié directement à l'évacuation, donc pas de bac plein possible, mais le contrôle reste, parce que le bac n'est pas la seule façon de s'arrêter : une panne, son propre interrupteur, ou une coupure de courant après laquelle il ne redémarre pas ressemblent exactement à ça vu de la prise. Une alerte, et pas de nouvel essai cette nuit-là : un déshumidificateur qui « tourne » quatre heures à 2 W est pire qu'un appareil qu'on sait éteint.

Deux garde-fous viennent de la réflexion sur les redémarrages (Home Assistant redémarre une vingtaine de fois par semaine ici) :

*   seul le cycle de nuit éteint ce qu'il a allumé, grâce à un drapeau qui survit aux redémarrages ;
*   toutes les 15 minutes et au démarrage, un filet de sécurité compare le drapeau à la fin de la plage et à la durée maximale, calculées depuis l'heure de début. Un déclencheur raté pendant un redémarrage ne peut pas laisser le déshumidificateur tourner toute la journée.

Le package est rejoué dans l'image Home Assistant de production avec une fausse prise et de faux capteurs : **48 vérifications**, dont un appareil qui cesse de consommer, un redémarrage au milieu du cycle, l'automatisation solaire qui touche la prise pendant notre cycle, et un capteur d'humidité qui disparaît.

![Deux déclencheurs, une prise, et quatre façons de s'arrêter. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape.](https://blog.mornati.net/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant/cellar-dehumidifier-flow.svg)

## Une semaine de données

Le cycle de nuit a démarré dans la nuit du 29 au 30 novembre. Depuis, il a tourné **chaque nuit, de 1 h 24 à 5 h 24** : quatre heures, le maximum. Il n'a jamais atteint son objectif de 80 %, et il ne s'est jamais arrêté tout seul.

Voici deux journées typiques, heure par heure :

| | Humidité de la cave (%) | Cycle de nuit en marche |
|---|---:|---:|
| 4 déc. 00h | 92.2 |  |
| 4 déc. 01h | 91.9 | 86 |
| 4 déc. 02h | 90 | 86 |
| 4 déc. 03h | 89.1 | 86 |
| 4 déc. 04h | 88.4 | 86 |
| 4 déc. 05h | 88 | 86 |
| 4 déc. 06h | 89.4 |  |
| 4 déc. 07h | 90.1 |  |
| 4 déc. 08h | 90.5 |  |
| 4 déc. 09h | 90.9 |  |
| 4 déc. 10h | 90.9 |  |
| 4 déc. 11h | 89.4 |  |
| 4 déc. 12h | 90.4 |  |
| 4 déc. 13h | 90.3 |  |
| 4 déc. 14h | 90.8 |  |
| 4 déc. 15h | 91.3 |  |
| 4 déc. 16h | 91.5 |  |
| 4 déc. 17h | 91.7 |  |
| 4 déc. 18h | 91.8 |  |
| 4 déc. 19h | 91.8 |  |
| 4 déc. 20h | 91.9 |  |
| 4 déc. 21h | 91.9 |  |
| 4 déc. 22h | 91.9 |  |
| 4 déc. 23h | 92 |  |
| 5 déc. 00h | 92 |  |
| 5 déc. 01h | 91.7 | 86 |
| 5 déc. 02h | 89.9 | 86 |
| 5 déc. 03h | 88.9 | 86 |
| 5 déc. 04h | 88.1 | 86 |
| 5 déc. 05h | 87.8 | 86 |
| 5 déc. 06h | 89 |  |
| 5 déc. 07h | 89.8 |  |
| 5 déc. 08h | 90.2 |  |
| 5 déc. 09h | 90.5 |  |
| 5 déc. 10h | 90.8 |  |
| 5 déc. 11h | 91 |  |
| 5 déc. 12h | 91.2 |  |
| 5 déc. 13h | 91.3 |  |
| 5 déc. 14h | 91.5 |  |
| 5 déc. 15h | 91.5 |  |
| 5 déc. 16h | 91.5 |  |
| 5 déc. 17h | 91.5 |  |
| 5 déc. 18h | 91.5 |  |
| 5 déc. 19h | 91.5 |  |
| 5 déc. 20h | 91.5 |  |
| 5 déc. 21h | 91.6 |  |
| 5 déc. 22h | 91.7 |  |
| 5 déc. 23h | 91.7 |  |


La forme est la même chaque jour :

| | |
|---|---|
| Avant le cycle (minuit) | environ 92 % |
| Fin du cycle (5 h) | environ 88 % |
| Milieu d'après-midi | de retour à 91,5 % |
| Énergie | environ 0,7 kWh par nuit, à peu près 0,11 € au prix des heures creuses |

**Le déshumidificateur gagne chaque nuit. La cave gagne chaque jour.** Huit heures après le cycle, les quatre points sont revenus.

La moyenne hebdomadaire a un peu bougé (91,2 % la semaine d'avant, 90,0 % la première semaine avec le cycle, 88,4 % le 7 décembre), mais la météo a changé aussi, et les semaines précédentes montaient et descendaient de deux points toutes seules. Je n'appellerais pas ça un résultat.

## Ce que les données disent de la cave

Cette courbe est la chose la plus utile que l'automatisation ait produite, et elle ne parle pas du déshumidificateur.

Une cave qui sèche de quatre points en quatre heures et les reprend en huit est une cave où **l'humidité entre plus vite qu'une machine de 217 W ne peut l'enlever**. Le vide sanitaire, les puits de lumière sans évacuation, les murs contre la terre : l'eau vient de quelque part, tout le temps. Un plus gros déshumidificateur déplacerait la ligne, pas la cause.

Les prochaines étapes ne sont donc pas dans Home Assistant. Ce sont une évacuation pour les puits de lumière, l'ouverture du vide sanitaire, et les murs. Le travail de Home Assistant sera de mesurer si chacune change la courbe de l'après-midi. C'est la partie que je lui confie.

## La recette pour votre assistant

Votre cave, votre déshumidificateur et votre tarif ne sont pas les miens. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant. Elle lui demande de mesurer avant et après, et de vous dire honnêtement si la machine gagne.

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : faire tourner un déshumidificateur sur le surplus solaire et la nuit en heures creuses, et mesurer s'il gagne (Home Assistant)
Source : https://blog.mornati.net/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant/

Tu vas m'aider à construire ça dans MON Home Assistant. Ne copie pas les seuils de quelqu'un d'autre : pars de ma pièce, de ma prise et de mon tarif.

AVANT D'ÉCRIRE QUOI QUE CE SOIT
1. Trouve : le ou les capteurs d'humidité de la pièce (et un second de secours, s'il existe), la prise du déshumidificateur (interrupteur, puissance, énergie), ma mesure réseau (soutirage/injection, avec sa convention de signe), et comment Home Assistant connaît mes heures creuses (capteur de tarif du compteur, planning, calendrier).
2. Lis l'historique de puissance de la prise : ce qu'elle consomme quand le déshumidificateur tourne, et quand l'appareil s'est arrêté tout seul (bac plein s'il en a un, ou son propre interrupteur : la plupart ne consomment alors presque plus rien). Demande-moi s'il a un bac ou s'il est relié à une évacuation.
3. Lis au moins quatre semaines d'humidité, heure par heure : le cycle de la journée, les moyennes de la semaine, et la vitesse de remontée après chaque passage du déshumidificateur.
4. Liste les automatisations qui pilotent déjà cette prise.
5. Pose-moi les questions utiles, puis attends mes réponses : l'humidité visée, la durée maximale acceptée par nuit, comment je veux être prévenu que l'appareil s'est arrêté.
Si tu n'as pas accès à mon Home Assistant, demande-moi ces informations au lieu de les supposer.

CE QUE JE VEUX
A. Un indicateur de surplus solaire avec hystérésis, réutilisable par d'autres charges : allumé quand la maison injecte au moins 300 W pendant 5 minutes, éteint quand elle soutire au moins 300 W pendant 10 minutes, inchangé entre les deux. Seuils et délais dans des helpers. Un compteur indisponible rend l'indicateur indisponible, jamais « allumé ».
B. En journée : déshumidificateur allumé quand l'indicateur de surplus s'allume et que la pièce dépasse le seuil ; éteint quand l'indicateur s'éteint.
C. Cycle de nuit : démarrage au début de la plage d'heures creuses de nuit si la pièce dépasse le seuil (85 % pour commencer) et que la prise est éteinte. Un drapeau « cycle de nuit lancé par nous » et son heure de début, tous deux dans des helpers.
D. Arrêt au premier de : fin de la plage, tarif qui quitte les heures creuses, durée maximale (4 h pour commencer), pièce 5 points sous le seuil, ou prise allumée mais sous 10 W pendant 10 minutes (l'appareil s'est arrêté tout seul : bac plein, panne, coupure sans redémarrage ; une alerte, pas de nouvel essai cette nuit-là). Garde ce contrôle même si l'appareil est relié à une évacuation..
E. Un compteur d'énergie jour et mois pour la prise, et son coût au prix des heures creuses.
F. Un interrupteur de pause pour le cycle de nuit.

GARDE-FOUS (non négociables)
- Le cycle de nuit n'éteint que ce qu'il a allumé (son propre drapeau). Si la prise était déjà allumée, ce n'est pas la nôtre.
- Si quelqu'un, ou l'automatisation de jour, éteint la prise pendant notre cycle, efface simplement notre drapeau.
- Un filet de sécurité toutes les 15 minutes et au démarrage : notre drapeau allumé et la plage terminée (calculée depuis l'heure de début, pas depuis un déclencheur) ou la durée maximale dépassée -> arrêt. Un déclencheur raté pendant un redémarrage ne doit jamais le laisser tourner toute la journée.
- Aucune valeur d'humidité sur aucun capteur : pas de démarrage.
- L'indicateur de surplus ne doit pas s'éteindre à cause de la charge qu'il a allumée.

CAS DE TEST (faits réels, novembre-décembre 2026, un déshumidificateur de 217 W dans une cave de 50-60 m²)
1. 1 h 24, début de la plage de nuit, cave à 92 %, prise éteinte -> démarrage.
2. 5 h 24, quatre heures plus tard, cave à 88 % (objectif de 80 % non atteint) -> arrêt sur la durée maximale.
3. Prise allumée, 3 W pendant 10 minutes -> appareil arrêté : on éteint la prise, une alerte, pas de redémarrage cette nuit.
4. Home Assistant redémarre à 5 h 20 et revient à 5 h 40 -> le filet de sécurité arrête le déshumidificateur au premier contrôle.
5. Injection de 350 W pendant 4 minutes, puis la bouilloire -> pas de surplus (5 minutes non atteintes).
6. Surplus allumé, le déshumidificateur démarre et l'injection tombe à 100 W -> l'indicateur reste allumé (l'extinction demande un soutirage de 300 W pendant 10 minutes).
7. Mesure réseau indisponible -> l'indicateur est indisponible et rien n'est allumé.

MÉTHODE
Donne-moi d'abord un plan court et tes questions. Ensuite écris les automatisations avec mes entités et explique chaque seuil. Fais-le tourner une semaine, puis montre-moi la courbe d'humidité heure par heure avec les passages dessus, et dis-moi franchement : combien de points il enlève pendant un passage, et combien d'heures la pièce met à les reprendre. Si la pièce remonte dans la journée, dis-le : ça veut dire que l'humidité entre plus vite que la machine ne l'enlève.
~~~~~


Deux conseils. Regardez la courbe heure par heure, pas la moyenne du jour : la moyenne cache à la fois l'effet et la remontée. Et si l'humidité revient en quelques heures chaque jour, arrêtez d'acheter des machines plus grosses et allez chercher l'eau.

## Comment c'est fait

Le cycle de nuit a été écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant : le package, le filet de sécurité et le test de rejeu, en laissant l'automatisation d'été telle quelle. Cet article a été écrit par une autre session, qui a relu une semaine d'humidité heure par heure et l'énergie de la prise pour sortir les chiffres ci-dessus. Ma part : la cave elle-même, et la liste de ce qu'il faut réparer ensuite.
