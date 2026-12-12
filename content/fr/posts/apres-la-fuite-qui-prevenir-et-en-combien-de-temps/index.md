---
title: "Attaques ordinaires, épisode 36 : après la fuite, qui prévenir et en combien de temps"
categories:
- security
tags:
- security
- data-breach
- gdpr
- incident-response
- ordinary-attacks
date: '2027-02-24T08:00:00+01:00'
draft: false
slug: apres-la-fuite-qui-prevenir-et-en-combien-de-temps
translationKey: ordinary-attacks-36
series:
- Attaques ordinaires
series_order: 36
cover: cover.jpg
showHero: true
description: "Vendredi, 18 h : l'équipe confirme que des données clients sont sorties de la maison. La question n'est plus comment, mais qui prévenir, que dire, et en combien de temps, et l'horloge tourne déjà. En 2023, une faille dans un logiciel de transfert de fichiers a touché des milliers d'organisations, dont beaucoup l'ont appris par un fournisseur des semaines plus tard ; en 2026, Free et Free Mobile ont reçu 42 millions d'euros d'amende, en partie parce que les mails envoyés aux abonnés n'en disaient pas assez. La règle des 72 heures, le message qui aide vraiment les gens, et le plan à écrire avant d'en avoir besoin."
summary: "Après une fuite de données, qui doit être prévenu, en combien de temps, et avec quels mots : les 72 heures pour la CNIL, l'information des personnes sans tarder, la fuite d'un fournisseur qui devient la vôtre, et une amende de 42 millions d'euros qui a aussi jugé les mails aux clients. Et le plan à préparer pendant que tout est calme."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 36 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vendredi, 18 h. L'équipe le confirme : **des données clients sont sorties de la maison**. Personne ne sait encore exactement lesquelles, ni combien.

La question n'est plus *comment*. C'est : **qui faut-il prévenir, que faut-il dire, et en combien de temps ?** La juriste est en vacances, le directeur est dans un avion, et personne ne se souvient où est la procédure.

Et l'horloge tourne déjà.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-36-apres-la-fuite/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 36 : après la fuite, qui prévenir et en combien de temps" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 91 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **MOVEit Transfer, 2023.** En mai et juin 2023, un groupe criminel a utilisé une faille de MOVEit Transfer, un logiciel de transfert de fichiers, pour voler des données aux organisations qui l'utilisaient. Beaucoup de victimes n'étaient même pas clientes du logiciel : c'était leur prestataire de paie, leur assureur ou leur caisse de retraite. L'entreprise de sécurité Emsisoft, qui a compté les déclarations publiques, [est arrivée à 2 771 organisations et environ 95 millions de personnes](https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/) en mai 2024, un décompte qui, précise-t-elle, contient des doublons. Pour beaucoup, la nouvelle est venue d'un fournisseur, des semaines après le vol.
- **Free et Free Mobile, 2026.** En janvier 2026, la CNIL [a infligé 42 millions d'euros d'amende aux deux opérateurs](https://www.cnil.fr/fr/sanction-free-2026) après une attaque d'octobre 2024 qui a atteint les données d'environ 24 millions de contrats d'abonnés. En plus des manquements de sécurité, la CNIL a relevé que **les mails envoyés aux abonnés ne contenaient pas les informations obligatoires**, si bien que les personnes ne pouvaient pas bien comprendre les conséquences ni comment se protéger.

## Le mécanisme, sans jargon

En Europe, le RGPD fixe deux horloges.

```mermaid
flowchart LR
  F[Fuite confirmée] --> A[CNIL : sous 72 heures]
  F --> P[Personnes touchées, si le risque est élevé : sans tarder]
  F --> O[Les autres : fournisseurs, clients, assureur, police, banque]
  P --> M[Un message clair : ce qui s'est passé, ce que ça change, quoi faire]
```

1. **L'autorité** (la CNIL en France) doit être prévenue **sous 72 heures** après la prise de connaissance de la violation, même si on ne sait pas encore tout : on peut compléter la notification ensuite.
2. **Les personnes touchées** doivent être prévenues **dans les meilleurs délais** quand le risque pour elles est élevé, **avec des mots simples**.

Un message utile dit trois choses : **ce qui s'est passé**, **ce que ça change pour elles**, et **ce qu'elles peuvent faire maintenant** (changer tel mot de passe, se méfier de tels faux messages, écrire à telle adresse). Le dire tard, ou le dire de façon floue, laisse les gens exposés à l'attaque suivante : l'hameçonnage qui s'appuie sur la fuite.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Horloges** : RGPD art. 33 (autorité, 72 h après la prise de connaissance, notification en plusieurs temps possible) et art. 34 (personnes, dans les meilleurs délais si risque élevé) ; NIS2 ajoute une alerte précoce sous 24 h et une notification sous 72 h pour les entités essentielles et importantes ; les contrats imposent souvent de prévenir les clients sous 24 à 72 h ; les données de carte entraînent le processus PCI et de l'acquéreur.
- **Preuves** : on ne peut dire ce qui est sorti que si l'on a les journaux : accès aux bases et au stockage objet, volumes sortants, journaux applicatifs avec identifiants, conservés assez longtemps (des mois, pas des jours) et hors de portée de l'attaquant.
- **Cartographie** : savoir où vivent les données personnelles, y compris exports, sauvegardes, copies de test et fournisseurs ; c'est ce qui transforme « on ne sait pas » en « ces 12 000 clients, ces champs ».
- **Fournisseurs** : des contrats avec un délai de notification, un contact qui répond la nuit, et un droit aux détails nécessaires à votre propre notification.
- **Procédure** : un arbre de décision (données personnelles ? quel risque ? qui décide ?), des modèles pré-validés dans chaque langue, un registre des violations (art. 33(5), même celles non notifiées), et un exercice par an.
- **Minimisation** : une donnée jamais gardée n'a pas besoin d'être notifiée ; purgez les anciens clients et les vieux exports.
</details>

## Pourquoi ça se passe mal

- **Personne n'a préparé.** La procédure existe quelque part, mais personne ne sait qui décide.
- **La peur de le dire.** Attendre « d'en savoir plus » laisse filer les 72 heures.
- **Des journaux manquants.** Sans eux, impossible de dire ce qui est sorti, donc qui est touché.
- **Le jargon juridique.** Des messages écrits pour protéger l'entreprise plutôt que pour aider les gens.
- **Le silence du fournisseur.** Quand la fuite est chez un fournisseur, on l'apprend tard, et l'horloge reste la vôtre.

## Les signaux

- Personne ne sait répondre, aujourd'hui, à **« qui décide de notifier ? »**
- Pas de **modèle** pour la CNIL ni pour les clients.
- Des journaux gardés **quelques jours seulement**.
- Des contrats fournisseurs **sans délai de notification**.
- Une liste des endroits où vivent les données personnelles **vieille de plusieurs années**, ou inexistante.

## Ce qu'on fait

**Pour vous**
1. Si vous recevez un avis de fuite, **changez le mot de passe concerné** (et partout où vous l'aviez réutilisé).
2. **Attendez-vous à de faux messages** qui s'appuient sur la fuite : faux remboursements, fausses « vérifications de sécurité ». Allez vous-même sur le site officiel.
3. Si des coordonnées bancaires ont fuité, **surveillez vos relevés** et vos prélèvements.

**Pour votre équipe ou votre entreprise**
1. Décidez **maintenant qui décide**, qui écrit et qui appelle, avec un suppléant pour chacun.
2. Préparez des **modèles** pour la CNIL et pour les personnes touchées, avec des mots simples.
3. Mettez un **délai de notification** dans vos contrats fournisseurs.

**Si vous êtes tech**
1. **Gardez les journaux** qui disent ce qui est sorti, assez longtemps et hors de portée.
2. **Sachez où vivent les données personnelles**, exports et copies compris.
3. **Gardez-en moins** : purgez ce dont vous n'avez plus besoin.

## Si c'est déjà arrivé

- **Lancez l'horloge** : notez le moment où vous en avez pris connaissance.
- **Notifiez la CNIL** sous 72 h avec ce que vous savez, puis complétez.
- **Prévenez les personnes** avec des mots simples : quoi, ce que ça change, quoi faire.
- **Prévenez les fournisseurs et partenaires** concernés, et portez plainte si c'est un délit.
- **Consignez tout** dans le registre des violations, puis faites un retour d'expérience au calme.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 27 : la page de trop** de la boutique communautaire s'inspire du vol par logiciel de transfert de 2023, et se joue entièrement côté défense : **1. La page de trop**, où vous trouvez ce que l'intrus a laissé et fermez la porte, et **2. La liste**, où vous dressez la liste de ce qui est sorti et de qui doit être prévenu. La dernière mission raconte les faits, sources à l'appui.

{{< alert "circle-info" >}}
**À retenir**

- 72 heures pour la CNIL, sans tarder pour les personnes à risque élevé.
- Un bon message : ce qui s'est passé, ce que ça change, quoi faire.
- Écrivez le plan avant d'en avoir besoin.
{{< /alert >}}

*Prochain épisode, vendredi : le dernier. Défendre sa propre maison.*

## Sources

- Emsisoft, [Unpacking the MOVEit Breach: Statistics and Analysis](https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/) (mis à jour en mai 2024)
- CNIL, [Violation de données : sanction de 42 millions d'euros à l'encontre des sociétés FREE MOBILE et FREE](https://www.cnil.fr/fr/sanction-free-2026) (janvier 2026)
- Règlement (UE) 2016/679 (RGPD), [articles 33 et 34](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
