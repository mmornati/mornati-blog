---
title: "Mon année 2026 en chiffres : de Cursor aux équipes d'agents"
categories:
- ai-coding-agents
tags:
- ai
- open-source
- home-assistant
- openrouter
- claude
- blogging
- retrospective
date: '2026-12-25T09:00:00+01:00'
draft: false
slug: mon-annee-2026-en-chiffres-de-cursor-aux-equipes-dagents
translationKey: year-in-review-2026
cover: cover.jpg
showHero: true
description: "Il y a un an, pendant les vacances de Noël, je codais avec Cursor un jeu pour aider mon fils à apprendre Python. Un an plus tard, je pilote des équipes d'agents. Ce qui s'est passé entre les deux, avec les vrais chiffres : GitHub, l'intégration Hitachi pour Home Assistant, 4,1 milliards de tokens sur OpenRouter, les projets et le blog."
summary: "De 1 124 à 10 161 contributions GitHub sur mes projets perso, de 4 à 88 articles, 4,1 milliards de tokens sur OpenRouter pour 341 dollars. Le bilan d'une année passée à apprendre à travailler avec des agents, y compris les chiffres qui restent petits."
keyfigure: "10 161 contributions, 88 articles, 4,1 milliards de tokens"
---

Joyeux Noël !

Il y a un an, pendant ces mêmes vacances, j'étais en train de coder un jeu. Mon fils commençait Python à l'école, et je voulais l'aider avec quelque chose de plus amusant que des exercices. C'était l'excuse officielle. L'autre raison, c'est que je voulais aller plus loin avec le code agentique : jusque-là, l'IA m'aidait surtout à compléter et à comprendre du code.

Je suis allé chercher ce qui s'est passé depuis dans mes commits, mes factures et mes statistiques. Tous les chiffres sont arrêtés au 24 décembre 2026.

## L'année en un tableau

| | 2025 | 2026 |
|---|---:|---:|
| Contributions GitHub, projets perso | 1 124 | **10 161** |
| Contributions GitHub, travail | 803 | **2 617** |
| Pull requests ouvertes (perso) | 161 | **2 995** |
| Issues ouvertes (perso) | 215 | **948** |
| Articles sur ce blog | 4 | **88**, avec celui-ci |

{{< chart >}}
type: 'bar',
data: {
  labels: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
  datasets: [
    { label: "Projets perso", data: [337, 325, 67, 51, 792, 92, 100, 973, 885, 1924, 3102, 1513], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 },
    { label: "Travail", data: [8, 135, 50, 64, 595, 387, 323, 69, 252, 206, 154, 374], backgroundColor: '#e8590c', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { stacked: true, beginAtZero: true, title: { display: true, text: "Contributions par mois" } }, x: { stacked: true, grid: { display: false } } },
  plugins: { legend: { display: true, position: 'bottom' } }
}
{{< /chart >}}

L'année n'a pas été régulière. Côté perso, à part un gros mois de mai, il ne se passe presque rien de mars à juillet. En orange, on voit pourquoi : de mai à juillet, c'était une grosse période au travail. En juin et en juillet, j'y ai même fait trois à quatre fois plus de contributions que sur mes projets. Ce que j'y ai fait, c'est une autre histoire.

Tous les autres chiffres GitHub de ce post concernent mes projets perso. Les trois derniers mois y font à eux seuls 64 % du total. La plus longue série va du 15 septembre au 13 décembre : 90 jours d'affilée avec au moins une contribution. Et plus de 40 % des contributions tombent un samedi ou un dimanche, parce que tout ça se passe sur mon temps personnel.

Il faut lire ces nombres pour ce qu'ils sont. Je n'ai pas travaillé neuf fois plus. Une grande partie des commits et des pull requests de mes projets a été écrite par des agents, sous mon compte. Le graphique montre surtout le moment où ma façon de travailler a changé.

## Ça a commencé avant Noël, avec une pompe à chaleur

Je me souvenais du jeu comme du début. Mes commits racontent autre chose.

[home-assistant-csnet-home](https://github.com/mmornati/home-assistant-csnet-home) est l'intégration Home Assistant qui pilote ma pompe à chaleur Hitachi. Je l'ai créée le 31 décembre 2024. Jusqu'à la mi-octobre 2025, elle avançait doucement : 61 commits en neuf mois et demi. Puis, du 19 octobre à la fin de l'année, 109.

C'est l'IA qui a fait la différence. Hitachi ne documente pas son API. Il fallait comprendre ce que voulait dire chaque champ renvoyé par la pompe à chaleur, et c'est exactement ce que Claude m'a aidé à faire, en lisant le JavaScript du site ([je l'ai raconté ici](/fr/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration/)). La première trace d'un agent dans ce dépôt est celle de Copilot, le 20 octobre 2025. Cursor apparaît neuf jours plus tard, dans un commit intitulé « cursor review problem fixed ».

Ce projet m'a suivi toute l'année :

- **42 versions publiées** en 2026, et 155 pull requests fusionnées ;
- **23 personnes** autres que moi ont ouvert une issue ou une pull request depuis le début, et cinq d'entre elles ont du code dans le projet. Merci en particulier à [davigar1391](https://github.com/davigar1391), avec 17 pull requests fusionnées, et à [CrazYoshi](https://github.com/CrazYoshi), avec 5 ;
- **68 installations actives** dans les [statistiques de Home Assistant](https://analytics.home-assistant.io/custom_integrations.json). Ce compteur ne voit que les personnes qui ont accepté de partager leurs données. La dernière version a été téléchargée 287 fois en trois jours, donc le vrai nombre est sans doute plus élevé.

Je n'ai qu'une seule pompe à chaleur. Tout ce qui concerne les autres modèles vient des gens qui ont testé, envoyé leurs données et attendu mes corrections. L'IA a rendu ce support beaucoup plus facile, mais sans ces retours elle n'aurait rien eu à lire.

Et le projet m'a rendu service en retour : en novembre, c'est grâce à ses données que Claude a confirmé que [mes circuits de chauffage étaient inversés depuis cinq ans](/fr/cinq-ans-de-circuits-inverses-ma-pompe-a-chaleur-relue-par-claude/). J'avais raison depuis le début, et j'en suis encore très content.

## Le jeu de Noël

[Cyber Code Academy](https://play.pygame.ovh/) a démarré le 21 décembre 2025, avec Cursor et GitHub Copilot. En cinq jours, il y avait déjà plus de 250 commits dans le dépôt. Sur l'ensemble du mois, un quart porte la signature de l'agent de Copilot. J'appelais ça du [« pure vibe coding »](/fr/building-cyber-code-academy-a-pure-vibe-coding-experiment/).

En novembre 2026, j'ai demandé à Opus 5.5 de relire tout le code avec un seul prompt. Il a trouvé [50 problèmes, dont deux critiques](/fr/un-an-apres-un-modele-plus-fort-relit-mon-app-vibe-codee/) : n'importe qui pouvait effacer les exercices. Les tests de sécurité de l'époque vérifiaient les attaques que j'avais imaginées, pas le code. C'est la meilleure mesure que j'aie de ce qui a changé en un an.

## Un an d'outils

| Quand | Avec quoi | Ce qui a changé pour moi |
|---|---|---|
| Automne 2025 | Copilot et Cursor | Je passe de la complétion à des tâches entières |
| Décembre 2025 | Cursor et Copilot | Une application complète en cinq jours |
| Janvier | Antigravity | [Des tests d'intrusion](/fr/vibe-coding-custom-penetration-tests-when-ai-becomes-your-security-partner/), et [Nexus-Dev](/fr/from-tools-to-agents-the-evolution-of-nexus-dev/) pour donner de la mémoire aux agents |
| Mars | BMAD, puis OpenCode et OpenRouter | [Spécifier avant de coder](/fr/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/), et choisir le modèle moi-même |
| Mai à septembre | OpenCode et des modèles open-weight | Regarder les tokens, les outils, le cache et le prix |
| Depuis fin septembre | Claude Code | Des équipes d'agents, [un tableau partagé](/fr/un-humain-un-tableau-et-une-equipe-dagents/), des relectures croisées |

Au début, j'écrivais tout dans un `AGENTS.md` et je guidais le modèle tâche par tâche. Aujourd'hui, je discute une spécification, j'approuve des tickets et je tranche les questions. En octobre, [un plan prévu pour deux ou trois ingénieurs sur six semaines](/fr/six-semaines-en-une-nuit-construire-un-produit-a-lere-des-agents/) a été construit en une nuit. Le goulot d'étranglement n'a pas disparu : c'est moi.

## 4,1 milliards de tokens sur OpenRouter

De mars à septembre, j'ai surtout travaillé avec OpenCode branché sur OpenRouter. C'est la partie de l'année où j'ai le plus appris sur le fonctionnement des modèles, parce que tout est visible dans les logs : ce qui part dans le contexte, les outils appelés, ce qui vient du cache, et ce que coûte chaque requête.

C'est aussi la période où je contribue le moins sur mes projets, et ce n'est pas seulement à cause du travail. Quand on paie chaque token de sa poche pour des projets perso, on fait attention. Je suis resté sur des usages simples, concentré sur ce dont j'avais vraiment besoin. Ça m'a appris à regarder la facture, mais ça a sûrement limité ce que j'aurais pu apprendre d'autre.

{{< chart >}}
type: 'bar',
data: {
  labels: ["mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
  datasets: [
    { label: "Tokens OpenRouter (millions)", data: [115, 181, 491, 258, 416, 1040, 1480, 58, 31, 29], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Millions de tokens par mois" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Sur un an :

- **4,1 milliards de tokens** et 98 200 requêtes, pour **340,68 dollars** ;
- **87,6 % du contexte servi par le cache**. C'est ce qui explique un prix moyen de 0,08 dollar par million de tokens ;
- **98 % des tokens sur des modèles open-weight**, d'après le bilan annuel d'OpenRouter ;
- deux familles font plus de 90 % du volume : **MiniMax** (2,1 milliards, dont 1,4 pour M3) et **DeepSeek** (1,7 milliard, presque tout en V4 Flash).

En lisant ces logs, j'ai compris que je payais surtout du contexte répété, et souvent des descriptions d'outils que personne n'utilisait. C'est de là que viennent [LeanProxy](https://github.com/mmornati/leanproxy-mcp) et mes articles sur [la taxe cachée des serveurs MCP](/fr/the-hidden-tax-on-every-ai-request-how-mcp-servers-are-draining-your-token-budget/).

La chute d'octobre n'est pas une cure de désintoxication. Je suis passé à Claude Code, avec un abonnement. Payer chaque token n'a pas beaucoup de sens tant que les fournisseurs nous en offrent la plus grande partie. Et j'ai arrêté de me restreindre : sur mon Mac, ses journaux totalisent au moins 7,2 milliards de tokens depuis octobre, dont 23 millions seulement écrits par les modèles. Presque tout le reste, c'est du contexte relu à chaque étape.

OpenRouter me sert encore, pour autre chose : les [petits modèles de décision](/fr/48-modeles-de-decision-en-trois-mois-jev-nest-plus-seul-ni-premier/) qui jugent mes automatisations. Le dernier mois, 28 700 requêtes ont coûté 1,59 dollar.

## Les projets

GitHub compte 48 dépôts créés cette année, forks compris. J'ai aussi ouvert trois organisations, pour les projets trop gros pour un seul dépôt :

- [**Horae**](https://github.com/horae-dev) (octobre) : un agent personnel auto-hébergé et prévisible, avec ses plugins ;
- [**Angelia**](https://github.com/angelia-dev) (octobre) : un bus d'événements qui prévient la CI quand une nouvelle version sort ;
- [**BREACH**](https://github.com/breach-game) (novembre) : un jeu pour comprendre comment marchent les vraies attaques.

Et sur mon compte, ceux où j'ai passé le plus de temps ou qui me servent le plus :

| Projet | À quoi ça sert | Commits 2026 | Étoiles |
|---|---|---:|---:|
| [ai-running-coach](https://github.com/mmornati/ai-running-coach) | Mon coach de trail, branché sur Garmin | 449 | 32 |
| [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) | Moins de tokens gaspillés par MCP | 391 | 5 |
| [nexus-dev](https://github.com/mmornati/nexus-dev) | Une mémoire locale pour les agents | 314 | 8 |
| [graft](https://github.com/mmornati/graft) | La relecture des pull requests d'agents | 305 | 12 |
| [proton-faces](https://github.com/mmornati/proton-faces) | Chercher dans mes photos Proton | 195 | 1 |
| [home-assistant-csnet-home](https://github.com/mmornati/home-assistant-csnet-home) | Ma pompe à chaleur dans Home Assistant | 151 | 17 |
| [paeon](https://github.com/mmornati/paeon) | Un collègue d'astreinte pour mon serveur | 130 | 2 |
| [ai-finance-coach](https://github.com/mmornati/ai-finance-coach) | Le budget de la famille | 63 | 9 |
| [vigie](https://github.com/mmornati/vigie) | Vérifier une boutique avant de payer | 45 | 3 |

Les étoiles restent modestes, et mon dépôt le plus populaire est toujours [docker-mock-rpmbuilder](https://github.com/mmornati/docker-mock-rpmbuilder), avec 62 étoiles. Il date de 2015. Les agents n'y sont pour rien.

Celui qui m'a emmené le plus loin ne se mesure pas en étoiles. Le 13 septembre, j'ai couru les [110 km du Trail Côte d'Opale](/fr/preparer-un-ultra-trail-avec-ai-running-coach/) en 15 h 26. La préparation a commencé bien avant le projet : un plan écrit en février, dans un dépôt privé, avec Gemini. Dès la fin mars, j'ai continué avec OpenCode et OpenRouter. Toute l'année, j'ai discuté avec mes agents et fait évoluer mes séances, dans de simples fichiers Markdown. ai-running-coach est la version publique de ce dépôt, sortie cinq jours après la course.

## Le blog

En août, j'ai quitté Hashnode pour [un site Hugo auto-hébergé](/fr/migrer-de-hashnode-vers-hugo-avec-coolify/). Le 16 août est d'ailleurs mon record de l'année sur GitHub : 686 contributions en un jour. Depuis, presque tout sort en anglais, en français et en italien.

Je mesure l'audience de cette façon depuis le 8 novembre seulement. En un peu moins de sept semaines : **3 778 sessions et 5 812 pages vues**, mes propres visites comprises. C'est un petit blog, et ça me va. Les trois articles les plus lus sont tous en français :

1. [Cinq ans de circuits inversés](/fr/cinq-ans-de-circuits-inverses-ma-pompe-a-chaleur-relue-par-claude/), la pompe à chaleur ;
2. [Avez-vous essayé de l'éteindre et de le rallumer ?](/fr/avez-vous-essaye-de-l-eteindre-et-de-le-rallumer-surveiller-un-reseau-domestique/), la surveillance du réseau ;
3. [Qui utilise vraiment ma fibre ?](/fr/qui-utilise-vraiment-ma-fibre-copier-le-trafic-de-la-maison-vers-un-raspberry-pi/), le trafic de la maison.

J'écris surtout sur les agents, et ce qui est le plus lu, ce sont les histoires de maison.

## LinkedIn et Mastodon

Environ 30 % des sessions du blog arrivent de LinkedIn. Mes posts qui ont le plus circulé y parlaient de l'usage de l'IA plus que de mes projets : 53 000 affichages pour [« utilisez l'IA pour construire l'outil, pas pour être l'outil »](/fr/utilisez-lia-pour-construire-loutil-pas-pour-etre-loutil/), 41 000 pour les six semaines en une nuit.

La semaine dernière, j'ai pourtant décidé d'arrêter d'y poster. J'ai déjà fait une exception, pour Vigie. Mes notes ont leur place ici, et [j'ai expliqué pourquoi](/fr/un-carnet-laisse-ouvert-pourquoi-jecris-et-je-cree-autant/). Sur [Mastodon](https://mastodon.social/@mmornati), j'ai fusionné mes deux comptes en décembre. J'y ai 186 abonnés et beaucoup moins d'affichages, mais aussi de vraies questions techniques en réponse.

## Ce que je garde de cette année

**Écrire le code n'est plus la partie chère.** Savoir quoi construire, vérifier, et répondre de ce qui tourne en production, si.

**Un modèle plus fort ne remplace pas une méthode.** Des petites pull requests, un relecteur indépendant et une CI qui bloque ont rattrapé des erreurs toute l'année, celles des agents et les miennes.

**Regarder les logs change la façon de travailler.** Je n'aurais jamais compris où partaient mes tokens sans les avoir lus.

**Un utilisateur qui répond vaut plus qu'un compteur.** Le projet qui m'a suivi toute l'année a 17 étoiles, et des gens qui m'écrivent quand leur pompe à chaleur fait quelque chose de bizarre.

L'an dernier à la même date, je découvrais qu'on pouvait construire une application en cinq jours. Je n'ai aucune idée de ce que j'écrirai dans un an, et c'est ce qui me plaît.

Merci à tous ceux qui ont lu, testé, ouvert une issue ou envoyé du code. Passez de bonnes fêtes, et éteignez un peu les écrans. Je vais essayer aussi.

## D'où viennent les chiffres

Claude Code a rassemblé les données à partir de mes notes : l'API GitHub, l'historique git, les statistiques de Home Assistant, mon compte OpenRouter, la mesure d'audience du blog, et mes posts LinkedIn et Mastodon. Les contributions GitHub incluent mes dépôts privés. Celles du travail viennent de mon profil GitHub et sont comptées à part. Le total de Claude Code vient des journaux encore présents sur un seul ordinateur, c'est donc un minimum.
