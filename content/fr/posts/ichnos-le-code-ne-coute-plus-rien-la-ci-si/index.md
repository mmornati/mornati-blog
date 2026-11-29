---
title: "Le code ne coûte plus rien, la CI si : Ichnos suit les empreintes de vos tests"
categories:
- ai-coding-agents
tags:
- ai
- claude-code
- ci-cd
- github-actions
- testing
- ebpf
- open-source
- software-engineering
date: '2026-11-29T20:00:00.000000+00:00'
draft: false
slug: ichnos-le-code-ne-coute-plus-rien-la-ci-si
translationKey: ichnos-release
cover: cover.jpg
showHero: true
description: Avec les agents de code, écrire le code n'est plus l'étape lente de la livraison. Le temps se déplace vers ce qui vient après, la relecture et la CI. Graft était mon expérience sur la relecture ; Ichnos, publié aujourd'hui en v0.1.0, est celle sur la CI. Il saute le travail dont les entrées n'ont pas changé, sans filtre de chemins à écrire à la main, en observant quels fichiers chaque commande lit vraiment. Comment il fonctionne, ce que j'ai mesuré sur mes propres dépôts (8 126 sauts audités, aucun faux), et ce qui reste expérimental.
summary: Les agents écrivent du code vite, alors l'attente se déplace vers la relecture et la CI. Ichnos (ἴχνος, l'empreinte) est mon expérience open source côté CI. Il trace ce qu'une commande lit avec strace ou eBPF, garde cette empreinte à côté du résultat réussi, et saute la commande tant que rien n'y change. Le mode le plus sûr, qui demande à GitHub si la pull request a déjà réussi sur les mêmes fichiers, est en service sur quatre de mes dépôts. Les études sur où part le temps de livraison, comment fonctionne le traçage, les mesures, la vidéo et les limites.
keyfigure: 'La CI sur main après un merge : 6,0 min → 17 s'
projects:
- ai-running-coach
- ichnos
- leanproxy-mcp
---

Il y a quelques semaines, j'ai publié [Graft](/fr/pas-besoin-de-scion-graft-relecture-des-pull-requests-dagents/), une couche de relecture pour les pull requests écrites par des agents. L'idée de départ était simple : quand un agent écrit le code en dix minutes, la partie lente du travail n'est plus l'écriture. C'est tout ce qui vient après. Quelqu'un doit comprendre le changement, et quelque chose doit vérifier qu'il fonctionne.

Graft était mon expérience sur la première moitié, la relecture. Cet article parle de la seconde : **l'intégration continue**. Le projet s'appelle **[Ichnos](https://github.com/mmornati/ichnos)**, et sa première version, [v0.1.0](https://github.com/mmornati/ichnos/releases/tag/v0.1.0), est sortie aujourd'hui avec un [site](https://mmornati.github.io/ichnos/), une documentation et une vidéo commentée.

{{< alert "circle-info" >}}
**Ichnos est un prototype tout jeune.** Son mode le plus sûr tourne aujourd'hui sur quatre de mes dépôts. Son mode le plus ambitieux, qui trace chaque test, est correct sur un vrai projet mais ne fait pas encore gagner du temps partout. Tous les chiffres ci-dessous viennent de mes propres dépôts publics : aucun autre projet ne l'a utilisé pour l'instant.
{{< /alert >}}

## D'abord, le nom (oui, encore du grec)

Après [Horae](/fr/projects/horae/), [Angelia](/fr/projects/angelia/) et [Paeon](/fr/paeon-un-collegue-d-astreinte-pour-mon-serveur-maison/), vous connaissez la chanson. Un peu de culture n'a jamais fait de mal à personne.

**Ichnos** (ἴχνος) veut dire **trace, empreinte** : la marque qu'un pied laisse au sol. Le mot vit encore dans l'*ichnologie*, la science des traces fossiles, qui étudie les dinosaures à partir de leurs empreintes plutôt que de leurs os.

La plus belle histoire d'empreintes de la mythologie grecque se trouve dans l'*Hymne homérique à Hermès*. Le jour de sa naissance, le petit Hermès vole cinquante vaches à son frère Apollon. Pour brouiller les pistes, il fait marcher le troupeau à reculons et s'attache des branches sous les pieds. Apollon suit quand même ces drôles d'empreintes, trouve le voleur dans son berceau, et toute l'affaire finit devant Zeus. Sophocle en a plus tard tiré un drame satyrique, les *Ichneutes*, « les Pisteurs », où un chœur de satyres cherche les vaches en suivant leurs traces.

C'est le travail de ce projet : **lire les traces qu'une commande laisse derrière elle**, et en déduire si elle a vraiment besoin de tourner à nouveau. Aucun dieu là-dedans, juste beaucoup d'appels `openat`.

## 1. Où part le temps quand le code ne coûte plus rien

J'en ai l'impression sur mes propres projets, mais une impression n'est pas une mesure. Alors j'ai cherché des chiffres. Ils racontent tous la même histoire : **les agents font plus de changements, des changements plus gros, et le temps se déplace vers ce qui vient après le code.**

**Plus de changements que jamais.** L'[Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) de GitHub (octobre 2026) compte **1,3 milliard de pull requests fusionnées** en un an, plus de trois fois plus que deux ans plus tôt. En septembre, **plus de 40 % des pull requests ont été lancées avec un agent**, contre 17 % en mars. Et **GitHub Actions a exécuté 1 440 jobs par seconde**, 124 millions par jour, plus de trois fois plus que l'année précédente.

**La relecture est la nouvelle file d'attente.** Faros AI l'a mesuré deux fois, sur la télémétrie de milliers d'équipes. En [2025](https://www.faros.ai/blog/ai-productivity-paradox-report-2025), les équipes qui utilisent beaucoup l'IA fusionnaient **98 % de pull requests en plus**, chacune **154 % plus grosse**, et le temps de relecture augmentait de **91 %**. Dans l'[édition 2026](https://www.faros.ai/blog/ai-acceleration-whiplash-takeaways) (22 000 développeurs), le temps médian qu'une pull request passe en relecture a augmenté de **441 %**, et les pull requests fusionnées sans aucune relecture de 31 %. Les [benchmarks 2026 de LinearB](https://linearb.io/blog/engineering-benchmarks-report) (8,1 millions de pull requests) disent que les pull requests ouvertes par des agents attendent **5,3 fois plus longtemps** avant que quelqu'un les prenne en main.

**La CI paie aussi l'addition.** Le [2026 State of Software Delivery](https://circleci.com/blog/five-takeaways-2026-software-delivery-report) de CircleCI (28,7 millions de workflows) voit les exécutions quotidiennes de workflows augmenter de **59 % en un an**, le plus grand bond qu'ils aient jamais mesuré. Mais le taux de réussite sur la branche principale est tombé à **70,8 %**, le plus bas en cinq ans, et pour l'équipe médiane le débit sur les branches de fonctionnalité a augmenté de 15 % tandis que celui sur `main` a *baissé* de 7 %. Plus de code entre, moins en sort vert.

**Et à l'extrême, Anthropic.** Dans l'article qui a lancé Graft, [Anthropic explique](https://www.anthropic.com/engineering/redesigning-source-control) être passé d'environ 2 500 changements fusionnés par jour en mai 2026 à plus de 30 000 en septembre, avec **environ 25 millions de checkouts par jour pour la CI**. Leur réponse a notamment consisté à abandonner le verrou global de la file de merge et à tester après le merge.

Les rapports DORA de Google montrent la même tension sous un autre angle : en [2024](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report), plus d'IA allait avec une stabilité de livraison estimée à 7,2 % *de moins* ; en [2025](https://www.infoq.com/news/2025/09/dora-state-of-ai-in-dev-2025), le débit augmente mais l'instabilité « continue de croître ». L'IA, écrivent-ils, est un amplificateur.

Deux mises en garde sur ces sources. Faros, LinearB et CircleCI vendent des outils pour exactement ce problème : ils ont donc intérêt à le décrire. Et ce sont des corrélations, pas des expériences contrôlées. Mais elles vont dans le même sens, et ce sens correspond à ce que je vois sur mes dépôts : **l'agent écrit le changement en quelques minutes, puis le changement attend un humain et le pipeline.**

C'est pour ça que je mène deux expériences, une de chaque côté :

| Étape | Ce qui a ralenti avec les agents | Mon expérience |
|---|---|---|
| Écrire le code | rien, c'est la partie devenue rapide | |
| Relecture | plus de pull requests, plus grosses, pour les mêmes humains | [Graft](/fr/pas-besoin-de-scion-graft-relecture-des-pull-requests-dagents/) : lire une fiche d'intention vérifiée avant le diff |
| CI | plus d'exécutions, les mêmes tests relancés à chaque changement, un `main` rouge | **Ichnos** : ne pas lancer ce qui ne peut pas avoir changé |

## 2. Comment je travaille sur ces projets

Un mot sur la méthode, parce qu'elle compte plus que l'outil.

Graft, Paeon, Ichnos : tous ces projets sont **des expériences que je mène sur mes propres projets open source**. J'ai une quinzaine de dépôts publics, la plupart avec des agents qui ouvrent des pull requests tous les jours, et c'est mon banc d'essai. Une idée n'entre dans l'un d'eux qu'après avoir mesuré qu'elle en vaut la peine, et elle n'y reste que si elle tient sa promesse sur un vrai historique.

Le code d'Ichnos a été écrit avec Claude Code, en une seule longue session. Mais « un agent l'a écrit » ne garantit rien. La règle que je me donne est la même que pour un collègue humain : **je ne laisse rien sauter un test tant que je ne peux pas prouver qu'un saut n'est jamais faux.** L'essentiel du travail sur ce projet n'a donc pas été d'écrire l'outil, mais de le vérifier : rejouer de vrais merges, lancer quand même chaque test sauté, comparer les résultats. Cet audit a trouvé trois bugs que les tests unitaires avaient ratés. J'y reviens plus bas.

## 3. La question de départ

Tout est parti d'une question très concrète sur un de mes dépôts : *dans GitHub Actions, existe-t-il un moyen simple de savoir, pour chaque commit, quelles parties du workflow valent la peine d'être lancées ?*

La réponse habituelle, c'est un **filtre de chemins** : `paths:` dans le déclencheur, ou des actions comme `dorny/paths-filter`. « Lancer le job docker seulement si `Dockerfile`, `scripts/` ou `web/` a changé. » Ça marche le premier jour. Puis le projet vit : un test se met à lire un nouveau dossier de config, un script déménage, un template apparaît. Personne ne met à jour le filtre, parce que rien ne casse quand il est faux. Il arrête juste de lancer un test qu'il aurait dû lancer. **Un filtre de chemins est une carte des dépendances écrite à la main, et elle se périme en silence.**

Ma première idée a été de mettre un LLM devant le pipeline : lui donner le diff et le laisser décider quoi lancer. Je l'ai vite abandonnée. Ça coûte de l'argent à chaque commit, ce n'est pas déterministe, et surtout ce n'est pas le bon type d'outil : la question « de quels fichiers dépend ce test ? » a une réponse exacte. Pas besoin de la deviner, on peut l'**observer**.

En regardant mes dépôts, j'ai remarqué que l'information était déjà là, dispersée : une ligne `COPY` dans un Dockerfile, une liste de fichiers copiés dans le bac à sable d'un test, un `mkdocs.yml`. Chaque job déclare ou révèle déjà ses entrées quelque part. La CI ne les lit simplement jamais.

## 4. Comment fonctionne Ichnos

### Une seule règle

Tout repose sur une phrase :

> **Une commande qui a réussi n'est pas relancée tant que tout ce qu'elle a lu est inchangé.**

Il n'y a pas de carte à apprendre ni de diff à calculer. Quand une commande tourne, Ichnos observe quels fichiers elle touche. Si elle réussit, cet ensemble, l'**empreinte**, est stocké à côté du résultat. La fois suivante, avant de lancer la commande, Ichnos compare l'empreinte aux fichiers actuels. Rien n'a changé ? La commande est sautée. Quelque chose a changé ? Elle tourne, et la nouvelle exécution enregistre une nouvelle empreinte.

### Ce que contient une empreinte

Lire des fichiers ne suffit pas. Un test peut aussi dépendre du contenu d'un dossier, ou du fait qu'un fichier n'existe *pas*. Une empreinte contient donc quatre types d'entrées :

| Entrée | Enregistrée quand la commande... | Relancée quand... |
|---|---|---|
| `files` | lit ou exécute un fichier | son contenu change ou il disparaît |
| `exists` | regarde seulement un chemin (`stat`, `access`) | le chemin disparaît ou change de type |
| `listings` | liste un dossier | une entrée est ajoutée ou supprimée |
| `absent` | cherche un chemin qui n'existe pas | le chemin apparaît |

Les deux dernières sont les plus subtiles. Un test qui tourne sur « chaque skill de `skills/` » dépend de la liste des noms de ce dossier : ajouter une skill doit le relancer, même si aucun fichier existant n'a changé. Et Python, qui cherche un module à cinq endroits avant de le trouver, dépend des quatre endroits où il n'était *pas* : créez un fichier de ce nom plus tôt dans le chemin, et l'import change.

Les entrées sont comparées aux fichiers que git voit : les fichiers suivis, et les fichiers non suivis qui ne sont pas ignorés. Les fichiers ignorés sont traités comme des sorties de build, pas comme des entrées. Le contenu est comparé avec les propres hashs de blobs de git, si bien que vérifier les empreintes de 1 140 classes de tests prend 2 à 3 secondes.

### Pourquoi elle ne peut pas se périmer

C'est la partie que je préfère, et c'est pour ça qu'il n'y a pas de phase d'« apprentissage ». Une commande déterministe ne peut se mettre à dépendre d'un nouveau fichier **que si quelque chose qu'elle lit déjà change** : un nouvel import vient d'un fichier source modifié, une nouvelle clé de config d'une config modifiée. Cette modification est dans l'ancienne empreinte, donc la commande est relancée, et la nouvelle exécution enregistre la nouvelle empreinte. La vérification « rien n'a changé dans l'empreinte » garantit aussi que l'empreinte elle-même est toujours juste.

Dans la première version du plan, il y avait une étape séparée pour apprendre une carte des dépendances, rafraîchie chaque semaine. Je l'ai mesurée : au bout d'une semaine, la carte avait raté **395 vraies dépendances**. Mémoriser les résultats avec leur empreinte, au lieu d'entretenir une carte, a fait disparaître ce problème.

### Comment voir ce qu'une commande lit

On le demande au noyau. Chaque fois qu'un programme ouvre, liste ou cherche un fichier, il fait un appel système (`openat`, `getdents64`, `newfstatat`...). Ichnos enregistre ces appels, avec deux traceurs possibles :

| | eBPF (`bpftrace`) | `strace` |
|---|---|---|
| Demande | root, ou `sudo` sans mot de passe (les runners de GitHub l'ont) | rien |
| Comment | le noyau signale chaque appel à son retour ; rien n'est arrêté | arrête le processus à chaque appel |
| Coût sur les runners de GitHub | environ **1,3×** le temps d'exécution | **1,8× à 2×** |

Les deux produisent la même liste d'appels, lue avec les mêmes règles. Sans l'un ni l'autre, ou sur macOS, la commande tourne simplement et n'est jamais sautée.

```mermaid
flowchart TD
    A["ichnos run --id tests -- pytest"] --> B{"Résultat mémorisé<br/>pour cette commande ?"}
    B -- non --> R["Lancer sous le traceur<br/>(eBPF ou strace)"]
    B -- oui --> C{"L'empreinte tient toujours ?<br/>files · exists · listings · absent"}
    C -- oui --> S["Sauter : réussi sur les mêmes entrées"]
    C -- non --> R
    R --> D{"Réussi, et<br/>rien de douteux ?"}
    D -- oui --> M["Mémoriser le résultat<br/>avec son empreinte"]
    D -- non --> N["Le signaler, ne rien mémoriser<br/>(un échec ne permet jamais de sauter)"]
```

### Les pièges

Lire des appels système, c'est facile. Les transformer en une empreinte correcte, c'est là qu'est le travail. Quelques cas que j'ai dû traiter, presque tous trouvés sur de vrais dépôts :

- **Les copies ne sont pas des dépendances.** Une de mes suites de tests copie tout le dossier `scripts/` dans un bac à sable avant de lancer un installeur. Lu naïvement, chaque test dépend de chaque script : une médiane de **225 fichiers** par test. Ichnos suit les copies (`sendfile`, `copy_file_range`, et `cp`/`install`/`mv` par leur nom) et ne garde que les originaux des fichiers ensuite lus dans le bac à sable : **42 fichiers**. Une copie qu'il ne reconnaît pas compte comme une lecture, ce qui coûte en précision mais jamais en exactitude.
- **Le bytecode représente sa source.** Lire `__pycache__/x.cpython-312.pyc` veut dire dépendre de `x.py`.
- **Une exécution qui modifie un fichier qu'elle a lu n'est pas mémorisée.** Son résultat dépend de sa propre histoire.
- **Tout ce qui est douteux veut dire « lancer, mais ne pas mémoriser ».** Des événements perdus par le traceur, un chemin trop long, un descripteur de fichier inconnu : le test tourne et la raison est affichée.
- **io_uring, `chroot` et les programmes 32 bits** sont détectés avec eBPF et jamais mémorisés. Avec `strace`, ils passent inaperçus. Sur un vrai projet, eBPF a trouvé **3 classes de tests qui utilisent io_uring** que `strace` avait mémorisées sans voir ce qu'elles lisaient.

Certaines choses ne se tracent pas du tout : les versions des outils, l'image du runner, le réseau, l'horloge. Celles-là vont dans la clé avec `--key "$(python --version)"`, et une exécution planifiée avec `--no-skip` rattrape le reste.

### Où vit la mémoire

Les résultats doivent être partagés entre les exécutions de CI : la pull request lance les tests, `main` devrait pouvoir les réutiliser. Le cache d'Actions ne convient pas : un cache créé par une pull request n'est lisible que par cette même pull request, et les entrées sont évincées au bout de 7 jours.

Ichnos stocke donc sa mémoire **dans le dépôt git du projet lui-même**, sous une ref dédiée, `refs/ichnos/memo`. Aucune branche ni aucun tag n'y pointe, les clones ne la téléchargent pas, et c'est un seul commit sans parent, remplacé à chaque publication, donc le dépôt ne grossit pas. Committer la mémoire dans une branche était exclu : sur mon plus gros dépôt, c'est environ 8 Ko par classe de tests, et la plupart change chaque semaine.

Et puisque **celui qui peut écrire la mémoire peut faire sauter un test à la CI**, les enregistrements peuvent être signés avec un secret (`ICHNOS_SIGNING_KEY`) que les pull requests venant de forks ne peuvent pas lire. Les enregistrements non signés sont alors ignorés. Celle-là est sortie d'une revue de sécurité automatique pendant le développement, et elle avait raison.

## 5. Trois façons de l'utiliser, la plus sûre d'abord

En mesurant, je me suis rendu compte que le plus gros gain n'avait besoin d'aucun traçage. Ichnos propose donc trois modes.

**1. Demander à GitHub ce que la pull request a réussi.** Quand une pull request était à jour avec `main`, le push qui suit son merge a **exactement les mêmes fichiers** que le dernier commit de la pull request. Les tests sur `main` répètent une exécution qui vient de réussir. Ichnos pose trois questions à GitHub : ce commit est-il le merge d'une pull request, le dernier commit de cette pull request a-t-il le même arbre git, et les jobs nommés y ont-ils réussi ? Si oui, ils sont sautés. Rien n'est stocké, aucun accès en écriture n'est nécessaire, et le moindre doute ou la moindre erreur d'API lance tout.

```yaml
jobs:
  changes:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      actions: read        # the jobs of the pull request's run
      pull-requests: read  # which pull request this commit merged
    outputs:
      seen: ${{ steps.ichnos.outputs.seen == 'true' }}
    steps:
      - uses: actions/checkout@v7
        if: github.event_name == 'push'
      - id: ichnos
        if: github.event_name == 'push'
        uses: mmornati/ichnos@v0
        with:
          passed-in-pull-request: |
            test

  test:
    needs: changes
    if: needs.changes.outputs.seen != 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: make test
```

**2. Mémoriser qu'un arbre entier a réussi.** Un build docker ou un test dans le navigateur ne se suit pas fichier par fichier. Ichnos peut quand même mémoriser, dans la mémoire partagée, que *cet ensemble exact de fichiers* a déjà réussi un job : un seul hash sur tous les fichiers que git voit. Il saute les relances d'un commit inchangé et l'exécution sur `main` après un merge.

**3. Tracer chaque commande.** Le mode complet décrit plus haut : `ichnos run --id tests -- pytest`, ou `ichnos batch` pour découper une suite de tests en unités (une par classe `unittest` ou par fichier `pytest`) et ne lancer que celles qu'un changement peut atteindre. C'est le mode expérimental.

## 6. Ce que j'ai mesuré

### Un saut est-il jamais faux ?

C'est la seule question qui compte vraiment. Un outil qui saute un test qui aurait échoué est pire que pas d'outil du tout.

J'ai pris les 12 derniers merges d'`ai-running-coach` (1 130 classes de tests, dont beaucoup testent un installeur dans un bac à sable). À chaque merge, Ichnos a tourné avec la mémoire construite jusque-là. Puis **chaque classe qu'il avait sautée a été lancée quand même**, et son résultat et son empreinte comparés.

| Audit final | |
|---|---|
| Sauts audités (lancés quand même) | **8 126**, sur 13 537 exécutions de classes |
| Classes sautées qui ont échoué une fois lancées | **0** |
| Classes sautées dont l'empreinte différait | **0** |
| Temps de test sauté | 43 % |

Le mot *final* est important. L'audit a tourné trois fois, et les deux premières ont trouvé de vrais bugs :

1. **Copier un `.pyc` comptait comme lire sa source.** Certaines empreintes passaient d'environ 15 fichiers à environ 100. Une erreur sans danger (des exécutions inutiles), mais une erreur.
2. **`strace` complète les lignes courtes avec des espaces, et Ichnos les jetait.** Environ un appel sur mille était perdu. Une lecture perdue veut dire un fichier absent de l'empreinte, donc un saut faux devenait possible. C'est apparu sous la forme de 10 empreintes qui différaient entre deux exécutions du même test.
3. **Un test instable a été sauté une fois.** `ReviewFixTests` échoue dans le conteneur 12 fois sur 13. Il a réussi une fois par chance, la réussite a été mémorisée, et le merge suivant l'a sauté. Ichnos mémorise maintenant aussi les échecs : deux résultats différents sur les mêmes fichiers marquent un test comme instable, et il tourne toujours pendant 14 jours. Une réussite juste après un échec doit se produire deux fois avant de pouvoir être sautée.

Aucun de ces trois bugs n'a été attrapé par les propres tests unitaires d'Ichnos. Ils l'ont été en **faisant tourner l'outil sur un vrai historique et en vérifiant chaque décision**. C'est tout l'intérêt de la méthode.

### Combien de temps ça fait gagner ?

C'est ici que je dois être honnête : **sur `ai-running-coach`, tracer chaque test ne fait pas gagner de temps d'attente.** Sauter 43 % du travail de test, c'est réel, mais une poignée de modules (`coach_config.py`, `arc_contract.py`) sont lus par plus de 800 classes, et 18 des 100 derniers commits touchent l'un d'eux. Ces merges lancent tout, avec le coût du traçage en plus, et annulent le gain des autres. C'est le couplage du code, pas les règles de traçage, qui fixe la limite.

Le coût du traçage lui-même, mesuré sur trois runners hébergés par GitHub sur toute la suite (1 140 classes, 4 à la fois) :

| Runner | Sans traçage | eBPF | `strace` | Seconde exécution, tout sauté |
|---|---|---|---|---|
| 1 | 461 s | 586 s (1,27×) | 823 s (1,79×) | 2 s |
| 2 | 631 s | 840 s (1,33×) | 1 237 s (1,96×) | 3 s |
| 3 | 445 s | 573 s (1,29×) | 853 s (1,92×) | 2 s |

Les deux traceurs sont d'accord sur 1 136 empreintes sur 1 137. La seule différence est un test qui écrit son propre `fetch-sparkle.sh` dans un dossier temporaire : le lecteur `strace` l'a confondu avec le fichier du dépôt qui porte le même nom, eBPF non.

Le mode sûr, c'est une autre histoire. Sur mes autres dépôts, **entre 37 % et 98 % des merges produisent exactement les fichiers sur lesquels la pull request avait déjà été testée**. J'ai ajouté le mode 1 à quatre d'entre eux, et à chaque fois le merge de la pull request qui l'ajoutait a été le premier vrai test :

| Dépôt | Exécution sur `main` après le merge | Avant |
|---|---|---|
| `graft` | **17 s** : tout sauté | 6,0 min en médiane |
| `ai-running-coach` | **18 s** : tout le workflow Tests sauté | 3 à 11 min |
| `ai-nutrition-coach` | **3,7 min** : tests sautés, build et publication de l'image toujours lancés | 5,9 min en médiane |
| `leanproxy-mcp` | Lint en **30 s** au lieu de 2,5 min ; Test inchangé | |

Sur `leanproxy-mcp`, j'ai volontairement laissé le job `test` tourner sur `main` : son rapport de couverture est la référence à laquelle Codecov compare les pull requests. Sur `ai-nutrition-coach`, l'image est toujours construite, pour que ce qui est publié vienne de couches testées. Savoir ce qu'il ne faut *pas* sauter fait partie du travail.

Tous mes dépôts sont publics, donc les runners GitHub sont gratuits pour moi : ce que je gagne, c'est du temps d'attente, pas de l'argent. Sur un dépôt privé, les mêmes minutes seraient sur la facture.

## 7. Ceux qui ont résolu ça avant

Je n'ai pas inventé l'idée de sauter ce qui n'a pas changé. Avant d'écrire une ligne, j'ai regardé ce qui existe. La famille est grande, et la différence tient toujours à **ce que l'outil demande à votre dépôt** en échange :

| Outil | Comment il décide | Ce qu'il demande |
|---|---|---|
| **Bazel, Buck2, Pants** (cache distant) | hash des entrées déclarées de chaque cible | un graphe de build entièrement déclaré et hermétique |
| **Nx `affected`, Turborepo** | graphe de projets, hash des entrées de chaque tâche | un workspace monorepo et sa configuration |
| **Gradle Develocity** Predictive Test Selection | un modèle entraîné sur l'historique des builds | Gradle ou Maven, un serveur Develocity, une licence payante |
| **CloudBees Smart Tests** (ex-Launchable) | un modèle entraîné sur l'historique des tests | des résultats de tests envoyés à leur SaaS |
| **Meta** [Predictive Test Selection](https://engineering.fb.com/2018/11/21/developer-tools/predictive-test-selection/) | un modèle sur les changements passés ; a divisé par deux le coût de l'infrastructure de test tout en attrapant plus de 99,9 % des changements fautifs | l'historique à l'échelle de Meta et le graphe de build |
| **Datadog** [Test Impact Analysis](https://docs.datadoghq.com/tests/test_impact_analysis/how_it_works/) | couverture de code par test ; saute un test qui a réussi là où ses fichiers sont identiques | le traceur de Datadog, langage par langage ; les fichiers de données et les dépendances ne sont pas vus |
| **pytest-testmon** | Coverage.py, test par test | Python et pytest uniquement |
| **[fabricate](https://github.com/brushtechnology/fabricate)**, memoize.py | `strace` sur une commande de build, hash des fichiers qu'elle a ouverts | c'est un outil de build, pas un outil de CI |
| **[skip-duplicate-actions](https://github.com/fkirc/skip-duplicate-actions)**, [skip-if-passed](https://github.com/kibalabs/github-action-skip-if-passed) | sauter un job GitHub qui a déjà réussi sur le même arbre git | GitHub Actions |
| **dorny/paths-filter** | des globs sur les fichiers modifiés | des règles écrites et entretenues à la main |

Deux choses ressortent. Les grands systèmes (Bazel, Develocity, Meta) sont excellents, mais ils vous demandent soit de déclarer tout votre graphe de dépendances, soit d'envoyer votre historique à un modèle. C'est un prix raisonnable pour une entreprise avec des milliers d'ingénieurs, pas pour un dépôt avec trois workflows. Et l'ancêtre le plus proche d'Ichnos, **fabricate**, a eu la même idée il y a plus de quinze ans avec `strace`, mais pour les builds.

Ichnos se place donc dans un petit créneau : **des dépendances observées (pas de graphe à déclarer, pas de modèle à entraîner), appliquées aux commandes et aux tests de CI, avec la mémoire dans votre propre dépôt.** Pour le mode 1, l'idée du « même arbre git » existe déjà dans `skip-duplicate-actions` ; Ichnos regarde job par job : le commit doit être le merge de cette pull request, et chaque job nommé doit y avoir vraiment tourné et réussi. Un job que la pull request a sauté ne compte pas.

## 8. La vidéo

Comme [celle de Graft](/fr/pas-besoin-de-scion-graft-relecture-des-pull-requests-dagents/), la vidéo n'est pas un fichier vidéo : chaque image est dessinée en JavaScript sur un canvas, sur une voix de synthèse Kokoro ([comment c'est fait](/fr/videos-narrees-sans-fichier-video-canvas-javascript/)). Quatre-vingts secondes, sept scènes : le problème, la règle, l'empreinte, les trois modes, ce qui a été mesuré, ce qui reste expérimental.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://mmornati.github.io/ichnos/videos/ichnos-explained/?embed=1&lang=en" title="Ichnos, explained" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#ecebe6"></iframe>
</div>

*Appuyez sur Play (avec le son). [Ouvrez-la sur sa propre page](https://mmornati.github.io/ichnos/videos/ichnos-explained/) pour les chapitres et les sous-titres. Vidéo en anglais uniquement.*

## 9. Les limites, honnêtement

- **Le traçage ne fonctionne que sous Linux.** Sur macOS et Windows, les commandes tournent sans traçage et ne sont jamais sautées.
- **Le traçage coûte du temps** : environ 1,3× avec eBPF, 2× avec `strace`, presque 3× sur une suite de tests Node. Sur du code très couplé, la plupart des tests tournent de toute façon, donc le coût n'est pas remboursé.
- **Tout n'est pas un fichier.** Les versions des outils, le réseau, l'horloge et les variables d'environnement sont invisibles. Gardez une exécution planifiée avec `--no-skip`.
- **Les tests avec une limite de temps** peuvent dépasser sous traçage : un test de 5 secondes a échoué une exécution tracée sur deux.
- **Seulement mes dépôts.** Personne d'autre ne l'a utilisé. L'audit a été fait sur un seul projet Python ; Go et Rust n'ont pas été essayés.
- **Version 0.** Les options et le format de la mémoire peuvent encore changer, et il n'est pas encore sur PyPI (le nom `ichnos` y est déjà pris ; le paquet s'appellera `ichnos-ci`).

## 10. L'essayer

- **Commencez par le mode 1.** Quelques lignes dans un workflow, rien de stocké, aucun accès en écriture. La page [getting started](https://mmornati.github.io/ichnos/docs/getting-started/) donne le workflow et les trois décisions à prendre (un seul check obligatoire, les jobs qui doivent vraiment tourner sur `main`, les jobs qui dépendent du monde extérieur).
- **Lisez le [design](https://github.com/mmornati/ichnos/blob/main/docs/design.md) et les [résultats](https://github.com/mmornati/ichnos/blob/main/docs/findings.md)** avant d'utiliser le mode traçage : tout ce que j'ai mesuré s'y trouve, y compris ce qui n'a pas marché.
- **Sur votre propre machine** : `pip install git+https://github.com/mmornati/ichnos@v0.1.0`, puis `ichnos doctor` vous dit quel traceur il peut utiliser, et `ichnos estimate` rejoue votre historique git pour prédire le gain avant que vous changiez quoi que ce soit.

Le code ne coûte plus rien. La relecture et la CI, si. Avec Graft et Ichnos, j'essaie de réduire le poids là où on peut le réduire, mais toujours de la même façon : mesurer d'abord, prouver que rien ne casse, et seulement ensuite laisser une machine décider à ma place.
