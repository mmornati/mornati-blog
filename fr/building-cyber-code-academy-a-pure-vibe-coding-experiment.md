---
title: "Créer Cyber Code Academy : une expérience de \"vibe coding pur\""
url: https://blog.mornati.net/fr/building-cyber-code-academy-a-pure-vibe-coding-experiment/
author: Marco Mornati
date: 2025-12-28
language: fr
description: "Découvrez Cyber Code Academy : une plateforme ludique pour apprendre Python, pilotée par l'IA et développée avec du \"vibe coding pur\" pour s'amuser de manière interactive"
tags: ["ai","python","learning","vibe-coding"]
translations:
  en: https://blog.mornati.net/building-cyber-code-academy-a-pure-vibe-coding-experiment.md
  it: https://blog.mornati.net/it/creare-cyber-code-academy-un-esperimento-di-pure-vibe-coding.md
---

# Créer Cyber Code Academy : une expérience de "vibe coding pur"

Mon fils vient de commencer à apprendre Python à l'école ici en France. Python ! Quand j'avais son âge, on codait en Basic, puis en Pascal. Les temps ont changé, et la façon dont les enfants apprennent à coder aussi.

Cela m'a fait réfléchir : et si je construisais quelque chose qui pourrait l'aider (ainsi que d'autres adolescents) à apprendre Python de manière amusante et interactive ? Quelque chose qui ressemble plus à un jeu qu'à des devoirs. Alors je l'ai fait.

## Ce que j'ai construit

J'ai créé **Cyber Code Academy** - une plateforme interactive d'apprentissage de Python où les élèves peuvent résoudre des défis, participer à des batailles en temps réel et apprendre en jouant. Elle propose :

* Plus de 100 défis Python, du niveau débutant au niveau expert
    
* Batailles compétitives en temps réel contre d'autres apprenants
    
* Génération de problèmes alimentée par l'IA
    
* Éditeur de code intégré avec exécution instantanée dans le navigateur
    
* Suivi de progression avec XP, niveaux et classements
    
* Badges de réussite et parcours d'apprentissage
    

**Stack technique :** Next.js 14, FastAPI, PostgreSQL, Redis, et Docker pour l'exécution isolée de code.

> **Mise à jour, décembre 2026 :** Cyber Code Academy n'est plus en ligne. Un an après cet article, j'ai demandé à [un modèle plus fort de relire toute l'app](https://blog.mornati.net/fr/un-an-apres-un-modele-plus-fort-relit-mon-app-vibe-codee/).

![Tableau de bord du joueur dans Cyber Code Academy : niveau 8, défis résolus, batailles gagnées et XP des sept derniers jours](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859962/blog/blog/building-cyber-code-academy-a-pure-vibe-coding-experiment/00-d763de7f-f883-4cf1-b9cd-7eb4d1ff7a8c.png.png)

## L'approche "vibe coding pur"

C'est là que cela devient intéressant. J'ai construit tout ce projet avec ce que j'appelle le "vibe coding pur" : travailler uniquement avec **Cursor** et **GitHub Copilot**. Pas de planification rigide, pas de longue documentation au préalable. Juste de l'élan, de l'intuition et de l'assistance IA.

Le résultat ? Une plateforme entièrement fonctionnelle qui est passée de l'idée à la production plus vite que je ne l'aurais jamais cru possible (5 jours). Les outils IA ne m'ont pas seulement aidé avec le code - ils ont accéléré chaque aspect du développement : choix de la stack et des libs, correction de bugs, tests, ...

Mais voici le plus intéressant : **même la documentation a été entièrement générée par l'IA**. Chaque page, chaque section, chaque explication - et oui, même les captures d'écran - ont été créées par l'IA.

![Le site de documentation généré, sur la page qui explique comment parcourir les défis](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859963/blog/blog/building-cyber-code-academy-a-pure-vibe-coding-experiment/01-ca0e0185-e4c1-4d35-bde2-362c6ef3bad5.png.png)

C'est une histoire complète de développement assisté par l'IA de bout en bout : code, documentation et visuels. Dans un prochain article, je détaillerai davantage le flux de travail réel et la méthodologie derrière cette approche (parce que soyons honnêtes, "vibe pur", ça sonne bien, mais il y a bel et bien une méthode derrière cette folie).

## Pour qui est-ce ?

Principalement, je l'ai construit pour les adolescents comme mon fils qui apprennent Python à l'école. Mais honnêtement ? C'est pour tous ceux qui veulent apprendre ou pratiquer Python. C'est complètement gratuit, sans conditions.

C'est conçu comme un simple "jeu" pour apprendre le code de manière interactive. Aucune donnée personnelle collectée - juste un nom d'utilisateur (et qui s'en soucie, n'est-ce pas ? :P). Le but est uniquement d'apprendre en s'amusant.

Pourquoi Python ? Parce que c'est ce que les écoles françaises enseignent maintenant. Je ne sais pas pourquoi ce choix, mais c'est ainsi. Va pour Python !

## Une expérience de sécurité

L'une des choses les plus fascinantes que j'ai remarquées pendant le développement : **la sécurité semblait être gérée automatiquement même quand je ne l'avais pas explicitement spécifiée**. Les outils IA, combinés aux frameworks modernes et aux meilleures pratiques, implémentaient naturellement des mesures de sécurité auxquelles je n'avais pas consciemment pensé.

Cela m'a rendu curieux. Donc voici une invitation ouverte aux développeurs compétents et aux chercheurs en sécurité : **essayez de la pirater**. Sérieusement. Donnez le meilleur de vous-même, puis dites-moi :

* Comment vous l'avez fait
    
* Ce qui s'est passé
    
* Ce que vous avez trouvé
    

J'aimerais vraiment comprendre comment la sécurité a émergé toute seule dans cette approche "vibe pur". C'est une occasion d'apprendre pour nous tous.

## Et ensuite ?

Le code existe sur GitHub, mais je ne l'ai pas encore publié. Je veux d'abord le nettoyer, le rendre plus présentable. Mais s'il y a de l'intérêt, je suis heureux de le partager. Vos retours sont aussi les bienvenus.

L'idée est d'en faire un projet communautaire : un outil d'apprentissage, construit avec l'assistance IA moderne, et ouvert aux améliorations.

## Essayez-le

La plateforme est restée ouverte à tous pendant un an, pour les adolescents qui apprennent Python, les développeurs qui veulent pratiquer et les curieux de ce que le "vibe coding pur" peut produire. Elle a été arrêtée en décembre 2026. Merci à tous ceux qui l'ont essayée, et aux hackers compétents que j'ai mentionnés plus tôt. 😉

---

*P.S. - Si les détails techniques et la façon de travailler derrière ce "vibe coding pur" vous intéressent, restez à l'écoute. Je partagerai bientôt un article plus détaillé sur la méthodologie.*
