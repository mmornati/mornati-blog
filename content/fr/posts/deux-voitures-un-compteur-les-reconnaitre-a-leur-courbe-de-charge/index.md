---
title: "Deux voitures, un compteur : les reconnaître à leur courbe de charge"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- ev-charging
- energy
- shelly
- automation
- notifications
- ai
- prompt
date: '2026-12-10T07:00:00.000000+00:00'
draft: false
slug: deux-voitures-un-compteur-les-reconnaitre-a-leur-courbe-de-charge
translationKey: garage-charging-two-cars
cover: cover.jpg
showHero: true
keyfigure: 'Sous 2 180 W c’est l’Ami, au-dessus c’est la Fiat'
description: "Deux petites voitures électriques chargent sur des prises ordinaires dans mon garage, derrière un seul compteur d'énergie. Home Assistant voit une seule courbe de puissance et doit répondre à trois questions : quelle voiture charge, combien d'énergie est allée dans chacune, et une charge s'est-elle arrêtée alors qu'elle n'aurait pas dû ? Il se trouve que chaque voiture signe sa charge. Ce que j'ai mesuré sur deux mois, les règles, les pièges du froid, et une recette à donner à votre assistant IA."
summary: "Une Citroën Ami et une Fiat 500e partagent les prises du garage et un seul canal Shelly. Leurs courbes sont assez différentes pour les distinguer trois minutes après le début d'une charge : démarrage doux et plateau autour de 2,0-2,1 kW pour l'Ami, marche immédiate à 2,3 kW pour la Fiat, environ 4,4 kW pour les deux. Ensuite : l'énergie par voiture et par mois, une alerte quand une charge est coupée, et un rappel à 20 h quand on a oublié l'Ami. Deux mois de signatures, les exceptions de l'hiver, et la recette."
projects:
- home-energy
---

Dans mon garage, deux petites voitures électriques chargent sur des prises domestiques ordinaires : une Citroën Ami et une Fiat 500e. La troisième voiture de la maison a sa propre borne, qui sait tout de ses sessions. Ces deux-là non : elles sont derrière un seul canal d'un compteur d'énergie, celui qui mesure les prises du garage.

Home Assistant voit donc **une seule courbe**. Et je voulais qu'il réponde à trois questions à partir de cette seule courbe :

1. Quelle voiture charge en ce moment ?
2. Combien d'énergie est allée dans chaque voiture, ce mois-ci ?
3. Une charge s'est-elle arrêtée alors qu'elle n'aurait pas dû ?

La troisième est celle qui compte. Une Ami qui a arrêté de charger dix minutes après avoir été branchée, c'est une Ami qui ne fera pas le trajet demain matin.

## Chaque voiture signe sa charge

Avant toute règle, j'ai demandé l'historique : toutes les charges sur ces prises du 18 septembre au 2 novembre. Deux signatures très différentes en sont sorties.

| | Citroën Ami | Fiat 500e |
|---|---|---|
| Démarrage | Doux : de 0 à 2 kW en 40 s environ | Marche immédiate |
| Plateau | 2,00 à 2,13 kW | 2,22 à 2,37 kW |
| Fin | Une descente d'environ une heure, qui finit toujours par une marche à 270-380 W pendant 10 à 20 minutes | Une courte descente d'environ 5 minutes |
| Par session | 1,5 à 4 kWh | 7 à 17 kWh |

Les deux en même temps : environ 4,4 kW, vu deux fois en 45 jours.

**La règle en découle directement.** Trois minutes après le début d'une charge (puissance au-dessus de 1 800 W pendant trois minutes), la voiture est verrouillée : sous 2 180 W c'est l'Ami, entre 2 180 et 3 200 W la Fiat, au-dessus les deux. Les valeurs verrouillées depuis laissent un écart confortable : 1 924 à 2 125 W pour l'Ami, 2 276 à 2 299 W pour la Fiat.

## L'hiver casse la belle image

Puis novembre est arrivé, et l'Ami s'est mise à faire autre chose.

Un matin froid, elle a démarré bas et elle y est restée : **860 à 907 W pendant deux heures** avant d'atteindre ses 2,1 kW habituels. Un autre jour, elle a fait un petit complément qui n'est jamais passé au-dessus de 1 800 W (1 170 W, en descente jusqu'à 328 W). Avec la première règle, ces charges n'appartenaient à personne.

La solution est venue de l'autre voiture. Dans toutes les sessions de la Fiat de fin octobre à mi-novembre, la puissance est passée directement au-dessus de 1 800 W : zéro seconde en dessous. Donc **une charge qui reste entre 300 et 1 800 W pendant cinq minutes, c'est l'Ami**. Si elle monte ensuite au niveau de la Fiat, le verrou à 1 800 W corrige la voiture en Fiat. La partie basse reste créditée à l'Ami, ce qui est juste aussi quand on branche la Fiat pendant que l'Ami finit sa queue de charge.

## L'énergie par voiture

Chaque tronçon de charge (un « segment » : de la puissance qui passe au-dessus de 300 W à son retour sous 50 W pendant deux minutes, ou au changement du mélange de voitures) est crédité à la voiture verrouillée, à partir du compteur d'énergie. Pour un tronçon « les deux », la Fiat reçoit 2,3 kW × sa durée et l'Ami le reste. Un tronçon court qui n'a jamais été verrouillé (une Ami déjà pleine, qui ne fait que sa descente) va à l'Ami. Une session se termine après 25 minutes sous 50 W, et son énergie par voiture est envoyée à ce moment-là.

Le 1er décembre, la soirée a donné : l'Ami seule, puis les deux, puis la Fiat seule, puis rien. Trois segments, deux voitures, un compteur, et chaque voiture a eu sa part.

| Novembre 2026 | Énergie |
|---|---|
| Citroën Ami | 77,9 kWh |
| Fiat 500e | 149,6 kWh |

## Une charge qui s'arrête alors qu'elle ne devrait pas

Une fin normale est lente : l'Ami passe par sa marche finale vers 300 W, et la Fiat quitte 1 500 W environ 100 secondes avant d'arriver à zéro. Une charge interrompue est une falaise : **de plus de 1 500 W à moins de 50 W**, ou sous 50 W moins de 60 secondes après avoir quitté 1 500 W. Une fenêtre de deux minutes signalerait chaque fin normale de la Fiat, donc c'est 60 secondes.

Ensuite, la règle attend **15 minutes**. Si la puissance revient (quelqu'un a rebranché la voiture), rien n'est envoyé. Sinon, une alerte. Et si la charge reprend dans l'heure qui suit, un message de suivi le dit et remplace l'alerte.

Deux détails viennent de cas réels, pas de la conception :

*   **Quelqu'un dans le garage n'est pas le signe d'un débranchement volontaire, pour l'Ami.** Les trois charges ratées de l'Ami en octobre et novembre se sont toutes arrêtées quelques minutes après le branchement, avec quelqu'un encore dans le garage. Les mouvements dans le garage sont ignorés pour l'Ami.
*   **Pour la Fiat, si.** Une charge de la Fiat qui s'arrête dans les cinq minutes qui suivent un mouvement de la porte du garage est considérée comme la voiture débranchée avant de partir. Elle reçoit une note discrète « débranchée » au lieu d'une alerte.

Et un rappel : l'Ami est chargée presque tous les jours. **À 20 h, si elle n'a pas chargé depuis midi et que rien ne charge, deux téléphones reçoivent un « elle est bien branchée ? »**. C'est le message le plus simple de tout le package.

{{< dav file="garage-charging-flow" caption="Une courbe, deux voitures, trois questions. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

## Les notifications

Chaque message remplace le précédent du même type : une charge interrompue, puis « elle a repris », c'est une notification qui change, pas deux. Les messages de l'Ami vont sur deux téléphones, ceux de la Fiat seulement à sa conductrice ou son conducteur. Priorité normale : ce ne sont pas des urgences, ce sont des choses à savoir avant d'aller se coucher.

Le package est rejoué dans la même image Home Assistant que la maison, avec le compteur d'énergie et la porte du garage simulés : **29 vérifications**, avec les vraies signatures ci-dessus (démarrage doux, marche immédiate, démarrage bas par temps froid, les deux voitures, une coupure, un rebranchement en moins de 15 minutes, une Fiat débranchée à l'ouverture de la porte).

## La recette pour votre assistant

Vos voitures ne sont pas les miennes, vos prises non plus, et les signatures ci-dessus ne valent que pour ces deux voitures chez moi. Ce qui voyage, c'est la méthode : mesurer d'abord, trouver ce que chaque voiture fait que l'autre ne fait pas, et laisser les alertes naître des vraies pannes. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant.

{{< ai-prompt >}}

Deux conseils. Ne devinez pas les seuils : ce sont deux mois d'historique qui vous donnent un écart fiable, et la première vague de froid ajoutera les exceptions. Et commencez par le rappel du soir : il n'a besoin d'aucune signature.

## Comment c'est fait

Le package a été écrit dans des sessions Claude Code sur le dépôt de ma configuration Home Assistant, en partant de deux mois d'historique de puissance des prises du garage pour mesurer les signatures, puis corrigé en novembre avec les cas de froid au fur et à mesure. Ma part : décider qui reçoit quel message, en priorité normale, et les trois charges ratées de l'Ami qui ont appris la règle du garage. La maison a aussi un [délestage](/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/), qui ne met la borne en pause qu'en dernier recours ; ces deux prises n'ont aucun interrupteur qu'il pourrait utiliser, donc il n'y touche jamais.
