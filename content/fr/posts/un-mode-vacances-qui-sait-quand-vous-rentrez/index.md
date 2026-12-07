---
title: "Un mode vacances qui sait quand vous rentrez : une maison chaude à l'arrivée, pas trois jours après"
categories:
- smart-home
tags:
- home-assistant
- heating
- heat-pump
- underfloor-heating
- water-heater
- calendar
- automation
- ai
- prompt
date: '2026-12-13T07:00:00.000000+00:00'
draft: false
slug: un-mode-vacances-qui-sait-quand-vous-rentrez
translationKey: holiday-mode-return
cover: cover.jpg
showHero: true
keyfigure: 'Plancher : 0,1 °C par heure. Chambres : jusqu’à 1,8 °C.'
description: "Mon ancien mode vacances baissait les chambres au départ et remettait tout à notre arrivée, et ne touchait jamais au plancher chauffant, trop lent pour être relancé. Le nouveau lit un retour prévu dans un agenda, calcule quand chaque système doit repartir, et a le plancher, les chambres et l'eau chaude prêts à l'arrivée. Les règles, les pièges (un retour anticipé, un séjour prolongé, un agenda oublié), et une recette à donner à votre assistant IA."
summary: "Départ et retour viennent d'un événement d'un agenda dédié (modifiable depuis le téléphone pendant le séjour). Trois systèmes, trois avances : le plancher a une avance calculée, (consigne habituelle − température actuelle) / 0,1 °C/h + 6 h, entre 24 et 72 h ; les chambres repartent 6 heures avant ; les ballons utilisent la dernière nuit d'heures creuses qui finit avant le retour. Un séjour de moins de 72 heures ne baisse pas le plancher du tout. Retour anticipé, séjour prolongé, changements à la main respectés, agenda oublié. 121 vérifications, et pas encore de vrai voyage."
---

Il y a quatre ans, j'ai écrit un [petit script de simulation de présence](/home-assistant-simple-presence-simulation-script/), et quelques jours plus tard une façon de [piloter des automatisations depuis un agenda Google](/home-assistant-control-automation-with-google-calendar/). La maison avait un mode vacances : au départ, les chambres passaient en éco, les ballons s'arrêtaient, les lumières faisaient semblant. Au retour, tout redevenait normal. Et le rez-de-chaussée n'était jamais baissé du tout.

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

{{< dav file="holiday-mode-flow" caption="De l'événement d'agenda à une maison chaude. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

## Les pièges

**Un retour anticipé.** Une fois que les quatre personnes sont absentes depuis 30 minutes, la maison est « vue vide ». Ensuite, n'importe lequel d'entre nous à la maison depuis 10 minutes met fin au mode vacances, quoi que dise l'agenda. Avant que la maison ait été vue vide (l'événement a commencé, on fait encore les valises), rien ne l'arrête. Certains téléphones sont suivis par le WiFi et clignotent, d'où les délais ; une présence inconnue n'est jamais comptée comme absente.

**Un séjour prolongé de plusieurs jours.** La relance du plancher est une décision, et elle est gardée si le retour bouge de quelques heures. Si le retour s'éloigne de plus que l'avance maximale, c'est une nouvelle décision : le plancher est rebaissé et une nouvelle heure de relance est calculée.

**Quelqu'un change une consigne à la main.** Quand le plancher est relancé, il ne revient à la consigne habituelle que si sa consigne est encore celle des vacances. Si quelqu'un l'a changée (depuis le téléphone, par exemple), on n'y touche pas et une notification le dit.

**On oublie l'agenda.** Si nous sommes tous les quatre absents depuis 24 heures, que le mode vacances est désactivé et qu'aucun événement n'est en cours, je reçois une notification avec un bouton : « activer le mode vacances ». Une fois par absence.

**L'été.** Si la zone de la pompe à chaleur n'est pas en chauffage, rien n'est baissé. Si elle est indisponible au moment de baisser, une alerte le dit.

## Testé, pas encore vécu

Cette version est en service depuis le 6 décembre. Elle n'a pas encore connu de vrai séjour, et je ne vous dirai pas quand sera le premier. Le package est rejoué dans l'image Home Assistant de production avec chaque cas ci-dessus : **121 vérifications**, dont un retour modifié depuis le téléphone pendant le séjour, un court séjour qui ne touche pas au plancher, un retour anticipé, une consigne changée à la main, un redémarrage au milieu d'une relance, et un agenda oublié.

Les chiffres qui comptent (la vraie température du plancher quand on ouvre la porte) viendront du premier vrai retour. La température du plancher et chaque décision sont journalisées pour ça.

## La recette pour votre assistant

Votre chauffage, votre plancher (si vous en avez un) et vos ballons ne sont pas les miens. Ce qui voyage, c'est l'idée : donner la date du retour à la maison, et laisser chaque système remonter le temps depuis elle à sa propre vitesse. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant.

{{< ai-prompt >}}

Deux conseils. Mesurez d'abord votre système le plus lent : sa vitesse de remontée décide de tout. Et mettez le séjour dans un agenda modifiable depuis votre téléphone : la date de retour qui bouge, c'est le cas normal, pas l'exception.

## Comment c'est fait

Le package a été écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant, qui a utilisé l'historique du plancher d'un séjour de l'hiver dernier pour obtenir les 0,1 °C par heure, puis a écrit la gestion de l'agenda, les trois avances, les pièges et le rejeu de 121 vérifications. Il est arrivé à la maison par le [circuit Git de l'article d'hier](/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/). Ma part a été de répondre à ses questions sur notre façon de voyager. Et de garder nos dates de voyage loin de ce blog.
