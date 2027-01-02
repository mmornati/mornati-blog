---
title: "Un mode vacances qui sait quand vous rentrez : une maison chaude à l'arrivée, pas trois jours après"
url: https://blog.mornati.net/fr/un-mode-vacances-qui-sait-quand-vous-rentrez/
author: Marco Mornati
date: 2026-12-13
language: fr
description: "Mon ancien mode vacances baissait les chambres au départ et remettait tout à notre arrivée, et ne touchait jamais au plancher chauffant, trop lent pour être relancé. Le nouveau lit un retour prévu dans un agenda, calcule quand chaque système doit repartir, et a le plancher, les chambres et l'eau chaude prêts à l'arrivée. Les règles, les pièges (un retour anticipé, un séjour prolongé, un agenda oublié), et une recette à donner à votre assistant IA."
tags: ["home-assistant","heating","heat-pump","underfloor-heating","water-heater","calendar","automation","ai","prompt"]
translations:
  en: https://blog.mornati.net/a-holiday-mode-that-knows-when-you-come-back.md
  it: https://blog.mornati.net/it/una-modalita-vacanze-che-sa-quando-tornate.md
---

# Un mode vacances qui sait quand vous rentrez : une maison chaude à l'arrivée, pas trois jours après

Il y a quatre ans, j'ai écrit un [petit script de simulation de présence](https://blog.mornati.net/fr/simulation-de-presence-avec-home-assistant/), et quelques jours plus tard une façon de [piloter des automatisations depuis un agenda Google](https://blog.mornati.net/fr/piloter-les-automatisations-home-assistant-avec-google-agenda/). La maison avait un mode vacances : au départ, les chambres passaient en éco, les ballons s'arrêtaient, les lumières faisaient semblant. Au retour, tout redevenait normal. Et le rez-de-chaussée n'était jamais baissé du tout.

**Au retour**, et **jamais baissé** : c'étaient les deux problèmes.

## Un plancher est lent

Le rez-de-chaussée est chauffé par un plancher chauffant sur une pompe à chaleur. C'est confortable, et c'est très lent. L'historique d'un séjour de l'hiver dernier le dit : **environ 0,1 °C par heure**. Passer de 17 à 19,8 °C a pris une trentaine d'heures.

Les chambres à l'étage ont des têtes thermostatiques, et elles gagnent 0,8 à 1,8 °C par heure. Les ballons d'eau chaude ont besoin d'une nuit d'heures creuses.

Donc baisser le plancher et le remettre « à la normale quand on rentre », ce serait un rez-de-chaussée froid pendant un jour et demi. Ne jamais le baisser, ce que faisait la maison, jette l'économie de chaque long séjour. Et les chambres et l'eau chaude ne repartaient que quand on était déjà là.

Ce qui manquait, ce n'était pas une meilleure règle. C'était **une date : le retour prévu**.

## Le retour vient d'un agenda

Il y a maintenant un agenda dédié dans Home Assistant, « vacances maison ». N'importe quel événement dedans veut dire que la famille est partie, sans mot-clé. Le début de l'événement est le départ, la fin est le retour prévu.

*   Le début de l'événement active le mode vacances. La fin le désactive, mais seulement si c'est l'agenda qui l'a activé, ou si le retour prévu est passé. Un mode vacances désactivé à la main n'est jamais combattu.
*   Toutes les heures, pendant le séjour, l'événement en cours est relu. **Si on reste deux jours de plus, je déplace l'événement sur mon téléphone**, et la maison déplace chaque heure de relance avec, et me donne les nouvelles.
*   Le mode vacances peut toujours être activé à la main. Le départ est alors maintenant, et le retour celui réglé sur le tableau de bord. Pas de retour veut dire que rien n'est relancé tant que le mode n'est pas désactivé, et la notification le dit.

## Trois systèmes, trois avances

**Le plancher a une avance calculée.** Un 24 heures fixe le laisserait à un ou deux degrés près après un long séjour ; un 72 heures fixe gaspillerait l'économie d'un court. Donc :

> avance = (consigne habituelle − température actuelle du plancher) / 0,1 °C par heure + 6 heures de marge, entre 24 et 72 heures

La consigne habituelle est la médiane des jours normaux (les vacances et le lendemain sont exclus), ou la consigne gardée au départ. Si la température actuelle n'est pas un nombre, l'avance maximale est utilisée : dans le doute, le confort gagne. Pour 20 °C habituels, un plancher à 18 °C et un retour le dimanche à 18 h, le plancher repart à 20 °C le samedi à 16 h.

Une fois relancée, l'avance est figée. Sans ça, le plancher qui se réchauffe raccourcirait sa propre avance, et serait rebaissé en pleine relance.

Et **un séjour de moins de 72 heures ne baisse pas le plancher du tout** : il n'aurait pas le temps de refroidir puis d'être réchauffé pour une quelconque économie.

**Les chambres repartent 6 heures avant le retour.** Leurs têtes thermostatiques sont assez rapides.

**Les ballons repartent la dernière nuit d'heures creuses qui finit avant le retour**, pour que l'eau soit chaude à l'arrivée, au prix de nuit. Un retour à 5 h utilise la nuit d'avant.

![De l'événement d'agenda à une maison chaude. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape.](https://blog.mornati.net/fr/un-mode-vacances-qui-sait-quand-vous-rentrez/holiday-mode-flow.svg)

## Les pièges

**Un retour anticipé.** Une fois que les quatre personnes sont absentes depuis 30 minutes, la maison est « vue vide ». Ensuite, n'importe lequel d'entre nous à la maison depuis 10 minutes met fin au mode vacances, quoi que dise l'agenda. Avant que la maison ait été vue vide (l'événement a commencé, on fait encore les valises), rien ne l'arrête. Certains téléphones sont suivis par le WiFi et clignotent, d'où les délais ; une présence inconnue n'est jamais comptée comme absente.

**Un séjour prolongé de plusieurs jours.** La relance du plancher est une décision, et elle est gardée si le retour bouge de quelques heures. Si le retour s'éloigne de plus que l'avance maximale, c'est une nouvelle décision : le plancher est rebaissé et une nouvelle heure de relance est calculée.

**Quelqu'un change une consigne à la main.** Quand le plancher est relancé, il ne revient à la consigne habituelle que si sa consigne est encore celle des vacances. Si quelqu'un l'a changée (depuis le téléphone, par exemple), on n'y touche pas et une notification le dit.

**On oublie l'agenda.** Si nous sommes tous les quatre absents depuis 24 heures, que le mode vacances est désactivé et qu'aucun événement n'est en cours, je reçois une notification avec un bouton : « activer le mode vacances ». Une fois par absence.

**L'été.** Si la zone de la pompe à chaleur n'est pas en chauffage, rien n'est baissé. Si elle est indisponible au moment de baisser, une alerte le dit.

## Rejoué sur un an d'absences

Pour vérifier les règles, je les ai rejouées sur les vraies absences des douze derniers mois. Deux sources disent quand la maison était vide. Le flag vacances que j'activais à la main, gardé dans mon VictoriaMetrics : c'est ce que la maison *croyait*. Et le compteur d'eau : **une maison où personne n'utilise un seul litre pendant des heures est une maison vide**, donc le dernier litre avant le trou est le départ et le premier après est le retour, à l'heure près. C'est ce qui s'est vraiment passé.

Chauffage supposé en marche jusqu'en avril, arrêté à partir de mai. Les deux dernières lignes sont simulées, pour les séjours de deux et trois jours que le plancher rend intéressants :

| Absence | Flag mis à la main | Partis, d'après le compteur d'eau | Durée | Plancher | Chambres | Ballons |
|---|---|---|---|---|---|---|
| Noël 2025 | ven. 19 déc. 18 h 46 → ven. 26 déc. 7 h 58 | ven. 19 déc. 20 h → ven. 26 déc. 13 h | 161 h | baissé ; trouvé à 17 °C, avance 36 h, relancé le jeu. 25 déc. à 1 h | ven. 26, 7 h | nuit du 25 au 26 |
| Février 2026 | lun. 23 févr. 21 h → sam. 28 févr. 8 h 11 | lun. 23 févr. 16 h → sam. 28 févr. 11 h | 115 h | baissé ; avance 26 h, relancé le ven. 27 à 9 h | sam. 28, 5 h | nuit du 27 au 28 |
| Week-end d'avril | ven. 17 avr. 5 h 13 → *resté allumé* | ven. 17 avr. 12 h → lun. 20 avr. 11 h | 71 h | **pas baissé** : une heure sous les 72 h | lun. 20, 5 h | nuit du 19 au 20 |
| Avril, 3 jours | *toujours allumé* → ven. 24 avr. 0 h 30 | mar. 21 avr. 16 h → sam. 25 avr. 9 h | 89 h | baissé ; avance 26 h, relancé le ven. 24 à 7 h | sam. 25, 3 h | nuit du 24 au 25 |
| Mai | jeu. 14 mai 9 h 23 → sam. 16 mai 18 h 31 | 15 et 16 mai sans un litre | 57 h | pas de chauffage : intact | pas de chauffage | nuit du 15 au 16 |
| Juillet | sam. 11 juil. 12 h 53 → mar. 14 juil. 10 h 29 | 12 et 13 juil. sans un litre | 70 h | pas de chauffage : intact | pas de chauffage | nuit du 13 au 14 |
| Juillet, week-end | ven. 24 juil. 13 h 18 → dim. 26 juil. 12 h 13 | 25 juil. sans un litre | 47 h | pas de chauffage : intact | pas de chauffage | nuit du 25 au 26 |
| Août, 2 semaines | sam. 1er août 9 h 44 → jeu. 13 août 19 h 04 | sam. 1er août 10 h → ven. 14 août 21 h | 323 h | pas de chauffage : intact | pas de chauffage | nuit du 13 au 14 |
| Août, 4 jours | dim. 23 août 7 h 39 → jeu. 27 août 11 h 01 | dim. 23 août 8 h → ven. 28 août 18 h | 130 h | pas de chauffage : intact | pas de chauffage | nuit du 27 au 28 |
| *Simulé : un week-end* | | *ven. 18 h → dim. 18 h* | *48 h* | *pas baissé* | *dim., 12 h* | *nuit du sam. au dim.* |
| *Simulé : 3 jours* | | *ven. 18 h → lun. 18 h* | *72 h* | *baissé ; refroidit à peine, avance 24 h (le minimum), relancé le dim. à 18 h* | *lun., 12 h* | *nuit du dim. au lun.* |

**Le flag et le compteur sont rarement d'accord, et c'est tout l'argument de cet article.** En février, le flag a été allumé cinq heures après notre départ, depuis la route. En août, il a été éteint la veille de notre arrivée, et le 27 août plus d'un jour trop tôt. En avril, un seul flag a couvert toute une semaine, alors que le compteur montre quelqu'un à la maison les 20 et 21 avril entre deux séjours. Un flag mis à la main relance tout au moment où on le touche, rarement au bon. Un retour écrit dans un agenda, et un retour anticipé détecté par la maison, corrigent exactement ces trois erreurs.

**Noël est le seul avec un plancher mesuré.** Il était à 17 °C, donc l'avance vaut (20 − 17) / 0,1 + 6 = 36 heures. L'historique de ce séjour montre que le plancher a mis environ 30 heures pour remonter de 17 à 19,8 °C : relancé 36 heures avant, il aurait été à 20 °C quelques heures avant qu'on ouvre la porte. C'est la marge qui fait son travail.

**Le week-end d'avril est une heure sous la ligne.** 71 heures : le plancher ne bouge pas. Le baisser aurait voulu dire environ 45 heures à 18 °C pour un plancher qui serait encore en train de refroidir au moment de la relance, et 26 heures de chauffe pour revenir. Avec un plancher, les courts séjours n'économisent presque rien, et c'est pour ça que le minimum de 72 heures existe.

**Les trois jours simulés montrent l'autre côté.** À 72 heures, le plancher est baissé, mais il refroidit si lentement qu'il est encore près de 19 °C au moment du calcul : le minimum de 24 heures s'applique, et la maison économise environ deux jours de chauffage au sol. C'est quelque part entre deux et trois jours que baisser un plancher commence à valoir le coup. Le vôtre mettra cette ligne ailleurs : mesurez-le.

Les cas simulés, Noël, et un séjour de 72 heures avec la sonde de température en panne (l'avance maximale de 72 heures mange alors tout le séjour, et le plancher n'est pas touché) ont rejoint le rejeu du package, qui compte maintenant 155 vérifications. Il couvre aussi ce que cette année n'a pas fourni : un retour déplacé depuis le téléphone, une consigne changée à la main, un redémarrage au milieu d'une relance, et un agenda oublié.

## La recette pour votre assistant

Votre chauffage, votre plancher (si vous en avez un) et vos ballons ne sont pas les miens. Ce qui voyage, c'est l'idée : donner la date du retour à la maison, et laisser chaque système remonter le temps depuis elle à sa propre vitesse. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant.

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : un mode vacances qui a la maison prête au retour prévu (Home Assistant)
Source : https://blog.mornati.net/fr/un-mode-vacances-qui-sait-quand-vous-rentrez/

Tu vas m'aider à construire ça dans MON Home Assistant. Ne copie pas les avances de quelqu'un d'autre : mesure mon chauffage.

AVANT D'ÉCRIRE QUOI QUE CE SOIT
1. Trouve mon mode vacances ou absence actuel (un helper, un groupe de présence, rien) et liste chaque automatisation qui le lit.
2. Liste les systèmes à baisser pendant l'absence et à relancer avant le retour : zones de chauffage (et leur type : plancher chauffant, radiateurs avec têtes thermostatiques, zone de pompe à chaleur, électrique), ballons d'eau chaude, autre chose.
3. Pour chaque zone de chauffage, mesure la vitesse de remontée en °C par heure dans mon historique : trouve une période passée où elle a été baissée puis relevée, et montre-moi la courbe. S'il n'y en a pas, dis-le-moi, et demande-moi de faire un essai.
4. Trouve comment Home Assistant connaît mes heures creuses et ma présence (personnes, trackers, et lesquels clignotent).
5. Pose-moi les questions utiles, puis attends mes réponses : les consignes de vacances, le séjour le plus court qui vaille la peine de baisser la zone la plus lente, combien de personnes comptent comme « la famille », comment je veux être prévenu.
Si tu n'as pas accès à mon Home Assistant, demande-moi ces informations au lieu de les supposer.

CE QUE JE VEUX
A. Un agenda local dédié aux séjours. N'importe quel événement = la famille est partie. Début de l'événement = départ, fin = retour prévu. Des événements avec heures (la fin d'un événement « journée entière » est minuit).
B. Le début de l'événement active le mode vacances ; la fin ne le désactive que si c'est l'agenda qui l'a activé ou si le retour prévu est passé. Toutes les heures pendant le séjour, relis l'événement en cours : si je l'ai déplacé depuis mon téléphone, mets à jour le retour et donne-moi les nouvelles heures de relance.
C. Activer le mode vacances à la main met le départ à maintenant ; le retour vient d'un helper de date sur le tableau de bord. Pas de retour valide = rien n'est relancé tant que le mode n'est pas désactivé (et la notification le dit).
D. Un capteur binaire par système, « encore baissé », que les automatisations existantes lisent à la place du mode vacances lui-même.
E. Zone la plus lente (par exemple un plancher chauffant) : avance = (consigne habituelle - température actuelle) / vitesse mesurée + marge, bornée entre un minimum et un maximum (chez moi : 0,1 °C/h, 6 h de marge, 24-72 h). Si la température n'est pas un nombre, prends le maximum (le confort gagne). Fige l'avance une fois la relance faite. Un séjour plus court qu'une durée minimale (chez moi : 72 h) ne baisse pas cette zone du tout.
F. Zones rapides (radiateurs avec têtes thermostatiques) : relance un nombre fixe d'heures avant le retour (chez moi : 6 h).
G. Ballons : relance dans la dernière nuit d'heures creuses qui finit avant le retour.
H. À la relance d'une zone, ne remets la consigne habituelle que si la consigne actuelle est encore celle des vacances ; si quelqu'un l'a changée, n'y touche pas et dis-le.
I. Retour anticipé : une fois que tout le monde est absent depuis 30 minutes (« maison vue vide »), n'importe qui à la maison depuis 10 minutes met fin au mode vacances. Avant « vue vide », rien ne l'arrête.
J. Agenda oublié : tout le monde absent depuis 24 heures, pas de mode vacances, pas d'événement -> une notification avec un bouton pour l'activer, une fois par absence.

GARDE-FOUS (non négociables)
- Chaque date et chaque décision qui doivent survivre à un redémarrage vivent dans des helpers.
- Une présence inconnue ou indisponible n'est jamais comptée comme « absente ».
- Un séjour prolongé de plus que l'avance maximale est une nouvelle décision (rebaisser, recalculer) ; un décalage de quelques heures garde la relance.
- Dans le doute (valeur manquante, pas de consigne habituelle), choisis le confort, pas l'économie.
- N'annonce les départs ou les retours nulle part en public, et garde les notifications sur mes propres téléphones.

CAS DE TEST (faits réels, décembre 2026)
1. 20 °C habituels, plancher à 18 °C, retour dimanche 18 h, 0,1 °C/h, marge 6 h -> plancher relancé à 20 °C le samedi à 16 h (avance de 26 h).
2. Température du plancher indisponible -> avance de 72 h.
3. Un séjour de 48 heures -> le plancher n'est pas baissé ; les chambres et les ballons le sont.
4. Retour déplacé du dimanche au mardi depuis le téléphone, pendant le séjour -> nouvelles heures de relance calculées et notifiées.
5. Retour décalé de 3 heures après la relance du plancher -> la relance est gardée, le plancher n'est pas rebaissé.
6. Consigne du plancher passée à 19 °C à la main pendant le séjour -> pas touchée à la relance, une notification le dit.
7. L'événement commence à 8 h, tout le monde est encore là à 8 h 30 -> le mode vacances reste actif ; à 10 h tout le monde est absent depuis 30 minutes ; à 15 h une personne rentre depuis 10 minutes -> retour anticipé, mode vacances désactivé, tout repart.
8. Retour à 5 h -> les ballons utilisent la nuit d'heures creuses d'avant, pas celle qui finit après le retour.

MÉTHODE
Montre-moi d'abord les vitesses de remontée que tu as mesurées et tes questions. Ensuite écris le package avec mes entités et explique chaque avance. Rejoue-le sur un faux séjour (départ, retour modifié, retour anticipé) avant de compter dessus, et journalise la température du plancher et chaque décision pour pouvoir vérifier le premier vrai retour.
~~~~~


Deux conseils. Mesurez d'abord votre système le plus lent : sa vitesse de remontée décide de tout. Et mettez le séjour dans un agenda modifiable depuis votre téléphone : la date de retour qui bouge, c'est le cas normal, pas l'exception.

## Comment c'est fait

Le package a été écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant, qui a utilisé l'historique du plancher d'un séjour de l'hiver dernier pour obtenir les 0,1 °C par heure, puis a écrit la gestion de l'agenda, les trois avances, les pièges et le rejeu de 155 vérifications. Il est arrivé à la maison par le [circuit Git de l'article d'hier](https://blog.mornati.net/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/). Ma part a été de répondre à ses questions sur notre façon de voyager. Et de garder nos prochaines dates de voyage loin de ce blog : les passées ne risquent rien.
