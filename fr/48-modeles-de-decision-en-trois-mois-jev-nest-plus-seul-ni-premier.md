---
title: "48 modèles de décision en trois mois : Jev n'est plus seul, et plus premier"
url: https://blog.mornati.net/fr/48-modeles-de-decision-en-trois-mois-jev-nest-plus-seul-ni-premier/
author: Marco Mornati
date: 2026-12-12
language: fr
description: "En septembre, Jev était le seul modèle de décision « System One » sur OpenRouter. Le 12 décembre, le catalogue en liste 48, de 18 éditeurs, dont Google, OpenAI, Microsoft, Perplexity et Cloudflare. J'en ai fait passer 25 dans le benchmark de system-one-router, sur les mêmes 80 prompts que depuis le début, avec de nouveaux témoins. Ce que chaque éditeur publie sur son modèle, ce que disent les classements indépendants, et ce que mesure un banc qui n'a pas bougé depuis trois mois."
tags: ["ai","llm","ai-routing","openrouter","jev","liquidai","perplexity","benchmark","decision-models"]
translations:
  en: https://blog.mornati.net/48-decision-models-in-three-months-jev-is-no-longer-alone-or-first.md
  it: https://blog.mornati.net/it/48-modelli-di-decisione-in-tre-mesi-jev-non-e-piu-solo-ne-primo.md
---

# 48 modèles de décision en trois mois : Jev n'est plus seul, et plus premier

Depuis septembre, je fais passer les mêmes 80 prompts à chaque nouveau modèle de décision « System One ». Les prompts n'ont pas changé, leurs étiquettes non plus. C'est une règle graduée : elle n'est pas très longue, elle n'est pas parfaite, mais elle est restée la même pendant que tout bougeait autour.

Et ça a beaucoup bougé. Quand j'ai écrit [le premier article](https://blog.mornati.net/fr/system-one-router-choisir-le-bon-llm-pour-chaque-prompt/), Jev de TypeSafe était le seul modèle de ce genre sur OpenRouter. Le 12 décembre, l'API publique d'OpenRouter en liste **48, de 18 éditeurs**. Dans la liste : Google, OpenAI, Microsoft, Perplexity, Cloudflare, Liquid AI, Baseten, Upstage. On en parle beaucoup moins que des sorties de modèles frontière, et pourtant je ne me souviens pas d'une catégorie qui se soit remplie aussi vite.

J'ai donc ouvert une session Claude Code sur le dépôt de [system-one-router](https://github.com/mmornati/system-one-router) avec une consigne courte : *fais une recherche de marché sur ce qui vaut la peine d'être ajouté au projet, et propose un plan*. Le plan est revenu avec trois chantiers. J'ai répondu *« lance tout dans l'ordre »*. Le résultat est dans [mmornati/system-one-router#16](https://github.com/mmornati/system-one-router/pull/16) : 25 modèles de décision hébergés mesurés à côté de Jev, de nouveaux témoins dans le banc, et un pool de modèles mis à jour.

C'est le huitième article de la série. Si vous arrivez ici :

1.  [system-one-router](https://blog.mornati.net/fr/system-one-router-choisir-le-bon-llm-pour-chaque-prompt/) : une passerelle en Go qui pose quatre questions typées à un modèle de décision sur chaque prompt (sujet, complexité, risque, données privées) et choisit le LLM le moins cher capable d'y répondre, avec un benchmark de 80 prompts ;
2.  [Jev dans Home Assistant](https://blog.mornati.net/fr/jev-home-assistant-un-modele-de-decision-pour-mes-automatisations/) et sa [suite](https://blog.mornati.net/fr/jev-home-assistant-historique-retour-et-la-question-du-modele-local/) ;
3.  [Laya contre Jev, dix jours plus tard](https://blog.mornati.net/fr/laya-vs-jev-dix-jours-plus-tard-fine-tuning-sur-un-macbook/) ;
4.  [Clef-flash contre Jev](https://blog.mornati.net/fr/clef-flash-contre-jev-le-modele-de-decision-de-cloudflare-sur-un-macbook/) ;
5.  [Laya 0.4.2 et VegaML](https://blog.mornati.net/fr/laya-0-4-2-et-vegaml-un-modele-de-decision-a-moteur-physique-sur-un-macbook/) ;
6.  [Jev 1.14 et Kev-4B](https://blog.mornati.net/fr/jev-1-14-et-kev-4b-un-meilleur-classifieur-et-le-modele-ouvert-le-plus-proche/) ;
7.  [LiquidAI d1, Olala et Kev-4B en 4 bits](https://blog.mornati.net/fr/d1-olala-et-kev-4b-en-4-bit-un-modele-de-chat-peut-il-etre-un-system-one/).

> **La page des résultats est à jour.** Les passages de décembre sont sur [**/system-one-benchmark/**](https://blog.mornati.net/system-one-benchmark/), dans un onglet à part.

> **Ce qui est comparable avec les articles précédents, et ce qui ne l'est pas.** Les prompts et les étiquettes sont les mêmes : la précision sur le sujet, la complexité et le risque se compare donc directement avec septembre. Le pourcentage de « routes identiques à gold » et les coûts, non : le pool de modèles a changé dans cette PR. Sur les mêmes prompts, Jev 1.13 passe de 72 % à 61 % de routes gold, uniquement parce que les modèles derrière le routeur et leurs prix ne sont plus les mêmes.

## Trois mois de marché, en dates

Les dates ci-dessous viennent des dates de mise en ligne dans l'API publique d'OpenRouter (`/api/v1/models?output_modalities=decisions`), lue le 12 décembre, et des annonces des éditeurs quand je les ai trouvées.

| Date | Ce qui arrive |
| --- | --- |
| 15 septembre | TypeSafe sort Jev en accès anticipé |
| 18 septembre | `typesafe/jev-1.13`, premier modèle de décision listé sur OpenRouter |
| 25 au 30 septembre | Les premiers autres : Kev-4B, Respan, Upstage Solar Decide, Together |
| 1er octobre | Cloudflare [Clef et Clef-flash](https://blog.cloudflare.com/clef-decision-models/), sous Apache-2.0 |
| 6 octobre | `openai/gpt-6-luna-decisions` |
| 10 octobre | `microsoft/microsoft-decision-1` |
| 14 et 15 octobre | Les Decider de Perplexity, puis Jev 1.14 |
| 16 octobre | Liquid AI `d1-ultra` |
| 22 au 29 octobre | Baseten : Elephant, Mammoth, Joey |
| 11 novembre | Google [Gemini Decision 1](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) |
| 12 et 13 novembre | Perplexity Decider v1.3, HeyGen Decision 1 |
| 16 et 17 novembre | Liquid d1.2, Microsoft-Decision-1.1 |
| 20 novembre | Baseten Bison et Groundhog |
| 1er décembre | `liquid/d1.3-ultra` |
| 11 décembre | Cloudflare Clef 2 |

![Nombre d'entrées et d'éditeurs dans le catalogue de modèles de décision d'OpenRouter, de fin septembre au 12 décembre 2026](https://blog.mornati.net/fr/48-modeles-de-decision-en-trois-mois-jev-nest-plus-seul-ni-premier/catalogue.png "Le catalogue « decisions » d'OpenRouter, reconstruit à partir des dates de mise en ligne. Les modèles retirés depuis n'apparaissent pas : ce sont des minimums.")

Le compte, reconstruit à partir de ces dates : **8 entrées de 5 éditeurs** fin septembre, 26 de 12 éditeurs le 16 octobre, 32 de 13 fin octobre, **48 de 18** le 12 décembre. Le chiffre inclut les alias `~latest`, les variantes `:free` et un modèle d'extraction (Clairic de Cloudflare). Le jour du passage, le 11 décembre, la session en comptait 45.

Et ce n'est que la partie hébergée. Une [liste communautaire](https://github.com/AnotiaWang/awesome-decision-models) recense de son côté une cinquantaine de modèles à poids ouverts.

Autre signe : le routage lui-même a adopté l'idée. OpenRouter a [annoncé le 6 novembre](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) de nouveaux routeurs Auto et Auto Code construits sur un modèle de décision rapide, avec un coût annoncé 74 % plus bas qu'Opus 5.5 à score comparable sur cinq benchmarks. C'est un chiffre d'éditeur, sans données publiques pour le vérifier. vLLM Semantic Router a fait le même choix dans sa [version 0.5](https://vllm.ai/blog/2026-12-02-v0.5-vllm-sr-ariadne-release) du 2 décembre.

## Ai-je le droit de publier ces chiffres ?

Avant d'aller plus loin, une vérification que j'aurais dû faire en septembre.

En préparant cet article, je suis tombé sur [une analyse](https://wunderlandmedia.com/typesafe-ai-jev-terms-of-service-gdpr) du contrat de TypeSafe datée du 18 septembre. Elle cite une clause 2.3(f) du Master Customer Agreement : le client ne doit pas *« publish benchmarks or performance information about the Services »*. Un [autre article](https://darkfactory.dev/news/2026-09-19-extra/story-2) du 19 septembre cite la même clause, dans la version du contrat datée du 27 août.

Publier des benchmarks de Jev, c'est à peu près tout ce que fait cette série. J'ai donc lu le [contrat actuel](https://typesafe.ai/legal/mca) en entier, le 12 décembre. Il est daté du 23 septembre 2026, et **cette clause n'y est plus**. La clause 2.3(f) est maintenant *« interfere with the operation of the Services »*. Le mot « benchmark » n'apparaît nulle part dans le contrat, ni dans la [politique d'usage acceptable](https://typesafe.ai/legal/acceptable-use-policy). Plusieurs sources secondaires disent que la clause a été retirée le 19 septembre, quelques jours après le lancement. Je n'ai pas trouvé d'annonce de TypeSafe à ce sujet.

Ce qui reste, et qui compte pour ce projet, c'est la clause 2.3(b) : pas de distillation, pas d'entraînement d'un modèle à imiter les sorties de Jev, pas de développement d'un produit concurrent à partir du service. C'est la raison pour laquelle je n'utilise pas les réponses de Jev comme étiquettes pour entraîner un modèle local. Deux précisions : j'appelle Jev à travers OpenRouter, pas avec un compte TypeSafe, et je ne suis pas juriste. Si vous publiez vos propres mesures, lisez la version du contrat qui s'applique à vous.

## Ce que le banc a gagné avant de mesurer

La recherche de marché a remonté deux articles indépendants qui m'ont fait changer le banc avant de lancer le moindre modèle.

Le premier, [« Dynamic LLM Routers are Often Misguided »](https://arxiv.org/abs/2610.02762) (octobre 2026), analyse six routeurs commerciaux dans 14 configurations. Sa conclusion : aucun ne fait mieux qu'un routeur qui choisit au hasard entre deux modèles bien choisis, à coût égal. Le second, une [évaluation de quatre routeurs open source](https://arxiv.org/abs/2608.14641) (juillet 2026), trouve qu'un témoin « toujours le palier moyen » égale le meilleur routeur sur trois benchmarks sur quatre, et recommande d'ajouter systématiquement ces témoins à toute évaluation de routeur.

Les deux articles portent sur la génération précédente de routeurs, pas sur ceux qui utilisent un modèle de décision. Mais la question s'applique à mon banc : est-ce que mon « 72 % de routes gold » mesurait le modèle de décision, ou simplement le choix du pool ? Le banc a donc gagné :

*   **Le « modèle adéquat ».** La part des prompts envoyés à un modèle qui atteint le niveau de qualité demandé par les étiquettes. « Route = gold » ne compte que le modèle exact. Un modèle plus cher que gold, c'est du gaspillage, mais c'est adéquat.
*   **Des témoins.** « Toujours X » envoie tous les prompts au même modèle. « Mélangé » garde la répartition de modèles d'un fournisseur, mais la distribue aux prompts au hasard (moyenne de 2 000 tirages).
*   **Une température ajustée par modèle**, celle qui minimise la log-loss sur le sujet. C'est l'astuce des articles précédents, maintenant calculée par le banc.
*   **L'ordre des options.** Chaque prompt est posé une seconde fois avec les options de sujet dans l'ordre inverse, et le rapport dit combien de fois la réponse reste la même.
*   **Un second jeu de prompts.** 138 nouveaux prompts, dans le même format. Leurs étiquettes sont un premier jet que personne d'autre n'a relu : c'est une vérification du classement, pas une référence.

## Le pool a changé aussi

Le deuxième chantier concernait les modèles qui *répondent*, ceux derrière le routeur.

| Avant | Maintenant | Pourquoi |
| --- | --- | --- |
| `deepseek/deepseek-v4.1-flash` | `deepseek/deepseek-v4.1-flash-1017` | Version plus récente |
| `openai/gpt-5.6-luna` (0,20 $ / 1,20 $) | `openai/gpt-6-luna` (0,10 $ / 0,50 $) | Le successeur, à moitié prix |
| `anthropic/claude-sonnet-5` | `anthropic/claude-sonnet-5.5` (toujours 2 $ / 10 $) | Le successeur. Son raisonnement ne peut pas être désactivé |
| Effort de raisonnement `low` au minimum | `none` à la complexité 0 | Voir la mesure ci-dessous |

Deux erreurs dans mon modèle de coût ont été corrigées au passage.

La première : `qwen/qwen3.7-flash` ne coûte 0,03 $ / 0,13 $ par million de tokens que sous 32 000 tokens de prompt. Au-delà, c'est 0,10 $ / 0,40 $, et 0,20 $ / 0,80 $ à partir de 256 000. Mon fichier de configuration ne connaissait que le premier palier.

La seconde est plus intéressante. Le prix catalogue dit peu de chose sur ce que coûte vraiment un modèle bon marché sur un prompt trivial, parce qu'il raisonne avant de répondre. Huit prompts triviaux, mesurés avec un petit script :

| Modèle | Effort | Tokens de sortie | dont raisonnement | Coût pour 1 000 prompts |
| --- | --- | --- | --- | --- |
| `qwen/qwen3.7-flash` | low | 685 | 562 | 0,090 $ |
| `qwen/qwen3.7-flash` | none | 80 | 0 | **0,011 $** |
| `deepseek/deepseek-v4.1-flash-1017` | low | 152 | 88 | 0,068 $ |
| `deepseek/deepseek-v4.1-flash-1017` | none | 92 | 0 | 0,044 $ |
| `openai/gpt-6-luna` | low / none | 39 / 39 | 0 / 0 | 0,022 $ |

À l'effort `low` que la passerelle envoyait jusqu'ici, Qwen 3.7 Flash, le modèle le moins cher de mon pool sur le papier, était **le plus cher des cinq** sur un « bonjour » : 562 tokens de raisonnement pour 80 tokens de réponse. La passerelle envoie maintenant `none` quand la complexité est à 0. Sonnet 5.5 et Opus 5.5 refusent `none` avec une erreur HTTP 400, ils gardent donc `low` comme minimum.

### Une correction sur DeepSeek

Le compte rendu de la PR dit que « le prix de DeepSeek a augmenté le lendemain ». C'est faux, et l'erreur est la mienne : je ne l'avais pas vérifié avant de fusionner.

Ce qui a changé entre le 11 et le 12 décembre, c'est le prix *affiché par OpenRouter* pour ce modèle : de 0,045 $ / 0,25 $ à 0,15 $ / 0,60 $ par million de tokens. Le premier prix était celui d'un hébergeur tiers. Le second est le tarif de DeepSeek lui-même, tel qu'il figure sur sa [page de prix](https://api-docs.deepseek.com/quick_start/pricing) : 0,15 $ / 0,60 $ en heures creuses, le double en heures de pointe (de 01:00 à 04:00 et de 06:00 à 10:00 UTC, du lundi au vendredi). Ces heures de pointe existent depuis le mois d'août.

Ça ne change rien aux tableaux, qui utilisent tous les prix du 11 décembre. Mais ça change la leçon : le prix d'un modèle sur un agrégateur dépend de l'hébergeur qui le sert ce jour-là, et **un prix peut maintenant dépendre de l'heure**. Ma passerelle lit le prix de base au démarrage. Elle n'applique pas encore les tarifs horaires.

## Les résultats : 25 modèles hébergés à côté de Jev

80 prompts, le nouveau pool, chaque modèle avec sa température ajustée. Voici le haut du tableau, trié par routes gold. Les 26 lignes, avec l'ECE, la latence et le test d'ordre des options, sont dans [docs/benchmark.md](https://github.com/mmornati/system-one-router/blob/main/docs/benchmark.md) et sur la [page des résultats](https://blog.mornati.net/system-one-benchmark/).

| Modèle | Sujet | Complexité | Risque | Route = gold | Adéquat (mélangé) | Moins cher / plus cher que gold | Coût estimé des modèles | $ pour 1 000 décisions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `liquid/d1.3-ultra`, T = 0,33 | **95 %** | **76 %** | **82 %** | **65 %** | 86 % (65 %) | 11 / 17 | 1,10 $ | 0,022 $ |
| `upstage/solar-decide-flash`, T = 1,25 | 82 % | 66 % | 60 % | 64 % | 81 % (62 %) | 16 / 13 | 1,13 $ | 0,112 $ |
| **Jev 1.14** | 88 % | 69 % | 65 % | 62 % | 96 % (69 %) | 4 / 26 | 1,46 $ | 0,038 $ |
| `pplx-decider-latest`, T = 0,65 | 90 % | 74 % | 75 % | 62 % | **99 %** (72 %) | 1 / 29 | 1,48 $ | 0,012 $ |
| `baseten/mammoth-1`, T = 0,66 | 91 % | 68 % | 76 % | 60 % | 94 % (69 %) | 5 / 27 | 1,41 $ | 0,070 $ |
| `pplx-decider-flash-v1.3:free`, T = 0,72 | 89 % | 69 % | **82 %** | 59 % | 89 % (68 %) | 8 / 25 | 1,17 $ | **0 $** |
| `baseten/joey-1`, T = 0,60 | 90 % | 62 % | 62 % | 57 % | 91 % (70 %) | 7 / 27 | 1,25 $ | 0,007 $ |
| `liquid/d1.2`, T = 0,51 | **95 %** | 71 % | 74 % | 57 % | 90 % (68 %) | 8 / 26 | 1,24 $ | 0,010 $ |
| `microsoft/microsoft-decision-1.1` | 89 % | 66 % | 74 % | 56 % | 91 % (69 %) | 7 / 28 | 1,29 $ | 0,023 $ |
| `openai/gpt-6-luna-decisions`, T = 0,74 | 84 % | 61 % | 81 % | 56 % | 84 % (64 %) | 14 / 21 | 0,95 $ | 0,088 $ |
| `cloudflare/clef-flash`, T = 0,58 | 88 % | 64 % | 78 % | 54 % | 94 % (71 %) | 5 / 32 | 1,39 $ | 0,032 $ |

Les témoins, sur les mêmes prompts, sans aucun modèle de décision. La route gold coûte 1,16 $ et elle est adéquate à 100 % par définition.

| Toujours | Adéquat | Coût estimé |
| --- | --- | --- |
| `deepseek-v4.1-flash-1017` | 52 % | 0,03 $ |
| `gpt-6-luna` | 65 % | 0,06 $ |
| `claude-sonnet-5.5` | 88 % | 1,15 $ |
| `claude-opus-5.5` | 100 % | 2,29 $ |

Ce que j'en lis :

*   **Jev n'est plus seul, et plus premier.** `liquid/d1.3-ultra` est devant Jev 1.14 sur le sujet, la complexité, le risque et les routes gold. Sur le second jeu de prompts, il reste devant sur la complexité, le risque et les routes (67 % contre 60 %). Et une décision coûte environ la moitié : les deux modèles affichent le même prix catalogue, 0,042 $ par million de tokens d'entrée, mais la facture mesurée n'est pas la même.
*   **Il lui faut sa température.** Tel que livré, d1.3-ultra n'est confiant que sur 48 % de ses réponses et tombe à 44 % de routes gold. Avec T = 0,33, il passe à 65 %. C'est la même histoire que pour Kev, Clef-flash et d1-2B dans les articles précédents : un modèle juste mais timide.
*   **Il sous-dimensionne plus que Jev.** 11 prompts envoyés à un modèle trop bon marché, contre 4 pour Jev. C'est ce qui fait baisser sa facture, et c'est aussi son risque.
*   **Le peloton est serré.** Tous les modèles hébergés mesurés sont à moins de six points de Jev sur le sujet (de 82 % à 95 %), et 18 sur 25 font mieux que lui sur le risque. Ce qui les sépare, c'est la complexité et la calibration de la confiance.
*   **`pplx-decider` est le choix sûr, pas le moins cher.** 99 % de routes adéquates, un seul prompt sous-dimensionné. Sur le second jeu, c'est aussi celui qui surdimensionne le plus : 3,25 $ pour une route gold à 2,00 $.
*   **Le gratuit fonctionne.** `pplx-decider-flash-v1.3:free` ne coûte rien par décision et reste à quelques points de Jev sur les deux jeux. Les routes gratuites ont une limite de débit : la variante gratuite non-flash a répondu HTTP 429 sur 34 des 80 prompts.
*   **L'ordre des options compte peu.** Entre 94 % et 100 % de réponses identiques pour la plupart. Un peu moins pour `solar-decide-flash` (86 %), `scaledown/classify-1` (88 %), `span-02` et `kev-4b` (90 %).

Trois modèles n'ont pas pu être mesurés. `google/gemini-decision-1` a répondu HTTP 404 : la politique de données de mon compte n'autorise aucun de ses points d'accès. `morph/reflex` a répondu 424, et `togethercomputer/tev1-4b-experimental` n'était pas servi.

## Ce que chaque éditeur publie, à côté de ce que j'ai mesuré

J'ai voulu savoir ce que chaque éditeur dit de son modèle, et si mon petit banc raconte la même chose. Les chiffres « éditeur » ci-dessous sont déclarés par leurs auteurs, sur leurs propres jeux de test. Je les cite, je ne les ai pas reproduits.

### Liquid AI : d1.3-ultra et d1.2

Liquid ne publie ni la taille, ni le modèle de base, ni les poids de d1.3-ultra, et je n'ai pas trouvé d'annonce propre à cette version. Pour d1.2, [son article du 16 novembre](https://www.liquid.ai/blog/d1-2) donne une erreur de calibration mesurée sur 13 benchmarks et 22 505 questions : 0,8 point pour d1.2-ultra, 1,2 pour d1.2, 2,7 pour Jev 1.14, 3,7 pour le Decider v1.3 de Perplexity, 7,2 pour GPT-6 Luna.

Côté indépendant, [Artificial Analysis](https://artificialanalysis.ai/decision-models/d1-3-ultra) lui donne 76 sur son Decision Index, troisième de 30 modèles, à 191 ms par tâche. Et [ClaimBench](https://www.vals.ai/benchmarks/claimbench) de Vals AI (vérification d'affirmations sur des rapports financiers) le classe deuxième sur 33, à 99,85 %.

Sur mon banc : premier. Les trois sources sont d'accord.

La famille ouverte, que j'ai testée [dans l'article précédent](https://blog.mornati.net/fr/d1-olala-et-kev-4b-en-4-bit-un-modele-de-chat-peut-il-etre-un-system-one/), reste sous LFM Open License, qui limite l'usage commercial aux organisations de moins de 10 M$ de chiffre d'affaires annuel.

### Perplexity : Decider v1.3 et Flash

[L'article de Perplexity](https://www.perplexity.ai/hub/blog/perplexity-decider) est le plus détaillé du lot. Decider v1.3 est construit sur Qwen3.8-27B, et Flash est distillé à partir de lui sur Qwen3.5-4B. Perplexity annonce 91,6 % de précision moyenne sur 63 tâches de classification, 6,54 points au-dessus de ses propres classifieurs de production. Et un chiffre qui m'intéresse pour le routage : en réordonnant et en renommant les options, Decider v1.3 change de réponse sur 0,27 % des questions, contre 2,69 à 4,84 % pour Jev 1.14.

Sur mon banc, le test d'ordre des options ne montre pas cet écart : 94 % de sujets identiques pour `pplx-decider-latest`, 96 % pour Jev. Mon test est plus petit (80 prompts, une seule transformation), je ne peux donc ni confirmer ni contredire.

L'article dit que les deux modèles sont disponibles sur Hugging Face sous licence Apache. La [fiche du modèle](https://huggingface.co/perplexity-ai/pplx-decider-flash-v1.3) affiche bien `apache-2.0`, mais précise que le dépôt est privé et demande un jeton avec accès. Je n'ai pas essayé de le télécharger.

### Upstage : Solar Decide Flash

C'est la surprise de mon tableau : deuxième sur les routes gold. Et c'est le modèle sur lequel les sources divergent le plus. Upstage ne publie aucun benchmark. Sur ClaimBench, il est 32e sur 33, à 82,45 %.

L'explication est dans les colonnes d'à côté. Sur mon banc aussi, c'est l'un des moins précis : 82 % sur le sujet, 60 % sur le risque. Il arrive deuxième sur les routes parce qu'il choisit bon marché : 16 prompts sous-dimensionnés, le plus haut du tableau, et seulement 81 % de routes adéquates. « Route = gold » compte les modèles exacts, et un routeur qui vise bas tombe souvent juste sur des prompts faciles. C'est exactement pour ça que la colonne « adéquat » existe maintenant.

### Microsoft, OpenAI, Google

**Microsoft-Decision-1.1** annonce un score de 68 sur l'index d'Artificial Analysis, ce que l'index confirme. Sa documentation prévient que les scores bougent avec la formulation et l'ordre des options. Sur mes prompts, c'est l'un des cinq modèles à 100 % de sujets identiques quand l'ordre est inversé.

**OpenAI** sert GPT-6 Luna à travers une API Decisions et ne publie aucun chiffre de qualité ou de calibration. Artificial Analysis lui donne 60. Sur mon banc : 84 % sur le sujet, 61 % sur la complexité, mais 81 % sur le risque, parmi les meilleurs.

**Google** annonce pour Gemini Decision 1 une latence de 150 à 250 ms de bout en bout, 0,10 $ par million de tokens d'entrée, et l'erreur de calibration la plus faible sur sa propre suite. Je n'ai pas pu le mesurer.

### Baseten, Cloudflare, Nace, HeyGen

**Baseten** a cinq modèles, tous à poids ouverts, sur des bases Qwen et Gemma 4. La [fiche de bison-1](https://huggingface.co/baselabs/bison-1) annonce 76 sur l'index d'Artificial Analysis et le présente comme le modèle le mieux calibré de cet index (score de Brier de 0,14). Sur mon banc, les cinq sont entre 50 % et 60 % de routes gold. Le plus petit, `joey-1` (2B), fait 90 % sur le sujet pour 0,007 $ les 1 000 décisions.

**Cloudflare** ne publie aucun chiffre de calibration pour la famille Clef. C'est pourtant `clef-flash` qui a **la meilleure calibration de mon tableau** (ECE de 0,030 avec sa température). En octobre, je l'avais [fait tourner en local](https://blog.mornati.net/fr/clef-flash-contre-jev-le-modele-de-decision-de-cloudflare-sur-un-macbook/) à 4 secondes par décision. Hébergé : 355 ms.

**Nace.AI** publie un [rapport technique](https://arxiv.org/abs/2611.07854) qui annonce une ECE de 1,40 % pour Drex Max. Sur mon banc, c'est l'un des trois modèles à 99 % de routes adéquates, mais aussi l'un des plus lents (882 ms).

**HeyGen** annonce [la meilleure ECE de cinq modèles](https://www.heygen.com/research/heygen-decision-1) pour sa version Turbo (0,0155). Sur mon banc, 0,038 : bon, pas le meilleur.

Vous avez peut-être remarqué quelque chose. Liquid, Google, Baseten, Nace et HeyGen annoncent chacun la meilleure calibration, chacun sur sa propre suite de tests. Ils ne peuvent pas tous avoir raison en même temps. C'est la meilleure raison que je connaisse de garder un banc à soi.

## Le classement neutre existe, et il raconte la même histoire

Il y a maintenant un classement indépendant : le [Decision Index d'Artificial Analysis](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index). Il combine six évaluations, dont une de symétrie (la réponse doit rester la même quand la question est reformulée), et son score est la précision moins le score de Brier : un modèle doit être juste *et* savoir quand il l'est.

Dans sa première version, le 13 octobre, Jev 1.13 était en tête de 11 modèles. Aujourd'hui, l'index couvre 30 modèles et le haut du classement affiché est :

| Modèle | Score |
| --- | --- |
| GLiDE v1.3 (Fastino) | 79 |
| SubQ Snap 1.3 (Subquadratic) | 77 |
| d1.3-ultra (Liquid AI) | 76 |
| Bison 31B (Baseten) | 76 |
| Decider v1.3 (Perplexity) | 70 |
| Microsoft-Decision-1.1 | 68 |
| Jev 1.14, Gemini Decision 1 | 66 |
| GPT-6 Luna (Decisions) | 60 |

La méthode de l'index a changé entre les deux dates, les scores d'octobre et de décembre ne se comparent donc pas. Le classement, si : Jev est passé de premier à la deuxième moitié du tableau.

Mon banc ne mesure pas la même chose. L'index pose des questions générales, le mien pose quatre questions de routage sur des prompts de développeur, en plusieurs langues. Pourtant les deux disent la même chose sur l'ordre : d1.3-ultra devant, Decider et Microsoft au-dessus de Jev, GPT-6 Luna derrière. Quand un banc de 80 prompts fait à la maison et un index professionnel sont d'accord, j'ai un peu plus confiance dans les deux.

Un point à garder en tête : selon Artificial Analysis, les LLM généralistes font encore mieux que les modèles de décision sur ces questions, mais pour un coût par tâche de dix à cent fois plus élevé. Les modèles de décision ne gagnent pas sur l'intelligence. Ils gagnent sur le prix et le temps.

## Et sur un portable ?

Le troisième chantier, plus court : ce qui tourne en local, sur le même M4 de 16 Go.

| | Sujet | Complexité | Risque | ECE | Route = gold | Latence p50 |
| --- | --- | --- | --- | --- | --- | --- |
| d1-Omni-2B, T = 0,65 (MPS) | **84 %** | **68 %** | 56 % | **0,064** | **49 %** | 488 ms |
| Strands Decider 2B v21 (MPS) | 81 % | 51 % | **66 %** | 0,075 | 41 % | 1 665 ms |
| GLiNER2.5-Decide anglais, T = 0,36 (CPU) | 75 % | 45 % | 25 % | 0,107 | 22 % | 450 ms |
| GLiNER2.5-multi-Decide, 287M (CPU) | 55 % | 36 % | 25 % | 0,245 | 15 % | **185 ms** |

*   **d1-Omni-2B** est le meilleur modèle local de ce tour sur la complexité (68 %, Jev : 69 %), là où presque tous les modèles ouverts échouent.
*   **Strands Decider 2B**, d'AWS, est le seul modèle local calibré tel que livré, et il est sous Apache-2.0. Mais quatre questions prennent 1,7 seconde sur mon M4, loin des 153 ms que sa fiche annonce sur un M3 Pro avec MLX.
*   **GLiNER2.5-Decide** est un classifieur de sujet, pas un routeur. Il note le risque au niveau 1 sur les 80 prompts. Il est petit, sous Apache-2.0, et il a un chemin de fine-tuning documenté : c'est une base à entraîner, pas un modèle à utiliser tel quel.
*   **Laya 0.6.0 et VegaML 0.20.8** : les mêmes réponses qu'en octobre et en novembre. Les têtes « model-routing » livrées avec Laya 0.6 ne se transfèrent pas à mes questions : elles répondent « frontier » sur 69 prompts sur 80.

L'écart entre le local et l'hébergé s'est creusé. En novembre, le meilleur modèle local était à une dizaine de points de Jev. En décembre, le meilleur modèle hébergé est passé *devant* Jev, et le local n'a pas suivi.

## Alors, est-ce que ça fait économiser de l'argent ?

C'est la partie que j'aurais préféré ne pas trouver, et c'est la plus utile.

![Coût estimé des modèles et part de routes adéquates, pour les modèles de décision et les témoins « toujours X »](https://blog.mornati.net/fr/48-modeles-de-decision-en-trois-mois-jev-nest-plus-seul-ni-premier/cost.png "Chaque point est une façon de router les 80 prompts. En haut à gauche, c'est mieux : adéquat et pas cher.")

Regardez le témoin « toujours Sonnet 5.5 » : adéquat sur 88 % des prompts pour 1,15 $. Jev route pour 1,46 $, avec 96 % de routes adéquates. Sur le second jeu, même chose : 2,01 $ pour le témoin, 2,71 $ pour Jev.

Autrement dit : contre un modèle intermédiaire fixe, **mon routeur n'achète pas une facture plus basse. Il achète de la qualité sur les prompts difficiles**, ceux qui ont besoin d'Opus, et il la paie en surdimensionnant une partie des prompts faciles. La comparaison avec « toujours Opus » (2,29 $) que je mettais en avant depuis septembre est vraie, mais c'est la plus flatteuse.

Deux choses nuancent ce constat.

D'abord, les décisions portent une vraie information. Chaque modèle hébergé fait 15 à 27 points de mieux que son propre témoin « mélangé ». Si le routage n'était qu'un effet du pool, comme dans les audits cités plus haut, les deux colonnes seraient proches. Elles ne le sont pas.

Ensuite, la facture baisse quand le modèle de décision surdimensionne moins. C'est ce que fait d1.3-ultra : 1,10 $ et 2,10 $ sur les deux jeux, sous le témoin Sonnet sur le premier, avec 86 % et 88 % de routes adéquates. Le prix à payer, ce sont ses 11 prompts sous-dimensionnés.

Je ne change pas encore le modèle par défaut du projet. Un passage sur 80 prompts et un sur 138 avec des étiquettes non relues ne suffisent pas pour ça. Mais Jev n'est plus le choix évident qu'il était.

## Les limites

*   80 et 138 prompts, **un seul passage** par modèle.
*   Les températures sont ajustées sur les 80 prompts eux-mêmes. Seul le second jeu est hors échantillon.
*   Les étiquettes du second jeu sont un premier jet, sans relecture par une deuxième personne.
*   Le décalage de risque (`risk_offset: -0.3`) a été réglé pour Jev et il est appliqué à tout le monde.
*   La latence est mesurée depuis un seul endroit, sur une seule soirée.
*   Quatre lignes du tableau complet ont été relancées le 12 décembre, après que le compte s'est retrouvé à court de crédits, avec les prix du 11 pour rester sur une seule grille.
*   Les chiffres des éditeurs cités ici viennent de leurs pages, lues le 12 décembre. Ceux d'Artificial Analysis ne sont publiés qu'en graphiques.

## Ce que j'en retiens

1.  **Une règle fixe vaut plus qu'une règle précise.** Mes 80 prompts ne sont pas un grand benchmark. Mais ils n'ont pas bougé depuis septembre, et c'est ce qui permet de voir Jev passer de seul à troisième.
2.  **Ajoutez les témoins avant de vous féliciter.** « Toujours le modèle moyen » et « mélangé » prennent une heure à écrire et changent la lecture de tous les autres chiffres.
3.  **Le routage est réel, l'économie est plus petite qu'annoncé.** Les décisions battent largement le hasard. Contre un modèle intermédiaire fixe, elles achètent de la qualité, pas des dollars.
4.  **Tout le monde est le mieux calibré, sur son propre test.** Cinq éditeurs, cinq premières places. Mesurez sur vos prompts.
5.  **Le prix catalogue ment deux fois.** Une fois par le raisonnement caché (Qwen à `low`), une fois par l'hébergeur et l'heure (DeepSeek).
6.  **Le marché des petits modèles avance aussi vite que celui des grands.** De 8 à 48 entrées en dix semaines, avec Google, OpenAI et Microsoft dedans. On en parle moins parce que ces modèles ne font peur à personne.
7.  **Relisez le contrat, et relisez-le encore.** La clause qui interdisait de publier des benchmarks de Jev a existé, puis a disparu. Celle sur la distillation est toujours là.
8.  **Vérifiez ce que l'agent a écrit avant de fusionner.** La phrase sur DeepSeek dans la PR était fausse, et je l'avais laissée passer.

Le code et les tableaux complets sont dans [mmornati/system-one-router#16](https://github.com/mmornati/system-one-router/pull/16) et dans [docs/benchmark.md](https://github.com/mmornati/system-one-router/blob/main/docs/benchmark.md). Si vous avez fait tourner l'un de ces modèles sur vos propres prompts, ou si vous lisez autrement le témoin « toujours Sonnet », j'aimerais beaucoup le lire en commentaire.

## Comment c'est fait

Une session Claude Code sur le dépôt de system-one-router, sur une soirée et une nuit. Je lui ai demandé une recherche de marché et un plan : cinq agents ont cherché en parallèle (nouveaux modèles, nouvelles versions des modèles déjà testés, pool de modèles, routeurs et jeux de données), et un rapport est revenu avec un plan en trois priorités. J'ai répondu « lance tout dans l'ordre », puis, en cours de route, « à la fin, nettoie proprement la machine ». La session a ajouté les témoins et les paliers de prix, lancé les 25 modèles hébergés et les modèles locaux, écrit la documentation et ouvert la PR.

Pour cet article, une deuxième session a lu le rapport, la PR et les tableaux, cherché ce que chaque éditeur publie, puis relu à la source les points sensibles : le contrat de TypeSafe, la page de prix de DeepSeek, l'API d'OpenRouter, les deux articles arXiv et les classements cités. C'est elle qui a trouvé l'erreur sur DeepSeek et l'histoire de la clause sur les benchmarks. Ma part : la question de départ, « lance tout », et « vérifie en détail, surtout pour Jev ».
