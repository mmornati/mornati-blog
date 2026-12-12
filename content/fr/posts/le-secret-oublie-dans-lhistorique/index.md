---
title: "Attaques ordinaires, épisode 8 : le secret oublié dans l'historique"
categories:
- security
tags:
- security
- devsecops
- git
- secrets
- secret-scanning
- github
- ordinary-attacks
date: '2026-12-30T08:00:00+01:00'
draft: false
slug: le-secret-oublie-dans-lhistorique
translationKey: ordinary-attacks-08
series:
- Attaques ordinaires
series_order: 8
cover: cover.jpg
showHero: true
description: "Vendredi soir, une clé d'accès commitée « juste pour tester » ; lundi, le fichier supprimé. Le dépôt est public et Git n'oublie rien : la clé est à une commande, et elle marche toujours. En 2025, près de 29 millions de nouveaux secrets ont été trouvés dans des commits publics sur GitHub, et 70 % de ceux qui avaient fuité en 2022 marchaient encore deux ans plus tard. La clé d'un constructeur automobile est restée cinq ans dans un dépôt public. Pourquoi supprimer n'est pas révoquer, qui lit vos envois en quelques minutes, le bon ordre quand ça arrive, et comment garder les secrets hors du code."
summary: "Une clé commitée vendredi, un fichier supprimé lundi, un dépôt public qui se souvient de tout. Des millions de secrets fuient comme ça chaque année, et la plupart restent valides des années. Pourquoi supprimer le fichier ne change rien, l'ordre qui compte (révoquer, puis nettoyer), et les habitudes et outils qui arrêtent le commit avant qu'il parte."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 8 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vendredi, 18 h 42. Un déploiement est cassé et le week-end approche. Pour tester plus vite, un développeur met la clé d'API directement dans un fichier de config et la commite : `ajout config (temporaire)`. Ça marche. Il corrige le déploiement et rentre chez lui.

Lundi matin, il s'en souvient, supprime le fichier et commite à nouveau : `suppression fichier config`. Le code est propre. La revue ne voit rien.

Sauf que le dépôt est public, ou le sera un jour, ou a été cloné sur un portable, un runner de CI et un fork. Et Git garde toutes les versions :

```bash
$ git log --oneline
e41b2c0  lun. 09:10  suppression fichier config
9d03aa7  ven. 19:02  correction déploiement
a3f9c12  ven. 18:42  ajout config (temporaire)
$ git show a3f9c12
+ API_KEY=sk_live_4f9a…7c21
```

Et cette clé marche toujours.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-08-le-secret/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 8 : le secret oublié dans l'historique" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 87 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Des millions chaque année.** GitGuardian analyse en continu les commits publics de GitHub. Dans son rapport 2026, il compte [28 649 024 nouveaux secrets trouvés dans des commits publics en 2025](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026-pr), 34 % de plus que l'année précédente : clés cloud, mots de passe de bases de données, jetons d'API, clés de services d'IA.
- **Et ils restent valides.** Dans son rapport 2025, la même entreprise a testé les secrets trouvés en 2022 : [70 % marchaient encore en 2024](https://www.infoq.com/news/2025/03/gitguardian-secret-sprawl-report). Personne ne les avait révoqués. Supprimer la ligne ou le fichier, c'est ce qu'on fait ; révoquer la clé chez le fournisseur, c'est ce qu'on oublie.
- **Cinq ans en pleine vue.** En octobre 2022, Toyota a annoncé qu'un sous-traitant chargé du site de son service T-Connect avait [publié une partie du code source sur un dépôt GitHub public en décembre 2017](https://www.theregister.com/2022/10/11/toyota_source_code_email_leak/), avec la clé d'accès à un serveur de données dedans. La clé est restée publique près de cinq ans, et donnait accès à 296 019 adresses e-mail et numéros de clients. Toyota a rendu le dépôt privé et changé la clé ; elle n'a pas pu dire si quelqu'un l'avait utilisée.

Aucun de ces cas n'a demandé d'attaque au sens habituel. La clé était simplement là, lisible par quiconque regardait.

## Le mécanisme, sans jargon

Git ne stocke pas « le code actuel ». Il stocke **chaque version** jamais commitée, reliée à la suivante. Supprimer un fichier crée une nouvelle version sans lui, mais les versions précédentes sont toujours là, intactes, et `git log` les liste. Chaque **clone**, chaque **fork**, chaque miroir et chaque cache de CI a sa propre copie complète de cet historique.

```mermaid
flowchart LR
  V1[v1] --> V2[v2 : clé ajoutée]
  V2 --> V3[v3]
  V3 --> V4[v4 : fichier supprimé]
  V2 -.-> C1[chaque clone]
  V2 -.-> C2[chaque fork]
  V2 -.-> C3[caches de CI, miroirs]
```

Sur les plateformes publiques, **des robots lisent chaque envoi** au moment où il arrive, à la recherche exactement de ces motifs : une clé AWS, une clé Stripe, une URL de base de données avec mot de passe. Les chercheurs qui posent volontairement de fausses clés les voient régulièrement essayées en quelques minutes. Certains de ces robots appartiennent aux plateformes et aux fournisseurs, qui révoquent ce qu'ils trouvent. D'autres non.

Alors l'ordre compte :

1. **Révoquer la clé** chez le fournisseur (et en créer une nouvelle). Une fois révoquée, la copie dans l'historique est inoffensive.
2. **Ensuite nettoyer l'historique** si vous voulez (le réécrire, demander à la plateforme de purger ses caches). Sans l'étape 1, c'est cosmétique : les copies existent déjà.
3. **Garder les clés hors du code** dès le départ, pour que le prochain « juste pour tester » n'arrive pas.

<details>
<summary><strong>Pour les techs</strong></summary>

- **La rotation est la correction ; réécrire l'historique est de l'hygiène.** `git filter-repo` (ou BFG) retire le blob, mais les forks, les clones, les refs de pull requests et les artefacts de CI le gardent. Sur GitHub, un commit supprimé peut rester accessible par son SHA tant que le support ne l'a pas purgé.
- **Deux couches en amont** : un hook pre-commit (gitleaks, trufflehog, ggshield) sur les postes, et la **protection au push** côté serveur (GitHub secret scanning push protection, GitLab secret push protection) qui bloque l'envoi même quand le hook a été contourné.
- **Analysez tout l'historique et tous les dépôts**, pas seulement les nouveaux commits, privés compris : « privé » est à un réglage ou à une compromission de « public ». Analysez aussi les journaux de CI, les images de conteneurs et les wikis.
- **Préférez les accès à courte durée** : fédération OIDC de la CI vers le cloud (aucune clé longue durée stockée), identités de charge de travail, jetons avec expiration. Une clé qui expire dans une heure est un bien plus petit problème quand elle fuit.
- **Tenez un inventaire** : chaque secret avec son responsable, sa portée, sa date de création et d'expiration. Sans ça, la rotation après une fuite devient de l'archéologie. Un robot de déploiement est un compte avec plus de droits que la plupart des humains (c'est la mission 2 de la saison 6 de BREACH).
- Des **canary tokens** (faux identifiants qui alertent quand on les utilise) dans les dépôts et la CI aident à voir qui lit.
</details>

## Pourquoi ça marche

- **« Juste pour tester », c'est humain.** Sous pression, le chemin le plus court gagne, et mettre la clé dans le fichier est le plus court.
- **Supprimer donne l'impression de corriger.** Le fichier a disparu du code actuel, la revue est verte, la conscience du développeur est tranquille.
- **Révoquer coûte quelque chose.** Il faut l'accès à la console du fournisseur, mettre à jour chaque service qui utilise la clé, et on risque de casser la production. Alors on repousse.
- **« C'est un dépôt privé. »** Jusqu'à ce qu'il soit publié en open source, forké par un prestataire, mis en miroir, ou que le compte de l'hébergeur de code soit compromis.
- **Personne n'est responsable de la clé.** Créée par quelqu'un qui est parti depuis, utilisée par trois services, documentée nulle part.

## Les signaux

- Un message de commit comme **« remove secrets »**, « oups », « suppression .env » ou « retrait identifiants ».
- Un fichier **`.env`**, `config.json`, `credentials` ou `id_rsa` dans l'historique, même s'il a disparu aujourd'hui.
- Une **alerte de sécurité de votre plateforme de code** ou d'un fournisseur (cloud, paiement, service d'IA) qui dit qu'une de vos clés a été trouvée en public.
- Une **utilisation que vous ne reconnaissez pas** sur un compte cloud ou d'API : coûts, régions, appels la nuit.
- Des clés **sans date d'expiration ni responsable connu** dans votre coffre à secrets, ou pas de coffre du tout.

## Ce qu'on fait

**Pour vous**
1. Une clé qui a fuité, même cinq minutes, même dans un dépôt privé, se **révoque et se remplace**, elle ne se supprime jamais seulement du code.
2. Ne mettez jamais de clé dans un fichier suivi par Git : utilisez des variables d'environnement chargées depuis un fichier local ignoré par Git, ou le gestionnaire de secrets de l'équipe.
3. Installez un scanner de secrets en pre-commit sur votre poste. Cinq minutes, et il attrape le commit du vendredi soir.

**Pour votre équipe ou votre entreprise**
1. Ayez **un seul endroit pour les secrets** (un coffre ou le gestionnaire de secrets de la plateforme) et une façon documentée de les récupérer en local.
2. Activez **l'analyse des secrets et la protection au push** sur tous les dépôts, privés compris.
3. Écrivez la **procédure de fuite** en trois lignes (révoquer, vérifier l'utilisation, puis nettoyer) et rendez-la sans reproche : la personne qui signale une fuite en cinq minutes est celle qui a sauvé la journée.

**Pour la plateforme**
1. Remplacez les clés longue durée par des **accès à courte durée** partout où c'est possible, à commencer par la CI vers le cloud.
2. Tenez un **inventaire** de chaque clé : responsable, portée, date d'expiration.
3. Analysez **tout l'historique** de tous les dépôts une fois, révoquez ce que vous trouvez, puis continuez en continu.

## Si c'est déjà arrivé

- **Révoquez la clé maintenant**, chez le fournisseur, et émettez-en une nouvelle. Puis mettez à jour les services qui l'utilisaient.
- **Vérifiez ce qui en a été fait** : journaux du fournisseur (traces cloud, utilisation de l'API, facturation) depuis la date du commit, pas depuis que vous l'avez remarqué.
- **Cherchez d'autres secrets** dans le même dépôt et son historique : une fuite arrive rarement seule.
- **Ensuite nettoyez l'historique** et demandez à la plateforme de purger les références en cache si le dépôt est public.
- **Signalez-le** en interne (et aux clients ou aux autorités si des données personnelles étaient accessibles), et ajoutez le motif à votre scanner.

## Le vivre dans BREACH

[BREACH](https://breach-game.github.io/breach/) commence exactement ici. Dans la **Mission 1 : Empreinte**, la toute première du jeu, vous regardez ce qu'une entreprise montre au monde sans s'en rendre compte : DNS, offres d'emploi, une forge de code publique. Vous clonez un dépôt et lisez son historique avec `git log` et `git show`, jusqu'à trouver une clé commitée « temporairement » un vendredi soir et retirée le lundi. Dans **Saison 6 · 2. Le jeton du pipeline**, vous suivez le jeton d'un robot de déploiement imprimé dans un journal de CI public pendant une séance de débogage, et vous voyez pourquoi un compte robot mérite le même soin que celui d'un administrateur.

{{< alert "circle-info" >}}
**À retenir**

- Supprimé n'est pas révoqué. Git garde toutes les versions, et chaque copie aussi.
- Quand une clé fuit : d'abord révoquer, vérifier son utilisation, nettoyer ensuite.
- Un scanner en pre-commit, la protection au push et des accès à courte durée arrêtent la suivante.
{{< /alert >}}

*Prochain épisode, vendredi : lundi, 6 h 12, le rançongiciel.*

## Sources

- GitGuardian, [The State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026-pr) (mars 2026)
- InfoQ, [sur le rapport State of Secrets Sprawl 2025 de GitGuardian](https://www.infoq.com/news/2025/03/gitguardian-secret-sprawl-report) (mars 2025)
- The Register, [Toyota dev left key to customer info on public GitHub page for five years](https://www.theregister.com/2022/10/11/toyota_source_code_email_leak/) (octobre 2022)
