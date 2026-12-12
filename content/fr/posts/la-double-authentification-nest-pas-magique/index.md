---
title: "Attaques ordinaires, épisode 12 : la double authentification n'est pas magique"
categories:
- security
tags:
- security
- cybersecurity
- mfa
- passkeys
- phishing
- authentication
- ordinary-attacks
date: '2027-01-07T08:00:00+01:00'
draft: false
slug: la-double-authentification-nest-pas-magique
translationKey: ordinary-attacks-12
series:
- Attaques ordinaires
series_order: 12
cover: cover.jpg
showHero: true
description: "Une heure du matin, quinze demandes de connexion sur votre téléphone, puis un message du « support informatique » : approuvez et ça s'arrêtera. En 2022, c'est comme ça qu'un attaquant est entré chez un grand service de VTC ; en 2025, de fausses invitations à une réunion faisaient taper un « code de réunion » sur la vraie page de connexion et livrer son compte, deuxième facteur compris. Ce que prouve vraiment un deuxième facteur, pourquoi certains peuvent être donnés et d'autres non, et les deux règles qui ferment la brèche : n'approuver que ce qu'on a lancé, ne jamais taper un code qu'on nous a envoyé."
summary: "La double authentification arrête la plupart des prises de compte, mais pas celles où l'on vous demande d'aider. Le déluge de demandes chez un service de VTC en 2022, le faux code de réunion de 2025, ce que prouve vraiment un deuxième facteur, et pourquoi les clés d'accès et les clés de sécurité sont celles qu'on ne peut pas donner."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 12 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

1 h 03. Votre téléphone pro s'allume sur la table de nuit : *Approuver la connexion ?* Vous n'avez rien demandé. Vous touchez **Non** et vous vous retournez.

Il se rallume. *Approuver la connexion ?* Non. Encore. Et encore. Au bout de quinze, un message arrive sur votre messagerie personnelle :

> *Bonjour, ici le support informatique. Il y a un bug sur le serveur d'authentification, il envoie des demandes à tout le monde. Approuvez la prochaine et ça s'arrêtera.*

Vous êtes fatigué. Le message est poli. Il sait où vous travaillez. La demande suivante arrive.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-12-mfa/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 12 : la double authentification n'est pas magique" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 95 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Le bouton Approuver, 2022.** En septembre 2022, un attaquant est entré dans les systèmes internes d'Uber. Selon l'entreprise, il est parti du mot de passe d'un prestataire, probablement acheté après qu'un logiciel malveillant a infecté l'ordinateur personnel de celui-ci. Le compte était protégé par une approbation sur le téléphone. L'attaquant a envoyé demande sur demande ; le prestataire a refusé. Puis l'attaquant l'a [contacté sur WhatsApp en se faisant passer pour le support informatique d'Uber](https://www.darkreading.com/cyberattacks-data-breaches/uber-breach-external-contractor-mfa-bombing-attack), en expliquant que les demandes s'arrêteraient dès qu'il en approuverait une. Il a approuvé. De là, l'attaquant a atteint des outils internes et posté un message dans la messagerie de l'entreprise.
- **Le code de la réunion, 2025.** En février 2025, Microsoft a décrit une campagne baptisée Storm-2372 : [de fausses invitations à des réunions Microsoft Teams](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) demandaient de taper un « code de réunion » sur la vraie page de connexion de Microsoft. La page était authentique, le deuxième facteur aussi. Mais le code était un *code d'appareil* demandé par l'attaquant : en le tapant et en se connectant, la personne approuvait une connexion pour l'appareil de l'attaquant. Aucun mot de passe volé, aucune fausse page.

Les deux comptes avaient la double authentification. Dans les deux cas, on a demandé à la personne de s'en servir pour l'attaquant.

## Le mécanisme, sans jargon

Un deuxième facteur répond à une question : **la vraie personne était-elle là ?** Il ne répond pas à : **a-t-elle compris ce qu'elle approuvait ?**

Tous les deuxièmes facteurs n'y résistent pas de la même façon :

1. **Un code par SMS, un code d'application, un bouton Oui.** Ils peuvent être *donnés* : lus au téléphone, tapés dans une fausse page, approuvés par fatigue ou par confiance. Il suffit à l'attaquant que vous coopériez une fois.
2. **Un nombre à recopier.** L'écran de connexion affiche un nombre, et vous le tapez sur votre téléphone. Mieux : il faut voir l'écran où l'on se connecte, donc une demande que vous n'avez pas lancée n'a rien à recopier. Mais une fausse page que vous regardez peut encore le relayer.
3. **Une clé d'accès (passkey) ou une clé de sécurité.** La clé est liée à l'adresse du vrai site. Elle ne répond qu'au vrai site, et seulement depuis l'appareil devant vous. Pas de code à lire, rien à approuver à distance : **il n'y a rien à donner**.

```mermaid
flowchart LR
  P[Mot de passe volé ou acheté] --> R[Demande de connexion]
  R --> Q{Deuxième facteur}
  Q -- Code ou bouton Oui --> G[Peut être donné : fatigue, confiance]
  Q -- Nombre à recopier --> B[Plus dur : il faut voir l'écran]
  Q -- Clé d'accès ou clé de sécurité --> S[Ne répond qu'au vrai site]
```

Deux règles couvrent presque tout : **n'approuvez que ce que vous avez lancé**, et **ne tapez jamais un code qu'on vous a envoyé**, par e-mail, message, invitation ou téléphone.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Fatigue des notifications** : activez le nombre à recopier (par défaut chez la plupart des fournisseurs depuis 2023), affichez le lieu et l'application dans la demande, et limitez ou verrouillez après des refus répétés, avec une alerte à l'équipe sécurité. Une rafale de refus est une attaque en cours, pas du bruit.
- **MFA résistante au hameçonnage** (clés d'accès FIDO2/WebAuthn, clés de sécurité, certificats) pour les admins, le support, la finance et tous ceux qui touchent la production. C'est la seule liée à l'origine. Prévoyez la récupération : une clé perdue ne doit pas retomber sur le SMS.
- **Le flux « device code »** (autorisation d'appareil OAuth 2.0) existe pour les télés et les outils en ligne de commande. Si personne ne s'en sert, bloquez-le par accès conditionnel ; sinon, limitez-le à des utilisateurs et réseaux connus. Même chose pour les autres flux rares (authentification héritée, mots de passe d'application).
- **Les jetons survivent à la MFA** : après une compromission, révoquez les jetons de rafraîchissement et les sessions, pas seulement le mot de passe. Surveillez les nouveaux appareils enregistrés et les changements de méthode MFA juste après une connexion.
- **Le support fait partie de la MFA** : réinitialiser un deuxième facteur par téléphone sur la foi d'un nom et d'un matricule est le contournement le plus facile. Exigez un rappel vérifié ou une vérification en personne.
</details>

## Pourquoi ça marche

- **On nous a dit que la double authentification nous protégeait.** Alors on arrête de se poser des questions une fois qu'elle est activée.
- **La fatigue.** À 1 h du matin, après quinze demandes, « que ça s'arrête » gagne sur « réfléchissons ».
- **Le « support informatique » est un rôle auquel on obéit.** Il connaît l'entreprise, il est poli, il explique. C'est l'[épisode 1](/fr/le-faux-technicien-au-telephone/), sur un autre canal.
- **La page est vraie.** Dans le cas du code de réunion, tout ce que la personne vérifie (l'adresse, le cadenas, le logo) est authentique.
- **Le bouton ne dit pas ce qu'il ouvre.** « Approuver la connexion » ne dit pas « pour un portable dans un autre pays, pour quelqu'un qui n'est pas vous ».

## Les signaux

- Une **demande de connexion que vous n'avez pas lancée**, surtout la nuit ou en rafale.
- Quelqu'un qui vous **demande d'approuver** une demande, ou de lire ou taper un code, « pour corriger un bug » ou « pour rejoindre une réunion ».
- Une invitation qui vous envoie sur une **vraie page de connexion pour taper un code** au lieu d'ouvrir simplement la réunion.
- Un **nouvel appareil** ou une nouvelle méthode de connexion sur votre compte que vous n'avez pas ajoutés.
- Un message de « l'informatique » sur un **canal personnel** (WhatsApp, SMS, e-mail perso).

## Ce qu'on fait

**Pour vous**
1. Une demande que vous n'avez pas lancée : **refusez-la**, puis **signalez-la** à l'informatique. Elle veut dire que quelqu'un a votre mot de passe ; changez-le.
2. **Ne tapez jamais un code qu'on vous a envoyé**, et n'en lisez jamais un au téléphone, quel que soit l'interlocuteur.
3. Si votre compte propose une **clé d'accès** ou une clé de sécurité, utilisez-la.

**Pour votre équipe ou votre entreprise**
1. Dites-le clairement et souvent : **le vrai support ne demande jamais d'approuver une demande ni de donner un code**.
2. Donnez **une façon simple de signaler** une demande étrange, et remerciez ceux qui le font, même à 1 h du matin.
3. Passez d'abord les plus exposés (admins, finance, support, direction) aux **clés d'accès ou clés de sécurité**.

**Si vous êtes tech**
1. Activez le **nombre à recopier**, et alertez et verrouillez sur les **rafales de refus**.
2. **Bloquez les modes de connexion** que personne n'utilise (device code, authentification héritée).
3. Après une compromission, **révoquez sessions et jetons**, et vérifiez nouveaux appareils et méthodes MFA.

## Si c'est déjà arrivé

- **Appelez l'informatique ou la sécurité tout de suite**, même sans certitude : « j'ai approuvé une demande que je n'avais pas lancée » est la phrase la plus utile qu'ils puissent entendre.
- **Changez votre mot de passe** et demandez la **révocation de toutes les sessions**, pas seulement du mot de passe.
- **Vérifiez votre compte** : nouvel appareil, nouvelle méthode MFA, règles de transfert, et supprimez-les.
- Si c'était un code tapé sur une page de connexion, dites **quelle invitation** et à quelle heure : l'équipe pourra retrouver la connexion et l'appareil.
- Compte personnel ? Mêmes gestes : changer le mot de passe, déconnecter toutes les sessions, revoir les réglages de sécurité.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 04 : le bouton « Approuver »** s'inspire de l'intrusion de 2022 chez un service de VTC : sous mandat, vous entrez avec un mot de passe en vente, un téléphone qui sonne trop et un fichier mal rangé, sans aucune faille logicielle, puis vous fermez les trois portes. Le **Dossier 45 : le code de la réunion** se joue côté défense : une fausse invitation à une visio demande de taper un code sur la vraie page de connexion, et la personne ouvre sa propre session à l'attaquant, deuxième facteur compris. Vous lisez le journal de connexions, fermez les sessions, puis écrivez la règle qui repère ce flux.

{{< alert "circle-info" >}}
**À retenir**

- Un deuxième facteur prouve que vous étiez là, pas ce que vous approuviez.
- N'approuvez que ce que vous avez lancé. Ne tapez jamais un code qu'on vous a envoyé.
- Les clés d'accès et les clés de sécurité sont celles qu'on ne peut pas donner.
{{< /alert >}}

*Prochain épisode, samedi : quand l'IA lit des ordres cachés.*

## Sources

- Dark Reading, [Uber: Lapsus$ targeted external contractor with MFA bombing attack](https://www.darkreading.com/cyberattacks-data-breaches/uber-breach-external-contractor-mfa-bombing-attack) (septembre 2022)
- Microsoft Threat Intelligence, [Storm-2372 conducts device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) (février 2025)
