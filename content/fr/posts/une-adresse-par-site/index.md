---
title: "Attaques ordinaires, épisode 23 : une adresse par site"
categories:
- security
tags:
- security
- email
- privacy
- phishing
- data-breach
- ordinary-attacks
date: '2027-01-29T08:00:00+01:00'
draft: false
slug: une-adresse-par-site
translationKey: ordinary-attacks-23
series:
- Attaques ordinaires
series_order: 23
cover: cover.jpg
showHero: true
description: "Un mail annonce que votre licence de tennis expire et demande trois euros ; votre nom, votre club, ça a l'air juste, mais il a été envoyé à l'adresse que vous n'avez donnée qu'à la fédération de tennis, alors vous savez tout de suite que ce n'est pas eux et que leur fichier a fuité. En 2024, une enseigne française a perdu les coordonnées d'environ 1,5 million de clients, en 2026 la Fédération française de tennis celles d'environ 1,2 million de licenciés, et des mails piégés ciblés ont suivi des mois plus tard. Comment un alias de messagerie par site fait de vous un détecteur de fuites : vous voyez quel site a fuité, vous coupez cette adresse-là, et rien d'autre ne change."
summary: "Les fuites ne sont pas votre faute, mais vous pouvez les rendre inoffensives. Un alias par site vous dit quelle entreprise a laissé fuir vos coordonnées, rend repérable le hameçonnage qui s'en sert, et vous permet de fermer cette porte d'un clic sans rien changer d'autre."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 23 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Un mail ce matin : *Votre licence de tennis expire. Renouvelez-la tout de suite pour 3 €.* Votre nom, votre club, le logo de la fédération. Une petite somme, une demande raisonnable. Ça a l'air juste.

Mais regardez la ligne **À**. Il n'a pas été envoyé à votre adresse habituelle. Il a été envoyé à `tennis.k3@…`, une adresse que vous avez créée pour un seul usage et donnée à un seul organisme : la fédération de tennis.

Alors vous savez deux choses d'un coup. **Ce mail ne vient pas d'eux** : ils ne vous demanderaient jamais de payer un renouvellement par un lien comme celui-là. Et **leur fichier a fuité** : personne d'autre n'avait cette adresse.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-23-une-adresse/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 23 : une adresse par site" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 91 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Cultura, 2024.** En septembre 2024, l'enseigne de livres, musique et jeux a informé ses clients que des données personnelles avaient été volées via un prestataire externe : noms, adresses e-mail et postales, numéros de téléphone. Environ **1,5 million** d'adresses e-mail uniques se sont retrouvées dans la fuite, d'après [Have I Been Pwned](https://haveibeenpwned.com/Breach/Cultura).
- **La Fédération française de tennis, 2026.** En janvier 2026, la FFT a [annoncé une cyberattaque](https://www.fft.fr/actualites/communique-cyber-malveillance-fft-2026) sur une plateforme utilisée par ses clubs, exposant les coordonnées d'environ **1,2 million** de licenciés.
- **Des mois plus tard**, des mails piégés ciblés utilisant ces données sont arrivés dans les boîtes. Dans [un article précédent de ce blog](/fr/from-data-leak-to-phishing-campaign/), j'en ai remonté un, en-tête par en-tête : il était arrivé sur un alias créé pour un seul site, qui désignait la source de la fuite au premier coup d'œil.

Aucune de ces fuites n'était la faute des clients. Mais ceux qui utilisaient une adresse par site ont su immédiatement de quels messages se méfier, et fermer la porte.

## Le mécanisme, sans jargon

Un **alias**, c'est une adresse e-mail en plus qui renvoie vers votre boîte habituelle. Vous en créez une par site ou par organisme : une pour la boutique, une pour le club de tennis, une pour la banque, une pour les voyages. Tout arrive au même endroit ; vu de l'extérieur, on dirait des personnes différentes.

```mermaid
flowchart LR
  S1[Boutique] --> A1[alias boutique]
  S2[Tennis] --> A2[alias tennis]
  S3[Banque] --> A3[alias banque]
  A1 --> I[Votre boîte habituelle]
  A2 -. a fuité : coupé .-> I
  A3 --> I
```

Trois effets :

1. **Vous savez qui a fuité.** Quand un alias commence à recevoir des mails bizarres, un seul organisme l'avait.
2. **Le hameçonnage devient plus facile à repérer.** Un mail « de votre banque » qui arrive sur l'alias de la boutique est faux, quelle que soit son allure.
3. **Vous fermez une porte, et une seule.** Coupez cet alias, créez-en un nouveau pour ce site. Votre vraie adresse et tous les autres alias restent les mêmes.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Services d'alias** : plusieurs services et fonctions intégrées créent et transfèrent des alias (depuis votre navigateur, votre gestionnaire de mots de passe ou votre fournisseur de messagerie). Préférez ceux qui permettent de répondre depuis l'alias, de le désactiver d'un clic, et qui gardent votre vraie adresse cachée.
- **L'adressage « plus »** (`nom+boutique@fournisseur`) en est une version légère : il montre quel site a fuité, mais votre vraie adresse y est visible, et certains sites suppriment ou refusent le `+`.
- **Votre propre domaine avec catch-all** : l'option la plus souple, et portable si vous changez de fournisseur. Attention au spam sur des adresses au hasard ; préférez des alias explicites.
- **Pour les organisations** : donnez à chaque fournisseur et outil SaaS une adresse fonctionnelle distincte, pour qu'une fuite chez l'un soit visible et contenue.
- **Authentification des mails** : publiez SPF, DKIM et une politique DMARC en `p=reject` pour vos domaines, pour que personne ne puisse envoyer en votre nom ; ça n'empêche pas les domaines ressemblants, mais ça ferme la voie facile.
- **Surveillance des fuites** : des services comme Have I Been Pwned vous préviennent quand une adresse apparaît dans une fuite connue, y compris vos alias.
</details>

## Pourquoi ça marche

- **Les fuites sont banales.** Boutiques, fédérations, clubs, prestataires : tôt ou tard, l'un d'eux perd son fichier.
- **Les données volées ont l'air légitimes.** Avec votre vrai nom, votre club et votre ville, un mail piégé paraît personnel.
- **Une seule adresse partout, aucun indice.** Si tous les sites ont la même adresse, impossible de distinguer un vrai message d'un faux par son destinataire.
- **Changer d'adresse principale est pénible.** Alors on reçoit du hameçonnage pendant des années ; avec des alias, on n'a jamais à le faire.

## Les signaux

- Un mail qui arrive sur un alias **depuis un autre expéditeur** que celui à qui vous l'avez donné.
- Une vague soudaine de **spam sur un alias**.
- Un message avec des **détails personnels exacts** (club, achat, ville) qui demande un petit paiement ou une connexion.
- Une notification de fuite d'un site, ou une alerte d'un service de surveillance.

## Ce qu'on fait

**Pour vous**
1. Choisissez un **service d'alias** (beaucoup de navigateurs, gestionnaires de mots de passe et messageries en proposent un) et utilisez-le pour votre **prochaine inscription**. Pas besoin de tout migrer d'un coup.
2. Prenez l'habitude de **regarder la ligne « À »** : à quelle adresse ce mail a-t-il été envoyé ? Correspond-elle à l'expéditeur ?
3. Quand un alias a fuité, **coupez-le**, créez-en un nouveau, et mettez à jour ce seul compte.

**Pour votre équipe ou votre entreprise**
1. Après une fuite, **ne demandez jamais aux clients de payer ou de se connecter par mail**, et dites-le publiquement : ça rend le hameçonnage plus facile à repérer.
2. **Prévenez vite les clients**, précisément, de ce qui est sorti, pour qu'ils sachent de quoi se méfier.
3. Utilisez des **adresses distinctes** pour chaque fournisseur et outil, pour voir d'où vient une fuite.

**Si vous êtes tech**
1. **Une adresse par fournisseur et par outil SaaS** pour votre organisation.
2. Publiez **SPF, DKIM et DMARC en reject** sur chaque domaine, y compris ceux qui n'envoient pas de mail.
3. Inscrivez vos domaines à une **surveillance des fuites**.

## Si c'est déjà arrivé

- **Ne cliquez pas, ne payez pas.** En cas de doute, allez sur le site de l'organisme en tapant son adresse vous-même.
- **Coupez l'alias qui a fuité** et remplacez-le sur ce compte.
- Si vous utilisiez **le même mot de passe** ailleurs, changez-le partout (voir [l'épisode 6](/fr/un-mot-de-passe-mille-portes/)).
- **Signalez le hameçonnage** à votre messagerie, sur signal-spam.fr, et au 33700 pour les SMS.
- Attendez-vous à **d'autres tentatives** dans les mois qui viennent : les fichiers volés se revendent.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), **Saison 10 · 6. Les comptes de la famille** montre pourquoi la messagerie est la clé de tout : un mot de passe volé ouvrait aussi une boîte mail, et la boîte mail permet de réinitialiser tous les autres comptes. Vous comptez les comptes qui partagent ce mot de passe, vous trouvez la règle de transfert laissée par l'intrus, vous le sortez, et vous écrivez un plan avec la famille. Une adresse par site fait partie de ce plan.

{{< alert "circle-info" >}}
**À retenir**

- Les fuites ne sont pas votre faute, mais une adresse par site les rend visibles et inoffensives.
- La ligne « À » vous dit qui a fuité, et quels mails sont faux.
- Coupez un alias ; rien d'autre ne change.
{{< /alert >}}

*Prochain épisode, dimanche : « ça marche » ne veut pas dire « c'est sûr ».*

## Sources

- Have I Been Pwned, [fuite de données Cultura](https://haveibeenpwned.com/Breach/Cultura)
- Fédération française de tennis, [communiqué sur l'acte de cybermalveillance](https://www.fft.fr/actualites/communique-cyber-malveillance-fft-2026) (janvier 2026)
- Ce blog, [De la fuite de données à la campagne de phishing](/fr/from-data-leak-to-phishing-campaign/)
