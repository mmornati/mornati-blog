---
title: "Un chat n'est pas un champ texte : pourquoi mon app est passée d'OpenCode à Crush"
categories:
- ai-coding-agents
tags:
- ai
- ai-agents
- opencode
- crush
- agent-harness
- mcp
- benchmark
- performance
- self-hosting
- claude-code
date: '2027-01-25T09:00:00+01:00'
draft: false
slug: un-chat-nest-pas-un-champ-texte-dopencode-a-crush
translationKey: chat-harness-opencode-crush
cover: cover.jpg
showHero: true
keyfigure: 'Le même chat, 890 Mo avec OpenCode, 146 Mo avec Crush'
description: "Je voulais un chat dans ai-running-coach, mon app de coach de course à pied, alors j'y ai branché OpenCode, l'agent de code que j'utilisais déjà. Ça marchait, et je n'ai jamais demandé ce que ça coûtait à faire tourner. Puis un serveur de la maison s'est figé. J'ai mesuré six harnesses d'agent avec le même modèle, les mêmes outils et les mêmes fichiers : celui que j'avais pris par habitude demande six fois la mémoire du plus léger. Ce qu'il y a vraiment derrière un chat, les chiffres, pourquoi Crush, et ce que j'aurais dû demander en septembre."
summary: "Derrière un chat qui sait lire des fichiers, appeler des outils et demander une autorisation, il y a un agent complet. J'avais pris OpenCode parce que je le connaissais, et personne n'a discuté l'idée, moi compris. Six harnesses mesurés côte à côte (Crush, Goose, Codex, pi, OpenCode 1.18 et 2), avec un faux modèle puis un vrai : mémoire, processeur, temps et tokens. Avec le serveur qui s'est figé, le premier démarrage de deux minutes trouvé par accident, et les raisons de choisir Crush autres que la RAM."
projects:
- ai-running-coach
---

« Ajoute un chat à l'app. » On dirait le travail d'un après-midi : un champ texte, une clé d'API, et la réponse s'affiche mot après mot.

En octobre, j'en ai ajouté un à [ai-running-coach](https://github.com/mmornati/ai-running-coach), mon coach de course à pied open source ([je l'ai présenté ici](/fr/ai-running-coach-cinq-jours-apres-chat-materiel-carte-videos/)). Pour le faire tourner, j'ai pris un outil que j'utilisais déjà pour coder et que j'aimais bien : OpenCode. Ça marchait. Je suis passé à autre chose.

Fin décembre, un petit serveur de la maison s'est figé. En cherchant pourquoi, je me suis rendu compte que je n'avais jamais posé une question très simple : **combien ce chat coûte-t-il à faire tourner ?**

Cet article parle de cette question : ce qu'il y a derrière un chat, six outils mesurés côte à côte, pourquoi j'ai choisi Crush, et ce que j'en retiens.

## 1. Ce qu'il y a derrière le champ texte

Si le chat doit seulement répondre à des questions, l'après-midi suffit. Mon coach doit en faire plus. Quand j'écris « j'ai mal dormi, on fait quoi de la séance d'aujourd'hui ? », il lit mon plan, demande ma nuit à Garmin, applique les règles d'une skill « point du matin », propose de déplacer la séance, et attend mon accord avant d'écrire quoi que ce soit.

```mermaid
flowchart LR
    U["Champ texte"] <--> H["<b>Le harness</b><br/>boucle d'agent · skills<br/>permissions · approbations<br/>sessions · streaming · coût"]
    H <--> M["Fournisseur de modèles"]
    H <--> T["Outils MCP"]
    H <--> F["Fichiers"]
```

La boîte du milieu, c'est ce qu'on appelle maintenant un **harness**. Il appelle le modèle, exécute les outils que le modèle demande, renvoie les résultats, et recommence jusqu'à obtenir une réponse. Autour de cette boucle, il doit :

- trouver les bonnes **skills** et les charger au bon moment ;
- démarrer les **serveurs MCP** et les garder en vie ;
- **s'arrêter** avant une action dangereuse et attendre un humain ;
- garder la **conversation**, et la raccourcir quand elle devient trop longue ;
- afficher la réponse **au fil de l'eau**, compter le **coût**, et survivre à un fournisseur qui ne répond plus ;
- parler à **plusieurs fournisseurs**, parce que je veux pouvoir changer de modèle.

Rien de tout ça ne se voit dans l'interface. C'est pourtant l'essentiel du travail.

## 2. Pourquoi OpenCode

Je ne voulais pas écrire cette partie. J'avais déjà un outil qui faisait tout : [OpenCode](https://opencode.ai). Je l'utilisais pour coder, il parle à presque tous les fournisseurs, et il a un [mode serveur avec une API HTTP](https://opencode.ai/docs/server/). Mon projet avait déjà ses agents et ses skills au bon format. Un petit adaptateur au milieu, et le chat était là.

Je suis allé relire le plan que j'avais écrit avec Claude fin septembre. OpenCode y est l'option recommandée. Il y a même une liste « à vérifier » : l'API exacte, les skills, les sous-agents, les tokens, le coût d'une conversation.

**La mémoire n'est pas dans la liste.** Le processeur non plus. Claude n'en a pas parlé, et je n'ai pas demandé.

## 3. Le soir où le serveur s'est figé

Le 29 décembre, je travaillais sur le chat avec Claude Code : on testait de nouveaux modèles sur le petit serveur de la maison qui l'héberge. Dans mon outil d'observabilité, la mémoire du conteneur du chat ressemblait à ça :

| Heure | Mémoire du conteneur du chat |
| --- | ---: |
| Avant | 30 Mo |
| 21 h 57 | 2,1 Go |
| Un peu plus tard | 5,2 Go |
| 22 h 01 | 5,8 Go |

Puis la machine n'a plus répondu.

Je préfère être précis, parce que « OpenCode a mangé 6 Go » ferait un beau titre et serait faux. **La cause directe, c'est notre script de test** : il démarrait des serveurs OpenCode et les laissait ouverts, l'un après l'autre, dans un conteneur sans limite de mémoire. C'est un défaut du test et une erreur dans ma configuration.

Mais une pile de serveurs oubliés n'est un problème que si chacun est lourd. J'en ai donc regardé un seul. Après un vrai échange dans le chat, le conteneur tenait **1 025 Mo**. Pour un utilisateur, avec une conversation, à propos d'une sortie.

Je ne suis pas le seul. Le dépôt d'OpenCode a un ticket intitulé [« eating 70gb of memory? »](https://github.com/anomalyco/opencode/issues/5363), fermé depuis, où une autre personne signale 5 Go dans un conteneur Docker. Il parle de longues sessions de code sur une machine de développement, ce qui n'est pas mon cas. Il m'a quand même confirmé que la question méritait d'être posée.

## 4. Construire ou choisir ?

En 2026, la réponse tentante est « je vais faire écrire ma propre boucle ». Une boucle simple fait une centaine de lignes, et Claude l'écrit en quelques minutes.

Ensuite viennent les skills, le MCP, les approbations, les sessions, le résumé du contexte, les nouvelles tentatives, et les différences de chaque fournisseur. Puis la maintenance, chaque fois que l'un d'eux change. Mon plan de septembre avait déjà écarté cette option en deux mots, « high maintenance », et sur ce point il avait raison. J'aurais refait, en moins bien, ce que plusieurs équipes font à plein temps.

J'ai donc cherché un harness plus léger, qu'un autre programme peut piloter :

| Outil | Écrit en | Comment une app le pilote |
| --- | --- | --- |
| [Crush](https://github.com/charmbracelet/crush) | Go | Serveur HTTP et événements (expérimental) |
| [Goose](https://github.com/aaif-goose/goose) | Rust | ACP, par l'entrée et la sortie standard |
| [Codex](https://github.com/openai/codex) | Rust | `app-server`, par l'entrée et la sortie standard |
| pi | TypeScript | RPC, par l'entrée et la sortie standard |
| OpenCode 2 | TypeScript | Serveur HTTP et événements |
| OpenCode 1.18, la version que j'utilisais | TypeScript | Serveur HTTP et événements |

## 5. Les mesures

J'ai lancé chaque outil dans un conteneur Linux jetable sur mon Mac (M4), limité à 2 processeurs et 3 Go. La mémoire est celle de tous les processus de l'outil, serveur MCP compris, relevée dix fois par seconde.

### Même charge, faux modèle

Un vrai modèle ne répond jamais deux fois pareil, ce qui est gênant pour comparer des outils. La première série utilise donc un **faux modèle** qui demande toujours le même travail : 3 conversations de 3 messages, 20 lectures de fichiers par message, 40 faux outils MCP déclarés, pas de réseau. Trois passages par outil.

![Mémoire au pic de six harnesses d'agent sous la même charge : Crush 146 Mo, Goose 208, Codex 210, pi 245, OpenCode 2 639, OpenCode 1.18 891](/images/chat-harness-opencode-crush/peak-fr.png)

| Outil | Au démarrage (Mo) | **Au pic (Mo)** | 10 s après la fin (Mo) | Temps processeur |
| --- | ---: | ---: | ---: | ---: |
| **Crush 1.2.1** | 62-63 | **137-146** | 136-142 | 3,4-3,7 s |
| Goose 1.64.0 | 38 | 196-208 | 196-208 | 30-33 s |
| Codex 0.180.0 | 77-78 | 206-210 | 194-198 | 3,2-4,4 s |
| pi 1.12.0 | 95 | 234-245 | 124-128 | 3,5-4,0 s |
| OpenCode 2.7.0 | 138 | 600-639 | 375-422 | 10,7-11,3 s |
| OpenCode 1.18.35 | 318-320 | **881-891** | 699-798 | 33-36 s |

OpenCode 1.18 prend **six fois** la mémoire de Crush et environ dix fois son temps processeur. Avant le premier mot, il occupe déjà deux fois ce que Crush demande à son maximum.

J'avais fait une comparaison du même genre sur le serveur de la maison, un Intel N100 : 830 à 838 Mo pour OpenCode, 148 à 151 Mo pour Crush. Autre processeur, même résultat.

### Vrai modèle, petit travail

Un faux modèle ne dit rien des réponses. J'ai donc fait une deuxième série avec un vrai, Claude Haiku 5.5, sur un petit projet inventé : lire le plan et noter la séance de jeudi, faire le point du matin (une skill, un outil MCP), puis écrire un résumé. Trois passages par outil. **Tous se sont terminés avec le bon verdict.**

| Outil | Pic (Mo) | Temps pour les 3 messages | Tokens en entrée |
| --- | ---: | ---: | ---: |
| **Crush** | **101-104** | **7,4-8,5 s** | 89 000 |
| pi | 130-131 | 9,4-9,9 s | **39 000** |
| Goose | 223-224 | 8,7-9,8 s | 66 000 |
| OpenCode 2 | 326-332 | 9,5-11,2 s | 93 000 |
| OpenCode 1.18 | 590-594 | 10,5-11,4 s | 109 000-121 000 |

Codex manque ici parce qu'il parle une autre API, que mon relais de test ne proposait pas. La ligne OpenCode 1.18 montre l'outil dans son état normal, une fois passé son premier démarrage. Ce détail compte, vous allez voir.

### Le message de deux minutes

À mon premier essai avec le vrai modèle, OpenCode 1.18 semblait bloqué. Un message a pris **125 secondes**, trois fois sur trois. Le processus occupait un cœur entier, ne répondait plus aux requêtes HTTP, et montait entre 1,1 et 1,6 Go.

J'ai soupçonné mon faux serveur MCP, puis la skill. Ce n'était ni l'un ni l'autre. À son premier démarrage avec un dossier de configuration vide, OpenCode 1.18 installe des paquets npm en arrière-plan, **dans le processus du serveur**. Ma première série n'avait pas de réseau, donc ça n'y était jamais arrivé. Au deuxième démarrage, tout redevient normal.

Ça n'arrive qu'une fois par dossier neuf. Mais dans un conteneur, un dossier qui n'est pas dans un volume redevient neuf chaque fois que le conteneur est recréé. Je n'ai pas montré que mon installation l'avait subi. Ça vaut la peine de vérifier la vôtre.

### Ce que ces chiffres ne disent pas

- **Les charges sont proches, pas identiques.** Goose et Codex lisent les fichiers par le shell et raccourcissent les longues sorties : ils ont donc transporté moins de texte. Goose a aussi fait 30 lectures par message au lieu de 20, à cause de la façon dont mon faux modèle compte, ce qui pèse sur son temps processeur.
- **Goose démarre un serveur MCP par conversation** et le garde. Après dix conversations, il atteignait 402 Mo, contre 149 pour Crush. Il y a [un ticket ouvert](https://github.com/aaif-goose/goose/issues/14593) à ce sujet.
- **OpenCode 2 est nettement plus léger que la 1.18.** Si vous utilisez OpenCode, c'est une raison de plus de regarder la nouvelle version. Mon adaptateur, lui, était écrit pour l'ancienne API.
- **D'autres trouvent d'autres valeurs.** [Un banc publié par l'auteur de jcode](https://botmonster.com/coding/jcode-ram-usage-coding-agent-benchmark/), un outil concurrent, donne 372 Mo pour une session OpenCode et 3,2 Go pour dix, contre 140 et 335 Mo pour Codex. Les valeurs absolues dépendent de la méthode. Codex et pi y sont aussi plus légers qu'OpenCode. Je n'ai trouvé aucun chiffre public pour Crush.

## 6. Pourquoi Crush, et pas seulement pour sa mémoire

Regardez encore le tableau : Crush est premier, mais Goose, Codex et pi auraient tous réglé mon problème. **La mémoire élimine OpenCode 1.18. Elle ne suffit pas à choisir Crush.**

Ce qui a décidé :

- **Il se pilote en HTTP, avec des événements**, comme OpenCode. Mon adaptateur a gardé la même forme.
- **Un seul serveur MCP par projet**, partagé par toutes les conversations.
- **Je peux placer mes propres règles devant chaque appel d'outil.** Crush lance un hook avant chacun. Le mien interroge les règles du chat, puis l'athlète si besoin, et bloque l'appel si quelque chose casse.
- **La qualité est comparable.** Sur mes 16 vérifications avec DeepSeek v4.1 Flash, Crush en a réussi 15 et OpenCode 14. À travers le chat complet, avec toutes ses règles, Crush en a réussi 13, et la plupart des échecs que j'ai regardés venaient du test lui-même. Je ne désignerais pas de vainqueur.

Et ce que ça coûte :

- **Sans ce hook, il n'est pas sûr pour cet usage.** Dans le mode dont une app a besoin, quand personne n'est devant un terminal, Crush a lu un fichier `.env` sans demander. Avec le hook, les 11 actions interdites que j'ai essayées ont toutes été bloquées.
- **Le hook avait un trou, lui aussi.** Crush est écrit en Go, qui ignore les majuscules dans les clés JSON. Un appel contenant à la fois `command` et `COMMAND` pouvait montrer une commande à mes règles et exécuter l'autre. Nous l'avons reproduit, puis corrigé : tout appel ambigu est maintenant refusé.
- **Son mode serveur est encore marqué expérimental.** Je fixe la version.
- **Pas de sous-agents personnalisés.** Le coach lit la fiche du spécialiste et joue le rôle lui-même.
- **La licence est FSL-1.1-MIT** : le code source est disponible, et chaque version passe en MIT au bout de deux ans. Ce n'est pas de l'open source au sens strict.
- **pi envoie moins de la moitié des tokens.** Si votre facture compte plus que votre RAM, regardez pi en premier. Je n'ai testé ni sa sécurité ni sa qualité, donc je ne peux pas le recommander, mais c'est un candidat sérieux.

## 7. Ce qui a changé dans ai-running-coach

- **Crush est un backend du chat**, une ligne dans la configuration, à côté d'OpenCode et de Claude. Pour revenir en arrière, c'est la même ligne.
- **Une image Docker par backend.** La première image embarquait tout. Maintenant, vous prenez celle de Crush ou celle d'OpenCode, et rien d'autre ne vient avec.
- **Le conteneur a une limite de mémoire**, sans swap. Il n'y en avait pas. Si quelque chose déraille à nouveau, c'est le chat qui s'arrête, et le serveur reste debout. La valeur par défaut est 2 Go, parce qu'OpenCode a besoin de place ; **512 Mo suffisent à Crush** pour un athlète.
- **OpenCode s'arrête après 10 minutes de silence** et revient au message suivant, dans la même conversation. Le conteneur passe de 1 025 Mo à 240. Ça aide entre deux échanges, pas pendant.

Avec Crush, le conteneur entier (le service de chat, le harness et le vrai serveur Garmin) a été mesuré à 248 Mo : le même chat, avec un quart de la mémoire.

Si vous avez un gros serveur, ça vous est peut-être égal, et vous avez raison. Sur une petite machine qui partage sa mémoire avec tout le reste de la maison, 750 Mo, ce sont plusieurs autres services.

## 8. Ce que j'en retiens

**OpenCode n'est pas un mauvais outil.** Sur mon portable, avec une session ouverte devant moi, je n'ai jamais remarqué son poids. Il est fait pour ça. Je l'ai sorti de sa place, je l'ai mis derrière une page web sur un petit serveur, et je me suis étonné qu'il se comporte comme un outil de bureau.

L'erreur est la mienne, et elle est très ordinaire. J'ai eu une idée : « je connais OpenCode, il a une API, on n'a qu'à le prendre ». Elle était simple, elle était raisonnable, et **personne ne l'a discutée**. Elle est passée dans un plan, le plan dans du code, et le code en production.

L'IA rend ça plus facile, pas plus difficile. Avant, deux semaines d'intégration laissaient à quelqu'un le temps de demander « au fait, ça prend combien ? ». Maintenant, l'idée marche le jour même, et ce qui marche est difficile à remettre en question. Claude a construit ce que je demandais, et l'a bien construit. Il a listé ce qui pouvait empêcher l'intégration de marcher. Il ne m'a pas dit que le choix lui-même méritait une mesure, et c'était à moi de le dire.

La bonne nouvelle, c'est que la même IA rend la mesure presque gratuite. Un faux modèle, six outils, des conteneurs jetables : je n'aurais jamais passé une semaine là-dessus pour un projet perso. Avec Claude Code, ça a pris quelques heures, et j'aurais pu le faire en septembre.

J'ajoute donc maintenant une ligne à chaque plan, avant la première ligne de code : **combien ça coûte à faire tourner, et à quoi l'a-t-on comparé ?** Si la réponse est « à rien, mais je connais bien cet outil », l'idée n'est pas forcément mauvaise. Elle n'est simplement pas encore validée.

## Comment cet article a été fait

L'incident, la comparaison et le nouveau backend viennent de mes sessions de travail avec Claude Code fin décembre. Le banc d'essai a été écrit et lancé avec lui le 30 décembre, avec les versions indiquées dans les tableaux. Les chiffres sont ceux que les scripts ont enregistrés, y compris ceux qui ne m'arrangent pas. J'ai donné l'idée et les conclusions, Claude a écrit un premier jet en trois langues, et je l'ai relu.

## Sources

- ai-running-coach : [dépôt](https://github.com/mmornati/ai-running-coach), [documentation du chat](https://mmornati.github.io/ai-running-coach/dashboard/chat/)
- [Crush](https://github.com/charmbracelet/crush) et son [mode serveur](https://crush.charm.land/server)
- [Serveur OpenCode](https://opencode.ai/docs/server/) et [SDK](https://opencode.ai/docs/sdk/)
- OpenCode, [ticket 5363](https://github.com/anomalyco/opencode/issues/5363) sur la mémoire
- Goose, [ticket 14593](https://github.com/aaif-goose/goose/issues/14593) sur les serveurs MCP par conversation
- [Le banc mémoire de jcode](https://botmonster.com/coding/jcode-ram-usage-coding-agent-benchmark/) (août 2026)
