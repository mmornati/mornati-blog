---
title: "Attaques ordinaires, épisode 22 : « Je ne suis pas un robot… maintenant collez ceci »"
categories:
- security
tags:
- security
- clickfix
- social-engineering
- malware
- ordinary-attacks
date: '2027-01-27T08:00:00+01:00'
draft: false
slug: je-ne-suis-pas-un-robot-collez-ceci
translationKey: ordinary-attacks-22
series:
- Attaques ordinaires
series_order: 22
cover: cover.jpg
showHero: true
description: "Vous voulez deux places de concert ; la page vous demande de prouver que vous n'êtes pas un robot, puis, pour terminer, d'appuyer sur Windows et R, puis Ctrl et V, puis Entrée ; la page avait copié une commande en silence, et en la collant vous avez installé vous-même un voleur de mots de passe. Microsoft a repéré cette ruse « ClickFix » en 2024 dans des e-mails avec de fausses pages d'erreur ; depuis, elle s'est répandue en faux contrôles anti-robot sur de vrais sites piratés. Pourquoi un site demande à vos mains de faire ce qu'il ne peut pas faire lui-même, et la seule règle qui l'arrête : aucune vraie vérification ne vous demande de coller quelque chose dans votre ordinateur."
summary: "Une fausse case « Je ne suis pas un robot » qui vous demande trois combinaisons de touches ne vous vérifie pas, elle se sert de vous. Comment fonctionne la ruse, pourquoi elle passe les protections, et la seule règle à retenir."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 22 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vous voulez deux places pour un concert. La page de billetterie affiche la case habituelle : *Je ne suis pas un robot.* Vous la cochez. Normal.

Puis un nouveau message : *Pour terminer la vérification : appuyez sur la touche Windows et R. Puis Ctrl et V. Puis Entrée.* Un peu étrange, mais ça a l'air officiel, les places partent vite, et ça prend trois secondes.

Ce que vous n'avez pas vu : en cochant la case, la page a copié en silence une commande dans votre presse-papiers. Windows et R ont ouvert une petite fenêtre qui exécute ce qu'on y tape. Ctrl et V ont collé la commande. Entrée l'a lancée. Vous venez d'installer un voleur de mots de passe, de vos propres mains.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-22-pas-un-robot/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 22 : « Je ne suis pas un robot… collez ceci »" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 93 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

Cette ruse a un nom : **ClickFix**. L'équipe de renseignement sur les menaces de Microsoft [en a publié une analyse en août 2025](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/) :

- Microsoft l'a observée pour la première fois en **2024**, dans des campagnes d'e-mails avec de fausses pages d'erreur qui demandaient de coller une « réparation ».
- Depuis, elle s'est largement répandue, souvent sous forme de **faux contrôles anti-robot** ajoutés à de **vrais sites légitimes piratés**, si bien que l'adresse dans la barre semble normale.
- La commande télécharge en général des programmes qui **volent les mots de passe et les sessions du navigateur**, ou qui donnent à l'attaquant **le contrôle à distance** de l'ordinateur.
- Les variantes demandent de coller dans la fenêtre Exécuter de Windows, un terminal ou PowerShell, et certaines visent les utilisateurs de Mac avec le Terminal.

La victime n'est pas négligente. La page ressemble à une vérification familière, les étapes ont l'air techniques et officielles, et tout se passe en quelques secondes.

## Le mécanisme, sans jargon

Un site, tout seul, ne peut rien installer sur votre ordinateur : les navigateurs sont faits pour l'empêcher. Alors la ruse consiste à **vous demander de le faire**.

```mermaid
flowchart LR
  P[La page] -->|le bouton copie| C[Votre presse-papiers]
  C -->|vous collez| R[Fenêtre Exécuter]
  R -->|elle exécute| M[Un programme]
  M -->|il vole| D[Mots de passe, sessions]
```

Chaque étape a l'air anodine : cocher une case, appuyer sur des touches, coller. Ensemble, elles veulent dire *« lance ce programme inconnu »*. Et comme c'est **vous** qui le faites, beaucoup de protections voient une action normale du propriétaire de l'ordinateur.

La règle tient en une phrase : **aucune vraie vérification ne vous demande jamais de coller quelque chose dans votre ordinateur.** Ni un contrôle anti-robot, ni une « réparation », ni une page d'assistance.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Chaîne typique** : la page écrit dans le presse-papiers en JavaScript, l'utilisateur ouvre `Win+R` (ou un terminal) et colle une ligne qui lance PowerShell, `mshta` ou équivalent, qui récupère une charge (souvent un voleur d'informations ou un outil d'accès à distance).
- **Durcissement** : désactivez la fenêtre Exécuter pour les utilisateurs standard quand elle n'est pas utile (stratégie de groupe), utilisez le mode de langage restreint de PowerShell et AppLocker/WDAC, et activez les règles de réduction de la surface d'attaque qui bloquent les scripts obfusqués et les processus enfants.
- **Détection** : alertez sur `explorer.exe` qui lance PowerShell, `mshta`, `curl` ou `cmd` suivi d'une activité réseau ; la clé de registre `RunMRU` garde ce qui a été tapé dans la fenêtre Exécuter.
- **Côté web** : si vous gérez un site, une politique de sécurité du contenu (CSP) et des contrôles d'intégrité sur les scripts tiers compliquent l'injection du faux contrôle. Surveillez l'apparition de scripts inattendus sur vos pages.
- **Mac** : le même schéma existe avec le Terminal et des lignes du type `curl | bash` ; un MDM peut restreindre le Terminal pour les non-développeurs.
</details>

## Pourquoi ça marche

- **Les contrôles anti-robot sont partout.** On coche des cases et on clique sur des photos de bus tous les jours sans réfléchir.
- **Ça a l'air technique.** Des raccourcis clavier, ça ressemble à ce que demanderait l'informatique.
- **L'urgence.** Des places, un document, une livraison : quelque chose qu'on veut tout de suite est de l'autre côté.
- **L'adresse est vraie.** Sur un site légitime piraté, le nom de domaine n'alerte pas.
- **Vous le lancez vous-même.** Votre propre action paraît légitime à beaucoup de protections.

## Les signaux

- Une vérification qui vous demande **d'appuyer sur des raccourcis clavier**, surtout Windows et R, ou d'ouvrir un terminal.
- N'importe quelle page qui vous demande de **coller** quelque chose dans votre ordinateur plutôt que dans la page.
- Une « réparation » proposée pour une **erreur que vous n'aviez pas** avant de visiter la page.
- Un contrôle anti-robot qui apparaît **après** avoir déjà coché une case, avec plus d'étapes que d'habitude.

## Ce qu'on fait

**Pour vous**
1. Si une page vous demande **d'appuyer sur des touches et de coller quelque chose**, fermez-la. C'est toute la ruse, et c'est toute la défense.
2. Ne collez jamais dans **la fenêtre Exécuter ou un terminal** ce qu'un site, un e-mail ou un inconnu vous a donné.
3. Si c'est déjà fait, **coupez internet** et appelez l'informatique ou une personne de confiance ; puis changez vos mots de passe depuis un autre appareil.

**Pour votre équipe ou votre entreprise**
1. **Dites la règle à voix haute**, en réunion et à l'arrivée des nouveaux : aucune vraie vérification ne demande de coller quelque chose dans son ordinateur.
2. Rendez **facile et sans honte** le signalement d'une page bizarre, même après avoir cliqué.
3. Montrez **une capture d'écran de la ruse** : on reconnaît ce qu'on a déjà vu une fois.

**Si vous êtes tech**
1. **Limitez la fenêtre Exécuter et les scripts** pour les comptes de tous les jours.
2. **Alertez sur ce qui démarre juste après un collage** : des scripts lancés depuis le bureau avec de l'activité réseau.
3. Si vous gérez des sites, **surveillez les scripts injectés** et verrouillez-les avec une CSP.

## Si c'est déjà arrivé

- **Débranchez l'ordinateur** du réseau tout de suite.
- **Appelez l'informatique** (au travail) ou une personne de confiance (à la maison) ; n'utilisez plus la machine.
- Depuis **un autre appareil**, changez les mots de passe de vos comptes importants, la messagerie d'abord, et déconnectez toutes les sessions.
- Surveillez vos **comptes bancaires** et activez la double authentification là où elle ne l'est pas encore (voir [l'épisode 12](/fr/la-double-authentification-nest-pas-magique/) pour ses limites).
- L'ordinateur doit être **nettoyé ou réinstallé** par quelqu'un qui sait faire, car un voleur de mots de passe a pu laisser une porte dérobée.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **Le Presse-papiers** vous place dans une billetterie de concerts fictive dont la page affiche un faux contrôle anti-robot. Dans **1. Je ne suis pas un robot**, vous lisez ce que le bouton met dans le presse-papiers, sans jamais le lancer, et vous trouvez d'où vient le bloc. Dans **2. Le guichet d'après**, vous retrouvez sur le poste d'une guichetière ce que la ligne a démarré. Et dans **3. La règle de la maison**, vous retirez le widget tiers du site, sans casser le paiement, et choisissez la phrase que tout le monde retiendra.

{{< alert "circle-info" >}}
**À retenir**

- Un site ne peut rien installer tout seul, alors il demande à vos mains de le faire.
- Aucune vraie vérification ne vous demande de coller quelque chose dans votre ordinateur.
- Touches + coller = on ferme la page.
{{< /alert >}}

*Prochain épisode, vendredi : une adresse par site.*

{{< hunt n=2 >}}

## Sources

- Microsoft Threat Intelligence, [Think before you Click(Fix): analyzing the ClickFix social engineering technique](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/) (août 2025)
- The Register, [ClickFix report coverage](https://www.theregister.com/2025/08/22/clickfix_report/) (août 2025)
