---
title: "Mon Home Assistant vit dans Git : 236 pull requests, un smoke boot, et des agents qui ne touchent jamais au serveur"
categories:
- smart-home
- devops
tags:
- home-assistant
- gitops
- github-actions
- ci
- docker
- claude-code
- ai
- prompt
date: '2026-12-12T07:00:00.000000+00:00'
draft: false
slug: home-assistant-dans-git-236-pull-requests-et-un-smoke-boot
translationKey: home-assistant-gitops
cover: cover.jpg
showHero: true
keyfigure: '236 PR depuis juillet, 134 d’agents de code, 0 modification sur le serveur'
description: "Chaque automatisation des quatre derniers articles est arrivée chez moi de la même façon : une pull request sur un dépôt Git, une CI qui démarre la vraie image Home Assistant avec la modification, et un merge que le serveur récupère tout seul. Les changements faits dans l'interface reviennent aussi en pull requests. Depuis juillet : 236 pull requests, 134 ouvertes par des agents de code, 95 sauvegardes de dérive fusionnées automatiquement. Comment ça marche, ce que ça a attrapé, et une recette pour le mettre en place avec votre assistant IA."
summary: "L'app HA GitOps (mon fork d'askb/ha-gitops) garde /config et un dépôt GitHub privé synchronisés dans les deux sens. Chaque PR passe par un seul job de CI : lint, recherche de secrets, vérification de configuration de Home Assistant, et un smoke boot de la version de production dans Docker qui échoue sur toute erreur inattendue dans le journal. Les PR de dérive venues de l'interface se fusionnent seules quand elles sont vertes ; celles des humains et des agents jamais. Ce que le fork a ajouté, avec des captures de son panneau sur une box de démo. Une veille quotidienne démarre la prochaine version stable et ouvre une issue avant une mise à jour. Le runner auto-hébergé, les coûts, les chiffres, et la recette."
---

Les quatre derniers articles de ce blog décrivaient des automatisations : [le délestage](/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/), [les alertes de fuite](/fr/un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier/), [deux voitures sur un compteur](/fr/deux-voitures-un-compteur-les-reconnaitre-a-leur-courbe-de-charge/), [un déshumidificateur](/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant/). Chacun finit par « écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant ». Cet article parle de ce dépôt, parce que c'est la raison pour laquelle je laisse des agents de code écrire des automatisations pour ma maison.

**Aucun agent ne modifie jamais un fichier sur le serveur Home Assistant.** Ils ouvrent des pull requests. Une machine démarre Home Assistant avec la modification. Je fusionne. Le serveur récupère.

## La boucle

La configuration (`configuration.yaml`, `automations.yaml`, les packages, les templates, les scripts, les tableaux de bord en YAML) vit dans un dépôt GitHub privé. L'app HA GitOps (on y revient plus bas) le garde synchronisé avec `/config`, dans les deux sens :

*   **De Git vers la maison** : après un merge, l'add-on récupère les nouveaux commits sur le serveur. Il recharge les automatisations tout seul ; une petite automatisation à moi recharge le reste de ce que définissent les packages (templates, helpers, minuteries, scripts), pour qu'un package fusionné ne tourne pas sans ses helpers jusqu'au prochain redémarrage.
*   **De la maison vers Git** : quand quelque chose change dans `/config` (j'ai modifié une automatisation dans l'interface, une mise à jour HACS a réécrit un fichier), l'add-on le commite sur une branche `auto-backup/` et ouvre une pull request.

Les secrets ne vont jamais dans Git. `secrets.yaml`, `.storage/`, les bases de données et les journaux sont ignorés. Pour la CI, un `secrets.fake.yaml` contient un bouchon pour chaque clé `!secret`, et la CI échoue si une référence n'a pas de bouchon.

{{< dav file="ha-gitops-flow" caption="D'une branche à la maison, et de l'interface vers Git. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

## L'app : un fork, et ce qu'il a ajouté

La synchronisation est faite par **HA GitOps**, une app Home Assistant (un add-on, dans l'ancien vocabulaire). L'idée et les premières versions ne sont pas de moi : elles viennent de [askb/ha-gitops](https://github.com/askb/ha-gitops), d'Anil Belur. C'est là que sont nés les principes de cet article : pas de force-push, chaque dérive devient une pull request, une CI avec la vérification de configuration de Home Assistant et un smoke boot conditionne le merge, des faux secrets en CI, et les PR fusionnées reviennent sur la box. Les règles qui reconnaissent un secret écrit en clair dans un fichier ordinaire viennent aussi de là.

Je l'utilise via [mon fork, mmornati/ha-gitops](https://github.com/mmornati/ha-gitops), qui est celui qui tourne à la maison aujourd'hui (0.7.0). Depuis octobre, environ quarante-cinq commits y sont entrés, la plupart parce que quelque chose de réel avait mal tourné sur ma box :

| Version | Ce qu'elle a ajouté |
|---|---|
| 0.4.0 | La synchronisation en temps réel (webhook GitHub signé, un `git ls-remote` peu coûteux, une surveillance des fichiers), une seule PR de sauvegarde qui avance au lieu d'une nouvelle à chaque passage, la configuration vérifiée avant tout rechargement, des entités et des boutons MQTT dans Home Assistant, et le jeton GitHub tenu hors de `/config/.git` (donc hors des sauvegardes HA) |
| 0.4.1 – 0.4.3 | Des corrections venues du terrain : un verrou que BusyBox comprend, plus de faux « conflit de stash » après une sauvegarde fusionnée, une PR de sauvegarde qui s'ouvre même quand elle touche des milliers de fichiers |
| 0.4.4 | Ne jamais commiter de copies de fichiers secrets, et **retenir** tout fichier qui semble contenir un secret : il reste sur la box et il est listé, jamais envoyé |
| 0.5.0 – 0.5.2 | Un panneau dans Home Assistant : ce qui est sur la box, en revue, retenu, ce qui est arrivé sur main, avec abandon, merge, revert et redémarrage ; il suit le thème de Home Assistant |
| 0.6.0 | Le moteur en bash remplacé par un paquet Python testé |
| 0.7.0 | Moins de fichiers retenus pour rien, et un mot à dire sur ceux qui le sont : *ce n'est pas un secret, sauvegarde-le*, ou *ignorer ce fichier* |

Voici le panneau. Ces captures viennent de la vraie app, version 0.7.0, lancée sur une box de démo jetable avec les propres fixtures de test du projet : une configuration fictive « Maison Démo », un faux GitHub et un faux Home Assistant. Aucun fichier, commit ou nom n'y vient de ma maison, et le « mot de passe » du fichier retenu est un faux écrit pour la démo.

![Le panneau HA GitOps : deux fichiers pas encore sauvegardés, deux dans la PR de sauvegarde n°1 avec les vérifications passées, un fichier retenu parce qu'il semble contenir un secret, et les derniers commits sur main](ha-gitops-panel.webp)

*La box face à GitHub, d'un coup d'œil. Le `mqtt.yaml` retenu est ouvert : la règle qui l'a retenu, et les deux choix ajoutés en 0.7.0. Son contenu n'est jamais affiché, ni envoyé à GitHub.*

![Le même panneau sur un téléphone, en thème sombre](ha-gitops-panel-phone.webp)

*Sur un téléphone, en thème sombre : le panneau suit le thème qu'utilise Home Assistant.*

## Un seul job de CI, le moins cher d'abord

Chaque pull request lance un seul job, et ses étapes s'arrêtent au premier échec :

| Étape | Ce qu'elle attrape |
|---|---|
| yamllint, Prettier, actionlint, zizmor | Syntaxe, style, et workflows dangereux |
| gitleaks | Un secret commité par erreur |
| Vérification de configuration Home Assistant | Une configuration invalide, pour la version de production |
| **Smoke boot** | Tout ce que la vérification ne voit pas |

Le smoke boot est l'étape qui compte. Il démarre **exactement la version de Home Assistant qui tourne en production** dans Docker, avec cette configuration et les faux secrets, attend « Home Assistant initialized », attend encore 20 secondes pour les intégrations lentes, interroge l'interface depuis le conteneur, puis lit le journal. **Toute ligne ERROR ou CRITICAL fait échouer la PR**, sauf si elle correspond à l'un des 20 motifs précis d'une liste d'exceptions (pas de broker MQTT en CI, pas d'appareils du réseau local, pas d'identifiants cloud). Le script signale aussi les exceptions qui n'ont rien attrapé, pour qu'on les retire quand elles ne servent plus.

Une vérification statique dit que le YAML est valide. Un smoke boot dit que Home Assistant démarre avec, et que rien ne se plaint. L'écart entre les deux, c'est là que vivent les erreurs d'exécution : un template qui n'échoue qu'au rendu, un helper référencé avant d'exister, une intégration qui refuse une option au démarrage.

En plus du smoke boot, la plupart des packages ont leur propre test de rejeu (30 dossiers sous `tests/`), lancé à la main ou par l'agent avant la PR. Ce sont eux, les « N vérifications » des articles précédents.

## Qui fusionne quoi

**Les PR de dérive se fusionnent seules.** Une PR d'une branche `auto-backup/` est fusionnée automatiquement dès que le job de CI est vert. C'est la maison qui dit à Git ce qui a changé, et ça tourne déjà depuis un moment. Si elle échoue en CI, elle reste ouverte et je regarde.

**Celles des humains et des agents jamais.** Je les lis, et je les fusionne. C'est tout le contrat avec les agents de code : ils peuvent tout écrire, tout tester et tout proposer, mais le seul chemin vers la maison passe par une CI verte et mon clic.

## Où tourne la CI, et ce qu'elle coûte

Le dépôt est privé, sur l'offre gratuite. GitHub facture chaque job arrondi à la minute supérieure : des jobs parallèles séparés pour chaque vérification coûtaient environ 11 minutes facturées par push pour 4 minutes de travail. C'est maintenant un seul job, et rien ne tourne sur le commit de merge (la PR a déjà testé le résultat fusionné).

Le job peut aussi tourner sur un **runner auto-hébergé** sur un mini-PC à la maison, quand une variable du dépôt le dit. Il tourne dans Docker avec son propre démon Docker, derrière un pare-feu qui le tient à l'écart du réseau de la maison. Un interrupteur optionnel bascule la variable automatiquement quand les minutes gratuites sont presque épuisées. Le jeton d'écriture de l'auto-merge ne quitte jamais les runners de GitHub.

## La veille avant une mise à jour

Un second workflow tourne tous les jours : la même vérification et le même smoke boot, mais avec **la dernière version stable** de Home Assistant au lieu de celle de production. S'il échoue, il ouvre une issue étiquetée `ha-upgrade-blocker` : « ne pas mettre à jour le serveur tant que ce n'est pas fermé ». L'issue se ferme toute seule quand la veille repasse, ou quand la production a rattrapé cette version et que les vérifications des PR la couvrent.

Elle s'est déclenchée une fois jusqu'ici. Le 3 décembre, le smoke boot de la 2026.12.0 a échoué avec cette configuration. L'issue me l'a rappelé chaque jour, et s'est fermée le 6 décembre quand la production est passée en 2026.12.0. Un troisième workflow, hebdomadaire, recherche des secrets dans tout l'historique.

## Les chiffres

| Depuis le 19 juillet 2026 | |
|---|---|
| Pull requests | 236 |
| Ouvertes par des sessions Claude Code | 134 |
| Sauvegardes de dérive venues de la maison | 95 |
| Dependabot (mises à jour des workflows) | 4 |
| Fusionnées | 218 |
| Issues « ne pas mettre à jour » | 1 |

La courbe dit le reste : 4 pull requests en juillet, 29 en septembre, 44 en octobre, **131 en novembre**. C'est là qu'a été construit l'essentiel de ce que ce blog a décrit ces derniers temps. Ça n'aurait pas été possible, ou en tout cas pas raisonnable, en modifiant des fichiers sur le serveur.

## La recette pour votre assistant

Vous n'avez pas besoin de mon dépôt pour faire ça. Donnez cette recette à votre assistant (Claude, ChatGPT, celui que vous utilisez) ; c'est la mise en place, dans l'ordre où je la referais.

{{< ai-prompt >}}

Deux conseils. Commencez par le smoke boot avec une liste d'exceptions vide, et ajoutez les entrées une par une avec un commentaire chacune : c'est dans la liste d'exceptions que les bugs se cachent si on est paresseux. Et ne laissez les PR de dérive se fusionner seules qu'après que la CI a été rouge au moins une fois pour une vraie raison, pour savoir qu'elle mord.

## Comment c'est fait

L'essentiel de la CI, des tests et du runner a été écrit dans des sessions Claude Code sur le dépôt lui-même, comme une partie des évolutions du fork, ce qui fait une jolie boucle : les agents ont construit le portail qu'ils doivent maintenant franchir. Les chiffres ci-dessus viennent de l'API GitHub et du README du dépôt ; l'histoire du fork, de son changelog. Les captures ont été faites par cette session sur la box de démo décrite plus haut. Ma part : la règle qu'aucun agent ne touche au serveur, la règle que seule la dérive se fusionne seule, et chaque merge qui n'était pas de la dérive.
