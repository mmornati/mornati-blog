---
title: "Attaques ordinaires, épisode 31 : la porte qu'on tient par politesse"
categories:
- security
tags:
- security
- physical-security
- usb
- social-engineering
- ordinary-attacks
date: '2027-02-14T08:00:00+01:00'
draft: false
slug: la-porte-quon-tient-par-politesse
translationKey: ordinary-attacks-31
series:
- Attaques ordinaires
series_order: 31
cover: cover.jpg
showHero: true
description: "Les bras chargés de cartons, quelqu'un vous sourit devant la porte à badge et vous la tenez ; sur le parking, une clé USB étiquetée salaires, confidentiel. Deux petites gentillesses, et deux des plus vieilles façons d'entrer dans une entreprise. Dans une étude universitaire de 2016, entre 45 et 98 % d'environ 300 clés USB semées ont été ramassées et branchées, et en 2022 le FBI a prévenu que des criminels envoyaient des clés USB par la poste à des entreprises, déguisées en cadeaux. Pourquoi les deux ruses utilisent notre gentillesse, et comment rester aimable en laissant le badge et l'équipe informatique faire la vérification."
summary: "Une porte tenue pour quelqu'un qui a les bras chargés, une clé USB trouvée sur le parking. Comment la politesse et l'envie d'aider ouvrent la voie vers un bureau et un ordinateur, ce qu'ont vu les études et le FBI, et les règles bienveillantes qui gardent les gens aimables sans les rendre méfiants."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 31 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

8 h 50, l'entrée principale. Derrière vous, quelqu'un les bras chargés de cartons vous sourit : *vous pourriez ?* Vous tenez la porte à badge. Évidemment. Tout le monde le ferait.

À midi, sur le parking, une clé USB par terre. L'étiquette dit : *Salaires · Confidentiel.* Quelqu'un a dû la perdre. Vous pourriez la brancher, juste pour voir à qui elle est, et la rendre.

Deux petites gentillesses. Et deux des **plus vieilles façons d'entrer dans une entreprise**.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-31-la-porte-tenue/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 31 : la porte qu'on tient par politesse" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 94 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Les clés semées, 2016.** Dans une étude [présentée à IEEE Security and Privacy](https://research.google/pubs/users-really-do-plug-in-usb-drives-they-find/), des chercheurs ont semé **297 clés USB** sur un campus universitaire. Ils ont estimé qu'**entre 45 et 98 %** ont été ramassées et branchées, la première en moins de six minutes. La plupart des gens ont dit qu'ils cherchaient **à retrouver le propriétaire**.
- **Les clés par la poste, 2022.** Le FBI a prévenu qu'un groupe criminel [envoyait des clés USB à des entreprises](https://www.bleepingcomputer.com/news/security/fbi-hackers-target-us-defense-firms-with-malicious-usb-packages/) du transport, de l'assurance et de la défense, déguisées en cadeaux ou en courriers officiels. Une fois branché, l'appareil se faisait passer pour un **clavier** et tapait des commandes pour installer un logiciel malveillant.

Tenir une porte n'a pas de grand cas célèbre : il n'en a pas besoin. C'est comme ça que commencent la plupart des tests d'intrusion physique, parce que ça marche presque à chaque fois.

## Le mécanisme, sans jargon

Les deux ruses utilisent la même chose : **notre gentillesse**. On aide quelqu'un qui a les bras chargés. On veut rendre ce que quelqu'un a perdu.

```mermaid
flowchart LR
  K[Gentillesse : tenir la porte, rendre la clé] --> D[Dans les bureaux : postes, écrans, prises réseau]
  K --> U[Clé branchée : elle peut se faire passer pour un clavier]
  D --> R[Accès aux gens et aux machines]
  U --> R
```

Derrière la porte, il y a des écrans déverrouillés, des documents sur les bureaux, et des prises réseau dans les salles de réunion. Et une clé USB n'est pas toujours une clé : elle peut **se faire passer pour un clavier** et taper des commandes plus vite que quiconque ne pourrait les lire.

Alors la règle, ce n'est pas « méfiez-vous des gens ». C'est : **laissez le badge et l'équipe informatique faire la vérification.** Vous restez aimable ; c'est le système qui dit non.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Badges** : désactiver immédiatement les badges perdus ou des personnes parties (lien automatique avec les dates de départ RH) ; revoir les journaux du contrôle d'accès pour les badges utilisés à des heures bizarres ou après une perte déclarée ; sas ou tourniquets anti-talonnage là où le risque le justifie.
- **Visiteurs** : enregistrement à l'accueil, badge visiteur visible, accompagnement ; prises réseau des salles de réunion sur un réseau invité ou isolé (802.1X / NAC sur les ports filaires).
- **USB** : politiques de contrôle des périphériques qui bloquent le stockage de masse inconnu et, surtout, les périphériques **HID** inconnus (nouveaux claviers), ou au moins alertent ; désactiver l'exécution automatique ; alertes EDR sur les schémas d'injection de frappes (séquences de commandes rapides juste après l'apparition d'un nouveau HID).
- **Appareils trouvés** : une boîte de dépôt simple au service informatique ; analyse sur une machine isolée, jamais sur un poste de travail.
- **Exercices** : tests d'intrusion physique et de clés semées, avec l'accord écrit de la direction, suivis d'un retour bienveillant, jamais d'humiliation publique.
</details>

## Pourquoi ça marche

- **La politesse.** Fermer la porte au nez de quelqu'un, ça paraît impoli.
- **Les accessoires.** Des cartons, un gilet fluo, un téléphone à l'oreille : personne ne pose de question.
- **L'envie d'aider.** Rendre une clé perdue, ça semble être la bonne chose à faire.
- **La curiosité.** « Salaires » ou « Confidentiel » sur une étiquette, c'est difficile à ignorer.
- **Pas de règle claire.** Si personne ne sait ce qui est attendu, chacun improvise.

## Les signaux

- Quelqu'un **sans badge visible** qui suit de près.
- Un visiteur qui se promène **sans accompagnateur**.
- Une **clé ou un câble USB** laissé sur un parking, dans un ascenseur, sur un bureau, ou un colis que personne n'a commandé.
- Un appareil « cadeau » ou un courrier qui demande de **brancher quelque chose**.
- Des badges d'anciens salariés ou des badges perdus **qui marchent encore**.

## Ce qu'on fait

**Pour vous**
1. **Laissez gentiment chacun passer son badge** : « allez-y, badgez, je vous attends », c'est poli.
2. **Ne branchez jamais une clé trouvée.** Remettez-la telle quelle au service informatique.
3. Si quelqu'un sans badge est à l'intérieur, **accompagnez-le à l'accueil**, aimablement.

**Pour votre équipe ou votre entreprise**
1. **Une règle claire et bienveillante** connue de tous : tout le monde badge, à chaque fois, même la direction.
2. **Un accueil** qui reçoit les visiteurs et les fait accompagner.
3. **Un point de dépôt** pour les appareils trouvés, et des remerciements pour ceux qui l'utilisent.

**Si vous êtes tech**
1. **Désactivez les badges perdus** tout de suite, et ceux des départs le dernier jour.
2. **Bloquez les périphériques USB inconnus**, et alertez sur les nouveaux claviers.
3. Mettez les prises réseau des salles de réunion sur **un réseau isolé**.

## Si c'est déjà arrivé

- **Clé branchée ?** Débranchez-la, déconnectez l'ordinateur du réseau, et **appelez l'informatique**. Ne l'éteignez pas avant qu'on vous le dise.
- **Un inconnu à l'intérieur ?** Prévenez la sécurité ou l'accueil ; ne l'affrontez pas seul.
- **Badge perdu ?** Signalez-le immédiatement, même la nuit.
- Remettez la clé ou le colis pour analyse, dans un sac, sans le brancher nulle part.
- Pas de honte : ces ruses sont faites pour marcher sur des gens aimables.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **Le Badge** se passe dans un bureau d'études : **1. La porte tenue**, **2. La clé du parking** et **3. Le règlement**. Côté défense, sans aucune technique de copie : vous lisez le journal du contrôle d'accès, vous regardez une clé trouvée sans jamais la brancher, puis vous écrivez les règles qui tiennent sans rendre les gens méfiants.

{{< alert "circle-info" >}}
**À retenir**

- Restez aimable. Laissez le badge vérifier.
- Ne branchez jamais une clé trouvée : donnez-la à l'informatique.
- Des règles claires et bienveillantes valent mieux que la méfiance.
{{< /alert >}}

*Prochain épisode, mardi : comment un site devrait garder votre mot de passe.*

## Sources

- Tischer, Durumeric, Foster, Duan, Mori, Bursztein, Bailey, [Users Really Do Plug in USB Drives They Find](https://research.google/pubs/users-really-do-plug-in-usb-drives-they-find/), IEEE Symposium on Security and Privacy (2016)
- BleepingComputer, [FBI: Hackers target US defense firms with malicious USB packages](https://www.bleepingcomputer.com/news/security/fbi-hackers-target-us-defense-firms-with-malicious-usb-packages/) (janvier 2022)
