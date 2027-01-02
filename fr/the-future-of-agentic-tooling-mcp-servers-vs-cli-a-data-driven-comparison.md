---
title: "L'avenir des outils pour agents : serveurs MCP contre CLI, une comparaison basée sur les données"
url: https://blog.mornati.net/fr/the-future-of-agentic-tooling-mcp-servers-vs-cli-a-data-driven-comparison/
author: Marco Mornati
date: 2026-04-27
language: fr
description: "Le MCP natif coûte 137× plus de tokens que la CLI dans une session de développement type. Des mesures réelles et une grille de décision pour des agents IA économes en tokens."
tags: ["ai","github","cli","llm","ai-agents","mcp","developers-tools","token-optimization"]
translations:
  en: https://blog.mornati.net/the-future-of-agentic-tooling-mcp-servers-vs-cli-a-data-driven-comparison.md
  it: https://blog.mornati.net/it/il-futuro-degli-strumenti-per-agenti-server-mcp-contro-cli-un-confronto-basato-sui-dati.md
---

# L'avenir des outils pour agents : serveurs MCP contre CLI, une comparaison basée sur les données

Alors que les grands modèles de langage (LLM) deviennent des agents de développement autonomes, l'une des décisions d'architecture les plus importantes a l'air toute simple : **comment un agent IA doit-il communiquer avec les services externes ?**

Traditionnellement, nous donnions aux LLMs un accès terminal et les laissions invoquer les interfaces en ligne de commande (CLIs). Mais fin 2024, Anthropic a introduit le **Model Context Protocol (MCP)**, présenté comme le "USB-C de l'IA", une alternative structurée qui permet aux agents d'interagir avec les services via des schémas JSON typés plutôt que des commandes shell et du texte brut. L'engouement a été immédiat et énorme. Des milliers de serveurs MCP ont été publiés en quelques semaines, et chaque assistant IA s'est empressé de le prendre en charge.

## La réaction contre MCP : pourquoi les développeurs remettent en question l'engouement

Mais en 2025, un contre-courant discret est apparu. Les développeurs qui construisent de vrais systèmes agentiques ont commencé à remarquer quelque chose d'inconfortable : **plus ils connectaient de serveurs MCP, plus leurs agents devenaient lents, stupides et coûteux.**

La plainte principale est ce que les ingénieurs ont commencé à appeler **"le gonflement de la fenêtre de contexte"**. Contrairement aux outils CLI, qu'un LLM peut explorer au besoin via `--help`, MCP demande que tous les schémas d'outils enregistrés soient injectés d'avance dans le prompt système. Un seul serveur MCP GitHub avec ~35 endpoints ajoute environ **3 000 tokens** de définitions d'outils à chaque requête, avant même que l'agent n'écrive une seule ligne. Connectez cinq serveurs MCP (GitHub, Slack, Kubernetes, Linear, Postgres) et vous brûlez **15 000+ tokens par requête** rien que pour décrire les outils que l'agent pourrait ne jamais appeler. À grande échelle, cela peut consommer 25–50% de toute la fenêtre de contexte avant que l'agent ne commence à raisonner.

Les chercheurs de [lunar.dev](https://lunar.dev) ont documenté un autre mode d'échec : **l'interférence dans l'espace des outils**. À mesure que le nombre d'outils augmente, les agents peinent à distinguer les outils aux noms similaires (ex: `get_status`, `fetch_status`, `query_status`), causant une mauvaise sélection d'outils et des échecs en cascade. Pendant ce temps, les discussions sur [Reddit](https://reddit.com) et les communautés comme [The New Stack](https://thenewstack.io) se demandent de plus en plus si la surcharge architecturale de MCP est justifiée pour les workflows locaux ou mono-service.

La communauté des développeurs a également noté que les modèles les plus avancés sont **déjà fortement entraînés sur les outils CLI courants**, `git`, `gh`, `kubectl`, `curl`, connaissant souvent les bons flags sans aucune description de schéma. Comme l'a observé [chrlschn.dev](https://chrlschn.dev) : *"La divulgation progressive via* `--help` *pourrait en fait être plus efficace en tokens que le chargement d'un schéma de 3 000 tokens qu'on n'utilise qu'une seule fois."*

Alors : la réaction contre MCP est-elle justifiée ? Ou bien les développeurs jettent-ils le bébé avec l'eau du bain ? **Nous avons mené une vraie expérience pour le découvrir**, en testant des opérations GitHub identiques sur quatre approches distinctes avec des données de tokens mesurées.

* * *

## L'expérience

Nous avons testé quatre modalités distinctes pour accomplir des opérations GitHub identiques :

| ID | Approche | Description |
| --- | --- | --- |
| **A** | `gh` CLI (brut) | Commandes shell, sortie texte brut |
| **A2** | `gh` CLI + Skill | Commandes shell guidées par un fichier `skill.md` |
| **B** | MCP GitHub natif | Schémas JSON d'outils injectés directement |
| **C** | Passerelle Nexus-Dev | Un seul outil de routage, schémas chargés à la demande |

### Le workflow

Chaque modalité a effectué les quatre mêmes opérations :

1. Créer un nouveau repository public
2. Créer une issue : *"Test Issue for Evaluation"*
3. Poster un commentaire sur l'issue
4. Lister et récupérer les issues ouvertes

Les quatre phases ont réussi sans erreurs. Mais la consommation de tokens raconte une tout autre histoire.

* * *

## Consommation de tokens : les vrais chiffres

> **Méthode de mesure :** Caractères divisés par 4, correspondant à l'approximation du tokenizer cl100k_base utilisé par la plupart des LLM les plus avancés.

### Tokens par interaction (les 4 opérations ci-dessus)

| Modalité | Tokens d'entrée | Tokens de sortie | **Total** |
| --- | --- | --- | --- |
| CLI (brut) | 74 | 150 | **224** |
| CLI + Skill | 95 | 149 | **244** |
| MCP natif | 86 | 121 | **207** |
| Passerelle Nexus | 135 | 111 | **246** |

### Surcharge fixe de contexte (chargée une fois par session)

| Modalité | Surcharge de schéma |
| --- | --- |
| CLI (brut) | **0 tokens** — pas de schéma en amont |
| CLI + Skill | **480 tokens** — fichier skill chargé une fois |
| MCP natif | **~3 062 tokens** — 35 schémas d'outils toujours présents |
| Passerelle Nexus | **~20 tokens** — seul le schéma du routeur |

### Formule de coût total

Pour une session avec **N** opérations :

| Modalité | Formule | N=10 | N=50 | N=200 |
| --- | --- | --- | --- | --- |
| CLI (brut) | `224N` | 2 240 | 11 200 | 44 800 |
| CLI + Skill | `480 + 244N` | 2 920 | 12 680 | 49 280 |
| MCP natif | `3 062 + 207N` | 5 132 | 13 412 | **44 462** |
| Passerelle Nexus | `20 + 246N` | 2 480 | 12 320 | 49 220 |

* * *

## Le fichier skill : un juste milieu

Avant que MCP ne soit largement adopté, les équipes ont développé **les fichiers skill**, documents markdown structurés injectés dans le contexte du LLM qui documentent les commandes exactes, les flags et les formats de sortie. Voyez-le comme un mini-manuel que l'agent lit avant d'agir.

> Le fichier skill complet utilisé dans cette expérience est disponible en tant que Gist public : [**github-cli.skill.md**](https://gist.github.com/mmornati/2bba07f11d6e80075cb54f2cf10fa0fb)

### Ce que fournit le skill GitHub CLI

```markdown
# Skill: GitHub CLI (`gh`) Operations
## Issue Operations
# Always prefer --json for structured output:
gh issue list -R <owner>/<repo> --json number,title,body,state,comments
gh issue create -R <owner>/<repo> --title "<title>" --body "<body>"
gh issue comment <issue-number> -R <owner>/<repo> --body "<comment>"
```

### Impact sur la qualité de sortie

**Sans le skill** (`gh issue list`), le LLM reçoit :

```plaintext
Showing 1 of 1 open issue in mmornati/mcp-cli-test-repo

ID  TITLE                      LABELS  UPDATED               
#1  Test Issue for Evaluation          less than a minute ago
```

→ Un tableau ASCII aligné avec des espaces. Aucune structure lisible par une machine. Des dates relatives ("less than a minute ago"), pas des horodatages exploitables. Et en plus, le bruit des messages de mise à jour.

**Avec le skill** (`gh issue list --json number,title,body,state,comments`) :

```json
[{"body":"This is a test issue created via CLI with Skill","comments":[{"id":"IC_kwD...","body":"This is a comment via CLI with Skill","createdAt":"2026-04-27T19:04:12Z"}],"number":1,"state":"OPEN","title":"Test Issue for Evaluation"}]
```

→ Structuré, exploitable, sans bruit. Des horodatages absolus et des identifiants lisibles par une machine.

### Analyse du seuil de rentabilité

Le fichier skill coûte **480 tokens au départ**. En échange, la qualité de sortie par opération s'améliore considérablement.

* **Point de croisement CLI vs CLI+Skill :** Sur les opérations seules, il n'y en a pas : avec ces chiffres, le skill coûte toujours plus de tokens que la CLI brute (`480 + 244N` contre `224N`).

* **Le vrai gain du skill ne se limite pas aux tokens** : il supprime la boucle de découverte où le LLM doit exécuter `gh --help` ou `gh issue --help` pour trouver les flags. Chaque invocation d'aide coûte généralement **400–800 tokens** de sortie supplémentaires à analyser.

* * *

## MCP : structuré par conception

### MCP natif (injection de schéma directe)

Avec le serveur MCP GitHub, le LLM n'a pas besoin de découvrir quoi que ce soit. Chaque outil est déjà décrit dans le prompt système :

```json
// Entrée — compacte et typée :
{"body": "This is a test issue", "method": "create", "owner": "mmornati", "repo": "mcp-native-test-repo", "title": "Test Issue for Evaluation"}

// Sortie — du JSON propre, sans mise en forme de tableau :
{"id": "4338179062", "url": "https://github.com/mmornati/mcp-native-test-repo/issues/1"}
```

Le coût en tokens par interaction est le **plus bas des quatre modalités (207 tokens)**. Cependant, la **surcharge fixe de 3 062 tokens** est significative, et elle est toujours là, même quand l'agent n'utilise pas du tout GitHub.

Si votre assistant IA a 5 serveurs MCP actifs (GitHub, Slack, Kubernetes, Linear, Postgres), vous payez **15 000+ tokens par requête** rien que pour décrire les outils que l'agent pourrait ne jamais appeler. À grande échelle avec des sessions longue durée, cela devient rapidement le coût dominant.

### Passerelle Nexus-Dev (schémas chargés à la demande)

L'approche passerelle [Nexus-Dev](https://github.com/mmornati/nexus-dev) est élégante : injecter un **outil de routage unique** (`invoke_tool`) avec ~20 tokens de surcharge de schéma, et laisser l'agent demander les schémas quand il en a besoin.

```json
// L'agent s'adresse à n'importe quel serveur avec un seul outil :
{"server": "github", "tool": "issue_write", "arguments": {"owner": "mmornati", ...}}
```

Les tokens par opération sont légèrement plus élevés (**246**) parce que chaque appel inclut l'enveloppe de routage, mais la surcharge fixe est pratiquement nulle, quel que soit le nombre de serveurs backend configurés.

* * *

## La vraie session de développement : un tout autre tableau

Tous les chiffres ci-dessus mesurent le coût *d'appeler GitHub*. Mais ce n'est pas comme ça que fonctionnent les vraies sessions de développement.

Quand un développeur ouvre Claude Code, Cursor ou Antigravity et commence une fonctionnalité, voici ce qui se passe vraiment :

> **Prompt 1 :** *"Récupère l'issue #42 et aide-moi à planifier l'implémentation"* → **1 opération GitHub**  
> **Prompts 2–19 :** *Code, debug, refactoring, tests, questions de revue de code* → **0 opération GitHub**  
> **Prompt 20 :** *"Crée une PR avec mes changements et lie-la à l'issue"* → **1 opération GitHub**

Dans cette session de 20 prompts, GitHub a été appelé **deux fois**. Mais certaines de nos modalités vous facturent pour GitHub sur *chaque prompt*, que vous l'appeliez ou non.

C'est la question critique : **quand la surcharge est-elle payée ?**

| Modalité | Quand la surcharge est-elle payée ? |
| --- | --- |
| CLI (brut) | Seulement quand une commande `gh` est réellement exécutée |
| CLI + Skill (à la demande) | Une fois, quand le développeur l'invoque explicitement |
| CLI + Skill (toujours actif, ex: dans `.cursorrules`) | **Chaque prompt** |
| MCP GitHub natif | **Chaque prompt** (schémas toujours dans le prompt système) |
| Passerelle Nexus | Chaque prompt, mais seulement ~20 tokens |

### Coût en tokens sur une session de développement complète (G=2 ops GitHub)

Le tableau suivant montre le coût total réel en tokens pour une session dev où GitHub est appelé exactement **deux fois** (récupérer issue + créer PR), et le reste de la session est du développement pur :

| Longueur session | CLI (brut) | CLI+Skill (à la demande) | CLI+Skill (toujours actif) | MCP GitHub natif | Passerelle Nexus |
| --- | --- | --- | --- | --- | --- |
| N=5 prompts | 448 | 968 | 2 888 | 15 724 | 592 |
| N=10 prompts | 448 | 968 | 5 288 | 31 034 | 692 |
| N=20 prompts | 448 | 968 | 10 088 | **61 654** | 892 |
| N=50 prompts | 448 | 968 | 24 488 | **153 514** | 1 492 |
| N=100 prompts | 448 | 968 | 48 488 | **306 614** | 2 492 |

> **Données générées par** `session_token_model.py`. Approximation de token : 1 token ≈ 4 caractères.

Les chiffres sont stupéfiants. Dans une **session de développement de 50 prompts** avec **2 opérations GitHub** :

* **CLI (brut)** coûte **448 tokens** au total pour GitHub, exactement ce que nécessitent ces 2 appels.
* **Passerelle Nexus** coûte **1 492 tokens**, toujours négligeable.
* **MCP GitHub natif** coûte **153 514 tokens**, dont **99,7% sont gaspillés** en descriptions de schémas dont l'agent n'avait pas besoin pour 48 des 50 prompts.

### La taxe de schéma : est-ce si grave ?

Pour une session de 20 prompts avec 2 opérations GitHub, la répartition du MCP natif est :

|  | Tokens | % du total |
| --- | --- | --- |
| Surcharge de schéma (3 062 × 20 prompts) | 61 240 | **99,3 %** |
| Vrai travail GitHub (2 ops × 207 tokens) | 414 | 0,7 % |
| **Total** | **61 654** |  |

> **Pour chaque 1 token de vrai travail GitHub effectué, le MCP natif vous facture 148 tokens de taxe de schéma.**

### Et si GitHub était utilisé plus intensivement ?

Pour être complet, voici la même session (N=20 prompts) avec différentes fréquences d'appels GitHub :

| Ops GitHub (G) | CLI (brut) | CLI+Skill (à la demande) | MCP GitHub natif | Passerelle Nexus |
| --- | --- | --- | --- | --- |
| G=1 (fetch only) | 224 | 724 | 61 447 | 646 |
| G=2 (fetch + PR) | 448 | 968 | 61 654 | 892 |
| G=5 (utilisation active) | 1 120 | 1 700 | 62 275 | 1 630 |
| G=10 (utilisation intensive) | 2 240 | 2 920 | 63 310 | 2 860 |
| G=20 (chaque prompt) | 4 480 | 5 360 | 65 380 | 5 320 |

Remarquez que passer de G=1 à G=20 appels GitHub change à peine le total du MCP natif (61 447 → 65 380) parce que la surcharge de schéma domine complètement. La passerelle Nexus, au contraire, évolue presque linéairement avec l'utilisation réelle.

### Note importante sur les fichiers skill

Quand un fichier skill est stocké dans une configuration au niveau du projet (comme `.cursorrules` de Cursor, `CLAUDE.md` de Claude Code, ou le registre de skills d'Antigravity), il est injecté dans **chaque prompt** automatiquement, ce qui signifie qu'il se comporte comme **toujours actif**, coûtant 480 tokens × N prompts. Cependant, si le développeur référence explicitement le fichier skill seulement lors de l'exécution d'opérations GitHub (à la demande), il ne coûte que 480 tokens une fois par session. Le modèle à la demande est bien plus efficace mais demande de la discipline.

* * *

## Synthèse : quelle approche utiliser ?

### Matrice de décision

| Critère | CLI | CLI + Skill | MCP natif | MCP passerelle |
| --- | --- | --- | --- | --- |
| Complexité de mise en place | ✅ Aucune | ✅ Minimale | ⚠️ Rédaction de schéma | ⚠️ Config passerelle |
| Tokens par op | ✅ Bas | ✅ Bas | ✅ Le plus bas | ⚠️ Modéré |
| Surcharge fixe par prompt | ✅ Zéro | ✅ Zéro (à la demande) | ❌ ~3 062 tokens | ✅ ~20 tokens |
| Coût session (N=20, G=2) | ✅ 448 | ✅ 968 | ❌ 61 654 | ✅ 892 |
| Fiabilité de sortie | ❌ Texte fragile | ⚠️ Meilleur avec `--json` | ✅ JSON typé | ✅ JSON typé |
| Échelle multi-service | ✅ Correct | ✅ Correct | ❌ Explose le contexte | ✅ Évolue linéairement |
| Surcharge de découverte | ❌ Élevée (boucles `--help`) | ✅ Éliminée | ✅ Éliminée | ✅ À la demande |
| Idéal pour un ratio G/N | < 5% | 5–15% | > 40% | 5–40% |

### Recommandations

**Utilisez la CLI brute** quand :

* Le service a G/N < 5% (appelé rarement dans une session).
* Vous lancez des scripts ponctuels dans des environnements contraints.

**Utilisez la CLI + Skill (à la demande)** quand :

* Le service a G/N < 15% mais vous avez besoin d'une sortie structurée fiable.
* Vous voulez zéro surcharge sauf quand le service est réellement invoqué.
* ⚠️ Ne mettez **pas** le fichier skill dans `.cursorrules` ou `CLAUDE.md`, cela le rend toujours actif et coûte 480 tokens × N prompts.

**Utilisez le MCP natif** quand :

* Le service a G/N > 40% (appelé sur presque chaque prompt).
* Vous avez moins de 2–3 serveurs MCP chargés simultanément.
* Exemples : outils système de fichiers, mémoire/contexte, bases de données locales dans les sessions centrées sur les données.

**Utilisez un MCP passerelle** quand :

* L'agent utilise beaucoup de services différents à des fréquences variées.
* Vous voulez des sorties structurées de qualité MCP pour les services à fréquence moyenne (G/N 5–40%).
* **C'est l'architecture par défaut recommandée pour les agents de codage généralistes.**

* * *

## Configuration d'un environnement de développement efficace en tokens

À partir de tout ce que nous avons mesuré, voici une méthode pratique pour configurer votre environnement de développement avec l'IA, que vous utilisiez Claude Code, Cursor, Antigravity ou tout agent similaire.

### La décision centrale : le ratio G/N

Pour tout service externe, demandez : **"Dans une session typique de N prompts, combien de prompts (G) appelleront réellement ce service ?"**

| Ratio G/N | Interprétation | Approche recommandée |
| --- | --- | --- |
| > 40% | Au cœur de presque chaque prompt | **MCP natif** (la surcharge s'amortit rapidement) |
| 15–40% | Utilisé régulièrement mais pas constamment | **MCP passerelle** |
| 5–15% | Utilisation occasionnelle | **MCP passerelle** ou CLI+Skill (à la demande) |
| < 5% | Utilisation rare, en début/fin de session | **CLI** ou skill à la demande |

À titre d'exemple : pendant l'implémentation d'une fonctionnalité ordinaire, GitHub a un G/N ≈ 10% (2 ops en 20 prompts). Cela le place fermement dans la zone "utilisation occasionnelle", c'est pourquoi le MCP natif est un si mauvais choix malgré son efficacité par opération.

### Services par fréquence d'utilisation

Tous les services ne sont pas égaux. Voici comment les services MCP courants se divisent par ratio G/N typique :

#### 🟢 Haute fréquence (G/N > 40%) → MCP natif justifié

| Service | Pourquoi haute fréquence | Alternative CLI |
| --- | --- | --- |
| **Système de fichiers / recherche de code** | Appelé sur presque chaque prompt de codage | `find`, `grep`, `cat` |
| **Mémoire / contexte** (ex: Nexus) | Constamment interrogés pour le contexte projet | — |
| **Navigateur / rendu web** | Fréquent dans les sessions frontend | `curl` (limité) |
| **Base de données locale** | Centrale quand la session est axée sur les données | `psql`, `sqlite3` |
| **Index de code / embeddings** | Interrogé pour chaque demande "trouver similaire" | — |

Pour ceux-ci, la surcharge de schéma s'amortit rapidement et les sorties structurées du MCP natif fournissent une réelle valeur sur chaque prompt.

#### 🟡 Fréquence moyenne (G/N 5–40%) → MCP passerelle

| Service | Usage typique | Ops par session |
| --- | --- | --- |
| **Linear / Jira** | Lire le tableau + mettre à jour les tickets | ~5–10 ops |
| **Slack / Teams** | Lire un fil, poster une nouvelle | ~2–5 ops |
| **Notion / Confluence** | Chercher des docs, mettre à jour des notes | ~2–5 ops |
| **Sentry / Datadog** | Analyser les erreurs pendant le debug | ~3–8 ops |
| **Registres npm / PyPI** | Vérifier les versions quand on ajoute des dépendances | ~2–6 ops |

Pour ceux-ci, la surcharge de schéma MCP natif est difficile à justifier. Un MCP passerelle vous donne des sorties structurées sans le coût fixe.

#### 🔴 Basse fréquence (G/N < 5%) → CLI ou skill à la demande

| Service | Utilisation typique dans une session | Meilleure approche |
| --- | --- | --- |
| **GitHub** | Récupérer l'issue au début, créer la PR à la fin | CLI + skill à la demande |
| **Kubernetes / Helm** | Déployer une fois à la fin d'une fonctionnalité | `kubectl` + skill |
| **AWS / GCP / Azure** | Provisionner l'infra, rarement en milieu de session | CLI `aws`/`gcloud` |
| **Stripe / APIs paiement** | Vérifier paiements test occasionnellement | `curl` vers l'API |
| **Outils DNS / domaine** | Recherches ponctuelles | `dig`, `nslookup` |

Pour ceux-ci, la taxe de schéma MCP natif est presque entièrement gaspillée. La CLI avec un fichier skill chargé à la demande ne coûte rien au repos et fournit un JSON propre et structuré quand on l'appelle.

### Guide de configuration

**Étape 1 : auditez votre config MCP.** Pour chaque serveur, estimez G/N. Une config typique qui charge naïvement 5 serveurs gaspille ~15 000 tokens par prompt en surcharge de schéma :

```json
// AVANT : 5 serveurs = ~15 000 tokens/prompt en surcharge de schéma
{
  "mcpServers": {
    "github":     { "command": "npx", "args": ["@github/mcp-server"] },
    "kubernetes": { "command": "npx", "args": ["mcp-server-kubernetes"] },
    "slack":      { "command": "npx", "args": ["@slack/mcp-server"] },
    "aws":        { "command": "npx", "args": ["awslabs.aws-mcp-servers"] },
    "linear":     { "command": "npx", "args": ["linear-mcp-server"] }
  }
}
```

**Étape 2 : appliquez le ratio G/N :**

```json
// APRÈS : configuration efficace en tokens
{
  "mcpServers": {
    // ✅ MCP natif : G/N > 40%, au cœur de chaque prompt
    "memory":        { "command": "npx", "args": ["@modelcontextprotocol/server-memory"] },
    "filesystem":    { "command": "npx", "args": ["@modelcontextprotocol/server-filesystem"] },

    // ✅ Passerelle : route vers slack, linear, sentry à la demande ; un seul schéma de ~20 tokens
    "nexus-gateway": { "command": "npx", "args": ["nexus-dev-gateway"] }

    // ✅ github, kubernetes, aws → déplacés vers CLI avec fichiers skill à la demande
  }
}
```

**Étape 3 : rangez les fichiers skill par service et appelez-les à la demande :**

```plaintext
project/
├── .skills/
│   ├── github-cli.skill.md       ← pour les opérations GitHub
│   ├── kubernetes.skill.md       ← pour les déploiements
│   └── aws-cli.skill.md          ← quand vous touchez à l'infra
├── CLAUDE.md                     ← seulement les règles vraiment globales ici (gardez minimal)
```

> ⚠️ Ne mettez jamais les fichiers skill dans `.cursorrules` ou `CLAUDE.md` sauf si vous voulez qu'ils soient chargés à chaque prompt. Les fichiers skill toujours actifs se comportent comme des mini-schémas MCP, et coûtent 480 tokens × N prompts sur la session.

* * *

## D'autres services à tester

Le raisonnement par fréquence d'usage vaut pour tout l'écosystème :

| Service | CLI | Serveur MCP | G/N typique | Recommandation |
| --- | --- | --- | --- | --- |
| **GitHub** | `gh` | github-mcp-server | ~5–10% | CLI + skill à la demande |
| **Kubernetes** | `kubectl` | kubernetes-mcp-server | ~2–5% | CLI + skill à la demande |
| **PostgreSQL** | `psql` | postgres-mcp-server | ~40–80% (sessions data) | MCP natif si beaucoup de données |
| **Slack** | `curl` + API | slack-mcp-server | ~10–20% | MCP passerelle |
| **Linear / Jira** | `curl` + API | linear-mcp-server | ~15–25% | MCP passerelle |
| **AWS** | `aws` CLI | awslabs aws-mcp | ~2–5% | CLI + skill à la demande |
| **Sentry** | `curl` + API | sentry-mcp-server | ~10–30% | MCP passerelle |
| **Système de fichiers / Mémoire** | `find`, `cat` | mcp-server-memory | ~60–90% | MCP natif |

La bonne réponse dépend de votre **type de session**. Une session d'analyse de données centrée sur PostgreSQL a un profil G/N complètement différent d'une session d'implémentation de fonctionnalité où vous ne touchez la base de données qu'à la fin pour une migration de schéma.

* * *

## L'hypothèse du cas idéal : ce que ces chiffres n'incluent pas

Tout ce qui a été mesuré suppose que le LLM **choisit toujours le bon outil, utilise les bons flags et génère des paramètres valides du premier coup**. En réalité, ce n'est pas le cas.

C'est une mise en garde importante. Nos chiffres de tokens sont des bornes basses : ils représentent le cas idéal. Les sessions agentiques réelles sont plus désordonnées.

### Ce que dit la recherche sur la précision des outils LLM

Le [Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) est le benchmark le plus cité pour la précision d'utilisation d'outils. Principales découvertes de 2024–2025 :

* **Appels de fonctions simples, en un seul tour :** les meilleurs modèles (GPT-4o, Claude 3.5/4, Gemini) atteignent **>90% de précision** dans des scénarios bien définis et isolés.
* **Tâches complexes, en plusieurs tours, avec des agents :** la précision chute nettement. BFCL v4 (2025–2026) montre une **moyenne de ~58%** sur tous les modèles, et les meilleurs atteignent **~73%** sur la suite de tests complète.
* **Détection de pertinence** (savoir quand *ne pas* appeler un outil) reste un point faible constant.

Ces chiffres ne correspondent pas directement à nos scénarios, mais ils donnent un repère important : **même les meilleurs modèles échouent à choisir ou appeler le bon outil correctement 10–40% du temps dans des environnements complexes, multi-outils.**

### Ce que coûte un échec en tokens

Quand un agent choisit le mauvais outil ou utilise de mauvais paramètres, le cycle d'échec typique ressemble à :

```plaintext
1. L'agent génère un mauvais appel d'outil / flag    → ~100 tokens en sortie
2. L'outil retourne un message d'erreur              → ~50–200 tokens en entrée
3. L'agent raisonne sur l'erreur et réessaie         → ~150 tokens en sortie
4. (1–3 se répètent jusqu'au succès ou à la limite d'essais)
```

Une seule erreur récupérable coûte environ **300–600 tokens supplémentaires**. La recherche sur les agents style ReAct montre que dans certains pipelines, plus de **90% des nouvelles tentatives concernent des erreurs structurellement impossibles à corriger** (noms d'outils hallucinés, paramètres invalides), ce qui signifie que l'agent brûle des tokens dans des boucles qui ne peuvent finir que par une intervention humaine ou un redémarrage complet.

### Comment cela affecte chaque modalité différemment

| Modalité | Principal mode d'échec | Coût des nouvelles tentatives | Pourquoi |
| --- | --- | --- | --- |
| **CLI (brut)** | Flags hallucinés, mauvaises sous-commandes | **Haute** | Interface en texte seul ; l'agent devine la syntaxe d'après ses seules données d'entraînement |
| **CLI + Skill** | Mauvais flag malgré le guidage du skill | **Moyenne** | Le skill évite la plupart des erreurs courantes ; certains cas limites restent |
| **MCP natif** | Mauvaise sélection d'outil parmi un grand schéma | **Moyenne-Faible** | Le schéma typé empêche les erreurs de paramétrage ; le risque de confusion d'outils grandit avec la taille du schéma |
| **Passerelle Nexus** | Requête mal routée | **Faible** | Un seul routeur avec des noms clairs ; schéma vérifié en aval |

> **Le résultat contre-intuitif de la recherche :** le MCP natif a en fait des *taux d'erreur de paramétrage plus bas* que la CLI brute pour le même service, parce que le LLM reçoit une signature de fonction précise et typée au lieu de deviner les flags d'après la documentation. La surcharge de schéma est coûteuse, mais elle réduit bien une classe d'erreurs.

### Estimation de la surcharge réelle

Sans données empiriques précises pour nos workflows spécifiques, nous pouvons estimer le coût en tokens ajusté aux erreurs en utilisant une hypothèse conservatrice : dans une vraie session, l'agent fait **~1 erreur récupérable toutes les 5 opérations GitHub** (un taux d'erreur de 20%, cohérent avec les résultats moyens de BFCL sur les tâches d'agents).

Avec G=2 opérations GitHub par session, cela donne environ une erreur et une nouvelle tentative toutes les 2–3 sessions, donc la surcharge d'erreur par session est petite mais non nulle :

| Modalité | Coût session idéal (N=20, G=2) | Estimation ajustée aux erreurs (+1 nouvelle tentative par session, 400 tokens) |
| --- | --- | --- |
| CLI (brut) | 448 | **848** (+89%) |
| CLI + Skill (à la demande) | 968 | **1 168** (+21%) |
| MCP natif | 61 654 | **61 954** (+0,5%) |
| Passerelle Nexus | 892 | **1 092** (+22%) |

**Observation clé :** La surcharge d'erreur touche surtout la CLI brute en termes relatifs (+89%), parce qu'il n'y a pas de schéma pour attraper les mauvais paramètres avant l'exécution. Pour le MCP natif, l'ajustement aux erreurs est statistiquement invisible (0,5%), parce que la taxe de schéma domine déjà de plusieurs ordres de grandeur.

> ⚠️ **Note de méthodologie :** Tous les chiffres de tokens dans cet article représentent le **cas idéal, réussi du premier coup**. Les estimations ajustées aux erreurs ci-dessus sont extrapolées des données du benchmark BFCL et de la recherche générale sur les agents style ReAct. Ce sont des approximations, pas des valeurs mesurées. Les taux d'erreur réels varient significativement selon le modèle, la qualité du prompt, la clarté du schéma et l'ambiguïté de la tâche. Vos résultats seront différents.

* * *

## Conclusion

Notre expérience avec de vraies opérations GitHub, création de dépôts, ouverture d'issues, commentaires et lecture des résultats, confirme que la réaction contre MCP est **en partie justifiée, mais passe à côté de la vraie solution**.

### Les chiffres qui comptent le plus

Le coût isolé par opération raconte une histoire :

| Modalité | Tokens par op | Surcharge session |
| --- | --- | --- |
| CLI (brut) | 224 | 0 |
| CLI + Skill (à la demande) | 244 | 480 (une fois) |
| MCP GitHub natif | **207** | **3 062 par prompt** |
| Passerelle Nexus | 246 | 20 par prompt |

Mais le **coût réel de la session de développement** (N=20 prompts, G=2 ops GitHub, récupérer l'issue + créer la PR) raconte l'histoire qui compte vraiment :

| Modalité | Coût session réel | par rapport à la CLI |
| --- | --- | --- |
| CLI (brut) | **448 tokens** | — |
| CLI + Skill (à la demande) | **968 tokens** | 2,2× |
| Passerelle Nexus | **892 tokens** | 2,0× |
| CLI + Skill (toujours actif) | **10 088 tokens** | 22× |
| MCP GitHub natif | **61 654 tokens** | **137×** |

À N=50 prompts, le MCP natif atteint **153 514 tokens** pour les mêmes 2 appels GitHub, avec **99,7% gaspillés en descriptions de schémas qui n'ont jamais été nécessaires**.

### Trois conclusions

**1. La réaction contre MCP est réelle, mais la cible est mauvaise.** Le problème n'est pas le protocole. C'est l'*injection native*, qui charge chaque schéma dans chaque prompt. Revenir à la CLI brute remplace des problèmes (le poids des schémas) par d'autres (sortie texte fragile, boucles de découverte `--help`).

**2. La fréquence de service (ratio G/N) est la variable manquante dans chaque débat MCP vs CLI.** GitHub a un G/N ≈ 5–10% dans une session type : sa place est du côté CLI+skill. Les outils de fichiers et de mémoire ont un G/N > 60% : leur place est du côté MCP natif. Concevez votre chaîne d'outils autour de votre usage réel, pas de la mode du moment.

**3. La passerelle est la bonne architecture par défaut.** Surcharge fixe quasi-nulle (~20 tokens/prompt), sorties structurées de qualité MCP, et un coût qui évolue linéairement, quel que soit le nombre de services configurés. Associez-la à des fichiers skill à la demande pour les services peu utilisés, et gardez le MCP natif seulement pour les outils que votre agent appelle sur presque chaque prompt.

La question que devrait se poser chaque équipe qui construit des agents IA n'est pas "devrions-nous utiliser MCP ?" mais : **"Quel est le ratio G/N de ce service dans nos sessions, et payons-nous la taxe de schéma inutilement ?"**

* * *

*Tous les tests ont été exécutés en utilisant GitHub CLI v2.89.0, le* `github-mcp-server`*, et la passerelle* `nexus-dev` *sur macOS. Le fichier skill CLI est publié en tant que* [*Gist public*](https://gist.github.com/mmornati/2bba07f11d6e80075cb54f2cf10fa0fb)*. Les estimations de tokens utilisent l'approximation 1 token ≈ 4 caractères (cl100k_base).*
