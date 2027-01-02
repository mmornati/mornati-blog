---
title: "L'orchestrateur IA : pourquoi la délégation intelligente est la pièce manquante de votre chaîne d'outils"
url: https://blog.mornati.net/fr/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/
author: Marco Mornati
date: 2026-06-28
language: fr
description: "Aucun modèle d'IA n'est le meilleur partout, ni rentable pour toutes les tâches. Comment un petit routeur envoie chaque requête au bon modèle, et ce que j'ai appris en construisant AI Dispatch."
tags: ["ia","model-context-protocol","mcp","ai-routing"]
translations:
  en: https://blog.mornati.net/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain.md
  it: https://blog.mornati.net/it/lorchestratore-ia-perche-la-delega-intelligente-e-il-pezzo-mancante.md
---

# L'orchestrateur IA : pourquoi la délégation intelligente est la pièce manquante de votre chaîne d'outils

## 1. Introduction : l'ère de l'abondance des modèles

Au milieu de l'année 2026, le monde des assistants IA est celui de l'abondance. La plupart des entreprises utilisent l'IA sous une forme ou une autre, et le nombre de modèles disponibles a explosé. Le choix donne le vertige : GPT-4.1, Claude 4 Sonnet, DeepSeek-V3, Gemini 2.5 Pro, Llama 4, Mistral Large 2, et des dizaines d'autres. Chacun a ses forces, son prix et sa latence. La réaction naturelle est la « paralysie du choix » : trouver le *bon* modèle pour une tâche est devenu un vrai problème en soi.

Le fond du problème, c'est qu'aucun modèle n'excelle partout. Utiliser un « super-modèle » coûteux pour tout, de la mise en forme d'une docstring au débogage d'une fuite de mémoire, c'est du gaspillage. Les coûts et la latence augmentent, souvent sans meilleur résultat.

Cet article défend une idée : la **délégation intelligente**, c'est-à-dire le routage et l'orchestration des modèles, est la pièce manquante d'un développement assisté par IA à la fois économique et de qualité. Au lieu de tout confier à un seul modèle, on peut construire un petit « routeur » qui envoie chaque tâche au modèle le mieux adapté. L'objectif : des coûts plus bas et des réponses plus rapides, à qualité égale. Voyons comment.

## 2. Ce que valent vraiment les modèles

### 2.1. Pas de champion universel

Aucun modèle ne gagne partout dans les benchmarks, et les écarts sont souvent plus petits que les différences de prix. Dans [son propre tableau de benchmarks](https://github.com/deepseek-ai/DeepSeek-V3), DeepSeek-V3 obtient 82,6 sur HumanEval-Mul (génération de code), contre 81,7 pour Claude 3.5 Sonnet et 80,5 pour GPT-4o. Sur d'autres tests du même tableau, l'ordre change. **L'adéquation à la tâche compte plus que la taille brute.**

Et beaucoup de tâches quotidiennes n'ont rien d'un benchmark. Générer un schéma JSON à partir d'une dataclass Python ou remettre en forme une docstring est largement à la portée d'un petit modèle.

### 2.2. Des écarts de prix énormes

L'écart financier est énorme. Un modèle de pointe comme Claude Opus 4.8 coûte [5 $ par million de tokens en entrée](https://platform.claude.com/docs/en/about-claude/pricing), et un petit modèle comme GPT-4o mini [0,15 $](https://platform.openai.com/docs/pricing) : environ 33 fois moins. Les tâches simples comme le linting, la génération de code répétitif ou la mise en forme de la documentation n'ont pas besoin d'une intelligence de pointe. Payer un modèle haut de gamme pour compléter une docstring, c'est prendre une Ferrari pour aller faire ses courses.

La recherche sur le routage va dans le même sens. [RouteLLM](https://arxiv.org/abs/2406.18665) entraîne un routeur à choisir entre un modèle fort et un modèle faible, et divise les coûts par plus de deux dans certains cas, sans perte de qualité. [FrugalGPT](https://arxiv.org/abs/2305.05176) utilise une cascade de modèles et égale le meilleur modèle seul avec jusqu'à 98 % de coût en moins sur ses jeux de test.

### 2.3. Latence ou précision

Les modèles légers répondent en général plus vite que les modèles haut de gamme, surtout quand ces derniers « réfléchissent » avant de répondre. Dans un chat en temps réel, ce délai se remarque et agace. Pourtant, beaucoup de tâches, comme écrire un court message de commit ou reformater une fonction, n'en ont pas besoin. En envoyant les tâches rapides aux modèles rapides, et les raisonnements complexes aux modèles plus lents mais plus puissants, le temps de réponse moyen baisse.

## 3. La délégation : ce que c'est et comment ça marche

### 3.1. L'agent routeur

Au cœur de la délégation, il y a un **orchestrateur** léger : un petit modèle ou un service déterministe qui reçoit chaque requête. Il la classe selon plusieurs dimensions : le type de tâche (génération de code, réponse à une question, synthèse), la complexité (simple mise en forme ou raisonnement en plusieurs étapes) et le domaine (Python ou texte juridique, par exemple). Il l'envoie ensuite au modèle le mieux adapté.

Prenons une requête : *« Écris un test unitaire pour cette fonction Python. »* Le routeur voit `task_type = "code generation"`, `sub_type = "testing"`, `complexity = "moderate"`. Il l'envoie à DeepSeek-V3, pas à un modèle d'écriture créative. Si la même personne demande ensuite *« Explique pourquoi cette récursion est inefficace »*, le routeur reconnaît une question de raisonnement et l'envoie à Claude 4 Sonnet.

![Le routeur classe chaque requête selon la tâche, la complexité et le domaine, puis l'envoie à un spécialiste du code, à un modèle de raisonnement, à un modèle créatif ou à un modèle bon marché](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861416/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/00-02aa3a59-523a-45ad-a618-b2857ab9d013.png.png)

### 3.2. Trois façons de construire le routeur

* **Des règles** : des mots-clés, des classificateurs de prompts ou des expressions régulières associent les requêtes aux modèles. C'est simple, prévisible et idéal pour les tâches bien définies (« si la requête commence par "Écris un test pour", envoie-la à DeepSeek-V3 »). Le surcoût est négligeable.

* **Un routeur entraîné** : un classificateur léger (une régression logistique ou un petit modèle BERT) apprend sur l'historique des requêtes et des résultats. Il s'adapte quand les usages changent, mais il faut collecter des données en continu.

* **Une orchestration par agents** : des outils comme [LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents) et les [patterns d'agents d'Anthropic](https://www.anthropic.com/engineering/building-effective-agents) permettent des workflows en plusieurs étapes. Le routeur peut d'abord demander une réponse rapide à un petit modèle, puis passer à un plus grand si la confiance est faible. Il peut aussi enchaîner les modèles : générer du code avec DeepSeek-V3, vérifier la syntaxe, puis mettre en forme avec GPT-4o mini.

### 3.3. Le repli et la qualité

Aucun routeur n'est parfait. Quand la réponse du premier modèle paraît peu fiable (log-probabilités, longueur anormale, auto-vérification explicite), l'orchestrateur passe à un modèle de repli. Par exemple, un routeur à règles envoie par erreur une question de raisonnement complexe à GPT-4o mini. La réponse a une faible probabilité, donc l'orchestrateur renvoie la question à Claude 4 Opus. Ce filet de sécurité limite les dégâts d'un mauvais routage.

![Le repli : un contrôle de confiance accepte la réponse du premier modèle, ou envoie la requête à un modèle haut de gamme](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861417/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/01-92321a68-045c-499d-9d48-562a65ff001e.png.png)

## 4. Les avantages concrets

### 4.1. Réduire les coûts

Prenons un environnement de développement typique : 70 % des requêtes sont simples (linting, mise en forme, petites complétions) et vont à un modèle à 0,15 $ par million de tokens. Les 30 % restants demandent un modèle de pointe à 5 $. Le coût moyen devient :

```plaintext
0,70 × 0,15 $  +  0,30 × 5 $  =  0,105 $ + 1,50 $ = 1,605 $/M tokens
```

À comparer aux 5 $ d'un modèle coûteux utilisé pour tout : **68 % d'économie** sur les tokens d'entrée. Ce n'est que de l'arithmétique : le vrai chiffre dépend de vos requêtes, des tokens de sortie et des erreurs du routeur. Mais il est du même ordre que le « plus de deux fois » de [RouteLLM](https://arxiv.org/abs/2406.18665).

### 4.2. Une réponse mieux adaptée

Quand le bon modèle fait le bon travail, les réponses sont mieux adaptées. Une revue de code peut aller à un modèle doué pour trouver les bugs, un brouillon d'article à un modèle qui écrit bien. Rien n'est automatique : à vous de mesurer, sur vos propres tâches, que le modèle le moins cher est assez bon.

### 4.3. Des réponses plus rapides

L'exécution en parallèle change la donne. Pendant qu'un modèle de raisonnement travaille sur un problème de logique, un petit modèle peut mettre en forme le résultat. Pour une tâche en plusieurs étapes (« génère une vue Django et écris ses tests »), le routeur peut confier en même temps la vue à un spécialiste du code et les tests à un autre modèle.

## 5. Mettre en place la délégation dans vos outils

### 5.1. Choisir un routeur

Vous avez plusieurs options :

* **Le routage au niveau de l'API** : [OpenRouter](https://openrouter.ai/) propose un [Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router) qui évalue chaque requête, puis choisit un modèle selon cette évaluation, les prix du moment et un niveau de coût que vous fixez.

* **Les frameworks open source** : [LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents) permet d'écrire le routage comme un graphe d'étapes, et LangChain documente plusieurs [patterns multi-agents](https://docs.langchain.com/oss/python/langchain/multi-agent), dont un routeur.

* **Les patterns des fournisseurs** : Anthropic décrit un [workflow de routage](https://www.anthropic.com/engineering/building-effective-agents) qui envoie les questions faciles à un petit modèle et les difficiles à un plus grand.

* **Le fait maison** : un petit service Python ou TypeScript qui appelle les SDK des fournisseurs. Vous gardez la main sur les règles de routage et de repli.

Pour débuter, OpenRouter est le chemin le plus court : vous envoyez une requête, et il choisit le modèle. Ensuite, un routeur sur mesure donne un contrôle plus fin.

### 5.2. Où le brancher

* **Dans l'IDE** : les requêtes des assistants de type Copilot ou Continue.dev passent par l'orchestrateur, qui les envoie au bon modèle et retourne la complétion.

* **Dans la CI/CD** : la revue de code, la génération de tests et la documentation sont routées automatiquement. Un push peut déclencher une revue où DeepSeek-V3 analyse le diff et GPT-4o mini écrit le résumé.

* **Dans un chat** : un seul point d'entrée cache tous les modèles. La personne pose sa question, l'orchestrateur choisit le modèle et renvoie la réponse.

### 5.3. Mesurer et ajuster

Le routage ne se règle pas une fois pour toutes. Suivez l'usage par modèle, les coûts, la latence et les erreurs. Comparez deux configurations avec un test A/B : 50 % des requêtes avec l'une, 50 % avec l'autre, puis mesurez la qualité. Avec le temps, vous pourrez ajuster les seuils, ajouter des modèles et retirer les moins bons.

## 6. Les pièges à éviter

### 6.1. Un routeur qui se trompe

C'est le plus grand risque : prendre une tâche difficile pour une tâche simple, et l'envoyer à un modèle trop faible. Utilisez des **seuils de confiance** : si la certitude du routeur est inférieure à 0,8, par exemple, demandez à une personne ou passez au modèle haut de gamme. Pour les tâches à enjeu (relire un contrat), prenez toujours un modèle fort, malgré le prix.

### 6.2. La latence ajoutée

L'orchestration prend elle-même du temps : presque rien avec des règles, un appel complet quand un petit modèle fait le classement. C'est négligeable pour les tâches de fond, mais visible dans un chat en temps réel. Vous pouvez mettre en cache les décisions pour les requêtes fréquentes, ou préparer des règles pour les intentions connues.

### 6.3. Des modèles et des API qui changent

Les modèles vont et viennent. Un routeur figé sur `gpt-4-turbo-2024-04-09` tombera en panne le jour où cette version disparaîtra. Passez par une API comme OpenRouter, ou tenez à jour un registre qui associe les types de tâches aux noms de modèles.

### 6.4. Confidentialité et localisation des données

Envoyer des requêtes à plusieurs fournisseurs peut faire sortir des données vers des pays que vos règles de conformité interdisent. Gardez une liste des modèles autorisés selon la localisation des données. Pour le code sensible, utilisez un modèle sur site (par exemple un modèle à poids ouverts servi par vLLM), et jamais une API externe.

## 7. Le prototype : AI Dispatch

Tout cela est séduisant en théorie, mais en pratique ? Pour le savoir, j'ai construit [**AI Dispatch**](https://github.com/mmornati/ai-dispatch), un [serveur MCP](https://modelcontextprotocol.io) open source qui apporte ce modèle de délégation à OpenCode, un assistant de code en ligne de commande. C'est une implémentation de référence : un orchestrateur léger et local, qui met les idées des sections 2 à 5 dans du code qui tourne.

### 7.1. L'architecture

AI Dispatch est écrit en TypeScript (Node 24, ESM). Il expose des outils (`agent/run`, `agent/delegate`, `task/status`, `kb/read`, etc.) avec le Model Context Protocol, le même protocole que le mode agent de VS Code, Copilot et OpenCode. Le serveur tourne comme processus enfant avec stdio, ou à distance avec SSE et OAuth2 en option.

![Architecture d'AI Dispatch : OpenCode et la CI alimentent l'orchestrateur MCP, qui charge les agents, met les tâches en file, les exécute et audite les résultats](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861418/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/02-b588cb44-bf56-4ab7-b478-ba23367cd7bc.png.png)

Le déroulement :

1. Une requête arrive d'OpenCode ou de la CI.

2. L'agent orchestrateur, un petit modèle rapide (DeepSeek V4 Flash), classe l'intention avec un prompt de décision.

3. Il appelle `agent/run` pour confier la tâche au bon agent spécialiste.

4. L'agent spécialiste travaille avec son propre modèle, son prompt système et ses permissions.

5. Si c'est configuré, un auditeur « miroir » valide le résultat et demande des corrections.

6. Les résultats sont écrits dans la base de connaissances partagée, `_kb/outbox/`.

### 7.2. Un modèle par niveau

Chaque agent a son modèle, déclaré dans un fichier `.agent.md` :

| Agent | Modèle | Rôle | Niveau de prix |
| --- | --- | --- | --- |
| Orchestrateur (routeur) | DeepSeek V4 Flash | Classement des intentions, appels d'outils | Bon marché |
| `code-review` | Claude Sonnet 4 | Analyse du code, recherche de bugs | Premium |
| `code-review-auditor` | Claude Sonnet 4 | Validation miroir de la revue | Premium |
| `docs-sync` | GPT-4o mini | Mise en forme de la documentation, changelogs | Bon marché |
| `incident-response` | Claude Sonnet 4 | Triage, analyse de cause, postmortems | Premium |
| `onboarding` | GPT-4o mini | Plans d'intégration | Bon marché |

C'est la stratégie par niveaux de la section 2, dans de vraies configurations. Le modèle bon marché classe et appelle les outils (moins de 0,15 $/M tokens), les modèles premium raisonnent sur le code et auditent (~3 $/M tokens). Le bon outil pour chaque travail.

### 7.3. Une revue de code, du prompt au résultat

Le plus simple est de suivre une requête de bout en bout. Voici une revue de code dans AI Dispatch :

**Étape 1, le prompt** : le développeur tape « Review this pull request » dans OpenCode, avec un diff.

**Étape 2, le classement** : l'agent orchestrateur (DeepSeek V4 Flash) lit le prompt, identifie `domain = "code review"` et choisit l'agent `code-review`. Il appelle :

```plaintext
agent/run({ agent: "code-review", input: { diff: "...", files: [...] } })
```

**Étape 3, la file d'attente** : le serveur MCP charge la configuration dans `agents/code-review.agent.md`, trouve son modèle (Claude Sonnet 4, température 0,3) et met la tâche en file.

**Étape 4, la revue** : l'agent reçoit le diff, cherche les bugs, les problèmes de sécurité et les écarts de style, et écrit un rapport dans `_kb/outbox/review-{task-id}.md`.

**Étape 5, l'audit miroir** : `code-review.agent.md` déclare `mirror: code-review-auditor`. Quand l'agent a terminé, l'orchestrateur lance l'auditeur avec l'entrée et la sortie du premier. L'auditeur cherche les analyses incomplètes, les gravités mal attribuées et les faux positifs.

**Étape 6, la révision** : si l'auditeur répond `needs-revision` avec un commentaire (« il manque l'analyse du middleware d'authentification »), l'orchestrateur relance l'agent avec ce commentaire. La boucle se répète au plus `maxRetries` fois (2 ici).

**Étape 7, le rapport** : l'orchestrateur lit le rapport final dans `_kb/outbox/` et le présente au développeur.

![Séquence d'une revue de code : demande, envoi, revue, audit, révision et rapport final](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861419/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/03-223b25b3-d668-444b-81d2-8cc90536f62e.png.png)

Ce n'est pas un schéma théorique : c'est le vrai chemin du code dans `packages/mcp-orchestrator/src/`. Le dossier `mirror/` contient la boucle de révision, `dag/` les workflows en plusieurs étapes, et `queue/` le cycle de vie des tâches.

### 7.4. Des workflows en plusieurs étapes (DAG)

Router vers un seul agent est déjà utile, mais le vrai levier vient de leur enchaînement. AI Dispatch gère des DAG définis dans la configuration : des graphes acycliques orientés de tâches dépendantes, exécutées dans l'ordre topologique et en parallèle quand c'est possible.

Par exemple, un workflow « revue et documentation » :

```json
{
  "agent": "review-and-document",
  "dag": [
    { "id": "review",   "agent": "code-review", "input": { "diff": "..." } },
    { "id": "docs",     "agent": "docs-sync",   "input": "{{review.output}}", "depends_on": ["review"] },
    { "id": "notify",   "agent": "meeting-prep", "input": "{{docs.output}}",  "depends_on": ["docs"] }
  ]
}
```

L'orchestrateur valide le DAG (détection des cycles par tri topologique), exécute en parallèle les nœuds prêts et garde une trace dans `_kb/sessions/`.

![Workflow de trois agents enchaînés : code-review, puis docs-sync, puis meeting-prep](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861419/blog/blog/the-ai-orchestrator-why-intelligent-delegation-is-the-missing-piece-in-your-ai-toolchain/04-4e1565e2-3d1a-4413-aab1-3af470e8c457.png.png)

Comme chaque nœud peut utiliser un modèle différent, on retrouve la délégation par niveaux : le modèle coûteux raisonne à l'étape 1, les modèles moins chers s'occupent de la mise en forme et de la notification aux étapes 2 et 3.

### 7.5. L'agent par défaut d'OpenCode

Dans `opencode.json`, l'orchestrateur est l'**agent par défaut** :

```json
{
  "default_agent": "orchestrator",
  "agent": {
    "orchestrator": {
      "mode": "primary",
      "model": "openrouter/deepseek/deepseek-v4-flash",
      "prompt": "{file:.opencode/prompts/orchestrator.txt}"
    },
    "code-review-agent": {
      "model": "openrouter/anthropic/claude-opus-4.8",
      "hidden": true
    },
    "docs-sync-agent": {
      "model": "openrouter/openai/gpt-4o-mini",
      "hidden": true
    }
  }
}
```

Chaque requête dans OpenCode, qu'il s'agisse d'une revue de code, d'une mise à jour de la documentation ou d'une question générale, passe donc d'abord par lui. Il décide de répondre directement (discussion, information sur le projet) ou de confier le travail à un spécialiste avec `agent/run`. Les spécialistes ont `hidden: true` : l'utilisateur ne les voit jamais.

Le serveur MCP est déclaré dans `.vscode/mcp.json` et `.copilot/mcp-config.json`, donc disponible dans l'IDE et en ligne de commande. C'est la double entrée de la section 5 : le même moteur sert au développement interactif et à la CI/CD.

### 7.6. Ce que cela montre (projections et tests locaux)

AI Dispatch est un prototype, fait pour essayer le routage avant d'aller plus loin. Je n'ai pas de métriques de production avec des centaines d'utilisateurs, mais mes premiers tests et simulations, pendant un week-end, sont encourageants :

* **Économies estimées :** environ 65 à 70 % de mes requêtes de test vont aux modèles bon marché (GPT-4o mini, DeepSeek V4 Flash). Avec les prix de la section 4.1, le coût moyen en entrée se situe entre 1,60 et 1,85 $/M tokens. C'est une économie théorique de 63 à 68 % par rapport à Claude Opus pour tout.

* **Qualité et audit :** dans mes scénarios locaux, l'auditeur miroir a bien trouvé des analyses incomplètes et des cas limites oubliés au premier passage. Une boucle de révision automatique est donc viable pour les revues de code.

* **Latence perçue :** les tâches simples (documentation, plans d'intégration) se terminent en moins de 2 secondes. Les revues complexes prennent 10 à 15 secondes à cause de la chaîne de modèles, mais la plupart des échanges restent immédiats.

* **Précision du routeur :** le classement par prompt marche très bien pour les domaines bien définis. Il ne s'est trompé que dans une petite partie de mes tests, et le repli a rattrapé ces cas.

Le projet n'est pas prêt pour la production : il lui manque des logs structurés, des tableaux de bord et une mise à l'échelle horizontale. Mais il montre que la délégation intelligente n'est pas que de la théorie : elle est pratique, souple, et se construit avec un effort modeste au-dessus de MCP.

## 8. L'avenir : de la délégation à l'autonomie

Je pense que la question passera bientôt de « quel modèle ? » à « quel workflow d'agents ? ». Des routeurs qui apprennent des usages et ajustent leurs propres règles sont une suite logique. On verra des équipes d'agents spécialisés travailler en parallèle sur des projets complexes : l'un écrit les tests, un autre refactorise, un troisième cherche les failles de sécurité.

Les développeurs passeront de l'utilisation directe des modèles au rôle d'**orchestrateurs d'IA** : ils définiront le workflow, fixeront la qualité et le budget, et laisseront le routeur répartir le travail.

## En résumé

L'abondance des modèles va durer, et la paralysie du choix aussi. La délégation intelligente, un routeur qui envoie chaque tâche au modèle le mieux adapté, évite de payer un « super-modèle » pour tout. En comprenant les forces de chaque modèle, avec un orchestrateur léger et des mesures, une équipe peut diviser ses coûts par plus de deux et répondre plus vite, sans perdre en qualité là où elle compte. L'avenir n'appartient pas au plus gros modèle, mais à la délégation la plus intelligente.

Et comme le montre le prototype AI Dispatch, cet avenir se construit déjà : un serveur MCP, quelques fichiers d'agents et une stratégie de routage claire.

* * *

## Sources

* [RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665) : un routeur entre un modèle fort et un modèle faible.

* [FrugalGPT](https://arxiv.org/abs/2305.05176) : des cascades de modèles pour réduire le coût des LLM.

* [DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3) : le tableau de benchmarks cité dans la section 2.1.

* Prix : [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI](https://platform.openai.com/docs/pricing), [OpenRouter](https://openrouter.ai/models) (vérifiés en décembre 2026).

* [Building Effective Agents, Anthropic](https://www.anthropic.com/engineering/building-effective-agents) : le workflow de routage et d'autres patterns.

* [Workflows et agents avec LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents) et [patterns multi-agents de LangChain](https://docs.langchain.com/oss/python/langchain/multi-agent).

* [Auto Router d'OpenRouter](https://openrouter.ai/docs/guides/routing/routers/auto-router).

* [AI Dispatch](https://github.com/mmornati/ai-dispatch) : l'implémentation présentée dans la section 7.

* [Spécification du Model Context Protocol](https://modelcontextprotocol.io) : le standard MCP pour exposer des outils et des ressources.

*Correction du 31 décembre 2026 : une première version de cet article citait des chiffres et des sources qui ne les confirmaient pas (un mauvais article scientifique, d'anciens prix, des liens morts). Ils ont été retirés ou remplacés, et les économies recalculées.*
