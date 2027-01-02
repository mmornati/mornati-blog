---
title: "Refaire un point and click de mon enfance, avec l'IA"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- game
- point-and-click
- typescript
- pixijs
- testing
- open-source
date: '2027-01-18T09:00:00+01:00'
draft: false
slug: refaire-un-point-and-click-de-mon-enfance-avec-ia
translationKey: odilon-point-and-click-with-ai
cover: cover.jpg
showHero: true
keyfigure: '8 épisodes, 7,4 millions d''actions essayées, 0 impasse'
description: "Enfant, j'adorais les jeux d'aventure point and click. J'ai voulu voir si je pouvais en refaire un avec l'IA, en la guidant avec mes idées. Le résultat est un jeu gratuit en huit épisodes, dans le navigateur. Comment on guide l'IA, comment le moteur rend chaque nouvel épisode plus simple, comment un robot essaie toutes les actions, et où en est ce genre de jeu aujourd'hui."
summary: "Un village où l'on est mardi depuis quarante ans, un héros incapable de mentir, et un moteur de 2 200 lignes qui ne connaît rien de l'histoire. Le Bureau des Objets Perdus est mon essai pour retrouver les point and click de mon enfance, avec Claude pour écrire, dessiner et coder. Le huitième et dernier épisode n'a demandé que 77 lignes de plus dans le moteur. Ce qui est devenu facile, et ce qui ne l'est toujours pas."
---

Quand j'étais enfant, j'adorais les jeux d'aventure point and click. On clique sur tout, on ramasse un objet absurde, on essaie de l'utiliser sur tout le monde, et on rit de la réponse.

Je n'aurais jamais fait un jeu comme ça seul. Il faut écrire, dessiner, animer, composer, coder, traduire. J'ai donc voulu voir si je pouvais retrouver cet esprit avec l'IA, en la guidant avec mes idées.

Le résultat s'appelle [**Le Bureau des Objets Perdus**](https://odilon.insertnocoin.eu/). Il est gratuit, il se joue dans le navigateur, en français ou en anglais, et la série est complète, en huit épisodes.

## Un héros qui ne sait pas mentir

Odilon Passavant travaille au Bureau des Objets Perdus. Il voyage pour rendre des objets à des gens qui ne veulent pas les récupérer. Dans le premier épisode, il arrive dans un village où l'on est mardi depuis quarante ans.

Son problème : il est **incapable de mentir**. Quand un mensonge l'arrangerait, la phrase apparaît barrée. Pour pouvoir la dire, il doit d'abord la rendre vraie.

![La porte du village : Barnabé, garde à la longue barbe blanche, répond à Odilon « C'est confidentiel. Par contre, je peux me plaindre des retardataires. »](/images/odilon-point-and-click/gate-fr.jpg)

Cette idée porte tout le jeu. Une phrase barrée est un objectif, et un objectif drôle. Le reste suit quelques règles simples :

- on ne peut pas mourir, et on ne peut pas se bloquer ;
- chaque mauvaise idée a sa réponse, pas un « ça ne marche pas » ;
- le monde est absurde, mais il reste logique ;
- le carnet d'Odilon donne une piste quand on est perdu.

L'histoire, les personnages et les lieux sont originaux. Je voulais retrouver un plaisir, pas copier un jeu.

## Guider l'IA, dans le bon ordre

J'ai travaillé avec Claude. On pourrait croire qu'il suffit d'écrire « fais-moi un jeu d'aventure ». Ce qui a compté, c'est l'ordre :

1. **La bible.** Un document avec le ton, la règle du mensonge, les personnages, le résumé des trois actes et les énigmes. Il a été écrit avant le code.
2. **Les maquettes.** D'abord les personnages, ensuite les écrans. On valide le style avant de produire.
3. **Les dialogues** du premier acte, avec les réponses aux erreurs.
4. **Le moteur et un seul acte**, à essayer pour de vrai.
5. **La suite**, seulement après.

Pour les épisodes suivants, chaque script a reçu une fiche de développement : les lieux, les objets, les mensonges et la condition qui les rend vrais, l'ordre des énigmes, les tests à ajouter. Elle commence par le seul point risqué de l'épisode, pour le régler en premier.

C'est la vraie différence avec un prompt unique. Une phrase comme « la blague doit donner un indice » sert à chaque réplique, dans chaque épisode. L'IA produit, et mes idées, mes choix et ces règles tiennent l'ensemble.

Même les dessins sont du code. Chaque décor et chaque personnage est un dessin vectoriel décrit en JavaScript, transformé ensuite en image. Les personnages gardent donc le même trait partout, et on peut corriger une moustache sans tout refaire. Les panneaux sont écrits par le jeu, dans la langue du joueur, jamais dans l'image. La musique est jouée par le navigateur, sans aucun fichier audio.

## Un moteur qui ne connaît pas l'histoire

Le code est en TypeScript, avec [PixiJS](https://pixijs.com/) pour l'affichage. Il est coupé en deux :

```text
packages/engine  règles, dialogues, son
episodes/ep01    script, textes, images
episodes/ep02
…
episodes/ep08
apps/web         la page d’accueil
```

Le moteur fait environ 2 200 lignes. Il sait ce qu'est un lieu, un objet, un dialogue ou un mensonge, mais il ne sait rien de l'histoire.

Un épisode, lui, est surtout une **description**. Voici un élément cliquable du deuxième épisode, un hôtel :

```ts
{
  id: 'hotel',
  rect: [30, 230, 560, 750],      // zone à cliquer
  stand: [280, 1195],             // place d’Odilon
  verbs: {
    look: ['o:hotel.regard'],     // Odilon parle
    use: [{ go: 'hall' }],        // on y entre
  },
  items: { _: ['o:hotel.objet'] }, // objet inutile
}
```

La réplique n'est pas là : `hotel.regard` est une clé, et la phrase se trouve dans un fichier par langue. Ajouter une langue, c'est donc ajouter un fichier de textes par épisode, et un pour l'interface.

Et pour ajouter un épisode au jeu, il faut son dossier et une ligne :

```ts
{ id: 'ep03', name: { fr: '3. L’écho de personne', en: '3. Nobody’s Echo' },
  load: () => import('@odilon/ep03') },
```

Le navigateur ne charge que l'épisode choisi.

![Les écrans-titres des épisodes 2 et 3 : La mer est fermée, et L'écho de personne](/images/odilon-point-and-click/episodes-fr.jpg)

## Est-ce que ça marche vraiment ?

Un moteur réutilisable, tout le monde le promet au premier épisode. L'historique du code permet de vérifier :

| Épisode ajouté | Lignes ajoutées dans l'épisode | Lignes ajoutées dans le moteur |
| --- | ---: | ---: |
| 2. La mer est fermée | 5 153 | 54 |
| 3. L'écho de personne | 4 676 | 173 |
| 4. La valise du wagon 6 | 4 654 | 135 |
| 5. La planète oubliée | 4 405 | 45 |
| 6. Le Grand Prix du bobard | 4 501 | 86 |
| 7. Odilon en trois exemplaires | 4 451 | 153 |
| 8. La boîte n° 0 | 3 492 | 77 |

En sept épisodes, le moteur a pris 723 lignes, alors que chaque épisode en apporte entre 3 500 et 5 200. Le troisième et le septième ont demandé le plus, et c'est normal : chacun apporte une nouvelle façon de jouer. Dans l'un, un écho enfermé dans un bocal ne répète que la fin des phrases. Dans l'autre, on dirige trois Odilon à tour de rôle. Une fois dans le moteur, ces ajouts servent à tous les épisodes suivants.

**Et pour un autre jeu ?** Le principe est le même : d'autres lieux, d'autres personnages, d'autres textes, et le même moteur, dont le code est [sous licence MIT](https://github.com/mmornati/odilon). Je ne l'ai pas encore fait, donc je reste prudent. En relisant le code, il reste quelques traces d'Odilon : le héros porte son nom, sa démarche est décrite dans le moteur, les sauvegardes aussi commencent par « odilon ». Il faudrait les sortir de là. Et il faut surtout de nouveaux dessins et une bonne histoire, ce qui reste le plus gros du travail.

L'idée n'est pas nouvelle. [Adventure Game Studio](https://github.com/adventuregamestudio/ags) existe depuis longtemps, [Visionaire](https://www.visionaire-studio.net/) permet de créer une aventure sans coder, [Popochiu](https://github.com/carenalgas/popochiu) fait la même chose dans Godot, et [JSGAM](https://kreezii.github.io/jsgam/) décrit déjà un jeu en JSON pour le navigateur. Si vous voulez dessiner vos lieux à la souris, commencez par là. Un petit moteur maison a un autre avantage : l'IA peut le lire en entier, et on peut lui ajouter exactement la règle qui manque.

## Le robot qui essaie tout

Le pire défaut d'un jeu d'aventure, c'est l'impasse : vous avez mangé le sandwich au premier acte, et il vous le fallait au troisième.

Comme les règles sont séparées de l'affichage, un programme peut jouer sans écran. Il part du début de chaque acte, essaie toutes les actions possibles, puis recommence depuis chaque nouvelle situation, jusqu'à avoir tout vu.

| Épisode | Situations visitées | Actions essayées | Solution la plus courte |
| --- | ---: | ---: | ---: |
| 1 | 71 552 | 4 025 120 | 121 actions |
| 2 | 12 998 | 563 961 | 120 actions |
| 3 | 5 192 | 166 918 | 105 actions |
| 4 | 21 850 | 444 922 | 102 actions |
| 5 | 49 003 | 1 220 522 | 139 actions |
| 6 | 14 822 | 286 950 | 136 actions |
| 7 | 58 852 | 612 717 | 132 actions |
| 8 | 4 792 | 65 698 | 78 actions |

Cela fait près de 7,4 millions d'actions, en moins de quarante secondes sur mon Mac. Le test échoue si une seule situation ne permet plus de finir, si une action reste sans réponse, si une réplique ne peut jamais être entendue, ou si un texte manque dans une langue.

Ensuite, avant chaque publication, un autre robot joue jusqu'au bout les actes des épisodes modifiés, avec de vrais clics, dans Chromium, Firefox et WebKit, le moteur de Safari. Si c'est le moteur du jeu qui a changé, il rejoue les 24 actes.

Pour moi, c'est la partie la plus utile de tout le projet. Quand l'IA écrit des milliers de lignes, je ne peux pas tout relire. Mais je peux lui demander une preuve.

## Un genre de niche, mais vivant

Est-ce que quelqu'un joue encore à ça ? Oui, mais il faut être honnête sur la taille :

- **Il y a beaucoup de jeux.** Steam en liste environ [12 000 avec le tag « Point & Click »](https://store.steampowered.com/search/?tags=1698&category1=998). Le tag est large, et tous ne sont pas de vraies aventures à l'ancienne.
- **Très peu se font remarquer.** Selon [How To Market A Game](https://howtomarketagame.com/2025-01-15/what-the-hell-happened-in-2024/), sur 1 499 aventures point and click sorties sur Steam en 2024, deux ont dépassé 1 000 avis. C'est le taux le plus bas des genres étudiés.
- **Mais un succès reste possible.** En août 2026, Servant of the Lake, du studio Rusty Lake, a réuni [près de 30 000 joueurs en même temps](https://mein-mmo.de/en/in-times-of-aaa-flops-i-never-thought-that-a-point-and-click-would-pull-30000-players-at-launch-on-steam,1582533/) sur Steam à sa sortie.

Pour gagner sa vie, c'est donc un pari difficile. Pour un projet personnel, ça n'a aucune importance.

## Pourquoi tout dans le navigateur

Un jeu où l'on clique sur des images n'a pas besoin d'installation. Un lien suffit, sur ordinateur comme sur téléphone.

Je ne suis pas le seul à le penser. Sur itch.io, environ [la moitié des jeux](https://itch.io/games/html5) ont une version à jouer dans le navigateur, et c'est aussi vrai pour [les point and click](https://itch.io/games/html5/tag-point-and-click). Dans [une étude de 2026](https://gamedevreports.substack.com/p/poki-web-gaming-perceptions-in-2026) auprès de 2 000 joueurs web, 58 % disent y jouer parce que c'est gratuit, 56 % parce que l'accès est facile, et 34 % parce qu'il n'y a rien à télécharger. L'étude est commandée par Poki, un portail de jeux web, donc à lire avec cette idée en tête.

Côté technique, c'est très léger. Le site est un dossier de fichiers, publié sur GitHub Pages, sans serveur ni compte. Toutes les images d'un épisode tiennent en 3 Mo environ au format AVIF.

Il y a deux pièges à connaître :

- **Les sauvegardes.** Elles restent dans le navigateur. Or Safari [efface ces données](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) après sept jours d'utilisation du navigateur sans que vous touchiez au site. Le jeu permet donc d'exporter sa partie dans un fichier.
- **Le son.** Les navigateurs [le bloquent en général](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) tant que le joueur n'a pas cliqué. Ici, le bouton « Jouer » règle la question.

## Ce qui est devenu facile, et ce qui ne l'est pas

**Facile : produire.** Le premier épisode a été publié le 26 décembre dans l'après-midi, et le huitième et dernier le soir même, juste avant minuit. L'écriture et les maquettes avaient commencé avant, donc ce n'est pas « un jeu en un jour ». Mais les huit épisodes contiennent environ 100 000 mots en français, presque autant en anglais, et 80 décors. Seul, je n'aurais pas fini le premier.

**Pas facile : savoir si c'est bon.** Le robot prouve que le jeu se termine. Il ne prouve pas qu'une énigme est maligne, ni qu'une réplique est drôle. Et l'humour n'est pas le point fort de ces modèles : dans [une étude de 2024](https://arxiv.org/abs/2405.20956), avec les modèles de l'époque, vingt humoristes professionnels les ont surtout trouvés fades. D'où l'importance des règles de ton, et d'un humain qui lit et qui joue.

**Pas facile non plus : l'accueil.** Dans [une enquête de Quantic Foundry](https://www.gamesmarket.global/quantic-foundry-most-gamers-are-negative-about-the-use-of-gen-ai-in-video-games) auprès de 1 799 joueurs volontaires, 85 % ont une opinion négative de l'IA générative dans les jeux. Je préfère donc le dire clairement : dans ce jeu, le code, les dessins, la musique et les textes ont été faits avec l'IA. C'est un essai gratuit, pas un produit.

## Ce que j'en retiens

- **Commencez par une idée forte, pas par du code.** Un héros qui ne peut pas mentir donne des énigmes, des blagues et une interface.
- **Écrivez les règles avant de produire.** Elles servent à chaque nouvelle demande.
- **Séparez le moteur de l'histoire.** C'est de l'architecture classique, et c'est ce qui permet d'ajouter un épisode sans tout toucher.
- **Demandez une preuve.** Un robot qui essaie tout vaut mieux qu'une promesse.

La série est terminée, et les huit épisodes sont en ligne. Alors [allez rendre un objet perdu](https://odilon.insertnocoin.eu/), puis dites-moi dans les commentaires où vous êtes resté coincé, et quelle réplique vous a fait rire. S'il y en a une.
