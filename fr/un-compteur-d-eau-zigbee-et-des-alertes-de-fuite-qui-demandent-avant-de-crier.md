---
title: "Un compteur d'eau Zigbee qui survit aux coupures, et des alertes de fuite qui demandent avant de crier"
url: https://blog.mornati.net/fr/un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier/
author: Marco Mornati
date: 2026-12-09
language: fr
description: "Un capteur à effet Hall sur l'arrivée d'eau dit à Home Assistant combien la maison consomme, litre par litre. J'ai refait mon ancienne version WiFi en routeur Zigbee open source sur un ESP32-C6 qui continue de compter pendant les coupures de courant, puis j'ai posé cinq règles de fuite par-dessus. L'astuce n'est pas de détecter l'eau qui coule : c'est de ne pas crier au loup à chaque douche. Matériel, règles, vrais chiffres, et une recette à donner à votre assistant IA."
tags: ["home-assistant","water","leak-detection","zigbee","zigbee2mqtt","esp32","open-source","automation","ai","prompt"]
translations:
  en: https://blog.mornati.net/a-zigbee-water-meter-and-leak-alerts-that-ask-before-they-shout.md
  it: https://blog.mornati.net/it/un-contatore-d-acqua-zigbee-e-avvisi-di-perdita-che-chiedono-prima-di-gridare.md
---

# Un compteur d'eau Zigbee qui survit aux coupures, et des alertes de fuite qui demandent avant de crier

Un robinet qui goutte, c'est environ 5 litres par jour. Une chasse d'eau qui coule en continu, ça peut être 200 litres par jour, en silence, pendant des semaines, jusqu'à la facture. Et un tuyau qui lâche dans la cave pendant que tout le monde est parti, c'est une autre histoire.

Il y a deux ans, j'ai écrit sur [la lecture de mon compteur d'eau Everblue dans Home Assistant](https://blog.mornati.net/fr/integrating-the-everblue-smart-water-meter-with-home-assistant/). Ça me donnait le total du compteur. Pour attraper une fuite, il me fallait autre chose : **le débit, en litres par minute, au moment où ça se passe**.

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

Trois des règles (très fort débit, deux heures d'écoulement régulier, journée lourde) et celles des vacances n'alertent donc plus directement. Elles posent d'abord une question à [Jev, le petit modèle de décision](https://blog.mornati.net/fr/jev-home-assistant-un-modele-de-decision-pour-mes-automatisations/) qui juge certaines de mes automatisations : *cette consommation d'eau s'explique-t-elle par l'activité normale de la maison plutôt que par une fuite ou un robinet resté ouvert ?*

Jev reçoit ce qu'une personne regarderait : le débit maintenant et sur les trois dernières heures, les litres heure par heure sur la dernière journée, la consommation habituelle, l'humidité des deux salles de bain et de la cuisine (une douche la fait monter de plusieurs points, une fuite non), si le lave-linge tourne, si la maison dort, est absente ou en vacances. Et une courte description de la maison : quatre personnes, à quoi ressemble une douche, à quoi ressemble une fuite.

Si la réponse est « normal » avec assez de confiance, rien n'est envoyé. Sinon, l'alerte part avec le raisonnement de Jev, la cause probable (une chasse d'eau qui coule, un robinet ouvert, une fuite sur les canalisations...) et une urgence. Et la réponse est vérifiée après coup : un débit qui s'arrête tout seul en moins de 45 minutes était normal, ce qui me dit si le modèle avait raison.

![D'une impulsion sur le tuyau à une alerte, ou au silence. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape.](https://blog.mornati.net/fr/un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier/water-leak-flow.svg)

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

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : alertes de fuite d'eau à partir d'un débitmètre, sans crier au loup (Home Assistant)
Source : https://blog.mornati.net/fr/un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier/
Compteur utilisé dans l'article (open source) : https://github.com/mmornati/water-flow-meter-zigbee

Tu vas m'aider à construire ces alertes dans MON Home Assistant. Ne copie pas le code de quelqu'un d'autre : pars de mon compteur et de ma maison.

AVANT D'ÉCRIRE QUOI QUE CE SOIT
1. Trouve mes capteurs d'eau : un débit en L/min (ou de quoi en calculer un), un total en litres ou en m³ (total_increasing), un éventuel détecteur de fuite (eau au sol), et à quel rythme chacun se met vraiment à jour (regarde l'historique).
2. Si je n'ai qu'un total, dis-moi ce que ça change : sans débit, le « débit continu » doit être calculé à partir du total, et il sera plus lent.
3. Lis au moins une semaine d'historique : litres par jour, litres par heure, le débit le plus élevé, et l'eau consommée entre 1 h et 6 h chaque nuit.
4. Trouve ce qui peut expliquer une consommation normale : capteurs d'humidité des salles de bain et de la cuisine, état du lave-linge et du lave-vaisselle, arrosage du jardin, adoucisseur, présence, modes sommeil et vacances.
5. Pose-moi les questions utiles, puis attends mes réponses : combien de personnes vivent ici, la durée habituelle d'une douche, si le jardin est arrosé automatiquement, quand l'adoucisseur se régénère, comment je veux être prévenu et qui doit être réveillé.
Si tu n'as pas accès à mon Home Assistant, demande-moi ces informations au lieu de les supposer.

CE QUE JE VEUX
A. Consommation de nuit : noter le total à 1 h, comparer à 6 h, alerter au-dessus de 2 L. Adapte la fenêtre si quelqu'un chez moi est debout la nuit (demande-moi).
B. Débit continu : de l'eau qui coule sans un seul arrêt pendant 60 minutes (réglable depuis un helper) -> alerte.
C. Très fort débit : au-dessus de 10 L/min pendant 2 minutes. Calibre d'abord le seuil sur mes vraies douches et mes vrais robinets.
D. Journée lourde : environ 3 à 4 fois ma consommation journalière habituelle (pars de mon historique, pas d'un chiffre fixe).
E. Vacances : de l'eau qui coule depuis 5 minutes alors que la maison est en mode vacances -> alerte, et un rappel toutes les 2 heures tant que ça dure.
F. Technique : le compteur indisponible depuis 15 minutes ; le compteur sur batterie s'il en indique une.
G. Chaque alerte donne le débit actuel, les litres du jour, la journée habituelle, et quoi vérifier.

EN OPTION : DEMANDER AVANT D'ALERTER
Pour C, D, E et un long écoulement (2 heures au-dessus de 0,5 L/min), l'alerte peut d'abord demander à un modèle (un LLM via l'AI task ou la conversation de Home Assistant, ou un petit modèle de décision local) si la consommation semble normale. Donne-lui : le débit maintenant et sur les 3 dernières heures, les litres par heure sur les dernières 24 heures, la journée habituelle, l'humidité des salles de bain et de la cuisine sur les mêmes 3 heures, l'état des appareils, les modes présence/sommeil/vacances, et une courte description de la maison (une douche = 8-12 L/min pendant 5-15 min avec l'humidité qui monte ; une fuite = un petit débit régulier pendant des heures sans changement d'humidité). N'alerte que si la réponse est « suspect », ou si le modèle ne répond pas. Garde chaque réponse et vérifie-la plus tard : un débit qui s'arrête tout seul en moins de 45 minutes était normal.

GARDE-FOUS (non négociables)
- A et B ne dépendent jamais d'un modèle ni du réseau au-delà de Home Assistant. Elles doivent marcher seules.
- Un capteur indisponible ou pas un nombre n'est jamais lu comme 0 L/min ou comme « pas d'eau consommée ».
- Si le modèle ne répond pas, ou répond avec peu de confiance : alerte. Le silence n'est permis que pour un « normal » sûr de lui.
- Une alerte par événement, remplacée sur place tant qu'il dure, pas une par minute.
- Ne jamais fermer une vanne d'eau automatiquement sauf si je le demande explicitement, et alors seulement pour le cas des vacances.

CAS DE TEST (faits réels, novembre-décembre 2026, famille de quatre)
1. Dix nuits de suite avec 0,0 L entre 1 h et 6 h -> pas d'alerte de nuit.
2. 3 L entre 1 h et 6 h -> alerte de nuit.
3. Une douche : 9 L/min pendant 10 minutes, l'humidité de la salle de bain qui monte de plusieurs points -> pas d'alerte, ou le modèle dit normal.
4. 0,8 L/min pendant 2 heures, sans changement d'humidité, tout le monde dort -> alerte (chasse d'eau qui coule ou fuite).
5. Une journée à 320 L avec deux lessives, journée habituelle autour de 200 L -> pas d'alerte de journée lourde.
6. De l'eau à 1,5 L/min pendant 5 minutes pendant les vacances -> alerte, puis un rappel 2 heures plus tard si ça coule toujours.
7. Le compteur devient indisponible à 2 h et revient à 7 h -> pas d'alerte de nuit fondée sur une valeur manquante ; une alerte hors ligne après 15 minutes.

MÉTHODE
Donne-moi d'abord un plan court et tes questions. Ensuite écris les alertes avec mes entités et explique chaque seuil. Rejoue-les sur mes deux dernières semaines d'historique et dis-moi combien d'alertes chaque règle aurait envoyées, avant d'activer quoi que ce soit. N'ajoute la partie « demander avant d'alerter » que si les règles simples s'avèrent trop bavardes.
~~~~~


Deux conseils. Commencez par la règle de nuit : elle n'a besoin d'aucun réglage et c'est elle qui attrape ce qu'on n'entend pas. Et avant d'ajouter une logique « est-ce normal ? », laissez tourner les règles simples deux semaines et comptez les fausses alertes : c'est ce chiffre qui vous dira si vous en avez besoin.

## Comment c'est fait

La version Zigbee garde le capteur, les formules et les noms d'entités Home Assistant de ma version ESPHome, donc l'historique et toutes les automatisations existantes ont continué sans changement quand j'ai échangé les appareils. Les règles et la question à Jev vivent dans ma configuration Home Assistant, à côté du [délestage](https://blog.mornati.net/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/) de l'article d'hier. Cet article a été écrit dans une session Claude Code qui a relu le dépôt, la configuration et dix jours d'historique Home Assistant pour sortir les chiffres ci-dessus. Ma part : la soudure, la plomberie, le seau, et décider quelles alertes méritent de réveiller quelqu'un.
