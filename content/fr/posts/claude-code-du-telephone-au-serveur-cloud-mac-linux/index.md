---
title: "Travailler depuis le téléphone comme devant son PC : Claude Code entre le cloud, un Mac et un Linux sans écran"
categories:
- ai-coding-agents
tags:
- ai
- claude-code
- remote-control
- ai-agents
- linux
- systemd
- self-hosting
- security
- workflow
date: '2027-01-04T09:00:00+01:00'
draft: false
slug: claude-code-du-telephone-au-serveur-cloud-mac-linux
translationKey: claude-code-phone-cloud-devices
cover: cover.jpg
showHero: true
description: "Je lance de plus en plus de demandes à Claude depuis mon téléphone, sans ouvrir de PC. Le cloud en fait une grande partie, mais il ne voit ni mon réseau, ni mes services, ni mes données. Voici comment Claude Code passe du cloud à une de mes machines, comment j'ai transformé un petit Linux sans écran en machine toujours disponible (service systemd compris), et où ranger les secrets pour que Claude s'en serve sans les lire."
summary: "Trois façons de donner une vraie machine à Claude depuis un téléphone : une session cloud qui emprunte votre ordinateur, un projet qui y envoie une tâche, ou une session ouverte directement dessus. Ce que chacune demande, la configuration d'un environnement cloud et de ses secrets réseau, l'installation de Remote Control en service permanent sur un Linux sans écran, et les limites à connaître avant de laisser un agent travailler chez soi."
keyfigure: 'Un téléphone, un cloud, deux machines'
---

Il y a un an, demander quelque chose à un agent de code voulait dire ouvrir le portable, ouvrir un terminal, aller dans le bon dossier. Aujourd'hui, il m'arrive de plus en plus souvent de ne pas ouvrir de PC du tout. J'écris la demande sur mon téléphone, je range le téléphone, et je relis le résultat plus tard.

Pour du code qui vit sur GitHub, le cloud suffit. Pour tout le reste, Claude doit travailler **sur une machine à moi**. Depuis fin octobre, c'est mon MacBook : l'application Claude Desktop reste ouverte, et je pilote ses sessions depuis le téléphone. Ça marche très bien, à une condition : laisser le portable allumé, et user sa batterie pour rien. Je viens donc d'ajouter une deuxième machine, un petit Linux qui, lui, tourne déjà tout le temps.

Cet article explique ce qui est possible, comment choisir, et comment le configurer.

J'utilise Claude parce que c'est mon abonnement personnel. D'autres outils prennent le même chemin, mais les détails qui suivent sont ceux de Claude Code, vérifiés dans sa documentation fin décembre 2026. Ça bouge vite : gardez les liens sous la main.

## 1. 2026, l'année où l'agent a quitté le terminal

Quelques dates pour mesurer le chemin :

- **26 novembre 2025.** Anthropic publie [un article sur les *harness*](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) pour les agents qui travaillent longtemps. Le harness, c'est tout ce qui entoure le modèle : les outils, les règles, les vérifications, la mémoire entre deux sessions.
- **Janvier 2026.** [OpenClaw](https://en.wikipedia.org/wiki/OpenClaw), un agent autonome open source qu'on pilote depuis sa messagerie, prend le 30 son nom actuel, le troisième du mois.
- **2 février.** OpenAI sort [l'application Codex](https://openai.com/index/introducing-the-codex-app/) pour macOS.
- **5 et 11 février.** Mitchell Hashimoto parle de [« harness engineering »](https://mitchellh.com/writing/my-ai-adoption-journey) : quand l'agent se trompe, on corrige son environnement pour que l'erreur ne revienne pas. Six jours plus tard, OpenAI reprend le terme et raconte [un produit d'environ un million de lignes](https://openai.com/index/harness-engineering/), construit en cinq mois sans une ligne écrite à la main.
- **25 février.** Claude Code reçoit [Remote Control](https://www.helpnetsecurity.com/2026/02/25/anthropic-remote-control-claude-code-feature/) : une session tourne sur votre machine, vous la pilotez du téléphone.
- **24 mars.** Arrive [le mode auto](https://claude.com/blog/auto-mode), où un classificateur contrôle chaque action à la place d'une demande d'autorisation.
- **Août.** Une machine qui fait tourner Remote Control [apparaît comme un appareil](https://code.claude.com/docs/en/whats-new/2026-w34) dans l'application mobile. On y ouvre une session sans l'avoir préparée.
- **30 novembre.** Les sessions cloud peuvent [lancer des commandes sur votre ordinateur](https://claude.com/changelog/local-folders-in-cloud-sessions).

En un an, on est passé de « l'agent est dans mon terminal » à « l'agent travaille quelque part, et je choisis où ».

Mon usage, lui, reste assez simple. J'ai des tâches automatiques, mais la plupart du temps, c'est encore moi qui demande quelque chose. Ce qui a changé, c'est **l'endroit d'où je demande**.

## 2. Ce que le cloud fait bien, et là où il s'arrête

Une session cloud, c'est une machine virtuelle neuve chez Anthropic, avec votre dépôt GitHub cloné dedans. Elle continue quand vous rangez le téléphone. Pour corriger un bug, écrire des tests, mettre à jour une dépendance ou ouvrir une pull request, c'est parfait, et aucune de mes machines n'a besoin d'être allumée.

Puis arrivent les autres demandes :

- « Le serveur de la maison manque de mémoire depuis ce matin, trouve pourquoi. »
- « Installe ce service, et vérifie qu'il redémarre tout seul. »
- « Teste ce script sur mes vraies données, pas sur un exemple. »
- « Ce capteur ne répond plus, regarde les journaux. »
- « Lance le build de l'application sur le Mac. »

Le cloud tout seul ne peut rien pour elles. Il ne voit ni mon réseau local, ni mes journaux, ni mes conteneurs, ni Xcode. Et mes données n'ont aucune raison de partir dans un dépôt juste pour qu'il puisse les lire.

La question n'est donc pas « cloud ou PC ? ». C'est : **comment passer de l'un à l'autre sans me lever ?**

## 3. Trois façons de donner une machine à Claude

C'est la partie où il est facile de tout mélanger, parce que les trois se ressemblent sur l'écran du téléphone.

```mermaid
flowchart TD
  T[Téléphone] --> C[Session cloud]
  T --> P[Projet]
  T --> R[Appareil, dans l'onglet Code]
  C -- via l'app Claude Desktop --> M[Mac]
  P -- via Remote Control --> M
  P -- via Remote Control --> L[Linux sans écran]
  R -- via Remote Control --> M
  R -- via Remote Control --> L
```

| | Où tourne la session | Ce qu'il faut sur la machine | Pour quoi |
| --- | --- | --- | --- |
| **Une session cloud emprunte l'ordinateur** | Dans le cloud, avec des commandes sur la machine | L'application Claude Desktop ouverte (macOS ou Linux, Windows arrive) | Un travail surtout dans le cloud, avec une étape locale |
| **Un projet y envoie une tâche** | Sur la machine | Claude Desktop, ou `claude remote-control` | Un flux de tâches, dont certaines ont besoin de chez vous |
| **Vous ouvrez la session dessus** | Sur la machine | Claude Desktop, ou `claude remote-control` | Tout se passe sur la machine |

### La session cloud qui emprunte votre ordinateur

Vous démarrez dans le cloud et vous écrivez « lance le build sur mon Mac ». Claude demande alors à utiliser un dossier de l'ordinateur, vous acceptez, et il continue : il lance la commande chez vous, lit le résultat, et reprend son travail dans le cloud.

Donc oui, il bascule tout seul, mais pas dans votre dos : [il demande d'abord l'accès au dossier](https://code.claude.com/docs/en/claude-code-on-the-web#use-a-folder-on-your-computer-from-a-cloud-session), et le nom de la machine reste affiché en haut de la session, avec un bouton pour la déconnecter. Attention à un détail : une fois l'accès donné, les commandes *partent* de ce dossier, mais elles peuvent en sortir.

### Le projet qui choisit la machine

Un [projet](https://code.claude.com/docs/en/claude-projects) (en bêta publique) est une longue conversation où Claude répartit les tâches dans des fils parallèles. Par défaut, ils tournent dans le cloud. Vous pouvez lui dire qu'une tâche doit tourner sur votre ordinateur, et définir à l'avance les dossiers qu'il peut utiliser sans redemander. Une partie de mes sessions sur le Mac démarre déjà comme ça.

### La session ouverte directement sur la machine

Dans l'application, onglet **Code**, la liste **Devices** montre mes machines. Je touche la bonne, je choisis un dossier, j'écris. La session tourne là-bas, avec les fichiers, les outils et les serveurs MCP de cette machine. Le téléphone n'est qu'une fenêtre.

C'est la voie que j'utilise pour le serveur. Comme les projets, elle fonctionne **sans écran ni application de bureau**. La session cloud qui emprunte l'ordinateur, elle, a besoin de Claude Desktop.

## 4. Préparer le cloud : les environnements

Avant les machines, il y a le cloud lui-même. Chaque session cloud démarre dans un [environnement](https://code.claude.com/docs/en/cloud-environments), que vous modifiez depuis le sélecteur sous la zone de message sur claude.ai/code. Il contient quatre choses :

- **L'accès réseau** : aucun, limité (les registres de paquets, GitHub, et les domaines que vous ajoutez) ou complet.
- **Des variables d'environnement**, au format `.env`.
- **Un script de démarrage**, pour installer ce qui manque. Il tourne en root sur Ubuntu, et son résultat est mis en cache.
- **Des secrets réseau.**

Un script de démarrage peut tenir en deux lignes :

```bash
#!/bin/bash
apt update && apt install -y shellcheck
```

### Où mettre un secret

C'est le point à ne pas rater, parce que les deux cases se ressemblent :

| | Variable d'environnement | Secret réseau |
| --- | --- | --- |
| Claude peut lire la valeur | **Oui**, comme toutes les commandes qu'il lance | **Non** |
| Où elle se trouve | Dans la machine virtuelle | Hors de la machine virtuelle |
| Pour quoi | `LOG_LEVEL=debug`, un fuseau horaire | Une clé d'API, un jeton |

Avec un [secret réseau](https://code.claude.com/docs/en/cloud-environments#add-network-secrets), vous donnez une clé et la liste des domaines où elle est valable. Claude appelle l'API sans clé, et un proxy l'ajoute à la requête **après** sa sortie de la machine virtuelle. Il s'en sert, mais ne peut ni l'afficher, ni l'écrire dans un journal, ni la recopier dans un commit.

Deux limites. L'API doit être joignable depuis Internet, donc un service qui n'existe que sur votre réseau local reste hors de portée. Et un secret réseau protège **la clé, pas ce qu'elle permet de faire** : si elle peut tout supprimer, Claude aussi. Une clé en lecture seule reste la meilleure protection.

## 5. Le Mac : quelques réglages

Sur le Mac, tout se passe dans l'application Claude Desktop, dans **Settings > Code**, groupe **Remote Control** :

1. **Use Remote Control from your phone and other devices** : choisir **Continue and start new sessions**. Le téléphone peut alors reprendre une session en cours et en ouvrir une nouvelle.
2. **Folders** : ajouter les dossiers où Claude a le droit de démarrer. Mieux vaut quelques projets précis que tout votre répertoire personnel.
3. **Let cloud sessions use this computer** : à activer seulement si vous voulez que les sessions cloud empruntent la machine.
4. **Keep computer awake for Claude Code** : sur **While Remote Control is on**, pour éviter la mise en veille automatique.

C'est rapide, et c'est ce que j'utilise depuis fin octobre. Mais ça ne marche que si le Mac est allumé, et un portable, ça se ferme et ça part dans un sac. Le laisser éveillé toute la journée au cas où j'aurais une question, c'est fatiguer sa batterie pour rien. D'où l'autre machine.

## 6. Le Linux sans écran : un service qui ne s'arrête pas

J'ai à la maison un petit serveur Linux qui tourne tout le temps. Pas d'écran, pas de clavier, juste SSH. L'idée : qu'il apparaisse dans la liste des appareils du téléphone, tous les jours, sans que j'y pense.

### Installer et se connecter

Il faut un Linux récent (Ubuntu 20.04 ou Debian 10 au minimum) et 4 Go de mémoire.

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

```bash
claude auth login
```

Sans navigateur sur le serveur, ouvrez le lien affiché sur une autre machine, puis collez le code dans le terminal. Remote Control demande cette connexion complète : une clé d'API ou un jeton créé par `claude setup-token` ne marche pas.

### Un premier essai à la main

```bash
cd ~/projects && claude remote-control --name home-server
```

Ce premier lancement doit se faire dans un vrai terminal, parce qu'il pose deux questions auxquelles un service ne saurait pas répondre : activer Remote Control, et faire confiance au dossier. Ensuite, la barre d'espace affiche un QR code. Envoyez un message depuis le téléphone, par exemple « quel est le nom de cette machine ? ». S'il répond, `Ctrl+C`, et on passe au service.

### En faire un service

La documentation conseille `tmux` ou `screen` pour garder la session ouverte. Ça survit à une déconnexion SSH, mais pas à un redémarrage. Et le serveur Remote Control s'arrête de lui-même après une dizaine de minutes sans réseau. Un service systemd règle les deux. Ce montage est le mien, il n'est pas dans la documentation officielle.

Dans `~/.config/systemd/user/claude-remote.service` :

```ini
[Unit]
Description=Claude Code Remote Control
# Le serveur quitte après ~10 min sans réseau : toujours le relancer
StartLimitIntervalSec=0

[Service]
WorkingDirectory=%h/projects
Environment=PATH=%h/.local/bin:/usr/local/bin:/usr/bin:/bin
# Une clé présente ici remplacerait la connexion claude.ai
UnsetEnvironment=ANTHROPIC_API_KEY ANTHROPIC_AUTH_TOKEN ANTHROPIC_BASE_URL CLAUDE_CODE_OAUTH_TOKEN
ExecStart=%h/.local/bin/claude remote-control --name home-server --spawn same-dir --capacity 2 --permission-mode default
Restart=always
RestartSec=60
# Protéger les autres services de la machine
MemoryHigh=1536M
MemoryMax=2G
OOMPolicy=continue

[Install]
WantedBy=default.target
```

Puis on autorise les services de cet utilisateur à démarrer sans session ouverte, et on active :

```bash
sudo loginctl enable-linger "$USER"
```

```bash
systemctl --user daemon-reload && systemctl --user enable --now claude-remote.service
```

Les choix qui comptent :

- **`--capacity 2`** : deux sessions à la fois. La valeur par défaut est 32, beaucoup trop pour une petite machine qui a d'autres choses à faire.
- **`--spawn same-dir`** : les sessions partagent le même dossier. Si le vôtre est un dépôt Git, prenez plutôt `worktree`, pour que chacune ait sa copie.
- **`--permission-mode default`** : Claude demande avant d'agir, et je réponds depuis le téléphone.
- **Le plafond de mémoire** : une session qui s'emballe est arrêtée avant de gêner le reste.

Pour tester, j'ai tué le processus. Une minute plus tard, le service était revenu et avait repris la même session. Puis la machine a vraiment redémarré, le 29 décembre : le service est revenu tout seul, environ une minute après le démarrage.

### Penser à la connexion qui expire

La connexion à Claude a une date de fin, et l'utiliser ne la prolonge pas. Chez moi, c'est environ un mois. Le jour où elle expire, la machine disparaît du téléphone, et c'est toujours le jour où on en a besoin.

```bash
claude auth status --text
```

Cette commande affiche la date. J'ai mis un petit contrôle quotidien qui m'envoie une notification une semaine avant.

## 7. Garder un œil dessus

Un agent qui travaille sur un serveur sans écran, je veux pouvoir relire ce qu'il a fait. Claude Code sait exporter ses métriques, ses journaux et ses traces en [OpenTelemetry](https://code.claude.com/docs/en/monitoring-usage), vers n'importe quel outil compatible. Quelques lignes de plus dans le service :

```ini
Environment=CLAUDE_CODE_ENABLE_TELEMETRY=1
Environment=OTEL_METRICS_EXPORTER=otlp OTEL_LOGS_EXPORTER=otlp
Environment=OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf
Environment=OTEL_EXPORTER_OTLP_ENDPOINT=https://collector.example.com
Environment=OTEL_LOG_TOOL_DETAILS=1
Environment=OTEL_RESOURCE_ATTRIBUTES=host.name=home-server
# L'en-tête d'authentification, dans un fichier lisible par vous seul
EnvironmentFile=%h/.config/claude-remote.env
```

Avec `host.name`, je compare le Mac et le Linux dans le même tableau de bord : sessions, outils utilisés, erreurs, tokens.

Par défaut, le texte des demandes et le détail des commandes ne sont pas envoyés. `OTEL_LOG_TOOL_DETAILS` ajoute les commandes, et d'autres options ajoutent les demandes et les réponses. C'est très utile pour comprendre, mais **un secret affiché par une commande se retrouve alors dans vos journaux**. À activer seulement vers un outil que vous contrôlez, avec une durée de conservation courte.

## 8. Avant de laisser un agent chez soi

Côté réseau, c'est sain : la machine n'ouvre aucun port, elle fait seulement des connexions sortantes en HTTPS. En revanche, la conversation, avec ce que les outils renvoient, est stockée chez Anthropic pendant que Remote Control est connecté. L'exécution reste chez vous, la transcription non.

Le vrai sujet, c'est ce que l'agent peut faire une fois sur place :

- **L'utilisateur du service.** Claude a les droits du compte qui le lance. Si ce compte est dans le groupe `docker`, il est presque root. C'est mon cas, parce que je veux gérer mes conteneurs depuis le téléphone, et c'est pour ça que je garde les demandes d'autorisation. Si vous voulez seulement coder, créez un utilisateur dédié, sans `sudo` ni `docker`.
- **Le téléphone.** Il devient une télécommande de votre serveur. Activez **Require trusted devices** dans vos réglages Claude : seuls les appareils enregistrés peuvent alors piloter vos sessions.
- **Le mode auto.** Un fil de projet qui tourne sur votre machine utilise le mode auto par défaut, même si le service démarre en mode `default`. Pour l'éviter, la documentation propose de passer un fichier `--settings` avec `disableAutoMode`.
- **Les secrets locaux.** Il n'y a pas de proxy magique ici : ce que votre utilisateur peut lire, Claude peut le lire.

Pour ce dernier point, un minimum dans `~/.claude/settings.json` :

```json
{
  "permissions": {
    "deny": [
      "Read(~/.ssh/**)",
      "Read(~/.config/claude-remote.env)",
      "Read(//**/.env)"
    ]
  }
}
```

Ces règles bloquent les outils de lecture de Claude, mais pas un script qui ouvrirait le fichier lui-même. Pour aller plus loin, il y a le [sandbox](https://code.claude.com/docs/en/sandboxing) des commandes, ou un utilisateur qui n'a tout simplement pas accès à ces fichiers. Le deuxième est plus simple à comprendre, donc plus difficile à rater.

## Alors, lequel choisir ?

Ma règle tient en trois lignes :

- **Le code est sur GitHub** : le cloud. Rien à allumer.
- **Il faut le Mac** (Xcode, une application, un dossier de travail) : une session cloud qui l'emprunte, ou une session directement dessus.
- **Il faut la maison** (un service, des journaux, de vraies données) : le Linux, toujours là.

Le plus drôle, c'est que rien de tout ça n'est vraiment nouveau. Une machine allumée, un service qui redémarre, un utilisateur avec les bons droits : c'est de l'administration système classique. La nouveauté, c'est qu'au bout du fil, il n'y a plus un terminal minuscule sur un écran de téléphone, mais quelqu'un à qui expliquer le problème.

Et une question qui me vient loin du bureau n'attend plus que je rentre.

## Comment c'est fait

Le service décrit ici a été installé avec Claude Code, depuis une conversation sur le Mac : l'agent a lu la documentation, vérifié l'état du serveur, écrit le service, et testé la relance. Cet article part de mes notes et de cette session. Chaque fonction a été revérifiée dans la documentation officielle le 21 décembre 2026. Les noms de machines, les chemins et les adresses des exemples sont inventés.

## Sources

- Claude Code : [Remote Control](https://code.claude.com/docs/en/remote-control), [sessions cloud](https://code.claude.com/docs/en/claude-code-on-the-web), [environnements cloud](https://code.claude.com/docs/en/cloud-environments), [projets](https://code.claude.com/docs/en/claude-projects), [application mobile](https://code.claude.com/docs/en/mobile), [application de bureau](https://code.claude.com/docs/en/desktop), [authentification](https://code.claude.com/docs/en/authentication), [permissions](https://code.claude.com/docs/en/permissions), [télémétrie](https://code.claude.com/docs/en/monitoring-usage)
- Anthropic, [Local tools are now available in Claude Code cloud sessions](https://claude.com/changelog/local-folders-in-cloud-sessions) (30 novembre 2026) et [Auto mode](https://claude.com/blog/auto-mode) (24 mars 2026)
- Anthropic, [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) (26 novembre 2025)
- OpenAI, [Harness engineering](https://openai.com/index/harness-engineering/) (11 février 2026) et [Introducing the Codex app](https://openai.com/index/introducing-the-codex-app/) (2 février 2026)
- Mitchell Hashimoto, [My AI Adoption Journey](https://mitchellh.com/writing/my-ai-adoption-journey) (5 février 2026)
- Help Net Security, [Remote Control pour Claude Code](https://www.helpnetsecurity.com/2026/02/25/anthropic-remote-control-claude-code-feature/) (25 février 2026)
- Wikipedia, [OpenClaw](https://en.wikipedia.org/wiki/OpenClaw)
