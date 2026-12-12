---
title: "Attaques ordinaires, épisode 33 : quand l'outil de confiance est piégé"
categories:
- security
tags:
- security
- supply-chain
- open-source
- ci-cd
- ordinary-attacks
date: '2027-02-18T08:00:00+01:00'
draft: false
slug: quand-loutil-de-confiance-est-piege
translationKey: ordinary-attacks-33
series:
- Attaques ordinaires
series_order: 33
cover: cover.jpg
showHero: true
description: "Votre application, ce n'est pas que votre code : ce sont des centaines de pièces écrites par d'autres, et vous leur faites confiance parce que tout le monde les utilise. C'est justement pour ça qu'un attaquant préfère piéger une pièce. En 2024, une bibliothèque de compression de Linux cachait une porte dérobée ajoutée par un contributeur de confiance depuis deux ans ; en 2025, un outil de fabrication utilisé dans plus de 23 000 projets a été modifié du jour au lendemain et recopiait leurs clés secrètes dans les journaux. Comment la chaîne logicielle se fait piéger, pourquoi une étiquette de version n'est pas une garantie, et ce qu'il faut épingler, lister et limiter."
summary: "Une porte dérobée dans une bibliothèque Linux repérée à une demi-seconde près, un outil de fabrication utilisé par 23 000 projets qui se met à divulguer des secrets du jour au lendemain, un ver qui se recopie dans npm. Pourquoi les pièces de confiance se font piéger, et comment l'épinglage, l'inventaire et moins de secrets limitent les dégâts."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 33 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Votre application, ce n'est pas que votre code. Ce sont **des centaines de pièces écrites par d'autres** : des bibliothèques, des bibliothèques de bibliothèques, des outils de fabrication, des mises à jour automatiques. Personne ne les lit toutes. Vous leur faites confiance parce que tout le monde les utilise.

C'est justement pour ça qu'un attaquant préfère **piéger une pièce** plutôt que vous attaquer directement : piégée une fois, elle arrive chez des milliers d'entreprises, par la grande porte, signée et à jour.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-33-la-chaine/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 33 : quand l'outil de confiance est piégé" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 102 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **SolarWinds, 2020.** Des attaquants ont glissé du code malveillant dans les mises à jour d'Orion, un produit de supervision réseau. L'entreprise a indiqué que jusqu'à environ 18 000 clients avaient installé la mise à jour piégée ; le gouvernement américain a publié une [directive d'urgence](https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise) demandant aux administrations de la débrancher.
- **xz Utils, 2024.** Une bibliothèque de compression présente dans beaucoup de systèmes Linux cachait une [porte dérobée](https://www.openwall.com/lists/oss-security/2024/03/29/4) dans les versions 5.6.0 et 5.6.1, ajoutée par un contributeur qui avait gagné la confiance du projet pendant environ deux ans. Un ingénieur [l'a repérée](https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know) parce que ses connexions SSH prenaient environ **une demi-seconde de trop**. Elle a été arrêtée avant d'atteindre la plupart des distributions stables.
- **tj-actions/changed-files, 2025.** Une GitHub Action utilisée dans [plus de 23 000 dépôts](https://unit42.paloaltonetworks.com/github-actions-supply-chain-attack/) a vu ses étiquettes de version déplacées vers du code malveillant qui **recopiait les secrets de la CI dans les journaux**, visibles par tous sur les projets publics. La [CISA](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066) a demandé aux utilisateurs de renouveler leurs secrets.
- **Shai-Hulud, 2025.** Un ver qui se recopie tout seul s'est propagé dans le registre de paquets npm, en volant les jetons des développeurs pour publier des versions piégées de leurs autres paquets. [La CISA a compté](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) plus de 500 paquets compromis.

## Le mécanisme, sans jargon

La plupart des projets disent : *donne-moi la version 1 de cet outil*. C'est une **étiquette**. Et une étiquette, ça **se déplace**.

```mermaid
flowchart LR
  P[Votre projet demande outil@v1] --> L[Étiquette v1]
  L -- hier --> G[Le code vérifié]
  L -. cette nuit, déplacée .-> B[Le code piégé]
  X[Votre projet épingle outil@3f9c2e1] --> G
```

Du jour au lendemain, la version 1 pointe vers un autre code, sans qu'on ait changé une ligne chez vous. La prochaine fabrication l'exécute, avec **tous les secrets auxquels elle a accès** : clés cloud, jetons de publication, clés de signature.

Épinglez plutôt l'**empreinte exacte** du code (un hash de commit, une somme de contrôle de paquet), et une étiquette déplacée ne change plus rien tant que personne chez vous ne décide de mettre à jour.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Épinglage** : référencer les GitHub Actions tierces par SHA de commit complet, pas par tag ; utiliser des lockfiles avec hash d'intégrité (`package-lock.json`, `poetry.lock`, `go.sum`) et installer en CI en mode verrouillé ; épingler les images de base par digest.
- **Délai de carence** : laisser vieillir les nouvelles versions quelques jours avant de les adopter automatiquement (la plupart des versions malveillantes sont détectées en quelques heures ou jours) ; Dependabot et Renovate savent imposer un âge minimal.
- **Moindre privilège en CI** : `GITHUB_TOKEN` en lecture seule par défaut ; secrets limités par environnement et par job ; préférer la fédération OIDC à durée courte aux clés cloud permanentes ; jamais de secrets pour les workflows déclenchés par des forks.
- **Inventaire** : générer un SBOM par build (CycloneDX ou SPDX) et le garder interrogeable, pour que « sommes-nous touchés par X ? » soit une requête, pas une semaine de grep.
- **Provenance** : vérifier signatures et attestations de build quand elles existent (Sigstore, SLSA, provenance npm).
- **Côté publication** : 2FA ou trusted publishing pour vos propres paquets ; tags et branches protégés ; alerte sur la réécriture de tags.
- **Sortie réseau** : restreindre les connexions sortantes des runners, pour qu'une étape piégée ne puisse pas facilement envoyer les secrets dehors.
</details>

## Pourquoi ça marche

- **La confiance est transitive.** Vous faites confiance à une bibliothèque, qui fait confiance à vingt autres.
- **Personne ne lit les mises à jour.** Les montées de version automatiques apportent du nouveau code tous les jours.
- **Les fabrications tiennent les clés.** Les chaînes de CI ont souvent plus d'accès que n'importe quel développeur.
- **Les mainteneurs sont débordés.** Un nouveau venu serviable est bienvenu, et les attaquants patients le savent.
- **Les étiquettes ont l'air stables.** « v1 » sonne comme une chose fixe. Ça ne l'est pas.

## Les signaux

- Une dépendance qui **change de propriétaire** ou de mainteneurs brusquement.
- Une version publiée **sans changement correspondant** dans le code source public.
- Une fabrication qui devient **plus lente** ou fait des **appels réseau inattendus**.
- Des **secrets qui apparaissent dans les journaux**, ou des jetons utilisés depuis des endroits inconnus.
- Une étiquette de version qui pointe maintenant vers **un autre commit**.

## Ce qu'on fait

**Pour vous**
1. Installez applications et mises à jour depuis la **boutique officielle** uniquement.
2. **Supprimez** les applications et extensions de navigateur que vous n'utilisez plus.
3. Gardez les mises à jour automatiques : la plupart des correctifs arrivent aussi par là.

**Pour votre équipe ou votre entreprise**
1. Gardez **la liste de ce dont vos logiciels sont faits**, pour répondre en une heure à « sommes-nous touchés ? ».
2. Sachez **qui maintient** les pièces critiques, et soutenez-les si vous en dépendez.
3. Posez la même question à vos fournisseurs sur leurs propres logiciels ([épisode 20](/fr/votre-maillon-faible-est-chez-votre-prestataire/)).

**Pour la plateforme**
1. **Épinglez par empreinte** (hash de commit, lockfile avec intégrité), et attendez quelques jours avant d'adopter une version toute neuve.
2. Donnez aux outils de fabrication **le moins de secrets possible**, à durée courte, limités par job.
3. Générez un **SBOM** par build et alertez sur la réécriture des tags dont vous dépendez.

## Si c'est déjà arrivé

- **Trouvez où tourne la pièce** : quels dépôts, quelles fabrications, quels serveurs, quelles versions.
- **Renouvelez chaque secret** que les fabrications touchées pouvaient voir, en commençant par les clés cloud et de publication.
- **Supprimez les journaux exposés** et vérifiez si les jetons divulgués ont été utilisés.
- **Épinglez une version saine connue** et refabriquez depuis des runners propres.
- Dites à vos clients ce que vous savez, et ce que vous ne savez pas encore.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la **saison 2, la chaîne de fabrication**, se passe dans un éditeur de logiciels : **1. À livre ouvert**, **2. La version la plus haute gagne** et **3. La question manquante**. Dans la boutique communautaire, plusieurs dossiers s'inspirent de cas réels : **Dossier 01 : le script de confiance**, **Dossier 06 : une demi-seconde de trop**, **Dossier 19 : l'étiquette qui a bougé**, **Dossier 29 : la mise à jour signée** et **Dossier 42 : la copie cachée**.

{{< alert "circle-info" >}}
**À retenir**

- Faites confiance aux outils, mais sachez lesquels.
- Une étiquette de version peut bouger. Une empreinte, non.
- Moins votre fabrication tient de secrets, moins une pièce piégée peut en prendre.
{{< /alert >}}

*Prochain épisode, samedi : le nouveau collègue qui n'existe pas.*

## Sources

- CISA, [Emergency Directive 21-01: Mitigate SolarWinds Orion Code Compromise](https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise) (décembre 2020)
- Andres Freund, [backdoor in upstream xz/liblzma leading to ssh server compromise](https://www.openwall.com/lists/oss-security/2024/03/29/4), oss-security (mars 2024)
- Akamai, [XZ Utils Backdoor: Everything You Need to Know](https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know) (2024)
- CISA, [Supply Chain Compromise of Third-Party GitHub Action, CVE-2025-30066](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066) (mars 2025)
- Unit 42, [GitHub Actions Supply Chain Attack](https://unit42.paloaltonetworks.com/github-actions-supply-chain-attack/) (2025)
- CISA, [Widespread Supply Chain Compromise Impacting npm Ecosystem](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) (septembre 2025)
