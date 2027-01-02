---
title: "Et s'ils parlaient ? J'ai donné des voix aux personnages de mon jeu"
categories:
- ai-coding-agents
- programming
tags:
- ai
- text-to-speech
- elevenlabs
- gemini
- music
- game
- javascript
- open-source
date: '2027-01-20T09:00:00+01:00'
draft: false
slug: donner-une-voix-aux-personnages-voix-et-musique-ia
translationKey: ai-voices-and-music-for-a-game
cover: cover.jpg
showHero: true
keyfigure: '775 000 caractères à dire, environ 62 $ de voix'
description: "Une scène de mon jeu d'aventure, jouée par ElevenLabs, par Gemini et par des marmonnements calculés dans le navigateur, avec trois valses au choix. La page d'écoute est dans l'article, à vous de juger. Avec les prix des services de voix et de musique, les licences, qui les utilise dans le jeu vidéo, et ce que disent les joueurs, les comédiens et les développeurs."
summary: "Est-ce facile de donner une voix aux personnages d'un petit jeu ? J'ai pris une scène du Bureau des Objets Perdus et je l'ai fait jouer par ElevenLabs, par Gemini et par un synthétiseur de marmonnements, avec trois versions de la valse du bal. Vous pouvez tout écouter dans l'article. J'ai aussi calculé ce que coûterait le jeu entier, en argent, en heures d'écoute et en mégaoctets, et je vous dis ce que j'ai préféré."
---

[Le Bureau des Objets Perdus](https://odilon.insertnocoin.eu/) est un petit jeu d'aventure, gratuit et [open source](https://github.com/mmornati/odilon), qui se joue dans le navigateur. Ses personnages parlent beaucoup, mais seulement dans des bulles. Et la musique est calculée par le navigateur, note par note.

Je me suis demandé si je pouvais facilement aller plus loin et leur donner une voix. J'ai donc fait un essai, sur une seule scène, avec les outils du moment.

Pour l'instant, je n'ajoute pas ces voix au jeu. Ce n'est pas un échec, c'est le but de ce genre de projet : le jeu me sert surtout de terrain pour essayer des choses. Ce serait facile à ajouter plus tard, et je vous montre comment. En attendant, les sons étaient là, et il aurait été dommage de les laisser dans un dossier.

## Écoutez d'abord

La scène vient du deuxième acte. Odilon, qui ne sait pas mentir, demande à quatre habitants de raconter la même nuit, chacun son tour. Il y a cinq personnages, douze répliques et une phrase de narration, qui reste muette.

{{< voices >}}

J'ai choisi une scène où presque tout le monde parle, puis, pour chaque personnage, une voix qui collait à l'idée que je m'en faisais. Tout a été fait avec l'offre gratuite d'ElevenLabs.

Quatre versions sont à comparer :

- **deux prises d'ElevenLabs**, avec le modèle Eleven v4, sur le même texte ;
- **une prise de Gemini 3.8 Flash TTS**, le modèle de voix de Google ;
- **des marmonnements** : une petite voix synthétique par personnage, qui suit les voyelles du texte sans jamais dire un mot.

Pour la musique, la valse du bal existe en trois versions : celle du jeu, une version de Flow Music à partir de notre mélodie, et une autre valse de Flow Music.

J'ai réglé toutes les versions à peu près au même volume, parce que la plus forte paraît souvent la meilleure.

Écoutez les deux prises d'ElevenLabs l'une après l'autre. Le texte est identique, le jeu ne l'est pas. C'est la première chose à savoir sur ces outils : **vous ne demandez pas une voix, vous choisissez une prise**.

## Ce que je peux mesurer

Je vous laisse juger si le maire est drôle. Mais on peut vérifier une chose plus terre à terre : est-ce qu'on comprend le texte ? J'ai fait transcrire les 36 fichiers par Whisper, un modèle de reconnaissance vocale, dans sa petite version, et j'ai compté les mots qui diffèrent du texte du jeu.

| Version | Durée des 12 répliques | Mots différents, sur 161 |
| --- | ---: | ---: |
| ElevenLabs, prise 1 | 48,1 s | 4 |
| ElevenLabs, prise 2 | 47,9 s | 5 |
| Gemini | 49,3 s | 10 |

C'est un test modeste : une scène, une prise pour Gemini, et une machine qui écoute. Certaines erreurs sont celles de Whisper, qui écrit « Filibert » pour Philibert. Deux mots reviennent dans les trois versions : **beffroi** et **battant** (celui de la cloche). Le premier devient « béfroid », le second « bâtan » ou « bâton ». Je ne sais pas toujours qui se trompe, la voix ou l'oreille, mais je sais quels mots réécouter en premier.

Une fois, Whisper entend chez Gemini un « Moi, » qui n'est pas dans le texte. C'est exactement ce qu'on veut attraper avant de publier, et c'est facile à automatiser.

## Et pour le jeu entier ?

Une scène ne coûte rien. La vraie question est celle du jeu complet. J'ai compté, dans les fichiers du jeu, toutes les phrases dites par un personnage, narration comprise :

| | Répliques | Caractères en français | Caractères en anglais |
| --- | ---: | ---: | ---: |
| Épisode 1 | 1 094 | 77 016 | 74 464 |
| Épisode 2 | 896 | 57 141 | 54 265 |
| Épisode 3 | 797 | 47 164 | 45 852 |
| Épisode 4 | 741 | 45 377 | 44 251 |
| Épisode 5 | 712 | 48 560 | 47 456 |
| Épisode 6 | 674 | 39 449 | 37 459 |
| Épisode 7 | 741 | 47 461 | 45 118 |
| Épisode 8 | 514 | 32 543 | 31 250 |

Au total, **775 000 caractères**, soit environ 13 h 30 de voix au rythme de la scène. Voici le prix d'une seule prise de chaque réplique, dans les deux langues :

| Service | Prix public | Le jeu entier |
| --- | --- | ---: |
| [ElevenLabs v4](https://elevenlabs.io/pricing/api) | 0,08 $ pour 1 000 caractères | environ 62 $ |
| ElevenLabs v4 Turbo | 0,04 $ pour 1 000 caractères | environ 31 $ |
| [Gemini 3.8 Flash TTS](https://aistudio.google.com/docs/pricing) | 0,0045 $ pour 10 s | environ 22 $ |
| [Google Chirp 3 HD](https://cloud.google.com/text-to-speech/pricing) | 30 $ le million, le premier million du mois est gratuit | 0 $ |
| [Voxtral Mini TTS 3.1](https://docs.mistral.ai/inference/pricing) (Mistral) | 13 $ le million | environ 10 $ |

*Prix lus le 26 décembre 2026, hors taxes et hors abonnement. Celui de Gemini est le tarif valable depuis le 1er janvier 2027 : il a doublé ce jour-là. Je n'ai essayé que v4 et Gemini 3.8 Flash. La page de Mistral ne dit pas si Voxtral 3.1 parle français.*

Avec trois prises par réplique, le plus cher arrive autour de 190 $. Pour un doublage en deux langues, c'est très peu. Pour un jeu gratuit, qui ne rapporte rien, c'est déjà une dépense que je n'ai pas envie de faire juste pour ajouter des voix.

Et l'argent n'est pas le seul coût :

- **Les oreilles.** Pour valider une seule prise, il faut écouter 13 h 30. Avec trois prises, on passe à une quarantaine d'heures, avant la moindre correction.
- **Le poids.** Au débit de mes fichiers, l'épisode 1 pèserait environ 84 Mo de voix, pour une seule langue. Toutes ses images en font 2,8, au format AVIF. On peut compresser davantage, et charger réplique par réplique, mais l'ordre de grandeur change.
- **La régularité.** Odilon dit à lui seul la moitié du texte. Sa voix doit rester la même sur des centaines de demandes séparées.
- **Le texte se fige.** Aujourd'hui, je corrige une blague en changeant une ligne. Avec des voix, chaque correction demande une nouvelle prise, par langue.

## Quel service choisir

Pour les voix libres à faire tourner chez soi, et pour celles qu'on a le droit de publier, j'avais déjà fait le tour dans [l'article sur les vidéos narrées](/fr/videos-narrees-sans-fichier-video-canvas-javascript/). Pour un jeu avec des personnages, je regarderais surtout ceci :

- **ElevenLabs** pour le jeu d'acteur. Le modèle v4 accepte des indications comme `[whispering]` dans le texte, et sait générer un dialogue à plusieurs voix. L'offre gratuite n'autorise pas l'usage commercial, et [demande de citer « elevenlabs.io » dans le titre](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform.md). Le premier abonnement est à 6 $ par mois. À savoir : un son créé hors abonnement ne devient pas commercial si vous vous abonnez ensuite.
- **Gemini** pour le prix et l'essai gratuit. Une demande accepte [deux voix au maximum](https://aistudio.google.com/docs/speech-generation), donc ma scène à cinq personnages doit être découpée. Chaque son porte un filigrane inaudible, SynthID.
- **Qwen3-TTS** (licence Apache 2.0) si vous voulez tout garder chez vous. Il parle français, mais je ne l'ai pas testé ici.

Méfiez-vous des vieux comparatifs, car ce marché bouge vite. [OpenAI a arrêté](https://developers.openai.com/api/docs/deprecations) tts-1 et gpt-4o-mini-tts le 6 janvier, et [Hume a fermé](https://hume.ai/blog/octave-the-first-text-to-speech-model-that-understands-what-its-saying) l'API d'Octave en novembre. Si votre jeu génère ses voix à la volée, cette date devient votre problème. Des fichiers déjà enregistrés, eux, ne s'arrêtent pas.

Pour la qualité, le [classement d'Artificial Analysis](https://artificialanalysis.ai/text-to-speech/leaderboard) mettait fin décembre cinq modèles presque à égalité en tête, dont les deux Eleven v4, avec Gemini 3.8 Flash en onzième place. Il porte sur l'anglais. Je n'ai trouvé **aucun classement indépendant pour le français**, d'où l'intérêt d'écouter vous-même.

## Et la musique ?

La valse du jeu est du code. Huit accords, une mélodie de clarinette, une boucle de 24 temps qui dure onze secondes. Elle ne pèse presque rien, et surtout elle s'adapte : la même valse passe d'un instrument à l'autre selon l'endroit. À l'auberge, on entend la harpe. À la mairie, le basson.

[Flow Music](https://www.flowmusic.app/pricing), l'outil de Google, sait partir d'une mélodie qu'on lui donne. J'ai fait deux essais. Pour « notre mélodie », j'ai donné le fichier d'origine et demandé une valse sur le même air. Pour l'« autre valse », j'ai simplement demandé une valse. Pour que la boucle ne s'entende pas, la page coupe le fichier à exactement six tours de la valse, soit 65,45 secondes à 132 temps par minute. En échange, c'est un bloc : on ne peut plus retirer la clarinette quand on entre à l'auberge.

Mon avis après écoute : la valse créée de zéro est un peu trop riche pour une musique de fond. Et celle refaite sur notre mélodie n'apporte rien de vraiment différent, à part 0,9 Mo à charger. Pour la musique, je garde donc le code.

| Service | Prix | Pour un petit jeu |
| --- | --- | --- |
| [Flow Music](https://www.flowmusic.app/pricing) | gratuit avec des crédits par jour, puis dès 8 $ par mois | accepte votre mélodie ; la page des prix ne parle pas clairement d'usage commercial |
| [Lyria 4, par l'API](https://aistudio.google.com/docs/pricing) | 0,10 $ le morceau | le moins cher à l'unité |
| [ElevenLabs Music](https://elevenlabs.io/music-terms) | dès 6 $ par mois | les conditions définissent le « jeu indépendant » et l'autorisent, sous un seuil de revenus |
| [Suno](https://suno.com/pricing) | dès 10 $ par mois | droits commerciaux sur les offres payantes, 20 téléchargements par mois sur la première |
| [Stable Audio 3](https://stability.ai/license), petits modèles | gratuit chez vous sous 1 M$ de revenus | entraîné sur des sons sous licence |
| [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) | gratuit, licence MIT | tourne chez vous, données d'entraînement non décrites |

Attention aux petites lignes. Chez [Mubert](https://mubert.com/render/pricing), seule l'offre la plus chère couvre les jeux. Chez [AIVA](https://www.aiva.ai/pricing), l'offre intermédiaire se limite aux réseaux sociaux.

Le droit, lui, n'est pas stabilisé. Le 31 juillet 2026, le [tribunal de Munich](https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php) a donné largement raison à la GEMA, la Sacem allemande, contre Suno. Le jugement vise Suno et pas ses utilisateurs, et il n'est pas définitif. Aux États-Unis, une musique obtenue avec un simple prompt [n'est pas protégée](https://newsroom.loc.gov/news/copyright-office-releases-part-2-of-artificial-intelligence-report/s/f3959c36-d616-498d-b8f9-67641fd18bab) par le droit d'auteur : n'importe qui peut la reprendre. Partir de sa propre mélodie donne donc au moins un argument juridique.

## Qui s'en sert, et comment c'est reçu

**Arc Raiders** est le cas à connaître. Embark avait payé des comédiens pour utiliser leur voix en synthèse. Le jeu a été un énorme succès, et les voix ont quand même été critiquées, au point que le studio en a réenregistré une partie avec des humains. Son patron a [résumé l'affaire ainsi](https://www.engadget.com/gaming/arc-raiders-replaced-some-of-its-ai-generated-voice-lines-with-professional-actors-184915627.html) : « A real professional actor is better than AI ». Un vrai comédien, c'est mieux.

**Stellaris** est passé plus facilement. L'IA y donne sa voix à… une IA, plus un conseiller, et les comédiens d'origine [touchent des royalties](https://www.gamingonlinux.com/2024/05/stellaris-devs-clarify-ethical-ai-use-in-the-stellaris-the-machine-age-dlc/) sur chaque réplique.

**EA Sports FC 27** a recréé la voix de John Motson, commentateur mort en 2023, [avec l'accord de sa famille](https://www.ggrecon.com/articles/ea-fc-27-john-motson-ai-commentary/), qui est payée. L'accueil est partagé.

**En France**, le sujet est plus tendu. Des jeux sont sortis [sans doublage français](https://www.jeuxonline.info/actualite/65797/doublage-francais-absent-plusieurs-jeux-microsoft-ea-suite-clauses-liees-ia), parce que des comédiens refusaient des clauses sur l'IA. En janvier 2026, huit doubleurs ont [mis en demeure](https://www.france24.com/fr/info-en-continu/20260203-clonage-de-voix-deux-soci%C3%A9t%C3%A9s-d-ia-dans-le-viseur-de-huit-doubleurs-fran%C3%A7ais) deux sociétés pour des voix clonées.

Et quelques chiffres :

- Dans l'[enquête de la GDC](https://gdconf.com/state-of-the-game-industry-november-2026/) de novembre 2026, 55 % des professionnels du jeu jugent l'effet de l'IA générative négatif, et 40 % s'en servent dans leur travail.
- [Steam](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) demande de déclarer le contenu IA livré avec le jeu, et cite le son. L'aide au code ne l'intéresse pas.
- [Deezer](https://newsroom-deezer.com/2026/07/ai-music-exceeds-50-percent-daily-uploads-deezer/) reçoit environ 90 000 morceaux faits par IA chaque jour. Ils représentent 1 à 3 % des écoutes. Dans son test à l'aveugle, 97 % des gens ne savaient pas tous les distinguer.

**Côté outils**, les plaintes se ressemblent. Sur le [forum de Google](https://discuss.ai.google.dev/t/gemini-3-8-tts-voice-consistency-issue/186103), des développeurs voient la voix de Gemini 3.8 changer au milieu d'un enregistrement, et l'équipe dit chercher. Sur [Trustpilot](https://www.trustpilot.com/review/elevenlabs.io), ElevenLabs a 2,7 sur 5, avec presque autant de cinq étoiles que d'une étoile, et des reproches sur les crédits et la facturation. [Suno](https://www.trustpilot.com/review/www.suno.ai) est à 1,6. Ces notes viennent de gens qui avaient envie d'écrire, donc à prendre comme une liste de choses à vérifier.

## Les marmonnements, l'autre piste

Les Sims parlent le simlish, et les personnages de Celeste gazouillent sur un synthétiseur. On comprend l'humeur, on lit le sens. C'est une vieille idée du jeu vidéo, et elle règle presque tous les problèmes de ma liste.

Le code de la page tient dans un fichier de 11 Ko. Chaque personnage est une ligne de réglages :

```js
m: { pitch: 88, range: 1.5, mouth: 0.86, speed: 0.84, drawl: 1.7, says: 'bmbrpvl' }, // le maire
p: { pitch: 146, range: 1.7, mouth: 1.05, speed: 1.36, crack: 0.16, says: 'tfpskzt' }, // le facteur
```

Le maire est grave, lent, et traîne sur les fins de mots. Le facteur est pressé et sa voix déraille. Les voyelles viennent du texte, une question monte, un point fait descendre. Il n'y a rien à télécharger, une correction ne coûte rien, et la langue importe peu. Écoutez la chèvre, elle est dans la liste aussi.

## Comment je l'ajouterais

Le jeu s'y prête bien, parce que chaque réplique a déjà une adresse. Dans le code, `'b:ordre.ouvert'` veut dire : Barnabé dit la phrase `ordre.ouvert`. La phrase elle-même est dans un fichier par langue. Il suffirait donc de :

1. ranger chaque son sous le même nom, par exemple `fr/ordre.ouvert.mp3` ;
2. le jouer s'il existe, sinon marmonner, sinon garder la bulle seule ;
3. garder une empreinte du texte, pour ne régénérer que les phrases qui ont changé ;
4. faire relire chaque son par Whisper, et n'écouter en premier que les suspects ;
5. laisser un réglage pour couper les voix, et dire clairement qu'elles sont synthétiques.

La page d'écoute ci-dessus fait déjà le plus amusant : la bouche des personnages s'ouvre selon le volume du son.

## Ce que j'en retiens

- **Pour les voix, ElevenLabs est ma préférée.** C'est top. Mais je n'ai pas envie de payer pour faire parler les personnages d'un jeu gratuit.
- **Gemini est une très bonne alternative**, pour environ un tiers du prix.
- **Pour la musique, le code suffit.** Les valses générées n'apportaient rien de plus au jeu.
- **Oui, c'est facile.** Une scène jouée par cinq voix, dans une page web, c'est à la portée d'un projet du soir.
- **Un acteur reste un acteur.** Pour un jeu vendu, je ferais comme Embark a fini par faire. Pour un projet gratuit, une voix synthétique bien annoncée me paraît honnête.
- **Le plus petit outil n'est pas ridicule.** Les marmonnements gagnent sur presque tout, sauf l'émotion d'une vraie phrase.

Alors, à vous. Quelle version choisiriez-vous pour le jeu : la prise 1, la prise 2, Gemini, les marmonnements, ou le silence ? Et quelle valse ? Dites-le-moi en commentaire, c'est peut-être ce qui décidera de la suite.
