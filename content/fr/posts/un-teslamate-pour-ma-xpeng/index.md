---
title: "Un TeslaMate pour ma XPENG : ce que mes trajets racontent vraiment"
categories:
- smart-home
tags:
- xpeng
- electric-car
- home-assistant
- ev-charging
- battery
- energy
- grafana
- self-hosting
- privacy
- ai
date: '2027-02-17T09:00:00+01:00'
draft: false
slug: un-teslamate-pour-ma-xpeng
translationKey: xpeng-teslamate
cover: cover.jpg
showHero: true
keyfigure: '20,5 kWh/100 km sous 5 °C, 15,2 au-dessus de 20 °C'
description: "Un tableau de bord à la TeslaMate pour ma XPENG G6, dans Home Assistant. La consommation selon la température et la vitesse, cinq charges rapides comparées, le coût de 100 km à la maison, l'état de la batterie après 35 000 km, et ma façon de conduire mesurée chaque seconde. Avec les trous dans les données, et ce qu'elles disent de moi."
summary: "Le froid coûte un tiers de consommation en plus sur mes trajets quotidiens. Entre 30 et 100 km/h, la vitesse ne change presque rien ; à 120, si. Une batterie à 9 °C charge quand même de 10 à 80 % en 24 minutes. Après 35 000 km, elle a gardé 99 % de sa santé. Mes chiffres, comment ils sont calculés, ceux que je n'ai pas, et pourquoi je ne montre pas ma carte."
---

Lundi, je racontais [comment je récupère les données de ma XPENG](/fr/donnees-xpeng-trois-facons-de-les-recuperer/) : une clé, le cloud de l'application et l'export officiel. Voici ce que j'en ai fait, et surtout ce que j'ai appris.

Une précision avant de commencer. La voiture a 35 000 km, mais **mon journal n'en détaille qu'environ 7 000**, soit 297 trajets, dont 82 approximatifs. Avant septembre, la clé est restée débranchée des mois entiers : il ne reste que le compteur, donc une estimation. Les chiffres ci-dessous viennent des kilomètres vraiment mesurés, arrêtés au 28 décembre 2026.

## Le tableau de bord

![Deux cartes de mon tableau de bord : 19 810 km sur 12 mois avec les mois mesurés et estimés, et la consommation selon la température et la vitesse](/images/xpeng-teslamate/ha-overview.png)

*Mes vraies cartes, avec mes vrais chiffres. Elles n'existent qu'en français : je les ai écrites pour la maison.*

Tout est dans Home Assistant, dans un tableau à sept onglets : la voiture, l'historique, les recharges, les statistiques, les lieux, la conduite et l'entretien. En bleu foncé, ce qui est mesuré. En bleu clair, ce qui est estimé. J'y tiens : un graphique qui cache ses trous ment.

Derrière, les mesures sont dans VictoriaMetrics. Mon Home Assistant oublie le détail au bout d'une dizaine de jours, la base le garde dix ans. **Le journal, lui, n'est jamais figé.** Il est recalculé à partir des mesures. Un trajet qui arrive en retard se range à sa place, avec le bon mois et la bonne consommation. L'import du premier export de XPENG a ainsi ajouté 75 trajets d'un coup.

## Le froid

![Consommation selon la température : 20,5 kWh/100 km sous 5 °C, 15,2 au-dessus de 20 °C](/images/xpeng-teslamate/temperature-fr.png)

Sous 5 °C, ma G6 consomme **un tiers de plus** qu'entre 15 et 20 °C. Ce sont les petits trajets du quotidien, chauffage compris.

La première version de ce graphique était fausse. Elle mélangeait tous les trajets, et la tranche de 10 à 15 °C montait à 18,5 au lieu de 16,2. La météo n'y était pour rien : quelques longs trajets d'autoroute étaient tombés ces jours-là. J'ai donc gardé seulement les trajets à moins de 70 km/h de moyenne. Une moyenne peut être exacte et raconter n'importe quoi.

Deux réserves : la température est celle de ma maison, pas de la route, et les deux barres de droite ne comptent que 17 trajets. À refaire au printemps.

## La vitesse

L'export de XPENG donne une ligne par seconde. On peut donc poser la question autrement : à cet instant précis, à cette vitesse, combien consomme-t-elle ?

![Consommation selon la vitesse : environ 16 à 18 kWh/100 km entre 30 et 100 km/h, 25,9 entre 120 et 130](/images/xpeng-teslamate/speed-fr.png)

On imagine une courbe qui monte avec la vitesse. **De 30 à 100 km/h, c'est presque plat.** Ensuite, l'air prend le dessus : 21,4 dès 100 km/h, 25,9 entre 120 et 130. Et sous 30 km/h, elle consomme plus qu'à 90. Le chauffage tourne pareil, mais on avance moins.

Avec les 86 kWh que je mesure dans la batterie, cela ferait environ 330 km d'autoroute en décembre, de 100 à 0 %, et plus de 500 sur route. Personne ne roule de 100 à 0 %, mais l'écart, lui, est utile avant de partir.

Autre surprise, le freinage. Sur ce mois, la récupération a rendu 4 kWh aux 100 km. Sans elle, j'aurais consommé 24 au lieu de 20.

## Les charges rapides

![Puissance de cinq charges rapides selon le niveau de la batterie : la meilleure atteint 204 kW et passe de 10 à 80 % en 24 minutes](/images/xpeng-teslamate/charge-fr.png)

En un mois, cinq vraies charges rapides, toujours avec une batterie froide, entre 7 et 11 °C au branchement. La meilleure est montée à **204 kW, et de 10 à 80 % en 24 minutes**.

Deux choses à retenir :

*   **La borne compte autant que la voiture.** Les lignes presque plates, vers 95 et 140 kW, ressemblent à la limite de la borne. De 20 à 80 %, la même voiture a mis 19 minutes sur l'une et 34 sur une autre.
*   **Après 80 %, ce n'est plus la peine.** Quelle que soit la borne, la puissance tombe vers 80 kW, puis vers 60.

L'export a aussi corrigé mon journal. Il ratait des recharges faites loin de la maison, parce que la clé n'avait pas tout vu.

## Le coût

À la maison, 100 km me coûtent environ **3 € en heures creuses**, et 3,50 € au prix moyen que j'ai vraiment payé. Les pertes de charge sont comprises : environ 95 % de ce que livre la borne arrive dans la batterie.

Il manque la moitié de l'histoire. Mes 14 recharges faites ailleurs sont dans le journal, mais sans leur prix : aucune de mes sources ne le connaît, il faut le saisir. Tant que ce n'est pas fait, je n'ai pas de coût global, et je préfère le dire plutôt que d'en inventer un.

## La batterie

C'est la grande question avec une électrique. Après 35 000 km :

| Mesure | Valeur |
|---|---:|
| Santé annoncée par la voiture | 99 % |
| Capacité que je calcule, sur 16 recharges | 86,3 kWh sur 87,2 |
| Perte à l'arrêt | 0,65 % par jour |

Les deux premières lignes viennent de deux calculs différents et disent la même chose. C'est rassurant, mais un peu tôt pour conclure. Geotab, sur des milliers de voitures, mesure une perte moyenne de [2,3 % par an](https://www.geotab.com/press-release/ev-battery-health-degradation-fast-charging-study/). Ce qui comptera, c'est la même mesure dans trois ans.

## Ma conduite, sans note

![L'onglet Conduite : 92 % du temps en douceur, et chaque seconde de conduite placée selon l'accélération, le freinage et les virages](/images/xpeng-teslamate/ha-driving.png)

Celui-là est un peu gadget, et je l'assume. Chaque seconde de conduite est posée sur une cible : vers le haut, j'accélère ; vers le bas, je ralentis ; sur les côtés, je tourne. Plus c'est foncé, plus j'y passe de temps.

Verdict : 92 % du temps en douceur, et **93 % des ralentissements sans toucher la pédale de frein**. Pas de score, pas de médaille : des mesures.

## La carte

![Une carte de démonstration avec un parcours inventé entre Nantes et Quimper](/images/xpeng-teslamate/ha-map.png)

*La carte est la vraie, le parcours est inventé.*

Avec la position lue dans le cloud, chaque trajet se dessine sur une carte, et un journal de distances devient un journal de voyages. Je ne montre pas les miens. Les flouter ne suffirait pas : même de loin, il suffit de voir où toutes les lignes se rejoignent.

## Quand la voiture prévient

Un tableau de bord, il faut penser à l'ouvrir. Une alerte arrive toute seule :

*   un pneu sous la pression conseillée, mesuré **à froid**, parce qu'un pneu chaud paraît toujours bien gonflé ;
*   la voiture restée ouverte ou déverrouillée ;
*   une charge qui s'est arrêtée avant la fin ;
*   le soir, un rappel de la brancher si le niveau est bas.

## Ce que ces données disent de moi

En quelques semaines de mesures, on sait à quelle heure je pars, quand la maison est vide, où je vais souvent et comment je freine. Un cambrioleur, un assureur ou un employeur saurait quoi en faire.

J'ai choisi de les garder chez moi. Mais **XPENG les a aussi** : l'export le prouve, il sort de leurs serveurs, avec 30 jours de chaque pression sur la pédale. Les autres constructeurs ne sont sans doute pas différents. Demander son export, c'est aussi voir ce que l'on donne. Et la voiture envoie aussi des données bien plus lourdes : j'ai demandé à XPENG ce que c'était, et je raconte leur réponse vendredi.

## Ce que je ne sais pas encore

*   **Un été complet.** Mes mesures sont surtout d'automne et d'hiver.
*   **Le vrai coût global**, avec les bornes publiques.
*   **Les autres XPENG.** Tout vient d'une seule G6.

Mon tableau Home Assistant est trop lié à ma maison pour être publié tel quel. Mais les trois tableaux Grafana livrés avec [xpeng-bridge](https://mmornati.github.io/xpeng-bridge/) donnent l'essentiel, les trajets, les recharges et la voiture, à partir du seul export officiel.

Et si vous ne deviez garder qu'une chose de tout ça : passer de 120 à 100 km/h, c'est un kWh sur six en moins, sans rien régler.

## Comment c'est fait

Les cartes, le journal et les alertes ont été écrits avec Claude Code, comme xpeng-bridge. Les graphiques de cet article ont été calculés à part, sur le fichier de XPENG. Pour les captures, les vraies cartes ont été affichées avec une copie du journal vidée de tous ses lieux.
