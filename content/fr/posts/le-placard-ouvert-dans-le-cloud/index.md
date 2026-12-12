---
title: "Attaques ordinaires, épisode 25 : le placard ouvert dans le cloud"
categories:
- security
tags:
- security
- cloud
- iam
- least-privilege
- ordinary-attacks
date: '2027-02-02T08:00:00+01:00'
draft: false
slug: le-placard-ouvert-dans-le-cloud
translationKey: ordinary-attacks-25
series:
- Attaques ordinaires
series_order: 25
cover: cover.jpg
showHero: true
description: "Devant le site d'une banque, il y a un filtre dont le travail est d'arrêter les mauvaises requêtes, et pour ça il porte une clé du cloud ; quelqu'un découvre que le filtre va chercher une adresse interne sur demande, récupère sa clé, et cette clé ouvre tous les placards : des centaines de dossiers clients. En 2019, cela a exposé les données d'environ 106 millions de personnes dans une grande banque américaine, et le régulateur lui a ensuite infligé 80 millions de dollars d'amende. Pourquoi, dans le cloud, la question n'est pas seulement qui peut joindre un service mais ce que sa clé ouvre si on l'emprunte, et comment un rôle étroit par service garde une erreur sur une seule étagère."
summary: "Dans le cloud, chaque service porte une clé. Un jour, l'une d'elles sera empruntée. Un pare-feu dont le rôle pouvait lire tous les espaces de stockage, les données d'environ 106 millions de personnes, 80 millions de dollars d'amende, et les réflexes de moindre privilège qui gardent une erreur de configuration petite."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 25 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Devant le site d'une banque, il y a un filtre, un pare-feu applicatif. Son travail : arrêter les mauvaises requêtes avant qu'elles n'atteignent le site. Pour faire ce travail dans le cloud, il porte une clé, un **rôle**, qui lui permet de lire ses propres réglages.

Quelqu'un remarque qu'on peut demander au filtre d'aller chercher une adresse à sa place, y compris une adresse **interne**, à l'intérieur du cloud. Et à l'une de ces adresses internes, le cloud remet à toute machine qui le demande les identifiants temporaires de son rôle.

Désormais, quelqu'un de l'extérieur tient la clé du filtre. Et cette clé n'était pas faite pour une étagère. Elle pouvait **lister et lire tous les placards de stockage** du compte : des centaines de dossiers de clients, des demandes de carte de crédit, des années d'historique.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-25-le-placard/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 25 : le placard ouvert dans le cloud" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 90 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Capital One, 2019.** En juillet 2019, la banque américaine [a annoncé](https://www.capitalone.com/digital/facts2019/) qu'une personne extérieure avait obtenu les données d'environ **100 millions de personnes aux États-Unis et 6 millions au Canada**, surtout issues de demandes de carte de crédit, dont certains numéros de sécurité sociale et de comptes bancaires. L'accès est passé par un **pare-feu applicatif mal configuré** dans son environnement cloud, dont le rôle avait bien plus de droits que nécessaire, notamment celui de lire le stockage où se trouvaient les données.
- **Le régulateur, 2020.** En août 2020, le régulateur bancaire américain OCC [a infligé une amende de 80 millions de dollars](https://www.occ.treas.gov/news-issuances/news-releases/2020/nr-occ-2020-101.html), non pas pour l'attaque elle-même mais pour **ne pas avoir correctement évalué les risques avant de migrer une partie importante de son informatique vers le cloud public**, ni corrigé les faiblesses à temps.

Rien n'a été « piraté » chez le fournisseur de cloud. Chaque pièce fonctionnait comme configurée. C'est la configuration qui posait problème.

## Le mécanisme, sans jargon

Dans le cloud, les services n'utilisent pas de mots de passe tapés par des gens. Chacun porte un **rôle** : une clé qui dit ce qu'il a le droit de faire. Le rôle du filtre, le rôle du site, le rôle de la sauvegarde.

```mermaid
flowchart LR
  I[Internet] --> F[Filtre]
  F -->|son rôle| R{Qu'ouvre la clé ?}
  R -->|aujourd'hui| ALL[Tous les placards de stockage]
  R -->|devrait| ONE[Ses propres réglages seulement]
```

Il y a donc toujours deux questions, et les équipes ne posent en général que la première :

1. **Qui peut joindre ce service ?** (le pare-feu, les règles réseau)
2. **Si quelqu'un emprunte sa clé, qu'est-ce qu'elle ouvre ?** (les droits du rôle)

La réponse à la seconde, c'est votre vrai rayon d'impact. Un filtre a besoin de lire ses propres réglages, pas les dossiers clients. **Une clé, une étagère.**

<details>
<summary><strong>Pour les techs</strong></summary>

- **La chaîne** : une falsification de requête côté serveur (SSRF) dans un composant exposé, qui atteint le service de métadonnées de l'instance, lequel renvoie les identifiants temporaires du rôle ; le rôle permettait de lister et lire des buckets S3.
- **Durcir les métadonnées** : imposez IMDSv2 (jetons de session, hop limit à 1) sur chaque instance ; bloquez l'accès aux métadonnées depuis les conteneurs qui n'en ont pas besoin.
- **Moindre privilège par rôle** : pas de jokers sur les actions ou les ressources ; limitez au bucket et au préfixe exacts ; utilisez les analyseurs d'accès pour trouver les droits inutilisés et les retirer.
- **Garde-fous** : « block public access » au niveau du compte pour le stockage, des politiques de contrôle de service qui interdisent de rendre un bucket public ou d'attacher des politiques admin, et des politiques de points de terminaison VPC qui restreignent les buckets joignables.
- **Détection** : alertez sur `ListBuckets` / des `GetObject` en masse depuis des rôles inhabituels, sur des identifiants utilisés hors de votre réseau, et sur les pics de transfert de données.
- **Protection des données** : chiffrez avec des clés gérées par vous dont la politique ne fait pas confiance au même rôle large ; isolez les données sensibles dans leur propre compte.
</details>

## Pourquoi ça marche

- **Les rôles sont invisibles.** Personne ne voit une clé accrochée à un service ; c'est une ligne dans une politique.
- **« Faire marcher » veut dire des droits larges.** Les réduire prend du temps, et l'échéance, c'est demain.
- **On pense réseau.** On protège qui peut joindre un service et on oublie ce que le service peut atteindre.
- **Les droits ne font que grandir.** On en ajoute pour un test, une migration, un incident, et on ne les retire jamais.
- **Le cloud va vite.** L'infrastructure se crée par du code en quelques minutes ; la relecture vient après, quand elle vient.

## Les signaux

- Des rôles avec des **jokers** (`*`) sur les actions ou les ressources.
- Un composant exposé (pare-feu, proxy, serveur web) dont le rôle peut **lire des données**.
- Des espaces de stockage **publics**, ou ouverts « temporairement » pour partager un fichier.
- Personne ne sait dire **ce que chaque rôle peut faire**, ni qui en est responsable.
- Aucune alerte quand un rôle se met soudain à **lister tous les buckets** ou à télécharger en masse.

## Ce qu'on fait

**Pour vous**
1. N'ouvrez jamais un espace de stockage à internet, **même une minute**, même pour partager un fichier ; utilisez plutôt un lien signé à durée courte.
2. Quand vous créez un rôle, partez de **rien** et ajoutez seulement ce dont le service a besoin.
3. Pour chaque service que vous construisez, demandez-vous : **si sa clé fuitait demain, que pourrait-on lire ?**

**Pour votre équipe ou votre entreprise**
1. Tenez **la liste de chaque espace de stockage et de chaque rôle**, avec un responsable, revue chaque trimestre.
2. Faites de « qu'ouvre cette clé ? » une question de **conception et de revue de code**.
3. Traitez un passage au cloud comme une **évaluation des risques**, pas seulement comme un projet de migration.

**Pour la plateforme**
1. **Un rôle étroit par service**, limité aux ressources exactes ; retirez les droits inutilisés.
2. **Accès public bloqué par défaut** au niveau du compte, et service de métadonnées durci.
3. **Alertez** sur « tout lister », les téléchargements en masse et les identifiants utilisés depuis l'extérieur.

## Si c'est déjà arrivé

- **Révoquez les sessions du rôle** et renouvelez ses identifiants ; resserrez sa politique avant de le remettre en service.
- **Lisez les journaux d'audit du cloud** pour savoir exactement quels objets ont été listés et lus, et d'où.
- **Identifiez les données** exposées et les personnes concernées ; conservez les journaux.
- **Notifiez** : la CNIL sous 72 h, et les personnes concernées si le risque est élevé.
- Ensuite, **revoyez tous les rôles** du même type, pas seulement celui-ci.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la **Saison 6 : la tête dans le nuage** passe en revue les erreurs habituelles du cloud : **1. Le seau ouvert**, **2. Le jeton du pipeline**, **3. Trop de droits** et **4. Le consentement**. Dans la boutique communautaire, le **Dossier 05 : le rôle trop large** s'inspire de la fuite de la banque en 2019 : dans **1. La revue de configuration**, vous trouvez le rôle, dans **2. La passerelle trop serviable**, vous montrez jusqu'où il mène sans toucher à un seul dossier client, et dans **3. Le moindre privilège**, vous refermez.

{{< alert "circle-info" >}}
**À retenir**

- Dans le cloud, chaque service porte une clé. Un jour, l'une d'elles sera empruntée.
- Demandez ce qu'ouvre chaque clé, pas seulement qui peut joindre le service.
- Une clé, une étagère.
{{< /alert >}}

*Prochain épisode, jeudi : le QR code sur l'horodateur.*

## Sources

- Capital One, [Information on the Capital One cyber incident](https://www.capitalone.com/digital/facts2019/) (juillet 2019)
- Office of the Comptroller of the Currency, [OCC assesses $80 million civil money penalty against Capital One](https://www.occ.treas.gov/news-issuances/news-releases/2020/nr-occ-2020-101.html) (août 2020)
