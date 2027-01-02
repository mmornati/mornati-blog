---
title: "Votre agent IA mérite un harnais, pas un Far West"
url: https://blog.mornati.net/fr/your-ai-agent-deserves-a-tool-harness-not-a-wild-west/
author: Marco Mornati
date: 2026-05-31
language: fr
description: "Sortir du Far West des agents IA : comment construire un écosystème observé par un proxy et validé par des benchmarks, pour optimiser vos outils MCP et vos coûts en tokens."
tags: ["ai","machine-learning","software-engineering","benchmarking","llm","ai-engineering","enterprise-ai","ai-agent","model-context-protocol","mcp","llm-observability","token-optimization"]
translations:
  en: https://blog.mornati.net/your-ai-agent-deserves-a-tool-harness-not-a-wild-west.md
  it: https://blog.mornati.net/it/il-vostro-agente-ia-merita-un-harness-non-un-far-west.md
---

# Votre agent IA mérite un harnais, pas un Far West

Nous avons commencé comme tout le monde : donner au LLM l'accès à tout et espérer qu'il se débrouille. Connecter le MCP GitHub, le MCP Jira, le MCP de l'API produit interne, ajouter un ou deux schémas de base de données, et laisser le modèle se promener.

Ça a marché, plus ou moins. Le modèle pouvait répondre aux questions. Il pouvait effectuer des actions. Mais chaque session était imprévisible. Il appelait le mauvais outil, passait d'une API inutile à l'autre, hallucinait des paramètres d'endpoint et brûlait des tokens sur des données dont il n'avait jamais besoin.

Il y a quelques semaines, nous avons commencé à construire quelque chose de différent : un harnais. Pas simplement plus d'outils, mais un écosystème choisi avec soin, avec un proxy qui observe tout, un moteur de benchmark qui mesure ce qui compte, et une boucle d'apprentissage qui transforme les captures brutes en améliorations mesurables.

Les premiers résultats sont déjà intéressants, et nous venons tout juste de commencer.

* * *

## Principe 1 : Un MCP au-dessus d'une API produit n'est pas une UX

Rien de plus facile que d'envelopper une API interne dans un serveur MCP et de considérer le travail terminé. Vous générez une spécification OpenAPI, vous branchez un outil dessus, et le LLM a désormais accès à 47 endpoints.

Est-ce que ça aide ? À peine. Le modèle voit des signatures de fonctions au lieu de chemins REST. Mais il doit toujours comprendre quel endpoint appeler, dans quel ordre, avec quels paramètres, et quoi faire quand ça échoue.

Un MCP n'est pas une interface utilisateur. **Un MCP est une couche de transport.** La valeur ne vient pas d'exposer plus d'endpoints, elle vient de concevoir des opérations qui correspondent à ce que le LLM veut réellement accomplir.

### Exemple réel : un panier e-commerce

Votre API produit a :

* `POST /cart/items` — ajouter un article
* `PUT /cart/items/{id}` — mettre à jour la quantité
* `DELETE /cart/items/{id}` — supprimer un article
* `POST /cart/checkout` — démarrer la commande
* `GET /cart/delivery-options` — options de livraison disponibles
* `POST /cart/delivery-option` — sélectionner la livraison
* `POST /cart/payment` — soumettre le paiement
* `GET /cart/order-confirmation` — obtenir le reçu

Le LLM ne veut pas orchestrer un parcours de commande en 8 étapes. Il veut un outil MCP appelé `complete_checkout(cart_id, shipping_method, payment_token) → order_summary` qui gère l'orchestration en interne. Les endpoints API bruts sont disponibles pour les humains de l'équipe frontend. Le MCP devrait exposer des **intentions**, pas des endpoints.

**La règle :** si une signature d'outil MCP ressemble à quelque chose copié d'une interface Swagger, vous vous y prenez mal. Un MCP devrait alléger la charge cognitive du modèle, pas refléter la structure interne de l'API. Si vous voulez utiliser des APIs brutes, créez un SKILL, ajoutez la documentation OpenAPI comme source et le LLM saura quoi faire sans créer un MCP supplémentaire.

* * *

## Principe 2 : Les Skills sont des descripteurs de processus, pas des extraits de code

Les outils bruts disent au LLM *ce qu'il peut faire*. Un **Skill** lui dit *comment* faire quelque chose : le processus, l'ordre, la gestion des erreurs, les cas limites à vérifier.

```markdown
# internal-app-referential

Récupère les informations d'actifs du registre produit en utilisant des requêtes GraphQL directes.

## Quand utiliser
- L'utilisateur demande des informations sur les produits, composants ou leurs relations
- L'utilisateur a besoin d'informations sur la stack technologique à travers le portfolio
- L'utilisateur demande des vues au niveau domaine (finance, hr, ecommerce, ...)

## Processus
1. Appeler `read_skill` pour charger ces instructions
2. Utiliser `http_request` pour appeler l'endpoint GraphQL
3. Pour les comptages simples : utiliser la requête `aggregateProductCount`
4. Pour le filtrage par domaine : ajouter l'argument `domain`
5. Pour les requêtes technologiques : utiliser la requête `componentsWithStack`
6. Si HTTP 4xx ou 5xx : réessayer une fois, puis rapporter l'erreur à l'utilisateur

## Important
- Toujours requêter les champs spécifiques demandés — ne pas tout récupérer
- Paginer lors des requêtes de listes (20 par page)
- Si une requête ne retourne aucun résultat, répondre "aucune donnée trouvée" — ne pas deviner
```

Cela pourrait faire partie d'un vrai skill qui permet au LLM de naviguer dans un référentiel produit. Ce n'est pas du code, c'est de la **conception d'instructions**. Le LLM le lit, assimile le processus et l'exécute avec les outils disponibles.

### Pourquoi les contraintes de taille comptent

Nous avons tous appris ça à nos dépens. Les premiers skills étaient des textes de plus de 3000 mots couvrant toutes les variantes possibles, pour essayer de faire entrer le monde imprévisible d'un LLM dans un seul chemin prédéterminé. Avons-nous vraiment besoin de l'IA dans ce cas ? Plus la documentation grossissait, plus le LLM perdait de vue le processus à suivre.

Chaque skill respecte maintenant un **budget de contexte** :

* **Nom + Description** : tient dans la liste de skills du prompt système (1-2 lignes chacun)
* **Instructions complètes** : chargées à la demande via `read_skill`, elles doivent tenir en ~15 étapes
* **Un processus par skill** : pas d'embranchement vers d'autres workflows

Si un skill dépasse ces contraintes, il est divisé. La mémoire de travail du LLM est finie, traitez-la comme telle.

* * *

## Principe 3 : En juin 2026, chaque token a un prix

Le monde des APIs est largement passé à la facturation au token. Les forfaits mensuels existent encore pour certains produits grand public (GitHub Copilot, par exemple), mais les principaux fournisseurs de LLM (OpenAI, Anthropic, Google) facturent au token consommé. [\[1\]](https://www.stackspend.app/resources/blog/ai-api-pricing-guide-2026) [\[2\]](https://openai.com/api/pricing) [\[3\]](https://docs.anthropic.com/en/docs/about-claude/pricing) [\[4\]](https://cloud.google.com/vertex-ai/generative-ai/pricing)

Pour l'accès API, il n'y a plus de facture mensuelle prévisible, juste des compteurs qui tournent sur chaque requête, chaque prompt système, chaque schéma d'outil, chaque réponse trop bavarde.

| Fournisseur | Entrée ($/1M tokens) | Sortie ($/1M tokens) | Notes |
| --- | --- | --- | --- |
| OpenAI GPT-5.2 | $1.75 | $14.00 |  |
| OpenAI GPT-5 Mini | $0.25 | $2.00 | Niveau économique |
| Claude Sonnet 4.6 | $3.00 | $15.00 | Supplément pour les longs contextes, au-dessus de 200K en entrée |
| Gemini 2.5 Pro | $1.25 | $10.00 | Tarifs plus élevés au-dessus de 200K entrée |
| GitHub Copilot Pro | $10/mois | forfait par siège | Des limites d'utilisation s'appliquent ; pause des nouvelles inscriptions depuis avril 2026 [\[5\]](https://github.blog/news-insights/company-news/changes-to-github-copilot-individual-plans/) |

> **GitHub Copilot change ses plans individuels le 1er juin 2026.** [\[5\]](https://github.blog/news-insights/company-news/changes-to-github-copilot-individual-plans/) L'entreprise a annoncé des limites d'utilisation plus strictes, des changements de disponibilité de modèle (Opus retiré des plans Pro), et un passage à des limites hebdomadaires basées sur les tokens. Si Copilot fait partie de votre harnais, gardez un œil dessus.

Chaque token dans chaque prompt système, chaque schéma d'outil injecté, chaque réponse d'API trop bavarde : vous payez tout.

Cela change la façon de concevoir votre harnais. Quand l'IA veut un nom de client, lui donner l'objet client complet (adresse, préférences, historique de commandes, méthodes de paiement, 15 relations imbriquées) n'est pas seulement une mauvaise conception, c'est une mauvaise conception **qui coûte cher**.

### Vos APIs originales doivent aussi être prêtes pour l'IA

Il m'a fallu un moment pour formuler clairement ce point : la couche MCP n'est pas la seule à repenser. **Vos API produit elles-mêmes devraient être conçues en pensant aux LLM.**

Un LLM appelant un endpoint REST standard reçoit tout en retour : chaque champ, chaque objet imbriqué, chaque ressource liée. C'est acceptable pour un frontend, qui affiche ce dont il a besoin et ignore le reste (ça marche, mais vous gaspillez quand même des ressources). Pour un LLM, chaque champ est un token qu'il doit traiter, et les tokens coûtent de l'argent.

La solution n'est pas toujours "ajouter un MCP par-dessus". Parfois, il vaut mieux revenir à l'API elle-même et se demander : à quoi ressemblerait-elle si un agent IA en était le consommateur principal ?

**L'approche possible :** soit concevoir des endpoints de consultation dédiés, qu'un LLM pourrait interroger pour ne récupérer qu'un sous-ensemble de champs, soit envelopper les APIs existantes avec une fine couche MCP qui fait le filtrage et la conversion :

```graphql
# Ce que l'API produit expose aux humains
query {
  customer(id: "123") {
    name, email, address, phone, preferences, paymentMethods,
    orders { items, total, status, history }
  }
}

# Ce qu'une API pensée pour les LLM pourrait exposer
query {
  customer(id: "123") {
    name              # → "Marco Mornati"
    # C'est tout. Juste ce que le modèle a demandé.
  }
}
```

La deuxième requête coûte une fraction de la première en tokens, et le modèle obtient exactement l'information dont il a besoin sans bruit.

Cela s'applique au-delà de GraphQL : partout où votre LLM fait des appels API (REST, gRPC, n'importe quoi), le principe est le même : **demandez ce dont vous avez besoin, pas tout ce qui existe**. Soit l'API permet de choisir finement les champs, soit une couche MCP filtre la réponse avant qu'elle n'atteigne le modèle. Le MCP est souvent le bon choix pour les produits existants que vous ne pouvez pas modifier, mais pour les nouvelles APIs, pensez-les pour l'IA dès le départ.

* * *

## Principe 4 : observez tout, puis améliorez

Vous ne pouvez pas optimiser ce que vous ne mesurez pas. C'est là que les outils **proxy** et **benchmark** peuvent tout changer.

### Le proxy : une couche d'observation transparente

Le proxy se situe entre chaque client LLM et le fournisseur. Chaque requête, réponse, appel d'outil, mesure de durée et nombre de tokens est capturé, sans changer une seule ligne de code applicatif.

![Le proxy se place entre l'application, le fournisseur de LLM et les outils MCP, et enregistre chaque capture en local](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714980/blog/blog/your-ai-agent-deserves-a-tool-harness-not-a-wild-west/00-80d278b0-a376-408d-9864-84f9618b9393.webp.webp)

Le proxy a deux modes :

1. **Mode serveur** : fonctionne comme un serveur HTTP. Il suffit d'y connecter n'importe quel client compatible OpenAI, et chaque interaction est capturée de façon transparente.

2. **Mode benchmark/CLI** : fonctionne sans interface à partir de fichiers YAML : il envoie les prompts au LLM, exécute automatiquement les MCP et les skills, puis enregistre tout pour l'analyse.

### Le benchmark : des tests unitaires pour le comportement de l'IA

C'est la partie qui m'enthousiasme le plus. Un fichier de configuration de benchmark ressemble à ceci :

```yaml
project: my-app

model: gpt-5-mini

system_prompt: >-
  You are a helpful assistant. Skills provide specialised instructions.
  Always use `read_skill` to load skill instructions before acting.

skills:
  - name: my-skill
    path: ./skills/my-skill/SKILL.md

env:
  - GRAPH_URL
  - API_KEY

max_iterations: 30

prompts:
  - text: "How many products and components do we have?"
    asserts:
      - type: tool_called
        tool: read_skill
        times: 1
      - type: tool_called
        tool: http_request
        times_min: 1
      - type: tool_result_not_contains
        tool: http_request
        value: "HTTP 4"
      - type: response_contains
        value: "product"
      - type: response_contains
        value: "component"

  - text: "Which services have no monitoring? Flag any Tier-1 ones."
    asserts:
      - type: tool_called
        tool: read_skill
        times: 1
      - type: tool_called
        tool: http_request
        times_min: 1
      - type: tool_result_not_contains
        tool: http_request
        value: "HTTP 5"
      - type: response_contains
        value: "monitor"
```

Ce sont des **tests unitaires pour le comportement de l'IA**. Les assertions de chaque prompt vérifient :

* Est-ce que le bon outil a été appelé ? (`tool_called`)
* A-t-il été appelé le bon nombre de fois ? (`times:`, `times_min:`, `times_max:`)
* L'outil a-t-il retourné des erreurs ? (`tool_result_not_contains: "HTTP 4"`)
* La réponse finale contenait-elle l'information attendue ? (`response_contains:`)

Le moteur de benchmark envoie chaque prompt au LLM, exécute tous les appels d'outils demandés par le modèle (outils MCP compris), évalue chaque assertion et produit un rapport de réussite ou d'échec :

```plaintext
Running benchmark: my-app
Model: gpt-5-mini | Prompts: 9 | Skills: 1

[1/9] "How many products and components do we have?"
  ✓ tool_called: read_skill (1)
  ✓ tool_called: http_request (min 1)
  ✓ tool_result_not_contains: http_request → "HTTP 4"
  ✓ response_contains: product
  ✓ response_contains: component
  Score: 1.0 / Assertions: 5 passed, 0 failed

[2/9] "Which services have no monitoring?"
  ✓ tool_called: read_skill (1)
  ✓ tool_called: http_request (min 1)
  ✓ tool_result_not_contains: http_request → "HTTP 5"
  ✓ response_contains: monitor
  Score: 1.0 / Assertions: 4 passed, 0 failed

...

Run score: 92.3 — passing
```

Chaque capture reçoit aussi une note automatique, selon la qualité des appels d'outils :

| Condition | Score |
| --- | --- |
| Exécution d'outil échouée (erreur) | **0.0** |
| Résultat vide (`""` ou `{}`) | **0.3** |
| Durée > 30 000ms | **0.2** |
| 1 000ms < Durée ≤ 30 000ms | Décroissance linéaire 1.0 → 0.0 |
| Durée ≤ 1 000ms | **1.0** |
| Aucun appel d'outil | **1.0** |

Le score d'une exécution est la moyenne de toutes les captures : un seul nombre (0–100) qui vous dit si votre harnais fonctionne bien.

### La boucle d'apprentissage

C'est là que ça devient puissant. Le benchmark n'est pas une validation unique, c'est une **boucle d'apprentissage** :

![La boucle de benchmark : exécuter, inspecter les captures, analyser les échecs, améliorer le skill ou le MCP, recommencer](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861433/blog/blog/your-ai-agent-deserves-a-tool-harness-not-a-wild-west/01-c8a26213-0a67-4cc1-a5b0-89467ddbe666.png.png)

**Étape 1 : Exécutez le benchmark.** Le proxy exécute chaque prompt et enregistre chaque capture dans un fichier JSONL dans `~/.benchmark/`.

**Étape 2 : Inspectez les captures.** Chaque capture est un objet JSON contenant la requête complète, la réponse, chaque appel d'outil que le modèle a fait (avec arguments, résultats et durée), et les résultats d'assertions.

**Étape 3 : Analysez les échecs.** Pourquoi le modèle a-t-il appelé le mauvais outil ? Pourquoi a-t-il reçu HTTP 400 ? Pourquoi a-t-il sauté l'étape de récupération d'erreur ? Les captures brutes vous disent exactement ce qui s'est passé, sans deviner.

**Étape 4 : Améliorez le skill.** Modifiez le SKILL.md, clarifiez le processus, ajoutez la gestion d'erreur manquante, ajustez la description pour un meilleur routage. Puis donnez le fichier skill ET les captures qui échouent à un LLM et demandez : "Voici ce qui s'est mal passé. Corrigez-le."

**Étape 5 : Bouclez.** Ré-exécutez le benchmark. Le score s'est-il amélioré ? Des prompts qui passaient ont-ils régressé ?

Le but est d'exécuter cette boucle régulièrement : benchmark, inspecter, améliorer, re-benchmark. Même les premières itérations nous ont montré des choses que nous n'aurions jamais vues sans les captures. Plus la boucle est régulière, plus le harnais s'améliore vite.

Et si vous ne regardez pas trop à la dépense en tokens (jusqu'ici, nous pouvions nous le permettre), vous pouvez demander au LLM d'exécuter cette boucle tout seul, avec un KPI d'arrêt. Il peut tourner pendant des heures !!

### Coût des tokens dans la boucle

La boucle d'apprentissage tient aussi compte des coûts. Après chaque exécution, nous mesurons :

* **Total des tokens consommés** (entrée + sortie)
* **Tokens par assertion réussie** : une mesure du rapport coût/efficacité
* **Surcharge de tokens par prompt** : combien de tokens ont été dépensés en schémas d'outils par rapport aux données réelles

Quand on améliore un skill, on suit si la correction a réduit ou augmenté l'utilisation de tokens. Parfois une instruction de skill plus détaillée pousse le modèle à appeler plus d'outils, consommant plus de tokens. Le dashboard signale ces régressions pour que nous puissions trouver le juste milieu entre précision et coût.

Exemple du moteur de scoring :

```plaintext
Run: asset-knowledge-graph-direct v3 → v4
  Score: 85.3 → 92.1  (+6.8)
  Tokens/run: 12,450 → 14,220  (+14%)
  Cost/run: $0.032 → $0.037

Efficiency score: 6.8 / (14% token increase) = 0.49 pts per % cost
Verdict: Acceptable improvement. Monitor for scope creep.
```

### Routing jeopardy : repérer l'ambiguïté avant de la payer

Une autre fonctionnalité mérite d'être citée : avant même le lancement d'un benchmark, un mode optionnel **routing jeopardy** pré-calcule vers quel skill ou MCP chaque prompt *devrait* être dirigé. Si deux skills ont des descriptions suffisamment similaires pour confondre le LLM (similarité de Jaccard à 5 points près), il signale un conflit.

Il détecte un problème étonnamment courant : vous ajoutez un nouveau skill, sa description recoupe celle d'un autre, et soudain des prompts partent vers le mauvais skill. Le rapport vous le dit avant la fin du benchmark.

* * *

## Leçons apprises

1. **Les serveurs MCP ne sont pas des interfaces utilisateur.** Une enveloppe 1:1 autour d'une API produit apporte peu de valeur. Un MCP qui expose des intentions de haut niveau, correspondant à ce que le LLM demande réellement, vaut dix fois plus.

2. **Les skills doivent avoir une taille limitée.** La fenêtre de contexte du LLM est généreuse mais son attention ne l'est pas. Limitez chaque skill à un seul processus, les instructions à moins de 15 étapes, et chargez-les à la demande.

3. **Mesurez avant d'optimiser.** Sans proxy et benchmark, vous avancez à l'aveugle. Les captures vous surprendront : le LLM appelle des outils inattendus, saute des étapes que vous pensiez claires et brûle des tokens sur des données que vous n'avez jamais demandées.

4. **Le coût des tokens est maintenant une contrainte de conception.** À l'heure du paiement au token, chaque octet dans chaque prompt système a un prix. Concevez vos réponses d'outils pour retourner le strict nécessaire. Et souvenez-vous : cela s'applique aussi à vos API produit d'origine, pas seulement à la couche MCP.

5. **La boucle d'apprentissage est le véritable produit.** Le premier fichier de skill n'est jamais le bon. Ce qui compte, c'est la vitesse à laquelle vous pouvez exécuter la boucle : benchmark → inspecter → améliorer → re-benchmark. Plus tôt vous commencez à mesurer, plus tôt le harnais s'améliore.

6. **Les assertions sont votre filet de sécurité contre les régressions.** Chaque fois que nous divisons un skill ou réécrivons des instructions, le benchmark repère les régressions. Sans ces assertions, nous serions réduits à deviner, ce qui est risqué quand on apprend encore à reconnaître un bon résultat.

7. **Copilot et les outils similaires, facturés par siège, changent aussi.** Les changements de plans GitHub Copilot de juin 2026 nous rappellent que même les produits par abonnement s'adaptent à l'ère agentique. Surveillez vos coûts d'outils : le paysage des prix change rapidement.

* * *

Le Far West du « donnez tout au LLM et espérez » est derrière nous. Les entreprises qui tireront le plus de valeur de l'IA en 2026 seront celles qui traiteront leur harnais d'outils avec la même discipline que leur suite de tests : choisi, mesuré, testé et amélioré en continu.

* * *

![La boucle d'apprentissage : benchmark, inspection, amélioration, et on recommence](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714980/blog/blog/your-ai-agent-deserves-a-tool-harness-not-a-wild-west/02-2b13fbdb-286a-4a21-abc4-5912c95ba303.webp.webp)

* * *

## Références

[\[1\]](https://www.stackspend.app/resources/blog/ai-api-pricing-guide-2026) Tarification actuelle des APIs IA Mars 2026 : OpenAI, Grok, Anthropic, Gemini — StackSpend (Mars 2026)

[\[2\]](https://openai.com/api/pricing) Tarification API OpenAI — OpenAI

[\[3\]](https://docs.anthropic.com/en/docs/about-claude/pricing) Tarification API Claude — Anthropic

[\[4\]](https://cloud.google.com/vertex-ai/generative-ai/pricing) Tarification Google Vertex AI Generative AI — Google Cloud

[\[5\]](https://github.blog/news-insights/company-news/changes-to-github-copilot-individual-plans/) Changements aux plans individuels GitHub Copilot — GitHub Blog (20 avril 2026, mis à jour 14 mai 2026)
