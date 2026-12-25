---
title: "Attaques ordinaires, épisode 37 : défendre sa propre maison"
categories:
- security
tags:
- security
- habits
- family
- passwords
- ordinary-attacks
date: '2027-02-26T08:00:00+01:00'
draft: false
slug: defendre-sa-propre-maison
translationKey: ordinary-attacks-37
series:
- Attaques ordinaires
series_order: 37
cover: cover.jpg
showHero: true
description: "Le dernier épisode de la série. Trente-six cas réels (faux SMS, voix clonées, placards ouverts dans le cloud, outils piégés, portes oubliées) et derrière chacun, aucun génie : une ruse ordinaire, un jour ordinaire. C'est la bonne nouvelle : si les attaques sont ordinaires, la défense peut l'être aussi. Les deux habitudes qui revenaient encore et encore, votre maison défendue pièce par pièce, et trois choses à faire ce week-end."
summary: "La finale de la série : ce que 36 cas réels ont en commun, les deux habitudes qui auraient arrêté ou limité la plupart d'entre eux, une liste pour la maison pièce par pièce (comptes, appareils, messages, famille, souvenirs), et trois choses à faire ce week-end."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 37, le dernier, d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Trente-six épisodes. De faux SMS, des voix clonées, des placards ouverts dans le cloud, des outils piégés, des portes que personne n'avait fermées, des collègues qui n'existaient pas.

Derrière chacun, **aucun génie**. Juste une ruse ordinaire, un jour ordinaire : quelqu'un de pressé, une habitude, une porte tenue par politesse.

C'est la bonne nouvelle. **Si les attaques sont ordinaires, la défense peut l'être aussi.**

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-37-la-maison/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 37 : défendre sa propre maison" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 86 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui revenait, encore et encore

En relisant la série, deux habitudes reviennent sans cesse.

1. **Raccrocher, et rappeler sur un numéro qu'on connaît déjà.** Ça aurait arrêté le [faux technicien au téléphone](/fr/le-faux-technicien-au-telephone/), la [fausse directrice en visio](/fr/le-visage-de-la-directrice-deepfakes-et-fraude-au-president/), la [facture avec le nouvel IBAN](/fr/la-facture-avec-le-nouvel-iban/) et la plupart des SMS du [téléphone de mamie](/fr/le-telephone-de-mamie-cinq-sms-en-trois-jours/). L'attaquant contrôle le message ; il ne contrôle pas le numéro que vous avez déjà.
2. **Chaque compte son mot de passe, un deuxième facteur, et une copie ailleurs.** Là où c'était en place, les dégâts sont restés petits : pas de [chaîne de portes ouvertes par un seul mot de passe](/fr/un-mot-de-passe-mille-portes/), pas de compte pris avec un mot de passe seul ([même si la double authentification n'est pas magique](/fr/la-double-authentification-nest-pas-magique/)), et pas de [rançongiciel](/fr/lundi-6h12-le-rancongiciel/) capable de tout prendre, à condition que [la sauvegarde marche vraiment](/fr/la-sauvegarde-qui-etait-vide/).

## Votre maison, pièce par pièce

```mermaid
flowchart LR
  H[Votre maison] --> A[Comptes : gestionnaire de mots de passe et deuxième facteur]
  H --> D[Appareils : mises à jour activées, box vérifiée]
  H --> M[Messages : l'urgence est un signal d'alarme]
  H --> F[Famille : un mot de code pour les vraies urgences]
  H --> S[Souvenirs : une sauvegarde hors d'atteinte]
```

- **Vos comptes.** Un gestionnaire de mots de passe, un mot de passe par site, et un deuxième facteur partout où il existe, en commençant par votre messagerie : c'est la clé qui réinitialise toutes les autres.
- **Vos appareils.** Les mises à jour automatiques activées, pour les téléphones, les ordinateurs, et la [box et les objets qui y sont branchés](/fr/qui-est-branche-sur-votre-box/). Supprimez les applications et extensions que vous n'utilisez plus.
- **Vos messages.** L'urgence, le secret, un nouveau moyen de paiement : trois signaux d'alarme. N'agissez jamais depuis le message lui-même ; allez vous-même sur l'application ou le site officiel.
- **Votre famille.** Un **mot de code** pour les vraies urgences, pour qu'une voix clonée ou un « nouveau numéro » se vérifie en une question. Montrez aux plus âgés comme aux plus jeunes comment raccrocher et rappeler.
- **Vos souvenirs.** Photos et documents à **deux endroits**, dont un qu'aucune rançon ne peut atteindre (une copie débranchée, ou un service qui garde l'historique des versions). Testez une restauration une fois.

<details>
<summary><strong>Pour les techs</strong></summary>

Les mêmes pièces existent au travail, sous d'autres noms :

- **Comptes** : SSO, MFA résistante à l'hameçonnage (passkeys, clés de sécurité) pour les admins d'abord, pas de comptes partagés, départs traités le jour même.
- **Appareils** : gestion des correctifs avec des délais, inventaire de ce qui est exposé sur internet, EDR sur les postes.
- **Messages** : une procédure de rappel vérifié pour tout changement de paiement ou d'accès, et un moyen de signaler sans reproche.
- **Personnes** : un moindre privilège qui grandit avec le temps, pour les humains, les comptes de service et les agents IA.
- **Souvenirs** : sauvegardes immuables ou débranchées, tests de restauration, et journaux gardés assez longtemps pour dire ce qui est sorti ([épisode 36](/fr/apres-la-fuite-qui-prevenir-et-en-combien-de-temps/)).
</details>

## Trois choses à faire ce week-end

**Pour vous**
1. Activez le **deuxième facteur sur votre messagerie**, la clé de toutes les autres.

**Pour votre famille**
2. Convenez d'un **mot de code**, et montrez aux plus âgés comme aux plus jeunes comment **raccrocher et rappeler**.

**Au travail**
3. Posez une question cette semaine : **« si nos données sortaient demain, qui déciderait quoi faire ? »** Si personne ne sait, c'est le prochain chantier.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la finale, c'est la **saison 9, Silence** : une nuit, à 3 h 17, quelqu'un se connecte chez votre propre cabinet. **1. Trois heures dix-sept**, **2. Les règles qu'il fallait** et **3. Silence** : vous défendez votre propre maison avec tout ce que les saisons vous ont appris (lire les journaux, couper au plus près, écrire les règles, rendre un rapport honnête). Aucune commande nouvelle : c'est l'examen.

{{< alert "circle-info" >}}
**À retenir**

- Les attaques sont ordinaires. La défense peut l'être aussi.
- Raccrocher et rappeler. Un mot de passe par site, un deuxième facteur, une sauvegarde ailleurs.
- La sécurité n'est pas un produit. C'est quelques habitudes, partagées.
{{< /alert >}}

*C'est la fin de la série. Merci de l'avoir suivie, épisode après épisode. Si l'un de ces articles vous a aidé, ou a aidé quelqu'un autour de vous, envoyez-le à la personne suivante : c'est comme ça que la défense ordinaire se répand.*

{{< hunt n=6 >}}

## La série

Les 37 épisodes sont sur la [page de la série](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), avec leurs sources.
