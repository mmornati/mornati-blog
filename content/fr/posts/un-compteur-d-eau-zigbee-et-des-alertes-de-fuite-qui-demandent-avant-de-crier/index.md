---
title: "Un compteur d'eau Zigbee qui survit aux coupures, et des alertes de fuite qui demandent avant de crier"
categories:
- smart-home
tags:
- home-assistant
- water
- leak-detection
- zigbee
- zigbee2mqtt
- esp32
- open-source
- automation
- ai
- prompt
date: '2026-12-09T07:00:00.000000+00:00'
draft: false
slug: un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier
translationKey: zigbee-water-meter-leak-alerts
cover: cover.jpg
showHero: true
keyfigure: '10 nuits de suite, 0,0 L entre 1 h et 6 h'
description: "Un capteur à effet Hall sur l'arrivée d'eau dit à Home Assistant combien la maison consomme, litre par litre. J'ai refait mon ancienne version WiFi en routeur Zigbee open source sur un ESP32-C6 qui continue de compter pendant les coupures de courant, puis j'ai posé cinq règles de fuite par-dessus. L'astuce n'est pas de détecter l'eau qui coule : c'est de ne pas crier au loup à chaque douche. Matériel, règles, vrais chiffres, et une recette à donner à votre assistant IA."
summary: "Le projet water-flow-meter-zigbee : un Seeed XIAO ESP32-C6, un débitmètre à effet Hall G3/4 et une batterie 18650 de secours, qui compte les impulsions en matériel et garde le total en mémoire flash. Puis les règles de fuite : débit continu, eau consommée la nuit, très fort débit, journée lourde, eau pendant les vacances, et compteur hors ligne. Trois d'entre elles demandent à un modèle de décision si le débit est normal avant d'alerter. Dix jours de données et une recette pour votre assistant."
projects:
- ha-decision-models
---

Un robinet qui goutte, c'est environ 5 litres par jour. Une chasse d'eau qui coule en continu, ça peut être 200 litres par jour, en silence, pendant des semaines, jusqu'à la facture. Et un tuyau qui lâche dans la cave pendant que tout le monde est parti, c'est une autre histoire.

Il y a deux ans, j'ai écrit sur [la lecture de mon compteur d'eau Everblue dans Home Assistant](/fr/integrating-the-everblue-smart-water-meter-with-home-assistant/). Ça me donnait le total du compteur. Pour attraper une fuite, il me fallait autre chose : **le débit, en litres par minute, au moment où ça se passe**.

## Le capteur : un débitmètre à effet Hall sur l'arrivée d'eau

L'idée est ancienne et pas chère. Un débitmètre à effet Hall G3/4 se pose sur le tuyau après le compteur principal. Une petite turbine tourne avec l'eau, un aimant passe devant un capteur à effet Hall, et chaque tour envoie une impulsion : environ 490 impulsions par litre pour le mien. On compte les impulsions, et on connaît le débit et le total.

Ma première version le faisait avec ESPHome en WiFi. Ça marchait, avec les soucis habituels du WiFi : des identifiants, une IP, un appareil qui disparaît quand le point d'accès redémarre. La nouvelle, publiée sous le nom [water-flow-meter-zigbee](https://github.com/mmornati/water-flow-meter-zigbee), fait la même chose en Zigbee :

| | |
|---|---|
| Carte | Seeed XIAO ESP32-C6, en mode **routeur** Zigbee |
| Capteur | Débitmètre à effet Hall G3/4, 1 à 30 L/min |
| Alimentation | USB, avec une batterie 18650 de secours (un à deux jours) |
| Comptage | Le compteur d'impulsions matériel de l'ESP32-C6, avec un filtre anti-parasites |
| Total | Gardé en mémoire flash, survit aux redémarrages et aux coupures |
| Home Assistant | Via Zigbee2MQTT (convertisseur fourni), plus un package avec les alertes |

Trois choix comptent plus que les autres.

**Compter en matériel.** L'ESP32-C6 a un compteur d'impulsions (PCNT) qui compte les fronts tout seul, avec un filtre de 10 µs contre le bruit. Pas d'interruption à chaque impulsion, donc rien n'est perdu pendant que la radio parle.

**Le total vit sur l'appareil.** Il est sauvegardé quand l'eau s'arrête, et toutes les 10 minutes pendant un long écoulement. Si Home Assistant, le réseau ou le courant tombe, le compteur continue de compter, et Home Assistant rattrape au retour. Pour détecter une fuite, ça compte : la nuit où le courant saute n'est pas celle où on veut arrêter de compter.

**C'est un routeur.** Il est toujours alimenté, donc il relaie le trafic Zigbee des capteurs autour de la buanderie, là où le maillage est souvent le plus faible.

Un piège à connaître avant de souder quoi que ce soit : **les broches de l'ESP32-C6 ne tolèrent pas le 5 V**, et beaucoup de capteurs à effet Hall tirent leur signal à leur propre tension d'alimentation. Une diode Schottky et une résistance de 10 kΩ rendent le signal sûr, quoi que fasse le capteur. Le guide de montage explique comment vérifier le vôtre au multimètre.

Tout est dans le dépôt : câblage, guide de montage, firmware, convertisseur Zigbee2MQTT, package Home Assistant, et une page pour [le flasher depuis le navigateur](https://mmornati.github.io/water-flow-meter-zigbee/#flash). La CI lance les tests unitaires du firmware, deux compilations, le convertisseur contre la propre bibliothèque de Zigbee2MQTT, et le vérificateur de configuration de Home Assistant.

## L'étalonnage au seau

Les capteurs à effet Hall sont vendus avec une formule (« F = 5,5 × Q »), et elle n'est jamais tout à fait juste. Le nombre d'impulsions par litre est donc stocké sur l'appareil et réglé depuis Home Assistant : lancer le script « début », remplir un seau de volume connu, fermer le robinet, saisir le volume réel, lancer « fin ». Le script calcule la nouvelle valeur et l'écrit dans le compteur. L'historique ne bouge pas : la nouvelle valeur ne s'applique qu'à l'eau comptée à partir de là.

## Cinq façons pour l'eau d'être anormale

Avec un débit toutes les quelques secondes et un total fiable, les règles sont simples. Le plus dur est ailleurs, on y vient.

| Règle | Se déclenche quand | Attrape |
|---|---|---|
| Débit continu | L'eau coule sans interruption pendant 60 minutes (réglable) | Un robinet resté ouvert, un tuyau d'arrosage, une canalisation qui a cédé |
| Consommation de nuit | Plus de 2 L entre 1 h et 6 h | Un robinet qui goutte, une chasse d'eau qui fuit |
| Très fort débit | Plus de 10 L/min pendant 2 minutes | Un tuyau qui a lâché |
| Journée lourde | Plus de 800 L dans la journée | Tout ce que les autres ont raté |
| Vacances | L'eau coule depuis 5 minutes alors que la maison est en mode vacances | Tout, puisque personne n'est là |

Deux alertes techniques les complètent : le compteur hors ligne depuis 15 minutes, et le compteur sur batterie (ce qui veut dire que l'alimentation USB a disparu).

La règle de nuit est ma préférée, parce qu'elle n'a besoin de rien d'intelligent. À 1 h, Home Assistant note le total. À 6 h, il compare. Une maison où tout le monde dort ne consomme pas d'eau. Sur les dix dernières nuits, la mienne a consommé **exactement 0,0 L** entre 1 h et 6 h, chaque nuit. Le jour où je vois 3 litres là, quelque chose goutte.

## Le vrai problème : une douche n'est pas une fuite

Tout détecteur de fuite se heurte au même mur : **l'eau qui coule est presque toujours normale**. Une douche, c'est 8 à 12 L/min pendant dix minutes. Le lave-linge se remplit par à-coups. Le jardin peut être arrosé deux heures en été. L'adoucisseur se régénère la nuit. Une alerte qui se déclenche pour tout ça est une alerte qu'on ne lit plus, et alors on rate aussi la vraie.

Trois des règles (très fort débit, deux heures d'écoulement régulier, journée lourde) et celles des vacances n'alertent donc plus directement. Elles posent d'abord une question à [Jev, le petit modèle de décision](/fr/jev-home-assistant-un-modele-de-decision-pour-mes-automatisations/) qui juge certaines de mes automatisations : *cette consommation d'eau s'explique-t-elle par l'activité normale de la maison plutôt que par une fuite ou un robinet resté ouvert ?*

Jev reçoit ce qu'une personne regarderait : le débit maintenant et sur les trois dernières heures, les litres heure par heure sur la dernière journée, la consommation habituelle, l'humidité des deux salles de bain et de la cuisine (une douche la fait monter de plusieurs points, une fuite non), si le lave-linge tourne, si la maison dort, est absente ou en vacances. Et une courte description de la maison : quatre personnes, à quoi ressemble une douche, à quoi ressemble une fuite.

Si la réponse est « normal » avec assez de confiance, rien n'est envoyé. Sinon, l'alerte part avec le raisonnement de Jev, la cause probable (une chasse d'eau qui coule, un robinet ouvert, une fuite sur les canalisations...) et une urgence. Et la réponse est vérifiée après coup : un débit qui s'arrête tout seul en moins de 45 minutes était normal, ce qui me dit si le modèle avait raison.

{{< dav file="water-leak-flow" caption="D'une impulsion sur le tuyau à une alerte, ou au silence. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

Deux règles restent sans modèle, exprès : la consommation de nuit et le débit continu de 60 minutes. Elles sont rares, elles sont claires, et elles doivent marcher même quand le modèle ne répond pas.

## Dix jours de chiffres

Chez moi, l'enregistreur garde dix jours d'historique détaillé, alors voici dix jours (du 28 novembre au 7 décembre) :

| | |
|---|---|
| Journée moyenne | environ 200 L, de 57 L (un vendredi calme) à 320 L (un dimanche de lessive) |
| Consommation de nuit, 1 h à 6 h | **0,0 L, dix nuits sur dix** |
| Très fort débit, deux heures d'écoulement, journée lourde | 0 alerte |
| Compteur hors ligne | 0 |

Pas de fuite, pas de fausse alerte. C'est une fenêtre courte et calme, alors prenez-la pour ce qu'elle est : le capteur compte, la règle de nuit se tait quand elle doit, et les douches n'ont réveillé personne. Le jour où ça comptera vraiment est encore à venir, et j'espère qu'il ne viendra pas.

## La recette pour votre assistant

Le compteur lui-même est un projet que vous pouvez construire tel quel : le dépôt contient tout. Les alertes, c'est autre chose. Vos tuyaux, votre famille, vos habitudes et vos capteurs ne sont pas les miens, alors voici la recette plutôt que mon YAML. Donnez-la à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant.

{{< ai-prompt >}}

Deux conseils. Commencez par la règle de nuit : elle n'a besoin d'aucun réglage et c'est elle qui attrape ce qu'on n'entend pas. Et avant d'ajouter une logique « est-ce normal ? », laissez tourner les règles simples deux semaines et comptez les fausses alertes : c'est ce chiffre qui vous dira si vous en avez besoin.

## Comment c'est fait

La version Zigbee garde le capteur, les formules et les noms d'entités Home Assistant de ma version ESPHome, donc l'historique et toutes les automatisations existantes ont continué sans changement quand j'ai échangé les appareils. Les règles et la question à Jev vivent dans ma configuration Home Assistant, à côté du [délestage](/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/) de l'article d'hier. Cet article a été écrit dans une session Claude Code qui a relu le dépôt, la configuration et dix jours d'historique Home Assistant pour sortir les chiffres ci-dessus. Ma part : la soudure, la plomberie, le seau, et décider quelles alertes méritent de réveiller quelqu'un.
