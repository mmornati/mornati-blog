---
title: "Chercher dans la maison (4/4) : mots et sens, la recherche hybride et les chiffres"
categories:
- smart-home
- ai
tags:
- home-assistant
- hass-mcp
- mcp
- llm
- search
- hybrid-search
- embeddings
date: '2026-12-21T18:00:00+01:00'
draft: false
slug: mots-et-sens-la-recherche-hybride-et-les-chiffres
translationKey: home-search-04
series:
- Chercher dans la maison
series_order: 4
cover: cover.jpg
showHero: true
keyfigure: 'Hybride 0,78, mots seuls 0,78 : meilleure sur 8 questions, moins bonne sur 7'
description: "Les mots trouvent ce qu'on nomme, les vecteurs trouvent ce qu'on veut dire : la recherche hybride combine les deux. Sur les 60 questions de mon banc d'essai, elle met plus souvent la bonne réponse en premier, gagne nettement sur les commandes, et ne change pourtant pas la moyenne : elle améliore 8 questions et en dégrade 7. Comment hass-mcp fusionne les deux listes, pourquoi la fusion par rangs (RRF), recommandée partout, fait moins bien chez moi, et ce que la série entière dit de la façon de donner une maison à lire à un LLM."
summary: "Dernier article de la série. Deux façons de combiner deux moteurs (additionner des scores, ou des rangs), le détail de la formule de hass-mcp, et le banc d'essai complet : huit moteurs, intervalles de confiance, gains et pertes question par question. Le problème trouvé (deux échelles de scores qui ne se parlent pas), un test de bout en bout avec Claude Sonnet sur ma vraie maison (97 % de bons premiers choix en hybride, 92 % en mots seuls), ce que je n'ai pas mesuré, et les trois idées de la série en une page."
---

Deux questions du banc d'essai, deux moteurs, et le premier résultat de chacun.

**« Éteins les spots du salon. »** La recherche par mots de hass-mcp (graphe et vocabulaire, [article 2](/fr/une-maison-cest-un-graphe-lontologie-expliquee-avec-home-assistant/)) met en tête `light.light_salon`, le plafonnier. Le premier spot n'arrive qu'en deuxième position. La recherche hybride met en tête `light.salon_spot_06`, puis `light.salon_spot_02`.

**« Coupe la prise du frigo du garage. »** La recherche par mots met en tête `switch.switch_frigo_garage_2`, la bonne prise. La recherche hybride met en tête `script.garage_door_stop`, et la prise a disparu de ses dix premiers résultats.

Un assistant qui agit sur le premier résultat éteint le plafonnier dans le premier cas, et arrête la porte du garage dans le second. Ce dernier article explique comment on combine des mots et du sens, pourquoi ça aide ici et nuit là, et ce que dit le banc d'essai complet.

## En clair

### Deux moteurs qui ne se trompent pas au même endroit

Les deux articles précédents ont montré deux moteurs aux forces opposées :

*   **Les mots** (avec une ontologie) trouvent ce qu'on **nomme** : un nom exact, une pièce, un genre d'appareil, dans les trois langues de leur vocabulaire. Ils ratent ce qu'on dit avec d'autres mots.
*   **Les vecteurs** trouvent ce qu'on **veut dire** : « le linge est-il sec » trouve le sèche-linge. Ils ratent les noms sans sens (`switch_frigo_garage_2`), et ne disent jamais « je ne sais pas ».

L'idée de la **recherche hybride** est simple : interroger les deux, et fusionner les deux listes. Si leurs erreurs ne se recouvrent pas, la liste fusionnée devrait être meilleure que chacune.

### Fusionner, c'est comme réunir deux jurys

Imaginez deux jurys qui notent les mêmes candidats. L'un note sur 20, l'autre sur 100, et ils ne sont pas aussi sévères. Pour faire un classement commun, il y a deux grandes façons :

1.  **Additionner les notes**, après les avoir ramenées à la même échelle. C'est précis si on y arrive, mais il faut savoir ce que vaut un 12/20 face à un 60/100.
2.  **Additionner les places** : le premier de chaque jury marque beaucoup de points, le dixième peu. On ne compare plus les notes, seulement les classements. C'est la **fusion par rangs réciproques** (*Reciprocal Rank Fusion*, RRF), proposée en 2009 par Gordon Cormack et ses collègues, et devenue la méthode par défaut de beaucoup de moteurs hybrides.

hass-mcp fait la première. On va voir que l'échelle est exactement là où ça coince.

### Pourquoi l'hybride est partout

Les vecteurs seuls ratent des choses que les mots trouvent, et l'inverse. Les grands systèmes de recherche pour les LLM combinent donc les deux. En 2024, Anthropic a publié des mesures sur sa technique de *Contextual Retrieval* : sur leurs collections, ajouter une recherche par mots (BM25) à leur recherche par vecteurs « contextualisée » faisait passer la réduction des échecs de recherche de 35 % à 49 %, et un reclassement final la portait à 67 %. Ce sont leurs données, pas les miennes, mais le message est le même : les deux moteurs sont complémentaires.

## Sous le capot

### La formule de hass-mcp

Pour chaque question, hass-mcp demande 50 candidats aux mots et 50 aux vecteurs. Chaque candidat a donc un **score de mots** (entre 0 et 1, d'autant plus haut que la question est couverte par des champs importants) et, s'il a été trouvé par les vecteurs, une **similarité** (le cosinus de l'[article 3](/fr/chercher-par-le-sens-les-embeddings-expliques-avec-home-assistant/)). Puis :

*   **Trouvé par les deux** : `mots + (1 − mots) × 0,5 × similarité`. Le sens comble une partie de ce qui manque au score de mots. Un résultat déjà sûr reste sûr ; un résultat moyen, que le sens confirme, monte.
*   **Trouvé par le sens seulement**, avec une similarité d'au moins 0,35 : `0,7 × similarité × a priori`. L'a priori favorise les entités principales. Le facteur 0,7 doit garder ces résultats sous ceux que les mots confirment.
*   **Trouvé par les mots seulement** : le score de mots, tel quel.

Chaque résultat dit ensuite au modèle comment il a été trouvé : les mots qui ont correspondu (`matched`), la similarité, et le moteur utilisé (`words+vectors`).

### Où ça casse

Reprenons le frigo du garage. Les scores réels :

| Candidat | Score de mots | Similarité | Score final |
|---|---|---|---|
| `script.garage_door_stop` | aucun | 0,59 | **0,415** (sens seulement) |
| `script.garage_door_toggle` | aucun | 0,56 | 0,389 |
| … six autres trouvés par le sens seul (scripts, minuteurs, une automatisation, un volet) | aucun | 0,46 à 0,60 | 0,32 à 0,37 |
| `switch.switch_frigo_garage_2` (la bonne) | 0,223 | 0,32 (159e, hors des 50 candidats) | **0,223** |

La bonne prise a un score de mots de 0,223, parce que son nom et sa pièce ne couvrent qu'une partie des mots de la question. C'est le meilleur score de mots de la maison pour cette question. Mais un script trouvé par le sens seul, avec une similarité moyenne, obtient 0,7 × 0,59 ≈ 0,41. **Les deux échelles ne se parlent pas** : un score de mots de 0,22 est excellent, une similarité de 0,59 est banale, et la formule les compare comme si c'étaient les mêmes unités. Même chose pour « le robot a-t-il fini de nettoyer » : `vacuum.roomba` est le premier des mots avec 0,032, et ne pèse rien face aux voisins par le sens.

C'est exactement le problème des deux jurys. La fusion par rangs est censée l'éviter.

## Les chiffres

### Le banc d'essai complet

Les 60 questions, huit moteurs, sur la même copie figée de ma maison.

| Moteur | MRR [intervalle à 95 %] | 1er résultat juste | Dans les 5 premiers | Temps (médiane) |
|---|---|---|---|---|
| Sous-chaîne | 0,17 [0,08 ; 0,27] | 17 % | 17 % | 0,7 ms |
| Mots, nom seul | 0,43 [0,32 ; 0,54] | 33 % | 55 % | 33 ms |
| Mots + graphe | 0,47 [0,35 ; 0,59] | 40 % | 57 % | 49 ms |
| **Mots + graphe + vocabulaire** | **0,78** [0,69 ; 0,87] | 70 % | **90 %** | 176 ms |
| Vecteurs seuls | 0,46 [0,34 ; 0,57] | 38 % | 53 % | 195 ms |
| **Hybride (hass-mcp)** | **0,78** [0,68 ; 0,88] | **75 %** | 83 % | 192 ms |
| Hybride, fusion par rangs (k = 60) | 0,72 | 65 % | 80 % | |
| Hybride, fusion par rangs (k = 10) | 0,74 | 63 % | 88 % | |

Et par famille de questions (MRR) :

| Moteur | Noms exacts | Pièce et genre | Autres langues | Paraphrases | Commandes |
|---|---|---|---|---|---|
| Mots + graphe + vocabulaire | 0,95 | 0,93 | **0,90** | **0,45** | 0,75 |
| Vecteurs seuls | 0,54 | 0,56 | 0,30 | 0,30 | 0,63 |
| Hybride (hass-mcp) | 0,95 | **0,96** | 0,83 | 0,40 | **0,85** |
| Fusion par rangs (k = 60) | 0,77 | 0,87 | 0,74 | 0,43 | 0,85 |

### L'hybride face aux mots seuls

**En moyenne, rien ne change** : +0,00 de MRR, intervalle de −0,08 à +0,08. Mais cette moyenne cache deux listes :

*   **8 questions améliorées** : les spots du salon, la VMC en vitesse 2, les lumières de la terrasse en italien, *basement humidity* (le détecteur de fuite cède la première place au capteur d'humidité), la consommation du garage, le linge sec, l'eau du jour, l'herbe coupée.
*   **7 questions dégradées** : la prise du frigo du garage, le robot qui a fini, les panneaux sur le toit, la voiture en charge, la box internet, deux questions en italien (*le tapparelle del soggiorno*, *l'umidità del bagno al piano di sopra*).

Le premier résultat est juste un peu plus souvent (75 % contre 70 %), et les commandes passent de 0,75 à 0,85. Mais l'intervalle de l'écart sur le premier résultat va de −5 à +15 points : avec 60 questions, je ne peux pas dire que c'est réel. Ce que je peux dire : **l'hybride n'est pas une amélioration gratuite**. Il échange des erreurs contre d'autres.

### La fusion par rangs fait moins bien

C'était mon premier réflexe pour corriger le problème des échelles. Résultat : 0,72 de MRR, soit 0,06 de moins que la formule de hass-mcp (intervalle de −0,16 à +0,03, meilleure sur 8 questions, moins bonne sur 11). Elle règle le robot qui a fini, pas le frigo du garage, et elle crée d'autres erreurs : sur les noms exacts, elle tombe de 0,95 à 0,77.

La raison est symétrique de la précédente. La fusion par rangs donne **le même poids aux deux jurys**. Or ici, l'un des deux (les vecteurs, 0,46) est nettement moins bon que l'autre (les mots, 0,78). Quand on demande « prise cave à vin », le premier des mots est juste ; le premier des vecteurs est n'importe quoi, et il récupère autant de points. La RRF est excellente pour combiner des moteurs de niveau comparable, ce qui est le cas dans la plupart des publications. Elle l'est moins quand l'un des deux est faible.

La bonne fusion, pour cette maison, est probablement entre les deux : des rangs plutôt que des scores bruts, avec plus de poids pour les mots, ou des scores de mots normalisés par question. Mais avec 60 questions, ajuster ces poids reviendrait à les ajuster *sur* le banc d'essai : il faudrait d'abord plus de questions, et en garder une partie de côté pour vérifier.

### Et avec un vrai assistant ?

Le banc mesure la recherche seule. Un assistant, lui, choisit ses mots, filtre, recommence. J'ai donc posé les 60 questions à **Claude Sonnet**, à travers Claude Code en ligne de commande (`claude -p`). Il n'avait que les outils de hass-mcp, en lecture seule, branchés sur ma vraie maison. Une conversation par question, deux configurations : les mots seuls (vecteurs coupés), et l'hybride. On lui demandait de terminer par les entités qu'il utiliserait.

| Par question (60 questions, une conversation chacune) | Mots seuls | Hybride |
|---|---|---|
| Bonne entité en premier (liste d'origine) | 83 % | 88 % |
| Bonne entité en premier (après relecture) | 92 % | **97 %** |
| Bonne entité parmi celles citées (après relecture) | 98 % | 97 % |
| Appels d'outils | 1,6 | 1,5 |
| Tokens lus par la conversation | 59 000 | 58 700 |
| dont réponses des outils (médiane) | 843 | 1 101 |
| Durée (médiane) | 7,4 s | 7,7 s |

La « relecture » est la même méthode qu'au premier article. Sur 6 questions, le modèle a trouvé des réponses justes qui manquaient à ma liste, et je les ai vérifiées dans les registres. Par exemple, le groupe MQTT qui pilote tous les spots du salon, ou la puissance instantanée de la maison mesurée par l'Ecojoko. D'autres réponses ont été refusées : le routeur au lieu de la box, les caméras pour « quelqu'un rôde ».

Quatre choses ressortent.

**L'assistant fait bien mieux que la recherche seule** : 92 à 97 % de bons premiers choix, contre 70 à 75 % sur le banc. Il ne cherche pas la phrase de l'utilisateur, il la réécrit. « Coupe la prise du frigo du garage » devient `prise frigo garage` : le verbe disparaît, et l'échec de l'hybride vu plus haut avec lui. Il ajoute un filtre (`domain: light`) quand la question parle de lumières. Il traduit, et il relance une deuxième recherche quand la première ne convainc pas. Il a choisi le mode `hybrid` dans plus de 80 % de ses recherches, sans qu'on le lui demande, parce que la description de l'outil le conseille.

**L'hybride gagne 3 questions et n'en perd aucune.** C'est +5 points de bons premiers choix, avec un intervalle de 0 à +12. C'est petit, mais cette fois tout va dans le même sens. Les trois gains sont instructifs :
*   « Freezing Outside » : le nom exact, que le modèle a lui-même réécrit en `outdoor temperature`. En mots seuls, il s'est arrêté sur la température extérieure. En hybride, une deuxième recherche (`freeze frost outside`) a trouvé le bon capteur par le sens.
*   « Le linge est-il sec » : seuls les vecteurs trouvent `binary_sensor.clothes_dryer`.
*   « La box internet marche bien » : l'hybride trouve l'état de la connexion de la Livebox. En mots seuls, il trouve celui du routeur.

**Les tokens ne sont pas où on les attend.** Une conversation lit environ 59 000 tokens. Presque tout vient des instructions de Claude Code et de la description des 36 outils. La réponse de la recherche, elle, pèse environ 1 000 tokens. Choisir un meilleur moteur ne coûte presque rien en tokens. Une erreur de moteur coûte une mauvaise action.

**Les échecs restants sont des questions ambiguës, pas des recherches ratées.** Pour « quelqu'un rôde autour de la maison », le modèle a regardé les caméras plutôt que les détecteurs de personnes. Pour « le vin est-il au frais », il a pris la température de la cave plutôt que la cave à vin. Un humain aurait pu hésiter aussi.

### Ce que ça veut dire pour un assistant

*   **Le premier résultat compte plus que la moyenne.** Un assistant qui agit (« éteins », « coupe ») prend souvent le premier. Une recherche qui met la bonne réponse en deuxième position n'est pas « presque juste » : elle éteint la mauvaise lumière.
*   **Le contexte de chaque résultat aide le modèle à douter.** Le script de la porte du garage arrive sans aucun mot correspondant (`matched` vide), seulement avec une similarité. Un modèle bien instruit peut le remarquer, et demander confirmation avant d'arrêter une porte.
*   **La taille de la réponse ne bouge pas.** Environ 1 000 tokens par recherche, quel que soit le moteur. Le coût de l'hybride est ailleurs : l'installation du modèle, et 20 secondes pour construire l'index.

### Ce que je n'ai pas mesuré

*   **Plusieurs passages.** Chaque question n'a été posée qu'une fois à l'assistant, et un LLM ne répond pas toujours pareil. L'écart de 5 points entre mots et hybride mériterait trois ou cinq passages.
*   **D'autres maisons.** 60 questions écrites sur *ma* maison, avec *mes* noms. Une maison nommée proprement dans l'interface, en une seule langue, donnerait d'autres chiffres, sans doute plus flatteurs pour les mots.
*   **D'autres modèles d'embedding.** Le classement MTEB en liste des dizaines, plus gros et souvent meilleurs. Le mien a été choisi pour sa taille et ses langues.

## Ce que dit la série

Quatre articles, trois idées.

1.  **Un LLM ne connaît que ce qu'un outil lui donne à lire.** Toute ma maison, c'est 922 000 tokens. Une bonne recherche, c'est 1 000 tokens, et la bonne ligne dedans. La qualité de la recherche fixe le plafond de la réponse.
2.  **L'ontologie fait le gros du travail.** Dire où sont les choses (le graphe) et de quel genre elles sont (le vocabulaire) fait passer la recherche de 0,43 à 0,78, sans modèle, dans trois langues. C'est la pièce qui rapporte le plus, et celle dont on parle le moins.
3.  **Les vecteurs complètent, ils ne remplacent pas.** Seuls, ils font 0,46. Ajoutés aux mots, ils gagnent les paraphrases et les commandes que les mots ratent, et en perdent d'autres. Combiner deux moteurs demande de savoir ce que vaut chacun, et ça se mesure.

Si vous branchez un LLM sur vos propres données, maison ou pas : commencez par décrire ce qui existe et comment on l'appelle. Ajoutez les vecteurs ensuite, pour ce que les mots ne savent pas faire. Et construisez un petit banc d'essai avant de croire quoi que ce soit, y compris ce que j'écris ici.

Ce travail a donné [une correction pour hass-mcp](https://github.com/mmornati/hass-mcp/pull/177) : la classe `moisture` est maintenant lue selon son domaine (un taux d'humidité sur un capteur, une fuite sur un capteur binaire). Sur le banc, les mots passent de 0,78 à 0,80, et les questions « pièce et genre » de l'hybride atteignent 1,00. Pour la fusion, j'ai essayé trois variantes : des scores de mots ramenés à la même échelle à chaque question, une fusion par rangs qui donne moins de poids aux vecteurs, et un plafond pour les résultats trouvés par le sens seul. Aucune ne fait mieux de façon mesurable, et la meilleure casse « le linge est-il sec ». La fusion reste donc telle quelle, en attendant un banc plus grand.

## Comment c'est fait

Le banc d'essai est celui du [premier article](/fr/pourquoi-un-llm-ne-trouve-pas-la-lumiere-du-salon/) : 60 questions en cinq familles, des bonnes réponses choisies dans les registres puis complétées par une relecture des cinq premiers résultats de chaque moteur, une copie figée de ma maison du 12 décembre 2026, hass-mcp 1.1.3, un MacBook à puce M4. L'hybride est le mode `hybrid` de `search_entities`, tel qu'il tourne chez moi. La fusion par rangs combine les deux mêmes listes de 50 candidats, avec la formule de Cormack et ses collègues. Le test de bout en bout a utilisé Claude Code 2.1.337 en mode `claude -p`, avec le modèle Sonnet, sans aucun outil intégré et sans autre serveur MCP que hass-mcp 1.1.3 en lecture seule. Deux serveurs sont restés lancés pendant tout le test, l'un sans vecteurs et l'autre avec un index prêt. Les 120 conversations auraient coûté environ 3 dollars au tarif de l'API. Les intervalles sont des bootstraps appariés à 10 000 tirages. Le texte a été écrit avec Claude Code, et chaque chiffre vient d'une mesure faite ce jour-là.

## Sources

*   G. V. Cormack, C. L. A. Clarke, S. Büttcher, [*Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods*](https://doi.org/10.1145/1571941.1572114), SIGIR 2009.
*   Anthropic, [*Introducing Contextual Retrieval*](https://www.anthropic.com/news/contextual-retrieval), 19 septembre 2024.
*   N. Thakur et al., [*BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*](https://arxiv.org/abs/2104.08663), NeurIPS 2021 Datasets and Benchmarks.
*   S. Robertson, H. Zaragoza, [*The Probabilistic Relevance Framework: BM25 and Beyond*](https://doi.org/10.1561/1500000019), 2009.
*   N. Muennighoff et al., [*MTEB: Massive Text Embedding Benchmark*](https://arxiv.org/abs/2210.07316), EACL 2023.
*   K. Järvelin, J. Kekäläinen, [*Cumulated Gain-Based Evaluation of IR Techniques*](https://doi.org/10.1145/582415.582418), ACM TOIS, 2002 (le nDCG, calculé aussi par le banc).
*   B. Efron, R. J. Tibshirani, *An Introduction to the Bootstrap*, Chapman & Hall, 1993.
*   [hass-mcp : graphe de la maison et recherche d'entités](https://mmornati.github.io/hass-mcp/home-search/).
