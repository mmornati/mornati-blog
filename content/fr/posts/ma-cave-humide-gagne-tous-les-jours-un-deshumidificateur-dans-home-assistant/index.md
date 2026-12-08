---
title: "Ma cave humide gagne tous les jours : un déshumidificateur, le surplus solaire et la nuit en heures creuses"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- humidity
- dehumidifier
- solar
- off-peak
- automation
- ai
- prompt
date: '2026-12-11T07:00:00.000000+00:00'
draft: false
slug: ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant
translationKey: cellar-dehumidifier
cover: cover.jpg
showHero: true
keyfigure: '−4 points chaque nuit, revenus dans l’après-midi'
description: "Ma cave tourne autour de 90 % d'humidité relative toute l'année. Un petit déshumidificateur sur une prise connectée devait tourner sur le surplus solaire, et en hiver il n'y a presque pas de surplus, donc il ne tournait presque jamais. Je lui ai donné une seconde vie la nuit en heures creuses, avec des garde-fous pour un appareil qui s'arrête tout seul et un redémarrage raté. Une semaine plus tard, les données sont claires : il enlève quatre points chaque nuit, et la cave les reprend dans l'après-midi. Pourquoi je le publie quand même, et une recette pour votre assistant IA."
summary: "Deux déclencheurs pour un déshumidificateur : un indicateur de surplus solaire avec hystérésis (300 W injectés pendant 5 minutes pour s'allumer, 300 W soutirés pendant 10 minutes pour s'éteindre), et un cycle de nuit en heures creuses, jusqu'à quatre heures, quand la cave dépasse 85 %. Arrêt à la fin des heures creuses, à la durée maximale, à l'objectif atteint, ou quand la prise ne consomme plus rien (l'appareil s'est arrêté tout seul). Une semaine de données heure par heure : de 92 % à 88 % chaque nuit, de retour à 91,5 % dans l'après-midi, pour environ 0,7 kWh par nuit. Ce que ça dit de la cave."
projects:
- home-energy
---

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

{{< dav file="cellar-dehumidifier-flow" caption="Deux déclencheurs, une prise, et quatre façons de s'arrêter. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

## Une semaine de données

Le cycle de nuit a démarré dans la nuit du 29 au 30 novembre. Depuis, il a tourné **chaque nuit, de 1 h 24 à 5 h 24** : quatre heures, le maximum. Il n'a jamais atteint son objectif de 80 %, et il ne s'est jamais arrêté tout seul.

Voici deux journées typiques, heure par heure :

{{< chart >}}
type: 'line',
data: {
  labels: ["4 déc. 00h", "4 déc. 01h", "4 déc. 02h", "4 déc. 03h", "4 déc. 04h", "4 déc. 05h", "4 déc. 06h", "4 déc. 07h", "4 déc. 08h", "4 déc. 09h", "4 déc. 10h", "4 déc. 11h", "4 déc. 12h", "4 déc. 13h", "4 déc. 14h", "4 déc. 15h", "4 déc. 16h", "4 déc. 17h", "4 déc. 18h", "4 déc. 19h", "4 déc. 20h", "4 déc. 21h", "4 déc. 22h", "4 déc. 23h", "5 déc. 00h", "5 déc. 01h", "5 déc. 02h", "5 déc. 03h", "5 déc. 04h", "5 déc. 05h", "5 déc. 06h", "5 déc. 07h", "5 déc. 08h", "5 déc. 09h", "5 déc. 10h", "5 déc. 11h", "5 déc. 12h", "5 déc. 13h", "5 déc. 14h", "5 déc. 15h", "5 déc. 16h", "5 déc. 17h", "5 déc. 18h", "5 déc. 19h", "5 déc. 20h", "5 déc. 21h", "5 déc. 22h", "5 déc. 23h"],
  datasets: [
    { label: "Humidité de la cave (%)", data: [92.2, 91.9, 90.0, 89.1, 88.4, 88.0, 89.4, 90.1, 90.5, 90.9, 90.9, 89.4, 90.4, 90.3, 90.8, 91.3, 91.5, 91.7, 91.8, 91.8, 91.9, 91.9, 91.9, 92.0, 92.0, 91.7, 89.9, 88.9, 88.1, 87.8, 89.0, 89.8, 90.2, 90.5, 90.8, 91.0, 91.2, 91.3, 91.5, 91.5, 91.5, 91.5, 91.5, 91.5, 91.5, 91.6, 91.7, 91.7], borderColor: '#2b46d6', backgroundColor: '#2b46d6', pointRadius: 0, borderWidth: 2, tension: 0.3 },
    { label: "Cycle de nuit en marche", data: [null, 86, 86, 86, 86, 86, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 86, 86, 86, 86, 86, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], borderColor: '#e4002b', backgroundColor: '#e4002b', pointRadius: 0, borderWidth: 6 }
  ]
},
options: {
  scales: { x: { ticks: { maxTicksLimit: 12 } }, y: { suggestedMin: 85, suggestedMax: 93 } },
  plugins: { legend: { labels: { usePointStyle: true } } }
}
{{< /chart >}}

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

{{< ai-prompt >}}

Deux conseils. Regardez la courbe heure par heure, pas la moyenne du jour : la moyenne cache à la fois l'effet et la remontée. Et si l'humidité revient en quelques heures chaque jour, arrêtez d'acheter des machines plus grosses et allez chercher l'eau.

## Comment c'est fait

Le cycle de nuit a été écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant : le package, le filet de sécurité et le test de rejeu, en laissant l'automatisation d'été telle quelle. Cet article a été écrit par une autre session, qui a relu une semaine d'humidité heure par heure et l'énergie de la prise pour sortir les chiffres ci-dessus. Ma part : la cave elle-même, et la liste de ce qu'il faut réparer ensuite.
