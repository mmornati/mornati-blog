---
title: "Un compteur, trois appareils : compter les cafés à leur courbe de puissance"
categories:
- smart-home
tags:
- home-assistant
- z-wave
- energy
- shelly
- automation
- ai
- prompt
date: '2027-02-01T09:00:00+01:00'
draft: false
slug: un-compteur-trois-appareils-compter-les-cafes-a-leur-courbe-de-puissance
translationKey: coffee-counter-power-curve
cover: cover.jpg
showHero: true
keyfigure: 'Un café, c’est 30 à 60 secondes à 1,5 kW'
description: "Un écran connecté, une machine à café et une bouilloire partagent un seul compteur Z-Wave dans ma cuisine. À partir de cette unique courbe de puissance, Home Assistant sait quand la machine se réveille, quand un café coule et quand quelqu'un prépare un thé, et il compte les cafés. Comment chaque appareil signe sa consommation, les pièges, deux ans d'historique rejoués avec les règles, et une recette à donner à votre assistant IA. Est-ce que c'est utile ? Non. Mais la méthode, oui."
summary: "Après avoir distingué deux voitures sur un seul compteur au garage, j'ai essayé la même méthode dans la cuisine : un écran toujours allumé, une machine à café et une bouilloire derrière un seul module Z-Wave, qui envoie au mieux une mesure toutes les 30 secondes. Un réveil ressemble à un café, la bouilloire cache la machine, et pourtant quelques seuils suffisent. Les signatures, les règles, la carte, ce qu'elle rate, et la recette."
projects:
- home-energy
---

Combien de cafés buvons-nous par jour ? Rien à la maison ne dépend de la réponse. Le compteur de ma cuisine pouvait quand même la donner.

En 2022, j'avais raconté comment [détecter la fin de cycle d'une machine à laver](/homeassistant-detect-washing-machine-cycle-completion/) (article en anglais) avec une prise qui mesure la consommation. Une prise, un appareil, une question : est-ce que c'est fini ? En novembre dernier, je suis allé un peu plus loin dans le garage, où [deux voitures électriques partagent un seul compteur](/fr/deux-voitures-un-compteur-les-reconnaitre-a-leur-courbe-de-charge/) : chacune signe sa charge assez nettement pour qu'on la reconnaisse.

Moins de deux semaines plus tard, j'ai essayé la même méthode sur quelque chose de bien plus court qu'une charge : un café.

## Trois appareils, un seul chiffre

Dans la cuisine, trois choses sont branchées derrière le même compteur :

- un **Nest Hub**, toujours allumé ;
- la **machine à café**, à grains, qui se met en veille quand personne ne s'en sert ;
- une **bouilloire**, pour le thé.

Le compteur est un [Shelly Wave PM Mini](https://www.shelly.com/products/shelly-qubino-wave-pm-mini), un petit module Z-Wave qui se cache dans le mur, derrière les prises. Il mesure, et c'est tout : il n'a pas de relais, il ne peut donc rien couper. Ça me va, il n'y a rien à couper ici.

Home Assistant reçoit **un seul chiffre**, la puissance totale des trois. Et il ne le reçoit pas souvent : quand la puissance change, le module envoie au mieux une mesure toutes les 30 secondes. Un café dure à peu près ça. Sur deux ans d'historique, deux cafés sur trois tiennent en une seule mesure.

Ce n'est donc pas vraiment une courbe. Ce sont quelques photos.

## Une matinée, lue lentement

Voici une vraie matinée de décembre, exactement comme le compteur l'a envoyée.

{{< chart >}}
type: 'line',
data: {
  datasets: [
    { label: "Réveil", data: [{x:0,y:450},{x:65,y:1382}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#d5dbe3' },
    { label: "Café", data: [{x:1.2,y:1485},{x:84.2,y:1485}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#b0784a' },
    { label: "Bouilloire", data: [{x:114.7,y:1976}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#ffbf6b' },
    { label: "Extinction", data: [{x:46.8,y:21}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#9fd3ff' },
    { label: "Pas sûr", data: [{x:17,y:280}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#ff9fc4' },
    { label: "Puissance (W)", data: [{x:0,y:450},{x:0.5,y:2.5},{x:1.2,y:1485},{x:1.8,y:3.2},{x:5.8,y:2.1},{x:16.5,y:33},{x:17,y:280},{x:17.5,y:2.5},{x:46.8,y:21},{x:47.3,y:2.1},{x:65,y:1382},{x:65.5,y:287},{x:66,y:21},{x:66.6,y:3.1},{x:84.2,y:1485},{x:84.7,y:81},{x:85.2,y:2.5},{x:114.2,y:310},{x:114.7,y:1976},{x:116.7,y:1205},{x:117.2,y:1.9},{x:125,y:1.9}], stepped: true, pointRadius: 0, borderWidth: 2, borderColor: '#2b46d6', backgroundColor: '#2b46d6' }
  ]
},
options: {
  scales: { x: { type: 'linear', min: 0, max: 125, title: { display: true, text: "Minutes depuis le premier appui" } }, y: { beginAtZero: true, max: 2200, ticks: { stepSize: 500 }, title: { display: true, text: "W" } } },
  plugins: { legend: { labels: { usePointStyle: true } } }
}
{{< /chart >}}

Quelqu'un appuie sur le bouton : la machine se réveille, chauffe et se rince. Une minute plus tard, un café. Plus tard, la machine s'éteint toute seule, avec un minuscule pic à 21 W. Elle se réveille de nouveau, fait un autre café, puis la bouilloire prend le relais à presque 2 kW.

Deux cafés comptés. Le point rose, j'y reviens plus bas.

## Chaque appareil signe sa consommation

Avant d'écrire la moindre règle, j'ai demandé l'historique : 404 mesures sur une dizaine de jours de novembre. Voici ce qui en est sorti.

| Ce qui se passe | Puissance | Durée | Compté comme un café ? |
|---|---|---|---|
| Tout au repos, écran compris | 2 à 3 W | presque toute la journée | non |
| La machine se réveille, avec un rinçage | autour de 1,4 kW | environ 30 s | **non** |
| Un café | autour de 1,5 kW | 30 à 60 s | **oui** |
| La bouilloire | autour de 1,9 kW | 2 à 5 min | non |
| La machine s'éteint toute seule | 7 à 27 W | une mesure | non |

Le Nest Hub est le plus facile. Il ne fait jamais rien de visible : il fait partie du plancher de 2 à 3 W, et les règles l'ignorent.

## Les pièges

**Le réveil ressemble à un café.** Même résistance, presque la même puissance, même durée. Aucun seuil ne sépare les deux. Ce qui les sépare, c'est l'*ordre* : la première chauffe après une veille n'est jamais un café. La règle doit donc se souvenir si la machine est réveillée.

**La machine dit quand elle s'endort.** Elle s'éteint une demi-heure après la dernière utilisation, avec un petit pic. Sur deux ans, 2 043 extinctions sur 2 062 arrivent 29 à 30 minutes après la dernière activité. C'est le signal le plus régulier de toute la cuisine, et c'est lui qui annonce que la prochaine chauffe sera un réveil.

**La bouilloire cache la machine.** Deux critères la distinguent : elle dépasse 1 750 W, ou elle chauffe plus de deux minutes. Une jolie confirmation est venue de la minuterie du dessus : se servir de la bouilloire ne retarde pas l'extinction de la machine, c'est donc bien un autre appareil.

**Un café, c'est court.** Avec une mesure toutes les 30 secondes, certains cafés sont attrapés sur la descente, à 650 ou 870 W au lieu de 1 500. D'où un seuil bas : à partir de 600 W, quelque chose chauffe.

## Les règles

Tout tient dans un petit capteur *template* qui se souvient d'où il en était :

1. Au-dessus de 8 W, quelque chose tourne. Au-dessus de 600 W, quelque chose chauffe.
2. Quand la chauffe s'arrête, on la regarde en arrière. Un pic de 1 750 W ou plus, ou deux minutes ou plus : c'était la **bouilloire**.
3. Sinon, si la machine dormait avant : c'était un **réveil**.
4. Sinon : **un café de plus**.
5. Un pic de moins de 100 W, environ 29 minutes après la dernière utilisation : la machine **dort** de nouveau.

{{< dav file="coffee-counter-flow" caption="Un chiffre, trois appareils. L'animation se joue toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

## La carte

Ensuite, j'ai voulu le voir. La carte dessine la machine et change selon ce que voit le compteur. Ici, ce sont des valeurs simulées envoyées à la vraie carte, parce qu'attraper un café de 30 secondes avec une capture d'écran demande de la patience.

![Quatre états de la carte café : la machine qui se réveille à 1,4 kW, un café qui coule à 1,5 kW, la bouilloire qui chauffe à 1,9 kW pendant que la machine dort, et la machine prête avec trois cafés aujourd'hui](/images/one-meter-three-appliances-counting-coffees/card-four-states.webp)

*Le réveil, le café qui coule, la bouilloire, puis la machine prête, avec le café encore fumant. Valeurs simulées.*

Quand un café coule, la tasse se remplit. Quand la bouilloire chauffe, elle apparaît à côté de la machine endormie, avec une note qui précise que ce n'est pas un café. Le reste du temps, la machine dort et la carte donne les chiffres du jour :

<img src="/images/one-meter-three-appliances-counting-coffees/card-asleep.webp" alt="La carte complète avec la machine en veille : 4 cafés aujourd'hui, 7 hier, 32 en 7 jours, 4,6 par jour en moyenne, plus l'énergie de la prise et une chauffe de bouilloire" style="max-width:min(100%,400px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

## Est-ce qu'il compte juste ?

Les dix jours de novembre ont d'abord été comptés directement dans les mesures brutes : 62 cafés et 8 chauffes de bouilloire. Un test les rejoue dans la même version de Home Assistant que la maison, et retrouve le même compte pour chaque jour.

Puis je suis remonté plus loin. Le compteur est là depuis septembre 2024, bien avant le comptage. J'ai donc passé les mêmes règles sur plus de deux ans : 5 435 chauffes.

{{< chart >}}
type: 'bar',
data: {
  labels: ["600","650","700","750","800","850","900","950","1000","1050","1100","1150","1200","1250","1300","1350","1400","1450","1500","1550","1600","1650","1700","1750","1800","1850","1900","1950","2000","2050","2100 et +"],
  datasets: [
    { label: "Sous 1 750 W", data: [40,31,41,51,53,62,71,66,83,76,69,105,116,137,162,239,375,768,1120,883,341,176,44,null,null,null,null,null,null,null,null], backgroundColor: '#b0784a', borderRadius: 3 },
    { label: "1 750 W et plus : bouilloire", data: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,19,22,37,93,86,51,12,6], backgroundColor: '#ffbf6b', borderRadius: 3 }
  ]
},
options: {
  scales: { x: { stacked: true, grid: { display: false }, title: { display: true, text: "Pic de puissance de la chauffe (W)" } }, y: { stacked: true, beginAtZero: true, title: { display: true, text: "Chauffes" } } }
}
{{< /chart >}}

Deux collines avec un creux au milieu, et le seuil de 1 750 W tombe dans le creux. Il a été choisi sur dix jours, et il tient sur deux ans.

Le résultat : **environ 3 100 cafés** depuis septembre 2024, 3,8 par jour en moyenne, et 17 le jour le plus chargé.

Ce n'est pas parfait, et je connais une partie des raisons :

- **Le point rose.** 280 W, machine réveillée. Pas assez pour être compté. Pourtant l'extinction est arrivée 29 minutes plus tard, donc quelqu'un s'est bien servi de la machine. Probablement un café tombé entre deux mesures. Il y a 89 cas comme celui-là en deux ans, soit jusqu'à 3 % de cafés en plus.
- **Un café pendant la bouilloire.** Cinq pics au-dessus de 3 kW en deux ans : très probablement les deux en même temps. Ce café-là est perdu.
- **Un trou de mémoire.** Le 30 novembre, le compteur est repassé de 3 à 2 en pleine matinée, et la journée s'est terminée avec deux cafés de moins. Probablement un redémarrage de Home Assistant.
- **Une chauffe, un café.** Deux tasses en une seule fois compteraient pour un.

Et la plus honnête : j'ai comparé le compteur aux données, jamais à une feuille de papier collée sur la machine. C'est la feuille qui aurait raison.

## Est-ce que c'est utile ?

Non.

Je ne fais rien du nombre de cafés. Aucune automatisation n'en dépend, aucune notification ne part au cinquième. J'ai quand même appris que les trois appareils consomment ensemble environ 65 kWh par an, une quinzaine d'euros, et que près d'un tiers part dans les 2 W de veille. Ça ne changera pas ma vie non plus.

Ce que je garde, c'est la méthode. Un compteur devant plusieurs appareils n'est pas un compteur inutile : **si chaque appareil a sa façon de consommer, un seul chiffre suffit pour les distinguer**. Au garage, ça répond à de vraies questions : quelle voiture charge, combien d'énergie est allée dans chacune, et si une charge a été coupée. Dans la cuisine, c'est un jeu avec les mêmes règles : lire l'historique d'abord, trouver ce que l'un fait et que les autres ne font pas, chercher le cas qui casse la règle, et tout rejouer avant d'y croire.

C'est aussi un bon exercice si vous voulez essayer. Personne ne rate un trajet parce qu'un café a été mal compté.

## La recette pour votre assistant

Mes seuils ne valent rien chez vous : autre machine, autre bouilloire, autre compteur. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant.

{{< ai-prompt >}}

Un conseil : vérifiez avant tout à quel rythme votre compteur envoie ses mesures. C'est ce qui décide de ce que vous pourrez voir. Avec une mesure toutes les 30 secondes, un café est tout juste visible ; avec une toutes les cinq minutes, oubliez.

## Comment c'est fait

Le capteur, son test et la carte ont été écrits dans Claude Code, sur le dépôt de configuration de mon Home Assistant, en partant de l'historique du compteur. Ma part : savoir ce qui est branché derrière, ce qu'aucune courbe ne dit, et confirmer que le mystérieux 1,9 kW de l'après-midi, c'était la bouilloire.
