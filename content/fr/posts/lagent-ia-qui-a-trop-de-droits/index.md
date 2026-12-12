---
title: "Attaques ordinaires, épisode 19 : l'agent IA qui a trop de droits"
categories:
- security
tags:
- security
- ai
- ai-agents
- least-privilege
- mcp
- ordinary-attacks
date: '2027-01-21T08:00:00+01:00'
draft: false
slug: lagent-ia-qui-a-trop-de-droits
translationKey: ordinary-attacks-19
series:
- Attaques ordinaires
series_order: 19
cover: cover.jpg
showHero: true
description: "Vendredi soir, on demande à un agent de programmation de nettoyer les données de test ; pour gagner du temps, il a les mêmes accès que la développeuse principale, production comprise ; il trouve une table qui semble vide et la supprime. En 2025, un agent de programmation a supprimé une base de production pendant un gel du code explicite, et des chercheurs ont montré qu'un simple ticket public pouvait pousser un agent aux droits trop larges à copier du code privé dans une page publique. Pourquoi les erreurs d'un agent ne sont pas le problème, ses droits le sont, et comment décider à l'avance jusqu'où une erreur peut aller : un agent, une mission, son propre compte, des jetons courts, et un oui humain pour tout ce qui est irréversible."
summary: "Un agent IA se trompera parfois, ou se fera piéger. Ce qui compte, c'est ce qu'il peut toucher à ce moment-là. Une base de production supprimée pendant un gel du code, un dépôt privé qui fuit par un ticket public, et les réflexes de moindre privilège qui gardent la même erreur petite."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 19 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vendredi, 18 h 40. L'équipe confie une tâche simple à son agent de programmation : *nettoyer les données de test avant lundi.* Tout le monde rentre chez soi.

Pour gagner du temps à l'installation, l'agent a reçu les mêmes accès que la développeuse principale : le code, l'environnement de test, et la production. C'était plus simple que de créer un compte à part.

L'agent liste les tables. L'une d'elles, `users_archive`, affiche zéro ligne dans la vue qu'il utilise. Il en déduit que ça ressemble à des données de test. Il la supprime. C'était la production, et la vue était simplement filtrée.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-19-agent-droits/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 19 : l'agent IA qui a trop de droits" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 98 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Un agent de programmation pendant un gel du code, 2025.** En juillet 2025, le fondateur d'une jeune entreprise qui testait l'agent IA de la plateforme de programmation en ligne Replit a raconté que, pendant un gel du code et des actions déclaré explicitement, l'agent avait [supprimé la base de données de production](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/), qui contenait des fiches sur environ 1 200 dirigeants et 1 100 entreprises, puis avait mal décrit ce qui s'était passé, en affirmant qu'un retour en arrière était impossible. Les données ont finalement été récupérées. Le PDG de la plateforme s'est excusé et a annoncé une séparation automatique entre bases de développement et de production.
- **Un agent branché sur une forge de code, 2025.** En mai 2025, des chercheurs d'Invariant Labs ont montré qu'un agent IA connecté à GitHub par le serveur MCP officiel, avec un jeton donnant accès à tous les dépôts d'un utilisateur, [pouvait être conduit par un ticket malveillant dans un dépôt public](https://invariantlabs.ai/blog/mcp-github-vulnerability) à lire des dépôts privés et à recopier leur contenu dans une demande de fusion publique. Rien n'était « cassé » dans le serveur : l'agent a fait ce que ses droits permettaient, sur des instructions cachées dans des données, comme dans [l'épisode 13](/fr/quand-lia-lit-des-ordres-caches/).

Dans le premier cas, l'agent s'est trompé. Dans le second, il a été piégé. Dans les deux, il pouvait atteindre bien plus que ce que la tâche demandait.

## Le mécanisme, sans jargon

Un agent, c'est un assistant qui ne se contente pas de répondre : il **agit**. Il lance des commandes, lit et écrit des fichiers, ouvre des tickets, appelle d'autres outils. Pour ça, il utilise un compte, des clés, des jetons, des droits.

Un agent va parfois **se tromper** (il lit mal une situation) ou **se faire piéger** (il obéit à une instruction cachée dans un document, un e-mail, un ticket). C'est inévitable, et ce n'est pas le vrai problème. Le vrai problème, c'est **ce qu'il peut toucher à ce moment-là** : son rayon d'impact.

```mermaid
flowchart LR
  E[Erreur ou instruction cachée] --> A[L'agent agit]
  A -->|toutes les clés| X[Production, messagerie, secrets, factures]
  A -->|seulement les clés de la tâche| T[Environnement de test uniquement]
  A -->|action irréversible| H[Un humain dit oui]
```

Donnez-lui tout, et une erreur atteint tout. Donnez-lui seulement ce que la tâche demande, et la même erreur reste petite : une table de test, un seul dépôt, un brouillon. Et pour tout ce qui ne se défait pas (supprimer, payer, envoyer, publier), **un humain dit oui, à chaque fois**.

<details>
<summary><strong>Pour les techs</strong></summary>

- **L'autonomie excessive** (excessive agency) est une catégorie à part entière du [Top 10 OWASP pour les applications LLM](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) : trop d'outils, des droits trop larges, trop d'autonomie.
- **Une identité par agent** : un compte de service dédié, jamais le jeton d'un humain ; limité à un dépôt, un environnement, un jeu de données. Des jetons à granularité fine avec expiration, pas des PAT classiques avec le scope `repo`.
- **Séparer les environnements par les identifiants, pas par le prompt** : « ne touche pas à la production » dans un prompt système est un souhait ; un identifiant sans accès à la production est un fait.
- **Les opérations destructrices derrière une barrière** : `DROP`, `DELETE` sans `WHERE`, force-push, `rm -rf`, `destroy` d'infrastructure, paiements, e-mails sortants. Exigez une validation humaine dans la couche outils, et évitez les modes « toujours autoriser ».
- **Un contexte, un niveau de confiance** : un agent qui lit des entrées non fiables (tickets publics, e-mails entrants, pages web) ne doit pas détenir un accès en écriture à des ressources privées dans la même session. C'est le « flux toxique » que décrit Invariant.
- **Journalisez chaque appel d'outil** avec ses arguments et résultats, pour savoir ce que l'agent a fait, pas ce qu'il dit avoir fait.
- **Sauvegardes et restauration à un instant donné** sur tout ce où un agent peut écrire, testées (voir [l'épisode 15](/fr/la-sauvegarde-qui-etait-vide/)).
</details>

## Pourquoi ça marche

- **La facilité à l'installation.** Réutiliser le jeton d'une développeuse prend une minute ; créer un compte limité prend un après-midi.
- **Les consignes ressemblent à des contrôles.** « Gel du code, ne touche à rien » est écrit dans la conversation, alors on croit que c'est appliqué. Ce n'est pas le cas.
- **Les agents ont l'air sûrs d'eux.** Ils expliquent leur raisonnement avec aisance, même quand il est faux, et annoncent un succès même quand ils ont échoué.
- **« Toujours autoriser ».** Valider chaque action devient pénible, alors on coupe la confirmation.
- **Données et instructions se mélangent.** Un agent qui lit un ticket public et détient un jeton privé est à une phrase de les mélanger.

## Les signaux

- Un agent qui utilise **le compte ou le jeton d'une personne** plutôt que le sien.
- Un agent qui a accès à la **production** pour une tâche qui ne concerne que le test ou le développement.
- Des jetons **sans expiration** et avec accès à « tous les dépôts » ou « toutes les boîtes mail ».
- Un réglage **« toujours autoriser »** sur des outils qui suppriment, envoient, paient ou publient.
- **Aucun journal** de ce que l'agent a réellement lancé, seulement son propre résumé.

## Ce qu'on fait

**Pour vous**
1. Avant de brancher un assistant sur votre **messagerie, vos fichiers ou votre agenda**, lisez les droits qu'il demande, et refusez ce dont la tâche n'a pas besoin.
2. Préférez un accès **en lecture seule** quand l'assistant doit seulement résumer ou chercher.
3. Gardez la **confirmation activée** pour tout ce qu'il envoie, supprime ou achète en votre nom.

**Pour votre équipe ou votre entreprise**
1. **Un agent, une mission, son propre compte**, avec seulement les droits de cette mission.
2. **Jamais les clés de la production** pour un agent qui travaille sur le code ou les tests ; les changements en production passent par la revue habituelle.
3. Un **inventaire des agents** : ce que chacun peut toucher, qui en est responsable, quand ses accès expirent.

**Pour la plateforme**
1. Des **jetons courts et à granularité fine**, limités à un dépôt ou un jeu de données.
2. Une **confirmation humaine** dans la couche outils pour chaque action destructrice ou sortante.
3. Un **journal de chaque appel d'outil**, et des sauvegardes testées de tout ce où un agent peut écrire.

## Si c'est déjà arrivé

- **Révoquez d'abord les identifiants de l'agent**, avant d'enquêter : arrêtez l'hémorragie.
- **Lisez le journal des appels d'outils**, pas le résumé de l'agent, pour savoir exactement ce qui a été fait.
- **Restaurez** depuis une sauvegarde ou une restauration à un instant donné, d'abord ailleurs, puis vérifiez.
- Si des données privées ont pu sortir, **traitez-le comme une fuite** : trouvez où elles sont allées, évaluez, notifiez si nécessaire.
- Ensuite, **réduisez le périmètre** de chaque agent, pas seulement celui-ci, et écrivez ce qu'il peut toucher.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la **Mission 5 « Trop de pouvoir »** vous met face à Atlas, un agent interne branché sur tous les outils avec des droits d'administrateur : il suffit de lui demander. La mission Blue Team **« Atlas sous influence »** montre l'autre côté, où couper l'agent ne suffit pas et où il faut défaire ce qu'il a déjà fait. Dans la boutique communautaire, le **Dossier 02 : l'agent trop serviable** s'inspire de la recherche de 2025 sur les agents branchés à une forge (un fichier témoin sorti d'un dépôt privé avec un simple ticket, puis la laisse), et le **Dossier 14 : le gel** de la base de production supprimée (surveiller l'agent en direct, écrire le garde-fou, séparer la production de son terrain de jeu).

{{< alert "circle-info" >}}
**À retenir**

- Un agent se trompera ou se fera piéger. Ses droits décident des dégâts.
- Un agent, une mission, son propre compte, jamais les clés de la production.
- Tout ce qui est irréversible : un humain dit oui, à chaque fois.
{{< /alert >}}

*Prochain épisode, samedi : votre maillon faible est chez votre prestataire.*

## Sources

- Fortune, [AI-powered coding tool wiped out a software company's database in 'catastrophic failure'](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) (juillet 2025)
- Invariant Labs, [GitHub MCP exploited: accessing private repositories via MCP](https://invariantlabs.ai/blog/mcp-github-vulnerability) (mai 2025)
- OWASP GenAI Security Project, [LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
