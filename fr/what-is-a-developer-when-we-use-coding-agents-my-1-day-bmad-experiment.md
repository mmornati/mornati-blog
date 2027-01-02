---
title: "Qu'est-ce qu'un développeur quand on utilise des agents de développement ? Mon expérience BMAD d'une journée"
url: https://blog.mornati.net/fr/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/
author: Marco Mornati
date: 2026-03-14
language: fr
description: "Écrire du code, est-ce fini ? Une journée d'expérience avec la méthode BMAD : pourquoi l'avenir est au superviseur d'agents et pourquoi l'architecture est la seule stack qui compte."
tags: ["ai","development","developer","ai-coding-agent"]
translations:
  en: https://blog.mornati.net/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment.md
  it: https://blog.mornati.net/it/cose-uno-sviluppatore-quando-si-usano-gli-agenti-di-coding-un-giorno-con-bmad.md
---

# Qu'est-ce qu'un développeur quand on utilise des agents de développement ? Mon expérience BMAD d'une journée

J'ai passé la majeure partie de l'année dernière à faire du "vibecoding" avec l'IA. Côté code, les résultats ont été plutôt bons, mais récemment, j'ai cherché à améliorer le début du parcours : comment passer sans accroc d'une idée brute à un projet strictement défini, "prêt à développer", qui fait *exactement* ce que je veux.

Pour tester cela, j'ai décidé de consacrer une journée entière à vraiment explorer la **méthode BMAD** (qui signifie *Breakthrough Method for Agile AI-Driven Development*). Si vous ne la connaissez pas, BMAD est un framework open-source qui applique la discipline Agile au développement avec l'IA. Au lieu de traiter l'IA comme un simple outil d'autocomplétion chaotique, BMAD vous force à interagir avec des "personas" IA spécialisées (comme un Analyste, un Product Manager et un Architecte). Il vous fait produire des documents stricts et versionnés, comme un PRD et une architecture technique, *avant* d'écrire la moindre ligne de code.

Je l'avais utilisée quelques fois auparavant et l'avais trouvée un peu longue, mais cette fois, je lui ai donné le temps qu'elle méritait. L'objectif ? Faire passer une idée brute par toutes les phases de conception avec ces agents IA, jusqu'au moment de coder. Voici comment ça s'est passé, et plus important encore, ce que cela m'a appris sur l'avenir de nos métiers.

## Le chemin de l'idée au MVP

![Le workflow BMAD : de l'idée aux agents analyste, product manager et architecte, puis aux agents de développement](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714978/blog/blog/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/00-98800595-ad89-403a-9e15-ec74bdbc0497.webp.webp)

En utilisant la méthode BMAD, j'ai fait passer mon idée de test à travers cinq phases distinctes :

* **1. L'étude de marché :** Soyons honnêtes, la plupart de nos idées "de génie" ont déjà été réalisées par quelqu'un d'autre ! L'agent Analyste vous guide à travers une analyse de marché complète, en rassemblant des données et des résultats. C'est un premier retour à la réalité, pour voir si le projet vaut vraiment la peine d'être poursuivi.

* **2. L'Analyste (construire le PRD) :** C'est ici que vous construisez le document d'exigences produit (PRD), et c'est là que j'ai passé *beaucoup* de temps. La méthode vous pousse dans différentes directions, pose des questions sans relâche et s'adapte à vos réponses. C'était fascinant parce que mon idée s'est réellement renforcée tout au long du processus. Pas à pas, l'IA m'a aidé à ajouter de nouvelles fonctionnalités pour améliorer le cœur du produit.

* **3. Epics et user stories :** Une fois le PRD verrouillé, l'agent Product Manager entre en scène pour définir les epics et les user stories pour le MVP. L'agent continue de guider et de poser des questions, mais vous avez le contrôle total pour adapter ses propositions.

* **4. L'Architecte technique :** C'est là que les choses sérieuses commencent. Vous passez des exigences fonctionnelles/non-fonctionnelles aux techniques. L'agent Architecte propose des stacks et des directions d'architecture en fonction des exigences de SLA. Vous le guidez ensuite vers votre solution préférée : identifier les composants, frameworks, versions spécifiques et stratégies de déploiement.

* **5. L'UX :** Comme mon application avait un frontend, je suis entré dans la phase de design. L'agent a généré des fichiers Markdown décrivant les styles de page et a même produit des pages HTML d'exemple pour visualiser le résultat.

À ce stade, vous demandez à l'agent un contrôle de préparation (*readiness check*). Il passe tout en revue, corrige quelques problèmes persistants, et boom : la première étape de votre projet est terminée.

## Briser l'"esthétique IA" avec Stitch

Il y a une réalité frustrante dans le vibe coding : si vous ne donnez pas à l'IA des prompts hautement spécifiques, elle retombe toujours sur le même thème. Toutes les applications générées par IA finissent par se ressembler étrangement.

Pour corriger cela, j'ai passé du temps à utiliser un autre outil pour l'UX. Comme j'ai un abonnement Google AI, j'ai essayé **Stitch**. Honnêtement, c'était assez impressionnant.

J'ai pris les fichiers Markdown générés à l'étape précédente (décrivant le projet et les pages) et demandé au LLM de dessiner les différentes pages. Stitch agit presque comme un Figma dopé à l'IA. Vous pouvez ajuster manuellement le texte, les positions et les images, ou simplement demander à l'IA de les modifier pour vous.

![Le canevas de Stitch avec les documents du projet et les écrans générés](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861427/blog/blog/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/01-54453557-eacf-4b3d-b663-35c39b56ae9f.png.png)

**Une petite astuce sur les outils :** Pour tout ce processus de découverte et de design, j'ai utilisé uniquement `gemini-cli` (inclus lui aussi dans mon abonnement). Parce qu'il utilise un quota différent, cela m'a permis d'économiser tous mes tokens dans `antigravity` pour le gros du travail : la phase de développement.

Une fois le design terminé, les étapes suivantes sont standard : donner aux agents développeurs les informations produit et l'architecture, leur demander de générer des stories techniques très détaillées et "implémentables par l'IA", et laisser les agents coder et tester.

## Alors... les développeurs sont-ils remplacés ?

Passer par ce processus m'a fait réfléchir profondément à la place actuelle du "développeur".

En ce moment, n'importe qui avec une solide idée et suffisamment de connaissances métier pour tenir tête à une IA peut faire presque toute la première partie de ce processus... **sauf pour l'architecture technique.** Quand l'IA propose une architecture, elle pose des questions techniques pour avancer. Elle demande des conseils sur le déploiement, les goulots d'étranglement de performance, les flux de données et les choix de langage. **C'est ici que les compétences techniques sont encore absolument requises.** Les données récentes de l'industrie soutiennent fortement ce changement. Selon les rapports de fin 2025/début 2026 de cabinets comme Gartner et DX :

* **La génération de code s'est généralisée, mais ce n'est pas tout le travail :** ~93% des développeurs utilisent maintenant des assistants de codage IA. De plus, environ **27% de tout le code en production** est maintenant entièrement écrit par l'IA.

* **Le mythe du "développeur 10x" est mort :** l'IA accélère bien l'écriture du code d'environ 26% (soit ~3,6 heures gagnées par semaine), mais la vitesse de livraison globale de l'*organisation* n'a progressé que d'environ 8-10%. Pourquoi ? Parce que le goulot d'étranglement s'est simplement déplacé de l'*écriture* du code à la *revue* et à l'*architecture* des systèmes.

* **Le problème des 70% :** L'IA vous amène à 70% du chemin incroyablement vite. Mais franchir ces 30% finaux — corriger les cas limites, assurer la sécurité et lier les microservices complexes ensemble — nécessite une expertise humaine profonde. Il a d'ailleurs été montré que le code écrit par l'IA sans surveillance introduit 1,7 fois plus de défauts.

![Comment évolue le temps du développeur : de l'écriture du code avant l'IA à l'architecture, aux prompts et à la relecture aujourd'hui](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798714979/blog/blog/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/02-bc651568-36a0-4b96-aa6d-daee142bd23a.webp.webp)

Je ne suis plus sûr de vouloir appeler "développeur" quelqu'un qui ne tape pas de code. Peut-être que nous évoluons tous vers des "Software Engineers" au sens le plus vrai du terme. Ou peut-être avons-nous besoin d'un intitulé de poste complètement nouveau : **Agent Supervisor** ? (Gartner prédit effectivement que d'ici 2028, le rôle du développeur passera officiellement de l'*implémentation* à l'*orchestration* — donc nous y sommes déjà !).

### Le dilemme des juniors et des PM

Cette évolution soulève deux énormes questions pour le secteur :

1. **Qu'en est-il des Juniors ?** Comment quelqu'un qui ne connaît pas encore l'architecture peut-il devenir un "expert" Agent Supervisor ? Des études récentes ont montré une tendance inquiétante : les développeurs qui utilisent l'IA uniquement pour générer du code à leur place (sans le comprendre) obtiennent des résultats nettement *moins bons* aux tests de compréhension. S'ils ne tapent pas le code, comment apprennent-ils ? La réponse n'a pas changé : lire, casser des choses et être accompagné. Les gens doivent travailler ensemble et partager leurs expériences. L'IA ne remplace pas l'accompagnement des juniors par les seniors ; elle le rend plus essentiel que jamais.

2. **Qu'en est-il des rôles non-techniques ?** C'est la pilule la plus dure à avaler. Si un "Agent Supervisor" technique peut utiliser l'IA pour faire toute la découverte, l'étude de marché et l'analyse du PRD (comme je l'ai fait en une seule journée), quelle place reste-t-il aux Product Managers traditionnels ? Pourquoi les profils techniques ne prendraient-ils pas en charge la préparation du produit, pour passer aussitôt aux agents de développement ?

Le paysage change rapidement. Taper le code devient la partie facile. La vraie valeur est maintenant dans la vision, l'architecture, et la capacité à superviser avec assurance la machine qui la construit.
