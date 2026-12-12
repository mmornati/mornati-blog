---
title: "Attaques ordinaires, épisode 18 : le mot de passe volé il y a quatre ans"
categories:
- security
tags:
- security
- infostealer
- passwords
- mfa
- credentials
- ordinary-attacks
date: '2027-01-19T08:00:00+01:00'
draft: false
slug: le-mot-de-passe-vole-il-y-a-quatre-ans
translationKey: ordinary-attacks-18
series:
- Attaques ordinaires
series_order: 18
cover: cover.jpg
showHero: true
description: "Il y a quatre ans, une copie gratuite d'un logiciel payant sur l'ordinateur familial ; en arrière-plan, un petit programme a copié tous les mots de passe enregistrés, dont un compte du travail ; quatre ans plus tard, quelqu'un s'en sert pour se connecter, et ça marche toujours. C'est ainsi qu'environ 165 clients d'une plateforme de données en ligne ont été volés en 2024, avec des mots de passe issus d'infections remontant à 2020, sur des comptes sans seconde étape. Comment fonctionnent les voleurs d'informations, pourquoi un mot de passe volé n'expire pas tout seul, et les trois verrous qui ferment la porte : une seconde étape partout, des appareils maîtrisés, et des mots de passe changés après une infection."
summary: "Les voleurs d'informations ne cassent rien : ils prennent discrètement ce que garde votre navigateur, et le paquet attend des années sur le marché. Comment de vieilles infections ont alimenté les vols de données de 2024 sur une plateforme en ligne, pourquoi près de la moitié des machines infectées contenant des accès pro n'étaient pas des appareils de l'entreprise, et comment rendre un vieux mot de passe inutile."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 18 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Il y a quatre ans, sur l'ordinateur familial du salon, quelqu'un installe une version « complète et gratuite » d'un logiciel de retouche photo normalement payant. Il marche parfaitement. Personne ne remarque rien.

En arrière-plan, en quelques secondes, un petit programme copie tout ce que retient le navigateur : 87 mots de passe enregistrés, un millier de cookies, les sessions ouvertes. Parmi eux, l'accès au compte professionnel d'un parent, utilisé une fois depuis la maison pour finir un dossier. Le paquet part.

Quatre ans plus tard, le mot de passe du compte pro n'a jamais été changé, et personne n'a activé de seconde étape. Quelqu'un s'en sert pour se connecter. Ça marche toujours.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-18-le-mot-de-passe-vole/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 18 : le mot de passe volé il y a quatre ans" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 108 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Des clients d'une plateforme de données en ligne, 2024.** Au printemps 2024, des attaquants se sont connectés aux comptes de clients de Snowflake, une plateforme de données en ligne très utilisée, et ont volé de gros volumes de données avant de réclamer des rançons. L'enquête de Mandiant a montré que la plateforme elle-même n'avait pas été piratée : [la majorité des identifiants venaient de vieilles infections par des voleurs d'informations](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion), certaines remontant à 2020, souvent sur des ordinateurs de prestataires ou personnels. Au moins 79,7 % des comptes utilisés avaient des identifiants déjà exposés, les comptes touchés n'avaient pas de double authentification, et environ 165 organisations ont été prévenues.
- **Pas des appareils de l'entreprise, 2025.** Le rapport annuel de Verizon sur les fuites a examiné les journaux de voleurs d'informations contenant des accès professionnels et a trouvé que [46 % de ces ordinateurs infectés n'étaient pas gérés par l'entreprise](https://www.helpnetsecurity.com/2025/04/23/verizon-2025-data-breach-investigations-report-dbir/), et contenaient à la fois des identifiants personnels et professionnels : ordinateurs familiaux, portables personnels, appareils dont personne au travail ne connaissait l'existence.

Dans les deux cas, l'attaque qui a fait mal en 2024 avait commencé des années plus tôt, sur un ordinateur que l'entreprise ne maîtrisait pas.

## Le mécanisme, sans jargon

Un **voleur d'informations** (infostealer) est un petit programme qui arrive avec quelque chose de tentant : un logiciel piraté, une triche pour un jeu, une fausse mise à jour, une extension « gratuite ». Il ne chiffre rien, n'affiche rien, ne casse rien. Il prend, en quelques secondes, **ce que garde le navigateur** : mots de passe enregistrés, cookies, sessions ouvertes, parfois des portefeuilles de cryptomonnaie et des fichiers. Puis, en général, il s'efface.

```mermaid
flowchart LR
  A[Logiciel piraté] --> B[Le voleur s'exécute]
  B --> C[Mots de passe, cookies, sessions copiés]
  C --> D[Journal vendu, revendu, en attente]
  D --> E[Des années après : connexion à un service]
  E -->|pas de seconde étape| F[Ça marche]
  E -->|seconde étape| G[Bloqué]
```

Le paquet, qu'on appelle un « log », est vendu sur des marchés dédiés, revendu, agrégé. Personne n'est pressé : **un mot de passe que personne n'a changé reste valable des années**. Un jour, quelqu'un trie les logs par noms de domaine intéressants et les essaie, un par un.

Trois verrous ferment cette porte :

1. **Une seconde étape sur chaque compte.** Le mot de passe seul n'ouvre plus rien. (Comme on l'a vu dans [l'épisode 12](/fr/la-double-authentification-nest-pas-magique/), toutes les secondes étapes ne se valent pas, mais n'importe laquelle vaut mieux qu'aucune.)
2. **Des appareils que vous maîtrisez.** Les comptes pro sur des appareils pro, où l'antivirus et les mises à jour sont gérés.
3. **Des mots de passe changés après une infection.** Quand un appareil est trouvé infecté, tout ce qu'il contenait est considéré comme volé, aujourd'hui, pas dans quatre ans.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Les familles de voleurs** (Lumma, RedLine, Vidar, StealC et leurs successeurs) sont vendues en service ; les logs contiennent identifiants enregistrés, cookies, saisie automatique, et souvent une capture d'écran et le profil du système. Les cookies de session permettent de contourner une MFA déjà validée : renouvelez les sessions, pas seulement les mots de passe.
- **Imposez la MFA au niveau du fournisseur d'identité** pour chaque SaaS, y compris les comptes locaux historiques et les comptes de service qui « ne peuvent pas » l'avoir ; les clients de Snowflake ont été touchés sur des comptes hors SSO.
- **Politiques réseau / listes d'IP autorisées** sur les plateformes de données et consoles d'administration, pour limiter d'où des identifiants valides fonctionnent.
- **Surveillance des fuites** : abonnez-vous à des flux de logs de voleurs ou à des services de notification de fuites pour vos domaines, puis forcez réinitialisation et révocation des sessions pour les comptes trouvés.
- **Confiance dans l'appareil** : un accès conditionnel qui exige un appareil géré ou conforme bloque une connexion depuis le PC familial, même avec le bon mot de passe.
- **Prestataires** : leurs portables sont votre surface d'attaque. Faites passer leur accès par votre fournisseur d'identité, avec MFA et contrôle de l'appareil, et limitez-le dans le temps.
</details>

## Pourquoi ça marche

- **Rien de visible ne se passe.** Pas de demande de rançon, pas d'ordinateur ralenti. Le vol est invisible le jour même.
- **Les mots de passe n'expirent pas.** Beaucoup de services ne demandent jamais d'en changer, et personne ne se souvient lesquels étaient enregistrés où.
- **« Juste une fois depuis la maison ».** Se connecter à un compte pro depuis un appareil personnel semble sans conséquence.
- **Les vieux comptes échappent aux règles.** L'authentification unique et la MFA sont ajoutées aux outils principaux, pas au vieux compte de service créé il y a cinq ans.
- **Le logiciel piraté est tentant.** C'est gratuit, ça marche, et le risque semble abstrait.

## Les signaux

- Une **alerte de connexion** depuis un pays ou un appareil inconnu, sur un compte que vous utilisez rarement.
- Une notification indiquant que votre adresse apparaît dans un **log de voleur ou une fuite**, venant d'un service de surveillance ou de votre service informatique.
- Un ordinateur sur lequel on a récemment lancé **un logiciel piraté, une triche de jeu ou une version « gratuite »** d'un outil payant.
- Des comptes pro qui **ne passent pas par** l'authentification unique de l'entreprise ou n'ont pas de seconde étape.
- Des **mots de passe enregistrés** dans le navigateur d'un ordinateur partagé ou familial.

## Ce qu'on fait

**Pour vous**
1. **Pas de logiciel piraté**, de triche de jeu ni de « version complète gratuite » sur un ordinateur où vous vous connectez à quoi que ce soit d'important.
2. Utilisez un **gestionnaire de mots de passe** plutôt que de laisser le navigateur tout enregistrer, et **un mot de passe différent par site** ([épisode 6](/fr/un-mot-de-passe-mille-portes/)).
3. Activez la **seconde étape** partout où elle existe, en commençant par la messagerie.
4. Si un ordinateur a été infecté, **changez les mots de passe depuis un autre appareil** et déconnectez toutes les sessions.

**Pour votre équipe ou votre entreprise**
1. **Les comptes pro uniquement sur des appareils pro**, ou sur des appareils personnels enrôlés et contrôlés par l'entreprise.
2. **La seconde étape obligatoire sur chaque service**, y compris les vieux et ceux hors authentification unique.
3. Donnez aux **prestataires** un accès via votre propre système d'identité, avec les mêmes règles, et une date de fin.

**Si vous êtes tech**
1. **Surveillez les flux de fuites et de logs de voleurs** pour vos domaines, et réinitialisez ce qu'on y trouve.
2. **Expirez sessions et jetons** en même temps que les mots de passe.
3. Restreignez les plateformes de données et consoles d'administration aux **réseaux connus et appareils conformes**.

## Si c'est déjà arrivé

- **Changez le mot de passe** de chaque compte que contenait l'ordinateur infecté, depuis un appareil sain, en commençant par la messagerie et les comptes pro.
- **Déconnectez toutes les sessions** et révoquez les jetons : sur certains services, un cookie volé continue de marcher après un changement de mot de passe.
- **Nettoyez ou réinstallez** l'ordinateur infecté avant de vous en resservir pour quoi que ce soit d'important.
- **Prévenez votre service informatique** si un compte pro en faisait partie, même des années après : il regardera ce qui a été consulté.
- Vérifiez que les **options de récupération** (téléphone, adresse de secours) n'ont pas été modifiées.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 22 : le mot de passe du salon** s'inspire des vols de 2024. Dans **1. Le portable du prestataire**, vous ouvrez l'archive laissée par un logiciel espion sur un ordinateur personnel, dans **2. Sans seconde étape**, vous arrêtez les copies en révoquant le bon identifiant, et dans **3. Les lieux sûrs**, vous changez la serrure et répondez à la demande de rançon.

{{< alert "circle-info" >}}
**À retenir**

- Un voleur d'informations prend ce que garde le navigateur, sans bruit, et le paquet attend des années.
- Un mot de passe volé n'expire pas tout seul.
- Une seconde étape partout, les comptes pro sur des appareils pro, et tout changer après une infection.
{{< /alert >}}

*Prochain épisode, jeudi : l'agent IA qui a trop de droits.*

## Sources

- Mandiant (Google Cloud), [UNC5537 targets Snowflake customer instances for data theft and extortion](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion) (juin 2024)
- Help Net Security, [Verizon 2025 Data Breach Investigations Report](https://www.helpnetsecurity.com/2025/04/23/verizon-2025-data-breach-investigations-report-dbir/) (avril 2025)
