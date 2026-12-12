---
title: "Attaques ordinaires, épisode 10 : la facture avec le nouvel IBAN"
categories:
- security
tags:
- security
- cybersecurity
- bec
- fraud
- email
- dmarc
- ordinary-attacks
date: '2027-01-03T08:00:00+01:00'
draft: false
slug: la-facture-avec-le-nouvel-iban
translationKey: ordinary-attacks-10
series:
- Attaques ordinaires
series_order: 10
cover: cover.jpg
showHero: true
description: "Un e-mail de votre fournisseur habituel : même logo, même signature, même ton, et un petit changement, l'IBAN. Entre 2013 et 2015, deux géants de la tech ont versé plus de 100 millions de dollars à une fausse copie d'un de leurs vrais fournisseurs ; en 2024, le FBI a recensé 2,77 milliards de dollars perdus à cause de cette fraude. Pourquoi les vérifications de l'e-mail passent toutes, pourquoi la seule vérification qui marche se fait hors de l'e-mail, et la règle simple qui l'arrête : un nouvel IBAN se confirme par téléphone, sur un numéro que vous aviez déjà."
summary: "La fausse facture n'a pas l'air fausse : elle vient d'un domaine sosie bien configuré, ou de la vraie messagerie piratée du fournisseur. Comment deux géants de la tech ont perdu plus de 100 millions de dollars ainsi, pourquoi authentifié ne veut pas dire à nous, et la règle du rappel qui l'arrête dans toutes les entreprises, de la boulangerie à la multinationale."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 10 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Lundi, 9 h 47. Dans la boîte de la comptabilité, un e-mail d'un fournisseur avec qui vous travaillez depuis des années. Même logo, même signature, même ton poli, le numéro de facture suit le précédent. Un petit changement :

> *Bonjour, notre banque a changé. Merci d'utiliser ces nouvelles coordonnées pour la facture F-2611. Cordialement.*

Le montant, 18 400 €, correspond à la commande. L'e-mail est passé par le filtre antispam, aucun bandeau d'alerte, aucune faute d'orthographe. Le nouveau compte est dans un autre pays, mais les fournisseurs changent de banque tout le temps. Vous saisissez le nouvel IBAN, le virement part à midi.

Trois semaines plus tard, le vrai fournisseur appelle : il n'a pas été payé.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-10-la-facture/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 10 : la facture avec le nouvel IBAN" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 94 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Deux géants de la tech, de 2013 à 2015.** Un escroc a enregistré une société portant le même nom qu'un vrai fabricant taïwanais de matériel qui fournissait Facebook et Google, ouvert des comptes bancaires à ce nom, et envoyé de fausses factures, contrats et lettres depuis des adresses e-mail sosies. Les deux entreprises ont viré environ [99 millions et 23 millions de dollars](https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/) avant que ce soit remarqué. Il a été condamné à cinq ans de prison en 2019 ; l'essentiel de l'argent a été récupéré, après des années de procédures.
- **Des milliards par an.** Le centre de plaintes du FBI appelle ça la *compromission de messagerie d'entreprise* (en France, on parle de FOVI, fraude aux faux ordres de virement). En 2024, il a reçu 21 442 plaintes et recensé [2,77 milliards de dollars de pertes déclarées](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf), la deuxième fraude la plus coûteuse après les arnaques à l'investissement. Et ce ne sont que les cas déclarés aux États-Unis.

Si ça a marché sur des entreprises avec des équipes de sécurité entières, ça peut marcher sur une boulangerie, un cabinet médical ou une mairie. L'astuce n'est pas technique. C'est un changement d'IBAN que personne ne vérifie.

## Le mécanisme, sans jargon

Il y a deux façons d'envoyer cet e-mail, et elles mènent au même endroit.

1. **Un domaine sosie.** L'escroc achète une adresse presque identique à celle du fournisseur : `fournitures-amaud.fr` au lieu de `fournitures-arnaud.fr` (un *rn* est devenu un *m*), un tiret en plus, `.com` au lieu de `.fr`. Puis il le configure proprement. Les vérifications que fait votre serveur de messagerie (SPF, DKIM, DMARC) **passent toutes**, parce que l'e-mail vient vraiment de ce domaine. Ces vérifications prouvent que l'e-mail vient du domaine qu'il annonce, pas que ce domaine est celui que vous connaissez. Authentifié ne veut pas dire à nous.
2. **La vraie messagerie du fournisseur, piratée.** Encore plus simple : l'escroc vole le mot de passe de quelqu'un chez le fournisseur (une fausse page de connexion, [épisode 4](/fr/votre-mot-de-passe-a-expire-le-faux-sms-du-service-informatique/) ; un mot de passe réutilisé, [épisode 6](/fr/un-mot-de-passe-mille-portes/)), lit les échanges pendant quelques semaines, et répond dans une vraie conversation au bon moment, depuis la vraie adresse.

```mermaid
flowchart LR
  A[E-mail du fournisseur, faux ou piraté] --> B[Nouvel IBAN]
  B --> C{Vérifié hors de l'e-mail ?}
  C -- Non --> D[Virement à l'escroc]
  C -- Oui : rappel sur un numéro connu --> E[Fraude arrêtée]
```

Dans les deux cas, **rien dans l'e-mail lui-même** ne permet d'en être sûr. La seule vérification qui marche passe par un autre canal : rappeler le fournisseur sur un numéro **que vous aviez déjà** (une ancienne facture, le contrat, votre fichier fournisseurs), jamais celui de l'e-mail, qui peut mener à l'escroc.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Protégez votre propre domaine** pour qu'on ne puisse pas l'usurper directement : SPF listant vos vrais expéditeurs, DKIM sur chaque service d'envoi, et DMARC passé progressivement de `p=none` à `p=quarantine` puis `p=reject`, en s'appuyant sur les rapports agrégés pour trouver d'abord les expéditeurs légitimes (lettre d'information, logiciel de facturation, CRM). Ça n'arrête pas les sosies, mais ça arrête l'attaque la moins chère.
- **Repérez les sosies à la réception** : signalez les premiers expéditeurs et les domaines enregistrés récemment, affichez un bandeau « externe » visible, et utilisez la détection de domaines cousins de votre passerelle de messagerie pour votre domaine et ceux de vos principaux fournisseurs.
- **Surveillez les cousins de votre domaine** : les journaux de transparence des certificats et la surveillance des enregistrements révèlent les sosies de votre nom, souvent avant qu'ils servent. Enregistrer vous-même les plus évidents coûte peu.
- **La compromission d'une boîte** se voit dans les journaux d'audit : nouvelles règles de boîte (transfert, déplacement vers RSS ou archives), connexions depuis de nouveaux pays, autorisations OAuth à des applications inconnues. MFA résistante au hameçonnage ([épisode 4](/fr/votre-mot-de-passe-a-expire-le-faux-sms-du-service-informatique/)) sur les comptes qui gèrent les paiements.
- **Dans l'ERP ou l'outil bancaire** : tout changement d'IBAN fournisseur déclenche un blocage, une tâche de rappel et un second approbateur. Depuis octobre 2025, les banques de la zone euro vérifient aussi la concordance entre le nom du bénéficiaire et l'IBAN pour les virements : lisez l'alerte quand elle apparaît.
</details>

## Pourquoi ça marche

- **Ça ressemble exactement au travail normal.** Les fournisseurs changent bien de banque. Les factures arrivent bien par e-mail. Rien ne détonne.
- **Les vérifications de l'e-mail rassurent tout le monde.** Pas d'alerte, pas de dossier spam : tout dit « légitime ».
- **Le moment.** Le message arrive en fin de mois, avant des congés, quand une facture est vraiment attendue, parce que l'escroc a lu les vrais échanges.
- **La pression, en douceur.** « Notre ancien compte est clôturé, le virement sera rejeté, merci de mettre à jour aujourd'hui. »
- **Personne n'est responsable de la vérification.** La comptabilité pense que les achats ont vérifié, les achats pensent que la banque vérifie, et la banque ne vérifiait longtemps que le numéro de compte.

## Les signaux

- **Un changement de coordonnées bancaires**, par e-mail, quelle que soit la raison donnée. À lui seul, c'est le signal.
- Un nouveau compte **dans un autre pays** ou à un autre nom que celui du fournisseur.
- **L'urgence ou le secret** : « aujourd'hui », « l'ancien compte est fermé », « ne m'appelez pas, je suis en réunion ».
- Une adresse d'expéditeur **presque** juste, ou une adresse de réponse différente de l'expéditeur.
- Un **numéro de téléphone** inhabituel dans la signature, ou différent de votre fichier.

## Ce qu'on fait

**Pour vous**
1. Un nouvel IBAN dans un e-mail : **rappelez le fournisseur** au numéro que vous avez déjà, jamais celui du message, et confirmez les coordonnées à voix haute.
2. Ne modifiez jamais des coordonnées bancaires à partir d'un seul e-mail, même s'il vient de quelqu'un que vous connaissez, même si c'est urgent.
3. Si quelque chose cloche, parlez-en à votre responsable. Un jour de retard coûte moins qu'un virement perdu.

**Pour votre équipe ou votre entreprise**
1. Écrivez la règle : **aucun changement d'IBAN sans rappel** sur un numéro connu, consigné dans le dossier fournisseur.
2. **Deux personnes** valident tout changement de coordonnées, et le premier virement vers les nouvelles.
3. Dites à vos propres clients **que vous ne changerez jamais votre IBAN** par simple e-mail, sur vos factures et votre site. Ça les protège, et votre réputation avec.

**Si vous êtes tech**
1. Publiez SPF, DKIM et une politique DMARC à `p=reject` pour votre domaine une fois les rapports propres.
2. Signalez dans la messagerie les domaines sosies, les domaines récents et les premiers expéditeurs.
3. Faites du changement d'IBAN dans l'ERP un circuit bloquant : blocage, tâche de rappel, second approbateur.

## Si c'est déjà arrivé

- **Appelez votre banque immédiatement**, pas demain : demandez un rappel des fonds. Dans les premières heures ou les premiers jours, l'argent peut parfois être bloqué à la banque destinataire.
- **Portez plainte** et signalez-le : sur [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/), et auprès du service fraude de votre banque.
- **Prévenez le vrai fournisseur** : sa messagerie est peut-être piratée, et ses autres clients sont visés aussi.
- **Vérifiez vos propres boîtes** (règles de boîte, connexions inconnues) : l'escroc a peut-être lu votre côté aussi.
- **Gardez tout** : l'e-mail avec ses en-têtes complets, la facture, les confirmations bancaires.

## Le vivre dans BREACH

Le hors-série **Le domaine sosie** de [BREACH](https://breach-game.github.io/breach/) suit un petit cabinet comptable dont les clients reçoivent de fausses factures avec un nouvel IBAN. Dans **1. La facture qui change de banque**, vous lisez les en-têtes du faux e-mail, voyez SPF, DKIM et DMARC passer, interrogez le whois du domaine et comprenez pourquoi « authentifié » ne veut pas dire « à nous ». **2. Notre propre nom** voit les fraudeurs utiliser le vrai domaine du cabinet : vous lisez sa politique avec `dig` et durcissez SPF et DMARC sans casser la lettre d'information. **3. Ce que le site raconte** demande comment les fraudeurs savaient qui paie les factures et avec quel logiciel, et vous fait réduire ce que le cabinet publie.

{{< alert "circle-info" >}}
**À retenir**

- Tout changement d'IBAN par e-mail est suspect tant qu'il n'est pas vérifié hors de l'e-mail.
- On rappelle sur un numéro qu'on avait déjà, jamais celui du message.
- Authentifié ne veut pas dire à nous : les vérifications prouvent d'où vient l'e-mail, pas que c'est quelqu'un que vous connaissez.
{{< /alert >}}

*Prochain épisode, mardi : la caméra du salon.*

## Sources

- SecurityWeek, [Lithuanian man sentenced to prison over BEC scheme targeting Facebook, Google](https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/) (décembre 2019)
- FBI Internet Crime Complaint Center, [2024 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf) (avril 2025)
