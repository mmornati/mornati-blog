---
title: "Attaques ordinaires, épisode 35 : les scripts des autres"
categories:
- security
tags:
- security
- web
- supply-chain
- browser-extensions
- ordinary-attacks
date: '2027-02-22T08:00:00+01:00'
draft: false
slug: les-scripts-des-autres
translationKey: ordinary-attacks-35
series:
- Attaques ordinaires
series_order: 35
cover: cover.jpg
showHero: true
description: "Vous tapez votre numéro de carte sur une page de paiement qui a l'air d'être celle de l'entreprise. Mais elle charge des dizaines de scripts venus d'autres sociétés, et chacun tourne avec les mêmes pouvoirs que la page. En 2018, quelques lignes ajoutées à la page de paiement d'une compagnie aérienne ont copié les cartes des clients pendant environ deux semaines (20 millions de livres d'amende) ; en 2024, un script gratuit chargé par plus de 100 000 sites a changé de propriétaire et s'est mis à rediriger des visiteurs ; à Noël 2024, des dizaines d'extensions de navigateur ont été détournées en une nuit. Pourquoi le code emprunté est risqué, et comment n'inviter que ceux qu'on connaît."
summary: "Une page de paiement qui charge des dizaines de scripts d'autres sociétés, un service de script gratuit racheté puis piégé, des extensions de navigateur détournées à Noël. Pourquoi du code récupéré ailleurs peut changer à tout moment, et la liste, l'hébergement, l'empreinte et la politique qui le gardent sous contrôle."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 35 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vous tapez votre numéro de carte sur une page de paiement. Elle a l'air d'être celle de l'entreprise, avec son logo et son cadenas.

Mais en coulisses, cette page charge **des dizaines de scripts venus d'autres sociétés** : statistiques, discussion, publicité, polices, tests A/B. Personne dans l'entreprise ne les a écrits, et peu de gens en connaissent la liste complète.

Et chacun tourne **avec les mêmes pouvoirs que la page**. Il peut lire ce que vous tapez.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-35-les-scripts/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 35 : les scripts des autres" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 98 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **British Airways, 2018.** Des attaquants ont modifié un script utilisé par le site et l'application de la compagnie, pour que les données de paiement tapées par les clients partent aussi vers un serveur qu'ils contrôlaient, pendant environ deux semaines. L'autorité britannique de protection des données [a infligé 20 millions de livres d'amende](https://techcrunch.com/2020/10/16/uks-ico-downgrades-british-airways-data-breach-fine-to-20m-after-originally-setting-it-at-184m/) à British Airways en 2020 ; elle a compté 429 612 clients et salariés touchés.
- **polyfill.io, 2024.** Un service gratuit qui distribuait un script de compatibilité très utilisé a été racheté par un nouveau propriétaire. En juin 2024, des chercheurs ont découvert qu'il [servait du code modifié](https://www.bleepingcomputer.com/news/security/polyfillio-javascript-supply-chain-attack-impacts-over-100K-sites/) qui redirigeait certains visiteurs sur mobile vers des sites d'arnaques et de paris. Plus de 100 000 sites le chargeaient.
- **Extensions de navigateur, Noël 2024.** Un mail d'hameçonnage se faisant passer pour le Chrome Web Store a poussé des développeurs d'extensions à donner accès à leur compte. L'entreprise de sécurité Cyberhaven [a décrit](https://www.cyberhaven.com/engineering-blog/cyberhavens-preliminary-analysis-of-the-recent-malicious-chrome-extension) comment une version piégée de son extension a été poussée aux utilisateurs le 25 décembre ; des chercheurs ont ensuite trouvé [des dizaines d'autres extensions](https://www.techtarget.com/searchsecurity/news/366617636/Dozens-of-Chrome-extensions-hacked-in-threat-campaign) touchées par la même campagne.

## Le mécanisme, sans jargon

Un script chargé d'ailleurs **n'est pas une copie**. Il est **récupéré à chaque visite**, sur le serveur de quelqu'un d'autre.

```mermaid
flowchart LR
  V[Un visiteur ouvre votre page de paiement] --> P[Votre page]
  P -- à chaque visite --> T[Script sur le serveur de quelqu'un d'autre]
  T -. modifié cette nuit .-> X[Même script, qui copie maintenant ce qui est tapé]
  X --> P
```

Donc celui qui contrôle ce serveur, le fournisseur, un nouveau propriétaire, ou un attaquant qui y est entré, **peut le modifier à tout moment, pour tout le monde**, sans toucher à votre site. Votre relecture de code ne le voit jamais, parce qu'il n'est pas dans votre code.

C'est pareil pour les **extensions de navigateur** : elles peuvent lire les pages que vous visitez, et elles se mettent à jour toutes seules. Un compte de développeur détourné, c'est une mise à jour poussée à tous les utilisateurs en une nuit.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Inventaire** : lister chaque script tiers des pages sensibles (connexion, paiement, compte), avec un responsable et une raison ; les gestionnaires de balises comptent, et ce qu'ils chargent aussi.
- **Héberger soi-même** les scripts qu'on peut, figés sur une version relue ; pour ceux qui doivent rester externes, utiliser **Subresource Integrity** (attribut `integrity` avec un hash) pour qu'un fichier modifié soit refusé.
- **Content Security Policy** : restreindre `script-src` et `connect-src` aux origines connues sur les pages de paiement ; commencer en mode report-only et collecter les violations. PCI DSS v4.0 (exigences 6.4.3 et 11.6.1) demande désormais un inventaire, une autorisation et une détection des changements des scripts de la page de paiement.
- **Isoler le paiement** : utiliser les champs ou la page hébergés du prestataire de paiement, pour que les données de carte ne passent jamais par une page qui porte vos scripts marketing.
- **Surveillance** : surveiller les changements des scripts servis aux vrais navigateurs (pas seulement votre dépôt), et les nouvelles destinations sortantes.
- **Extensions** : en entreprise, gérer les extensions par liste autorisée via les stratégies du navigateur ; relire leurs permissions ; pour vos propres extensions, protéger les comptes de développeur par une MFA résistante à l'hameçonnage et surveiller les publications inattendues.
- **Domaines** : quand un service tiers change de propriétaire ou ferme, le retirer ; les domaines abandonnés se rachètent.
</details>

## Pourquoi ça marche

- **Ajouter un script, c'est facile.** Une ligne, souvent ajoutée par le marketing, pas par les développeurs.
- **Personne ne tient la liste.** Les scripts tiers s'empilent au fil des ans.
- **Ils changent sans prévenir.** Le fichier sur leur serveur n'est pas dans votre dépôt.
- **Les extensions se mettent à jour seules.** Les utilisateurs vérifient rarement ce qui a changé.
- **Les services gratuits changent de mains.** Un nouveau propriétaire récupère tous les sites qui les chargent.

## Les signaux

- Une page de paiement ou de connexion qui charge des scripts depuis **beaucoup de domaines différents**.
- Des scripts que **personne ne sait expliquer**, ou venant d'un service qui a changé de propriétaire.
- De nouvelles **connexions sortantes** depuis vos pages vers des domaines inconnus.
- Une extension qui demande **de nouvelles permissions**, ou change de nom ou de comportement après une mise à jour.
- Des clients qui signalent **des fraudes après un achat** sur votre site.

## Ce qu'on fait

**Pour vous**
1. Gardez **peu d'extensions de navigateur**, d'éditeurs connus, et supprimez celles que vous n'utilisez pas.
2. Payez avec une **carte virtuelle** ou l'application de votre banque quand c'est possible ; surveillez vos relevés.
3. Si une extension change soudain ou demande plus de permissions, **supprimez-la**.

**Pour votre équipe ou votre entreprise**
1. **Listez les scripts extérieurs** de vos pages importantes, avec un responsable et une raison.
2. **Retirez** ceux que personne n'utilise, outils marketing compris.
3. N'autorisez qu'une **liste d'extensions** sur les navigateurs de travail.

**Si vous êtes tech**
1. **Hébergez vous-mêmes** les scripts nécessaires, ou verrouillez-les par empreinte (Subresource Integrity).
2. **Limitez ce qu'une page a le droit de charger** et où elle peut envoyer des données (Content Security Policy).
3. Utilisez les **champs hébergés** du prestataire de paiement, pour que les données de carte ne croisent jamais vos scripts marketing.

## Si c'est déjà arrivé

- **Retirez ou remplacez** le script tout de suite, et purgez caches et CDN.
- **Établissez la période** : depuis quand la version modifiée était servie, et sur quelles pages.
- **Prévenez le prestataire de paiement** et les banques, pour qu'ils surveillent ou refassent les cartes.
- **Notifiez** la CNIL sous 72 h et les personnes concernées.
- Ensuite, revoyez comment les scripts arrivent sur vos pages, et qui les approuve.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la boutique communautaire a trois dossiers sur ce thème : **Dossier 34 : le passager clandestin** (inspiré de la compagnie aérienne), **Dossier 16 : le script des autres** (inspiré du service de script gratuit, jusqu'à *Ne charger que ce qu'on a vérifié*) et **Dossier 46 : l'extension de Noël** (*L'avis de la boutique*, *Version 3.10.4*).

{{< alert "circle-info" >}}
**À retenir**

- Chaque script sur votre page est un invité qui a les clés.
- N'invitez que ceux que vous connaissez, et verrouillez leur version.
- Vos extensions de navigateur sont des invités aussi.
{{< /alert >}}

*Prochain épisode, mercredi : après la fuite, qui prévenir et en combien de temps.*

{{< hunt n=5 >}}

## Sources

- TechCrunch, [UK's ICO downgrades British Airways data breach fine to £20M](https://techcrunch.com/2020/10/16/uks-ico-downgrades-british-airways-data-breach-fine-to-20m-after-originally-setting-it-at-184m/) (octobre 2020)
- BleepingComputer, [Polyfill.io JavaScript supply chain attack impacts over 100K sites](https://www.bleepingcomputer.com/news/security/polyfillio-javascript-supply-chain-attack-impacts-over-100K-sites/) (juin 2024)
- Cyberhaven, [Cyberhaven's preliminary analysis of the recent malicious Chrome extension](https://www.cyberhaven.com/engineering-blog/cyberhavens-preliminary-analysis-of-the-recent-malicious-chrome-extension) (décembre 2024)
- TechTarget, [Dozens of Chrome extensions hacked in threat campaign](https://www.techtarget.com/searchsecurity/news/366617636/Dozens-of-Chrome-extensions-hacked-in-threat-campaign) (janvier 2025)
