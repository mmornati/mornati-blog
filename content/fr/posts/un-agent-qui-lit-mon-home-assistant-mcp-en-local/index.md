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
- hass-mcp
- prompt
date: '2026-12-14T07:00:00.000000+00:00'
draft: false
slug: un-agent-qui-lit-mon-home-assistant-mcp-en-local
translationKey: home-assistant-mcp-local
cover: cover.jpg
showHero: true
keyfigure: 'Environ 80 outils, chargés seulement au besoin, rien dans un cloud'
description: "Chaque chiffre des six articles de cette semaine (les pics du Linky, les litres de la nuit, les deux voitures, la courbe de la cave) a été lu dans mon Home Assistant par un agent, via un serveur MCP qui tourne à la maison. Trois façons de faire existent aujourd'hui : le serveur MCP de Home Assistant lui-même, le ha-mcp de la communauté, et mon propre fork, hass-mcp, qui n'avait pas bougé depuis juin. Ce que chacun apporte, ce que la semaine m'a appris de leurs limites, ce que j'ai refait dans le fork ensuite (un mode lecture seule, un graphe de la maison, une recherche par le sens), et une recette pour le mettre en place en local avec votre assistant IA."
summary: "Le montage derrière cette semaine : Claude atteint Home Assistant via leanproxy-mcp sur ma machine, qui ne charge les outils de ha-mcp que quand une tâche en a besoin. Ce qui a marché (historique et statistiques long terme, recherche dans les entités et la configuration, états actuels), ce qui n'a pas marché (les packages YAML sont invisibles pour l'API de configuration, dix jours d'historique détaillé), la séparation qui en est sortie (l'agent lit les données par MCP, et écrit le code par Git), ce qui a changé dans le serveur MCP intégré de Home Assistant en 2026.11, et ce que mon fork hass-mcp fait depuis sa version 1.1 : un mode lecture seule que le modèle ne peut pas lever, un graphe de la maison, une recherche d'entités par mots et par vecteurs en local, et des secrets retirés des réponses."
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

**Mon fork, hass-mcp.** Je l'ai forké il y a un an, découpé en modules, j'y ai ajouté des tests, un cache et une recherche vectorielle. Sa dernière fonctionnalité datait de juin. Pendant la semaine de ces articles, je ne l'ai pas utilisé une seule fois.

La question que je me posais depuis novembre était donc : vaut-il la peine de remettre hass-mcp à niveau, ou est-il temps de dire que ha-mcp, et peut-être Home Assistant lui-même, font le travail ? La semaine y a répondu d'une façon que je n'attendais pas : elle m'a donné la liste précise de ce que j'attends d'un tel serveur. Entre le 9 et le 11 décembre, cette liste est devenue du code dans le fork.

## Ce que hass-mcp fait maintenant

La [version 1.1](https://github.com/mmornati/hass-mcp/releases) a une [documentation](https://mmornati.github.io/hass-mcp/) refaite, avec la [liste des 52 outils](https://mmornati.github.io/hass-mcp/tools/) (ils étaient 92 avant le regroupement). C'est elle qui est branchée derrière leanproxy pendant que je termine cet article.

![La page d'accueil de la documentation de hass-mcp : « Ask your home why, not only what », avec un exemple de question et les appels d'outils qui y répondent](hass-mcp-docs.webp "La nouvelle documentation de hass-mcp. L'exemple de droite est une illustration : la maison est inventée, les outils sont réels. Source : [mmornati.github.io/hass-mcp](https://mmornati.github.io/hass-mcp/).")

**Des écritures que je peux couper.** Un réglage, `HASS_MCP_READ_ONLY=true`, lu au démarrage du serveur ; aucun outil ne peut le changer ensuite. Deux couches indépendantes s'appliquent. Les 16 outils qui ne font qu'écrire ne sont pas exposés : le modèle ne les voit même pas. Et chaque requête HTTP, chaque commande WebSocket est comparée à une liste de lectures connues avant de quitter le serveur : un outil mal classé ne peut toujours pas écrire. Dans ma session, il reste 36 outils sur 52, et `get_server_mode` dit lesquels. C'est la réponse à « administrateur par défaut ». Détails : [le mode lecture seule](https://mmornati.github.io/hass-mcp/read-only/).

**Plus loin que dix jours.** `get_history` choisit sa source selon la période demandée : l'historique détaillé pour les dix derniers jours, puis VictoriaMetrics si Home Assistant y exporte ses états, sinon les statistiques long terme. Chaque réponse dit d'où viennent les données. Un booléen de novembre a donc une réponse, à condition que l'export existe et soit joignable. Le soir de cette mise à jour, le mien ne l'était pas, et la réponse l'a dit (`fallback_reason`) au lieu de rendre une liste vide sans explication. Détails : [historique et données long terme](https://mmornati.github.io/hass-mcp/history-metrics/).

**Un graphe de la maison.** L'état d'une entité ne dit pas dans quelle pièce elle se trouve. Cette information est dans les registres de Home Assistant, le plus souvent sur l'appareil et non sur l'entité. hass-mcp joint les étages, les pièces, les appareils, les entités et les étiquettes en un seul graphe : une petite ontologie de la maison, où chaque entité a son nom, son genre, sa pièce, son étage, son appareil et ses alias. Chez moi, `get_home_structure` rend 4 étages, 30 pièces, 598 appareils et 4 786 entités, dont 1 896 ont une pièce.

**Une recherche qui comprend la question.** Sur ce graphe, `search_entities` en mode `hybrid` cherche d'abord par mots. Il ignore les accents et les pluriels, lit les noms techniques comme des mots, et sait quel genre de chose un mot désigne, en français, en anglais et en italien. « humidité de la cave » trouve les capteurs d'humidité de la cave, alors que leurs noms sont en anglais (`temperature_sensor_cave Humidity`) : « humidité » est reconnu comme un genre de capteur, « cave » comme un nom. Tout cela marche avec l'installation de base, sans modèle ni base vectorielle.

![La section de la documentation sur le graphe de la maison : la requête « température étage » trouve un capteur par son étage, sa pièce et son appareil](hass-mcp-home-graph.webp "Le graphe relie l'étage, la pièce, l'appareil et l'entité : la recherche trouve un capteur dont le nom ne dit ni « température » ni « étage ». Illustration tirée de la documentation, la maison est inventée.")

**Un index vectoriel, en option et en local.** La recherche par mots ne peut pas relier « où est-ce qu'il fait froid dehors » à un capteur qui ne partage aucun mot avec la question. Un index vectoriel le peut. Il s'installe en option : [Chroma](https://www.trychroma.com/) et un modèle d'embedding multilingue qui tourne sur ma machine. Rien ne part chez un tiers. L'index s'est construit tout seul à la première recherche : 3 107 entités, prêtes le temps que je pose la question suivante. Seules les entités principales sont indexées, par leur description (nom, genre, pièce, étage, appareil), jamais par leur état. À la question sur le froid, le premier résultat est `binary_sensor.freezing_outside`, devant la température ressentie et la température extérieure, et la réponse dit quel moteur l'a produite : `words+vectors`. Détails : [graphe de la maison et recherche d'entités](https://mmornati.github.io/hass-mcp/home-search/).

**Des secrets qui ne sortent pas.** Tout ce qu'un outil rend est lu par un modèle, et un modèle peut être manipulé par un texte qu'il lit (un nom d'entité, un événement de calendrier). Les mots de passe, les jetons, les clés d'API et les identifiants de webhook sont donc remplacés par `<redacted>` dans chaque réponse, et les clés des réseaux Zigbee et Thread ne sont jamais rendues. La documentation dit aussi ce que ce filtre ne voit pas : [protéger les secrets](https://mmornati.github.io/hass-mcp/security/).

**Ce qui n'a pas changé.** La logique de mes automatisations YAML reste hors de portée de l'API. J'ai demandé à hass-mcp la configuration de l'automatisation de délestage : il a rendu un 404. L'entité et sa dernière exécution sont visibles, la logique non. Sur ce point, l'avertissement de ha-mcp, qui comptait ce qu'il n'avait pas pu examiner, était plus utile. La séparation reste donc la même : les données par MCP, le code par Git. Et je n'ai toujours pas essayé le nouvel accès du serveur intégré.

## La recette pour votre assistant

Votre Home Assistant, votre machine et votre client ne sont pas les miens. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez) : elle met en place une connexion MCP locale et vérifie ce qu'elle peut voir et ne pas voir, avant que vous comptiez dessus.

{{< ai-prompt >}}

Deux conseils. Demandez au serveur ce qu'il n'a pas pu voir, à chaque fois : les avertissements sont la partie la plus utile de la réponse. Et gardez les écritures derrière quelque chose que vous relisez, quoi que le serveur propose.

## Comment c'est fait

Cet article a été écrit par la même session Claude Code que les six autres, à partir de ce qu'elle a fait pendant la semaine : chaque appel MCP, ses réponses et ses avertissements, plus l'historique du dépôt hass-mcp. Il a été mis à jour le 11 décembre, après la version 1.1 du fork : les chiffres de la section sur hass-mcp viennent d'appels faits ce jour-là sur ma maison, en lecture seule. Ma part : l'exigence que rien ne passe par un cloud que je ne contrôle pas, et la décision de reprendre le fork.
