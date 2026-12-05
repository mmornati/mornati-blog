---
title: "L'IA écrit mes slides en quelques minutes. Corriger un mot ne devrait pas refaire tout le deck : Peitho"
categories:
- ai-coding-agents
tags:
- ai
- claude-code
- mcp
- slides
- presentations
- open-source
- golang
- software-engineering
date: '2026-12-06T07:00:00.000000+00:00'
draft: false
slug: peitho-slides-ecrites-avec-lia-corriger-un-mot-sans-tout-refaire
translationKey: peitho-release
cover: cover.jpg
showHero: true
description: "L'IA a rendu mes slides rapides, mais pendant un temps elle les a aussi rendues un peu moins les miennes. Des générateurs comme NotebookLM ou Gemini refaisaient une slide entière, voire tout le deck, pour changer une phrase. Passer à des decks HTML écrits avec un agent de code m'a rendu le contrôle, mais les petites corrections et les retours des collègues restaient cassés. Peitho, un outil open source, donne un identifiant stable à chaque élément d'un deck, recueille les commentaires sur le deck déployé, et laisse Claude Code ou Copilot corriger exactement ce qui a été pointé, via MCP."
summary: "Comment l'IA a changé ma façon de faire des slides, en trois étapes, et le mur que j'ai pris à la troisième. Les générateurs donnent un deck qui n'est plus le vôtre ; les decks HTML écrits avec un agent vous le rendent, jusqu'au jour où il faut corriger un mot ou lire le retour d'un collègue. Peitho (Πειθώ, la persuasion) est ma réponse open source : du Markdown en entrée, un seul fichier HTML en sortie, un identifiant stable sur chaque élément, la revue sur le deck déployé, et un agent de code qui lit les commentaires via MCP, corrige la source et répond à chaque fil. Le marché, la construction de l'outil, les concurrents et les limites."
keyfigure: 'Un commentaire, un élément, une correction'
projects:
- peitho
- graft
- ichnos
---

Je donne quelques talks par an, et je prépare beaucoup plus de decks que ça : pour des clients, pour des collègues, pour des meetups. En deux ans, ma façon de les faire a complètement changé, trois fois. L'IA a rendu chaque version plus rapide. Mais un problème m'a suivi à travers les trois, et il s'est aggravé à chaque fois : **changer un petit détail, et savoir ce que les autres en pensent.**

Cet article raconte ces trois étapes, ce que j'ai trouvé en regardant si j'étais le seul dans ce cas, et l'outil que j'ai construit pour régler ça : **[Peitho](https://github.com/mmornati/peitho)**, aujourd'hui en [v1.1](https://github.com/mmornati/peitho/releases/tag/v1.1.0), avec un [site](https://mmornati.github.io/peitho/), une [documentation](https://mmornati.github.io/peitho/docs/) et une vidéo commentée.

## 1. Trois façons de faire mes slides

### Étape 1 : Google Slides, à la main

Pendant des années, mes decks étaient des Google Slides. J'avais tout le contrôle, et c'était facile à partager : les collègues ouvraient le lien, laissaient un commentaire sur une boîte, je corrigeais. La partie collaboration était même très bonne.

Le coût, c'était le temps. L'essentiel du travail n'était pas le contenu, c'était la mise en page : aligner des boîtes, réparer les polices après un copier-coller, refaire le même schéma pour la cinquième fois.

### Étape 2 : les générateurs IA

Puis les générateurs sont arrivés. [Gemini Canvas](https://workspaceupdates.googleblog.com/2025/10/generate-presentations-in-gemini-app.html) construit un deck à partir d'un prompt ou d'un document et l'exporte vers Google Slides (octobre 2025). [NotebookLM](https://support.google.com/notebooklm/answer/16757456) transforme vos sources en présentation. Gamma, Beautiful.ai, Copilot dans PowerPoint : tous font du « prompt en entrée, deck en sortie ». Et le premier jet impressionne, à chaque fois.

Le problème commence au deuxième jet. Le deck vous plaît, vous voulez juste affiner une phrase sur la slide 4. Vous demandez. Et l'IA vous rend une nouvelle slide 4, avec votre phrase changée, mais aussi un autre titre, une autre image, une puce qui a disparu. Avec NotebookLM, c'est encore plus visible : depuis février 2026, on peut [écrire une demande par slide](https://9to5google.com/2026/02/20/notebooklm-slide-prompts), mais on clique ensuite sur « Generate revised deck », et **c'est tout le deck qui est régénéré**. Pas d'édition manuelle : pour corriger une faute de frappe, il faut [repasser par l'IA](https://www.androidauthority.com/notebooklm-slide-deck-editing-3641895). Et l'export PowerPoint donne des [slides qui sont des images](https://getalai.com/blog/how-to-edit-notebooklm-slides) : impossible d'y corriger le texte non plus.

Chaque petite modification voulait donc dire relire tout le deck, vérifier ce qui avait bougé ailleurs, et décider d'accepter la nouvelle version ou de garder l'ancienne. C'était frustrant d'une façon difficile à expliquer tant qu'on ne l'a pas vécu : **ce n'était plus notre présentation. C'était la présentation de l'IA**, et nous, on la relisait.

### Étape 3 : des decks HTML, écrits avec un agent de code

Avec Claude Code, l'app Copilot ou Codex, une bonne partie de mon travail se passe au même endroit, et l'envie de ne plus changer d'outil, même pour une présentation, est forte. Mais la raison la plus importante est ailleurs : **le contenu de mes slides est souvent déjà là.** Le code que je veux montrer, les données, les chiffres, la connexion aux services avec lesquels je travaille : l'agent peut tout lire. Pour construire un deck à partir de cette matière, il fait mieux le travail là que n'importe où ailleurs.

Ce qui ne marchait pas, c'était la dernière étape. Quand l'agent poussait ce contenu dans un outil standard comme Google Slides, le résultat était moyen : des mises en page génériques, du texte qui déborde, un deck qu'il fallait de toute façon reprendre à la main. J'ai donc demandé autre chose : des **decks HTML d'une seule page**. Un fichier, des slides en HTML et CSS, un peu de JavaScript pour le clavier, la vue d'ensemble et les notes. Faciles à faire, légers, et faciles à partager : un lien ou un fichier, rien à installer. Mon dernier talk, sur l'IA dans le sport, a été fait comme ça.

C'est là que l'IA marche vraiment pour les slides, et je crois que la raison compte : **la sortie est entièrement sous contrôle.** L'agent ne pilote pas un éditeur visuel à travers une API, il écrit du texte que je peux lire, comparer, versionner dans git et modifier moi-même. Le thème est un fichier CSS. La structure est visible. Si une phrase ne me plaît pas, j'ouvre le fichier et je la change. Le deck était redevenu le mien, et il était fait plus vite que jamais.

### Et puis le mur

Jusqu'au moment où le deck devait changer.

Pour une petite correction, je devais encore revenir vers l'agent et **décrire avec des mots** l'élément visé : « la deuxième puce sur la slide de la fréquence cardiaque, pas le titre, celle sous le graphique ». L'agent la trouvait parfois, changeait parfois la voisine, réécrivait parfois plus que demandé. Mieux qu'à l'étape 2, mais le même problème, en plus petit.

Et la collaboration de l'étape 1 avait complètement disparu. Un collègue qui voulait donner son avis n'avait nulle part où le mettre : des captures d'écran dans Slack avec un cercle rouge, un message « slide 12, le chiffre a l'air faux », un mail avec cinq points que je devais transformer en prompts. Ensuite, il fallait envoyer un nouveau fichier, et c'était à eux de chercher ce qui avait changé.

C'est la même forme que celle que j'ai décrite pour le code avec [Graft](/fr/pas-besoin-de-scion-graft-relecture-des-pull-requests-dagents/) et [Ichnos](/fr/ichnos-le-code-ne-coute-plus-rien-la-ci-si/) : **une fois que l'agent rend l'écriture rapide, la partie lente, c'est tout ce qui vient après.** Pour les slides, ce sont les modifications précises et les retours des autres.

## 2. Est-ce que c'est juste moi ?

Avant d'écrire une ligne de code, je voulais savoir si c'était mon problème ou celui de tout le monde. La réponse courte : tout le monde accélère la création, presque personne ne travaille sur ce qui vient après.

**Le marché du « prompt → deck » explose.** Gamma a dépassé 100 M$ de revenus annuels en étant rentable, et a [levé à une valorisation de 2,1 Md$](https://siliconangle.com/2025/11/10/ai-powered-visual-presentation-platform-gamma-raises-68m-2-1b-valuation/) en novembre 2025. Beautiful.ai a [levé 45 M$](https://www.beautiful.ai/blog/beautiful-ai-launches-context-aware-ai-workflow-and-secures-45m-investment-from-general-catalyst-to-accelerate-global-growth) en mars 2026. Google Slides [génère maintenant des decks natifs avec Gemini](https://workspaceupdates.googleblog.com/2026/06/create-fully-native-and-editable-presentations-with-Gemini-in-Google-Slides.html), Anthropic a lancé [Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) en avril. Tout le monde n'a pas tenu : Tome a fermé son produit de slides en avril 2025.

**Les slides en code ont aussi rattrapé les agents.** [Slidev](https://sli.dev/guide/work-with-ai), près de 50 000 étoiles sur GitHub, propose maintenant des agent skills officiels et son propre serveur MCP. reveal.js et Marp restent très actifs. « Un agent peut écrire mes slides » n'est donc plus une fonctionnalité. C'est le minimum.

**La douleur que je décris est documentée.** Une étude utilisateurs de juin 2026, [ECHO](https://arxiv.org/pdf/2606.09851), liste exactement les problèmes des étapes 2 et 3 : l'édition ne fonctionne qu'au niveau d'une slide entière, donc une petite demande régénère du contenu que l'utilisateur avait déjà validé ; un seul changement inattendu fait perdre confiance dans toute la slide ; et décrire la cible avec des mots (« la boîte bleue sous le graphique ») tombe souvent sur le mauvais élément. Un article de septembre, [ReDeck](https://arxiv.org/pdf/2609.00194), propose de découper les révisions en petites modifications atomiques, vérifiées sur le rendu.

**Et le coût est réel.** Le Social Media Lab de Stanford et BetterUp ont donné un nom au phénomène : le [« workslop »](https://www.axios.com/2025/09/24/ai-workslop-workplace-efficiency-study), du travail généré par l'IA qui a l'air bien fait mais qui reporte le vrai effort sur celui qui le reçoit. Les présentations générées par IA en font explicitement partie. 40 % des 1 150 salariés interrogés en avaient reçu le mois précédent, et chaque cas leur coûtait environ deux heures.

Le trou est donc clair. Les outils se battent sur le premier jet. La boucle qui suit, **un retour sur un élément précis, une correction ciblée, une nouvelle version visible par tous**, se fait encore surtout à la main.

## 3. Peitho

### D'abord, le nom (oui, encore du grec)

Après [Horae](/fr/projects/horae/), [Angelia](/fr/projects/angelia/), [Paeon](/fr/paeon-un-collegue-d-astreinte-pour-mon-serveur-maison/) et [Ichnos](/fr/ichnos-le-code-ne-coute-plus-rien-la-ci-si/), vous connaissez la chanson.

**Peitho** (Πειθώ) est la déesse grecque de la **persuasion**, de la parole qui convainc. Elle accompagne souvent Aphrodite, et les orateurs l'invoquaient avant de prendre la parole. Son nom vient du verbe *peithein*, persuader. Aristote n'en a pas fait une déesse, mais sa *Rhétorique* lui a donné trois outils : l'**ethos** (la crédibilité de l'orateur), le **pathos** (l'émotion du public) et le **logos** (la logique de l'argument).

C'est à ça que sert un deck. Et c'est pour ça que le deck de démo du dépôt parle d'elle.

### Le besoin, écrit avant le code

J'ai commencé par un message à Claude : je fais de plus en plus de slides en JavaScript, les commenter ou corriger un texte m'oblige à reprendre mon prompt, et quand les retours viennent de quelqu'un d'autre, la collaboration est cassée. Est-ce qu'un outil open source fait déjà ça ? Faisons la recherche marché et finalisons le besoin ensemble avant de coder.

Quelques échanges plus tard, les décisions étaient prises :

- **Format : Markdown.** Structuré, lisible, facile à modifier pour un agent, et on peut quand même le construire en un seul fichier HTML.
- **Beaucoup de monde, pas seulement moi** : un accès par SSO (OpenID Connect, SAML, Google Workspace).
- **La correction se fait quand quelqu'un la demande.** Les collègues relisent, puis quelqu'un dit « corrige la prés 123 » dans Claude Code ou Copilot. Si c'est moi, je demande dans la même session et je garde le contexte ; si c'est quelqu'un d'autre, l'agent travaille à partir des seuls commentaires. Les modifications faites à la main restent tracées, pour que l'agent puisse les suivre. Le flux est celui de Google Slides, avec un agent au bout.
- **Langage : Go**, pour un seul binaire. **Licence : Apache 2.0.**
- **Des design systems**, pour que chacun puisse ajouter sa patte et la choisir en une ligne.

Un petit échange que j'aime bien : le premier plan proposait de passer une semaine à tester deux frameworks open source existants. J'ai demandé pourquoi, puisque ça ne collait pas à ce qu'on construisait. On l'a abandonné. Connaître le marché est utile ; en copier la forme, beaucoup moins.

### Comment ça marche

```mermaid
flowchart LR
  A["slides.md<br/>(Markdown, dans git)"] -->|peitho build| B["index.html<br/>un fichier, ids stables"]
  B -->|peitho publish| C["Serveur de revue<br/>version N"]
  C --> D["Collègues<br/>commentent, éditent le texte"]
  D --> E["Agent via MCP<br/>get_feedback"]
  E -->|corrige le Markdown| A
  E -->|répond, résout| C
```

**Du Markdown en entrée, un seul fichier HTML en sortie.** Un deck, c'est un `slides.md` : des slides séparées par `---`, les layouts et les notes dans des commentaires HTML, pour que le fichier reste lisible. `peitho build` produit un seul fichier HTML autonome : CSS, JavaScript et images inclus, il marche hors ligne, s'ouvre dans n'importe quel navigateur et s'imprime en PDF.

**Un identifiant stable sur chaque élément.** C'est le cœur de tout, et la réponse directe aux étapes 2 et 3. Chaque bloc de chaque slide reçoit un `data-sid`, par exemple `results.p2` pour le deuxième paragraphe de la slide `results`. Un commentaire ne *décrit* pas un élément, il **le pointe**. L'agent n'a pas à deviner de quelle puce vous parliez, et il n'a aucune raison de toucher aux autres.

**La revue sur le deck déployé.** `peitho serve` lance le serveur de revue, `peitho publish` envoie une nouvelle version. Les relecteurs ouvrent le lien, appuient sur **C**, cliquent sur n'importe quel élément, et laissent un commentaire ou corrigent directement le texte. Ils voient qui d'autre est sur le deck et sur quelle slide, comme dans Google Slides.

![Une relectrice commente un seul élément de la slide : un gros « 3 » tout seul ne dit rien](/images/peitho-slides-as-code-review-loop-for-coding-agents/review-live.jpg)

**L'agent ferme la boucle via MCP.** Peitho est aussi un serveur MCP. Dans Claude Code (ou Copilot, ou Codex), vous dites « fix deck 1 » ou « corrige la prés 1 ». L'agent appelle `get_feedback`, qui renvoie les commentaires ouverts et les modifications en attente, groupés par slide, avec le Markdown de chaque slide. Il change la source, publie la version 2, et répond à chaque fil avec ce qu'il a fait : `resolve_comment` quand c'est réglé, `reply_comment` pour poser une question quand un commentaire n'est pas clair.

![Version 2 : l'agent a appliqué le commentaire et répondu dans le fil](/images/peitho-slides-as-code-review-loop-for-coding-agents/review-v2.jpg)

**On voit exactement ce qui a changé.** C'est la partie qui referme la frustration de l'étape 2. Chaque version est gardée, et la vue des changements en compare deux : les slides côte à côte avec les changements entourés, un diff par mots, un diff du Markdown, et les retours liés à chaque changement. Pour ce que le texte ne montre pas, un thème ou un style, une **superposition** pose le nouveau rendu sur l'ancien (différence, fondu, balayage). Si l'agent a touché quelque chose que personne n'a demandé, ça se voit en quelques secondes.

![Diff texte entre deux versions, avec les retours de revue qui expliquent chaque changement](/images/peitho-slides-as-code-review-loop-for-coding-agents/diff-text.jpg)

![Superposition : la version 2 à gauche de la ligne, la version 3 (thème sombre) à droite](/images/peitho-slides-as-code-review-loop-for-coding-agents/diff-overlay.jpg)

**Des design systems, en une ligne.** Le Markdown ne contient jamais de styles. `theme: agora` (business, sobre), `nyx` (talks techniques, sombre, monospace) ou `fresco` (keynotes, titres serif, grandes images). Ajoutez votre marque avec `brand:` (couleurs, police, logo), ou écrivez votre propre thème avec des design tokens qui `extends:` un thème intégré. `peitho themes preview` montre le même deck dans chaque thème.

**Pensé pour les agents dès le départ.** `peitho new` écrit un `AGENTS.md` à côté du deck, il y a un skill Claude Code, `peitho lint --json` signale ce qui rend un deck difficile à relire (couleurs en dur, slides trop denses, images manquantes), et un deck Slidev existant se construit tel quel.

**Et pour une équipe :** SSO avec OpenID Connect, SAML 2.0 ou GitHub, des rôles par deck (lecteur, commentateur, éditeur, propriétaire), OAuth sur le serveur MCP avec le même SSO, des webhooks Slack ou Google Chat, des résumés par email, une image Docker et un stockage PostgreSQL.

### Comment il a été construit

Peitho a été écrit avec Claude Code, par petites versions. Chacune devait être utilisable seule, et je les ai toutes essayées moi-même avant d'aller plus loin :

| Version | Ce qu'elle a ajouté |
|---|---|
| v0.1 | le format Markdown, le HTML en un seul fichier, trois thèmes, la CLI et le linter |
| v0.2 | le serveur de revue, le widget de revue et la boucle de correction MCP. La première chose que j'ai faite : jouer toute la boucle en utilisateur, un commentaire, « corrige la prés », la version 2 |
| v0.3 | le SSO OpenID Connect, les rôles par deck, OAuth sur le serveur MCP, Docker, PostgreSQL, les webhooks |
| v1.0 | les diffs entre versions et la superposition au pixel, la lecture des decks Slidev, SAML, les résumés par email, la revue en direct, et une promesse de stabilité sur le format, les ids, la CLI, l'API et les outils MCP |
| v1.1 | la connexion avec GitHub, et une revue complète des droits d'accès |

Aujourd'hui, ça représente environ **15 000 lignes de Go**, dont 4 500 de tests. La CI fait tourner le lint, les tests unitaires sous Linux, macOS et Windows, du fuzzing sur le parseur, `govulncheck`, CodeQL, et des tests end-to-end Playwright dans Chromium, Firefox et WebKit.

Ce que le tableau ne montre pas, c'est la partie qui a le plus compté : **les moments où j'ai dû intervenir.** La première pull request est revenue rouge, avec des alertes de sécurité, parce que l'agent avait utilisé des versions de Go et de bibliothèques qui n'étaient pas les dernières. Ensuite, une alerte CodeQL est apparue sur GitHub, et j'ai demandé de l'analyser et de la corriger. Le tag 1.0 a été créé avant que sa pull request soit fusionnée, et je l'ai fait supprimer puis refaire. Et avant de dire que c'était fini, j'ai demandé une revue complète des droits d'accès : un utilisateur sans accès à un deck ne doit même pas savoir qu'il existe (le même `404` qu'un deck absent, comme le fait GitHub), et un agent lancé avec les outils MCP de quelqu'un qui ne peut pas éditer un deck ne doit pas pouvoir le modifier. Cette revue a trouvé de vrais problèmes : un compte retiré des domaines autorisés gardait ses jetons jusqu'à leur expiration, et le flux de revue en direct ne s'arrêtait pas quand un deck n'était plus partagé. Les deux sont corrigés en 1.1, avec des tests qui appellent chaque route et chaque outil MCP avec chaque rôle.

L'agent écrit le code. Décider ce que veut dire « fini », et ce que veut dire « sûr », reste mon travail.

### La vidéo

Comme pour [Ichnos](/fr/ichnos-le-code-ne-coute-plus-rien-la-ci-si/), la vidéo n'est pas un fichier vidéo : chaque image est dessinée en JavaScript sur un canvas, sur une voix de synthèse ([comment c'est fait](/fr/videos-narrees-sans-fichier-video-canvas-javascript/)). Elle parcourt toute la boucle : l'écriture du deck, la revue, « fix deck 1 », la nouvelle version pour tout le monde, et la notification.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://mmornati.github.io/peitho/video/?embed=1" title="Peitho, explained" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#2a201c"></iframe>
</div>

*Appuyez sur Play (avec le son). [Ouvrez-la sur sa propre page](https://mmornati.github.io/peitho/video/). En anglais uniquement.*

## 4. Un regard honnête

### D'autres ont eu la même idée

Quand la recherche est revenue, j'ai été un peu surpris : le schéma « commenter un élément, l'agent corrige, l'agent répond » se répand vite, et Peitho n'est pas seul.

| Projet | Ce qu'il fait | La différence que je vois |
|---|---|---|
| [Decks](https://github.com/paulmil11/decks) | des decks HTML avec leur propre historique git ; on commente sous une slide, Claude Code ou Codex la modifie et répond | le plus proche dans l'esprit ; tourne en local, commentaires par slide |
| [deckmark](https://github.com/sowenzhang/deckmark) | on clique sur n'importe quel élément, le commentaire capture son sélecteur ; l'agent lit les annotations via MCP et modifie le Markdown | très proche dans le concept, très jeune |
| [Maple](https://mcpservers.org/servers/maple-kit/maple) | des commentaires sur des previews déployées d'applications web, lisibles et résolubles par des agents via MCP | pas pour les slides, même boucle |
| Slidev | des agent skills et un serveur MCP pour écrire et modifier des decks | l'écriture, pas la revue |

Là où Peitho essaie d'aller plus loin : un **serveur partagé** avec SSO et rôles, pour que les relecteurs n'aient rien à installer ; des **versions** avec diffs texte, Markdown et au pixel ; des **identifiants stables** dans le format lui-même ; et une promesse de stabilité pour la 1.x. Je me base sur ce que ces projets décrivent, pas sur de longs tests de chacun. Si vous utilisez l'un d'eux, je serais curieux de savoir comment ils se comparent.

J'y vois plutôt un bon signe. Quand plusieurs personnes construisent la même chose au même moment sans se connaître, c'est en général que le besoin est réel.

### Les limites

- **Un projet jeune.** Peitho a ses tests et sa CI, mais pas encore d'utilisateur à part moi. La promesse 1.x est une promesse, pas un historique.
- **Il faut un serveur pour collaborer.** Le fichier HTML marche seul, mais la revue a besoin de `peitho serve` quelque part où vos collègues peuvent y accéder (Docker, Compose avec HTTPS, un guide Coolify dans la doc).
- **Seul le texte s'édite en direct.** Les relecteurs peuvent commenter n'importe quoi, mais les modifications directes ne concernent que le texte : pas de déplacement d'image ni de changement de layout dans le navigateur. Ça passe par un commentaire et l'agent.
- **En direct, mais pas en co-édition.** On voit les autres et leurs commentaires en temps réel, pas leur frappe. C'est un outil de revue, pas Google Slides.
- **L'agent a toujours besoin d'un lecteur.** Les diffs rendent la vérification rapide, mais quelqu'un doit vérifier.

## 5. L'essayer

```sh
go install github.com/mmornati/peitho/cmd/peitho@latest

peitho new my-talk --theme agora      # un deck de départ qui montre chaque layout
peitho build my-talk/slides.md        # -> my-talk/dist/index.html

peitho serve                          # serveur de revue sur http://127.0.0.1:8790
peitho publish my-talk/slides.md      # version 1, affiche l'URL de revue
claude mcp add --transport http peitho http://127.0.0.1:8790/mcp
```

Ouvrez le lien, appuyez sur **C**, laissez un commentaire sur un élément. Puis, dans Claude Code : **« corrige la prés 1 »**. Pour voir toute la boucle sur un deck prêt, publiez la démo de [`examples/demo`](https://github.com/mmornati/peitho/tree/main/examples/demo) (en français, d'ailleurs). Tout le reste est sur le [site](https://mmornati.github.io/peitho/) et dans la [documentation](https://mmornati.github.io/peitho/docs/).

À l'étape 2, l'IA a rendu mes slides rapides, et me les a prises. L'étape 3 me les a rendues. Avec Peitho, j'essaie de les garder miennes *et* de laisser entrer les autres : l'agent fait le travail, mais seulement sur ce que quelqu'un a pointé, et chaque changement reste visible.
