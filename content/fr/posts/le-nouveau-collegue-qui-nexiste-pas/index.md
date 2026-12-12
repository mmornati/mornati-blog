---
title: "Attaques ordinaires, épisode 34 : le nouveau collègue qui n'existe pas"
categories:
- security
tags:
- security
- hiring
- identity
- remote-work
- ordinary-attacks
date: '2027-02-20T08:00:00+01:00'
draft: false
slug: le-nouveau-collegue-qui-nexiste-pas
translationKey: ordinary-attacks-34
series:
- Attaques ordinaires
series_order: 34
cover: cover.jpg
showHero: true
description: "Un excellent candidat à distance : un CV solide, un entretien vidéo fluide, de bonnes références. Lundi, l'entreprise envoie l'ordinateur portable, à une adresse qui a changé au dernier moment. Sauf que le collègue n'existe pas : le visage, le nom et le parcours étaient empruntés. En 2024, une entreprise de sécurité a raconté que le portable d'une telle recrue avait tenté de charger un logiciel malveillant en quelques minutes, et en 2025 le FBI a prévenu que de faux employés à distance, une fois démasqués, exigeaient des rançons pour les données volées. Comment les fausses recrues passent, les petits signaux, et les vérifications qui restent aimables."
summary: "De faux employés à distance, avec des identités empruntées, se font embaucher, reçoivent un portable et les accès qui vont avec. Ce qu'ont vu une entreprise de sécurité et le FBI, pourquoi l'embauche à distance a des failles, et les vérifications d'identité, d'envoi et d'accès qui les ferment sans transformer l'arrivée en interrogatoire."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 34 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Un excellent candidat à distance. Un CV solide, un entretien vidéo fluide, de bonnes références. L'équipe est soulagée : le poste était ouvert depuis des mois.

Lundi, l'entreprise envoie l'ordinateur portable. L'adresse de livraison a changé au dernier moment, mais ça arrive : les gens déménagent.

Sauf que **le collègue n'existe pas**. Le visage, le nom et le parcours étaient empruntés. Et le portable, avec ses accès au code, aux clients et aux outils internes, est maintenant entre d'autres mains.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-34-le-collegue/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 34 : le nouveau collègue qui n'existe pas" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 97 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **KnowBe4, 2024.** L'entreprise de sensibilisation à la sécurité [a raconté publiquement](https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us) avoir embauché un ingénieur logiciel à distance qui avait passé les entretiens vidéo et les vérifications d'antécédents, avec une identité volée et une photo retouchée. Peu après l'allumage du Mac qu'elle avait envoyé, celui-ci a commencé à tenter de charger un logiciel malveillant. Les outils de sécurité de l'entreprise l'ont repéré et l'équipe a isolé le portable en une demi-heure environ. L'entreprise affirme, dans sa [FAQ de suivi](https://blog.knowbe4.com/north-korean-fake-it-worker-faq), qu'aucune donnée n'a été compromise et que le logiciel malveillant n'a pas été exécuté. L'enquête, avec le FBI, a relié la personne à un réseau nord-coréen.
- **L'alerte du FBI, 2025.** Dans un [avis public](https://www.ic3.gov/PSA/2025/PSA250123), le FBI a prévenu que des informaticiens nord-coréens embauchés à distance par des entreprises volaient des données et du code source, et qu'une fois démasqués, certains **exigeaient une rançon** pour ne pas les publier.

Ces réseaux s'appuient sur **l'identité de vraies personnes**, sur des complices qui reçoivent les portables dans une « ferme d'ordinateurs » et les gardent allumés, et sur des outils de prise de main à distance pour travailler depuis ailleurs.

## Le mécanisme, sans jargon

L'embauche à distance, c'est **une chaîne de vérifications faites de loin** : une pièce d'identité, un appel vidéo, un appel téléphonique, une référence. Chacune peut être empruntée ou truquée.

```mermaid
flowchart LR
  C[CV et identité empruntée] --> I[Entretien vidéo, caméra souvent coupée ou remplaçant]
  I --> H[Embauché]
  H --> L[Portable envoyé à une autre adresse]
  L --> R[Outils de prise de main dès le premier jour]
  R --> A[Accès au code, aux données, aux clients]
```

Personne n'a besoin d'entrer par effraction. L'entreprise **ouvre la porte elle-même**, envoie les clés, et donne les accès dont un nouvel employé a besoin. Ce qui trahit le stratagème, ce n'est pas un gros indice, mais **de petits détails qui ne collent pas**.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Identité** : vérification du document avec contrôle du vivant (liveness), faite par les RH ou un prestataire au moment de l'offre ; rapprocher l'identité des données de paie, fiscales et bancaires (un compte bancaire à un autre nom est un indice classique).
- **Entretiens** : caméra allumée au moins pour une partie du processus ; un court exercice technique en direct ; attention aux décalages, à une voix qui ne colle pas, aux réponses lues sur un écran.
- **Envoi** : n'envoyer le portable qu'à l'adresse vérifiée à l'embauche ; tout changement passe par une deuxième vérification ; transporteur qui exige la pièce d'identité du destinataire.
- **Poste de travail** : bloquer les outils de prise de main non approuvés (RMM, bureau à distance) et les boîtiers IP-KVM ; alerter quand un nouvel appareil se connecte depuis un pays, un hébergeur ou une sortie VPN inattendus.
- **Accès** : moindre privilège pour les nouveaux, qui grandit avec le temps ; pas de production ni de données clients les premières semaines sans besoin.
- **Surveillance** : clonages massifs de code ou téléchargements de données, plusieurs comptes utilisés depuis le même appareil, connexions à des heures qui ne collent pas avec le fuseau annoncé.
- **Départ** : quand vous en trouvez un, tout révoquer d'un coup, conserver les preuves, et s'attendre à une tentative d'extorsion ; signaler aux autorités.
</details>

## Pourquoi ça marche

- **Le recrutement à distance est devenu normal.** Personne ne s'attend à se rencontrer.
- **Les talents sont rares.** Un bon candidat est bienvenu, et on va vite.
- **Les identités se vendent.** De vrais noms, de vrais documents, de vrais parcours.
- **L'arrivée doit être rapide.** On donne les accès vite pour que les gens commencent.
- **On excuse les petites bizarreries.** Une caméra en panne, un déménagement, une mauvaise connexion.

## Les signaux

- Une caméra **toujours coupée**, ou un visage qui ne ressemble pas tout à fait à la photo.
- Une **adresse de livraison** qui change au dernier moment.
- Des **outils de prise de main à distance** installés dès le premier jour.
- Un nouveau collègue qui demande **des accès dont il n'a pas besoin**.
- Des horaires de travail **qui ne collent pas** avec son fuseau horaire, ou un compte bancaire à un autre nom.

## Ce qu'on fait

**Pour vous**
1. Si un nouveau collègue **ne montre jamais son visage**, esquive les questions simples, ou demande des accès inutiles, **parlez-en à votre responsable**.
2. Ne partagez jamais votre compte ni vos codes pour « l'aider à démarrer ».
3. Pas besoin d'accuser : décrivez ce que vous avez vu.

**Pour votre équipe ou votre entreprise**
1. **Vérifiez vraiment l'identité** au moment de l'offre, avec un contrôle du vivant.
2. **N'envoyez le portable qu'à l'adresse vérifiée** ; tout changement passe par une deuxième vérification.
3. **Rencontrez-vous une fois en personne** si possible, ou au moins exigez la caméra allumée.

**Si vous êtes tech**
1. Donnez aux nouveaux **le minimum d'accès** pour commencer.
2. **Bloquez les outils de prise de main** non approuvés.
3. **Alertez** sur un portable qui se connecte depuis des endroits ou des sorties VPN inattendus.

## Si c'est déjà arrivé

- **Révoquez tous les accès** d'un coup : comptes, jetons, clés SSH, rôles cloud.
- **Récupérez ou effacez** le portable à distance, et conservez les preuves.
- **Établissez ce qui a été consulté** : dépôts clonés, données téléchargées, systèmes touchés.
- **Attendez-vous à une extorsion** : ne négociez pas seul ; portez plainte.
- Reprenez la chaîne d'embauche pour voir où elle aurait pu s'arrêter.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 44 : le premier jour** de la boutique communautaire s'inspire de l'histoire de l'entreprise de sécurité : **1. Le portable du nouveau**, où vous lisez le poste et l'isolez, et **2. L'embauche, à l'envers**, où vous reprenez l'embauche pas à pas pour voir où elle aurait pu s'arrêter. La dernière mission raconte les faits, sources à l'appui.

{{< alert "circle-info" >}}
**À retenir**

- Embaucher, c'est aussi ouvrir une porte.
- Vérifiez qui est derrière, aimablement mais vraiment.
- Le minimum d'accès au début : la confiance grandit avec le temps.
{{< /alert >}}

*Prochain épisode, lundi : les scripts des autres.*

## Sources

- KnowBe4, [How a North Korean Fake IT Worker Tried to Infiltrate Us](https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us) (juillet 2024)
- KnowBe4, [Frequently Asked Questions About KnowBe4's Fake IT Worker Blog](https://blog.knowbe4.com/north-korean-fake-it-worker-faq) (2024)
- FBI, [North Korean IT Workers Conducting Data Extortion](https://www.ic3.gov/PSA/2025/PSA250123), PSA I-012325-PSA (janvier 2025)
