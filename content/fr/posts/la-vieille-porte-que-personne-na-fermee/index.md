---
title: "Attaques ordinaires, épisode 29 : la vieille porte que personne n'a fermée"
categories:
- security
tags:
- security
- api
- access-control
- idor
- ordinary-attacks
date: '2027-02-10T08:00:00+01:00'
draft: false
slug: la-vieille-porte-que-personne-na-fermee
translationKey: ordinary-attacks-29
series:
- Attaques ordinaires
series_order: 29
cover: cover.jpg
showHero: true
description: "Vous recevez un lien vers votre document, avec un numéro à la fin ; par curiosité vous changez un chiffre, et le document de quelqu'un d'autre s'ouvre : pas de mot de passe, pas de piratage, juste une porte que personne n'a pensé à fermer. En 2019, un assureur immobilier américain laissait environ 885 millions de documents à un numéro les uns des autres, et en 2022 l'interface oubliée d'un opérateur australien a exposé plus de 9,5 millions de clients, selon le régulateur. Les deux portes (un lien qui se devine, une vieille entrée que personne ne surveille) et la seule question qui ferme les deux : le système vérifie-t-il qui demande, à chaque fois ?"
summary: "Un lien où changer un chiffre ouvre le dossier de quelqu'un d'autre, et une ancienne interface que plus personne ne surveille. Deux portes toutes simples derrière d'énormes fuites, et le réflexe qui les ferme : vérifier qui demande, à chaque demande, à chaque porte, les vieilles comprises."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 29 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vous recevez un mail : *votre document est prêt.* Vous cliquez. L'adresse se termine par un numéro : `...?id=104817`.

Par curiosité, ou par une faute de frappe, vous changez le dernier chiffre en 8. Un autre document s'ouvre. Un nom que vous ne connaissez pas, une adresse, des coordonnées bancaires. **Le dossier de quelqu'un d'autre.**

Pas de mot de passe, pas de piratage, pas d'outil spécial. Juste une porte que personne n'a pensé à fermer.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-29-la-vieille-porte/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 29 : la vieille porte que personne n'a fermée" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 94 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **First American, 2019.** Le site de cet assureur immobilier américain laissait n'importe qui voir des documents liés à des prêts immobiliers, remontant jusqu'à 2003, **simplement en changeant un numéro dans un lien** : environ **885 millions** de documents avec numéros de compte, documents fiscaux et d'identité, [a révélé KrebsOnSecurity](https://krebsonsecurity.com/2019/05/first-american-financial-corp-leaked-hundreds-of-millions-of-title-insurance-records/). L'équipe sécurité de l'entreprise avait repéré le problème des mois plus tôt. En 2021, le gendarme boursier américain (SEC) [a sanctionné l'entreprise](https://krebsonsecurity.com/2021/06/first-american-financial-pays-farcical-500k-fine/) pour ne pas l'avoir fait remonter.
- **Optus, 2022.** Chez l'opérateur australien, les données de **plus de 9,5 millions** de clients actuels et anciens ont été consultées. Selon le [régulateur des télécoms ACMA](https://www.acma.gov.au/acma-statement-2022-optus-data-breach), c'est passé par une interface sur un domaine resté en ligne pendant des années, dont le contrôle d'accès avait été affaibli par une erreur de code en 2018 ; la même erreur a été corrigée sur le site principal en 2021, mais pas sur ce domaine. Optus a indiqué qu'il se défendrait.

Aucun des deux cas n'a demandé d'attaque sophistiquée. C'étaient **des portes qui existaient, qui marchaient, et que personne ne vérifiait**.

## Le mécanisme, sans jargon

Il y a deux sortes de vieilles portes.

1. **Un lien qui se devine.** Le site montre le document numéro 104818 à qui le demande, sans vérifier qu'il appartient à la personne qui demande. Les numéros se suivent : essayer le suivant suffit.
2. **Une vieille entrée.** Une adresse de test, une interface pour une ancienne appli partenaire, une version 1 que plus personne n'utilise. Elle est toujours en ligne, toujours branchée sur les vraies données, et personne ne la surveille, ne la met à jour ni ne la teste.

```mermaid
flowchart LR
  R[Une demande] --> Q{Le système vérifie-t-il qui demande ?}
  Q -->|oui, à chaque fois| OK[Seulement vos données]
  Q -->|non, ou pas sur cette vieille porte| ALL[Les données de tout le monde, une par une]
```

Dans les deux cas, la question est la même : **à chaque demande, le système vérifie-t-il qui demande, et s'il en a le droit ?** Pas seulement à la connexion. Pas seulement sur le site principal. À chaque demande, à chaque porte.

<details>
<summary><strong>Pour les techs</strong></summary>

- **IDOR / contrôle d'autorisation au niveau objet défaillant** : c'est le premier risque du OWASP API Security Top 10 (API1) ; un point d'API prend un identifiant d'objet venu du client et renvoie l'objet sans vérifier à qui il appartient.
- **Corriger à la source** : un contrôle d'autorisation à chaque accès à un objet, côté serveur, lié à l'identité authentifiée ; le centraliser dans une couche commune plutôt que dans chaque handler ; écrire des tests qui demandent l'objet d'un autre utilisateur et attendent un refus.
- **Des identifiants indevinables** (UUID aléatoires, liens signés à durée limitée) freinent l'énumération, mais **ne remplacent pas** le contrôle d'autorisation.
- **API fantômes et zombies** : tenir l'inventaire de chaque domaine, point d'API et version exposés (à partir du DNS, des passerelles, des load balancers cloud, des certificats), avec un responsable ; décommissionner les anciennes versions ; tout faire passer par la même passerelle et la même authentification.
- **Détection** : limites de débit et alertes sur les accès séquentiels, sur de nombreux identifiants d'objets différents par client, et sur le trafic vers des points censés être morts.
- **Propager les correctifs** : quand on corrige un type de bug à un endroit, on le cherche partout ailleurs (analyse de variantes).
</details>

## Pourquoi ça marche

- **Le contrôle s'oublie facilement.** La page marche parfaitement pour le bon utilisateur ; personne ne teste avec le mauvais.
- **Les numéros sont pratiques.** Les identifiants qui se suivent sont le réglage par défaut de la plupart des bases de données.
- **Les vieilles portes sont invisibles.** Personne ne les liste, donc personne ne les teste ni ne les surveille.
- **Les correctifs ne voyagent pas.** Un bug corrigé sur le site principal reste ouvert sur la copie d'à côté.
- **Les alertes se perdent.** Dans les deux cas, le problème avait déjà été remarqué en interne.

## Les signaux

- Des liens ou des adresses avec **des numéros qui se suivent** pour des documents personnels.
- Des domaines du genre `test.`, `old.`, `v1.` ou au nom d'un ancien partenaire, **qui répondent encore**.
- Personne ne sait donner **la liste complète** de vos adresses et interfaces exposées.
- Des constats de sécurité qui restent **« en cours »** pendant des mois.
- Du trafic sur des points d'API que, officiellement, **personne n'utilise**.

## Ce qu'on fait

**Pour vous**
1. Si vous voyez les données de quelqu'un d'autre, **n'explorez pas plus loin**. Arrêtez-vous.
2. **Notez** ce que vous avez vu (l'adresse, l'heure), sans rien télécharger.
3. **Signalez-le** à l'entreprise (contact sécurité, délégué à la protection des données). Beaucoup ont une page pour ça.

**Pour votre équipe ou votre entreprise**
1. Tenez **la liste de chaque adresse et interface exposée**, avec un responsable, revue régulièrement.
2. **Fermez ce qui ne sert plus** : anciennes versions, adresses de test, interfaces d'anciens partenaires.
3. Donnez aux constats de sécurité **une échéance et un responsable**, et faites remonter quand ça dérape.

**Si vous êtes tech**
1. **Vérifiez l'autorisation à chaque demande**, côté serveur, pour chaque objet.
2. Utilisez **des identifiants impossibles à deviner**, et des liens signés qui expirent.
3. **Testez aussi les vieilles portes** : chaque version, chaque domaine, chaque interface partenaire.

## Si c'est déjà arrivé

- **Fermez la porte** (ou mettez-la derrière une authentification) tout de suite, même avant de tout comprendre.
- **Lisez les journaux** pour savoir qui a consulté quoi, et combien d'objets.
- **Cherchez le même bug ailleurs** : autres points d'API, autres versions, autres domaines.
- **Notifiez** : la CNIL sous 72 h, et les personnes concernées si le risque est élevé.
- **Remerciez et protégez** la personne qui l'a signalé ; c'est comme ça que le prochain sera signalé aussi.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la boutique communautaire a les deux portes. Le **Dossier 10 : à un numéro près** s'inspire de l'assureur de 2019 : **1. Le lien dans l'e-mail**, **2. À un numéro près** et **3. Pour qui**. Le **Dossier 35 : le domaine sans propriétaire** s'inspire de l'opérateur de 2022 : **1. Trois nuits de septembre** et **2. Le domaine sans propriétaire**. Dans le jeu principal, la **Saison 11 : le comptoir** a sa propre version, dans **2. Le compte d'à côté**.

{{< alert "circle-info" >}}
**À retenir**

- Une porte que personne ne surveille reste une porte.
- Vérifiez qui demande, à chaque fois, à chaque porte.
- Quand vous corrigez un bug, cherchez ses jumeaux.
{{< /alert >}}

*Prochain épisode, vendredi : l'alerte que personne n'a lue.*

{{< hunt n=4 >}}

## Sources

- KrebsOnSecurity, [First American Financial Corp. leaked hundreds of millions of title insurance records](https://krebsonsecurity.com/2019/05/first-american-financial-corp-leaked-hundreds-of-millions-of-title-insurance-records/) (mai 2019)
- KrebsOnSecurity, [First American Financial pays farcical $500K fine](https://krebsonsecurity.com/2021/06/first-american-financial-pays-farcical-500k-fine/) (juin 2021)
- ACMA, [Statement on 2022 Optus data breach](https://www.acma.gov.au/acma-statement-2022-optus-data-breach)
- iTnews, [Optus breach allegedly enabled by access control coding error](https://www.itnews.com.au/news/optus-breach-allegedly-enabled-by-access-control-coding-error-608985) (juin 2024)
- OWASP, [API Security Top 10 : API1 Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
