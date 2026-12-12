---
title: "Attaques ordinaires, épisode 15 : la sauvegarde qui était vide"
categories:
- security
tags:
- security
- backup
- disaster-recovery
- ransomware
- resilience
- ordinary-attacks
date: '2027-01-13T08:00:00+01:00'
draft: false
slug: la-sauvegarde-qui-etait-vide
translationKey: ordinary-attacks-15
series:
- Attaques ordinaires
series_order: 15
cover: cover.jpg
showHero: true
description: "Une table effacée par erreur, pas de panique, il y a une sauvegarde chaque nuit ; sauf que chaque nuit depuis trois semaines, la sauvegarde affichait « terminé » et ne copiait rien. En 2017, un géant du transport maritime a perdu d'un coup environ 150 serveurs d'annuaire parce qu'ils se copiaient entre eux, et a été sauvé par un serveur au Ghana qu'une coupure de courant avait mis hors ligne ; la même année, un éditeur de logiciels a perdu six heures de données parce qu'aucune de ses méthodes de sauvegarde ne fonctionnait au moment voulu. Pourquoi une copie synchronisée n'est pas une sauvegarde, ce que demande vraiment la règle 3-2-1, et pourquoi une sauvegarde n'existe qu'une fois restaurée."
summary: "Tout le monde a des sauvegardes jusqu'au jour où il en a besoin. Un géant du transport sauvé par une coupure de courant au Ghana, un éditeur dont tous les filets de sécurité ont lâché le même jour, et les habitudes simples qui rendent une sauvegarde réelle : une copie hors d'atteinte, et une restauration vraiment essayée."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 15 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Mardi, 9 h. Une table a été effacée par erreur pendant une maintenance. Personne ne panique : il y a une sauvegarde chaque nuit, et le tableau de bord est vert depuis des mois.

Quelqu'un ouvre la sauvegarde de la nuit. Zéro octet. Celle d'avant : zéro octet. Et celle d'avant encore.

Depuis trois semaines, depuis un changement de mot de passe sur la base de données, la tâche de sauvegarde se connecte, ne trouve rien qu'elle ait le droit de lire, et affiche « terminé ». Chaque nuit, une coche verte. Chaque nuit, un fichier vide.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-15-la-sauvegarde/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 15 : la sauvegarde qui était vide" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 100 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Un géant du transport maritime, 2017.** En juin 2017, le programme destructeur NotPetya s'est propagé dans le réseau de Maersk, l'un des plus grands armateurs de porte-conteneurs du monde. Ses quelque 150 contrôleurs de domaine (les serveurs qui détiennent tous les comptes et tous les droits de l'entreprise) étaient réglés pour se copier entre eux, afin que chacun sauvegarde les autres. Ils ont tous été effacés ensemble. Selon [la reconstitution de Wired](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/), un seul a survécu, au Ghana, parce qu'une coupure de courant l'avait mis hors ligne au bon moment ; sa copie a été acheminée au Royaume-Uni pour tout reconstruire. Le président du groupe a ensuite expliqué que l'entreprise avait [réinstallé 4 000 serveurs, 45 000 PC et 2 500 applications en dix jours](https://www.theregister.com/2018/01/25/after_notpetya_maersk_replaced_everything/).
- **Un éditeur de logiciels, 2017.** Le 31 janvier 2017, pendant un incident sur GitLab.com, un ingénieur a effacé des données sur le mauvais serveur de base de données. L'équipe a alors découvert qu'[aucune des méthodes de sauvegarde ne fonctionnait comme prévu](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) : les sauvegardes régulières n'étaient pas créées, d'autres n'avaient jamais été testées. Ils ont restauré une copie faite six heures plus tôt pour un autre usage, et six heures de données ont été perdues. GitLab a tout publié, en direct, et c'est pour ça qu'on peut en tirer des leçons.

Dans les deux cas, il y avait des « sauvegardes ». Dans les deux cas, le jour venu, elles n'étaient pas ce que tout le monde croyait.

## Le mécanisme, sans jargon

Une **copie synchronisée n'est pas une sauvegarde**. La synchronisation est parfaite pour travailler : vous modifiez un fichier ici, il change là-bas. Mais si le fichier est effacé, chiffré ou abîmé ici, la copie suit fidèlement une seconde plus tard. Les contrôleurs de Maersk ont fait exactement leur travail : ils ont copié la catastrophe.

```mermaid
flowchart LR
  O[Original] -- synchro --> C[Copie synchronisée]
  O -->|effacé ou chiffré| X[Les deux perdus]
  O -- sauvegarde quotidienne --> B1[Copie 2 : autre support]
  O -- sauvegarde quotidienne --> B2[Copie 3 : hors d'atteinte]
  B2 --> R[Test de restauration]
```

Une vraie sauvegarde suit la **règle 3-2-1** : trois copies des données, sur deux types de supports différents, dont une hors d'atteinte. « Hors d'atteinte » veut dire qu'un attaquant (ou une erreur) qui prend la main sur votre réseau ne peut pas l'effacer : un disque débranché, une bande dans une armoire, ou un stockage cloud avec un verrou qui empêche l'effacement pendant une durée fixée, avec des accès que personne n'a sur le réseau de tous les jours.

Et puis la règle que personne n'aime : **une sauvegarde n'existe qu'une fois restaurée**. Une coche verte dit que la tâche a tourné. Elle ne dit pas que le fichier contient quelque chose, ni que vous savez le remettre en place, ni combien de temps ça prend.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Immuabilité** : object lock / WORM en mode conformité, ou supports hors ligne. Les accès aux sauvegardes dans un domaine d'identité séparé, avec MFA, pas joint à l'annuaire de production. Les opérateurs de rançongiciels cherchent d'abord la console de sauvegarde.
- **Surveillez le contenu, pas le code de sortie** : alertes sur les écarts de taille, le nombre de fichiers, l'âge de la dernière sauvegarde valide, et la vérification des empreintes. Une tâche qui réussit avec une taille de zéro doit réveiller quelqu'un.
- **Des tests de restauration** planifiés, dans un environnement isolé, chronométrés de bout en bout : c'est votre vrai délai de reprise, pas celui du contrat.
- **Sauvegardez ce qui permet de reconstruire le reste** : l'annuaire (avec une copie hors ligne, comme Maersk l'a appris), le DNS, la PKI, le coffre à secrets, l'infrastructure as code, et les procédures elles-mêmes (imprimées ou hors ligne).
- **Connaissez votre RPO et votre RTO** par système, et confrontez-les à la fréquence réelle des sauvegardes et à la restauration chronométrée.
- **La réplication et les snapshots ne sont pas des sauvegardes** quand ils partagent les accès, le stockage ou le périmètre d'impact de la production.
</details>

## Pourquoi ça marche

- **La coche verte.** La supervision vérifie que la tâche a tourné, pas qu'elle a copié quelque chose.
- **Personne n'est responsable de la restauration.** Les sauvegardes sont mises en place une fois, par quelqu'un qui est souvent passé à autre chose depuis.
- **Les changements silencieux.** Un mot de passe, un chemin, un quota, un nouveau disque : la sauvegarde casse sans un bruit.
- **La synchro ressemble à de la sécurité.** « C'est dans le cloud » ou « c'est répliqué » sonne comme une sauvegarde, jusqu'à ce que l'effacement soit répliqué aussi.
- **Tester fait peur.** Restaurer pour de vrai prend du temps et comporte un risque, alors on repousse jusqu'au jour où ce n'est plus une option.

## Les signaux

- Personne ne sait dire **à quand remonte le dernier test de restauration**, ni combien de temps il a pris.
- Le rapport de sauvegarde affiche **la même taille** chaque nuit, ou une taille qui ne bouge presque pas.
- Les sauvegardes peuvent être **effacées depuis le même compte** qui administre la production.
- « Sauvegarde » veut dire un **dossier synchronisé** ou une réplique dans le même bâtiment.
- Le plan de reprise est **stocké sur les serveurs** qu'il est censé reconstruire.

## Ce qu'on fait

**Pour vous**
1. Vos photos dans le cloud sont une **copie**, pas une sauvegarde : si le compte est perdu ou un fichier effacé, il disparaît partout. Ajoutez un **disque externe** que vous branchez une fois par mois, puis débranchez.
2. Une fois, **essayez d'ouvrir un fichier** depuis ce disque sur un autre ordinateur. C'est votre test de restauration.
3. Pour l'irremplaçable (photos de famille, papiers importants), gardez **deux copies à deux endroits** : chez vous et chez un proche, par exemple.

**Pour votre équipe ou votre entreprise**
1. Appliquez le **3-2-1**, avec une copie **hors d'atteinte** du réseau et des comptes de tous les jours.
2. Faites un **test de restauration chaque trimestre**, chronométré, et notez combien de temps il a vraiment pris.
3. Donnez **un responsable** aux sauvegardes, et revoyez-les après chaque changement sur les systèmes qu'elles protègent.

**Pour la plateforme**
1. Alertez sur la **taille et l'âge** de chaque sauvegarde, pas sur « réussi ».
2. Gardez **les accès aux sauvegardes séparés** de l'annuaire de production.
3. Sauvegardez **l'annuaire, les secrets et les procédures**, avec une copie hors ligne.

## Si c'est déjà arrivé

- **Arrêtez d'écrire** sur le système abîmé : chaque écriture peut écraser ce qu'on pourrait encore récupérer.
- **Listez toutes les copies** qui pourraient exister, même officieuses : un environnement de test, un export, l'ordinateur d'un collègue, une réplique qui était hors ligne.
- **Restaurez d'abord ailleurs**, vérifiez, puis basculez.
- Si c'est une attaque, **vérifiez que la sauvegarde n'est pas infectée** avant de restaurer, et restaurez une version antérieure à la date d'intrusion, pas seulement au chiffrement.
- Ensuite, planifiez **le test de restauration** que vous n'aviez pas fait, et fixez la date du suivant.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **Le Mardi noir** n'a aucun attaquant : une mise à jour plante le planificateur de tournées d'un transporteur et soixante camions attendent au dépôt. Dans **2. La sauvegarde de Schrödinger**, revenir en arrière ne répare pas la table abîmée : vous ouvrez les archives avec `tar`, lisez le journal de la sauvegarde nocturne, et trouvez la dernière qui contient vraiment quelque chose. Dans la boutique communautaire, le **Dossier 32 : le dernier contrôleur** s'inspire du programme destructeur de juin 2017 et de l'annuaire d'un armateur sauvé par une coupure de courant : le compte d'administration qui ouvre tous les serveurs, la vague arrêtée, puis la reconstruction depuis la seule copie restante.

{{< alert "circle-info" >}}
**À retenir**

- Une copie synchronisée suit la catastrophe. Ce n'est pas une sauvegarde.
- Trois copies, deux supports, une hors d'atteinte.
- Une sauvegarde jamais restaurée est un espoir, pas une sauvegarde.
{{< /alert >}}

*Prochain épisode, vendredi : le visage de la directrice, deepfakes et fraude au président.*

## Sources

- Andy Greenberg, Wired, [The untold story of NotPetya, the most devastating cyberattack in history](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/) (août 2018)
- The Register, [After NotPetya, Maersk replaced everything: 4,000 servers, 45,000 PCs, 2,500 apps](https://www.theregister.com/2018/01/25/after_notpetya_maersk_replaced_everything/) (janvier 2018)
- GitLab, [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) (février 2017)
