---
title: "Attaques ordinaires, épisode 20 : votre maillon faible est chez votre prestataire"
categories:
- security
tags:
- security
- supply-chain
- third-party-risk
- oauth
- saas
- ordinary-attacks
date: '2027-01-23T08:00:00+01:00'
draft: false
slug: votre-maillon-faible-est-chez-votre-prestataire
translationKey: ordinary-attacks-20
series:
- Attaques ordinaires
series_order: 20
cover: cover.jpg
showHero: true
description: "Il y a deux ans, le marketing a branché un module de chat sur la base clients d'un clic sur « Autoriser » ; cette nuit, chez l'éditeur du module, quelqu'un vole sa clé d'accès ; au matin, tous les tickets du support ont été copiés, y compris ceux où des gens avaient collé des mots de passe. En 2013, une chaîne de magasins a perdu environ 40 millions de cartes par l'accès de son prestataire de réfrigération ; en 2025, des jetons volés chez l'éditeur d'un outil de chat ont ouvert d'un coup les bases clients de nombreuses entreprises. Pourquoi chaque prestataire qui a un accès détient une de vos clés, et les trois questions à poser pour chacun : qu'est-ce qu'elle ouvre, jusqu'à quand, et qui remarquerait qu'on s'en sert la nuit ?"
summary: "Votre sécurité ne s'arrête pas à vos murs : elle inclut chaque clé confiée à un prestataire, une appli SaaS ou une intégration. L'accès d'un frigoriste derrière un vol de 40 millions de cartes, un connecteur de chat qui a vidé les CRM de plusieurs entreprises, et comment éviter que la mauvaise journée d'un prestataire devienne la vôtre."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 20 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Il y a deux ans, l'équipe marketing a branché un module de chat sur la base clients de l'entreprise, pour répondre plus vite aux visiteurs. Un écran d'autorisation est apparu : *ChatWidget veut lire et exporter toutes les fiches, accéder aux tickets du support, accès hors ligne.* Un clic sur **Autoriser**, et ça marchait. Personne n'y a repensé depuis.

Cette nuit, chez l'éditeur du module, quelqu'un s'introduit et vole les clés d'accès des intégrations de ses clients. Chez vous, rien ne se passe : la clé est valide, les requêtes ressemblent au trafic habituel du module.

À 2 h 14, un export démarre : 48 210 tickets du support. Au matin, tout est parti, y compris le ticket 8812, où un client, pour bien faire, avait collé un mot de passe administrateur.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-20-le-prestataire/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 20 : votre maillon faible est chez votre prestataire" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 88 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Une chaîne de magasins et son frigoriste, 2013.** Fin 2013, des attaquants ont volé les données d'environ 40 millions de cartes bancaires dans les caisses de Target, la chaîne de magasins américaine. Leur porte d'entrée, comme l'a révélé [Krebs on Security](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/), était l'accès réseau d'un petit prestataire de chauffage et de réfrigération, qui s'en servait pour la facturation et le suivi de chantiers. Depuis cet accès prestataire, les attaquants ont progressé jusqu'aux systèmes de paiement.
- **L'intégration d'un outil de chat, 2025.** En août 2025, des attaquants ont volé les jetons OAuth que l'outil de chat Drift, de Salesloft, utilisait pour se connecter aux instances Salesforce de ses clients. Selon [l'équipe de renseignement sur les menaces de Google](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift), ils s'en sont servis pour exporter de gros volumes de données depuis les CRM de nombreuses entreprises, puis y ont cherché les clés d'accès, mots de passe et jetons que des gens avaient collés dans des fiches et des tickets. Salesforce lui-même n'a pas été piraté ; les jetons étaient simplement valides.

Dans les deux cas, les défenses des victimes n'ont pas été enfoncées. Les attaquants sont entrés avec une clé qu'un prestataire détenait légitimement.

## Le mécanisme, sans jargon

Chaque prestataire qui a un accès à vos systèmes détient **une de vos clés** : le compte VPN du mainteneur, l'accès du prestataire de paie, l'appli SaaS branchée sur votre messagerie, l'intégration connectée à votre CRM. Si ce prestataire se fait voler, la clé marche aussi bien pour le voleur, et vos alarmes voient un visiteur familier.

```mermaid
flowchart LR
  V[Prestataire volé] --> K[Sa clé vers vos systèmes]
  K --> Y[Vos systèmes : clé valide, aucune alarme]
  Y --> D[Données exportées]
  K -. périmètre limité .-> S[Seulement ce que la tâche demande]
  K -. date de fin .-> E[Clé expirée : rien]
```

Alors pour chaque clé confiée, trois questions :

1. **Qu'est-ce qu'elle ouvre ?** « Lire et exporter toutes les fiches » pour un module de chat, c'est beaucoup.
2. **Jusqu'à quand ?** « Accès hors ligne, sans expiration » veut dire pour toujours, bien après que tout le monde l'a oubliée.
3. **Qui remarquerait qu'on s'en sert la nuit ?** Un export de 48 000 tickets à 2 h du matin devrait réveiller quelqu'un.

Moins chaque clé ouvre de portes, moins une clé volée coûte cher.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Inventoriez les autorisations OAuth et applis connectées** dans chaque SaaS (CRM, messagerie, stockage, forge) : qui a autorisé quoi, avec quels scopes, dernière utilisation. Révoquez l'inutilisé.
- **Réduisez les scopes** : lecture seule quand c'est possible, objets précis plutôt qu'« accès complet », pas de `offline_access` / jetons de rafraîchissement sauf nécessité.
- **Restrictions d'IP et politiques de session** sur les applis connectées quand la plateforme le permet, pour qu'un jeton volé ne marche que depuis les plages connues de l'éditeur.
- **Surveillez l'usage de l'API** : requêtes en masse, objets inhabituels, exports hors heures ouvrées ; la plupart des SaaS exposent des journaux d'événements que personne ne lit.
- **Les secrets n'ont rien à faire dans les tickets** : scannez CRM, support et chat à la recherche de clés et mots de passe, changez ce que vous trouvez, et ajoutez une règle DLP ou un avertissement.
- **Accès réseau des prestataires** : segmenté, limité dans le temps, avec MFA, via un bastion, jamais un accès à plat au réseau interne (la leçon de 2013).
- **Contrats** : délais de notification en cas d'incident, droit d'audit, et un contact nommé pour le jour où ça arrive.
</details>

## Pourquoi ça marche

- **Un clic sur « Autoriser ».** Brancher une appli prend quelques secondes ; personne ne lit les droits demandés.
- **Personne ne tient la liste.** Le marketing a branché le module, l'informatique ne sait pas qu'il existe, l'éditeur a changé de mains depuis.
- **Une clé valide ne déclenche rien.** Les outils de sécurité cherchent des effractions, pas une intégration connue qui fait un gros export.
- **Les tickets deviennent des coffres.** Clients et collègues collent mots de passe et clés dans les échanges avec le support « pour gagner du temps ».
- **Petits prestataires, grands accès.** Le budget sécurité du prestataire est une fraction du vôtre, mais sa clé ouvre votre porte.

## Les signaux

- Des **applis connectées** que personne ne sait expliquer, ou dont le responsable est parti.
- Des intégrations avec **accès complet et sans expiration** pour une tâche qui en demande une petite partie.
- Des **exports en masse** ou appels d'API à des heures inhabituelles depuis une intégration.
- Des comptes prestataires avec accès à **tout le réseau interne**.
- Des **mots de passe ou clés** dans des tickets, des conversations ou des notes du CRM.

## Ce qu'on fait

**Pour vous**
1. **Ne collez jamais un mot de passe ou une clé d'accès** dans un ticket, un chat ou un e-mail, même avec le support. Utilisez le canal sécurisé du fournisseur, ou changez le mot de passe juste après.
2. Avant de brancher une appli sur votre compte pro, **lisez ce qu'elle demande**, et demandez à l'informatique si c'est plus que nécessaire.
3. Si un prestataire annonce une fuite, **prenez-le au sérieux** : changez ce qu'il a pu voir.

**Pour votre équipe ou votre entreprise**
1. Tenez **la liste de tous les prestataires et applis connectées** qui ont accès à vos outils : ce qu'ils ouvrent, qui en est responsable, quand ça se termine.
2. Donnez **le minimum de droits**, une **date de fin**, et revoyez la liste chaque trimestre.
3. Demandez aux prestataires de **vous prévenir en quelques jours** en cas d'incident, et sachez qui appeler.

**Si vous êtes tech**
1. **Alertez sur les exports inhabituels** et l'usage de l'API par les intégrations.
2. **Renouvelez régulièrement les jetons d'intégration**, et révoquez ceux que personne n'utilise.
3. **Scannez tickets et CRM** à la recherche de secrets, et changez ce que vous trouvez.

## Si c'est déjà arrivé

- **Révoquez tout de suite les jetons et comptes du prestataire** ; rebranchez plus tard, avec moins de droits.
- **Lisez les journaux d'API et d'audit** de la plateforme pour voir ce qui a été interrogé et exporté, et quand.
- **Cherchez des secrets dans les données exportées** (clés, mots de passe, jetons) et changez-les tous : c'est ce que les attaquants essaieront ensuite.
- **Évaluez et notifiez** : si des données personnelles sont sorties, les obligations habituelles s'appliquent (CNIL sous 72 h), même si le trou était chez le prestataire.
- Ensuite, **revoyez chaque appli connectée**, pas seulement celle-ci.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), trois dossiers de la boutique communautaire traitent ce sujet côté défense. Le **Dossier 36 : le frigoriste** s'inspire du vol de cartes de 2013 : vous suivez les données des caisses jusqu'à la sortie, puis remontez jusqu'au compte d'un prestataire qui n'aurait jamais dû les voir. Le **Dossier 41 : le connecteur du chat** est le cas de 2025 : dans **1. Le jeton de Converso**, vous lisez le journal de l'API et retirez le jeton, et dans **2. Ce que disaient les tickets**, vous cherchez dans les tickets exportés les clés que des gens y avaient collées. Le **Dossier 13 : le fichier de diagnostic** montre un autre chemin par un fournisseur : une session d'administrateur tirée d'un fichier joint à un ticket chez un fournisseur d'identité.

{{< alert "circle-info" >}}
**À retenir**

- Chaque prestataire qui a un accès détient une de vos clés.
- Pour chacun : qu'est-ce qu'elle ouvre, jusqu'à quand, qui verrait qu'on s'en sert la nuit ?
- Jamais de secret collé dans un ticket ou un chat.
{{< /alert >}}

*Prochain épisode, lundi : la panne sans attaquant.*

## Sources

- Krebs on Security, [Target hackers broke in via HVAC company](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/) (février 2014)
- Google Threat Intelligence Group, [Widespread data theft targets Salesforce instances via Salesloft Drift](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) (août 2025)
