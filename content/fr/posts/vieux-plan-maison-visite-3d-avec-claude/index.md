---
title: "D'un plan presque illisible à une maison que je visite en 3D"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- threejs
- webgl
- 3d
- javascript
- floor-plan
- photogrammetry
- home
date: '2027-01-14T09:00:00+01:00'
draft: false
slug: vieux-plan-maison-visite-3d-avec-claude
translationKey: old-floor-plan-to-3d-house
cover: cover.jpg
showHero: true
keyfigure: '1 vieux scan, 20 minutes pour une première visite'
description: "J'avais un mauvais scan du plan de ma maison et un tas de photos ordinaires. Je les ai donnés à Claude Opus 5.6 pour tester ses capacités en 3D : 20 minutes plus tard, j'avais des plans propres et une maison à visiter dans le navigateur. Comment il a fait, quels scripts il s'est écrits, une photo de drone comparée à la 3D depuis la même position, ce que font les autres outils, et ce qui est encore faux."
summary: "Ma maison date de 1972, elle a été rénovée vers 2007, et son seul plan est un scan plein de trous. Je l'ai donné à Claude Opus 5.6 avec mes photos, pour voir jusqu'où il irait en 3D. Il a redessiné les plans, construit une visite 3D qui marche hors ligne dans un navigateur, et écrit ses propres outils en chemin, du calcul de la lumière au contrôle qu'aucun lit ne bloque une porte. Avec une vraie photo de drone à côté de la vue 3D, les autres outils que j'ai trouvés, et les erreurs que j'ai laissées."
---

Ma maison a été construite en 1972. L'ancien propriétaire l'a rénovée vers 2007 ou 2008, et nous a laissé le seul plan que nous ayons : une feuille A4 scannée, avec des couleurs pleines de trous, des cotes trop petites pour être lues et quelques chiffres ajoutés au stylo. La cave est comptée dans la surface totale, mais personne ne l'a dessinée.

J'ai aussi ce que tout le monde a : des photos. Celles de la visite avant l'achat, du déménagement, des travaux de façade, quelques vues au drone, la cave.

Quelques jours après la sortie de [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6), j'ai voulu le tester en 3D sur quelque chose de réel. Dans [Hermetic](/fr/hermetic-des-escape-rooms-3d-dans-un-onglet/), il inventait les pièces, et personne ne pouvait dire qu'elles étaient fausses. Ma maison, c'est différent : j'y habite, et je vois chaque erreur.

J'ai donc demandé deux choses : de vrais plans réutilisables et, « si possible », une carte 3D à visiter, dedans et dehors.

## Même drone, même position

Je commence par le résultat. En haut, une photo prise avec mon drone. En bas, la maison en 3D, vue du même point :

![En haut, une photo de la maison prise au drone. En bas, le modèle 3D vu de la même position, avec le même toit, le même parking et la même allée](/images/old-floor-plan-to-3d-house/drone-photo-vs-3d.jpg)

*J'ai flouté une personne et les plaques d'immatriculation. Rien n'a été déplacé, ni dans l'une ni dans l'autre image.*

La caméra de la deuxième image n'est pas placée à l'œil. Pendant le travail, Claude a calculé où se trouvait le drone, à partir des angles du toit visibles sur la photo : à environ 33 mètres de haut, côté rue. J'ai repris cette position pour la comparaison.

Le toit, l'entrée, l'allée, le parking et l'atelier à droite sont à leur place. Une précaution pour lire cette image : le jardin a été placé *à l'aide* de cette photo et d'une deuxième, il est donc normal qu'il corresponde. La maison, elle, vient du plan.

On peut aussi jouer au jeu des différences. Les fenêtres de toit sont un peu décalées. Les haies sont plus maigres que les miennes. Et l'arbre pleureur derrière la maison est chauve, alors qu'il a bien ses feuilles quand on marche à côté.

## Ce que j'ai donné, ce que j'ai reçu

**En entrée** : le scan, un message, et l'accès à ma photothèque. J'ai mon propre outil de recherche devant mes photos Proton, [proton-faces](/fr/proton-faces-search-proton-photos/), et Claude y a retrouvé les bons albums tout seul, en lecture seule. Il a surtout travaillé sur des vignettes de 512 pixels.

**En sortie**, vingt minutes après mon message :

- un PDF de six pages A3 : les niveaux, les façades, une coupe et une liste de 14 points à mesurer ;
- des fichiers DXF, pour un logiciel de dessin ;
- un fichier HTML qui s'ouvre dans un navigateur, hors ligne, où l'on marche du jardin à la cave et jusqu'à l'étage.

Voici le même coin de la maison, avant et après :

![À gauche, le vieux scan avec ses couleurs trouées et ses chiffres à la main. À droite, le plan redessiné avec des murs, des portes et des cotes propres](/images/old-floor-plan-to-3d-house/old-plan-new-plan.jpg)

Le détail que je préfère, c'est la couleur des cotes. **Noir** : lu sur le plan d'origine. **Bleu** : mesuré sur le scan, à 5 cm près. **Orange** : estimé d'après les photos, à vérifier. Un plan qui dit d'où viennent ses chiffres est bien plus utile qu'un plan qui a l'air sûr de lui.

Il a aussi comparé les surfaces dessinées avec celles écrites sur le scan. La plupart des pièces du rez-de-chaussée tombent à moins de 2 %. Quelques-unes non : 10 % d'écart pour l'entrée, 27 % pour des toilettes à l'étage. Là, le dessin et les chiffres du plan d'origine ne sont tout simplement pas d'accord.

## Comment passer d'images plates à la 3D ?

Il n'y a pas d'étape magique où des photos deviennent une maison. Chaque source fait un travail :

- **le plan** donne les murs et l'échelle ;
- **les photos** donnent ce qu'un plan ne dit jamais : les matières, les meubles, la pente du toit, l'allure de la cave ;
- **moi**, je donne le reste, parce que je connais la maison.

Tout arrive ensuite dans un seul petit fichier, en mètres. Un mur est un rectangle, avec ses ouvertures :

```js
// une porte, de 13,10 m à 13,90 m le long du mur, haute de 2,04 m
w([12.80,6.36,16.42,6.46], [['porte',13.10,13.90,0,2.04]]),
```

Ce fichier fait 113 lignes, et c'est lui le vrai produit. Les plans, les DXF et la 3D sont tous générés à partir de là :

```mermaid
flowchart LR
  S[Vieux scan] --> M["modele.mjs<br/>la maison, en mètres"]
  P[Photos] --> M
  U[Mes corrections] --> M
  M --> A[Plans PDF et DXF]
  M --> B[Visite 3D dans le navigateur]
  M --> C[GLB pour un logiciel 3D]
```

Quand je corrige une porte, je la corrige donc partout.

## « Possible de faire tout beaucoup plus réaliste ? »

La première version 3D était juste, mais elle ressemblait à un jeu des années 90. J'ai écrit une seule phrase : parfait, mais possible de faire tout beaucoup plus réaliste et défini ? Vingt-six minutes plus tard :

![Le séjour dans la première version, avec des couleurs plates et un bloc en guise de canapé, puis dans la version finale avec une vraie lumière, un mur de briques, des rideaux et des plantes](/images/old-floor-plan-to-3d-house/living-room-first-version-vs-final.jpg)

Il est d'abord retourné voir les photos, pièce par pièce. Le mur de briques blanches, le parquet en chêne posé au milieu du carrelage gris et le mur bleu près de la fenêtre étroite sont vraiment les miens. Les canapés et les plantes s'inspirent des photos, ce ne sont pas des copies.

![Six vues de la visite 3D : la cuisine, la salle à manger, la cave, la terrasse, une chambre à l'étage et l'entrée](/images/old-floor-plan-to-3d-house/rooms.jpg)

Il n'y a aucune photo dans le fichier, ni aucun modèle 3D téléchargé. Le bois, le carrelage, les briques, les feuilles et les meubles sont tous fabriqués par du code.

## Les outils qu'il s'est fabriqués

C'est ce qui m'a le plus surpris. Je n'ai pas installé de logiciel 3D, et Claude non plus. Il a cherché Blender sur mon Mac, ne l'a pas trouvé, et a continué sans. Quand il lui fallait un outil, il l'a écrit :

| Il fallait... | Il a donc écrit... |
| --- | --- |
| Dessiner les plans | un générateur pour les pages et les fichiers DXF |
| Obtenir une lumière réaliste | un petit lanceur de rayons, qui suit la lumière quand elle rebondit entre plus d'un million de triangles |
| Savoir d'où une photo a été prise | un script qui retrouve la position de l'appareil à partir de points connus |
| Regarder son propre travail | un script qui ouvre Chrome, visite les pièces et fait des captures |
| Vérifier qu'on peut tout visiter | un robot qui marche du jardin jusqu'à chacun des 24 lieux |

La lumière est calculée une fois, en 25 secondes environ, puis rangée dans la page. C'est pour cela que la visite tourne à 60 images par seconde sur mon Mac.

Tout n'a pas été en ligne droite. Le premier calcul de lumière était si long qu'il a fallu l'arrêter, et un autre donnait des images cassées. La cause : une poignée de surfaces avec une direction invalide, donc quelques valeurs « pas un nombre » qui contaminaient tout ce qu'elles touchaient. Une fois l'erreur corrigée, le même calcul est passé de 52 secondes à 6. Sans regarder ses propres captures, il aurait livré ça.

### Mesurer avec une photo

Le script le plus utile est celui de l'appareil photo. Prenez une photo où l'on reconnaît quelques points présents aussi sur le plan : l'angle d'un mur, le cadre d'une porte. Il n'y a qu'une position d'où ces points tombent au bon endroit dans l'image. Trouvez-la, et la photo devient un mètre ruban.

Il a servi trois fois :

- **L'atelier.** J'ai dit qu'il était mal placé, et plus bas que le parking. Deux photos de drone ont suffi pour le mettre au bon endroit.
- **Le poteau.** Le scan montre un gros bloc entre le séjour et la salle à manger. J'ai dit que c'était un poteau, « 40/40 je dirais ». Deux photos ont donné entre 36 et 46 cm.
- **La porte de la cuisine.** J'ai seulement dit que la double porte coulissante était beaucoup plus large et centrale. Deux photos ont donné 1,90 m, à environ 10 cm près. La première version avait 1 m.

## Les corrections, ou pourquoi il faut encore un humain

Après la première version, j'ai laissé des commentaires directement sur le PDF, comme pour un collègue : « celle-ci s'ouvre vers l'intérieur, charnières à gauche ». Huit commentaires, plus quelques messages dans la conversation. La plupart parlaient de portes. Un plan troué ne dit pas dans quel sens une porte s'ouvre, alors Claude avait choisi, et souvent mal.

Deux méritent d'être racontés.

**Les façades en miroir.** Deux des quatre façades étaient dessinées à l'envers, gauche et droite inversées. La 3D était juste, ce qui m'a troublé : j'ai demandé si c'était voulu. Ça ne l'était pas. Le plan a le sud en haut, un piège parfait.

**Le lit devant la salle de bain.** Dans la 3D, mon lit bloquait une porte :

![À gauche, le lit et sa table de chevet bloquent la porte de la salle de bain. À droite, le lit est décalé et la porte est libre](/images/old-floor-plan-to-3d-house/bed-in-front-of-the-door.jpg)

Aucun test ne pouvait le voir, parce qu'aucun ne le cherchait. Claude a déplacé le lit d'après mes photos, puis a écrit un nouveau contrôle : aucun meuble devant une ouverture, dans toute la maison. **Une remarque de ma part est devenue une règle pour toutes les pièces.** Pour moi, c'est la bonne façon de travailler avec un agent.

## Alors, plus besoin de logiciel ?

J'ai regardé ce que font les autres. L'idée n'est pas nouvelle, et ça avance vite.

**Les outils classiques** sont toujours là. [Sweet Home 3D](https://www.sweethome3d.com/) est gratuit et open source, et on y dessine sa maison soi-même. [openPlan3D](https://github.com/laanlabs/openPlan3D) fait la même chose dans le navigateur, en open source aussi, et accepte les scans d'un iPhone récent. [Polycam](https://poly.cam/blog/2d-to-3d-home-layouts-a-beginner-s-guide) peut partir de la photo d'un plan ou d'un scan au téléphone, et annonce une précision d'un peu plus d'un centimètre pour le scan. Pour des cotes exactes, c'est là que j'irais.

**La même chose avec Claude** a déjà ses tutoriels, comme [celui de fal.ai](https://fal.ai/learn/tools/floor-plan-to-3d-home-with-claude), qui va d'un plan à une page HTML. MeltFlex, qui vend un service concurrent, [l'a testé avec plusieurs modèles](https://www.meltflexai.com/blog/claude-house-design), dont Opus 5.6. Les pièces sont au bon endroit. Mais un plan ne dit rien de l'extérieur, alors Claude a inventé un bardage, un toit et une cheminée. C'est exactement ce que mes photos ont changé.

**La recherche** est plus prudente. [Blueprint-Bench](https://arxiv.org/abs/2509.25229) demandait à des modèles de dessiner le plan d'un appartement à partir d'une vingtaine de photos, et rien d'autre. En septembre 2025, la plupart ne faisaient pas mieux que le hasard. Les modèles ont changé depuis, mais je garde la leçon : les photos seules ne suffisent pas, et même un mauvais plan vaut beaucoup. [Pano2BIM](https://arxiv.org/abs/2611.00097) combine un plan et une photo à 360°, comme je l'ai fait avec des photos ordinaires, et présente ses résultats comme préliminaires.

Ma réponse, donc : **pour un besoin ponctuel comme le mien, je ne cherche plus d'abord le logiciel**. J'ai décrit ce que je voulais, et les outils ont été écrits pour mon cas. Mais je ne dirais pas que ça remplace les autres :

- avec Sweet Home 3D, je déplacerais le canapé moi-même, à la souris. Ici, je dois demander ;
- un scan au téléphone mesure. Claude déduit ;
- et ni l'un ni l'autre ne remplace un architecte. Je ne commanderai pas une cuisine sur ce plan avant d'avoir mesuré le mur.

## Ce qui est encore faux

Je pourrais continuer à corriger, et je sais comment : une phrase et une photo à chaque fois. Pour un test, je me suis arrêté là. Sur la liste :

- **la cave** est une hypothèse. Aucun plan ne la montre, et ses murs ont été déduits des photos ;
- **les hauteurs** et la pente du toit sont estimées ;
- **l'atelier** est fermé : pas de photo de l'intérieur, donc rien n'a été inventé ;
- **le jardin** est une approximation, avec un arbre chauve quand on le regarde du ciel ;
- **sur téléphone**, la visite n'a été que simulée sur le Mac.

Les 14 mesures de la dernière page attendent toujours que je sorte mon mètre.

Un mot sur la vie privée. Le fichier de la visite marche hors ligne et ne contient aucune photo. Mais pour le construire, le modèle a dû regarder des images de chez moi, et c'est un choix à faire en connaissance de cause. Pour les images de cet article, je suis plus tranquille : la maison était en vente quand nous l'avons visitée, au printemps 2020, et elle a donc déjà eu son annonce en ligne. J'ai demandé à Claude de la chercher. Il n'a retrouvé ni l'annonce ni ses photos, mais la vente, oui : l'adresse, la date, la surface et le prix sont publics, comme pour la plupart des ventes en France.

Le fichier de la visite, lui, reste chez moi. Une annonce montre quelques pièces ; une visite complète, avec toutes les portes, n'a pas besoin d'être en ligne.

## Ce que j'en retiens

De mon premier message à la dernière correction, il s'est passé 1 h 40, le 24 décembre. Le code final pèse environ 155 Ko, et je n'en ai pas écrit une ligne.

La 3D est impressionnante, mais je retiendrai autre chose. Le vieux plan était mauvais, les photos étaient petites, et aucune n'avait été prise pour ça. Mises ensemble, avec quelqu'un qui connaît la maison pour dire « non, pas là », elles ont suffi.

Si vous avez un vieux plan dans un tiroir, essayez. Donnez aussi les photos, demandez ce qui est mesuré et ce qui est deviné, et dites-moi en commentaire quelle porte s'ouvrait dans le mauvais sens.
