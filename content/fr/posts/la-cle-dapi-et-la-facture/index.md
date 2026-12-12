---
title: "Attaques ordinaires, épisode 28 : la clé d'API et la facture"
categories:
- security
tags:
- security
- cloud
- api-keys
- secrets
- ai
- ordinary-attacks
date: '2027-02-08T08:00:00+01:00'
draft: false
slug: la-cle-dapi-et-la-facture
translationKey: ordinary-attacks-28
series:
- Attaques ordinaires
series_order: 28
cover: cover.jpg
showHero: true
description: "La facture cloud du petit prototype d'IA de l'équipe, c'est d'habitude vingt euros par mois ; ce mois-ci, elle se compte en milliers et monte encore, parce qu'une clé oubliée dans du vieux code fait tourner des modèles d'IA payants jour et nuit pour quelqu'un d'autre. En 2024, des chercheurs ont baptisé ça LLMjacking, avec une estimation dans le pire des cas de plus de 46 000 dollars par jour. Pourquoi une clé d'API est un robinet que n'importe qui peut ouvrir, où les clés fuient, et pourquoi la vraie question est combien une clé peut dépenser avant que quelqu'un s'en aperçoive."
summary: "Une clé oubliée dans un vieux prototype, trouvée par un robot, revendue, et utilisée pour faire tourner l'IA de quelqu'un d'autre sur votre facture. Le LLMjacking, les estimations des chercheurs, et les réflexes qui mettent un budget, une alerte et une date de fin sur chaque clé."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 28 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Lundi, 9 h 04. La facture cloud du petit prototype d'IA de l'équipe, celui monté pendant un hackathon au printemps dernier, c'est d'habitude vingt euros par mois.

Ce mois-ci, elle se compte en milliers. Et le compteur **monte encore**, chaque heure.

Personne dans l'équipe n'a touché au prototype depuis des mois. Mais sa clé, une clé d'API qui donne accès à des modèles d'IA payants, traînait encore dans un vieux fichier de configuration. Quelqu'un l'a trouvée, et s'en sert **jour et nuit**, pour lui-même et pour d'autres à qui il revend l'accès.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-28-la-facture/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 28 : la clé d'API et la facture" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 93 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **LLMjacking, mai 2024.** L'équipe de recherche de Sysdig [a décrit une attaque](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/) où des identifiants cloud volés servaient à utiliser des modèles d'IA hébergés chez des fournisseurs cloud, aux frais du propriétaire du compte, et l'a baptisée **LLMjacking**. L'accès était aussi revendu à d'autres. Leur estimation dans le pire des cas pour une victime : **plus de 46 000 dollars par jour**.
- **Pire avec les modèles récents, septembre 2024.** Un [article de suivi](https://sysdig.com/blog/growing-dangers-of-llmjacking) a relevé cette estimation à **plus de 100 000 dollars par jour** avec les modèles les plus chers, et décrit des attaquants qui s'adaptent vite : vérifier quels modèles une clé peut atteindre, les activer, effacer leurs traces.

Ce sont des estimations de chercheurs sur ce qu'une clé ouverte peut coûter, pas des totaux de pertes constatées. Mais le mécanisme est simple, et il n'a pas besoin de l'IA pour marcher : toute clé qui dépense de l'argent fonctionne pareil.

## Le mécanisme, sans jargon

Une clé d'API, c'est un **robinet**. Celui qui la tient peut l'ouvrir, et **c'est vous qui payez l'eau**.

```mermaid
flowchart LR
  L[La clé fuit : code, capture, vieux projet] --> B[Des robots la trouvent]
  B --> U[Modèles d'IA payants, jour et nuit]
  U --> F[Votre facture]
  C[Budget, alerte, date de fin] -. plafonne .-> U
```

Les clés fuient de façon banale : poussées dans un dépôt de code, collées dans une discussion, visibles sur une capture d'écran ou une vidéo de démo, oubliées dans un prototype que plus personne ne surveille. Et **des robots les cherchent toute la journée**, sur les sites de code publics et ailleurs, quelques minutes après une fuite.

Alors la question n'est pas seulement *où est la clé ?* C'est **combien elle peut dépenser avant que quelqu'un s'en aperçoive ?** Une clé sans budget, sans alerte et sans date d'expiration, c'est un robinet sans limite.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Chaîne typique** : une clé d'accès cloud ou une clé de fournisseur d'IA à longue durée de vie exposée (dépôt, journaux de CI, image de conteneur, code côté client, appli exploitée) ; validation automatique de la clé ; inventaire des modèles accessibles ; parfois activation de modèles désactivés ; puis trafic via un reverse proxy qui revend l'accès.
- **Pas de clés à longue durée de vie** : identité de charge de travail et identifiants de courte durée ; les secrets restants dans un coffre avec rotation ; jamais de clé de fournisseur dans un navigateur ou une appli mobile, on passe par son propre backend.
- **Moindre privilège pour l'IA** : limiter le rôle aux modèles et actions nécessaires ; interdire aux rôles applicatifs l'activation de modèles et les actions d'administration du même genre ; des comptes séparés par projet.
- **Garde-fous de dépense** : budgets et alertes d'anomalie par compte et par projet, quotas par clé, plafonds de dépense côté fournisseur quand ils existent ; traiter un pic de coût comme une alerte de sécurité, pas comme un sujet comptable.
- **Détection** : détection de secrets avec protection au push dans les dépôts ; alertes sur des appels de modèles depuis des régions ou IP inhabituelles, ou en volume inhabituel ; journalisation des appels aux API d'IA.
- **Hygiène** : un inventaire des clés avec des responsables ; supprimer clés et comptes des prototypes morts.
</details>

## Pourquoi ça marche

- **Les prototypes s'oublient.** Le hackathon est fini ; la clé, non.
- **Les clés n'expirent pas** par défaut, et plus personne n'en est responsable quand le projet s'arrête.
- **Les robots sont plus rapides que les gens.** Une clé qui fuit est testée en quelques minutes.
- **Personne ne surveille les petits comptes.** Les comptes de test n'ont souvent aucune alerte de budget.
- **L'IA coûte cher à l'appel.** Une clé qui coûtait peu peut brûler des milliers d'euros très vite.

## Les signaux

- Un **pic de coût** sur un compte ou un projet censé être calme.
- Des **modèles d'IA activés** que l'équipe n'a jamais demandés, ou des appels depuis des **régions** que vous n'utilisez pas.
- Des clés **de plus d'un an**, ou sans responsable connu.
- Des clés dans **le code, les journaux de CI ou les applis clientes**, signalées par la détection de secrets (ou jamais analysées).
- Des comptes cloud **sans budget ni alerte**.

## Ce qu'on fait

**Pour vous**
1. **Ne collez jamais une clé** dans du code, une discussion, un ticket ou une capture d'écran. Utilisez le coffre ou l'environnement prévu par l'équipe.
2. Quand un projet se termine, **supprimez ses clés** et fermez ses accès.
3. Si vous pensez qu'une clé a fuité, **dites-le tout de suite** : la révoquer ne coûte rien, attendre coûte cher.

**Pour votre équipe ou votre entreprise**
1. **Un budget et une alerte sur chaque compte cloud**, même les petits comptes de test, avec quelqu'un qui la reçoit.
2. **Un inventaire des clés** avec un responsable et une date de fin.
3. Traitez un pic de coût inexpliqué comme **un incident de sécurité**.

**Pour la plateforme**
1. **Des identifiants de courte durée** et un coffre ; aucune clé de fournisseur côté client.
2. Des clés **limitées à un modèle** et un projet, avec des quotas et des **plafonds de dépense**.
3. **La détection de secrets** avec protection au push, et des alertes sur un usage inhabituel de l'IA.

## Si c'est déjà arrivé

- **Révoquez la clé maintenant**, puis cherchez-en d'autres au même endroit.
- **Vérifiez ce qui a été activé** : modèles, nouveaux rôles, nouveaux utilisateurs ; désactivez ce que vous n'avez pas demandé.
- **Lisez les journaux** pour savoir depuis quand et d'où elle a été utilisée.
- **Contactez le support du fournisseur** cloud ou d'IA : expliquez qu'il s'agit d'un abus ; certains réexaminent les frais.
- Ensuite, **corrigez la fuite** : retirer la clé de l'historique, renouveler les secrets liés, et ajouter les garde-fous ci-dessus.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 11 : le robinet ouvert** de la boutique communautaire s'inspire de l'attaque de 2024 : dans **1. La facture**, vous lisez une facture comme un journal, dans **2. Le robinet ouvert**, vous trouvez la clé oubliée et mesurez ce qu'elle peut dépenser, et dans **3. Un budget sur le robinet**, vous lui donnez des limites. La dernière mission raconte les faits, source à l'appui.

{{< alert "circle-info" >}}
**À retenir**

- Une clé sans limite, c'est un robinet ouvert.
- Donnez à chaque clé un budget, une alerte, et une date de fin.
- Un pic de coût, c'est une alerte de sécurité.
{{< /alert >}}

*Prochain épisode, mercredi : la vieille porte que personne n'a fermée.*

## Sources

- Sysdig, [LLMjacking: Stolen Cloud Credentials Used in New AI Attack](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/) (mai 2024)
- Sysdig, [The Growing Dangers of LLMjacking: Evolving Tactics and Evading Sanctions](https://sysdig.com/blog/growing-dangers-of-llmjacking) (septembre 2024)
