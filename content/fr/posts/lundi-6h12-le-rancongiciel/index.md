---
title: "Attaques ordinaires, épisode 9 : lundi, 6 h 12, le rançongiciel"
categories:
- security
tags:
- security
- cybersecurity
- ransomware
- backups
- incident-response
- vpn
- ordinary-attacks
date: '2027-01-01T08:00:00+01:00'
draft: false
slug: lundi-6h12-le-rancongiciel
translationKey: ordinary-attacks-09
series:
- Attaques ordinaires
series_order: 9
cover: cover.jpg
showHero: true
description: "Lundi, 6 h 12, dans une petite mairie : aucun dossier partagé ne s'ouvre, chacun contient la même note qui demande 80 000 €, et quelque chose tourne encore sur le réseau. En 2021, un grand oléoduc américain s'est arrêté plusieurs jours après une intrusion par un vieil accès à distance protégé par un seul mot de passe ; en 2024, l'ANSSI a traité 218 incidents dans des collectivités, environ 18 par mois. Pourquoi le rançongiciel est la dernière étape d'une attaque commencée des semaines avant, quoi faire dans la première heure, et les deux choses qui décident de la fin du lundi."
summary: "La note de rançon est la fin de l'histoire, pas le début : des semaines avant, quelqu'un est entré par un accès oublié, a exploré, et s'en est pris aux sauvegardes. Ce qui s'est passé sur un oléoduc américain et dans des mairies françaises, quoi faire dans la première heure (débrancher, ne pas éteindre, appeler), et pourquoi une sauvegarde hors d'atteinte et un plan sur papier décident de tout."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 9 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Lundi, 6 h 12. À la mairie d'une petite commune, le seul informaticien arrive tôt pour préparer la semaine. Il ouvre les dossiers partagés : urbanisme, cantine, état civil, RH. Aucun ne s'ouvre. Chaque fichier a une nouvelle extension, et dans chaque dossier il y a le même fichier texte :

> *Vos fichiers sont chiffrés. Pour les récupérer, payez 80 000 € sous 72 heures.*

Sur le serveur de fichiers, un processus que personne ne reconnaît tourne encore, et avance dans le partage des sauvegardes.

La maire arrive à 8 h. D'ici là, une question : est-ce qu'on coupe tout, le réseau entier, les téléphones, le site, les paiements de la cantine ? Ou est-ce qu'on essaie d'isoler seulement ce qui est infecté ?

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-09-lundi-6h12/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 9 : lundi, 6 h 12, le rançongiciel" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 102 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Un oléoduc, 2021.** En mai 2021, Colonial Pipeline, qui transporte une grande partie du carburant de la côte est des États-Unis, a arrêté son oléoduc plusieurs jours après un rançongiciel sur son réseau bureautique. Son PDG a ensuite expliqué au Sénat américain que les attaquants étaient entrés par [un ancien compte VPN qui n'était plus censé servir, protégé par un seul mot de passe et sans deuxième facteur](https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237). L'entreprise a payé environ 4,4 millions de dollars en bitcoin. Un mois plus tard, le ministère américain de la Justice [en a saisi environ 2,3 millions](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside).
- **Les collectivités françaises, 2024.** L'ANSSI a traité [218 incidents cyber dans des collectivités territoriales en 2024](https://cert.ssi.gouv.fr/uploads/CERTFR-2025-CTI-002.pdf), environ 18 par mois, surtout dans des communes et des intercommunalités. Vingt-cinq étaient des compromissions par rançongiciel, et 21 d'entre elles ont gravement perturbé le fonctionnement de la collectivité : état civil, cantines, action sociale, paie.

Dans les deux cas, la note de rançon a été la première chose que quelqu'un a vue. C'était la dernière chose que les attaquants ont faite.

## Le mécanisme, sans jargon

Un rançongiciel commence rarement le lundi matin. La note est la **fin** d'une suite commencée des semaines plus tôt :

```mermaid
flowchart LR
  A[Un accès oublié : vieux VPN, bureau à distance, mot de passe volé] --> B[Exploration discrète pendant des jours ou des semaines]
  B --> C[Droits d'administrateur, puis les sauvegardes]
  C --> D[Données copiées à l'extérieur]
  D --> E[Chiffrement, la nuit ou le week-end]
  E --> F[La note, lundi matin]
```

1. **L'entrée** est généralement banale : un accès à distance dont personne ne se souvient, un mot de passe réutilisé ou volé ([épisode 6](/fr/un-mot-de-passe-mille-portes/)), un boîtier VPN pas mis à jour.
2. **L'exploration** est discrète : l'attaquant regarde autour avec des outils ordinaires, trouve les comptes d'administration et les serveurs de fichiers.
3. **Les sauvegardes** sont une cible, pas un détail : si elles peuvent être supprimées ou chiffrées aussi, la victime n'a plus d'autre choix que payer. Beaucoup de groupes copient aussi les données, pour menacer de les publier.
4. **Le chiffrement** vient en dernier, quand personne ne regarde : samedi soir, un pont, des vacances.

C'est pour ça que deux choses décident de la fin du lundi. Une **sauvegarde que l'attaquant ne peut pas atteindre** (déconnectée, ou impossible à modifier ou supprimer, et à partir de laquelle quelqu'un a déjà vraiment restauré). Et un **plan écrit avant** : qui décide, qui appelle qui, ce qu'on coupe et dans quel ordre, écrit sur papier parce que le réseau ne sera pas là.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Accès initial** : inventoriez et fermez les accès à distance exposés (profils VPN, RDP, vieux boîtiers), imposez la MFA sur tous, mettez à jour d'abord les équipements en bordure. Les comptes hérités et les comptes de service qui peuvent ouvrir une session interactive sont des portes classiques.
- **Détecter avant le chiffrement** : nouveaux comptes admin, outils d'administration à distance (PsExec, logiciels RMM) à des heures inhabituelles, un compte de sauvegarde ou de service qui se connecte depuis un poste, accès massifs aux partages, tentatives de suppression des clichés instantanés ou des catalogues de sauvegarde. Chacun est une alarme moins chère que la note.
- **Sauvegardes** : 3-2-1 avec au moins une copie hors ligne ou immuable (verrouillage d'objet, identifiants séparés, domaine d'administration séparé). La console de sauvegarde ne doit pas être accessible avec un compte admin du domaine. Testez des restaurations complètes, pas seulement de fichiers, et chronométrez-les.
- **Endiguement** : isolez plutôt qu'éteindre (la mémoire et les journaux sont des preuves) ; segmentez pour qu'isoler un VLAN ne veuille pas dire arrêter toute la mairie. Changez les identifiants privilégiés (krbtgt deux fois compris) avant de restaurer, sinon vous restaurez dans le domaine d'un attaquant.
- **Restaurer sans réinfecter** : reconstruisez à partir d'images saines, restaurez les données d'avant la date d'intrusion, pas seulement d'avant le chiffrement. L'ANSSI et Cybermalveillance publient des guides ; signalez et portez plainte.
</details>

## Pourquoi ça marche

- **Les vieux accès sont invisibles.** L'équipe informatique de l'oléoduc ne savait pas que le profil VPN existait encore. Ce dont personne ne se souvient, personne ne le surveille.
- **Les petites structures ont un seul informaticien.** Une mairie, une clinique, une PME : une personne, pas d'astreinte de nuit, pas d'équipe sécurité.
- **Les sauvegardes sont souvent sur le même réseau.** Accessibles avec le même compte admin que l'attaquant vient d'obtenir.
- **Personne n'a répété.** La première fois que l'équipe se demande « qui décide ? », c'est à 6 h 12, avec le téléphone de la maire éteint.
- **Payer a l'air d'être le plus rapide.** Souvent, ce n'est pas le cas : les outils de déchiffrement sont lents et imparfaits, les données ont déjà été copiées, et payer vous marque comme client pour la prochaine fois.

## Les signaux

- Des **fichiers qui ne s'ouvrent plus**, avec une nouvelle extension, et un fichier texte dans chaque dossier.
- Un ordinateur soudain **très lent**, avec le disque qui tourne sans arrêt.
- Un **antivirus désactivé** ou des alertes de sécurité inattendues dans les jours d'avant.
- Des **comptes inconnus** avec des droits d'administrateur, ou des connexions la nuit sur des comptes d'habitude calmes.
- Des tâches de sauvegarde **échouées ou supprimées** récemment.

## Ce qu'on fait

**Pour vous**
1. Un fichier ne s'ouvre plus et une note demande de l'argent : **débranchez le câble réseau** (ou coupez le Wi-Fi), **n'éteignez pas l'ordinateur**, et **appelez l'informatique** tout de suite, depuis un téléphone.
2. N'essayez pas de réparer vous-même, ne payez pas, ne répondez pas à la note.
3. Notez ce que vous avez vu et à quelle heure : les premières minutes aident ceux qui vont enquêter.

**Pour votre équipe ou votre entreprise**
1. Une **sauvegarde que le réseau ne peut pas atteindre**, et une restauration complète testée au moins une fois par an.
2. Un **plan de crise sur papier** : qui décide, les numéros de téléphone (dont votre assureur et votre prestataire de réponse à incident), ce qu'on coupe d'abord, comment travailler sans informatique pendant quelques jours.
3. Répétez-le une fois : un exercice sur table de deux heures révèle les trous qui coûteraient deux semaines.

**Si vous êtes tech**
1. Fermez les accès à distance oubliés, et exigez une **deuxième étape** sur tous les autres.
2. Séparez le système de sauvegarde des comptes d'administration principaux, et alertez sur quiconque y touche.
3. Surveillez les étapes d'avant la note : nouveaux comptes admin, outils d'administration à distance la nuit, accès massifs aux fichiers.

## Si c'est déjà arrivé

- **Isolez, n'éteignez pas** : débranchez les machines infectées du réseau, laissez-les allumées pour l'enquête.
- **Appelez à l'aide** : votre prestataire informatique, votre assureur cyber, la plateforme [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/), et l'ANSSI pour les organismes publics. Portez plainte.
- **Ne payez pas par réflexe** : vérifiez d'abord si des sauvegardes ont survécu, et si un outil de déchiffrement gratuit existe sur [No More Ransom](https://www.nomoreransom.org/).
- **Changez tous les mots de passe privilégiés** avant de restaurer, depuis des machines saines.
- **Restaurez d'avant l'intrusion**, pas seulement d'avant le chiffrement : l'attaquant était là des semaines plus tôt. Prévenez les personnes dont les données ont pu être copiées, et la CNIL sous 72 heures.

## Le vivre dans BREACH

La saison 4 de [BREACH](https://breach-game.github.io/breach/), **La mairie**, est cet épisode, joué côté défense. **1. Lundi, 6 h 12** vous met sur les journaux de la mairie de Corbelle pendant que quelque chose tourne encore : trouvez le compte de sauvegarde qui se connecte depuis un poste avec un mot de passe, alors qu'il vient toujours d'un serveur avec une clé, et décidez quoi couper. **2. La cellule de crise** vous fait conseiller une maire qui doit décider avant midi, **3. Restaurer sans réinfecter** et **4. Plus jamais** font ce que dit leur titre. Dans la boutique communautaire, le **Dossier 39 : cinq heures du matin** s'inspire de l'oléoduc de 2021 : un vieil accès à distance, une rançon à l'aube, et une heure pour décider si on arrête tout.

{{< alert "circle-info" >}}
**À retenir**

- Le rançongiciel est la dernière étape. L'accès oublié, l'exploration et l'attaque des sauvegardes sont venus des semaines avant, et peuvent se voir.
- Dans les premières minutes : débrancher, ne pas éteindre, appeler.
- Une sauvegarde hors d'atteinte et un plan sur papier décident de la fin du lundi.
{{< /alert >}}

*Prochain épisode, dimanche : la facture avec le nouvel IBAN.*

## Sources

- Dark Reading, [Colonial Pipeline CEO: ransomware attack started via pilfered "legacy" VPN account](https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237) (juin 2021)
- Département de la Justice des États-Unis, [Department of Justice seizes $2.3 million in cryptocurrency paid to the ransomware extortionists Darkside](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside) (juin 2021)
- CERT-FR / ANSSI, [Synthèse de la menace ciblant les collectivités territoriales](https://cert.ssi.gouv.fr/uploads/CERTFR-2025-CTI-002.pdf) (février 2025)
