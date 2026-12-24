---
title: "80 000 photos chiffrées, retrouvées en un clin d'œil : ce que proton-faces ajoute devant Proton"
categories:
- programming
- devops
tags:
- proton
- self-hosted
- open-source
- performance
- machine-learning
- semantic-search
- privacy
- n100
date: '2027-01-12T09:00:00+01:00'
draft: false
slug: proton-photos-proton-faces-performances-n100
translationKey: proton-faces-performance
cover: cover.jpg
showHero: true
keyfigure: '80 290 photos, 0,35 s pour revenir en 2008'
description: "Proton garde mes photos chiffrées, donc il ne peut pas regarder dedans. proton-faces fait cette partie à la maison, sur un petit Intel N100. J'ai chronométré les deux dans le même navigateur sur 80 290 photos, compris pourquoi ma propre application était lente (pas Python : un disque dur), et plus que doublé les chances de trouver la bonne photo du premier coup en changeant de modèle de recherche. Les chiffres, ce qu'ils coûtent, et ce qu'ils ne disent pas."
summary: "Ouvrir la bibliothèque, revenir en 2008, chercher une plage, ouvrir les 13 289 photos d'une personne : Proton Drive web et proton-faces, chronométrés côte à côte sur 80 290 photos. Pourquoi cette comparaison n'est pas une course, comment une page de photos est passée de 3 secondes à 62 ms sans rien réécrire en Rust, et comment la recherche est passée de « toutes les maisons » à « la maison dans notre village ». Avec les 550 Go que mon indexeur a écrits pour rien."
projects:
- proton-photos
---

En août, je racontais [comment j'ai construit proton-faces](/fr/proton-faces-search-proton-photos/) : une petite application auto-hébergée qui ajoute la recherche, les visages et les lieux à ma bibliothèque Proton Photos. À la fin, l'index marchait. Restait la question qui compte au quotidien : **est-ce agréable à utiliser ?**

J'ai donc sorti le chronomètre. Cet article raconte ce que j'ai mesuré, ce que j'ai dû corriger chez moi, et comment la recherche s'est nettement améliorée en décembre.

## Ce n'est pas une course

Je commence par ce qu'il est facile de mal lire. Il y a plus bas deux colonnes de chiffres, et l'une est toujours plus petite que l'autre. Ça ne veut pas dire que Proton est lent, ou mal fait.

Proton Photos est **chiffré de bout en bout**. Les serveurs de Proton stockent des fichiers qu'ils ne peuvent pas ouvrir. C'est pour ça que j'y ai mis mes photos, et la conséquence est directe : aucun serveur chez Proton ne peut reconnaître un visage ou une plage, ni préparer d'avance une page de vignettes. C'est votre navigateur qui reçoit des données chiffrées et qui les déchiffre, photo après photo. Le temps d'attente que vous voyez, c'est le prix du cadenas.

proton-faces prend l'autre moitié du travail. Il tourne chez moi, avec ma propre session. Il lit chaque photo une fois, garde une petite vignette déchiffrée et un index, et n'écrit jamais rien en retour.

```mermaid
flowchart LR
    P["Proton<br/>originaux, chiffrés"] -->|"lecture seule, une fois par photo"| N["Intel N100 à la maison<br/>vignettes + index"]
    N -->|"pages, visages, recherche"| B["Navigateur"]
    P -.->|"photo entière, à la demande"| N
```

La question n'est donc pas « qui code le mieux ». C'est : **que gagne-t-on à mettre une petite machine à soi devant un service chiffré ?**

## Le film

J'en ai fait un court, une minute et demie, avec les temps mesurés qui défilent à l'écran. Chaque photo et chaque nom est flouté, les chiffres sont vrais.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://mmornati.github.io/proton-faces/video/performance.html?embed=1&lang=fr" title="Proton Drive et Proton Faces, chronométrés sur 80 290 photos" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 44px);border:0;border-radius:8px;background:#050505"></iframe>
</div>

*Appuyez sur Lecture (avec le son). [L'ouvrir sur sa propre page](https://mmornati.github.io/proton-faces/video/performance.html?lang=fr). Ce n'est pas un fichier vidéo : chaque image est [dessinée en JavaScript](/fr/videos-narrees-sans-fichier-video-canvas-javascript/).*

## Les chiffres

Mesurés le 21 décembre 2026, l'un après l'autre, dans le même Chrome sur le même Mac. La bibliothèque contient 80 290 photos sur 27 ans. Seule la recherche date du 24 décembre : j'avais changé de modèle entre-temps, j'y reviens plus bas.

| | Proton Drive web | proton-faces |
|---|---:|---:|
| Ouvrir la bibliothèque, premières vignettes | 3,4 s | 1,4 s |
| Remonter loin, jusqu'à l'écran rempli | 4,2 à 7,1 s | 0,35 s |
| Chercher « plage » | noms de fichiers | environ 0,4 s, par contenu |
| Ouvrir une personne (13 289 photos) | – | 0,4 s |
| Visages détectés | – | 144 840 |
| Personnes regroupées | – | 11 164 |

![À gauche, Proton Drive pendant le déchiffrement des vignettes de novembre 2023 ; à droite, proton-faces en décembre 2008. Toutes les photos sont floutées](/images/proton-faces-performance/jump.jpg)

C'est le saut dans le temps que je ressens le plus. Parcourir une frise, c'est une suite d'essais : un peu plus loin, non, avant, là. À cinq secondes l'essai, on abandonne. À un tiers de seconde, on se promène, et se promener, c'est la moitié du plaisir des vieilles photos.

La recherche mérite aussi une précision. Proton Drive sait chercher, et il le fait en respectant le chiffrement : le navigateur construit un index sur votre propre machine, puis cherche dans les noms de fichiers. Pour un document nommé `assurance-2026.pdf`, c'est parfait. Pour `IMG_4032.jpg`, ça ne peut pas l'être.

Ce que ces chiffres ne disent pas :

- Ils viennent d'**une maison, une connexion, un jour**. Les vôtres seront différents.
- proton-faces part avec une avance : ses vignettes sont déjà déchiffrées. Le premier passage sur la bibliothèque, il a fallu le payer une fois : environ une journée de calcul.
- Proton avance aussi. Sa [feuille de route](https://proton.me/drive/roadmap) indique un chargement plus rapide des photos sur le web en mai 2026, et la prise en charge des photos et albums dans l'outil officiel en ligne de commande en juillet.

## Le lent, c'était moi

En novembre, l'application lente, c'était la mienne. J'avais réduit le nombre de processus pour économiser de la mémoire, et la navigation était devenue lourde. J'ai demandé un audit complet à Claude Code, avec une idée déjà en tête : c'est du Python, réécrivons ça en Rust ou en Go.

Les mesures sur le serveur ont dit autre chose. Une page de 200 photos prenait **de 1,9 à 3,5 secondes la première fois, et 7 ms la seconde**. Un langage ne fait pas ça. Un disque, si.

L'index et les vignettes étaient sur un gros disque dur à plateaux, partagé avec d'autres applications. Compter les visages de 200 photos demande environ 200 lectures au hasard, et un disque à plateaux met à peu près 10 ms pour chacune. Voilà mes deux secondes. La machine avait aussi un NVMe, avec 323 Go libres.

Quant au machine learning, il tourne déjà en C++, dans ONNX Runtime. Une réécriture aurait coûté des mois pour gagner quelques millisecondes, et le disque aurait toujours été là.

Ce qu'on a fait à la place :

- déplacer l'index, les vignettes et le cache du SDK Proton sur le NVMe, environ 6 Go ;
- ajouter un cache disque pour les photos entières déjà ouvertes ;
- garder les vignettes dans le navigateur, qui les retéléchargeait toutes les heures parce que les adresses signées changeaient ;
- donner un peu plus de mémoire à SQLite.

| Mesuré dans le serveur | Avant | Après |
|---|---:|---:|
| Une page de 200 photos | 1,9 à 3,5 s (à froid) | **62 ms** (médiane) |
| Une vignette | environ 26 ms | 3 ms |
| Photo entière, première ouverture | passe par Proton | 1,6 s, toujours par Proton |
| Photo entière, ouvertures suivantes | comme la première | **8 ms** |

La première ouverture d'une photo entière n'a pas changé, et c'est normal : l'original est chez Proton, chiffré, et il faut bien qu'il descende.

## Chercher comme on se souvient

On ne se souvient pas d'un nom de fichier. On se souvient du « chien sur la plage », du « sapin de Noël dans l'ancienne maison », du « gâteau d'anniversaire de mamie ». C'est cette recherche que je voulais, et en décembre je l'ai vraiment mise à l'épreuve.

Elle m'a déçu trois fois.

**Elle ne comprenait que l'anglais.** « Chien sur la plage » renvoyait n'importe quoi. La solution : un encodeur de texte multilingue, entraîné à parler la même « langue » que le modèle d'images. Aucune photo à réindexer.

**Elle ne connaissait pas ma maison.** J'ai tapé « maison » en pensant à la nôtre. J'ai eu de belles fermes, des constructions neuves et une maison à Stockholm. Le modèle avait raison : il sait à quoi ressemble une maison, pas laquelle est la mienne. L'application lit donc d'abord la requête. Dans « maison à » suivi du nom de notre village, le village devient un filtre sur le lieu, et le modèle ne classe que les photos prises là-bas. Pas de nouvelle IA, moins de quatre-vingt-dix lignes de code ordinaire.

**Elle avait souvent à peu près raison.** Là, c'était le modèle lui-même. CLIP date de 2021, je l'ai donc comparé à **SigLIP 2** de Google, d'abord sur un jeu public de 3 600 photos légendées en français :

| | CLIP, multilingue | SigLIP 2 |
|---|---:|---:|
| La bonne photo en premier, pour une phrase entière | 31 % | **68 %** |
| Bonnes photos dans les 20 premières, pour un mot | 10 | **15** |
| Temps d'indexation d'une photo, un thread, sur la machine de test | 0,13 s | 0,42 s |
| Mémoire de l'encodeur de texte | environ 0,2 Go | environ 0,6 Go |

Un benchmark public n'est pas ma famille. Le deuxième test a donc tourné sur le N100, sur 3 000 de mes photos et dix recherches. SigLIP 2 était meilleur sur huit. Égalité ou presque sur « coucher de soleil », un peu moins bon sur « gâteau d'anniversaire ». Le plus net : « sapin de Noël ». CLIP n'en trouvait aucun, SigLIP 2 ne trouvait presque que ça.

Un détail que j'aime bien. Tel quel, le nouvel encodeur de texte prenait 1,2 Go de mémoire. Le compresser entièrement en 8 bits faisait perdre une dizaine de points. Compresser **seulement sa table de vocabulaire** a divisé la mémoire par deux, avec des scores identiques.

### L'addition

Une meilleure recherche n'est pas gratuite. Voici la facture :

- **Environ 22 heures de calcul**, une seule fois, pour réindexer 80 283 photos. L'ancien modèle a continué à répondre jusqu'à ce que le nouveau soit prêt. Une nouvelle photo prend environ une seconde.
- **Une requête plus lente.** Avec CLIP, « plage » répondait en 0,09 s dans le navigateur. Quand j'ai rechronométré les deux modèles dans le serveur, sur dix recherches, j'ai trouvé 23 ms avec CLIP et **0,34 s avec SigLIP 2**. Les 0,4 s du tableau et du film sont une estimation : le temps du serveur pour « plage » (0,30 s), plus le réseau et l'affichage. Je donne volontiers un tiers de seconde pour avoir la bonne photo.
- **Environ 550 Go écrits sur le disque pour rien.** Pendant ces 22 heures, mon indexeur a réécrit ses fichiers en entier chaque minute. C'est mon observabilité qui l'a vu, pas moi. La version 1.7.1 écrit un seul fichier, tous les quarts d'heure.

Et pas de base de données vectorielle : comparer une requête aux 80 288 photos, une par une, prend 18 ms sur cette machine.

## Tout ça sur un N100

La machine est un mini-PC avec un Intel N100, quatre petits cœurs et 16 Go de RAM, qui fait tourner bien d'autres choses. Le jour où j'écris, pour proton-faces :

| | |
|---|---:|
| Mémoire, les trois conteneurs | environ 1,6 Go |
| CPU quand personne ne navigue | moins de 1 % |
| Disque, tout compris | 6,3 Go |
| dont vignettes | 3,0 Go |

Six gigaoctets pour parcourir et fouiller une bibliothèque dont les originaux restent chez Proton. Pas de carte graphique, pas d'API dans le cloud.

## Ce qu'on accepte en échange

Mettre quelque chose devant un service chiffré déplace une partie de la confiance, et ce serait malhonnête de ne pas le dire.

- **Les vignettes sont déchiffrées à la maison.** Les visages et les noms aussi. Le chiffrement chez Proton n'a pas bougé, mais cette machine doit maintenant être protégée comme les photos elles-mêmes : mises à jour, disque chiffré, pas d'exposition négligente sur Internet.
- **Elle détient une session Proton.** L'application ne fait que lire, mais le fichier de session est une clé. À traiter comme telle.
- **Les lieux sont partiels.** Seules 17 463 de mes photos ont une position, récupérée de mon ancien export Google. Une recherche par lieu ne peut pas trouver une photo qui ne sait pas où elle a été prise.
- **C'est une chose de plus à faire tourner.** Si elle s'arrête, rien n'est perdu : Proton a les originaux.

## Est-ce que ça existe ailleurs ?

Oui, et c'est une bonne nouvelle : chiffrement et recherche peuvent vivre ensemble, à condition que le calcul se fasse de votre côté.

- **[Ente](https://ente.com/help/photos/features/search-and-discovery/machine-learning)** est un service de photos chiffré de bout en bout, avec visages et recherche par description intégrés. Les modèles tournent sur votre téléphone ou votre ordinateur, et les index sont synchronisés chiffrés. Ça ne marche pas dans leur version web, pour la même raison que partout : il faut bien que quelqu'un fasse le calcul.
- **[Immich](https://docs.immich.app/features/smart-search)** est la référence si vous voulez tout héberger vous-même, originaux compris. C'est un autre choix : pas de service chiffré derrière, le service, c'est vous. L'export de SigLIP 2 que j'utilise vient de leur travail.
- **[Un client Android non officiel](https://github.com/gitakoos/proton-photos)** pour Proton Photos a ajouté en septembre dernier les visages et la recherche par description, directement sur le téléphone.
- **[Proton Photo Hub](https://github.com/fareslassoued/proton-photo-hub)** a une idée très proche de la mienne, et il est tout jeune.

Proton pourrait-il le faire un jour sur l'appareil, comme Ente ? Techniquement, oui. Je n'ai rien trouvé d'annoncé là-dessus, et c'est à eux de choisir. Ce que je remarque, c'est qu'ils ont laissé la porte ouverte : leur [SDK](https://github.com/ProtonDriveApps/sdk) est public, et sans lui proton-faces n'existerait pas.

## Ce que j'en retiens

Je n'ai pas quitté Google Photos pour trouver un Google Photos plus rapide. Je suis parti pour que mes photos soient à moi, et Proton fait exactement ça. Ce qui manquait ne peut pas vivre sur leurs serveurs, c'est voulu. Ça peut vivre chez moi, dans une boîte de la taille d'un sandwich.

Proton garde les photos. La petite machine les retrouve. Ensemble, ils me donnent quelque chose que je n'échangerais pas contre ce que j'avais avant.

Le code est [sur GitHub](https://github.com/mmornati/proton-faces), avec un mode démo qui ne demande pas de compte Proton. SigLIP 2 est en option : `SEARCH_MODEL=siglip2`, et une nuit de patience.

## Comment c'est fait

L'audit, les corrections, les tests de recherche et le film ont été faits avec Claude Code entre le 22 novembre et le 21 décembre. C'est lui qui m'a dissuadé de passer à Rust, chiffres à l'appui, et c'est lui aussi qui avait écrit l'indexeur qui réécrivait tout chaque minute. Cet article a été rédigé à partir de ces sessions. En le vérifiant, on a vu que le temps de recherche du film datait d'avant le changement de modèle : il a été mesuré à nouveau, et le film corrigé.
