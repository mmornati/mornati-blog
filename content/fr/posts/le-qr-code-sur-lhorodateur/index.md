---
title: "Attaques ordinaires, épisode 26 : le QR code sur l'horodateur"
categories:
- security
tags:
- security
- qr-code
- quishing
- phishing
- ordinary-attacks
date: '2027-02-04T08:00:00+01:00'
draft: false
slug: le-qr-code-sur-lhorodateur
translationKey: ordinary-attacks-26
series:
- Attaques ordinaires
series_order: 26
cover: cover.jpg
showHero: true
description: "Vous vous garez en vitesse ; sur l'horodateur, un autocollant dit scannez pour payer, sans appli ; la page a l'air officielle, vous tapez votre plaque et votre carte, deux euros, payé ; l'autocollant avait été collé le matin même, l'horodateur n'a jamais vu votre paiement, et quelqu'un d'autre a maintenant votre carte. En 2024 et 2025, des villes de Nice à Genève ont trouvé de faux QR codes collés sur leurs horodateurs, et Monaco a rappelé qu'aucun de ses 86 horodateurs n'a de vrai QR code. Pourquoi un QR code n'est qu'un lien qu'on ne peut pas lire, pourquoi un autocollant ne coûte rien, et la vérification de deux secondes qui l'arrête."
summary: "Un QR code, c'est un lien écrit pour que seul votre téléphone puisse le lire, et un autocollant permet à n'importe qui de coller son lien sur le vrai. De faux codes sur les horodateurs partout en Europe, et les réflexes qui les rendent inoffensifs : toucher le code, lire l'adresse, utiliser l'appli officielle."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 26 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

8 h 52. Vous vous garez dans une petite rue, déjà en retard. Sur l'horodateur, un autocollant jaune : *Scannez pour payer. Sans appli.* Pratique.

Vous scannez. Une page propre s'ouvre : *Paiement du stationnement*. Plaque, durée, numéro de carte. Deux euros. Vous touchez **Payer**. Payé.

L'autocollant avait été collé le matin même, par-dessus les instructions de l'horodateur. Le vrai système de stationnement n'a jamais vu votre paiement, et vous risquez quand même une amende. Et quelqu'un d'autre a maintenant votre numéro de carte, sa date d'expiration et son code de sécurité.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-26-le-qr-code/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 26 : le QR code sur l'horodateur" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 89 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **De Nice à Genève, 2024 et 2025.** De nombreuses villes européennes ont mis en garde les automobilistes contre de faux QR codes collés sur leurs horodateurs : Nice, Marseille, Monaco, Luxembourg, et [Genève](https://www.geneve.ch/actualites/faux-codes-colles-certains-horodateurs-geneve), entre autres. Les autocollants copient souvent le logo d'une vraie appli de stationnement et mènent à une fausse page de paiement.
- **Monaco.** Après plusieurs cas, la Principauté a rappelé qu'[aucun de ses 86 horodateurs ne porte de QR code légitime](https://www.monaco-tribune.com/2025/11/fraude-aux-horodateurs-de-faux-qr-codes-piegent-les-automobilistes-a-monaco/) : tout code qu'on y voit est faux.
- **Ailleurs aussi.** Aux États-Unis, la FTC a publié [une alerte consommateurs](https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet) sur la même ruse, et plusieurs villes ont trouvé des dizaines voire des centaines d'autocollants dans leurs rues.

On appelle ça le **quishing** : de l'hameçonnage par QR code. La même ruse se retrouve sur des colis que personne n'a commandés, sur des affiches, et dans des mails dont le seul « lien » est l'image d'un code.

## Le mécanisme, sans jargon

Un QR code, c'est **juste un lien**, écrit d'une façon que seul votre téléphone sait lire. Vous ne pouvez pas le regarder et savoir où il mène, comme vous pourriez (parfois) le faire avec une adresse écrite.

Et un **autocollant ne coûte rien**. N'importe qui peut en imprimer un et coller son lien par-dessus le vrai, sur un horodateur, une affiche, une table de restaurant, une borne de recharge.

```mermaid
flowchart LR
  S[Autocollant sur le vrai] --> P[Votre téléphone lit le lien]
  P --> F[Fausse page de paiement]
  F --> C[Vos données de carte]
  P -. lire l'adresse d'abord .-> X[Pas le site de la ville : on ferme]
```

Alors la vérification est la même que pour un mail : **lisez l'adresse** que votre téléphone affiche avant de l'ouvrir, et avant de taper quoi que ce soit. Mieux encore, ignorez le code et payez avec **l'appli officielle** ou **à la machine**.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Pourquoi les QR codes passent** : dans un mail, le lien est dans une image, donc les analyseurs de liens textuels le ratent, et la victime l'ouvre sur son téléphone, hors du navigateur et du réseau protégés de l'entreprise.
- **Passerelles de messagerie** : activez l'analyse d'images qui décode les QR codes et vérifie leurs URL comme n'importe quel lien ; signalez les mails dont la seule action est une image de QR code.
- **Publier des QR codes** : faites-les pointer vers un domaine que vous possédez et garderez des années (un domaine perdu sur de vieilles affiches est un cadeau aux escrocs) ; gardez des URL courtes et lisibles ; imprimez l'adresse en clair à côté du code ; utilisez des étiquettes infalsifiables sur le mobilier urbain.
- **Surveillance** : surveillez les domaines ressemblant à votre marque et à vos prestataires de paiement ; inspectez régulièrement les QR codes publics et retirez les autocollants.
- **Parcours de paiement** : si vous gérez un service de stationnement ou de paiement, dites publiquement et sur les machines quels moyens sont officiels.
</details>

## Pourquoi ça marche

- **Les QR codes sont partout.** Menus, billets, affiches : on a appris à scanner sans réfléchir.
- **On ne peut pas les lire.** La destination est cachée jusqu'à ce qu'on l'ait déjà ouverte.
- **Le téléphone cache l'adresse.** Les petits écrans montrent peu de l'URL, et beaucoup de gens ne la regardent jamais.
- **Le contexte inspire confiance.** C'est sur la machine de la ville, dans la rue, en plein jour.
- **De petites sommes.** Deux euros ne déclenchent pas la prudence d'un gros paiement.

## Les signaux

- Un QR code qui est un **autocollant par-dessus** quelque chose, un peu de travers, ou qui se décolle.
- Une adresse qui n'est pas le site officiel **de la ville ou de l'exploitant**.
- Une page qui demande vos **données de carte complètes** pour un petit stationnement, ou un « abonnement ».
- Un code sur une machine qui, à votre connaissance, **n'en a jamais eu**.
- Un mail dont le seul contenu est un **QR code** à scanner « pour votre sécurité ».

## Ce qu'on fait

**Pour vous**
1. **Touchez le code.** Un autocollant par-dessus, c'est une alerte. Ne le scannez pas.
2. Payez avec **l'appli officielle**, installée depuis votre magasin d'applis, ou **à la machine**.
3. Si vous avez scanné, **lisez l'adresse** avant de taper quoi que ce soit ; en cas de doute, fermez.

**Pour votre équipe ou votre entreprise**
1. Si vous imprimez des QR codes, écrivez **l'adresse en clair** à côté, pour qu'on puisse vérifier.
2. **Vérifiez régulièrement vos codes** dans les lieux publics, et retirez les autocollants.
3. Dites à vos usagers **quels moyens de paiement sont officiels**, sur la machine et en ligne.

**Si vous êtes tech**
1. Faites pointer les codes vers **un domaine que vous garderez des années** ; ne laissez jamais expirer un domaine imprimé.
2. Activez **l'analyse des QR codes** dans la sécurité de votre messagerie.
3. **Surveillez les domaines ressemblants** à votre marque et à vos services.

## Si c'est déjà arrivé

- **Appelez votre banque** tout de suite, faites opposition sur la carte et contestez le paiement.
- **Surveillez vos relevés** dans les semaines qui suivent : de petits paiements de test arrivent d'abord.
- **Signalez l'autocollant** à la mairie ou à la police municipale, pour qu'il soit retiré avant le prochain automobiliste.
- **Signalez le faux site** sur internet-signalement.gouv.fr (Pharos) et, pour l'aide, sur cybermalveillance.gouv.fr.
- Payez le vrai stationnement avec l'appli officielle, pour éviter une amende en plus.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **L'Étiquette** se passe dans une ville fictive : **1. L'horodateur**, **2. Le colis**, **3. Le mail sans lien**, et **4. Nos propres QR codes**, où les affiches de la ville mènent à un domaine qu'elle a perdu. Côté défense, vous lisez chaque QR code sans jamais l'ouvrir, vous bloquez, vous détectez, et vous écrivez les règles des QR codes de la ville.

{{< alert "circle-info" >}}
**À retenir**

- Un QR code, c'est un lien qu'on ne peut pas lire. Lisez-le sur votre téléphone avant de lui faire confiance.
- Un autocollant par-dessus, c'est une alerte.
- Pour payer : l'appli officielle ou la machine.
{{< /alert >}}

*Prochain épisode, samedi : quelqu'un sait-il où je suis ?*

{{< hunt n=3 >}}

## Sources

- Ville de Genève, [De faux QR codes collés sur certains horodateurs à Genève](https://www.geneve.ch/actualites/faux-codes-colles-certains-horodateurs-geneve)
- Monaco Tribune, [Fraude aux horodateurs : de faux QR codes piègent les automobilistes à Monaco](https://www.monaco-tribune.com/2025/11/fraude-aux-horodateurs-de-faux-qr-codes-piegent-les-automobilistes-a-monaco/) (novembre 2025)
- Federal Trade Commission (États-Unis), [See a QR code parked somewhere? Don't scan it… yet](https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet)
