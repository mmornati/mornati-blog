---
title: "J'écris mes articles avec une IA. Changer un mot ne devrait pas demander une pull request"
url: https://blog.mornati.net/fr/jecris-mes-articles-avec-une-ia-changer-un-mot-sans-pull-request/
author: Marco Mornati
date: 2026-12-23
language: fr
description: "Les articles de ce blog partent de mes notes et deviennent des articles au fil d'heures, parfois de jours, de travail avec Claude Code : recherches, données, vérifications, tests, trois langues. Les relire via des pull requests marchait pour les gros changements et gênait pour les petits : un mot, un paragraphe que je voulais écrire moi-même, un brouillon que je n'étais pas prêt à pousser. J'ai donc construit un bureau de relecture : l'article s'ouvre en local comme une feuille de papier, je le corrige sur place ou je laisse des notes dans la marge, et une seule commande passe le tout à Claude, qui l'applique dans les trois langues et répond à chaque note."
tags: ["ai","claude-code","writing","blogging","code-review","python","workflow"]
translations:
  en: https://blog.mornati.net/i-write-my-posts-with-an-ai-changing-one-word-shouldnt-need-a-pull-request.md
  it: https://blog.mornati.net/it/scrivo-i-miei-articoli-con-unia-cambiare-una-parola-senza-pull-request.md
---

# J'écris mes articles avec une IA. Changer un mot ne devrait pas demander une pull request

La plupart des articles de ce blog sont écrits avec une IA. Je ne le cache pas, et beaucoup se terminent par un court « comment c'est fait ». Mais « écrit avec une IA » ne dit presque rien de la façon dont ça se passe vraiment, et la partie qui m'a demandé le plus de temps pour bien fonctionner, ce n'est pas l'écriture. C'est la **relecture** : lire le brouillon, changer ce qui ne me plaît pas, et obtenir une nouvelle version sans tout recommencer.

Cet article parle de cette boucle : d'où vient un article, comment je le relisais, pourquoi ça ne marchait plus pour les petits changements, et le petit outil que j'ai construit dans ce blog pour régler ça. Vous connaissez peut-être déjà l'idée par mes slides : c'est le même problème que j'ai réglé avec [Peitho](https://blog.mornati.net/fr/peitho-slides-ecrites-avec-lia-corriger-un-mot-sans-tout-refaire/), en beaucoup plus petit.

## 1. Un article commence par des notes

Presque chaque article part d'un projet ou d'une idée, et d'un fichier de notes. Parfois dix lignes, parfois trois pages. Elles ne sont pas écrites pour un lecteur : des bouts de phrases, des liens, des chiffres dont je me souviens, des choses que je veux dire dans un certain ordre.

Je donne ces notes à Claude Code, dans le dépôt du blog. Et dans les notes, il y a autant de consignes que de contenu :

- « **fais une recherche** là-dessus », quand je sais qu'un sujet existe mais pas ce qui a été publié dessus ;
- « **trouve des données** sur cette partie », quand une affirmation a besoin d'un chiffre ;
- « **valide ça** », quand je ne suis pas sûr de bien me souvenir ;
- « **fais un test** », quand la réponse peut se mesurer au lieu de se discuter.

C'est la dernière qui a le plus changé les choses. Les chiffres de la série [Chercher dans la maison](https://blog.mornati.net/fr/pourquoi-un-llm-ne-trouve-pas-la-lumiere-du-salon/) viennent d'un banc d'essai de 60 questions sur une copie figée de ma maison, construit et lancé pendant l'écriture des articles. Dans [l'article sur un PC qui en fait trop](https://blog.mornati.net/fr/un-pc-qui-en-fait-trop-la-meme-alerte-analysee-trois-fois-par-une-ia/), l'agent a interrogé mon outil d'observabilité pour vérifier chaque affirmation des analyses de l'IA. Pour [Peitho](https://blog.mornati.net/fr/peitho-slides-ecrites-avec-lia-corriger-un-mot-sans-tout-refaire/), la recherche de marché est passée avant la première ligne de code.

Viennent ensuite des heures d'échanges, parfois plusieurs jours. L'agent fait le travail de fond : les sources, les données, les tests, le premier jet, les versions anglaise et italienne. Ce qui reste à moi, c'est l'idée, les choix, ce que je partage et ce que je garde hors du blog, et le dernier mot sur chaque phrase.

C'est ce dernier mot qui s'est compliqué.

## 2. La première boucle : une pull request

Au début, la relecture passait par une pull request. L'agent en ouvrait une avec les trois langues, je lisais le diff, je laissais quelques commentaires, et j'écrivais « vas-y ». Un nouveau commit, une nouvelle lecture, et ainsi de suite.

Ça marche, et pour un gros changement, c'est toujours le bon outil : une section à réécrire, une structure à repenser, un article à couper en deux. Mais pour l'essentiel de la relecture, c'était trop lourd :

- **Je n'étais pas toujours prêt à pousser.** Un brouillon bouge encore beaucoup. Ouvrir une pull request pour quelque chose que je vais réécrire demain, c'est de la cérémonie.
- **Pour un mot, il fallait décrire où il était.** « Dans le deuxième paragraphe après le tableau, le mot "probablement" ». L'agent le trouvait en général. Parfois, il changeait aussi la phrase d'à côté, ou réécrivait plus que demandé.
- **Parfois, je voulais juste l'écrire moi-même.** Un paragraphe qui ne me ressemble pas, une blague qui tombe à plat : plus rapide à taper qu'à expliquer. Mais si je corrigeais le français à la main, l'anglais et l'italien disaient maintenant autre chose.
- **Chaque commentaire était un aller-retour.** Cinq remarques, c'étaient cinq petites conversations, ou un long message où je décrivais cinq endroits avec des mots.

Rien de dramatique. C'est du frottement, et du frottement sur la dernière étape, ça veut dire qu'on finit par mal faire la dernière étape.

## 3. Le même mur que pour mes slides

J'avais déjà pris ce mur avec les présentations. C'est toute l'histoire de [Peitho](https://blog.mornati.net/fr/peitho-slides-ecrites-avec-lia-corriger-un-mot-sans-tout-refaire/) : une fois qu'un agent rend l'écriture rapide, la partie lente, c'est tout ce qui vient après, et surtout **la petite modification précise**. Pointer un élément au lieu de le décrire. Corriger un mot sans régénérer la slide.

Peitho y répond pour des decks relus par plusieurs personnes : un serveur, des comptes, des versions, un serveur MCP pour l'agent. Pour mon blog, la situation est bien plus simple. Je suis le seul relecteur, sur mon portable, et les articles sont des fichiers Markdown dans un dépôt Git. La réponse peut être une page en localhost.

## 4. Le bureau de relecture

```sh
make review
```

ouvre `http://127.0.0.1:8791`, une page que j'appelle le **bureau de relecture** (*review desk*). L'article s'affiche comme une feuille de papier, rendue depuis son Markdown, avec une marge à droite. De là, deux gestes couvrent presque tout.

**Corriger sur place.** Un double-clic sur un paragraphe (ou la touche `E`) ouvre son Markdown dans un éditeur. Je change ce que je veux et j'enregistre : le texte part **directement dans le fichier**. Sous l'éditeur, un champ facultatif dit pourquoi, pour Claude : « au passé », « trop formel », « le lecteur doit sourire ici ».

![Corriger un paragraphe sur place : le Markdown du bloc, et une note facultative pour Claude](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093621/blog/blog/review-desk-writing-workflow/edit-in-place.jpg.jpg)

**Laisser une note.** On survole un paragraphe et on appuie sur la note (ou `N`), ou on sélectionne quelques mots pour noter dessus, ou on utilise le haut de la marge pour une note sur tout l'article. Les notes restent dans la marge, à côté de leur paragraphe, comme des post-it sur du papier. Les mots qu'elles visent restent surlignés dans le texte.

![Deux notes dans la marge d'un article, chacune accrochée aux mots qu'elle vise](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093622/blog/blog/review-desk-writing-workflow/margin-notes.jpg.jpg)

Je relis dans une seule langue, celle que je suis en train de lire. Souvent le français, parfois l'anglais. Les autres suivent, on va le voir.

Le reste, c'est du confort : `⌘K` liste les articles (filtres par langue, brouillons, articles avec des notes), la page suit le mode clair ou sombre du système, et les corrections s'affichent comme des diffs écrits à la main dans leur carte de marge.

## 5. « Hand it to Claude »

Quand j'ai fini, le bouton jaune en haut dit **Hand it to Claude**. Il n'envoie rien : il copie une commande.

![Le panneau Hand it to Claude : une commande à coller dans Claude Code](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093622/blog/blog/review-desk-writing-workflow/hand-it-to-claude.jpg.jpg)

```
/blog-review content/fr/posts/<dossier>/index.md
```

Je la colle dans Claude Code. `/blog-review` est un skill du dépôt, une cinquantaine de lignes d'instructions, et il fait une seule passe :

1. il lit chaque élément ouvert grâce à une petite ligne de commande (`review.py feedback`), chacun avec son paragraphe et les mots exacts sélectionnés ;
2. il lit **tout l'article et ses traductions** avant de changer quoi que ce soit, parce qu'une note touche souvent plus que son paragraphe : un terme renommé, une affirmation répétée dans le résumé ou la description ;
3. il **applique tout**. Une note : il fait ce qu'elle demande. Une correction : mon texte est déjà dans le fichier, donc il n'y touche pas, corrige au plus une faute évidente, et fait couler le texte autour ;
4. il **reporte chaque changement dans les deux autres langues**, avec le même sens, pas mot à mot ;
5. il **répond à chaque élément** : `resolve` avec une ligne qui dit ce qu'il a fait, ou `ask` avec une question quand une note n'est pas claire, se contredit, ou quand il n'est pas d'accord. Il ne devine pas.

La page relit les fichiers toutes les deux secondes, donc je vois les réponses arriver sans recharger. Les notes traitées reviennent tamponnées, avec la ligne de Claude dessous. Les questions reviennent en rose, avec une case pour répondre : ma réponse rouvre la note pour la passe suivante.

![Après la passe : une correction reportée dans les traductions, et une question qui m'attend](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093619/blog/blog/review-desk-writing-workflow/after-the-pass.jpg.jpg)

Et pour voir ce qui a vraiment changé, **Changes** (ou `C`) affiche un diff par mots de tout l'article depuis le début du tour. C'est la partie qui me donne confiance : si l'agent a touché à quelque chose que personne n'a demandé, ça se voit.

![La vue Changes : un diff par mots de tout ce qui a bougé depuis le début du tour](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093620/blog/blog/review-desk-writing-workflow/changes.jpg.jpg)

### Une vraie relecture

En voici une vraie, sur [l'article du PC qui en fait trop](https://blog.mornati.net/fr/un-pc-qui-en-fait-trop-la-meme-alerte-analysee-trois-fois-par-une-ia/). J'ai relu la version française le 12 décembre, de 16 h 39 à 16 h 56 : quatre notes, en un quart d'heure environ.

- **Deux notes portaient sur des mots.** Le brouillon disait « pair-à-pair ». Ma note : en français, on ne dirait pas plutôt « peer-to-peer », c'est ça le langage courant ? Claude était d'accord, a écrit « peer-to-peer (P2P) » la première fois et « P2P » ensuite, et a fait pareil dans une citation plus bas.
- **Une note était une hypothèse, et elle était fausse.** Le brouillon disait que l'IA ne voyait pas les noms de domaine du PC et que je ne savais pas encore pourquoi, peut-être parce que le PC est branché en CPL. Ma note disait que je pensais que c'était ça : le Raspberry Pi qui surveille le trafic voit le Wi-Fi, le CPL est branché sur la box, il faudrait que je déplace un câble. Va voir le vieil article sur l'installation, et le réseau. Claude a vérifié, et a répondu : ce n'est pas le câblage, le trafic du PC passe par le miroir comme celui de tout le monde. Le service qui collecte les noms exclut, exprès, les appareils d'une liste que **j'ai** créée fin novembre. La section a été réécrite autour de ça. C'est devenu la meilleure partie de l'article, et sa description : le « trou » qu'elle a trouvé, c'était ma propre règle. Claude a aussi choisi de ne citer ni cette liste ni ses chiffres, et l'a dit dans sa réponse.
- **Une note disait « va vérifier ».** Le brouillon donnait « environ 8 centimes de dollar » par analyse. Ma note : ça, tu peux aller le vérifier sur la console Claude Platform, je te l'ai ouverte dans Chrome. La réponse : la console ne donne que des totaux par jour et par modèle, il n'y a donc pas de coût par analyse à y lire ; les tarifs publics confirment l'ordre de grandeur. Le texte dit maintenant « environ 8 à 9 centimes » et explique que c'est un calcul, pas une ligne de facture.

Les quatre notes étaient en français. La même passe a changé les trois langues, dans un seul commit.

Ce qui m'a frappé, en relisant ce tour : **la moitié des notes ne portaient pas sur la formulation.** C'étaient des demandes de recherche, accrochées à la phrase exacte qu'elles visaient. C'est à ça que ressemblaient mes notes au tout début de l'article, « valide ça », « trouve des données », et le bureau de relecture me permet de continuer à le demander jusqu'à la dernière minute, sans décrire où.

Les captures de cet article rejouent ce tour sur la version anglaise, avec mes notes traduites, plus une correction et une note ajoutées pour la démo.

### La vidéo

Comme pour [Peitho](https://blog.mornati.net/fr/peitho-slides-ecrites-avec-lia-corriger-un-mot-sans-tout-refaire/) et [Ichnos](https://blog.mornati.net/fr/ichnos-le-code-ne-coute-plus-rien-la-ci-si/), la vidéo n'est pas un fichier vidéo : chaque image est dessinée en JavaScript sur un canvas, sur une voix de synthèse ([comment c'est fait](https://blog.mornati.net/fr/videos-narrees-sans-fichier-video-canvas-javascript/)). Elle joue toute la boucle : les notes, une correction, le passage de main, la passe, les tampons et la question.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://blog.mornati.net/videos/review-desk/?embed=1&lang=fr" title="Le bureau de relecture, expliqué" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#f6f9fc"></iframe>
</div>

*Appuyez sur Play (avec le son). Changez de langue dans la barre de contrôle ou activez les sous-titres. [Ouvrez-la en pleine page](https://blog.mornati.net/videos/review-desk/?lang=fr) pour avoir la liste des chapitres.*

## 6. Comment il est construit

Le bureau de relecture a été écrit avec Claude Code, évidemment, dans une seule pull request début décembre. Il fait environ 1 500 lignes dans [le dépôt du blog](https://github.com/mmornati/mornati-blog/tree/main/scripts/review), et il est petit exprès :

- **Python, bibliothèque standard uniquement.** `review.py` est à la fois le serveur et la ligne de commande, `reviewlib.py` contient la logique, et toute l'interface tient dans un seul fichier HTML. Rien à installer.
- **En local seulement.** Le serveur écoute sur `127.0.0.1`, refuse tout autre nom d'hôte, et refuse les écritures qui viennent d'un autre site. Une page ouverte ailleurs dans mon navigateur ne peut pas écrire dans mes articles.
- **Un article est une liste de blocs** : front matter, paragraphes, titres, listes, code, shortcodes. Une note est ancrée sur **le texte de son bloc**, pas sur un numéro de ligne, donc elle suit le paragraphe quand le texte au-dessus bouge.
- **Les données de relecture vivent hors du contenu**, dans `.review/<langue>/<article>.json`, ignoré par Git. Hugo ne les voit jamais, et elles ne finissent jamais dans un commit.
- **Une correction part dans le fichier tout de suite**, et reste ouverte tant que l'agent ne l'a pas reportée dans les traductions.
- **Chaque tour a une base** : le texte au début du tour. C'est à elle que le diff par mots compare. **New round** prend le texte actuel comme nouvelle base et retire les notes traitées.
- **L'agent n'utilise que la ligne de commande** : `pending`, `feedback`, `resolve`, `ask`. Il ne modifie jamais les fichiers de relecture à la main, et la page y lit ses réponses.

## 7. Limites

- **Seul, et en local.** Pas de comptes, pas de collègues, pas de lien partagé. Pour ça, il y a Peitho, et son serveur.
- **Les ancres sont du texte.** Quand Claude réécrit un paragraphe entier, ses notes perdent leur place et remontent en haut de la marge, avec la mention « its paragraph was rewritten since ». Pour une note traitée, peu importe. Pour une note ouverte, il faut la retrouver.
- **Une correction part directement dans le fichier.** C'est le but, et ça veut dire que « annuler », c'est Git.
- **Ce n'est pas un aperçu du site.** La page rend du Markdown, pas mon thème Hugo : les shortcodes s'affichent comme du code, le front matter comme il est écrit. Assez bien pour lire et corriger, pas pour juger la mise en page.
- **Quelques angles vifs.** Quand un paragraphe en devient trois, la vue Changes montre le diff, puis les nouveaux paragraphes une deuxième fois. Sélectionner des mots tout au bord d'un mot prend parfois une lettre ou deux de trop.
- **Il faut toujours un lecteur.** Les tampons disent ce que Claude a fait, le diff le montre. Je le lis quand même.

## Qui écrit ?

La réponse honnête : le premier jet de la plupart des phrases de ce blog est écrit par une IA, à partir de mes notes et avec mes sources. Ce que le bureau de relecture a changé, c'est le coût de la dernière étape. Écrire une phrase moi-même coûte maintenant moins cher qu'expliquer ce que je veux, donc je le fais plus souvent. Un doute sur un chiffre devient une note sur ce chiffre, au lieu d'un message que j'écrirai plus tard. Et les deux autres langues suivent, ce qu'elles ne faisaient jamais quand je corrigeais à la main.

C'est un petit outil. C'est aussi, je crois, la bonne forme pour travailler avec un agent sur tout ce qui compte pour vous : **vous pointez, il fait le travail, il vous dit ce qu'il a fait, et vous pouvez le voir.**

## Comment c'est fait

Cet article est parti de quelques lignes de mes notes dans une session Claude Code. Claude Code a lu le code et l'historique du bureau de relecture, cherché une date libre dans le calendrier de publication, rejoué une vraie relecture sur une copie de l'article du PC pour les captures et la vidéo, et écrit le premier jet dans les trois langues. Ensuite, l'article est passé par le bureau de relecture, comme les autres.
