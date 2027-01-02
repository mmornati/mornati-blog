---
title: "La taxe cachée sur chaque requête IA : comment les serveurs MCP vident votre budget de tokens"
url: https://blog.mornati.net/fr/the-hidden-tax-on-every-ai-request-how-mcp-servers-are-draining-your-token-budget/
author: Marco Mornati
date: 2026-05-05
language: fr
description: "4 serveurs MCP ajoutent environ 16 300 tokens à chaque requête, avant tout travail utile. Les mesures faites sur ma configuration montrent ce que coûte cette taxe de schéma."
tags: ["ai","openai","gemini","mcp","claude-code","token-optimization"]
translations:
  en: https://blog.mornati.net/the-hidden-tax-on-every-ai-request-how-mcp-servers-are-draining-your-token-budget.md
  it: https://blog.mornati.net/it/la-tassa-nascosta-su-ogni-richiesta-ia-come-i-server-mcp-consumano-i-vostri-token.md
---

# La taxe cachée sur chaque requête IA : comment les serveurs MCP vident votre budget de tokens

Le mois dernier, j'ai publié une comparaison : [serveurs MCP contre CLI](https://blog.mornati.net/fr/the-future-of-agentic-tooling-mcp-servers-vs-cli-a-data-driven-comparison/). Un seul serveur (GitHub), test contrôlé, conclusion claire : le MCP natif gaspille 99,7% en taxe de schéma dans les sessions typiques.

Mais c'est un test en laboratoire. En réalité, je ne fais pas tourner un seul serveur MCP, mais quatre : GitHub, Garmin, Stitch, Intervals.icu. deux pour le développement et deux que j'utilise pour planifier et suivre mon coaching santé et sport. Et parfois je ne fais pas attention aux serveurs MCP et je fais mes requêtes en les laissant tous activés. Et vous ? Je suppose que vous aussi avez configuré plusieurs serveurs MCP, puis que vous les avez oubliés.

**Cet article pose la même question dans le monde réel :** mesurer la consommation de tokens d'une configuration à plusieurs serveurs, celle avec laquelle on travaille tous les jours — pas une preuve de concept, mais des données de production.

Voici le problème : chaque serveur MCP que vous activez injecte son **schéma d'outils entier** dans chaque requête — que vous l'utilisiez réellement ou pas. Et à l'heure de l'IA payée à l'usage, cette taxe invisible vous coûte de l'argent bien réel.

## Le changement dont personne ne nous avait prévenus

Vous vous souvenez des forfaits mensuels pour les API d'IA ? Cette époque est révolue. Depuis début 2026, le secteur est entièrement passé à la [facturation à l'usage, au token](https://www.stackspend.app/resources/blog/ai-api-pricing-guide-2026).

Les grands acteurs ont été très clairs :

| Fournisseur | Entrée ($/1M tokens) | Sortie ($/1M tokens) | Note |
| --- | --- | --- | --- |
| OpenAI GPT-5.4 | $2.50 | $15.00 | [Cache : $0.25](https://openai.com/api/pricing/) |
| Claude Sonnet 4.6 | $3.00 | $15.00 | Supplément pour les longs contextes, au-dessus de 200K |
| Gemini 2.5 Pro | $2.00 | $12.00 | 2x au-dessus de 128K tokens |

Chaque token compte maintenant. Et voici ce dont personne ne parle : chaque serveur MCP que vous connectez brûle silencieusement des tokens à chaque prompt.

## Je l'ai mesuré en direct sur ma propre configuration

J'ai interrogé mon environnement de travail (personnel) via LeanProxy (mon nouvel outil) pour obtenir de vrais chiffres. Voici ce que j'ai trouvé :

| Serveur MCP | Outils disponibles | Tokens par requête |
| --- | --- | --- |
| Garmin | 100 | ~10 000 |
| GitHub | 41 | ~4 100 |
| Stitch (Google) | 12 | ~1 200 |
| Intervals.icu | 10 | ~1 000 |
| **Total** | **163** | **~16 300 tokens** |

Cela représente environ **0,03 à 0,05 $ par requête** (à 2 ou 3 $ le million de tokens en entrée) juste pour avoir les outils disponibles. Même si vous n'utilisez GitHub que deux fois dans une session.

### Le vrai coût : 3 sessions de travail

Nous avons simulé trois workflows réalistes :

#### Vérification sport du matin (4 prompts)

```plaintext
garmin_get_stats → intervals_get_events → 
intervals_get_activity_intervals → intervals_add_or_update_event
```

Ce sont 4 appels d'outils — mais une vraie vérification matinale n'est pas juste 4 prompts. Vous vérifiez les stats, puis demandez : "Suis-je récupéré ?", "Suis-je prêt pour l'entraînement ?", "Comparer à la semaine dernière ?", "Des avertissements ?", "Quelle intensité pour aujourd'hui ?", "Vérifier l'impact météo...", "Ajuster le plan de demain en conséquence...".

Plus réaliste : 15 prompts × 16 300 tokens = **~244 500 tokens**

* MCP natif : ~244 500 tokens
* Avec LeanProxy : ~2 000 tokens
* **Vous économisez : ~99%**

#### Session développement (5 prompts)

```plaintext
github_search_repositories → github_get_file_contents → 
stitch_list_projects → stitch_generate_screen_from_text → 
github_create_pull_request
```

Mais une vraie session de développement ne se limite jamais à 5 prompts. Vous ouvrez votre IDE, demandez une issue, obtenez le code. Puis 10 prompts supplémentaires : "corrige ce bug", "ajoute des tests", "refactorise ça", "pourquoi ça échoue ?" Chacun inclut le schéma MCP complet. Les outils GitHub/Stitch ne sont utilisés que deux fois, mais vous payez pour les 163 outils sur chaque prompt.

Une répartition plus réaliste pour une session de 15 prompts :

* Prompts 1-2 : Opérations GitHub/Stitch (2 invocations d'outils)
* Prompts 3-15 : Codage, debug, refactoring (0 invocation d'outils)

C'est 15 prompts × 16 300 tokens (schéma complet) = **244 500 tokens** juste pour avoir les outils disponibles.

* MCP natif : ~244 500 tokens
* Avec LeanProxy : ~2 500 tokens
* **Vous économisez : ~99%**

#### Journée complète (7 prompts)

```plaintext
garmin_get_training_readiness → intervals_get_events → 
stitch_list_projects → github_get_file_contents → 
stitch_generate_screen_from_text → garmin_log_food → github_push_files
```

Mais ce sont 7 appels d'outils répartis sur la journée — pas 7 prompts. Une vraie journée ressemble plutôt à :

* **Matin** (prompts 1-3) : Vérifier Garmin, planifier la session dans Intervals, revoir la semaine dernière
* **Midi** (prompts 4-12) : "Pourquoi ma FC a-t-elle explosé ?", "Quelle était ma distribution de zones ?", "Suis-je assez récupéré ?", "Planifier la session de demain", "Ajuster l'intensité selon le sommeil"...
* **Soir** (prompts 13-15) : Noter les repas, revoir l'effet de l'entraînement, vérifier Intervals pour la semaine prochaine
* **Travail dev** (prompts 16-25) : Code, corrections, refactoring...

C'est 25 prompts × 16 300 tokens = **~407 500 tokens** juste pour avoir vos outils MCP chargés.

* MCP natif : ~407 500 tokens
* Avec LeanProxy : ~4 000 tokens
* **Vous économisez : ~99%**

## L'illusion du cache

Vous pourriez penser : "Mais il y a le cache des prompts ! 90% de réduction !"

[Ça ne marche pas comme ça](https://www.aicosts.ai/learn/what-is-token-based-pricing). Les lectures du cache (*cache hits*) coûtent toujours de l'argent : elles ne sont pas gratuites :

**Anthropic (Claude Sonnet 4.6)** :

| Catégorie | Prix par 1M tokens |
| --- | --- |
| Entrée hors cache | $3.00 |
| Écriture cache (5 min) | $3.75 (1.25x) |
| **Cache hit (lecture)** | **$0.30** (0.1x) |
| Sortie | $15.00 |

**OpenAI (GPT-4o)** :

| Catégorie | Prix par 1M tokens |
| --- | --- |
| Entrée hors cache | $2.50 |
| **Cache hit** | **$1.25** (0.5x) |
| Sortie | $10.00 |

Les lectures du cache ne sont PAS gratuites, elles sont seulement moins chères. Et les schémas d'outils MCP sont identiques à chaque requête, donc 100% de cache hit signifie :

```plaintext
16 300 tokens × coût cache = tokens "effectifs" qui vous coûtent encore
Avec Claude Sonnet: 16 300 × $0.30/M = ~$0.005/requête
Avec GPT-4o: 16 300 × $1.25/M = ~$0.02/requête
```

Pas énorme — mais multiplié par le nombre de sessions, c'est de l'argent bien réel. Et cela suppose que votre cache reste valide (TTL de 5 min chez la plupart des fournisseurs).

## Ce que cela change dans notre façon de travailler

Voici le changement d'état d'esprit :

**Avant** : "Activez tous les serveurs MCP, l'IA utilisera ce dont elle a besoin."

**Après** : "Activez les serveurs MCP à la demande. L'IA demandera ce dont elle a besoin."

Avoir MCP à disposition ne veut pas dire tout charger d'avance. Il s'agit de rendre la capacité disponible à travers une passerelle intelligente, qui ne charge les schémas que lorsque les outils sont réellement appelés. Ou alors... de penser à activer et désactiver les serveurs selon les besoins.

## D'autres proxys existent : pourquoi en construire un autre ?

Il y a d'autres solutions proxy MCP, mais chacune a ses limites :

* [**dynamic-mcp**](https://github.com/asyrjasalo/dynamic-mcp) : Approche similaire d'optimisation de tokens — il n'expose que 2 outils initialement (`get_dynamic_tools`, `call_dynamic_tool`) et charge le reste à la demande. C'est une implémentation Rust, supporte OAuth, et se concentre sur le même objectif. Pas si différent de LeanProxy, mais quand je l'ai testé je n'ai pas réussi à le faire fonctionner correctement avec les MCP que j'avais. (Je devrais peut-être réessayer)

* [**mcp-proxy**](https://github.com/punkpeye/mcp-proxy) : Proxy TypeScript pour convertir stdio en HTTP/SSE. Utile pour le bridging de transport mais n'a pas d'optimisation de tokens — il laisse passer tous les schémas d'outils.

* [**LiteLLM's dynamic-mcp_route**](https://github.com/BerriAI/litellm) : Fait partie du proxy LiteLLM. Connu pour [des problèmes de buffering SSE](https://github.com/BerriAI/litellm/issues/22073), pas idéal pour les réponses d'outils en streaming. Et c'est assez gros pour un simple proxy MCP à utiliser localement (pas destiné à ce cas d'usage local)

LeanProxy est conçu pour ce problème précis : minimiser la surcharge de tokens tout en supportant les transports stdio, HTTP et SSE — avec une priorité donnée à la ligne de commande.

## LeanProxy : priorité aux performances

Écrit en Go pour les performances, plutôt que pour la commodité de Python ou de Node :

```bash
# Le démarrage est instantané
time leanproxy-mcp server run --stdio "npx -y @modelcontextprotocol/server-filesystem ./my-project"
# En pratique : <50 ms de démarrage à froid

# Dry-run pour les rapports d'économies de tokens
leanproxy-mcp compactor --manifest ./mcp.json

# Gestion centralisée des serveurs
leanproxy-mcp server list
```

Pas de dépendances runtime lourdes. Pas de npm install. Juste un binaire unique.

## Exemples réels

### Avant : MCP natif

```plaintext
$ leanproxy-mcp server list
# Affiche les 4 serveurs configurés, mais avec les schémas d'outils complets
# dans chaque prompt
NAME                 STATUS     TRANSPORT       COMMAND
--------------------------------------------------------------
garmin               enabled    stdio           uvx --python 3.12 --from git+https://github.com/Taxuspt/garmin_mcp garmin-mcp
Intervals.icu        enabled    stdio           /opt/homebrew/bin/uv run --with mcp[cli] --with-editable /opt/intervals-mcp-server mcp run /opt/intervals-mcp-server/src/intervals_mcp_server/server.py
stitch               enabled    http            https://stitch.googleapis.com/mcp
github               enabled    stdio           docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server

4 server(s)
```

### Après : Avec LeanProxy

```plaintext
$ leanproxy-mcp server run --stdio "npx -y @modelcontextprotocol/server-filesystem ./my-project"
# Schéma routeur seulement : ~110 tokens

# Première invocation d'outil (ex: garmin_get_stats):
# → Schéma chargé à la demande : ~500 tokens
# → Prompts suivants : mis en cache
```

### Voir les économies de tokens

```plaintext
$ leanproxy-mcp compactor --manifest ~/.config/opencode/opencode.json
Token Report:
- Native MCP: 16,300 tokens/request
- LeanProxy: ~2,000 tokens/request
- Savings: 87%
```

## Pourquoi c'est important maintenant

Le marché des APIs IA en 2026 est à l'usage. Reprenons les sessions mesurées plus haut, au prix de Claude Sonnet (3 $ le million de tokens en entrée), avec 4 serveurs MCP activés et sans cache :

| Usage | MCP natif | Avec LeanProxy | Différence par mois (30 jours) |
| --- | --- | --- | --- |
| Ma journée complète (25 prompts) | 407 500 tokens, **~1,22 $/jour** | ~4 000 tokens, ~0,01 $/jour | **~36 $** |
| Journée chargée (10 sessions de 15 prompts) | 2 445 000 tokens, **~7,34 $/jour** | ~25 000 tokens, ~0,08 $/jour | **~218 $** |

Avec un cache toujours valide, le coût natif tombe à environ un dixième. Ce n'est pas une fortune pour une seule personne, mais chaque développeur le paie, chaque jour, pour des outils qui ne servent presque jamais. Et ces tokens occupent quand même leur place dans la fenêtre de contexte.

*Correction du 31 décembre 2026 : une première version de cet article annonçait ~515 $/mois. Ce calcul utilisait un prix au millier de tokens environ 13 fois trop élevé.*

## Installer LeanProxy

Disponible sur GitHub : [https://github.com/mmornati/leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp)

> **À lire aussi** : la [comparaison MCP contre CLI](https://blog.mornati.net/fr/the-future-of-agentic-tooling-mcp-servers-vs-cli-a-data-driven-comparison/) pour les mesures de laboratoire avec un seul serveur. Cet article la prolonge avec des mesures en conditions réelles.

Installez :

```bash
brew tap mmornati/leanproxy-mcp
brew install leanproxy-mcp

# Ou télécharger depuis les releases
curl -fsSL https://github.com/mmornati/leanproxy-mcp/releases/latest/download/...
```

* * *

## Et maintenant ?

Activez vos serveurs MCP intelligemment. Gardez la capacité, perdez la taxe.

L'avenir, ce n'est pas d'avoir moins. C'est d'utiliser ce dont vous avez besoin, quand vous en avez besoin.
