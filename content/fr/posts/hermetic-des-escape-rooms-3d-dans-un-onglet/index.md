---
title: "Hermetic : j'ai demandé de la 3D, puis j'ai vérifié les ombres"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- threejs
- webgl
- 3d
- game
- javascript
- testing
- open-source
date: '2027-01-08T09:00:00+01:00'
draft: false
slug: hermetic-des-escape-rooms-3d-dans-un-onglet
translationKey: hermetic-3d-escape-rooms
cover: cover.jpg
showHero: true
keyfigure: '10 salles, 0 modèle 3D téléchargé, 333 tests'
description: "Tout le monde publie des scènes 3D faites par les derniers modèles, Claude Opus 5.6 et GPT-6.3 Astra. Je voulais savoir ce qu'il y a derrière la capture d'écran : de vraies ombres, de vrais reflets, et une fluidité qui permet de jouer. J'ai donc construit Hermetic avec Claude, dix escape rooms 3D dans un onglet de navigateur. Ce que disent les benchmarks, comment le moteur fonctionne, ce que coûte chaque effet sur mon Mac, et comment tester un jeu auquel personne n'a encore joué."
summary: "Une belle capture 3D ne prouve pas grand-chose. Hermetic est mon test de ce que Claude Opus 5.6 sait faire en 3D quand on demande de vraies ombres, de vrais miroirs et un jeu qu'on peut finir : dix escape rooms en three.js, sans étape de build et sans image téléchargée. J'ai retiré les effets un par un pour voir ce qu'ils font et ce qu'ils coûtent, et le plus cher n'est pas celui qu'on croit. Avec des règles tenues hors de la 3D, des robots qui jouent chaque salle jusqu'au bout, et une page qui ne parle à personne."
---

Décembre a été le mois de la 3D. OpenAI a sorti [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) le 11, Anthropic a sorti [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) le 21, et depuis on voit passer des villes, des jeux de course et des jeux de tir, souvent « en un seul prompt ».

Les captures sont impressionnantes. Mais une capture ne dit pas si l'ombre est calculée ou peinte, si le reflet en est vraiment un, ou si le tout tourne à 12 images par seconde. Je voulais vérifier moi-même, sur quelque chose de sympa, et regarder aussi comment ça se comporte en vrai jeu web.

Le résultat s'appelle [**Hermetic**](https://hermetic.insertnocoin.eu/) : dix escape rooms en 3D, dans un onglet de navigateur. J'ai poussé un peu plus loin que prévu.

## Ce que les modèles savent faire, et ce qui se voit mal

**Côté éditeurs.** Anthropic place la vision et le sens de l'espace parmi les principaux progrès d'Opus 5.6, et annonce 91,4 % sur BenchCAD 2.1 avec outils, contre 65,3 % pour Opus 5.5. OpenAI parle d'une meilleure compréhension visuelle de la 3D pour Astra, et cite le jeu vidéo parmi les métiers créatifs visés. Ce sont les chiffres et les mots des éditeurs.

**Côté projets.** Quelques exemples que vous pouvez ouvrir ou lire :

- [Black Ice](https://github.com/flxrnc/black-ice) (Opus 5.6) : une balade d'hiver derrière un renard fait d'aurore boréale, en three.js, avec des modèles créés par des scripts Python dans Blender. L'auteur indique environ une heure pour la première version, à partir d'une scène existante.
- [Nocturne](https://patch.gg/play/blendi/nocturne) (GPT-6.3 Astra) : une ville ouverte des années 1930, avec un tramway et une grande roue. Annoncée comme cinq jours de travail, pas un prompt.
- [Afterlight](https://afterlight-piscine-des-ormes.openai.chatgpt.site/) (GPT-6.3 Astra) : three.js pour la caméra, et son propre code pour calculer les rebonds de la lumière. Environ trois heures de travail pour le modèle, avec un humain qui corrige le cap.
- [Claude of Duty](https://github.com/mshumer/Claude-of-Duty), l'été dernier, avec Opus 5 : un jeu de tir d'environ 55 000 lignes écrit par une flotte d'agents. Son README est le plus utile du lot. L'objectif était d'égaler un Call of Duty moderne, et l'auteur écrit que ce n'est pas le cas. Il raconte aussi qu'un benchmark statique affichait 94 images par seconde alors que le jeu était injouable, entre 12 et 17.

**Côté chercheurs**, le ton est plus froid :

- [WorldCoder-Bench](https://arxiv.org/abs/2606.01869) (2 026 tâches) exécute les mondes générés et vérifie leur comportement. Sur son jeu de tâches principal, le meilleur des neuf modèles atteint 27,8 %. Les échecs viennent surtout de chaînes d'interactions cassées, pas d'objets manquants.
- [WorldBench](https://arxiv.org/abs/2610.10622) juge des mondes three.js deux fois : à partir des images, puis à partir du code. Les deux avis divergent sur 32 % des éléments demandés, le plus souvent du code qu'aucune image ne montre. Et si on casse une fonction en laissant son code dans le fichier, un juge qui ne lit que le code lui donne tous les points quatre fois sur cinq.
- [GameBench](https://arxiv.org/abs/2612.01413) regarde des jeux complets, et conclut que les systèmes actuels n'en produisent pas encore de façon fiable.

Quant à savoir qui est le meilleur, la [3D Worlds Arena](https://www.benchmarkalmanac.com/benchmarks/llm-3d-worlds-arena/) plaçait GPT-6.3 Astra en tête le 25 décembre. C'est un vote de préférence, et Opus 5.6 n'était pas encore dans le tableau. Je n'ai pas comparé les deux modèles moi-même : Hermetic est fait avec Claude, et ce n'est pas un duel.

Ce que j'en retiens : **lire le code ne suffit pas, regarder l'image non plus**. Il faut faire tourner la chose, et retirer une pièce pour voir si elle servait vraiment.

## Hermetic en une minute

![Les dix salles d'Hermetic : une station inondée, une serre en orbite, un miroir entre deux époques, une tour d'horloge, un train de nuit, une chambre de motel, le cabinet d'un ébéniste, un musée la nuit, une base polaire et un théâtre](/images/hermetic-3d-escape-rooms/rooms.jpg)

Un lieu fermé par épisode. Vous regardez, vous touchez, vous ramassez des objets, et vous comprenez comment sortir. Pas d'objectif à l'écran, pas de repère. Des indices existent, si vous les demandez. Tout est en français et en anglais, sur ordinateur ou téléphone, sans rien installer et sans compte. Quatre salles se jouent seul, une seulement à deux, et cinq au choix.

Chaque salle est construite autour d'une image forte, qui fait aussi partie de l'énigme :

- dans **Undersong**, une station prend l'eau, et l'eau est un miroir ;
- dans **Tain**, deux joueurs sont de chaque côté d'un miroir, l'un en 1923, l'autre en 1983, et chacun voit la pièce de l'autre ;
- dans **Standstill**, le temps est arrêté et c'est vous qui le poussez, en avant ou en arrière ;
- dans **Nightwatch**, un musée n'a plus de courant et vous n'avez qu'une lampe.

Je n'en dis pas plus sur les énigmes. Le [code est ouvert](https://github.com/mmornati/hermetic), mais les fichiers `rules.js` contiennent toutes les solutions : jouez d'abord.

## Les effets sont-ils vraiment là ?

C'était le but de l'exercice. « Fais-moi de la 3D », c'est facile à satisfaire. Je voulais des ombres qui bougent, des reflets qui reflètent, et une lumière qui change la pièce.

Le contrôle le plus simple, c'est d'éteindre. Voici la même image d'Undersong, quatre fois :

![Undersong, la même image quatre fois : A avec tout, B sans le miroir, C sans les ombres, D sans miroir, ombres, lumière ambiante ni post-traitement](/images/hermetic-3d-escape-rooms/effects.jpg)

- **A** : tout est allumé.
- **B** : sans miroir. L'eau devient une nappe sombre, et le pupitre ne s'y voit plus.
- **C** : sans ombres. La lumière traverse les meubles, et le tuyau de droite brille comme si rien n'était devant.
- **D** : ni miroir, ni ombres, ni reflets d'ambiance, ni post-traitement. La pièce est toujours là, mais la mer a disparu.

Donc oui, ils sont réels. Derrière, ce sont des techniques connues, assemblées avec soin :

- **Le miroir** dessine la pièce une deuxième fois, vue de dessous l'eau. Un shader déforme ensuite cette image avec les vagues, et ajoute des ronds et de l'écume là où tombent les fuites.
- **Les ombres** viennent de « shadow maps » : la scène est dessinée depuis la lampe, pour savoir ce qu'elle peut atteindre. La lampe suit votre pointeur, donc elles bougent tout le temps.
- **Les caustiques**, ces lignes de lumière qui dansent sur les murs, sont ajoutées à la matière de chaque surface, avec la trace mouillée que laisse l'eau.
- **Dans Tain**, le miroir est une astuce. Aucune vidéo ne circule. Votre navigateur construit les deux pièces, et dessine l'autre derrière le verre avec la même caméra. Ce qui voyage, c'est l'état de la partie et la position de l'autre joueur.
- **Dans Standstill**, chaque roue, chaque goutte et chaque éclat de verre est une pure fonction de l'instant choisi. C'est ce qui permet de jouer l'orage à l'envers.

Et voici la lampe du musée. Regardez l'ombre du squelette sur le mur, une ombre peinte se trahirait tout de suite :

<video controls muted loop playsinline preload="none" poster="/images/hermetic-3d-escape-rooms/lamp-poster.jpg" style="width:100%;border-radius:8px;margin:1.5rem 0">
  <source src="/videos/hermetic/nightwatch-lamp.mp4" type="video/mp4">
</video>

**Aucune image n'est téléchargée d'une banque**. La rouille, les rivets, le bois et la pierre viennent d'[un script Python](https://github.com/mmornati/hermetic/blob/main/tools/textures.py) qui écrit les fichiers de textures. Les objets sont assemblés dans le code, à partir de boîtes, de cylindres et de courbes. Les sons sont synthétisés dans le navigateur. La première salle pèse environ 4 Mo à l'arrivée.

## Ce que coûte chaque effet

Une belle pièce à 15 images par seconde, c'est un diaporama. Les notes des pull requests répétaient toutes la même phrase : « pas testé sur une vraie carte graphique ». Les tests automatiques tournent sur des serveurs qui n'en ont pas. J'ai donc mesuré sur mon Mac (M4), sur la même image d'Undersong, dans une fenêtre de 1600 × 900 :

| Temps pour dessiner une image | Écran normal | Écran Retina |
| --- | ---: | ---: |
| Tout allumé | 11,6 ms | 33,7 ms |
| Sans le miroir | 10,2 ms | 31,5 ms |
| Sans les ombres | 9,3 ms | 28,7 ms |
| Sans le post-traitement | 5,5 ms | 11,3 ms |
| Sans rien de tout cela | 2,6 ms | 6,3 ms |

*Médiane de 108 images par ligne, en attendant que la carte graphique ait fini. Pour 60 images par seconde, il faut moins de 16,7 ms.*

Le miroir dessine la pièce deux fois, c'est donc le suspect idéal. Ce n'est pas lui. Sur un écran Retina, **les deux tiers du temps partent dans le post-traitement** : le lissage des bords, le halo autour des lumières, les couleurs, le grain. Ce travail dépend du nombre de pixels, et Retina en a quatre fois plus.

Personne n'ouvrira un menu de réglages pour jouer vingt minutes, donc le moteur s'adapte seul. Il fait la moyenne sur 50 images, et si elles prennent plus de 26 ms (environ 38 images par seconde), il renonce à quelque chose :

```js
const slow = acc / n > 26; acc = n = 0; if (!slow) return;
if (ratio > .7) { ratio = Math.max(.7, ratio * .82); resize(); }
else savings.shift()?.();
```

La résolution part en premier, par pas de 18 %. Vient ensuite une liste donnée par chaque salle : pour Undersong, le miroir, puis les ombres. Dans ma fenêtre Retina, le jeu a démarré à 34 images par seconde, a baissé sa résolution une fois dans les premières secondes (40), puis une deuxième fois, et s'est stabilisé vers 55.

Le tableau montre aussi ce qu'il faut améliorer. Commencer par la résolution est le bon choix, mais renoncer au miroir ne rapporte presque rien sur ma machine, et le post-traitement n'est même pas dans la liste. C'est le prochain changement à faire.

## Un moteur d'abord, des salles ensuite

La première version était une seule pièce. La partie intéressante est venue avec la deuxième : qu'est-ce qui appartient à la salle, et qu'est-ce qui appartient à toutes ? Aujourd'hui, le moteur commun pèse environ 90 Ko de code, pour dix salles qui en font 890 à elles toutes.

La règle qui tient l'ensemble : **la 3D ne décide de rien**.

```mermaid
flowchart LR
  P[Clic, doigt, clavier] --> A["act('use', …)"]
  N[Deuxième joueur] --> A
  A --> R["rules.js<br/>pas de 3D, seulement un état"]
  R --> S[Nouvel état]
  S --> V[Salle : animation, lumière, son]
  S --> B[Sauvegarde dans l'onglet]
  S --> O[Relais vers l'autre joueur]
```

Chaque salle a un petit fichier `rules.js`, d'environ 65 lignes. Il reçoit un état et un geste, et dit ce qui s'est passé. Il ne sait pas que three.js existe. La sauvegarde, la reprise après un rechargement, les indices et le mode à deux sont écrits une seule fois dans le moteur, parce qu'ils n'ont besoin que de l'état.

Le reste est une affaire de réglages :

- **L'image** : chaque salle appelle `grade({...})` avec ses ombres, sa saturation, son grain et son halo, et ajoute un petit thème de couleurs pour l'interface.
- **Les langues** : aucun texte dans le code, un fichier par langue, jusqu'aux étiquettes peintes sur les machines. Ajouter une langue, c'est traduire des fichiers et ajouter une ligne. Les tests refusent une phrase oubliée, et vérifient qu'un document traduit mène toujours au bon code.
- **La page d'accueil** : une ligne dans une liste. S'il manque une salle, les tests échouent.
- **Le mode à deux** : un petit relais sur Cloudflare connecte deux navigateurs et retient le dernier état. Il ne connaît aucune énigme. Le même code tourne sur Node avec `npm start`, donc deux onglets suffisent pour essayer.
- **Pas d'étape de build** : de simples modules JavaScript, avec three.js et les polices dans le dépôt. On clone, `npm start`, on joue.

### Le personnage à qui on peut parler

Chaque salle a son personnage. Par défaut, ses répliques sont écrites à l'avance. Si vous voulez, vous pouvez brancher votre propre modèle : Anthropic, OpenAI, Mistral, ou un modèle local avec Ollama. Là, vous lui parlez vraiment.

Deux choix ici :

- **Le modèle bavarde, le code juge.** Une réponse ne peut jamais ouvrir une porte. Et comme un modèle peut toujours trop en dire, sa réponse est contrôlée avant d'être affichée : si elle contient une solution, une réplique écrite la remplace.
- **Votre clé est à vous.** Elle vit dans un worker séparé, et ne part que chez le fournisseur choisi. Si vous demandez à la garder, elle est chiffrée sur votre appareil avec une passkey ou une phrase secrète. Pour que cette promesse soit crédible, la page ne charge rien de l'extérieur, et une politique de sécurité stricte l'impose.

## Tester un jeu auquel personne n'a joué

Un agent qui écrit une énigme connaît aussi la réponse. C'est le pire testeur possible. Les contrôles ne lui demandent donc pas son avis :

1. **Les règles.** 333 tests passent en moins d'une seconde. Ils prouvent que les solutions sont uniques et que les indices y mènent. Dans Vacancy, 400 parties sont jouées avec des gestes au hasard, jusqu'à 120 chacune, puis avec la solution : la salle doit toujours pouvoir être finie.
2. **Le jeu entier.** À chaque pull request, un robot ouvre un vrai navigateur et joue chaque salle jusqu'au bout, une fois au format ordinateur et une fois au format téléphone, l'une en anglais et l'autre en français. Pour les parties à deux, il ouvre deux navigateurs. Il recharge aussi la page en cours de route, pour vérifier que la partie reprend.
3. **Ce que l'œil verrait.** Pour les objets à trouver, le test lance des rayons depuis la caméra et compte les points où l'objet est vraiment devant. Celui-là vient d'une vraie erreur : dans Vacancy, l'étiquette d'une valise avait été modélisée *à l'intérieur* du couvercle. Le robot arrivait à cliquer dessus, donc le test était vert, et aucun humain ne pouvait la voir.
4. **La politique de sécurité**, recalculée pour chaque page.

Il faut une dizaine de minutes, et le site n'est publié qu'après.

Ce que ces tests ne disent pas, c'est si le jeu est **bon**. Cette partie-là était pour moi. J'ai joué à Standstill et je l'ai trouvé trop facile : il suffisait de faire défiler le temps pour lire les réponses. Trois énigmes sur quatre ont été réécrites. Puis est venu le plus gros changement. Les premières salles vous disaient quoi faire, avec un objectif et un repère orange. Un vrai escape room ne fait pas ça, alors on en a construit une qui se fouille, tout simplement, Vacancy, et on a ensuite converti les cinq premières.

## Ce que j'en retiens

Le premier commit du dépôt date du 25 décembre à 8 h du matin. La dixième salle a été fusionnée le soir même, et la dernière conversion le lendemain matin. Le code a été écrit par Claude, et les commits qui nomment un modèle disent Opus 5.6. Pour moi, la question de départ a sa réponse : oui, ces modèles savent maintenant faire de la 3D, avec de la vraie lumière et de vraies ombres, pas seulement une jolie image.

Mais la vitesse n'est pas la leçon principale. J'en retiens trois :

- **Demandez une preuve, pas de la beauté.** « Ajoute des reflets » vous donne quelque chose qui brille. « Montre-moi la même image sans » vous donne une réponse.
- **Sortez les décisions de la 3D.** C'est ce qui rend le jeu testable, traduisible et jouable à deux. C'est de l'architecture ordinaire, et elle compte encore plus quand le code arrive aussi vite.
- **Mesurez sur une vraie machine.** Tous les tests étaient verts, et aucun ne pouvait me dire que le post-traitement mangeait les deux tiers de mon image.

Et les limites : mes chiffres viennent d'un seul Mac et d'une seule image. Les robots jouent au format téléphone, ce qui n'est pas un téléphone. Et la difficulté a surtout été jugée par un seul joueur, moi.

J'ai donc besoin de vous. [Choisissez une salle](https://hermetic.insertnocoin.eu/), prenez quelqu'un avec vous pour Tain, et dites-moi dans les commentaires où vous avez bloqué, et si c'était un blocage agréable. Et si l'image devient floue sur votre téléphone, vous savez maintenant pourquoi : le moteur échange des pixels contre de la fluidité.
