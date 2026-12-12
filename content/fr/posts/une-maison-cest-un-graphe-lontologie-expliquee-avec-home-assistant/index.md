---
title: "Chercher dans la maison (2/4) : une maison, c'est un graphe"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- ontology
date: '2026-12-17T18:00:00+01:00'
draft: false
slug: une-maison-cest-un-graphe-lontologie-expliquee-avec-home-assistant
translationKey: home-search-02
series:
- Chercher dans la maison
series_order: 2
cover: cover.jpg
showHero: true
keyfigure: 'Le graphe et 28 concepts : MRR de 0,43 à 0,78, sans aucun modèle'
description: "Une ontologie, c'est une description explicite de ce qui existe dans un domaine et de la façon dont les choses sont reliées. Dans une maison : des étages qui contiennent des pièces, des pièces qui contiennent des appareils, des appareils qui exposent des entités, et des mots pour désigner chaque genre de chose. Ce que ça veut dire, pourquoi Home Assistant en a déjà une sans le dire, comment hass-mcp s'en sert pour chercher, et ce que ça rapporte : sur 60 questions, la recherche passe d'un MRR de 0,43 à 0,78, sans modèle d'IA."
summary: "Le mot fait peur, l'idée est simple : dire ce qui existe, de quel genre c'est, et comment c'est relié. Gruber, Brick, SAREF, Matter et SKOS en quelques lignes, puis la petite ontologie que hass-mcp construit à partir des registres de Home Assistant, et la recherche par mots qui s'appuie dessus. Les chiffres réservent une surprise : le graphe seul n'apporte presque rien, c'est avec le vocabulaire qu'il change tout. Et une erreur de vocabulaire, trouvée par le banc d'essai."
---

Dans [le premier article](/fr/pourquoi-un-llm-ne-trouve-pas-la-lumiere-du-salon/), on a vu le problème : pour qu'un assistant IA trouve « la lumière du salon » parmi les 4 782 entités de ma maison, il faut un outil qui lui rende dix lignes justes. Et la recherche la plus simple, par sous-chaîne, n'en trouve une bonne qu'une fois sur six.

Prenons une question du banc d'essai : **« humidité de la cave »**. Le capteur qui répond s'appelle `sensor.temperature_sensor_cave_humidity`. Le mot « humidité » n'y est pas, et rien dans l'entité elle-même ne dit qu'elle est dans la cave : c'est son appareil qui est rangé dans la pièce « Cave ». Pour la trouver, il faut savoir deux choses que le nom ne dit pas : **où elle est**, et **de quel genre elle est**.

C'est exactement ce qu'apporte une ontologie.

## En clair

### Une ontologie, c'est dire ce qui existe et comment c'est relié

Le mot vient de la philosophie, où il désigne l'étude de ce qui existe. En informatique, la définition la plus citée est celle de Tom Gruber, en 1993 : **une spécification explicite d'une conceptualisation**. Dit autrement : on écrit noir sur blanc comment on découpe un domaine en choses, en genres de choses, et en relations entre elles, pour que des programmes (et des gens) le partagent.

Une maison s'y prête très bien. On peut la décrire avec quatre genres de choses et quelques relations :

```mermaid
flowchart LR
  F[Étage<br/>Rez-de-chaussée] -->|contient| A[Pièce<br/>Salon]
  A -->|contient| D[Appareil<br/>light_salon]
  D -->|expose| E[Entité<br/>light.light_salon]
  E -->|est du genre| K[Lumière<br/>domaine light]
  K -.->|se dit aussi| W[« lumière », « lampe »,<br/>« light », « luce »]
  E -.->|porte| L[Étiquettes, alias]
```

Il y a là trois ingrédients, et chacun compte :

*   **Des genres** (on dit aussi *classes*) : étage, pièce, appareil, entité, et pour les entités, des genres plus fins (lumière, volet, capteur d'humidité, prise).
*   **Des choses** (des *instances*) : *mon* salon, *ma* lampe du salon.
*   **Des relations** : un étage *contient* des pièces, un appareil *expose* des entités, une entité *est du genre* lumière.

Dessinées, les relations forment un **graphe** : des nœuds reliés par des flèches. D'où le titre.

On y ajoute souvent un quatrième ingrédient, plus modeste : **un vocabulaire**. Le genre « lumière » a un nom officiel et des synonymes, dans plusieurs langues. C'est l'idée du standard **SKOS** du W3C (2009) : chaque concept a un libellé préféré (`prefLabel`) et des libellés alternatifs (`altLabel`), et les concepts peuvent être plus larges ou plus étroits les uns que les autres.

### Vous en utilisez déjà une

Le bâtiment et la domotique ont leurs ontologies officielles. **Brick** (2016) décrit les équipements d'un bâtiment et leurs relations, pour que les logiciels de gestion technique parlent la même langue. **SAREF**, normalisée à l'ETSI en 2015, décrit les appareils connectés et ce qu'ils savent faire. Et **Matter**, le standard de la maison connectée, a son propre modèle : un appareil est un *nœud* qui a des *points d'accès*, qui portent des *clusters* (allumer, régler la luminosité), et un « type d'appareil » (une lampe à variateur, par exemple) est défini par les clusters qu'il doit avoir.

Home Assistant, lui, ne prononce jamais le mot. Mais ses **registres** en sont une : le registre des étages, des pièces, des appareils, des entités, et des étiquettes (les étages et les étiquettes sont arrivés dans la 2024.4). Chaque entité a un **domaine** (`light`, `cover`, `sensor`) et souvent une **classe d'appareil** (`humidity`, `temperature`, `moisture`) qui disent de quel genre elle est. Tout y est. Il manque seulement quelqu'un pour joindre les morceaux.

### Pourquoi c'est utile pour un LLM

Un modèle ne voit pas les registres. Il voit ce que l'outil lui renvoie. Une ontologie change trois choses :

1.  **L'outil peut chercher avec ce que le nom ne dit pas.** « cave » trouve un capteur dont seul l'appareil est dans la cave. « humidité » trouve un capteur dont seule la classe dit `humidity`.
2.  **La réponse porte son contexte.** Au lieu de `light.light_salon`, le modèle reçoit « light_salon, une lumière, dans le Salon, au Rez-de-chaussée ». Il peut choisir entre deux candidats, et expliquer son choix.
3.  **Le modèle peut filtrer.** « Les lumières du premier étage » devient une recherche avec un filtre `floor`, au lieu de dix requêtes au hasard.

C'est la même intuition que des approches plus ambitieuses comme **GraphRAG** de Microsoft (2024), qui construit un graphe de connaissances à partir de documents pour mieux y chercher. Ici, pas besoin de le construire avec un modèle : la maison l'a déjà.

## Sous le capot

### Le graphe de hass-mcp

hass-mcp lit les registres de Home Assistant et les joint en un seul graphe. Chaque entité y reçoit son nom, son domaine, sa classe, sa pièce, son étage, son appareil, son fabricant, ses étiquettes et ses alias. La règle importante est l'**héritage** : quand l'entité n'a pas de pièce, elle prend celle de son appareil. Chez moi, c'est le cas de 1 880 des 1 896 entités qui ont une pièce.

Un appel à `get_home_structure` rend la maison entière : 4 étages, 30 pièces, 598 appareils, 4 784 entités (le 12 décembre). Une recherche rend, pour chaque résultat, ce contexte et ce qui a correspondu :

```json
{
  "entity_id": "light.light_salon",
  "domain": "light",
  "area": "Salon",
  "floor": "Rez-de-chaussé",
  "device": "light_salon",
  "score": 0.96,
  "matched": { "lumiere": "concept", "salon": "name" }
}
```

`matched` dit au modèle *pourquoi* ce résultat est là : « lumière » a été reconnu comme un genre (un concept), « salon » a été trouvé dans le nom.

### La recherche par mots sur le graphe

Le moteur de mots de hass-mcp fait ce que font les moteurs de recherche classiques depuis trente ans, adapté à une maison :

*   **Normaliser.** Tout en minuscules, sans accents (« humidité » devient `humidite`), pluriels simplifiés (« volets roulants » devient `volet roulant`), et les mots vides retirés (159 en français, en anglais et en italien : « est-ce que le », « del »).
*   **Chercher dans des champs pondérés.** Un mot trouvé dans le nom, un alias ou le genre vaut 3. Dans la pièce, 2,5. Dans l'identifiant, une étiquette ou le domaine, 2. Dans l'étage ou l'appareil, 1,5. Dans le fabricant, 1. C'est l'idée de **BM25F** (Robertson et Zaragoza, 2004) : un mot ne vaut pas la même chose selon l'endroit où on le trouve.
*   **Récompenser les mots rares.** Chez moi, « sensor » apparaît dans plus de 2 000 identifiants et ne dit presque rien. « humidity » apparaît dans 34 et dit beaucoup plus. Chaque mot est pondéré par sa rareté, comme dans BM25.
*   **Exiger que la question soit couverte.** Le score est multiplié par le carré de la part des mots de la question qui ont été trouvés. Une entité qui répond à « humidité » et à « cave » passe loin devant une entité qui ne répond qu'à « cave ».

### Le vocabulaire : 28 concepts

C'est la partie de l'ontologie qui dit « de quel genre ». hass-mcp a **28 concepts**, et chacun relie des mots, dans trois langues, à des domaines et à des classes d'appareil de Home Assistant. Le concept « lumière » regroupe 16 mots (lumière, lampe, éclairage, spot, plafonnier, ampoule, light, lamp, bulb, luce, luci, lampada…) et pointe vers le domaine `light`. Le concept « humidité » pointe vers le domaine `humidifier` et les classes `humidity` et `moisture`.

À côté, **32 groupes de synonymes** relient les mots d'une même idée : salon, séjour, *living room*, *lounge*, *soggiorno*. C'est le `altLabel` de SKOS, en version maison.

Quand vous demandez « lumière du salon », « lumière » n'a pas besoin d'apparaître dans le nom : il suffit que l'entité soit du domaine `light`.

## Les chiffres

Pour isoler ce que rapporte chaque morceau, j'ai fait tourner le moteur de mots de hass-mcp sur les 60 questions du banc, en ajoutant les morceaux un par un.

| Ce que voit le moteur | MRR [intervalle à 95 %] | 1er résultat juste |
|---|---|---|
| Sous-chaîne dans le nom | 0,17 [0,08 ; 0,27] | 17 % |
| Mots, sur le nom et l'identifiant seulement | 0,43 [0,32 ; 0,54] | 33 % |
| + le graphe (pièce, étage, appareil, étiquettes, alias) | 0,47 [0,35 ; 0,59] | 40 % |
| + le vocabulaire (28 concepts, 32 groupes de synonymes) | **0,78** [0,69 ; 0,87] | **70 %** |

Et par famille de questions (MRR) :

| Ce que voit le moteur | Noms exacts | Pièce et genre | Autres langues | Paraphrases | Commandes |
|---|---|---|---|---|---|
| Nom seul | 1,00 | 0,36 | 0,09 | 0,33 | 0,48 |
| + graphe | 1,00 | 0,48 | 0,09 | 0,36 | 0,53 |
| + vocabulaire | 0,95 | **0,93** | **0,90** | 0,45 | 0,75 |

Trois choses ressortent.

**Le graphe seul rapporte peu.** +0,04 de MRR (intervalle +0,01 à +0,08) : c'est réel, mais petit. Il améliore 5 questions et en dégrade une. Savoir qu'un capteur est dans la cave ne sert pas à grand-chose si l'on ne sait pas que `humidity` veut dire « humidité ».

**C'est avec le vocabulaire qu'il change tout.** +0,32 (intervalle +0,20 à +0,43), 25 questions améliorées, 5 dégradées. Les questions « pièce et genre » passent de 0,48 à 0,93, et les questions en anglais et en italien de 0,09 à 0,90. Le graphe dit *où*, le vocabulaire dit *quoi*, et c'est ensemble qu'ils répondent. Ce sont les deux moitiés d'une même ontologie.

**Il n'y a toujours pas de modèle d'IA.** Tout ceci tourne avec l'installation de base de hass-mcp : un dictionnaire de 28 concepts et des registres joints. Le prix, c'est le temps : 33 ms par recherche sur le nom seul, 176 ms avec tout (médiane sur mon portable), parce que chaque entité a beaucoup plus de champs à examiner.

### Ce que l'ontologie ne fait pas

**Elle ne comprend pas les phrases.** Les paraphrases restent à 0,45. « Le linge est-il sec ? » trouve d'abord `binary_sensor.pompe_cave_a_sec`, le détecteur de marche à sec de la pompe de la cave : le mot « sec » y est, le sens non. « Combien consomme la maison en ce moment ? » trouve `media_player.maison`, une enceinte qui s'appelle « Maison ».

**Elle encode des choix, et un choix peut être faux.** À la question « humidité de la cave », le premier résultat est `binary_sensor.water_sensor_cave_water_leak`, mon détecteur de fuite d'eau. Pourquoi ? Dans Home Assistant, la classe `moisture` d'un capteur binaire veut dire « mouillé ou sec », c'est-à-dire une fuite. Le vocabulaire de hass-mcp l'a rangée à la fois dans « humidité » et dans « fuite ». Le banc d'essai l'a montré en une ligne, et la correction est une ligne aussi. C'est le grand avantage d'une ontologie : quand elle se trompe, on voit où, et on sait corriger.

## À retenir

*   Une ontologie, c'est **dire ce qui existe, de quel genre c'est, et comment c'est relié**, assez explicitement pour qu'un programme s'en serve.
*   Home Assistant en a déjà une : ses registres d'étages, de pièces, d'appareils et d'entités, ses domaines et ses classes. La plupart des outils ne joignent pas les morceaux.
*   La structure seule (où est quoi) rapporte peu. **La structure et un vocabulaire (de quel genre, et comment on le dit) font passer le MRR de 0,43 à 0,78**, sans modèle d'IA, dans trois langues.
*   Une ontologie se trompe de façon lisible. Le banc d'essai a trouvé une erreur de vocabulaire, et l'a localisée.
*   Ce qu'elle ne sait pas faire : comprendre une phrase qui ne contient aucun des bons mots. C'est le sujet du prochain article.

**Prochain article, samedi :** chercher par le sens. Ce qu'est un embedding, comment « où est-ce qu'il fait froid dehors » trouve `binary_sensor.freezing_outside` sans un seul mot en commun, et pourquoi les vecteurs seuls font moins bien que ce dictionnaire de 28 concepts.

## Comment c'est fait

Les chiffres viennent du banc d'essai décrit dans le premier article : 60 questions sur une copie figée de ma maison du 12 décembre 2026, le code de hass-mcp 1.1.3, un MacBook à puce M4. Pour retirer le vocabulaire, le banc remplace les fonctions de concepts et de synonymes de hass-mcp par des fonctions vides. Pour retirer le graphe, il efface la pièce, l'étage, l'appareil, le fabricant, les étiquettes et les alias de chaque entité. Les intervalles sont des bootstraps appariés à 10 000 tirages. Le texte a été écrit avec Claude Code.

## Sources

*   T. R. Gruber, *A Translation Approach to Portable Ontology Specifications*, Knowledge Acquisition 5(2), 1993, [doi:10.1006/knac.1993.1008](https://doi.org/10.1006/knac.1993.1008).
*   B. Balaji et al., [*Brick: Towards a Unified Metadata Schema For Buildings*](https://doi.org/10.1145/2993422.2993577), BuildSys 2016, et [brickschema.org](https://brickschema.org/).
*   ETSI, [SAREF, *Smart Applications REFerence ontology*](https://saref.etsi.org/), TS 103 264 (première version en 2015).
*   W3C, [*SKOS Simple Knowledge Organization System Reference*](https://www.w3.org/TR/skos-reference/), 2009.
*   Connectivity Standards Alliance, spécification Matter, chapitre « Data Model » ; [une présentation lisible du modèle de données](https://handbook.buildwithmatter.com/how-it-works/data-model/).
*   Home Assistant, [notes de version 2024.4](https://www.home-assistant.io/blog/2024/04/03/release-20244/) (étages et étiquettes).
*   S. Robertson, H. Zaragoza, M. Taylor, [*Simple BM25 Extension to Multiple Weighted Fields*](https://doi.org/10.1145/1031171.1031181), CIKM 2004 ; S. Robertson, H. Zaragoza, [*The Probabilistic Relevance Framework: BM25 and Beyond*](https://doi.org/10.1561/1500000019), 2009.
*   D. Edge et al., [*From Local to Global: A Graph RAG Approach to Query-Focused Summarization*](https://arxiv.org/abs/2404.16130), prépublication, 2024.
*   [hass-mcp : graphe de la maison et recherche d'entités](https://mmornati.github.io/hass-mcp/home-search/).
