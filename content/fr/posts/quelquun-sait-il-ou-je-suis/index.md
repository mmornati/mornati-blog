---
title: "Attaques ordinaires, épisode 27 : quelqu'un sait-il où je suis ?"
categories:
- security
tags:
- security
- privacy
- stalkerware
- trackers
- ordinary-attacks
date: '2027-02-06T08:00:00+01:00'
draft: false
slug: quelquun-sait-il-ou-je-suis
translationKey: ordinary-attacks-27
series:
- Attaques ordinaires
series_order: 27
cover: cover.jpg
showHero: true
description: "Depuis des semaines, elle a une impression : il semble toujours savoir où elle est ; un soir, son téléphone affiche une alerte, une balise inconnue se déplace avec elle, et elle est dans la doublure de son sac. En 2024, Apple et Google ont ajouté la même alerte anti-pistage sur iPhone et Android, et en 2023 un seul éditeur de sécurité a trouvé des logiciels espions sur les téléphones de 31 031 de ses utilisateurs. Les trois chemins habituels pour savoir où vous êtes (une balise, une appli, un compte partagé), les signaux, et pourquoi, quand on a peur, la sécurité passe avant le ménage."
summary: "Une balise dans un sac, une appli que personne ne se souvient d'avoir installée, un compte partagé qui partage encore une position. Reconnaître les signes que quelqu'un vous suit à travers vos appareils, et pourquoi le bon ordre est : parler à quelqu'un, faire un plan, et seulement ensuite faire le ménage."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 27 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

{{< alert "triangle-exclamation" >}}
**Si vous êtes en danger maintenant, appelez le 17 ou le 112**, ou envoyez un SMS au 114. Pour parler à quelqu'un : le **3919** (Violences Femmes Info), gratuit et anonyme, 24 h/24. Cet épisode parle de reconnaître les signes, pas de la façon de surveiller quelqu'un.
{{< /alert >}}

## La scène

Depuis des semaines, elle a une impression. Son ex semble toujours savoir où elle est : le café du mardi, chez sa sœur le dimanche. Elle se dit qu'elle se fait des idées.

Un soir, son téléphone affiche une alerte : *une balise inconnue se déplace avec vous.* Elle vide son sac. Dans la doublure, une petite pastille ronde.

Et elle commence à se demander : s'il y en avait une dans son sac, **et dans son téléphone ?**

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-27-ou-je-suis/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 27 : quelqu'un sait-il où je suis ?" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 87 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Les balises, 2024.** De petites balises Bluetooth faites pour retrouver ses clés ont aussi été glissées dans les sacs et les voitures d'autres personnes. En mai 2024, [Apple et Google ont livré une alerte commune](https://www.apple.com/fr/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/) sur iPhone (iOS 17.5) et Android (6.0 et plus) : si une balise inconnue se déplace avec vous dans le temps, votre téléphone vous prévient, quelle que soit la marque du téléphone auquel elle est liée.
- **Les logiciels espions, 2023.** Dans son rapport [State of Stalkerware 2023](https://securelist.com/state-of-stalkerware-2023/112135/), l'éditeur de sécurité Kaspersky a compté **31 031** de ses propres utilisateurs chez qui une appli espionne a été trouvée sur le téléphone, dans 175 pays. Ce ne sont que les clients d'un seul éditeur ; des membres de la Coalition Against Stalkerware estiment que le vrai chiffre pourrait être bien plus élevé.

La plupart du temps, la personne derrière n'est pas un inconnu. C'est un conjoint, un ex, un proche : quelqu'un qui a eu le téléphone entre les mains une fois, ou qui connaît un mot de passe.

## Le mécanisme, sans jargon

Il y a trois chemins habituels pour savoir où vous êtes :

1. **Une balise dans vos affaires** : un sac, un manteau, une voiture.
2. **Une appli sur votre téléphone**, installée pendant qu'il était déverrouillé, qui envoie votre position, vos messages ou vos appels.
3. **Un compte partagé** qui partage encore votre position : un partage familial, un compte cloud dont il connaît le mot de passe, l'appli de la voiture, une montre connectée.

```mermaid
flowchart LR
  F[Je me sens surveillée] --> T[En parler à un proche ou au 3919]
  T --> P[Faire un plan de sécurité]
  P --> C[Ensuite : vérifier et faire le ménage]
  F -. tout retirer tout de suite .-> W[La personne peut s'en apercevoir]
```

Chacun peut se trouver. Mais voici ce qui compte : **le retirer peut prévenir la personne qui l'a mis**. Une balise qui ne bouge plus, une appli qui n'envoie plus rien, un mot de passe qui change d'un coup : elle s'en aperçoit. Si cette personne est violente, le moment où on la coupe peut être le plus dangereux.

Alors, quand on a peur, l'ordre est : **parler à quelqu'un, faire un plan, puis faire le ménage.**

<details>
<summary><strong>Pour les techs</strong></summary>

- **Les alertes anti-pistage** suivent la spécification commune Apple/Google « Detecting Unwanted Location Trackers », désormais à l'IETF. Les téléphones peuvent aussi rechercher manuellement les balises inconnues à proximité.
- **Les logiciels espions** demandent en général un accès physique à un téléphone déverrouillé. Sur Android, ils se cachent souvent derrière une appli d'allure système avec des droits d'accessibilité ou d'administration ; sur iPhone, la surveillance passe plus souvent par le compte iCloud (sauvegardes, partage de position) que par une appli installée.
- **La surveillance par les comptes** est la plus fréquente et la moins visible : partage de position, groupes familiaux, règles de transfert, appareils connectés et sessions actives.
- **Vérifier sans danger**, c'est vérifier depuis un autre appareil si possible, sans rien changer encore, et noter ce qu'on trouve (captures d'écran) comme preuves.
- **Pour qui conçoit des applis et des plateformes** : rendez le partage visible et vérifiable (qui voit quoi, depuis quand), prévenez lors d'un nouvel appareil ou d'une nouvelle session, et évitez les fonctions silencieuses que seul un côté de la relation peut voir. La Coalition Against Stalkerware publie des critères de détection pour les éditeurs.
</details>

## Pourquoi ça marche

- **La proximité.** La personne a souvent eu accès au téléphone, au sac, aux mots de passe.
- **Des outils légitimes.** Partage familial, « localiser mon appareil », contrôle parental : les mêmes fonctions, retournées contre quelqu'un.
- **Le doute.** On dit à la victime qu'elle est paranoïaque, et elle finit par le croire.
- **Des réglages invisibles.** Partage de position, appareils connectés et sessions sont enfouis au fond des menus.
- **La honte et la peur.** On hésite à en parler, alors la situation dure.

## Les signaux

- Quelqu'un **sait des choses** qu'il ne devrait pas savoir : où vous étiez, qui vous avez vu, ce que vous avez écrit.
- Une **alerte de balise inconnue**, ou un bip venant d'un objet qui n'est pas à vous.
- Une appli que vous **ne vous souvenez pas d'avoir installée**, ou avec des autorisations inhabituelles.
- Vos comptes montrent des **appareils ou des sessions** que vous ne reconnaissez pas, ou votre position est partagée avec quelqu'un.
- Le téléphone a été **hors de vos mains** avec cette personne autour, surtout déverrouillé.

## Ce qu'on fait

**Pour vous**
1. **N'ignorez jamais une alerte de balise.** Notez l'heure et le lieu ; faites une capture d'écran.
2. Quand vous pouvez le faire sans risque, vérifiez **qui voit votre position** et **quels appareils sont connectés** à vos comptes principaux.
3. Si vous avez peur de la personne, **parlez au 3919 avant de retirer quoi que ce soit** : on vous aidera à faire un plan et à garder des preuves.

**Pour votre équipe ou votre entreprise**
1. **Écoutez sans juger** un collègue qui dit se sentir surveillé. C'est rarement de la paranoïa.
2. Connaissez les **numéros d'aide** et le soutien qu'offre votre entreprise (RH, assistante sociale, congés).
3. **Appareils de l'entreprise** : pas de suivi des salariés sans base légale claire et sans transparence.

**Si vous êtes tech**
1. Dans vos produits, rendez le partage **visible** : qui voit la position, depuis quand, et comment l'arrêter.
2. **Prévenez** lors d'un nouvel appareil, d'une nouvelle session, d'un nouveau partage.
3. Quand on vous demande de « regarder un téléphone », regardez **avec la personne**, de son côté, et ne changez rien tant qu'il n'y a pas de plan.

## Si c'est déjà arrivé

- **Votre sécurité d'abord.** En cas de danger, appelez le 17 ou le 112.
- **Appelez le 3919**, gratuit et anonyme ; les associations du réseau peuvent aussi vous aider pour le volet numérique.
- **Gardez des preuves** : captures des alertes, la balise elle-même (dans un lieu sûr, loin de vous), des notes datées.
- **Portez plainte** : suivre quelqu'un avec une balise cachée ou un logiciel espion est un délit.
- Ensuite, **avec de l'aide**, faites le ménage : supprimer l'appli ou réinitialiser le téléphone, changer les mots de passe depuis un appareil sûr, revoir les partages et les sessions.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **La Pastille** se passe dans une permanence d'aide numérique. Il se joue uniquement du côté de la personne qui demande de l'aide, avec son accord, sur ses seuls appareils : **1. Ce qui voyage avec elle**, **2. Ce que dit le téléphone**, et **3. Le plan de Nadia**, écrit avec elle. On n'y apprend aucune technique de surveillance. On y apprend à reconnaître les signes, et pourquoi sa sécurité passe avant le ménage.

{{< alert "circle-info" >}}
**À retenir**

- Si vous vous sentez surveillée, vous n'êtes pas seule à l'imaginer.
- Une balise, une appli, un compte partagé : chacun peut se trouver.
- La sécurité d'abord, le ménage ensuite.
{{< /alert >}}

*Prochain épisode, lundi : la clé d'API et la facture.*

## Sources

- Apple Newsroom, [Apple et Google proposent la prise en charge des alertes de suivi indésirable sur iOS et Android](https://www.apple.com/fr/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/) (mai 2024)
- Kaspersky / Securelist, [The State of Stalkerware in 2023](https://securelist.com/state-of-stalkerware-2023/112135/) (mars 2024)
- Coalition Against Stalkerware, [stopstalkerware.org](https://stopstalkerware.org/)
- Violences Femmes Info, [3919](https://arretonslesviolences.gouv.fr/)
