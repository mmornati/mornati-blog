---
title: "Chercher dans la maison (3/4) : chercher par le sens"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- embeddings
- vector-search
date: '2026-12-19T18:00:00+01:00'
draft: false
slug: chercher-par-le-sens-les-embeddings-expliques-avec-home-assistant
translationKey: home-search-03
series:
- Chercher dans la maison
series_order: 3
cover: cover.jpg
showHero: true
keyfigure: '3 105 entités, 384 nombres chacune, 9,7 Mo, construit en 20 secondes'
description: "Un embedding transforme une phrase en une liste de nombres, de sorte que deux phrases qui veulent dire la même chose se retrouvent proches. C'est ce qui permet à « le linge est-il sec ? » de trouver le capteur du sèche-linge, et à « accendi le luci della terrazza » de trouver les lumières de ma terrasse, sans un mot en commun. Ce que c'est, comment hass-mcp s'en sert en local, ce que ça coûte, et ce que le banc d'essai en dit : seuls, les vecteurs font moins bien que les mots."
summary: "Des vecteurs de mots de 2013 aux modèles de phrases multilingues, en clair. Ce que hass-mcp donne au modèle (la description de chaque entité, jamais son état), où vivent les vecteurs (Chroma, sur ma machine), et combien ça coûte. Puis les chiffres : MRR 0,46 pour les vecteurs seuls contre 0,78 pour les mots, les questions où le sens gagne, celles où il se trompe avec assurance, et une expérience qui contredit mon intuition sur ce qu'il faut leur donner à lire."
---

Les deux premiers articles ([le problème](/fr/pourquoi-un-llm-ne-trouve-pas-la-lumiere-du-salon/), puis [l'ontologie](/fr/une-maison-cest-un-graphe-lontologie-expliquee-avec-home-assistant/)) se sont arrêtés sur la même limite : une recherche par mots, même très bien outillée, ne comprend pas une phrase qui ne contient aucun des bons mots.

**« Le linge est-il sec ? »** La recherche par mots de hass-mcp répond `binary_sensor.pompe_cave_a_sec`, le détecteur de marche à sec de la pompe de ma cave. Elle a trouvé « sec ». La bonne réponse, `binary_sensor.clothes_dryer`, ne contient ni « linge » ni « sec ».

**« Accendi le luci della terrazza »** (allume les lumières de la terrasse, en italien). La recherche par mots ne trouve aucune bonne réponse dans ses dix premiers résultats.

La recherche par le sens trouve les deux en premier. Voyons comment.

## En clair

### Des mots aux nombres

L'idée de départ est ancienne en linguistique : **on connaît un mot par les mots qui l'entourent.** « Café » et « thé » apparaissent dans les mêmes phrases (une tasse de…, boire du…), donc ils veulent dire des choses voisines.

En 2013, une équipe de Google (Tomas Mikolov et ses collègues) a montré qu'on pouvait en tirer, à partir de milliards de phrases, **une liste de quelques centaines de nombres pour chaque mot** : ses coordonnées dans un espace où les mots de sens proche sont proches. C'est **word2vec**. L'exemple qui l'a rendu célèbre : en prenant les coordonnées de « roi », en retirant celles d'« homme » et en ajoutant celles de « femme », on tombe près de « reine ». Les directions de cet espace ont un sens.

Ces listes de nombres s'appellent des **vecteurs**, ou des **embeddings** (des « plongements » : on plonge les mots dans un espace).

### Des phrases aux nombres

Un mot ne suffit pas : il faut une liste de nombres pour une phrase entière, et que deux phrases de même sens tombent au même endroit. En 2019, Nils Reimers et Iryna Gurevych ont publié **Sentence-BERT**, un modèle entraîné pour exactement ça. Leur argument : avec le modèle BERT d'origine, trouver les deux phrases les plus proches parmi 10 000 demandait environ **65 heures** de calcul, parce qu'il fallait comparer chaque paire. Avec Sentence-BERT, on calcule une fois le vecteur de chaque phrase, puis on compare des listes de nombres : **5 secondes**.

En 2020, les mêmes auteurs ont rendu ces modèles **multilingues** : un modèle « élève » apprend à placer une phrase traduite au même endroit que l'original anglais d'un modèle « maître ». Résultat : « allume les lumières de la terrasse », *« turn on the terrace lights »* et *« accendi le luci della terrazza »* tombent au même endroit. C'est précisément ce qu'il faut à une maison où l'on parle trois langues à des appareils nommés dans deux.

### Chercher, c'est mesurer un angle

Une fois que chaque entité a son vecteur, chercher devient de la géométrie : on calcule le vecteur de la question, et on prend les entités dont le vecteur **pointe dans la même direction**. La mesure s'appelle la **similarité cosinus** : 1 si les deux vecteurs sont alignés, 0 s'ils n'ont rien à voir.

```mermaid
flowchart LR
  Q["« le linge est-il sec ? »"] --> M[Modèle d'embedding<br/>local]
  M --> V["384 nombres"]
  V --> C{Les vecteurs les<br/>plus proches}
  I[(Index :<br/>3 105 entités,<br/>384 nombres chacune)] --> C
  C --> R["binary_sensor.clothes_dryer"]
```

Rien dans ce calcul ne regarde les mots. C'est sa force (« linge » et *clothes dryer* n'ont rien en commun, à part le sens) et, on va le voir, sa faiblesse.

### Pourquoi c'est intéressant pour un LLM

Un modèle de langage pose ses questions en langage naturel, et souvent avec les mots de l'utilisateur : « est-ce qu'il fait froid dehors », « le robot a fini ? ». Une recherche par le sens accepte ces questions telles quelles, dans toutes les langues du modèle d'embedding, sans dictionnaire à écrire. C'est la brique de base de la plupart des systèmes de RAG.

## Sous le capot

### Ce que hass-mcp donne à lire au modèle

Pour chaque entité principale (3 105 chez moi, sur 4 784 : les entités de diagnostic, de configuration et cachées sont laissées de côté), hass-mcp écrit **une courte description** à partir du graphe de la maison, et c'est elle qui est transformée en vecteur :

```text
light_salon. light  lumiere lampe lamp eclairage lighting. Salon, Rez-de-chaussé
switch_frigo_garage. switch  interrupteur commutateur interruttore. Garage, Dehors. Prise
Freezing Outside. binary sensor cold
```

Le nom, le genre (avec quelques mots du vocabulaire de l'[article précédent](/fr/une-maison-cest-un-graphe-lontologie-expliquee-avec-home-assistant/)), la pièce, l'étage, l'appareil. **Jamais l'état.** Une température change toutes les minutes ; ce qu'est le capteur, et où il est, ne change pas. On n'indexe pas ce qui bouge.

Chaque description a une empreinte. Quand le graphe change (une entité renommée, un appareil déplacé), seules les entités dont la description a changé sont recalculées.

### Le modèle et l'index

*   **Le modèle** : `paraphrase-multilingual-MiniLM-L12-v2`, de la famille Sentence-Transformers. Il produit **384 nombres** par texte, lit au plus 128 tokens, et a été entraîné sur une cinquantaine de langues. Avec environ 118 millions de paramètres, il est petit : il tourne sur le processeur d'un portable, sans carte graphique et sans rien envoyer à personne.
*   **L'index** : [Chroma](https://www.trychroma.com/), une base de vecteurs qui tient dans un dossier, configurée pour la similarité cosinus. Pour trouver les voisins sans comparer la question à chaque vecteur, Chroma utilise **HNSW** (Malkov et Yashunin) : un graphe de raccourcis en plusieurs étages, où l'on descend vers la zone la plus proche comme on zoome sur une carte. Avec 3 105 entités, une comparaison exhaustive irait aussi ; avec des millions de documents, c'est ce qui rend la recherche possible.
*   **Le seuil** : un résultat trouvé par le sens n'est gardé que si sa similarité dépasse 0,35. En dessous, c'est du bruit.

## Les chiffres

### Ce que ça coûte

| | Mesuré chez moi (MacBook à puce M4) |
|---|---|
| Entités indexées | 3 105 |
| Première construction de l'index | environ 20 secondes |
| Taille sur disque | 9,7 Mo |
| Une recherche (médiane / 95e centile) | 195 ms / 381 ms |
| Ce qu'il faut installer | une option de hass-mcp (`[vectordb]`), avec le modèle et ses dépendances |

C'est peu. L'index se construit tout seul à la première recherche, et le temps de réponse est du même ordre que celui de la recherche par mots (176 ms).

### Ce que ça trouve

Sur les 60 questions du banc d'essai, les vecteurs seuls (le mode `semantic` de hass-mcp) :

| Moteur | MRR [intervalle à 95 %] | 1er résultat juste | Dans les 5 premiers |
|---|---|---|---|
| Mots + graphe + vocabulaire (article 2) | **0,78** [0,69 ; 0,87] | **70 %** | **90 %** |
| Vecteurs seuls | 0,46 [0,34 ; 0,57] | 38 % | 53 % |

| Famille de questions | Mots | Vecteurs |
|---|---|---|
| Noms exacts | 0,95 | 0,54 |
| Pièce et genre | 0,93 | 0,56 |
| Autres langues | 0,90 | 0,30 |
| Paraphrases | 0,45 | 0,30 |
| Commandes | 0,75 | 0,63 |

Le verdict est net : **seuls, les vecteurs font moins bien que les mots, partout.** L'écart est de 0,33 de MRR (intervalle +0,20 à +0,46) ; les mots font mieux sur 31 questions, les vecteurs sur 6. Même sur les paraphrases, le terrain où l'on attendait les vecteurs, ils ne gagnent pas en moyenne.

Ce n'est pas une bizarrerie de ma maison. En 2021, le banc d'essai **BEIR** a comparé des moteurs sur 18 collections très différentes, et sa conclusion principale est que **BM25, la bonne vieille recherche par mots, reste une base solide** que beaucoup de moteurs à vecteurs ne battent pas hors du domaine sur lequel ils ont été entraînés. Un modèle généraliste ne sait pas ce qu'est `switch_frigo_garage_2`. Un dictionnaire écrit pour la maison, si.

### Les six questions où le sens gagne

Quatre d'entre elles sont exactement celles pour lesquelles on voudrait des vecteurs :

*   **« Le linge est-il sec ? »** : `binary_sensor.clothes_dryer` en premier (les mots : le détecteur de marche à sec de la pompe).
*   **« Accendi le luci della terrazza »** : une lumière de la terrasse en premier (les mots : aucune bonne réponse).
*   **« Consommation électrique du garage »** : les prises du garage en premier (les mots : le frigo du garage, puis la bonne réponse).
*   **« L'herbe a été coupée »** : la tondeuse en troisième position (les mots : rien).

Les deux autres sont plus modestes : un nom exact (« porte garage ») trouvé en premier au lieu de deuxième, et la consommation d'eau du jour trouvée en cinquième position au lieu de pas du tout.
### Et celles où il se trompe avec assurance

*   **« Est-ce qu'une fenêtre est restée ouverte ? »** : les volets. Dans l'espace des sens, fenêtres et volets vivent ensemble. Mais un volet n'est pas une fenêtre ouverte.
*   **« Combien consomme la maison en ce moment ? »** : le coût de l'énergie du jour. C'est voisin (énergie, maison, consommation), mais c'est un coût, pas une puissance, et c'est hier, pas maintenant.
*   **« Coupe la prise du frigo du garage »** : les scripts de la porte du garage. « Garage » a tiré tout le sens de la phrase.
*   **« Le vin est-il au frais ? »** : rien du tout au-dessus du seuil. La prise de ma cave à vin s'appelle `switch.prise_cave_a_vin` ; les mots la trouvent en premier.

Les vecteurs ne disent jamais « je ne sais pas » : ils rendent toujours les voisins les plus proches, même quand le plus proche est loin. Pour un LLM, c'est un piège : une liste de résultats plausibles et faux ressemble à une réponse.

### Une expérience qui contredit mon intuition

J'étais convaincu qu'il fallait donner au modèle d'embedding le plus de contexte possible : la pièce, l'étage, l'appareil. J'ai refait l'index en ne lui donnant que **les noms**.

| Ce que lit le modèle d'embedding | Vecteurs seuls, MRR | 1er résultat juste |
|---|---|---|
| Nom, genre, pièce, étage, appareil | 0,46 | 38 % |
| Le nom seul | 0,51 | 42 % |

Le nom seul fait un peu *mieux* : +0,05, meilleur sur 13 questions, moins bon sur 4. Mais l'intervalle va de −0,01 à +0,11 : avec 60 questions, je ne peux pas affirmer que l'écart est réel. Une explication plausible : 176 entités indexées sont dans le « Salon », au « Rez-de-chaussé ». Écrire ce contexte dans chacune de leurs descriptions les rapproche toutes les unes des autres, et brouille ce qui les distingue. La pièce est très utile pour *filtrer* ; elle l'est moins pour *décrire*.

C'est le genre de résultat qu'on n'obtient pas sans banc d'essai. Et c'est une piste concrète pour hass-mcp, à confirmer avec plus de questions.

## À retenir

*   Un embedding, c'est **une liste de nombres qui place un texte dans un espace où les sens voisins sont proches**. Les modèles multilingues placent au même endroit une phrase et ses traductions.
*   Chercher par le sens, c'est chercher **les vecteurs qui pointent dans la même direction** que la question. Ça marche sans aucun mot commun, et dans toutes les langues du modèle.
*   Chez moi, ça coûte 20 secondes de construction, 10 Mo de disque et 0,2 seconde par recherche, en local.
*   **Seuls, les vecteurs font moins bien que les mots** (0,46 contre 0,78), comme sur bien d'autres bancs d'essai. Ils gagnent sur quelques paraphrases et sur les langues absentes du vocabulaire, et se trompent avec assurance sur le reste.
*   Ils ne disent jamais « je ne sais pas ». C'est à l'outil de le dire pour eux.

**Prochain et dernier article, lundi :** mots et sens. Comment hass-mcp combine les deux, ce que la combinaison gagne et perd, question par question, et la fusion par rangs, la méthode recommandée partout, qui fait moins bien chez moi.

## Comment c'est fait

Les chiffres viennent du banc d'essai du premier article : 60 questions, une copie figée de ma maison du 12 décembre 2026, hass-mcp 1.1.3 et son index Chroma construit dans un dossier séparé de celui du vrai serveur, sur un MacBook à puce M4. Les vecteurs seuls sont le mode `semantic` de `search_entities`. Pour l'index « nom seul », le banc efface la pièce, l'étage, l'appareil, le fabricant, les étiquettes et les alias de chaque entité avant de construire l'index. Les intervalles sont des bootstraps appariés à 10 000 tirages. Le texte a été écrit avec Claude Code.

## Sources

*   T. Mikolov et al., [*Efficient Estimation of Word Representations in Vector Space*](https://arxiv.org/abs/1301.3781), 2013 ; T. Mikolov, W. Yih, G. Zweig, [*Linguistic Regularities in Continuous Space Word Representations*](https://aclanthology.org/N13-1090/), NAACL 2013 (l'exemple roi, homme, femme, reine).
*   N. Reimers, I. Gurevych, [*Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks*](https://arxiv.org/abs/1908.10084), EMNLP 2019.
*   N. Reimers, I. Gurevych, [*Making Monolingual Sentence Embeddings Multilingual using Knowledge Distillation*](https://arxiv.org/abs/2004.09813), EMNLP 2020.
*   [`sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2`](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2), fiche du modèle.
*   Yu. A. Malkov, D. A. Yashunin, [*Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs*](https://arxiv.org/abs/1603.09320), IEEE TPAMI (en ligne en 2018).
*   Chroma, [configurer une collection](https://docs.trychroma.com/docs/collections/configure) (distances `l2`, `cosine`, `ip`).
*   N. Thakur et al., [*BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*](https://arxiv.org/abs/2104.08663), NeurIPS 2021 Datasets and Benchmarks.
*   N. Muennighoff et al., [*MTEB: Massive Text Embedding Benchmark*](https://arxiv.org/abs/2210.07316), EACL 2023 (pour comparer des modèles d'embedding).
*   [hass-mcp : l'index vectoriel](https://mmornati.github.io/hass-mcp/home-search/).
