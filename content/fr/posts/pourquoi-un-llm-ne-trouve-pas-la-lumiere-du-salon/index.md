---
title: "Chercher dans la maison (1/4) : pourquoi un LLM ne trouve pas la lumière du salon"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- rag
date: '2026-12-15T18:00:00+01:00'
draft: false
slug: pourquoi-un-llm-ne-trouve-pas-la-lumiere-du-salon
translationKey: home-search-01
series:
- Chercher dans la maison
series_order: 1
cover: cover.jpg
showHero: true
keyfigure: 'Toute la maison : environ 920 000 tokens. Une recherche : environ 1 000.'
description: "« Éteins la lumière du salon. » Pour un assistant IA branché sur Home Assistant, la phrase est simple et le problème ne l'est pas : il faut trouver, parmi 4 782 entités, celle qui s'appelle light.light_salon. Tout lui donner coûte environ 920 000 tokens et noie l'information. Lui laisser deviner le nom ne marche qu'une fois sur six. Premier article d'une série en quatre parties qui part de ma maison pour expliquer simplement l'ontologie, la recherche vectorielle et la recherche hybride, avec des chiffres mesurés."
summary: "Un LLM ne connaît pas ma maison : il lit ce qu'on lui donne, dans une fenêtre limitée, et lit moins bien ce qui est au milieu. Dans Home Assistant, les noms sont écrits par les intégrations, à moitié en anglais, et la pièce est presque toujours rangée sur l'appareil, pas sur l'entité. Ce qui coûte de tout lui donner, pourquoi la recherche par sous-chaîne échoue cinq fois sur six, et le banc de 60 questions qui servira de fil rouge à la série."
---

Vous dites à votre assistant : **« Éteins la lumière du salon. »** Il appelle un outil de Home Assistant, la lumière s'éteint, tout le monde est content. Entre les deux, pourtant, il a fallu répondre à une question qui n'a rien d'évident : **laquelle, parmi les 4 782 choses que ma maison connaît, est « la lumière du salon » ?**

Chez moi, la réponse s'appelle `light.light_salon`. Elle aurait pu s'appeler `light.hue_color_lamp_3`, ou `switch.cave_02` (c'est le cas d'une lumière de ma cave, branchée sur un interrupteur). Le modèle ne le sait pas. Il ne connaît pas ma maison : il ne connaît que ce qu'on lui donne à lire.

Cette série part de ce problème très concret pour expliquer trois idées qu'on croise partout dès qu'on branche un LLM sur des données : **l'ontologie**, **la recherche vectorielle** et **la recherche hybride**. Le terrain, c'est ma maison et [hass-mcp](https://github.com/mmornati/hass-mcp), le serveur MCP pour Home Assistant que je maintiens, dont la version 1.1 fait exactement ce travail ([je l'ai présentée hier](/fr/un-agent-qui-lit-mon-home-assistant-mcp-en-local/)). Chaque article commence par les bases et finit par les chiffres. Vous pouvez vous arrêter à la fin de « En clair » : vous aurez l'essentiel.

1. **Pourquoi un LLM ne trouve pas la lumière du salon** (cet article) : le problème, et comment on le mesure.
2. **Une maison, c'est un graphe** : ce qu'est une ontologie, et ce qu'elle change pour la recherche.
3. **Chercher par le sens** : les embeddings, ce qu'ils trouvent et ce qu'ils ratent.
4. **Mots et sens** : la recherche hybride, et le banc d'essai complet.

## En clair

### Un LLM lit, il ne fouille pas

Un modèle de langage ne va pas regarder dans votre Home Assistant. Il reçoit du texte, il produit du texte. Tout ce qu'il sait de votre maison à un instant donné, c'est ce qui se trouve dans sa **fenêtre de contexte** : la conversation, la description des outils dont il dispose, et ce que ces outils lui ont renvoyé.

C'est pour ça qu'existent les outils, et le protocole qui les transporte, **MCP** (le Model Context Protocol, publié par Anthropic fin 2024). Le modèle ne fouille pas : il demande. « Cherche les entités qui correspondent à *lumière du salon*. » Un programme fait la recherche, et lui renvoie quelques lignes. Le modèle lit ces lignes, choisit, et appelle l'outil suivant (« éteins `light.light_salon` »).

```mermaid
sequenceDiagram
  participant V as Vous
  participant L as LLM
  participant S as Serveur MCP (hass-mcp)
  participant H as Home Assistant
  V->>L: « Éteins la lumière du salon »
  L->>S: search_entities("lumière du salon")
  S->>H: registres et états
  S-->>L: 10 résultats, ~1 000 tokens
  L->>S: call_service(light.turn_off, light.light_salon)
  S->>H: light.turn_off
  L-->>V: « C'est éteint. »
```

Tout le problème tient dans la flèche du milieu : **ces dix lignes-là doivent contenir la bonne**. Si la bonne entité n'y est pas, le modèle ne peut pas l'inventer. Il prendra la moins mauvaise, ou il vous posera une question, ou il s'excusera. Le travail de l'outil de recherche, c'est de trouver 10 lignes justes parmi 4 782.

Dans le jargon, ça s'appelle la **recherche d'information** (*retrieval*), et c'est le « R » de **RAG** (*Retrieval-Augmented Generation*) : avant de générer une réponse, on va chercher les bons morceaux d'information et on les met sous les yeux du modèle. Une maison connectée est un cas d'école : beaucoup d'objets, des noms peu parlants, et des questions posées en langage courant.

### Pourquoi ne pas tout lui donner ?

La tentation est évidente : si le modèle ne voit que ce qu'on lui donne, donnons-lui toute la maison. J'ai mesuré ce que ça représente chez moi.

| Ce qu'on donne au modèle | Taille | Tokens (environ) |
|---|---|---|
| Tous les états, avec leurs attributs (`/api/states`) | 2,37 Mo | **922 000** |
| Seulement l'identifiant, le nom et l'état de chaque entité | 574 Ko | 183 000 |
| Une réponse de recherche de hass-mcp (10 résultats) | 2 à 3 Ko | **700 à 1 000** |

Un **token**, c'est l'unité dans laquelle un modèle lit le texte : en gros un morceau de mot. On paie à l'unité, et la fenêtre de contexte en a une limite, souvent 200 000. Le tableau complet ne rentre donc pas. Même la version réduite à l'extrême, sans aucun attribut, en prendrait presque toute la place, à chaque question.

Et même quand ça rentre, ça ne marche pas bien. Des chercheurs de Stanford ont montré en 2023 qu'un modèle à qui l'on donne 20 documents, dont un seul contient la réponse, trouve la réponse **75,8 %** du temps quand ce document est en premier, et **53,8 %** quand il est au milieu. C'est moins que les 56,1 % qu'il obtient sans aucun document. L'article s'appelle, justement, *Lost in the Middle*. Noyer le modèle sous l'information est donc pire que ne rien lui donner.

D'où le principe qui guide toute la série : **donner peu, mais juste.** Environ 1 000 tokens au lieu de 920 000, à condition que les bonnes lignes y soient.

### Pourquoi c'est difficile dans une maison

Trouver « la lumière du salon » paraît trivial. Trois choses le rendent difficile.

**Les noms ne sont pas les vôtres.** Ce sont les intégrations qui les écrivent, souvent en anglais, souvent à partir du modèle de l'appareil. Mon capteur d'humidité de la cave s'appelle `sensor.temperature_sensor_cave_humidity`. Le mot « humidité » n'y figure pas. Le mot « cave » si, par chance, parce que j'ai renommé l'appareil.

**Les mots de la question ne sont pas ceux du nom.** On demande « la lumière », le nom dit `light`. On demande « les spots », le nom dit `salon_spot_01`. On demande en italien « le tapparelle del soggiorno », le nom dit `cover.volets_salon`. On demande « où est-ce qu'il fait froid dehors », et la bonne réponse s'appelle `binary_sensor.freezing_outside` : aucun mot commun.

**La pièce n'est pas là où on la cherche.** Dans Home Assistant, la pièce d'une entité est presque toujours rangée sur son **appareil**. Chez moi, 1 896 entités ont une pièce. Pour 1 880 d'entre elles, la pièce vient de l'appareil, et seules 16 l'ont reçue directement. Un outil qui ne regarde que l'entité et son état ne sait donc presque jamais où elle se trouve.

## Sous le capot

### Ce que fait la recherche la plus simple

La plupart des serveurs MCP pour Home Assistant proposent une recherche par **sous-chaîne** : on garde les entités dont l'identifiant ou le nom contient le texte demandé. C'est rapide (moins d'une milliseconde) et parfaitement prévisible. Si vous demandez `salon`, vous aurez tout ce qui contient `salon`.

Mais un modèle ne pose pas `salon`. Il pose la question qu'on lui a posée, ou une reformulation : « lumière du salon ». Aucun nom ne contient cette chaîne exacte, et la recherche rend une liste vide. Le modèle peut alors réessayer avec d'autres mots, ce qu'il fait souvent : `salon`, puis `light salon`, puis `lumiere`. Chaque essai est un aller-retour, et chacun coûte du temps et des tokens. Et quand il finit par chercher `salon`, il reçoit 243 entités (enceintes, volets, capteurs, automatisations) sans savoir laquelle est la lumière.

### Mesurer au lieu de deviner

Pour savoir si une recherche est meilleure qu'une autre, il faut des questions et des bonnes réponses connues à l'avance. J'ai donc construit un **banc d'essai** sur une copie figée de ma maison (prise le 12 décembre 2026 : 4 étages, 30 pièces, 598 appareils, 3 105 entités indexables).

*   **60 questions**, en cinq familles : 10 **noms exacts** (« prise cave à vin »), 14 **pièce et genre** (« humidité de la cave »), 12 **autres langues** (en anglais et en italien, sur une maison nommée en français et en anglais), 14 **paraphrases** (« le linge est-il sec ») et 10 **commandes** (« éteins les spots du salon »).
*   **Les bonnes réponses** ont été choisies en lisant les registres de Home Assistant, pas en regardant ce que trouvait un moteur. Ensuite, comme dans les campagnes d'évaluation TREC, j'ai mis en commun les cinq premiers résultats de chaque moteur et relu ceux qui n'étaient pas dans la liste. Cette relecture a ajouté 36 bonnes réponses oubliées (les trois lumières de la cuisine, par exemple), sur 16 questions. Sans elle, un moteur aurait été pénalisé pour avoir trouvé une bonne réponse que je n'avais pas vue.
*   **Les mesures** : le premier résultat est-il juste (*hit@1*) ? Une bonne réponse est-elle dans les cinq premiers (*hit@5*) ? Et le **MRR** (*Mean Reciprocal Rank*) : une question vaut 1 si la première bonne réponse est en tête, 1/2 si elle est deuxième, 1/3 si elle est troisième, 0 si elle n'est pas trouvée, et on fait la moyenne. Pour un assistant qui prend souvent le premier résultat, c'est la mesure qui compte.
*   **Les marges d'erreur** : 60 questions, c'est peu. Chaque chiffre de la série vient avec un intervalle de confiance à 95 %, calculé par *bootstrap* (on retire 10 000 fois 60 questions au hasard parmi les 60, avec remise, et on regarde comment le résultat varie). Quand deux moteurs sont à moins de 0,05 l'un de l'autre, je dirai que je ne sais pas lequel est meilleur.

## Les chiffres

Le premier moteur du banc est la recherche par sous-chaîne.

| Famille de questions | MRR de la sous-chaîne |
|---|---|
| Noms exacts | 1,00 |
| Pièce et genre | 0,00 |
| Autres langues | 0,00 |
| Paraphrases | 0,00 |
| Commandes | 0,00 |
| **Les 60 questions** | **0,17** (intervalle 0,08 à 0,27) |

C'est net : **la sous-chaîne trouve ce qu'on nomme exactement, et rien d'autre.** Une question sur six. Les dix questions qu'elle réussit sont celles où j'ai recopié un morceau du nom. Dès que la question ressemble à une vraie phrase, elle échoue.

À l'autre bout, le moteur actuel de hass-mcp (des mots, un graphe de la maison, un vocabulaire multilingue et, en option, des vecteurs) obtient un MRR de **0,78** sur les mêmes questions, et la bonne réponse est en tête trois fois sur quatre. Pour 1 000 tokens environ par réponse, et environ 190 millisecondes par recherche sur mon portable.

Les trois prochains articles démontent cet écart, pièce par pièce. Avec une surprise : la pièce qui rapporte le plus n'est pas celle qu'on croit.

## À retenir

*   Un LLM ne connaît de votre maison que ce qu'un outil lui renvoie. **La qualité de la recherche fixe le plafond de la réponse.**
*   Tout lui donner ne marche pas : 922 000 tokens chez moi, et un modèle qui lit moins bien le milieu d'un long texte.
*   Dans Home Assistant, les noms sont écrits par les machines, et la pièce est presque toujours sur l'appareil. Une recherche qui ne regarde que le nom de l'entité passe à côté de presque tout.
*   La recherche par sous-chaîne répond juste à une question sur six. On peut mesurer mieux que « ça a l'air de marcher » : 60 questions, des bonnes réponses vérifiées, et des marges d'erreur.

**Prochain article, jeudi :** une maison, c'est un graphe. Ce qu'est une ontologie, expliqué avec des étages, des pièces et des ampoules, et ce qu'elle rapporte en chiffres.

## Comment c'est fait

Les tailles viennent d'une lecture de `/api/states` sur ma maison, le 12 décembre 2026. Les tokens sont comptés avec le tokenizer `o200k_base` de tiktoken. Celui de Claude est différent, mais l'ordre de grandeur est le même. Le banc d'essai est un script Python qui appelle le code de hass-mcp 1.1.3 sur une copie figée des registres, sur un MacBook à puce M4. Les questions et les bonnes réponses ont été écrites par Claude, à partir des registres, puis relues par moi. Le texte a été écrit avec Claude Code, et chaque chiffre vient d'une mesure faite ce jour-là.

## Sources

*   N. F. Liu et al., [*Lost in the Middle: How Language Models Use Long Contexts*](https://arxiv.org/abs/2307.03172), TACL 12, 2024. Les chiffres cités viennent de l'expérience à 20 documents avec GPT-3.5-Turbo.
*   P. Lewis et al., [*Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*](https://arxiv.org/abs/2005.11401), NeurIPS 2020.
*   Anthropic, [*Introducing the Model Context Protocol*](https://www.anthropic.com/news/model-context-protocol), 25 novembre 2024.
*   E. M. Voorhees, [*The TREC-8 Question Answering Track Report*](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf), TREC-8, 1999 (définition du MRR).
*   B. Efron, R. J. Tibshirani, *An Introduction to the Bootstrap*, Chapman & Hall, 1993.
*   Home Assistant, [les registres d'entités, d'appareils, de pièces et d'étages](https://www.home-assistant.io/blog/2024/04/03/release-20244/) (étages et étiquettes depuis la 2024.4).
*   [hass-mcp](https://github.com/mmornati/hass-mcp) et sa [documentation sur la recherche](https://mmornati.github.io/hass-mcp/home-search/).
