---
title: "Attaques ordinaires, épisode 16 : le visage de la directrice, deepfakes et fraude au président"
categories:
- security
tags:
- security
- deepfake
- ceo-fraud
- social-engineering
- ai
- ordinary-attacks
date: '2027-01-15T08:00:00+01:00'
draft: false
slug: le-visage-de-la-directrice-deepfakes-et-fraude-au-president
translationKey: ordinary-attacks-16
series:
- Attaques ordinaires
series_order: 16
cover: cover.jpg
showHero: true
description: "Un message de la directrice générale sur une opération confidentielle, une visio où la directrice, le directeur financier et un avocat sont à l'écran, et quinze virements à faire aujourd'hui sans prévenir personne ; sauf que tout le monde dans l'appel est faux. En 2024, un employé d'un cabinet d'ingénierie a envoyé ainsi environ 25 millions de dollars ; en 2025, la voix clonée d'un ministre italien a appelé des chefs d'entreprise pour leur demander de l'argent, et l'un d'eux a payé environ un million d'euros. Pourquoi voir n'est plus une preuve, pourquoi la fraude passe toujours par un canal que le fraudeur contrôle, et les trois réflexes qui l'arrêtent : raccrocher, rappeler un numéro que vous avez déjà, et faire signer une deuxième personne."
summary: "Un visage et une voix se fabriquent désormais avec quelques minutes de vidéo. Comment une visio truquée a coûté 25 millions de dollars à un cabinet, comment la voix clonée d'un ministre a récolté un million d'euros, et pourquoi la parade n'est pas de repérer le faux mais de vérifier sur un canal que vous contrôlez."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 16 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Un message de la directrice générale, sur la messagerie habituelle, avec sa photo : *Opération confidentielle, très sensible. Rejoignez la visio maintenant. Pas un mot à personne avant la signature.*

Vous rejoignez. À l'écran : la directrice, le directeur financier, un avocat que vous ne connaissez pas. Les visages sont les bons, les voix aussi, la directrice fait même la petite blague qu'elle fait toujours. L'opération est expliquée vite, le calendrier est serré : quinze virements, aujourd'hui, vers des comptes qu'on va vous envoyer.

Tout le monde dans l'appel est faux. La seule vraie personne de la réunion, c'est vous.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-16-le-visage/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 16 : le visage de la directrice" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 96 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Un cabinet d'ingénierie, 2024.** En janvier 2024, un employé du bureau de Hong Kong d'Arup, un cabinet d'ingénierie britannique, reçoit un message sur une « transaction confidentielle » qui semble venir du directeur financier du groupe. D'abord méfiant, il rejoint une visio où le directeur financier et plusieurs collègues apparaissent et parlent. Après l'appel, il fait [15 virements pour un total de 200 millions de dollars de Hong Kong, environ 25 millions de dollars](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/), vers cinq comptes. Arup a confirmé que « de fausses voix et de fausses images » avaient été utilisées. La fraude n'a été découverte que lorsque l'employé a ensuite contacté le siège.
- **Italie, 2025.** En février 2025, des chefs d'entreprise italiens reçoivent des appels de ce qui ressemble au ministre de la Défense, qui demande de l'argent en urgence pour libérer des journalistes enlevés à l'étranger, à rembourser plus tard par l'État. Le ministre a alerté publiquement dès qu'il l'a appris ; [une personne avait payé environ un million d'euros](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme), que la police a ensuite réussi à geler.

Dans les deux cas, les personnes qui ont payé n'étaient pas négligentes. Elles ont vu ou entendu quelqu'un en qui elles avaient toutes les raisons d'avoir confiance.

## Le mécanisme, sans jargon

Aujourd'hui, **un visage et une voix se fabriquent avec quelques minutes de vidéo ou de son** : une interview, une conférence, une vidéo publiée sur un réseau social. Le résultat n'est pas parfait, mais sur un petit écran, dans l'urgence, avec une mauvaise connexion comme excuse, ça suffit. **Voir n'est plus une preuve.**

Ce que la fraude ne peut pas truquer, c'est le **canal**. Elle arrive toujours par un canal que le fraudeur contrôle : son message, son lien vers l'appel, son numéro de téléphone. Tant que vous restez dans ce canal, tout confirme tout.

```mermaid
flowchart LR
  M[Leur message] --> L[Leur lien de visio]
  L --> F[Faux visages et fausses voix]
  F --> T[Virements]
  M -. vous sortez du canal .-> C[Rappel du numéro que vous avez déjà]
  C --> R[La vraie personne : jamais demandé]
  C --> S[Une deuxième personne signe]
```

La vérification n'est donc jamais « est-ce que ça a l'air vrai ? », c'est **« est-ce que j'ai vérifié sur un canal que je contrôle ? »** : raccrocher, rappeler le numéro que vous avez déjà dans vos contacts ou l'annuaire de l'entreprise, et faire valider par une deuxième personne. Un faux parfait ne survit pas à un contre-appel.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Ne comptez pas sur la détection** : les détecteurs de deepfakes sont une course aux armements ; un processus qui ignore l'apparence de l'appel est robuste par construction.
- **Vérification hors bande** pour tout paiement, changement de bénéficiaire, réinitialisation d'accès ou export de données demandé par voix ou vidéo : contre-appel vers un numéro de l'annuaire, jamais celui de la demande.
- **Faites-le respecter par les outils** : double validation dans le système de paiement, délai de carence sur les nouveaux bénéficiaires, seuils qui déclenchent une seconde vérification. L'exception pour « urgent et confidentiel » est la vulnérabilité.
- **Réduisez la matière première** : les longs enregistrements propres de la voix et du visage des dirigeants sont des données d'entraînement. Impossible de tous les retirer, mais aucun processus ne doit dépendre de la reconnaissance d'une voix.
- **Des secrets partagés** pour les dirigeants et leurs assistants (une question à laquelle seule la vraie personne peut répondre), renouvelés et jamais écrits dans la messagerie où arrive la demande.
- **Signalez et partagez** : ces campagnes visent plusieurs entreprises à la fois ; prévenez immédiatement votre banque (un virement peut parfois être rappelé dans les heures qui suivent) et la police.
</details>

## Pourquoi ça marche

- **L'autorité.** La patronne demande, la patronne est à l'écran. Dire non ressemble à de l'insubordination.
- **Le secret.** « Pas un mot à personne » vous coupe justement des personnes qui verraient le problème.
- **L'urgence.** « Aujourd'hui, avant la clôture. » Pas le temps de réfléchir, pas le temps d'appeler.
- **La pression du groupe.** Plusieurs personnes dans l'appel, toutes d'accord : difficile d'être celui ou celle qui doute.
- **On fait confiance à nos sens.** Pendant des milliers d'années, un visage et une voix connus voulaient dire que la personne était là.

## Les signaux

- Une demande qui combine **argent, urgence et secret** : cette combinaison à elle seule est le signal.
- Un **nouveau canal** : un compte de messagerie personnel, un lien vers un appel que vous n'avez pas prévu, un numéro inconnu.
- La personne **évite l'échange** : image figée, peu d'aller-retour, « mauvaise connexion ».
- Une demande de **contourner le processus habituel** : « pas besoin de passer par la compta », « je signerai les papiers plus tard ».
- Pour un proche : un **appel paniqué** pour de l'argent, depuis un numéro inconnu, « ne dis rien aux parents ».

## Ce qu'on fait

**Pour vous**
1. Convenez d'un **mot de passe familial**, une question ou un mot que vous seuls connaissez, à utiliser quand quelqu'un appelle paniqué pour demander de l'argent.
2. Si un proche ou « la banque » appelle pour de l'argent : **raccrochez et rappelez** le numéro que vous avez déjà.
3. Rendez vos profils **moins publics** si vous publiez beaucoup de vidéos : ce n'est pas une garantie, c'est moins de matière.

**Pour votre équipe ou votre entreprise**
1. **Aucun virement sur un simple appel ou message.** Toujours un contre-appel sur un numéro connu, tiré de l'annuaire.
2. **Deux personnes** pour tout virement au-dessus d'un seuil, et pour tout changement de coordonnées bancaires.
3. Dites à tout le monde, à voix haute, que **refuser une demande urgente du patron pour la vérifier est le bon réflexe**, et que le patron les remerciera.

**Si vous êtes tech**
1. Rendez double validation et contre-appel **obligatoires dans les outils de paiement**, pas optionnels dans une politique.
2. Ajoutez un **délai sur les nouveaux bénéficiaires**, et des alertes quand un gros virement part vers un compte inédit.
3. Supprimez toute **exception « urgent et confidentiel »** du processus.

## Si c'est déjà arrivé

- **Appelez immédiatement votre banque** : un virement peut parfois être bloqué ou rappelé si vous agissez dans les heures qui suivent.
- **Portez plainte**, avec tous les messages, numéros et liens.
- **Prévenez la vraie personne** dont l'identité a été usurpée, et le reste de l'entreprise : la même campagne vise souvent plusieurs personnes.
- **Gardez tout** : historique de messagerie, journal d'appels, e-mails ; ça aide l'enquête et la banque.
- Ensuite, **ne blâmez pas l'employé** : changez le processus qui a permis à une seule personne d'envoyer de l'argent sur un appel.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 23 : le visage de la directrice** s'inspire de la fraude de 2024. Dans **1. Strictement confidentiel**, vous lisez les en-têtes de la demande, dans **2. Le contre-appel**, vous rappelez la vraie directrice sur le bon numéro et retenez les virements, et dans **3. Deux signatures**, vous posez les règles qu'un faux parfait ne passe pas.

{{< alert "circle-info" >}}
**À retenir**

- Un visage et une voix se truquent. Voir n'est plus une preuve.
- Argent + urgence + secret = stop.
- Raccrochez, rappelez un numéro que vous avez déjà, et faites signer une deuxième personne.
{{< /alert >}}

*Prochain épisode, dimanche : le Wi-Fi du café de gare, vu honnêtement.*

## Sources

- Fortune, [A deepfake 'CFO' tricked the British design firm behind the Sydney Opera House in $25 million fraud](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/) (mai 2024)
- Euronews, [Scammers clone Italian defence minister's voice with AI in ransom scheme](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme) (février 2025)
