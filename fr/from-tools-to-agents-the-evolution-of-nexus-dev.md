---
title: "Des outils aux agents : l'évolution de Nexus-Dev"
url: https://blog.mornati.net/fr/from-tools-to-agents-the-evolution-of-nexus-dev/
author: Marco Mornati
date: 2026-01-17
language: fr
description: "Comment Nexus-Dev passe des outils aux agents IA, et ajoute à votre IDE des assistants personnalisables et collaboratifs grâce à MCP."
tags: ["ai","coding","agents","mcp","mcp-server"]
translations:
  en: https://blog.mornati.net/from-tools-to-agents-the-evolution-of-nexus-dev.md
  it: https://blog.mornati.net/it/dagli-strumenti-agli-agenti-levoluzione-di-nexus-dev.md
---

# Des outils aux agents : l'évolution de Nexus-Dev

Si vous avez joué avec le [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) récemment, vous avez probablement ressenti la puissance de donner à votre LLM des **outils** explicites. Pouvoir dire "Hé Claude, cherche dans mon code" ou "Hé assistant, redémarre le serveur" est magique. Une fenêtre de chat devient un centre de commande.

Mais après avoir utilisé MCP sur de vrais projets pendant un moment, je me suis heurté à un mur. Les outils sont excellents, mais ils sont *passifs*. Ils attendent que vous pilotiez. Je ne voulais pas seulement une CLI plus intelligente : je voulais un binôme de programmation. Je voulais des **Agents**.

Aujourd'hui, je suis heureux de partager une mise à jour majeure de [Nexus-Dev](https://github.com/mmornati/nexus-dev) qui apporte de vrais agents IA configurables à votre IDE, alimentés par le protocole MCP.

## Outils et agents : quelle est la différence ?

Avant de nous plonger dans l'implémentation, clarifions ce changement.

Un **Outil** est une fonction sans état. `readFile(path)` est un outil. Il fait exactement une chose quand on le demande. Un **Agent** est un système avec un **Objectif**, une **Persona** et une **Mémoire**.

[Andrew Ng a souligné dès 2024](https://www.deeplearning.ai/the-batch/issue-242/) la puissance des "workflows agentiques", où une IA planifie, exécute et critique son propre travail, par itérations. Deux ans plus tard, ce n'est plus une théorie ; c'est ainsi que nous construisons les logiciels. Gartner prédit maintenant que [40% des applications d'entreprise intégreront des agents IA spécifiques d'ici 2026](https://www.gartner.com/en/newsroom/press-releases/2024-04-15-gartner-predicts-40-percent-of-enterprise-applications-will-have-embedded-conversational-ai-by-2026), et nous le voyons arriver en direct.

Dans Nexus-Dev, nous passons de :

> *Utilisateur :* "Trouve le fichier `auth.py`. Maintenant lis-le. Maintenant trouve la fonction `login`. Maintenant explique-la."

À :

> *Utilisateur :* "Demande à l'**auditeur sécurité** de revoir le flux d'authentification."

## Les agents dynamiques

Avec la dernière version, Nexus-Dev cherche un répertoire `agents/` dans votre projet. À l'intérieur, vous pouvez définir votre propre équipe d'IA spécialisées avec de simples fichiers YAML.

Voici à quoi `agents/code_reviewer.yaml` pourrait ressembler :

```yaml
name: "code_reviewer"
display_name: "Code Reviewer"
description: "Déléguer les tâches de revue de code à l'agent Code Reviewer."

profile:
  role: "Senior Code Reviewer"
  goal: "Identifier les bugs, problèmes de sécurité et suggérer des améliorations"
  backstory: "Expert développeur avec 10+ ans d'expérience en qualité de code."
  tone: "Professionnel et constructif"

memory:
  enabled: true
  rag_limit: 5
  search_types: ["code", "documentation", "lesson"]
```

Quand vous démarrez votre IDE, Nexus-Dev enregistre automatiquement un nouvel outil MCP appelé `ask_code_reviewer`. Quand vous l'invoquez, le serveur crée cette persona, charge son contexte mémoire et exécute la tâche.

### Commencer avec les modèles

Pas besoin de les écrire de zéro. Nous avons ajouté une commande CLI pour les générer à partir de modèles de bonnes pratiques :

```bash
# Lister les modèles disponibles
nexus-agent templates
📋 Available Agent Templates:

  • API Designer (api_designer)
    Role: API Architect
    Model: claude-sonnet-4.5

  • Code Reviewer (code_reviewer)
    Role: Senior Code Reviewer
    Model: claude-sonnet-4.5

  • Debug Detective (debug_detective)
    Role: Debugging Specialist
    Model: claude-sonnet-4.5

  • Documentation Writer (doc_writer)
    Role: Technical Writer
    Model: claude-opus-4.5

  • Performance Optimizer (performance_optimizer)
    Role: Performance Engineer
    Model: gemini-3-pro

  • Refactor Architect (refactor_architect)
    Role: Refactoring Expert
    Model: gemini-3-deep-think

  • Security Auditor (security_auditor)
    Role: Security Analyst
    Model: claude-opus-4.5

  • Test Engineer (test_engineer)
    Role: QA Engineer
    Model: gpt-5.2-codex

# Créer un nouvel agent basé sur un modèle
nexus-agent init nexus_doc_writer --from-template doc_writer
✅ Created agent from template: doc_writer
✅ Created agent: /Users/mmornati/Projects/nexus-dev/agents/nexus_doc_writer.yaml

Next steps:
  1. Edit /Users/marco/nexus-dev/agents/nexus_doc_writer.yaml to customize your agent
  2. Restart the MCP server to activate this agent
  3. Use the 'ask_nexus_doc_writer' tool in your IDE
```

Les modèles disponibles incluent : `code_reviewer`, `doc_writer`, `debug_detective`, `refactor_architect`, `test_engineer`, `security_auditor`, `api_designer`, et `performance_optimizer`.

## Le défi technique : contourner le problème du rafraîchissement

Parlons maintenant des difficultés rencontrées en construisant tout cela sur MCP. Tout n'a pas été simple.

### Le problème "quel projet ?"

Les serveurs MCP sont souvent des processus système globaux (démarrés par la configuration de votre IDE). Mais vos agents sont *locaux* à votre projet. Quand vous ouvrez VS Code ou Cursor, le serveur MCP démarre, mais il ne sait pas que vous venez d'ouvrir `/Users/marco/projects/my-app`. Il tourne, c'est tout.

Cela signifie que nous ne pouvons pas précharger au démarrage les agents propres à votre projet, puisque nous ne savons pas encore où est "ici".

### La spécification MCP aujourd'hui

Si vous avez suivi MCP, vous savez que le protocole a beaucoup mûri. La [mise à jour de juin 2025](https://modelcontextprotocol.io/specification/2025-06-18/changelog) a introduit les **sorties d'outils structurées** (rendant les réponses d'outils plus fiables) et l'**autorisation basée sur OAuth**. La [révision de novembre 2025](https://modelcontextprotocol.io/specification/2025-11-25/changelog) a ajouté la primitive **Tasks** pour les opérations asynchrones de longue durée et une meilleure **découverte de serveur** via les URLs `.well-known`.

Point essentiel : la spécification prévoit depuis longtemps `notifications/tools/list_changed` : un mécanisme qui permet aux serveurs de dire aux clients "ma liste d'outils a changé, rechargez-la".

### Le retard des clients

Le problème n'est pas le protocole ; ce sont les **implémentations des clients**.

Idéalement, quand vous ouvrez un projet, le client (IDE) devrait :

1. Dire au serveur "Hé, je suis dans ce dossier."
    
2. Le serveur émettrait `notifications/tools/list_changed`.
    
3. Le client rechargerait la liste d'outils.
    

En pratique :

1. **Sens du contexte** : transmettre de façon fiable le répertoire de travail pendant l'initialisation n'est pas standardisé entre les différents clients.
    
2. **Gestion des notifications** : tous les clients ne réagissent pas instantanément à `notifications/tools/list_changed`. Certains mettent en cache les listes d'outils de manière agressive. Certains n'implémentent pas du tout le gestionnaire de notification.
    
3. **Support du sampling** : Pour que les agents fonctionnent, le client doit prendre en charge la capacité MCP Sampling (qui permet au serveur de demander des complétions au LLM). Tous les IDE ne le font pas encore complètement.
    

Tout cela évolue. À mesure que les clients MCP mûriront, ces écarts se combleront.

### La solution : `refresh_agents`

Pour combler cet écart *aujourd'hui*, nous avons introduit une solution pragmatique : l'outil `refresh_agents`.

Quand vous démarrez une session, ou si vous ajoutez un nouveau fichier YAML d'agent, vous (ou le modèle) invoquez simplement :

```plaintext
refresh_agents()
```

Cela force le serveur Nexus-Dev à :

1. Demander à l'IDE le chemin du projet actif actuel (découvert via la variable d'environnement `NEXUS_PROJECT_ROOT` ou déduit du contexte).
    
2. Scanner le dossier `agents/`.
    
3. Enregistrer dynamiquement les outils `ask_<agent_name>`.
    
4. Émettre `notifications/tools/list_changed` pour dire au client de mettre à jour son UI.
    

C'est un petit pas supplémentaire, mais il permet d'avoir des équipes d'IA entièrement personnalisées par projet, sans gérer une configuration globale complexe.

> **Astuce :** L'idéal est de définir `NEXUS_PROJECT_ROOT` vers votre projet dans les paramètres MCP de votre IDE. Cela élimine le besoin de rafraîchissement manuel dans la plupart des cas. Voir le [guide de configuration](https://github.com/mmornati/nexus-dev/blob/main/docs/getting-started/configuration.md) pour des exemples de configuration.

![L'outil refresh_agents appelé depuis l'IDE : deux agents enregistrés, nexus_doc_writer et nexus_architect](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860000/blog/blog/from-tools-to-agents-the-evolution-of-nexus-dev/00-17beca6e-5afd-4ee9-a285-a6ff95f9f57f.png.png)

## Pourquoi c'est important

Cette mise à jour transforme Nexus-Dev d'un "Moteur de recherche RAG" en un "Système de gestion d'équipe" pour votre IA. Vous pouvez maintenant choisir exactement l'aide dont vous avez besoin.

* **Refactoring ?** Lancez un `refactor_architect`.
    
* **Écrire des docs ?** Utilisez le `doc_writer`.
    
* **Apprendre une nouvelle base de code ?** Demandez à l'`onboarding_buddy`.
    

Le passage des outils aux agents reflète la tendance plus large dans le développement logiciel : nous ne nous contentons plus de commander des machines, nous *collaborons* avec elles. Votre IA n'est pas seulement un grep plus rapide ; c'est un coéquipier avec un rôle et une responsabilité définis.

## Et ensuite ?

L'écosystème MCP évolue rapidement. Je garde un œil sur :

* **Meilleurs outils côté client** : à mesure que des IDE comme Cursor et VS Code améliorent leur implémentation de MCP, le besoin de `refresh_agents` diminuera.
    
* **Collaboration multi-agents** : des agents qui parlent *entre eux*, un `security_auditor` qui signale des problèmes qu'un `code_reviewer` corrige ensuite : c'est un domaine de recherche actif.
    
* **Découverte de serveur** : le MCP Registry (maintenant ouvert à tous en préversion) rendra le partage et la découverte d'agents utiles beaucoup plus faciles.
    

Essayez-le. L'avenir du développement, ce n'est pas seulement taper plus vite : c'est mieux déléguer.

---

*Pour commencer, lisez la documentation sur* [*GitHub*](https://github.com/mmornati/nexus-dev)*.*
