---
title: "Attaques ordinaires, épisode 14 : le correctif jamais appliqué"
categories:
- security
tags:
- security
- devsecops
- patching
- vulnerability-management
- sbom
- log4j
- ordinary-attacks
date: '2027-01-11T08:00:00+01:00'
draft: false
slug: le-correctif-jamais-applique
translationKey: ordinary-attacks-14
series:
- Attaques ordinaires
series_order: 14
cover: cover.jpg
showHero: true
description: "Un bulletin de sécurité le lundi, faille critique, correctif disponible ; un ticket qui dit « après la mise en prod » ; et deux mois plus tard, une requête sur le portail clients que personne ne reconnaît. En 2017, une agence d'évaluation de crédit a reçu l'alerte en mars et a été piratée en mai par le seul portail que personne n'avait corrigé, exposant 145 millions de personnes ; en 2021, six mois après le correctif de Log4Shell, des attaquants entraient encore par des serveurs pas à jour. Pourquoi le correctif est une course qu'on le veuille ou non, et les trois choses qui la gagnent : savoir où est le composant, commencer par ce qui est exposé sur Internet, et vérifier ce qui tourne vraiment."
summary: "La plupart des intrusions n'ont pas besoin d'une nouvelle faille, juste d'une ancienne dont personne n'a installé le correctif. Ce que l'ont montré une agence de crédit et la suite de Log4Shell, pourquoi les attaquants lisent les mêmes bulletins que vous, et pourquoi « déployé » ne veut pas dire « en service »."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 14 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Lundi matin, jour 1. Un bulletin de sécurité arrive : *faille critique dans le framework web, correctif disponible, exploitation attendue sous peu*. Quelqu'un ouvre un ticket : *Appliquer le correctif. À faire, après la mise en prod.*

La mise en prod glisse d'une semaine. Puis d'une autre. Puis les congés. Le ticket reste dans la colonne où les tickets attendent.

Jour 62. Dans les journaux du portail clients, une requête que personne ne reconnaît : un paramètre bizarre, une réponse `200 OK`. Le correctif est disponible depuis deux mois. Il ne tourne toujours pas.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-14-le-correctif/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 14 : le correctif jamais appliqué" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 108 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Une agence de crédit, 2017.** Le 7 mars 2017, le projet Apache Struts a annoncé une faille critique et [publié le correctif le jour même](https://news.apache.org/foundation/entry/media-alert-the-apache-software). Equifax a été alertée le lendemain et a fait suivre l'alerte en interne, mais son portail de réclamations en ligne, qui tournait sous Struts, n'a jamais été corrigé. À partir de la mi-mai, des attaquants sont entrés par ce portail et y sont restés 76 jours, en lançant des milliers de requêtes sur les bases de données. Selon la Cour des comptes américaine (GAO), [les données personnelles d'au moins 145,5 millions de personnes](https://www.gao.gov/assets/gao-18-559-highlights.pdf) ont été exposées. Un certificat expiré sur un équipement d'inspection a en plus empêché de voir les données sortir.
- **Une bibliothèque de journalisation, 2021.** En décembre 2021, Log4Shell a frappé Log4j, une bibliothèque de journalisation cachée dans des milliers de produits, dont beaucoup de propriétaires ignoraient qu'ils la contenaient. Six mois plus tard, en juin 2022, l'agence américaine de cybersécurité CISA avertissait que des attaquants [l'exploitaient encore sur des serveurs exposés pas corrigés](https://www.cisa.gov/news-events/alerts/2022/06/23/malicious-cyber-actors-continue-exploit-log4shell-vmware-horizon), et demandait aux organisations qui n'avaient pas corrigé de considérer qu'elles étaient compromises.

Aucune des deux attaques n'a eu besoin d'une faille nouvelle et inconnue. Le correctif était public. Il n'était simplement pas installé.

## Le mécanisme, sans jargon

Quand un correctif sort, **les attaquants lisent aussi le bulletin**. Le correctif lui-même montre où était le trou. En quelques jours, parfois quelques heures, un code d'attaque fonctionne, et des robots parcourent tout Internet à la recherche des systèmes qui répondent avec l'ancienne version.

```mermaid
flowchart LR
  B[Bulletin et correctif publiés] --> A1[Les attaquants étudient le correctif]
  A1 --> A2[Attaque fonctionnelle en quelques jours]
  A2 --> A3[Tout Internet scanné]
  B --> Y1[Où est-ce qu'on l'utilise ?]
  Y1 --> Y2[D'abord ce qui est exposé]
  Y2 --> Y3[Vérifier ce qui tourne vraiment]
```

Vous êtes donc dans une course, que vous le vouliez ou non. Trois choses la décident :

1. **Savoir où se trouve le composant.** Log4j était dans des produits achetés, dans d'autres bibliothèques. Sans liste de ce qui tourne chez vous, la première semaine passe à chercher.
2. **Commencer par ce qui est exposé sur Internet.** Les scores de gravité sont les mêmes pour tout le monde ; l'exposition, non. Une faille critique sur un serveur accessible seulement en interne peut attendre quelques jours ; le portail clients, non.
3. **Vérifier ce qui tourne vraiment.** « Déployé », c'est ce que dit le robot de déploiement. « En service », c'est ce que le serveur répond quand on lui demande sa version. Un déploiement raté, une vieille image en cache quelque part, un serveur que personne n'a listé : le correctif peut être « fait » et pourtant absent.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Une SBOM à chaque build** (CycloneDX ou SPDX), stockée avec l'artefact, pour que « sommes-nous touchés ? » soit une requête, pas une enquête. Incluez les logiciels achetés : demandez la leur aux éditeurs.
- **Priorisez par exploitation et exposition**, pas seulement le CVSS : le [catalogue des vulnérabilités exploitées de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) et les scores EPSS disent ce qui est utilisé maintenant ; votre inventaire dit ce qui est joignable.
- **Fixez des délais selon l'exposition** : exposé sur Internet et exploité en jours (ou heures), interne en semaines, avec un responsable et un processus de dérogation qui expire.
- **Vérifiez la version en service** après chaque déploiement (un point de terminaison de version, une requête de paquet sur l'hôte, une vérification d'empreinte d'image), et alertez en cas d'écart avec la livraison.
- **Quand on ne peut pas corriger** : atténuez (règle WAF, désactivation de la fonction, isolement de l'hôte), puis cherchez des traces d'intrusion depuis la date de publication de la faille, pas depuis la date du correctif. C'était exactement le conseil de la CISA pour Log4Shell : présumer la compromission.
- Surveillez les surveillants : l'angle mort d'Equifax était un équipement d'inspection au certificat expiré depuis des mois.
</details>

## Pourquoi ça marche

- **Le correctif est en concurrence avec tout le reste.** Les fonctionnalités ont des échéances et des responsables ; le ticket de correctif, ni l'un ni l'autre.
- **« Si ça marche, on n'y touche pas. »** Les mises à jour peuvent casser des choses, alors on attend, et l'attente devient le risque.
- **Personne ne sait ce qu'il y a dedans.** Une bibliothèque dans un produit dans un serveur : le bulletin ne dit pas « vous », donc personne ne se sent concerné.
- **La gravité sans le contexte.** Des centaines d'alertes « critiques » par mois, toutes avec le même badge rouge, et aucun moyen de voir laquelle est exposée.
- **Le robot dit « réussi ».** Tout le monde fait confiance à la coche verte, personne ne demande au serveur.

## Les signaux

- Des tickets **« appliquer le correctif »** de plus d'un mois, surtout sur des systèmes exposés.
- Un **bulletin** sur un composant que vous n'êtes « pas sûr » d'utiliser.
- Des serveurs ou équipements **sans responsable** dans l'inventaire, ou absents de l'inventaire.
- Une version annoncée par le serveur qui **ne correspond pas** à ce qui a été déployé.
- Des requêtes bizarres dans les journaux **juste après** un bulletin public sur un produit que vous utilisez.

## Ce qu'on fait

**Pour vous**
1. Acceptez les **mises à jour** du téléphone, de l'ordinateur et de la box, et ne repoussez pas le redémarrage pendant des semaines : c'est là que le correctif s'applique vraiment.
2. Remplacez les appareils et applications qui **ne reçoivent plus de mises à jour**.
3. Au travail, si vous voyez un bulletin de sécurité sur un outil de votre équipe, **dites-le**. Personne ne vous en voudra pour un doublon.

**Pour votre équipe ou votre entreprise**
1. Tenez **la liste de ce que vous possédez et faites tourner** : serveurs, applications, équipements, et les principaux composants qu'ils contiennent.
2. Fixez des **délais selon l'exposition** : des jours, pas des mois, pour ce qui est sur Internet ; donnez un responsable à chaque correctif.
3. Traitez un correctif en retard comme un **risque accepté par quelqu'un qui en a l'autorité**, pas comme un ticket qui vieillit en silence.

**Pour la plateforme**
1. Produisez une **nomenclature logicielle à chaque build** et interrogez-la quand un bulletin arrive.
2. Utilisez la **liste des failles exploitées** comme première priorité, avant la gravité brute.
3. **Vérifiez la version en service** après chaque déploiement, et alertez en cas d'écart.

## Si c'est déjà arrivé

- **Corrigez ou atténuez maintenant** (désactiver la fonction, filtrer la requête, isoler l'hôte) sur tout ce qui est exposé.
- **Remontez depuis la date du bulletin**, pas depuis aujourd'hui : cherchez dans les journaux les tentatives d'exploitation depuis que la faille est publique.
- Si vous trouvez des traces d'entrée, **traitez-le comme une intrusion** : isoler, changer les identifiants, appeler à l'aide (Cybermalveillance ou votre prestataire de réponse à incident).
- **Trouvez tous les autres endroits** où tourne le même composant, y compris dans les produits achetés : interrogez vos éditeurs.
- Ensuite, écrivez **pourquoi le correctif a attendu**, et corrigez ça, pas seulement le serveur.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **Le correctif du vendredi** suit un petit éditeur de logiciels avec trois bulletins de sécurité la même semaine : dans **1. Trois alertes**, vous inventoriez les produits avec `sbom --vuln` et décidez selon l'exposition, dans **2. Ce qui tourne vraiment**, vous découvrez que le déploiement « réussi » du vendredi n'est jamais arrivé et trouvez pourquoi l'ancienne version est revenue, et dans **3. La politique de correctifs**, vous écrivez les règles. Dans la boutique communautaire, le **Dossier 20 : le correctif oublié** s'inspire de l'agence de crédit de 2017 (le composant oublié, l'équipement d'inspection aveuglé), et le **Dossier 25 : la recherche à distance** de Log4Shell : trouver les serveurs touchés, y compris dans les logiciels achetés, protéger ce qu'on ne peut pas corriger, et chercher qui est passé avant.

{{< alert "circle-info" >}}
**À retenir**

- Quand un correctif sort, les attaquants lisent aussi le bulletin. C'est une course.
- Sachez ce que vous possédez, commencez par ce qui est exposé sur Internet.
- Déployé ne veut pas dire en service : vérifiez la version que le serveur répond vraiment.
{{< /alert >}}

*Prochain épisode, mercredi : la sauvegarde qui était vide.*

## Sources

- The Apache Software Foundation, [Media alert: the Apache Software Foundation confirms Equifax data breach due to failure to install patches provided for Apache Struts exploit](https://news.apache.org/foundation/entry/media-alert-the-apache-software) (septembre 2017)
- US Government Accountability Office, [Data protection: actions taken by Equifax and federal agencies in response to the 2017 breach, GAO-18-559](https://www.gao.gov/assets/gao-18-559-highlights.pdf) (août 2018)
- CISA, [Malicious cyber actors continue to exploit Log4Shell in VMware Horizon systems](https://www.cisa.gov/news-events/alerts/2022/06/23/malicious-cyber-actors-continue-exploit-log4shell-vmware-horizon) (juin 2022)
