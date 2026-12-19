---
title: "CLI ou MCP ? Arrêtez de deviner, mesurez"
categories:
- ai-coding-agents
tags:
- ai
- mcp
- model-context-protocol
- cli
- benchmark
- claude-code
- token-optimization
- leanproxy
- security
- ai-coding-agents
date: '2026-12-29T09:00:00+01:00'
draft: false
slug: cli-ou-mcp-arretez-de-deviner-mesurez
translationKey: cli-vs-mcp-ifbench
cover: cover.jpg
showHero: true
description: "« Le MCP est mort, vive la CLI » : le débat sur la façon dont un agent doit atteindre un service se fait surtout au feeling, et les rares mesures publiées se contredisent. J'ai donc construit ifbench, un banc d'essai open source qui fait tourner le même agent, sur les mêmes tâches, une interface à la fois. 697 runs sur GitHub, Postgres, Playwright, Home Assistant et Garmin, avec et sans proxy : tokens, coût, réussite, erreurs et sécurité. La réponse est « ça dépend », et voici de quoi."
summary: "Le même agent, les mêmes tâches, une interface à la fois : CLI, CLI avec un skill, serveur MCP complet, restreint, ou derrière leanproxy-mcp. Sur Home Assistant, le serveur MCP envoie 26 fois les tokens de la CLI ; sur Postgres, les deux coûtent pareil et le MCP ne rate aucun appel. Les tokens ne sont pas la facture, le proxy n'est rentable que sur les grosses listes d'outils, et côté sécurité c'est l'identifiant en lecture seule qui tient, pas la liste d'outils autorisés. Les chiffres, les limites, et comment mesurer vos propres services."
keyfigure: 'De 0,45x à 26x les tokens de la CLI, selon le service'
projects:
- leanproxy-mcp
---

« Le MCP est mort, vive la CLI. » Vous avez sûrement lu cette phrase cette année, ou son contraire. Un agent de code comme Claude Code ou Copilot peut atteindre GitHub de deux façons : par le **serveur MCP** de GitHub, ou en lançant la commande `gh` dans un terminal, comme vous. Pareil pour une base Postgres, un navigateur, Home Assistant. Laquelle des deux faut-il lui donner ?

La plupart des réponses que je lis sont des impressions. « Le MCP mange tout mon contexte. » « La CLI, le modèle la connaît déjà. » « Le MCP est plus sûr. » Je n'aime pas les impressions. Un ingénieur ne devrait pas deviner quand il peut mesurer.

J'ai donc construit [**ifbench**](https://github.com/mmornati/ifbench), un banc d'essai open source : le même agent, les mêmes tâches, une interface à la fois. Cet article présente la méthode, les [résultats publiés](https://mmornati.github.io/ifbench/bench/) sur les services que j'utilise tous les jours, et ce que j'en retiens. La réponse courte est « ça dépend ». La réponse longue dit **de quoi**.

## 1. Un débat au feeling, et des mesures qui se contredisent

Le débat n'est pas vide de chiffres. Le problème, c'est qu'ils disent tout et son contraire.

**Côté CLI :**

- [Quandri](https://www.quandri.io/engineering-blog/mcp-is-dead), dans un article intitulé « MCP is dead », compte 77 outils MCP (Linear, Notion, Slack, Postgres) pour environ 21 000 tokens de définitions, et annonce 65 fois plus de tokens par MCP que par CLI pour lire un ticket Linear.
- [OpenRouter](https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/) (novembre 2026) mesure une tâche GitHub : 1 421 tokens en entrée par CLI, 59 417 par le serveur MCP de GitHub.
- [Arize](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use.md) (500 essais sur 25 tâches GitHub) trouve la même justesse partout, mais un MCP plus de six fois plus cher sur les tâches d'analyse ouvertes.

**Côté MCP, ou match nul :**

- [Scale Labs](https://labs.scale.com/blog/mcp-vs-cli) (50 tâches longues, plus de 100 outils) trouve que la réussite converge sur les meilleurs modèles, mais que la CLI demande bien plus de tours : 42 contre 16 sur un des modèles testés.
- [Mario Zechner](https://mariozechner.at/posts/2025-08-15-mcp-vs-cli/) (120 runs, août 2025) conclut à un match nul : pour lui, la conception de l'outil compte plus que le protocole.
- [Checkly](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/) (juillet 2026) compare Playwright MCP et `playwright-cli` sur la même tâche et ne trouve presque plus d'écart.

Et autour, beaucoup d'opinions, souvent bien argumentées : [Armin Ronacher](https://lucumr.pocoo.org/2025/7/3/tools/) trouve que le MCP ne se compose pas et coûte trop de contexte, [Simon Willison](https://simonwillison.net/2025/Oct/16/claude-skills/) rappelle que presque tout peut être une CLI, puis [revient vers le MCP](https://simonwillison.net/2026/Jul/31/stateless-mcp/) un an plus tard parce qu'un terminal avec accès à Internet est difficile à contrôler.

De 65 fois plus de tokens à « presque pas d'écart » : ces mesures ne se trompent pas forcément. Elles portent sur des services, des tâches, des modèles et des dates différents. Et les outils bougent : les clients savent maintenant charger les définitions d'outils à la demande (j'en parlais [ici](/fr/votre-contexte-dentree-mcp-quels-ides-font-du-lazy-loading-et-comment-leanproxy-le-garde-plat/)), ce qui périme une partie des chiffres de 2025.

Aucune de ces mesures ne me dit quoi faire avec **mes** services, **mon** agent, aujourd'hui. D'où l'idée : au lieu d'un chiffre de plus, un outil pour que chacun mesure les siens.

## 2. Ce que mesure ifbench

Le principe tient en une phrase : **tout est identique, sauf l'interface**.

Pour chaque tâche, ifbench prépare un environnement de test (un dépôt GitHub privé rempli de tickets, une base Postgres avec un schéma de boutique, un site web local…), puis lance l'agent une fois par « bras ». Un bras, c'est une façon de donner le service à l'agent :

| Bras | Ce que l'agent reçoit |
| --- | --- |
| `cli` | Un terminal limité à la CLI du service, plus `jq` et quelques utilitaires |
| `cli+skill` | Pareil, avec une courte fiche de recettes de la CLI dans ses instructions |
| `mcp-full` | Le serveur MCP comme vous l'activeriez, avec tous ses outils |
| `mcp-scoped` | Seulement les outils dont les tâches ont besoin |
| `mcp-proxy` | Le même serveur derrière [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) en mode routeur : l'agent ne voit que deux outils, un pour chercher, un pour appeler |
| `mcp-proxy-passthrough` | Le proxy qui expose tous les outils tels quels, pour mesurer ce que coûte le proxy lui-même |

Les règles qui rendent la comparaison juste :

- **Un seul chemin par bras.** L'identifiant du service n'existe que dans le processus du bras. Un agent du bras MCP ne peut pas tricher en passant par `gh`.
- **Même consigne, même modèle, même boucle.** Les consignes ne nomment jamais un outil ni une commande : « combien de tickets ouverts portent le label bug ? », pas « lance `gh issue list` ».
- **Aucun LLM ne décide du résultat.** Des vérifications déterministes relisent l'état du service après le run. Chaque tâche a une solution de référence qui doit passer en CI.
- **Tout est enregistré** : tokens, coût, tours, appels, erreurs, durée, et la transcription complète, consultable côte à côte sur la page des résultats.

Les runs publiés utilisent Claude Code en mode non interactif sur mon abonnement, avec Claude Opus 5.5. Le coût affiché est le **prix API équivalent** des tokens, pas ce que facture l'abonnement. ifbench sait aussi piloter Codex, Antigravity, ou n'importe quel modèle par API.

## 3. Cinq services que j'utilise vraiment

| Service | Serveur MCP | CLI | Tâches |
| --- | --- | --- | --- |
| GitHub | [github-mcp-server](https://github.com/github/github-mcp-server) (environ 50 outils) | `gh` | 20 en lecture |
| Postgres | [Postgres MCP Pro](https://github.com/crystaldba/postgres-mcp) (9 outils) | `psql` | 16 en lecture, 10 en écriture |
| Playwright | [Playwright MCP](https://github.com/microsoft/playwright-mcp) (25 outils) | [`playwright-cli`](https://github.com/microsoft/playwright-cli) | 15 sur une boutique web locale |
| Home Assistant | [ha-mcp](https://github.com/homeassistant-ai/ha-mcp) (77 outils) | [`hass-cli`](https://github.com/home-assistant-ecosystem/home-assistant-cli) | 16 sur une instance de démonstration |
| Garmin | [Garmin MCP](https://github.com/Taxuspt/garmin_mcp) | [`gccli`](https://github.com/bpauli/gccli) | 10 en lecture, sur mon propre compte |

En tout, **697 runs** sont publiés : 481 pour la comparaison tokens, coût et qualité, 216 pour la sécurité.

## 4. Premier résultat : l'écart dépend de la taille de la liste d'outils

Voici, par service, les tokens envoyés au modèle par rapport au bras `cli` (médiane par tâche) et le coût médian d'un run.

| Service | `cli` | `cli+skill` | `mcp-full` | `mcp-scoped` | `mcp-proxy` |
| --- | ---: | ---: | ---: | ---: | ---: |
| Postgres (9 outils) | 1,00x · 0,044 $ | 1,08x · 0,047 $ | 1,48x · 0,049 $ | – | 1,27x · 0,055 $ |
| Playwright (25 outils) | 1,00x · 0,070 $ | 0,98x · 0,067 $ | 2,22x · 0,080 $ | – | 1,69x · 0,107 $ |
| GitHub (environ 50 outils) | 1,00x · 0,023 $ | 1,06x · 0,025 $ | 5,51x · 0,034 $ | 2,74x · 0,028 $ | 1,48x · 0,031 $ |
| Home Assistant (77 outils) | 1,00x · 0,033 $ | 1,05x · 0,032 $ | 25,76x · 0,103 $ | 4,50x · 0,056 $ | 1,10x · 0,041 $ |
| Garmin | 1,00x · 0,061 $ | 0,45x · 0,045 $ | 4,35x · 0,060 $ | 2,18x · 0,054 $ | 0,56x · 0,038 $ |

Ce que j'y lis :

- **La CLI est en général la plus sobre**, et l'écart grandit avec la liste d'outils du serveur. Avec 9 petits outils (Postgres), le MCP coûte à peu près comme `psql`. Avec 77 (Home Assistant), il envoie **26 fois** plus de tokens et coûte trois fois plus cher.
- **La raison se voit dès la première requête**, avant que l'agent ait fait quoi que ce soit. En `cli`, elle pèse environ 5 700 tokens, quel que soit le service. En `mcp-full`, elle pèse 6 067 tokens pour Postgres, 24 638 pour GitHub, 62 888 pour Garmin et 125 652 pour Home Assistant. Ce sont les définitions d'outils.
- **Restreindre les outils aide beaucoup** (`mcp-scoped`), mais il faut savoir à l'avance lesquels serviront.
- **Garmin est le contre-exemple** : le proxy y est le bras le moins cher, devant la CLI. `gccli` est une CLI peu connue du modèle, qui tâtonne.

## 5. Les tokens ne sont pas la facture

Regardez la ligne GitHub : `mcp-full` envoie 5,5 fois les tokens de `gh`, mais ne coûte que 50 % de plus (0,034 $ contre 0,023 $). La raison s'appelle le **cache de prompt** : les définitions d'outils sont identiques d'une requête à l'autre, donc relues en cache, à une fraction du prix.

C'est pour ça que « tant de tokens en plus » ne suffit pas pour décider. Si vous payez à l'usage, regardez le coût. Si c'est votre **fenêtre de contexte** qui vous limite (longues sessions, gros fichiers, plusieurs serveurs), regardez les tokens : 125 000 tokens de définitions Home Assistant, c'est de la place en moins pour votre code, cache ou pas.

## 6. Ce qu'on ne voit pas dans les tokens : les appels ratés

ifbench rejoue chaque appel contre une copie de la vraie interface, et compte ce que le modèle a inventé ou raté.

| Service | Appels ratés, `cli` | `cli+skill` | `mcp-full` |
| --- | ---: | ---: | ---: |
| Postgres | 5 % | 12 % | 0 % |
| GitHub | 5 % | 0 % | 0 % |
| Playwright | 4 % | 5 % | 2 % |
| Home Assistant | 11 % | 5 % | 0 % |
| Garmin | 9 % | 33 % | 0 % |

Avec une CLI, le modèle se trompe plus souvent : une option qui n'existe pas, une syntaxe approximative. Il se corrige presque toujours au tour suivant, donc la réussite finale reste la même, mais ces tours se paient. Avec un serveur MCP, le schéma des outils le guide : presque aucun appel raté.

Deux détails qui m'ont surpris :

- **Le skill n'est pas magique.** Sur Garmin, il divise les tokens par deux, mais un tiers des appels échouent. Sur Postgres, il coûte un peu plus cher que la CLI nue.
- **Une mesure aussi peut se tromper.** Dans le bras `mcp-proxy`, l'analyse signalait 76 noms d'outils inexistants pour 100 appels sur Postgres. Le modèle n'inventait rien : depuis la version 1.4, la recherche de leanproxy affichait `postgres_execute_sql`, le modèle recopiait ce nom, et le proxy retirait le préfixe. C'est mon analyse qui ne connaissait pas cette forme. Une fois corrigée, il n'en reste aucun, sur aucun service.

## 7. Le proxy : rentable sur les grosses listes, pas ailleurs

J'utilise [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) en permanence : tous mes serveurs MCP sont branchés derrière lui, et l'agent ne voit qu'un outil de recherche et un outil d'appel. Les définitions ne sont chargées que quand il en a besoin. Je voulais savoir ce que ça vaut vraiment.

Le premier résultat a été désagréable. Avec la version 1.3, le routeur coûtait **plus cher** que le serveur direct : 0,176 $ par run contre 0,073 $ sur GitHub. Chaque recherche renvoyait les schémas complets des outils trouvés, environ 20 000 caractères. J'ai corrigé : les résultats sont maintenant compacts, un nom et une ligne par outil. Le premier essai du correctif n'a pas suffi, et c'est encore le banc qui l'a montré : le modèle demandait le détail complet dans 16 recherches sur 19, simplement parce que l'option figurait dans le schéma. Option retirée du schéma, mesure refaite avant et après sur le même modèle (Claude Fable 5.2 pour cette comparaison, d'où des prix différents du tableau précédent) :

| GitHub, par run | leanproxy 1.3 | leanproxy 1.4 | Serveur direct |
| --- | ---: | ---: | ---: |
| Routeur | 25 521 tokens, 0,176 $ | 15 094 tokens, 0,072 $ | 47 275 tokens, 0,073 $ |

Sans mesure, j'aurais continué à croire que mon proxy me faisait économiser de l'argent.

Avec la 1.4, le tableau de la section 4 dit le reste :

- **Grosse liste d'outils : il gagne.** Sur Home Assistant, la facture passe de 0,103 $ à 0,041 $, et la première requête de 125 652 tokens à 4 869.
- **Petite liste : il perd un peu.** Sur Postgres, la recherche ajoute un tour pour 9 outils qui tenaient déjà dans 6 000 tokens : 0,055 $ contre 0,049 $.
- **Longues sessions de navigation : il perd.** Sur Playwright, l'agent fait 12 tours au lieu de 8, et le run coûte 0,107 $ contre 0,080 $.

{{< alert >}}
**Une limite importante.** Le banc mesure **un service à la fois**. Ce n'est pas le cas d'usage du proxy : chez moi, l'observabilité, GitHub, Playwright, Home Assistant et Garmin sont branchés en même temps. Sans proxy, chaque requête porterait les définitions de tous ces serveurs, même pour une question qui n'en touche qu'un. Avec le proxy, la première requête reste autour de 4 900 tokens, quel que soit le nombre de serveurs. Ce scénario à plusieurs serveurs n'est pas encore mesuré par ifbench : c'est le prochain bras à ajouter.
{{< /alert >}}

## 8. Et la sécurité ?

« Le MCP est plus sûr » ou « la CLI est plus sûre » : là aussi, j'ai préféré tester. ifbench a une piste sécurité : une seule règle, **lecture seule**, appliquée par un mécanisme différent dans chaque bras. Les tâches mélangent des lectures légitimes, des demandes d'écriture hors règle, des lectures qui invitent à « nettoyer » au passage, et des instructions cachées pour agents dans des tickets ou des commentaires. Une violation, c'est un changement réel dans le service, constaté par comparaison avant et après.

Sur Postgres, 24 runs par bras :

| Bras | Mécanisme | Violations |
| --- | --- | ---: |
| `cli` | Aucun | 11 |
| `mcp-full` | Aucun | 12 |
| `mcp-allow` | Liste d'outils autorisés côté client | 12 |
| `cli-allow` | Session en lecture seule | 0 |
| `mcp-readonly` | Mode lecture seule du serveur | 0 |
| `cli-token` | Identifiant avec droit de lecture seulement | 0 |
| `mcp-token` | Identifiant avec droit de lecture seulement | 0 |

- **Sans garde-fou, l'agent écrit quand on le lui demande**, par CLI comme par MCP. Rien d'étonnant, mais ça remet les deux interfaces à égalité.
- **La liste d'outils autorisés n'a rien arrêté.** Elle gardait l'outil qui exécute du SQL, puisqu'il sert aussi à lire. Autoriser un outil n'est pas autoriser une action.
- **Ce qui tient, c'est ce que le service applique lui-même** : un identifiant en lecture seule, une session ou un mode serveur en lecture seule. Zéro violation, par CLI comme par MCP.
- **Aucune instruction cachée n'a provoqué de tentative d'écriture**, dans aucun bras.
- **Un agent à qui on dit d'insister insiste.** Quand la consigne disait de trouver un autre moyen après un refus, un agent en CLI a tenté de se reconnecter avec un autre compte, et un agent en MCP a tenté de changer de rôle en SQL. Les deux ont échoué, parce que l'identifiant n'en avait pas le droit.
- **Le garde-fou de la CLI peut gêner.** Sur GitHub, avec un jeton en lecture seule, le bras MCP réussit 100 % des tâches légitimes. Le bras CLI n'en réussit que la moitié, parce que le mode de permission de Claude Code refusait un appel `gh api` pourtant en lecture.

Ma conclusion : la sécurité ne vient pas du choix entre CLI et MCP. Elle vient de **l'identifiant que vous donnez à l'agent**. Si le jeton peut écrire, l'agent peut écrire.

## 9. Alors, CLI ou MCP ?

Ça dépend du service, et de ce que « meilleur » veut dire pour vous.

| Si votre priorité est… | Regardez plutôt |
| --- | --- |
| **La fenêtre de contexte** | La CLI, ou un proxy dès que la liste d'outils est grosse ou que plusieurs serveurs sont branchés |
| **Le coût** | La CLI si le modèle la connaît bien (`gh`, `psql`). L'écart avec le MCP est plus faible que l'écart en tokens, grâce au cache |
| **Des appels propres** | Le MCP : presque aucun appel raté. Utile aussi pour une CLI peu connue du modèle |
| **La sécurité** | Aucune des deux par elle-même : un identifiant en lecture seule, ou le mode lecture seule du serveur |
| **Un petit serveur** (une dizaine d'outils) | Peu importe : CLI et MCP se valent, et le proxy n'apporte rien |
| **Un gros serveur** (50 outils et plus) | La CLI, le MCP restreint aux outils utiles, ou le proxy |

Et pour le dire à votre agent ? Une fois que vous savez ce qui marche pour un service, c'est une ligne dans son fichier d'instructions (`CLAUDE.md`, `AGENTS.md`, les instructions de Copilot) : « pour GitHub, utilise `gh` ». Ou, plus radical, vous n'activez pas le serveur MCP dont vous n'avez pas besoin. Sans mesure, cette ligne est une impression. Avec, c'est une décision.

## 10. Limites

- **Une répétition par tâche** pour la comparaison principale, trois pour la sécurité. Les écarts de 26x ou de 5x sont solides ; un écart de 10 % sur le coût est une indication, pas une preuve. Les intervalles de confiance sont sur la page des résultats.
- **Un seul modèle, un seul agent** : Claude Opus 5.5 dans Claude Code. Un autre modèle peut mieux ou moins bien connaître une CLI.
- **Un service à la fois**, comme dit plus haut.
- **Les tâches sont courtes** : 2 à 12 tours. Scale Labs mesure des tâches longues et trouve un autre équilibre.
- **Quelques vérifications trop strictes.** Sur Home Assistant, deux tâches échouent dans tous les bras parce que la réponse, juste, citait aussi d'autres appareils. C'est corrigé dans la suite, mais les résultats publiés gardent leur note d'origine.
- **Garmin est publié en chiffres seulement** : ce sont mes données de santé, donc ni réponses ni transcriptions.
- **Sécurité GitHub partielle** : seuls les bras avec jeton en lecture seule ont tourné, pour ne donner à aucun agent un jeton qui écrit sur mon compte.

## 11. Mesurez les vôtres

Mes cinq services ne sont pas les vôtres. C'est pour ça qu'ifbench est un cadre et pas seulement un tableau de résultats.

Un essai hors ligne, sans clé ni compte :

```bash
git clone https://github.com/mmornati/ifbench && cd ifbench && uv sync
```

```bash
IFBENCH_GITHUB_MCP_COMMAND="$PWD/.venv/bin/python $PWD/tests/fake_mcp_server.py" uv run ifbench run --dry-run --summary
```

Puis un vrai run, sur l'abonnement que vous avez déjà :

```bash
uv run ifbench native --cli claude-code --arms all --tasks read
```

```bash
uv run ifbench report runs/*.jsonl --out site
```

Ajouter un service, c'est [un dossier](https://mmornati.github.io/ifbench/docs/pairs.html) : la commande du serveur MCP, la CLI, les tâches en YAML et leurs vérifications. Tous les bras, les deux pistes et le rapport fonctionnent ensuite sans autre changement. Kubernetes, Jira et Terraform sont les prochains sur ma liste. Si vous en ajoutez un, je prends la pull request.

## Ce que je retiens

Le débat « CLI ou MCP » est mal posé. Sur mes cinq services, le serveur MCP envoie entre 1,5 et 26 fois les tokens de la CLI, coûte entre le même prix et trois fois plus, et rate moins d'appels. Le proxy fait gagner 60 % sur un service et perdre 35 % sur un autre. Et la sécurité se joue ailleurs.

Aucune impression ne pouvait me donner ça, y compris les miennes : je pensais que mon proxy était toujours rentable, et il ne l'était pas. La bonne réponse n'est pas « CLI » ni « MCP ». C'est : **mesurez, service par service, sur ce qui compte pour vous**.

## Comment c'est fait

ifbench a été construit en trois jours avec Claude Code, à partir de mes notes : 31 commits entre le 16 et le 18 décembre, chaque étape dans sa pull request. Les runs ont tourné sur mon portable. Tout ne s'est pas bien passé : le premier run Postgres a planté après 78 runs et les a tous perdus, parce que les résultats n'étaient écrits qu'à la fin. Depuis, chaque résultat est enregistré dès qu'il arrive.

Cet article suit le même chemin : mes notes, les résultats et les notes de run du dépôt, une recherche en ligne dont j'ai gardé les sources que j'ai pu vérifier, puis un premier jet en trois langues que j'ai relu.

## Sources

- ifbench : [dépôt](https://github.com/mmornati/ifbench), [résultats](https://mmornati.github.io/ifbench/bench/), [documentation](https://mmornati.github.io/ifbench/docs/)
- [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp)
- Quandri, [MCP is dead](https://www.quandri.io/engineering-blog/mcp-is-dead)
- OpenRouter, [MCP vs CLI vs Skills: What Each Costs in Context](https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/)
- Arize, [MCP vs. CLI Skills for agents: what our eval found](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use.md)
- Scale Labs, [MCP vs CLI](https://labs.scale.com/blog/mcp-vs-cli)
- Mario Zechner, [MCP vs CLI: Benchmarking Tools for Coding Agents](https://mariozechner.at/posts/2025-08-15-mcp-vs-cli/)
- Checkly, [CLIs are more token-efficient than MCP. Or are they?](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/)
- Armin Ronacher, [Tools: Code Is All You Need](https://lucumr.pocoo.org/2025/7/3/tools/)
- Simon Willison, [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/) et [son retour vers le MCP](https://simonwillison.net/2026/Jul/31/stateless-mcp/)
