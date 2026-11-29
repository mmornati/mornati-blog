---
title: "Open source + Enterprise : un modèle que l'IA fragilise"
categories:
- ai-coding-agents
tags:
- ai
- open-source
- licensing
- business-model
- self-hosting
- software-engineering
date: '2026-12-04T06:00:00.000000+00:00'
draft: false
slug: open-source-plus-enterprise-un-modele-que-lia-fragilise
translationKey: open-source-plus-enterprise-a-model-ai-puts-under-pressure
cover: cover.jpg
showHero: true
description: Beaucoup de projets open source vivent d'une édition gratuite et d'une édition payante qui ajoute quelques fonctions. En SaaS, on paie l'exploitation et le modèle tient. En auto-hébergé, un agent de code peut aujourd'hui écrire la fonction manquante en une après-midi. Tour d'horizon des exemples de 2025 et 2026, de ce que les licences permettent vraiment, et de qui risque le plus.
summary: Une édition gratuite sous licence libre, une édition Enterprise payante avec le SSO, l'audit et la console d'admin. Ce modèle fait vivre beaucoup d'éditeurs open source. Que devient-il quand un agent de code peut écrire la fonction manquante ? Exemples récents (Tailwind, Cal.com, MinIO, chardet), lecture des licences, et pourquoi je suis plus inquiet pour les éditeurs que pour l'open source.
keyfigure: 'Tailwind : environ 80 % de revenus en moins, 75 millions de téléchargements par mois'
---

Vous installez un outil open source sur votre serveur. Il fait ce que vous voulez, sauf une chose : la connexion par le compte de l'entreprise, ou le journal d'audit, ou les rôles fins. Cette fonction existe, mais dans l'édition Enterprise. Il y a deux ans, vous aviez deux choix : payer, ou vous en passer. Aujourd'hui il y en a un troisième, et il prend une après-midi : demander à un agent de code d'écrire ce qui manque.

Cet article est une réflexion, pas un tutoriel. Je me demande ce que devient le modèle économique « une version gratuite, une version payante avec quelques fonctions en plus » quand écrire ces fonctions ne coûte presque plus rien. J'ai cherché des exemples et relu les licences. Je préviens tout de suite : il y a beaucoup d'opinions sur le sujet et très peu de chiffres.

## 1. Le modèle en deux minutes

On l'appelle **open core**. L'éditeur publie le cœur du produit sous une licence libre. Il vend ensuite l'une de ces deux choses, souvent les deux :

- **un service hébergé** (SaaS) : il fait tourner le produit pour vous ;
- **une édition Enterprise auto-hébergée** : vous la faites tourner vous-même, avec une clé de licence qui débloque des fonctions.

Ce qui est derrière le péage se ressemble d'un produit à l'autre : SSO (SAML, SCIM), journal d'audit, permissions fines, console d'administration, haute disponibilité. Le SSO payant est assez répandu pour avoir un surnom, la « SSO tax », et [un site qui recense les éditeurs concernés](https://sso.tax/). Grafana et Metabase, par exemple, réservent SAML à leurs offres payantes.

## 2. En SaaS, le modèle tient

Quand on paie un service hébergé, on ne paie pas du code. On paie des serveurs, des sauvegardes, des mises à jour, quelqu'un qui se lève la nuit quand ça tombe. Un agent de code ne fait rien de tout ça à votre place. Ce modèle me semble donc solide, tant que le prix reste en rapport avec le coût de l'exploitation.

Il n'est pas à l'abri pour autant. En février 2026, les valeurs du logiciel ont fortement baissé en bourse, sur l'idée que les entreprises allaient construire leurs outils en interne avec l'IA. D'autres analystes, [comme SaaStr](https://www.saastr.com/the-2026-saas-crash-its-not-what-you-think), y voient surtout une croissance qui ralentit et des budgets redirigés vers l'IA. Je ne tranche pas. Je note seulement que la question « construire ou acheter » se repose partout.

## 3. En auto-hébergé, le calcul a changé

Le cas qui m'intéresse est l'autre : j'héberge moi-même, et l'éditeur me vend une clé pour débloquer une fonction.

Ce modèle reposait sur un calcul simple. Écrire soi-même le SSO ou le journal d'audit demandait des semaines à un développeur qui connaît le projet. La licence coûtait moins cher. Avec un agent de code, la première moitié du calcul a changé : l'agent lit le code du projet, comprend où brancher la fonction, et l'écrit.

Je n'ai trouvé aucun chiffre qui montre une baisse des ventes d'éditions Enterprise. Ce que j'ai trouvé, ce sont des gens qui essaient :

- En juillet 2026, [Magnus Hedemark](https://magnus919.com/2026/07/vibe-coding-open-core-out-of-its-lockbox-i-use-the-source/) a analysé Meetily, un assistant de réunion sous licence MIT avec une offre Pro payante. Il a fait écrire un export PDF par un agent en une passe : 611 lignes de Rust dans 7 fichiers. Il précise que le module ne compile pas encore tel quel et qu'il faudrait le tester. Et il classe lui-même le SSO, le multi-utilisateur et l'audit en effort « élevé » ou « très élevé ».
- En octobre 2026, [Ed Huang, le CTO de PingCAP](https://www.pingcap.com/blog/open-source-agents-write-code/), écrit qu'un tableau de bord plus joli est devenu trivial pour un agent, et que les fonctions périphériques ne retiennent plus les clients. Il ajoute que des entreprises gardent de plus en plus leurs modifications dans des forks privés, sans rien remonter au projet.

Ce sont deux témoignages, pas une tendance mesurée. Mais ils décrivent bien ce que n'importe qui peut essayer chez soi.

## 4. Fork, patch ou module à côté

Il y a trois façons de combler un manque, et elles ne coûtent pas la même chose dans le temps.

**Le fork.** On copie le projet et on modifie son code. C'est le plus puissant et le plus cher : à chaque nouvelle version, il faut reporter ses modifications. Il existe même une organisation GitHub, [withsso](https://github.com/withsso), qui maintient des forks de projets avec le SSO ajouté.

**Le patch.** On garde le projet officiel et on applique quelques modifications par-dessus à chaque mise à jour. Moins lourd, mais ça casse dès que le code autour bouge.

**Le module à côté.** On ne touche pas au projet. On ajoute quelque chose autour : un plugin si le projet a un système d'extensions, un petit service qui lit sa base ou son API, ou un proxy placé devant. Pour le SSO, c'est une pratique ancienne : on met un proxy d'authentification devant l'application, et l'application reçoit un utilisateur déjà identifié. Un export, un rapport, une alerte, une synchronisation d'utilisateurs : tout ça peut vivre hors du projet.

C'est cette troisième voie que l'IA rend vraiment accessible. Un module séparé est petit, il a une frontière claire, et il survit mieux aux mises à jour. C'est exactement le genre de travail qu'un agent fait bien. Je dois être honnête : je n'ai pas trouvé d'exemple publié et documenté de cette approche. C'est logique, puisque ceux qui le font n'ont aucune raison de le dire.

## 5. Ce que disent les licences

« Est-ce que j'ai le droit ? » La réponse dépend de ce qu'on fait exactement. Je ne suis pas juriste, et ce qui suit est ma lecture des textes.

| Famille | Exemples | Écrire sa propre fonction | Débloquer ou copier le code payant |
|---|---|---|---|
| Cœur permissif + dossier `ee/` propriétaire | GitLab (MIT + licence EE), Langfuse | Permis | Interdit sans abonnement |
| Cœur copyleft + `ee/` | Documenso, Docmost, Cal.com jusqu'en 2026 | Permis, avec les obligations de l'AGPL | Interdit sans abonnement |
| Source-available | Elastic License 2.0, n8n, Open WebUI | Permis pour un usage interne, dans les limites de la licence | Interdit, parfois explicitement |

Quelques précisions utiles :

- **Écrire n'est pas débloquer.** Dans beaucoup de projets, le code payant est visible dans le dépôt, dans un dossier `ee/`. Le lire est facile, s'en servir ne l'est pas. [La licence EE de GitLab](https://gitlab.com/gitlab-org/gitlab/-/raw/master/ee/LICENSE) autorise à copier et modifier ce code pour le développement et les tests, mais l'usage en production demande un abonnement valide, et cela vaut aussi pour vos propres modifications de ce code. Réécrire la fonction de zéro dans le cœur sous MIT est autre chose.
- **L'Elastic License 2.0** pose [trois limites](https://www.elastic.co/licensing/elastic-license) : ne pas proposer le logiciel comme service hébergé à des tiers, ne pas contourner la clé de licence, ne pas retirer les mentions de licence. La deuxième vise directement le « je désactive la vérification ».
- **L'AGPL** permet de modifier et de faire tourner sa version sans la distribuer (section 2). Mais si des utilisateurs s'y connectent par le réseau, [la section 13](https://www.gnu.org/licenses/agpl-3.0.html) vous oblige à leur proposer le code source de votre version modifiée. Ce que cela implique quand ces utilisateurs sont vos seuls collègues ne fait pas l'unanimité.
- **n8n** [autorise l'usage interne](https://docs.n8n.io/n8n-community-license/sustainable-use-license) avec sa Sustainable Use License, et place les fichiers dont le nom contient `.ee.` sous une licence Enterprise distincte.

Et il y a la zone grise. En mars 2026, le mainteneur de [chardet](https://simonwillison.net/2026/Mar/5/chardet), une bibliothèque Python, a publié une version 7 réécrite avec l'aide d'une IA et l'a fait passer de la LGPL à la licence MIT. L'auteur d'origine a contesté son droit de le faire. La Free Software Foundation a répondu qu'un modèle qui a ingéré le code d'origine ne fait pas une réécriture propre. Aucun tribunal n'a tranché. « C'est l'IA qui l'a écrit » n'est donc pas une réponse juridique.

## 6. Ce que l'IA ne remplace pas

Avant de conclure que les éditions payantes sont mortes, il faut regarder ce qu'on achète vraiment avec elles.

- **La maintenance.** Écrire la fonction coûte une après-midi. La garder en état de marche à chaque mise à jour du projet, pendant des années, coûte bien plus.
- **La sécurité.** L'authentification et les permissions sont précisément les endroits où une erreur coûte cher. Dans un article de juillet 2026, [Thoughtworks](https://www.thoughtworks.com/insights/blog/open-source/zero-cost-fallacy-open-source-agentic-era) rappelle que réimplémenter a un coût en temps, en argent et en sécurité, et que certains codes, comme la cryptographie, ne se réécrivent pas de façon fiable.
- **La conformité.** Une certification ne s'ajoute pas avec un patch.
- **La responsabilité.** C'est le mot que retient Ed Huang : un contrat, un engagement de service, quelqu'un qui répond quand ça casse. Une grande entreprise achète quelqu'un à appeler.

Pour une banque, ces quatre points suffisent à continuer de payer. Pour une petite équipe ou un particulier qui héberge ses outils, ils pèsent beaucoup moins. C'est donc par le bas du marché que le modèle s'abîme en premier.

## 7. Le vrai perdant : l'éditeur « open source + Enterprise »

C'est ma principale inquiétude. Ceux qui risquent le plus ne sont ni les utilisateurs ni l'open source en général. Ce sont les entreprises dont le revenu repose sur ce modèle.

L'exemple le mieux documenté est voisin de mon sujet. En janvier 2026, [Tailwind Labs](https://www.devclass.com/ai-ml/2026/01/08/tailwind-labs-lays-off-75-percent-of-its-engineers-thanks-to-brutal-impact-of-ai/4079571) a licencié trois de ses quatre ingénieurs. Son fondateur parle d'environ 80 % de revenus en moins et d'un trafic sur la documentation en baisse d'environ 40 % depuis début 2023, alors que le framework atteint environ 75 millions de téléchargements par mois. Les assistants écrivent du Tailwind sans que personne ne passe par le site, et c'est le site qui vendait les produits payants. Ici l'IA n'a rien recodé : elle a coupé le chemin entre le projet gratuit et l'offre payante.

Du côté des économistes, [un article de janvier 2026](https://arxiv.org/abs/2601.15494) modélise le même mécanisme : quand les utilisateurs passent par un agent, les mainteneurs perdent le contact direct qui les faisait vivre, et moins de projets sont publiés. C'est un modèle théorique, pas une mesure.

Comment les éditeurs réagissent-ils ? Plusieurs se sont éloignés de l'open source ces deux dernières années :

- **Cal.com** a fermé son code de production en avril 2026 et laissé une version communautaire, Cal.diy, sous MIT. La [raison donnée](https://cal.com/blog/cal-com-goes-closed-source-why) est la sécurité : l'IA sait maintenant chercher des failles dans un code public. [Discourse a répondu](https://blog.discourse.org/2026/04/discourse-is-not-going-closed-source) que c'était une décision commerciale présentée comme une décision de sécurité.
- **MinIO** a retiré la console d'administration de son édition communautaire en 2025, puis [cessé de publier des images Docker](https://linuxiac.com/minio-steering-users-toward-paid-subscriptions/), en orientant les utilisateurs vers son offre payante.
- **Open WebUI** a ajouté en 2025 une [clause sur la marque](https://docs.openwebui.com/license/) : au-delà d'un certain nombre d'utilisateurs, retirer le logo demande une licence Enterprise.
- **NocoDB** serait passé de l'AGPL à une licence « fair-code » en janvier 2026 (je n'ai qu'une source secondaire pour ce point).

Il faut rester prudent sur la cause. Un seul de ces éditeurs, Cal.com, cite l'IA, et pas pour protéger ses ventes. La grande vague précédente (Elastic, Redis, HashiCorp) visait les fournisseurs cloud qui revendaient ces projets en service hébergé. Je ne peux donc pas écrire « ils quittent l'open source à cause de l'IA ». Je peux écrire que le réflexe de fermer existe déjà, et que l'IA leur donne une raison de plus.

Or ce réflexe a un prix, et on l'a déjà vu. Quand Elasticsearch, Redis et Terraform ont changé de licence, des forks sont nés : OpenSearch, Valkey, OpenTofu. Une partie de la communauté est partie avec eux. Elastic a [rajouté l'AGPL en 2024](https://www.infoworld.com/article/3499400/elastics-return-to-open-source.html), Redis [en 2025](https://www.theregister.com/2025/05/01/redis_returns_to_open_source/). Ils sont revenus.

L'éditeur est donc pris des deux côtés. S'il reste ouvert, ses fonctions payantes deviennent faciles à refaire. S'il ferme, il invite quelqu'un à reprendre la dernière version libre et à continuer sans lui. Et avec un agent de code, entretenir un fork demande moins de monde qu'avant.

## 8. L'open source, lui, peut continuer

C'est la partie qui me rassure. L'IA qui fragilise l'éditeur est aussi celle qui rend l'open source plus facile à produire.

Recoder un projet entier était un travail d'équipe sur plusieurs années. Des développeurs le font maintenant avec un agent, souvent sans le dire. Rien ne les empêche de publier le résultat sous une licence entièrement libre, sans édition payante à protéger. Si un projet se ferme ou vide sa version gratuite, l'alternative peut arriver en quelques mois, portée par deux ou trois personnes.

Deux réserves, pour ne pas vendre du rêve. La première est juridique : l'affaire chardet montre qu'une réécriture par IA d'un code qu'on a sous les yeux n'efface pas forcément la licence d'origine. La seconde est humaine : écrire un projet va vite, le maintenir dix ans demande toujours des gens, et ces gens doivent vivre de quelque chose. Si le modèle « open source + Enterprise » ne paie plus, il faudra en trouver un autre.

## 9. Limites de cette réflexion

- **Pas de chiffres de ventes.** Tout ce que j'ai trouvé sur l'érosion des éditions Enterprise relève de l'opinion ou du témoignage. Le seul chiffre solide, Tailwind, concerne un mécanisme différent.
- **Des sources souvent secondaires.** J'ai lu les textes de licence cités et les annonces de Cal.com, mais plusieurs faits (MinIO, NocoDB, Open WebUI) viennent de la presse spécialisée.
- **Je ne suis pas juriste.** La section sur les licences est une lecture, pas un avis. Les licences changent : relisez le fichier `LICENSE` du projet qui vous concerne.
- **Un essai que je n'ai pas pu lire.** Un article souvent cité sur le sujet décrit un agent reconstruisant des fonctions payantes en deux heures. Le site ne m'a pas laissé le lire, donc je ne m'appuie pas dessus.

## 10. Pour conclure

Je suis partagé. Je suis inquiet pour les entreprises qui ont construit leur revenu sur une édition gratuite et une édition payante qui ajoute des fonctions. Ce qu'elles vendaient, c'était du code difficile à écrire, et ce code devient facile à écrire. Il leur reste à vendre ce qu'un agent ne produit pas : l'exploitation, la garantie, la responsabilité. Certaines y arriveront. D'autres fermeront leur code, et découvriront que ça ne protège plus autant qu'avant.

Pour l'open source lui-même, je suis plutôt confiant. Il n'a jamais dépendu d'un seul modèle économique, et il n'a jamais été aussi peu cher à produire. Ce qui m'inquiéterait davantage, c'est qu'on s'habitue à des versions gratuites de plus en plus vides, en se disant que l'agent comblera le reste.

Et vous, avez-vous déjà fait écrire par un agent une fonction que l'éditeur vendait ? Je suis curieux de savoir ce que ça a donné à la première mise à jour.
