---
title: "Un agent qui lit mon Home Assistant : ce que MCP a apporté aux articles de la semaine, et où ça s'arrête"
categories:
- smart-home
- ai-coding-agents
tags:
- home-assistant
- mcp
- leanproxy
- claude-code
- self-hosting
- privacy
- ai
- prompt
date: '2026-12-14T07:00:00.000000+00:00'
draft: false
slug: un-agent-qui-lit-mon-home-assistant-mcp-en-local
translationKey: home-assistant-mcp-local
cover: cover.jpg
showHero: true
keyfigure: 'Environ 80 outils, chargés seulement au besoin, rien dans un cloud'
description: "Chaque chiffre des six articles de cette semaine (les pics du Linky, les litres de la nuit, les deux voitures, la courbe de la cave) a été lu dans mon Home Assistant par un agent, via un serveur MCP qui tourne à la maison. Trois façons de faire existent aujourd'hui : le serveur MCP de Home Assistant lui-même, le ha-mcp de la communauté, et mon propre fork, hass-mcp, qui n'a pas bougé depuis juin. Ce que chacun apporte, ce que la semaine m'a appris de leurs limites, la question que je n'ai pas tranchée, et une recette pour le mettre en place en local avec votre assistant IA."
summary: "Le montage derrière cette semaine : Claude atteint Home Assistant via leanproxy-mcp sur ma machine, qui ne charge les outils de ha-mcp que quand une tâche en a besoin. Ce qui a marché (historique et statistiques long terme, recherche dans les entités et la configuration, états actuels), ce qui n'a pas marché (les packages YAML sont invisibles pour l'API de configuration, dix jours d'historique détaillé), la séparation qui en est sortie (l'agent lit les données par MCP, et écrit le code par Git), ce qui a changé dans le serveur MCP intégré de Home Assistant en 2026.11, et pourquoi mon fork hass-mcp est maintenant une question."
projects:
- leanproxy-mcp
---

Les articles de cette semaine étaient pleins de chiffres : le relevé le plus haut du Linky, dix nuits à 0,0 L d'eau, le plateau de chaque voiture, la cave qui passe de 92 à 88 % et revient. Aucun n'a été tapé à la main. **Un agent les a lus dans mon Home Assistant**, pendant l'écriture des articles, via un serveur MCP qui tourne à la maison.

MCP (le Model Context Protocol), c'est la façon dont un assistant IA reçoit des outils : « donne-moi l'historique de ce capteur », « cherche ce mot dans les automatisations ». Pour Home Assistant, plusieurs serveurs proposent ces outils. J'en ai utilisé trois, et j'en maintiens un. Cet article raconte ce que la semaine m'a appris.

## Le montage

*   **Claude Code** sur mon portable, là où s'écrivent les articles et la configuration.
*   **[leanproxy-mcp](/fr/votre-contexte-dentree-mcp-quels-ides-font-du-lazy-loading-et-comment-leanproxy-le-garde-plat/)**, ma passerelle MCP, sur le portable aussi. Elle tient les connexions à plusieurs serveurs MCP et n'expose leurs outils **que quand une tâche les demande** : une session sur le blog ne transporte pas pour rien la description d'environ 80 outils Home Assistant dans son contexte.
*   **[ha-mcp](https://github.com/homeassistant-ai/ha-mcp)**, le serveur « unofficial and awesome » de la communauté, qui parle à Home Assistant sur mon réseau.

Rien de tout ça ne passe par un service cloud, ni le mien ni le leur : le modèle est dans le cloud, bien sûr, mais la connexion à la maison part de ma machine et arrive sur mon réseau. C'était ma seule exigence.

{{< dav file="ha-mcp-flow" caption="Qui lit quoi : les données par MCP, le code par Git. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

## Ce que ça a apporté aux articles

| Article | Ce que l'agent a lu par MCP |
|---|---|
| Délestage | 15 jours d'état du délesteur : aucune coupure |
| Compteur d'eau | les statistiques par jour et par heure du compteur, l'état de chaque capteur de fuite |
| Deux voitures | la voiture verrouillée et l'énergie du mois, session par session |
| Cave | les statistiques d'humidité par semaine et par heure, l'historique du cycle de nuit, l'énergie de la prise |
| GitOps | (l'API GitHub, pas MCP) |
| Mode vacances | l'état actuel du mode et de ses helpers |

Trois outils ont fait l'essentiel du travail : **l'historique** (y compris les statistiques long terme de l'enregistreur, par heure et par jour, qui survivent bien après la purge de l'historique détaillé), **la recherche** (par entité, et dans les automatisations et les scripts), et **l'état actuel** de quelques entités à la fois.

## Où ça s'est arrêté

**Le YAML est invisible.** La plupart de mes automatisations vivent dans des packages YAML, versionnés dans Git. L'API de configuration de Home Assistant ne sert que les automatisations créées dans l'interface. Quand l'agent a cherché « délestage », le serveur l'a dit clairement : 116 automatisations et 41 scripts non examinés, parce qu'ils sont en YAML. Les entités qu'ils créent sont visibles, leur historique aussi, mais pas leur logique.

**Dix jours de détail.** Mon enregistreur garde dix jours d'états détaillés. Au-delà, il ne reste que les statistiques long terme, qui n'existent que pour les capteurs numériques avec une classe d'état. Pour un booléen (le délesteur a-t-il agi en novembre ?), il n'y a pas de réponse au-delà de dix jours.

**Administrateur par défaut.** ha-mcp agit avec le compte administrateur qu'on lui donne. Parmi ses outils, beaucoup écrivent : redémarrer Home Assistant, supprimer un appareil, modifier un tableau de bord, créer une automatisation. Cette semaine, l'agent n'a fait que lire. Mais rien de technique ne l'y obligeait.

## La séparation qui en est sortie

Les deux premières limites ont donné la réponse à la troisième. **L'agent lit les données par MCP, et il écrit le code par Git.**

*   Pour comprendre ce que fait la maison, l'agent lit le YAML dans le [dépôt de configuration](/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/) : c'est là qu'est la logique, avec ses commentaires et ses tests.
*   Pour savoir ce que la maison a fait, il interroge Home Assistant par MCP : états, historique, statistiques.
*   Pour changer quoi que ce soit, il ouvre une pull request, qu'une CI démarre et que je fusionne.

Cette séparation me dit aussi ce que j'attends d'un serveur MCP pour Home Assistant : **d'excellentes lectures** (historique, statistiques, recherche, traces, journaux), et des écritures que je peux couper.

## Trois serveurs, et une question

**Le serveur MCP de Home Assistant lui-même.** Il est intégré, et il a commencé avec l'API Assist : il pilote et lit les entités exposées à l'assistant vocal. Ce n'était pas assez pour ce genre de travail : pas d'historique, pas de configuration. D'après un comparatif de la communauté, la 2026.11 a ajouté un second type d'accès, l'API Home Assistant, qui atteint tout. Je ne l'ai pas encore essayé.

**ha-mcp.** Environ 80 outils dans ma session, de l'historique et des statistiques aux traces d'automatisations, aux sauvegardes et à la nouvelle Marketplace. C'est lui qui a fait le travail de la semaine, et il l'a bien fait.

**Mon fork, hass-mcp.** Je l'ai forké il y a un an, découpé en modules, j'ai regroupé 92 outils en 15 outils unifiés, ajouté des tests, un cache et une recherche vectorielle. Sa dernière fonctionnalité date de juin. Cette semaine, je ne l'ai pas utilisé une seule fois.

La question que je me pose depuis novembre est donc plus nette : vaut-il la peine de remettre hass-mcp à niveau, ou est-il temps de dire que ha-mcp, et peut-être Home Assistant lui-même, font le travail ? La semaine penche d'un côté. Avant de décider, j'aimerais passer le nouvel accès du serveur intégré sur les mêmes tâches.

## La recette pour votre assistant

Votre Home Assistant, votre machine et votre client ne sont pas les miens. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez) : elle met en place une connexion MCP locale et vérifie ce qu'elle peut voir et ne pas voir, avant que vous comptiez dessus.

{{< ai-prompt >}}

Deux conseils. Demandez au serveur ce qu'il n'a pas pu voir, à chaque fois : les avertissements sont la partie la plus utile de la réponse. Et gardez les écritures derrière quelque chose que vous relisez, quoi que le serveur propose.

## Comment c'est fait

Cet article a été écrit par la même session Claude Code que les six autres, à partir de ce qu'elle a fait pendant la semaine : chaque appel MCP, ses réponses et ses avertissements, plus l'historique du dépôt hass-mcp. Ma part : l'exigence que rien ne passe par un cloud que je ne contrôle pas, et la question sur mon fork, à laquelle il me reste à répondre.
