---
title: "Attaques ordinaires, épisode 24 : « ça marche » ne veut pas dire « c'est sûr »"
categories:
- security
tags:
- security
- vibe-coding
- ai
- access-control
- web-security
- ordinary-attacks
date: '2027-01-31T08:00:00+01:00'
draft: false
slug: ca-marche-ne-veut-pas-dire-cest-sur
translationKey: ordinary-attacks-24
series:
- Attaques ordinaires
series_order: 24
cover: cover.jpg
showHero: true
description: "En un week-end, avec un assistant de code, vous construisez l'appli de réservation de votre club : inscription, connexion, paiements, ça marche ; lundi, un membre ouvre les outils du navigateur, trouve une clé dans la page, et la base de données répond à n'importe qui. En 2026, un réseau social construit avec l'IA a laissé sa base ouverte de cette façon, environ 1,5 million de clés d'accès lisibles par tous ; en 2025, le portail d'administration d'un chatbot de recrutement gardait un compte de test au mot de passe 123456. Pourquoi « est-ce que ça marche ? » et « est-ce que c'est sûr ? » sont deux tests différents, pourquoi les assistants réussissent le premier, et le test de l'inconnu à faire avant que de vraies personnes s'inscrivent."
summary: "Les assistants de code font vite des applis qui marchent. Qu'elles soient sûres, c'est un autre test que personne n'a demandé. Une base ouverte derrière une clé publique, un compte de test au mot de passe 123456, et les vérifications simples qui séparent une démo d'un outil à qui l'on peut confier des données."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 24 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

En un week-end, avec un assistant de code, vous construisez l'appli de réservation de votre club de sport. Vous décrivez ce que vous voulez ; il écrit le code. L'inscription marche. La connexion marche. Réserver un terrain marche. Les paiements marchent. Vous testez tout deux fois. **Ça marche.**

Lundi, le club envoie le lien. Quatre cents membres s'inscrivent en une semaine. Tout le monde est content.

Puis un membre qui travaille dans l'informatique ouvre les outils de développement du navigateur, par curiosité. Dans la page, il y a une clé de base de données. Avec cette clé, et sans être connecté, la base répond à tout : le nom, l'e-mail et le téléphone de chaque membre, chaque réservation, chaque message.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-24-ca-marche/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 24 : « ça marche » ne veut pas dire « c'est sûr »" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 96 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Un réseau social construit avec l'IA, 2026.** En février 2026, des chercheurs de Wiz [ont découvert que Moltbook](https://www.wiz.io/fr-fr/blog/exposed-moltbook-database-reveals-millions-of-api-keys), un réseau social pour agents IA construit en grande partie avec l'aide de l'IA, avait la clé de sa base dans le code de la page et les règles d'accès de cette base désactivées. N'importe qui pouvait lire et écrire dans la base de production : environ **1,5 million** de clés d'accès d'API, des dizaines de milliers d'adresses e-mail, et des messages privés, dont certains contenaient les clés d'autres services. Le problème a été corrigé après le signalement, et Wiz n'a trouvé aucun signe d'abus auparavant.
- **Le portail d'un chatbot de recrutement, 2025.** Mi-2025, deux chercheurs en sécurité ont découvert que le portail d'administration du chatbot de recrutement utilisé par une grande chaîne de restauration gardait **un compte de test dont l'identifiant et le mot de passe étaient « 123456 »**, sans second facteur. À l'intérieur, les candidatures étaient numérotées les unes après les autres : changer le numéro affichait celle de quelqu'un d'autre. Les chercheurs ont dit que des dizaines de millions de candidatures étaient accessibles ; l'éditeur, Paradox.ai, a affirmé que seule une poignée avait réellement été consultée, par les chercheurs, et a fermé le compte le jour même ([SecurityWeek](https://www.securityweek.com/mcdonalds-chatbot-recruitment-platform-leaked-64-million-job-applications/)).

Aucune des deux applis n'était « cassée ». Les deux marchaient parfaitement pour les gens à qui elles étaient destinées. Elles n'avaient simplement jamais été testées par quelqu'un à qui elles n'étaient pas destinées.

## Le mécanisme, sans jargon

Il y a deux tests, et ce ne sont pas les mêmes.

- **« Est-ce que ça marche ? »**, c'est **vous** qui le testez, connecté, en faisant ce que vous aviez prévu : s'inscrire, réserver, payer. Si ça marche, vous le voyez tout de suite.
- **« Est-ce que c'est sûr ? »**, c'est **quelqu'un d'autre**, ou **personne de connecté**, qui le teste en demandant ce qui n'est pas à lui : la réservation d'un autre membre, la liste complète, la page d'administration. Si ça répond, vous ne voyez rien, à moins d'essayer.

```mermaid
flowchart LR
  A[Vous, connecté] -->|votre réservation| OK[Ça marche ✓]
  B[Quelqu'un d'autre] -->|votre réservation| Q{Le serveur vérifie ?}
  N[Personne de connecté] -->|toute la liste| Q
  Q -->|non| L[Ça répond : fuite]
  Q -->|oui| R[Refusé ✓]
```

Les assistants de code sont très bons au premier test : ils écrivent ce que vous décrivez, et vous décrivez ce qui doit se passer. Ils font rarement le second tout seuls, parce que personne ne décrit ce qui *ne doit pas* se passer. Alors on le saute, et l'appli part en ligne.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Les droits vérifiés côté serveur, à chaque requête** : le client ne décide de rien. Les plateformes de backend en service (Supabase, Firebase et consorts) ne sont sûres avec une clé publique que si la sécurité au niveau des lignes ou les règles de sécurité sont **activées et testées**.
- **Propriété des objets (IDOR/BOLA)** : chaque `GET /reservations/123` doit vérifier que 123 appartient à l'appelant. Des identifiants séquentiels rendent le trou évident, des identifiants aléatoires ne font que le cacher.
- **Les secrets hors du bundle** : seules les clés vraiment publiques dans le code client ; les clés de service restent côté serveur. Scannez le bundle construit, pas seulement le dépôt.
- **Comptes de test et de démo** : supprimez-les avant le lancement, ou au moins désactivez-les en production, et exigez la double authentification sur tout compte admin.
- **Test à deux utilisateurs en CI** : un test automatique qui se connecte en tant qu'utilisateur B et essaie de lire les données de A, plus un sans session. Ça attrape la plupart de ces trous.
- **Demandez-le** : demandez explicitement à l'assistant les règles d'accès et des tests négatifs, puis relisez-les vous-même.
</details>

## Pourquoi ça marche

- **Les démos ne testent que le chemin heureux.** On montre ce que ça fait, pas ce que ça refuse.
- **L'assistant suit la description.** Personne n'a écrit « et les membres ne doivent pas voir les données des autres ».
- **Les réglages par défaut sont permissifs.** Beaucoup de backends démarrent ouverts pour que la première démo marche.
- **La vitesse efface la relecture.** Construit en un week-end, utilisé lundi : il n'y a pas eu de moment pour un second regard.
- **Les restes de test restent.** Le compte de démo, l'admin de test, la page de débogage : pratiques, oubliés.

## Les signaux

- Des **clés ou secrets** visibles dans le code source de la page ou dans les requêtes réseau.
- Des données qui se chargent **sans être connecté**, ou en changeant un numéro dans l'adresse.
- Des **comptes de test ou de démo** encore actifs en production.
- Personne d'autre que l'auteur n'a **jamais essayé de le casser**.
- Des règles d'accès décrites comme « l'appli n'affiche que vos données », c'est-à-dire que **l'écran** les cache, pas le serveur.

## Ce qu'on fait

**Pour vous**
1. Avant la mise en ligne, **créez un deuxième compte** et essayez de voir les données du premier. Puis essayez **sans être connecté**.
2. Demandez à l'assistant : *« Qui peut lire cette table ? Montre-moi les règles, et un test où un autre utilisateur est refusé. »*
3. Ne mettez pas les **données de vraies personnes** dans une appli que personne d'autre n'a relue.

**Pour votre équipe ou votre entreprise**
1. **Quelqu'un d'autre relit** avant que de vraies personnes s'inscrivent, même pour un petit outil interne.
2. **Les comptes de test et de démo disparaissent** avant le lancement ; les comptes admin ont un second facteur.
3. Gardez une courte **liste « avant mise en ligne »** : règles d'accès, secrets, comptes de test, sauvegardes.

**Si vous êtes tech**
1. **Vérifiez les droits côté serveur** pour chaque requête et chaque objet.
2. **Gardez les secrets hors de la page**, et scannez bundles et dépôts avant chaque version.
3. Ajoutez des **tests négatifs** (autre utilisateur, sans session) dans la chaîne d'intégration.

## Si c'est déjà arrivé

- **Fermez d'abord la porte** : activez les règles d'accès, changez les clés exposées, désactivez les comptes de test.
- **Lisez les journaux** pour savoir qui a accédé à quoi, et quand ; conservez-les.
- **Changez chaque secret** qui était lisible, y compris les clés d'autres services trouvées dans les données.
- **Évaluez et notifiez** : si des données personnelles ont été exposées, les obligations habituelles s'appliquent (CNIL sous 72 h, et les personnes concernées si le risque est élevé).
- **Dites clairement aux utilisateurs** ce qui s'est passé et ce qu'ils doivent faire.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la **Saison 12 : le prototype** raconte exactement cette histoire : une appli d'entraide entre voisins écrite en un week-end avec un assistant de code, quatre cents inscrits, et une semaine d'audit sur ce que personne n'a relu : **1. La clé dans le paquet**, **2. Toutes les lignes à tout le monde**, **3. Le compte de démo**, **4. La conversation partagée**, puis **5. Relire ce que l'IA a écrit** et **6. Écrire les règles**. Dans la boutique communautaire, le **Dossier 43 : le compte de recette** s'inspire du chatbot de recrutement de 2025 : un compte de test ouvert depuis des années, et **2. À qui est ce dossier**, où chaque candidature n'est qu'un numéro.

{{< alert "circle-info" >}}
**À retenir**

- « Ça marche », c'est votre test. « C'est sûr », c'est le test d'un inconnu. Faites les deux.
- Un deuxième compte, puis personne de connecté : s'ils voient vos données, ce n'est pas prêt.
- Les comptes de test et les clés visibles ne partent pas en ligne.
{{< /alert >}}

*Prochain épisode, mardi : le placard ouvert dans le cloud.*

## Sources

- Wiz, [Hacking Moltbook: the AI social network any human can control](https://www.wiz.io/fr-fr/blog/exposed-moltbook-database-reveals-millions-of-api-keys) (février 2026)
- SecurityWeek, [McDonald's chatbot recruitment platform leaked 64 million job applications](https://www.securityweek.com/mcdonalds-chatbot-recruitment-platform-leaked-64-million-job-applications/) (juillet 2025)
- Malwarebytes, [McDonald's AI bot spills data on job applicants](https://www.malwarebytes.com/blog/news/2025/07/mcdonalds-ai-bot-spills-data-on-job-applicants) (juillet 2025)
