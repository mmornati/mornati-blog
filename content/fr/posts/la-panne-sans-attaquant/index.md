---
title: "Attaques ordinaires, épisode 21 : la panne sans attaquant"
categories:
- security
tags:
- security
- resilience
- business-continuity
- updates
- ordinary-attacks
date: '2027-01-25T08:00:00+01:00'
draft: false
slug: la-panne-sans-attaquant
translationKey: ordinary-attacks-21
series:
- Attaques ordinaires
series_order: 21
cover: cover.jpg
showHero: true
description: "Vendredi matin, tous les écrans d'enregistrement de l'aéroport passent au bleu, puis ceux de la clinique, puis ceux de la banque, et personne n'est entré : une mise à jour de sécurité envoyée à toutes les machines en même temps les a fait tomber toutes en même temps. En juillet 2024, un seul fichier défectueux d'un éditeur de sécurité a planté environ 8,5 millions d'ordinateurs Windows, à réparer un par un, à la main, souvent avec une clé de secours rangée sur une machine elle aussi en panne. Pourquoi la disponibilité fait partie de la sécurité, pourquoi les anneaux valent mieux que « tout le monde d'un coup », et la question à régler avant ce jour-là : si tout est en panne, comment on continue à travailler ?"
summary: "Tous les incidents n'ont pas d'attaquant. Une mise à jour de sécurité qui a planté 8,5 millions d'ordinateurs en une matinée, des clés de secours enfermées dans les machines qui en avaient besoin, et comment des anneaux, un plan papier et un exercice transforment « tout s'arrête » en « certaines choses ralentissent »."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 21 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vendredi, 7 h 10. À l'aéroport, tous les écrans d'enregistrement passent au bleu, redémarrent, puis repassent au bleu. Les files s'allongent. Le personnel commence à écrire les listes d'embarquement à la main.

À la clinique d'à côté, pareil. Rendez-vous, ordonnances, l'écran de la salle d'attente : tout est bleu. Et à la banque. Et à la chaîne de télé du quartier.

Personne n'est entré. Pas de demande de rançon, pas de données volées. Une mise à jour de sécurité, envoyée à toutes les machines à la même minute, les a fait tomber toutes à la même minute.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-21-la-panne/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 21 : la panne sans attaquant" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 88 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

Le 19 juillet 2024, CrowdStrike, un éditeur de sécurité dont le logiciel de protection tourne sur de nombreux ordinateurs d'entreprise, a envoyé une mise à jour de contenu de routine à ses capteurs Windows. Le fichier était défectueux. Les machines qui l'ont reçu ont planté, redémarré, puis planté à nouveau.

- Microsoft a estimé à [environ 8,5 millions le nombre d'appareils Windows](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) touchés, moins de 1 % de toutes les machines Windows, mais concentrés dans des entreprises qui font tourner des services critiques : compagnies aériennes, hôpitaux, banques, télévisions.
- Le correctif ne pouvait pas être envoyé à distance à une machine qui ne démarrait plus. Beaucoup ont dû être réparées **une par une, à la main**, en mode de récupération, et les machines protégées par un chiffrement du disque demandaient leur **clé de secours**. Dans certaines entreprises, ces clés étaient rangées dans un système lui-même en panne.
- [L'analyse des causes publiée par CrowdStrike](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/) décrit un décalage entre le fichier et le code qui le lisait, un validateur qui l'a laissé passer, et une diffusion à tout le monde d'un coup. Parmi les corrections : un **déploiement progressif par anneaux**, en commençant par un petit groupe témoin (le « canari »), et plus de contrôle pour les clients sur le moment où arrivent les mises à jour de contenu.

Aucun attaquant, et pourtant l'un des plus gros incidents informatiques de l'histoire. La sécurité, ce n'est pas seulement empêcher les intrus d'entrer ; c'est aussi que les choses continuent de tourner.

## Le mécanisme, sans jargon

Quand tout reçoit le même changement au même moment, une seule erreur devient le problème de tout le monde d'un coup. Pas le temps de s'en apercevoir, pas une machine épargnée sur laquelle se rabattre.

**Les anneaux** changent ça. La mise à jour va d'abord à quelques machines (le canari), puis à un groupe plus large, puis à tout le monde, avec entre deux le temps d'observer et d'arrêter.

```mermaid
flowchart LR
  U[Mise à jour] --> C[Canari : quelques machines]
  C -->|tout va bien| R[Anneau 2 : 10 %]
  R -->|tout va bien| A[Tout le monde]
  C -->|plantage| S[On arrête et on revient en arrière]
```

Et parce que certains jours rien n'y fera, l'autre moitié de la réponse est une question à régler à l'avance : **si tout est en panne, comment on continue à travailler ?**

<details>
<summary><strong>Pour les techs</strong></summary>

- **Des anneaux pour vos propres déploiements** : hôtes canaris, puis cohortes, avec contrôles de santé automatiques et un interrupteur d'arrêt. Pour les correctifs système, les changements de configuration, les mises à jour d'agents.
- **Politiques de mise à jour des éditeurs** : beaucoup d'éditeurs d'EDR et de SaaS permettent désormais de choisir la version N-1 ou des canaux de contenu progressifs. Utilisez-les pour la production, et gardez quelques machines sur la voie rapide pour voir les problèmes en premier.
- **Clés de secours hors du rayon d'impact** : clés BitLocker/FileVault déposées dans un endroit qui ne dépend pas des machines à réparer (export hors ligne, tenant séparé, imprimées dans un coffre), avec un accès testé.
- **Accès hors bande** : consoles distantes, IPMI/iLO, ou une procédure documentée de « démarrage en récupération » qui ne dépend pas de l'agent cassé.
- **Reconstruire de zéro** : savoir réinstaller vite transforme la réparation à la main en automatisation.
- **Exercice** : un exercice sur table où le scénario est « tous les postes Windows sont en panne », y compris qui a les clés et qui décide.
</details>

## Pourquoi ça marche

- **La vitesse est une fonctionnalité.** Les éditeurs de sécurité poussent leur contenu vite pour bloquer les nouvelles menaces, et c'est aussi pour ça qu'un mauvais fichier se répand vite.
- **Le même logiciel partout.** Un parc uniforme est simple à gérer, et tombe tout entier.
- **Les mises à jour de confiance passent devant.** Les changements d'un éditeur de sécurité sont rarement déployés par étapes comme les vôtres.
- **Le plan B dépend de la panne.** Clés de secours, procédures, même la page d'état sont sur les systèmes en panne.
- **Personne ne répète « tout ».** Les plans couvrent un serveur en panne, pas tout le bureau.

## Les signaux

- Toutes les machines reçoivent **chaque mise à jour en même temps**, sans étapes.
- Des **clés de secours** rangées seulement dans un système qui a besoin d'ordinateurs en état de marche pour y accéder.
- Personne ne sait dire **comment l'équipe travaille** si le système principal est en panne une journée.
- Le **plan de continuité** est un document que personne n'a ouvert depuis qu'il a été écrit.
- Aucune liste de **numéros ou procédures essentiels** sur papier.

## Ce qu'on fait

**Pour vous**
1. Gardez **un moyen de travailler sans le système** : une liste de contacts imprimée, le numéro de l'informatique, un formulaire papier pour l'essentiel.
2. Sachez **qui appeler** quand votre ordinateur ne démarre plus, et n'essayez pas des réparations trouvées au hasard sur internet.
3. Si vous voyagez ou avez un rendez-vous de soin ce jour-là, gardez **l'essentiel hors ligne** : billets imprimés, références de réservation, ordonnances.

**Pour votre équipe ou votre entreprise**
1. Écrivez un **plan « tout est en panne »** : ce qui s'arrête, ce qui continue sur papier, qui décide, comment on communique.
2. **Répétez-le une fois par an**, même une heure.
3. Gardez **les clés de secours et les procédures dans un endroit qui marche encore** quand le système principal ne marche plus.

**Si vous êtes tech**
1. **Déployez chaque mise à jour par anneaux**, les vôtres et celles de vos éditeurs quand vous pouvez choisir.
2. Gardez un **accès hors bande** et un moyen testé de reconstruire vite les machines.
3. **Testez** l'accès aux clés de secours depuis l'extérieur de l'environnement principal.

## Si c'est déjà arrivé

- **Arrêtez le déploiement** s'il est le vôtre ; suspendez les mises à jour si c'est celui d'un éditeur et que vous le pouvez.
- **Passez au plan B** : papier, téléphones, procédures manuelles. Dites aux gens quoi faire, pas seulement que c'est cassé.
- **Priorisez** les machines qui comptent le plus (soins, paiements, sécurité) et réparez dans cet ordre.
- **Suivez les clés de secours** : qui a demandé laquelle, pour changer ensuite les clés sensibles.
- Ensuite, écrivez **ce qui vous a manqué**, et corrigez le plan, pas seulement les machines.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 24 : le vendredi des comptoirs** de la boutique communautaire s'inspire de la panne de juillet 2024, sans aucun attaquant. Dans **1. Tous les comptoirs à la fois**, vous trouvez le fichier fautif dans le journal d'un comptoir bloqué en mode secours, dans **2. Le trousseau dans le coffre**, vous réparez dans le bon ordre, et dans **3. Les anneaux**, vous réglez des anneaux de livraison pour que la prochaine mauvaise mise à jour s'arrête au canari.

{{< alert "circle-info" >}}
**À retenir**

- Tous les incidents n'ont pas d'attaquant. Que tout continue de tourner fait partie de la sécurité.
- Les mises à jour par anneaux : quelques machines d'abord, avec le temps d'arrêter.
- Préparez le jour où tout s'arrête, et gardez les clés dans un endroit qui marche encore.
{{< /alert >}}

*Prochain épisode, mercredi : « Je ne suis pas un robot… maintenant collez ceci ».*

## Sources

- Microsoft, [Helping our customers through the CrowdStrike outage](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) (20 juillet 2024)
- CrowdStrike, [Channel File 291 incident: root cause analysis is available](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/) (août 2024)
