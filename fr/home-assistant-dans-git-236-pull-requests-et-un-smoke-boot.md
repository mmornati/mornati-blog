---
title: "Mon Home Assistant vit dans Git : 236 pull requests, un smoke boot, et des agents qui ne touchent jamais au serveur"
url: https://blog.mornati.net/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/
author: Marco Mornati
date: 2026-12-12
language: fr
description: "Chaque automatisation des quatre derniers articles est arrivée chez moi de la même façon : une pull request sur un dépôt Git, une CI qui démarre la vraie image Home Assistant avec la modification, et un merge que le serveur récupère tout seul. Les changements faits dans l'interface reviennent aussi en pull requests. Depuis juillet : 236 pull requests, 134 ouvertes par des agents de code, 95 sauvegardes de dérive fusionnées automatiquement. Comment ça marche, ce que ça a attrapé, et une recette pour le mettre en place avec votre assistant IA."
tags: ["home-assistant","gitops","github-actions","ci","docker","claude-code","ai","prompt"]
translations:
  en: https://blog.mornati.net/home-assistant-in-git-236-pull-requests-and-a-smoke-boot.md
  it: https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot.md
---

# Mon Home Assistant vit dans Git : 236 pull requests, un smoke boot, et des agents qui ne touchent jamais au serveur

Les quatre derniers articles de ce blog décrivaient des automatisations : [le délestage](https://blog.mornati.net/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/), [les alertes de fuite](https://blog.mornati.net/fr/un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier/), [deux voitures sur un compteur](https://blog.mornati.net/fr/deux-voitures-un-compteur-les-reconnaitre-a-leur-courbe-de-charge/), [un déshumidificateur](https://blog.mornati.net/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant/). Chacun finit par « écrit dans une session Claude Code sur le dépôt de ma configuration Home Assistant ». Cet article parle de ce dépôt, parce que c'est la raison pour laquelle je laisse des agents de code écrire des automatisations pour ma maison.

**Aucun agent ne modifie jamais un fichier sur le serveur Home Assistant.** Ils ouvrent des pull requests. Une machine démarre Home Assistant avec la modification. Je fusionne. Le serveur récupère.

## La boucle

La configuration (`configuration.yaml`, `automations.yaml`, les packages, les templates, les scripts, les tableaux de bord en YAML) vit dans un dépôt GitHub privé. L'app HA GitOps (on y revient plus bas) le garde synchronisé avec `/config`, dans les deux sens :

*   **De Git vers la maison** : après un merge, l'add-on récupère les nouveaux commits sur le serveur. Il recharge les automatisations tout seul ; une petite automatisation à moi recharge le reste de ce que définissent les packages (templates, helpers, minuteries, scripts), pour qu'un package fusionné ne tourne pas sans ses helpers jusqu'au prochain redémarrage.
*   **De la maison vers Git** : quand quelque chose change dans `/config` (j'ai modifié une automatisation dans l'interface, une mise à jour HACS a réécrit un fichier), l'add-on le commite sur une branche `auto-backup/` et ouvre une pull request.

Les secrets ne vont jamais dans Git. `secrets.yaml`, `.storage/`, les bases de données et les journaux sont ignorés. Pour la CI, un `secrets.fake.yaml` contient un bouchon pour chaque clé `!secret`, et la CI échoue si une référence n'a pas de bouchon.

![D'une branche à la maison, et de l'interface vers Git. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape.](https://blog.mornati.net/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/ha-gitops-flow.svg)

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

![Le panneau HA GitOps : deux fichiers pas encore sauvegardés, deux dans la PR de sauvegarde n°1 avec les vérifications passées, un fichier retenu parce qu'il semble contenir un secret, et les derniers commits sur main](https://blog.mornati.net/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/ha-gitops-panel.webp)

*La box face à GitHub, d'un coup d'œil. Le `mqtt.yaml` retenu est ouvert : la règle qui l'a retenu, et les deux choix ajoutés en 0.7.0. Son contenu n'est jamais affiché, ni envoyé à GitHub.*

![Le même panneau sur un téléphone, en thème sombre](https://blog.mornati.net/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/ha-gitops-panel-phone.webp)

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

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : mettre ma configuration Home Assistant dans Git, avec une CI qui la démarre avant que quoi que ce soit n'arrive à la maison
Source : https://blog.mornati.net/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/

Tu vas m'aider à mettre ça en place pour MON Home Assistant. Avance étape par étape, et attends ma confirmation avant tout ce qui écrit sur mon serveur ou sur GitHub.

AVANT DE FAIRE QUOI QUE CE SOIT
1. Demande-moi : comment Home Assistant est installé (HA OS avec add-ons, conteneur, core), quelle version tourne en production, si j'ai déjà un dépôt Git pour la configuration, et si j'utilise GitHub (dépôt public ou privé, offre gratuite ou non).
2. Liste ce qu'il y a dans mon /config et trie-le : la configuration déclarative à suivre (configuration.yaml, automatisations, scripts, packages, templates, blueprints, tableaux de bord YAML, configuration ESPHome et Zigbee2MQTT), les secrets, l'état d'exécution et les fichiers générés à ignorer. Montre-moi le .gitignore que tu proposes avant de le créer.
3. Liste chaque clé !secret et chaque !include d'un fichier qui ne sera pas dans Git.
4. Demande-moi si je veux que les changements faits dans l'interface reviennent automatiquement dans Git, et si j'ai une machine à la maison qui pourrait faire tourner des jobs de CI.
Si tu ne vois pas ma configuration, demande-moi ces informations au lieu de les supposer.

CE QUE JE VEUX
A. Un dépôt privé avec seulement la configuration déclarative. Un secrets.fake.yaml avec un bouchon par clé !secret, et un bouchon pour chaque !include qui reste sur le serveur. Une vérification qui échoue si une référence n'a pas de bouchon.
B. Une synchronisation dans les deux sens entre /config et le dépôt (sur HA OS : une app GitOps comme HA GitOps, https://github.com/mmornati/ha-gitops, fork de https://github.com/askb/ha-gitops ; sinon un petit script avec git pull et un commit planifié de la dérive sur une branche séparée, ouverte en PR).
C. Un seul job de CI par pull request, étapes les moins chères d'abord, arrêt au premier échec : yamllint et formatage, un linter de workflows et un audit de sécurité des workflows, une recherche de secrets dans les commits de la PR, la vérification de configuration de Home Assistant, puis un smoke boot.
D. Smoke boot : démarrer exactement la version Home Assistant de production dans Docker avec la configuration et les faux secrets, sans port publié ; attendre la ligne « Home Assistant initialized », puis 20 secondes ; interroger l'interface depuis le conteneur ; échouer sur toute ligne ERROR ou CRITICAL qui ne correspond pas à une liste d'exceptions faite d'expressions régulières précises, chacune avec un commentaire qui dit pourquoi elle est attendue en CI. Signaler les exceptions qui n'ont rien attrapé.
E. La version de production lue dans un fichier suivi (Home Assistant écrit .HA_VERSION), jamais codée en dur.
F. Les PR de dérive (la branche utilisée par la synchronisation) se fusionnent seules quand la CI est verte. Toutes les autres PR sont fusionnées par un humain.
G. Un workflow quotidien qui lance les mêmes vérifications avec la dernière version stable de Home Assistant et ouvre une issue « ne pas mettre à jour » quand elles échouent, fermée automatiquement quand elles passent ou quand la production atteint cette version.
H. Une recherche de secrets hebdomadaire dans tout l'historique.
I. Après une synchronisation qui apporte des commits, recharger ce que définissent les packages (templates, helpers, scripts, minuteries), pas seulement les automatisations.

GARDE-FOUS (non négociables)
- Rien de secrets.yaml, de .storage, des bases de données, des journaux ou des jetons ne va jamais dans Git. Lance une recherche de secrets sur le premier commit avant de le pousser.
- Aucun agent de code n'écrit sur le serveur. Les changements n'arrivent à la maison que par une pull request fusionnée.
- Ne jamais fusionner automatiquement autre chose que les PR de dérive.
- Pas d'exception fourre-tout (« ERROR »). Un message, une entrée, un commentaire.
- Un runner auto-hébergé, si j'en veux un, tourne dans Docker avec son propre démon Docker, sans accès à mon réseau domestique au-delà de ce dont les jobs ont besoin, et ne détient jamais de jeton d'écriture.
- Sur un dépôt privé gratuit, garde la CI en un seul job et ne la relance pas sur le commit de merge : chaque job est facturé arrondi à la minute.

CAS DE TEST
1. Une PR avec un template qui référence un helper qui n'existe pas -> la vérification de configuration peut passer, le smoke boot doit échouer sur la ligne du journal.
2. Une PR qui ajoute « !secret new_key » sans bouchon -> la CI échoue et dit quelle clé.
3. Une PR qui ajoute une clé d'API en clair -> la recherche de secrets échoue.
4. Une automatisation modifiée dans l'interface -> une PR de dérive apparaît, la CI tourne, et elle se fusionne seule quand elle est verte.
5. Une PR de dérive qui casse le démarrage -> elle reste ouverte et je suis prévenu.
6. Une nouvelle version stable dont le smoke boot échoue avec ma configuration -> une issue « ne pas mettre à jour » s'ouvre, et se ferme seule plus tard.

MÉTHODE
Montre-moi d'abord le plan et les fichiers que tu créerais, et pose tes questions. Ensuite fais-le dans cet ordre : .gitignore et premier commit (après une recherche de secrets), les faux secrets, la CI avec la vérification de configuration, le smoke boot avec une liste d'exceptions vide (ajoute les entrées une par une avec moi), la synchronisation, l'auto-merge de la dérive, la veille quotidienne. Fais une erreur volontaire dans une PR de test pour prouver que le smoke boot l'attrape avant qu'on compte dessus.
~~~~~


Deux conseils. Commencez par le smoke boot avec une liste d'exceptions vide, et ajoutez les entrées une par une avec un commentaire chacune : c'est dans la liste d'exceptions que les bugs se cachent si on est paresseux. Et ne laissez les PR de dérive se fusionner seules qu'après que la CI a été rouge au moins une fois pour une vraie raison, pour savoir qu'elle mord.

## Comment c'est fait

L'essentiel de la CI, des tests et du runner a été écrit dans des sessions Claude Code sur le dépôt lui-même, comme une partie des évolutions du fork, ce qui fait une jolie boucle : les agents ont construit le portail qu'ils doivent maintenant franchir. Les chiffres ci-dessus viennent de l'API GitHub et du README du dépôt ; l'histoire du fork, de son changelog. Les captures ont été faites par cette session sur la box de démo décrite plus haut. Ma part : la règle qu'aucun agent ne touche au serveur, la règle que seule la dérive se fusionne seule, et chaque merge qui n'était pas de la dérive.
