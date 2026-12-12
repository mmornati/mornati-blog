---
title: "Attaques ordinaires, épisode 5 : le téléphone de mamie, cinq SMS en trois jours"
categories:
- security
tags:
- security
- cybersecurity
- smishing
- scams
- sim-swap
- voice-cloning
- ordinary-attacks
date: '2026-12-24T08:00:00+01:00'
draft: false
slug: le-telephone-de-mamie-cinq-sms-en-trois-jours
translationKey: ordinary-attacks-05
series:
- Attaques ordinaires
series_order: 5
cover: cover.jpg
showHero: true
description: "Un colis avec 1,99 € de frais, une petite-fille sur un « nouveau numéro » qui a besoin de 480 € aujourd'hui, un message vocal avec sa voix, et un SMS de l'opérateur au sujet d'une nouvelle carte SIM. Cinq SMS en trois jours sur le téléphone d'une femme de 74 ans, trois arnaques et deux vrais messages. En Australie, plus de 1 150 personnes se sont fait avoir par le message « Hi Mum » en sept mois de 2022 ; au Royaume-Uni, les changements de SIM non demandés ont été multipliés par onze en 2024. Pourquoi un nom, un lien ou une voix ne prouvent rien, la seule règle qui marche, et ce qu'on met en place en famille."
summary: "Dimanche chez mamie : cinq SMS en trois jours, tous dans les mêmes bulles. Un colis, une petite-fille avec un nouveau numéro et une facture urgente, un message vocal avec sa voix, et un vrai message de l'opérateur, le plus dangereux de tous. Pourquoi rien de tout ça ne prouve qui écrit, la règle qui marche pour tout le monde, et le mot de code familial."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 5 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Dimanche après-midi, chez Odile. Soixante-quatorze ans, un smartphone depuis deux ans, et elle vous le tend au-dessus d'une part de tarte : « Tu peux regarder ? J'ai reçu des messages bizarres. »

Cinq SMS en trois jours :

> *ColisPlus : votre colis n'a pas pu être livré (frais de 1,99 €). Reprogrammez sous 24 h : colisplus-suivi.example*

> *Coucou mamie c'est Léa, j'ai cassé mon téléphone, c'est mon nouveau numéro. Tu peux m'aider ? J'ai une facture de 480 € à payer aujourd'hui, je te rembourse lundi. Ne dis rien à maman stp*

> *Mamie tu es là ? C'est urgent. Je t'envoie le RIB*

> *Nordtel : votre demande de nouvelle carte SIM est enregistrée. Activation sous 24 h. Ce n'est pas vous ? Appelez le service client.*

Et un message de sa banque avec un code de validation, de vendredi. Il y a aussi un message vocal de neuf secondes : « Mamie c'est moi, c'est Léa. S'il te plaît ne rappelle pas, je peux pas parler. Écris-moi. » Odile dit que c'est bien sa voix. C'est ça qui lui a fait peur.

Elle n'a rien payé. Elle n'attendait pas de colis, et avant d'envoyer 480 €, elle a appelé sa fille.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-05-telephone-de-mamie/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 5 : le téléphone de mamie" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 100 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

Odile est inventée ; les trois pièges de son téléphone, non.

- **L'enfant au nouveau numéro.** En Australie, l'autorité de la consommation a compté [plus de 1 150 victimes du message « Hi Mum » sur les sept premiers mois de 2022](https://www.scamwatch.gov.au/about-us/news-and-alerts/accc-warning-of-suspicious-messages-as-%E2%80%9Chi-mum%E2%80%9D-scams-spike), pour 2,6 millions de dollars australiens perdus. Le scénario était toujours le même : un téléphone cassé, un nouveau numéro, une facture urgente, et une demande de garder le secret.
- **La voix.** En mars 2023, la Federal Trade Commission américaine a prévenu que [les escrocs utilisent le clonage de voix dans les fausses urgences familiales](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) : un court extrait publié en ligne suffit pour faire dire autre chose à une voix. Une vraie conversation est plus difficile à imiter, c'est pour ça que le message vocal de l'histoire dit « ne rappelle pas, écris-moi ».
- **La carte SIM.** Au Royaume-Uni, le service de prévention de la fraude Cifas a enregistré [près de 3 000 changements de SIM que personne n'avait demandés en 2024, contre 289 l'année précédente](https://www.cifas.org.uk/newsroom/huge-surge-see-sim-swaps-hit-telco-and-mobile), onze fois plus. Quelqu'un convainc un opérateur de passer votre numéro sur une nouvelle carte, et à partir de là vos appels et vos SMS arrivent chez lui. Y compris les codes que votre banque vous envoie.

Le SMS du colis est le plus courant de tous et n'a pas besoin d'étude : c'est un numéro de carte bancaire qu'il vise, pas 1,99 €.

## Le mécanisme, sans jargon

Sur un téléphone, tous les messages arrivent dans la même bulle. Trois choses qui ressemblent à des preuves ne prouvent rien :

- **Le nom de l'expéditeur.** « ColisPlus », « Nordtel » ou « Votre banque » à la place du numéro, c'est un texte libre : celui qui envoie le message le choisit. Il peut même tomber dans le même fil que les vrais messages de cet expéditeur.
- **Le lien.** Un site peut s'appeler `colisplus-suivi.example` sans avoir aucun rapport avec le transporteur. Le nom dans l'adresse, c'est celui qui l'a acheté qui le choisit.
- **La voix.** Quelques secondes de vidéo publiées par un petit-enfant suffisent pour en faire une copie qui dit autre chose. Elle ne tient pas une conversation, alors elle l'évite.

Ce qui marche encore, c'est un **chemin que l'autre n'a pas choisi** : le numéro déjà dans le carnet, l'adresse qu'on tape soi-même, le numéro inscrit sur la facture.

```mermaid
flowchart LR
  M[Un message demande de l'argent ou un code] --> Q{Comment vérifier ?}
  Q -->|Répondre, ou appeler le numéro du message| X[On tombe sur l'escroc]
  Q -->|Appeler le numéro qu'on avait déjà| OK[On tombe sur la vraie personne]
```

Le quatrième message est différent : il est vrai. Quelqu'un est entré dans une boutique de l'opérateur avec une copie de pièce d'identité au nom d'Odile et a demandé une nouvelle carte SIM. Une fois activée, l'ancienne carte s'arrête, et la nouvelle reçoit ses appels et ses SMS, y compris le code que sa banque envoie pour valider un paiement. C'est pour ça que le message « ce n'est pas vous ? » est le plus important des cinq, et qu'il se vérifie au numéro de la facture, pas à celui du message.

<details>
<summary><strong>Pour les techs</strong></summary>

- Les **noms d'expéditeur** des SMS sont alphanumériques et non authentifiés dans la plupart des pays. Certains (Singapour, ou le Royaume-Uni avec son SMS SenderID Protection Registry) bloquent les noms de marque protégés envoyés par des expéditeurs non enregistrés, mais rien ne le garantit de bout en bout.
- Le **SIM swap** et la **portabilité frauduleuse** sont des prises de contrôle de compte chez l'opérateur, pas sur le téléphone. La défense est un code client ou un verrou de portabilité, que la plupart des opérateurs proposent sur demande. Les règles de portabilité varient selon les pays.
- Les **codes à usage unique par SMS** sont liés au numéro, pas à l'appareil. Un changement de SIM les donne à l'attaquant. Pour les comptes importants de la famille (la messagerie d'abord, puis la banque), passez à une application d'authentification ou à des clés d'accès, et vérifiez que la récupération ne retombe pas sur le SMS.
- Le **clonage de voix** demande quelques secondes d'audio propre. Les vidéos publiques des enfants et petits-enfants suffisent. Un mot de code familial est un secret partagé à l'avance : zéro technique, et ça marche.
- Signalez les SMS frauduleux : transférez-les au **33700** en France (au **7726** au Royaume-Uni et aux États-Unis). Les opérateurs s'en servent pour bloquer numéros et adresses pour tout le monde.
</details>

## Pourquoi ça marche

- **Ça joue sur l'affection et sur la routine.** Un petit-enfant en difficulté, un colis en retard : deux situations où on veut aider ou régler vite.
- **Le secret est intégré.** « Ne dis rien à maman » n'est là que pour une raison : empêcher la seule chose qui casse l'arnaque, vérifier auprès de quelqu'un d'autre.
- **L'urgence ne laisse pas le temps.** « Aujourd'hui », « sous 24 h », « c'est urgent » : chaque message est écrit pour qu'on agisse avant de réfléchir.
- **Le vrai et le faux sont mélangés.** Les vrais messages de la banque et de l'opérateur sont à côté des faux, dans la même application, avec la même allure. Le message de la SIM était vrai, et c'était le moins inquiétant en apparence.
- **La voix était la preuve à laquelle on se fiait.** Pendant des décennies, reconnaître une voix suffisait. Ce n'est plus le cas, et la plupart des gens ne le savent pas encore.

## Les signaux

- Un **nouveau numéro** d'un proche, suivi vite d'une demande d'argent.
- Une demande de **garder le secret**, ou de ne pas appeler.
- De **petits frais** à payer par lien pour un colis, une amende ou un péage qu'on n'attendait pas.
- Un message de votre **opérateur au sujet d'une carte SIM** ou d'un transfert de numéro que vous n'avez pas demandé.
- Votre téléphone affiche soudain **« pas de service »** ou « appels d'urgence uniquement » alors que les autres autour captent : votre numéro a peut-être changé de carte.

## Ce qu'on fait

**Pour vous**
1. Un SMS qui demande de l'argent ou un code : on ne répond pas, on rappelle la personne **au numéro qu'on avait déjà**. Si elle a vraiment changé de téléphone, elle comprendra.
2. Ne suivez jamais un lien reçu par SMS pour payer quelque chose. Ouvrez l'application du transporteur ou de la banque, ou tapez l'adresse vous-même.
3. Un message de votre opérateur ou de votre banque que vous ne comprenez pas : appelez le numéro de votre facture ou de votre carte, jamais celui du message.

**Pour la famille**
1. Convenez d'un **mot de code**, à voix haute, autour d'un repas, jamais par écrit. Qui demande de l'argent en urgence doit le connaître.
2. Dites-le clairement aux parents et aux grands-parents : « Je ne te demanderai jamais d'argent par SMS. Si ça arrive, appelle-moi. »
3. Prenez l'habitude de signaler : transférez les SMS frauduleux au **33700**, puis bloquez l'expéditeur.

**Si vous êtes le tech de la famille**
1. Appelez l'opérateur de chaque proche avec lui et demandez un **code ou un verrou contre le changement de carte SIM et le transfert de ligne**. Personne ne le propose, il faut le demander.
2. Remplacez les codes par SMS par une application d'authentification ou des clés d'accès sur la messagerie et la banque, en commençant par la messagerie : c'est elle qui réinitialise tout le reste.
3. Vérifiez les options de récupération des comptes : un numéro de téléphone de secours est une cible de SIM swap.

## Si c'est déjà arrivé

- **De l'argent envoyé ?** Appelez la banque tout de suite au numéro de la carte : un virement peut parfois être arrêté dans les heures qui suivent. Puis portez plainte, la banque en aura besoin.
- **Numéro de carte tapé sur une page de paiement ?** Faites opposition depuis l'application de la banque ou au numéro au dos de la carte, et surveillez vos relevés.
- **Téléphone soudain sans réseau ?** Appelez l'opérateur depuis un autre téléphone tout de suite : si une nouvelle SIM a été activée, il peut l'annuler. Ensuite, changez le mot de passe de votre messagerie et de votre banque depuis un appareil de confiance.
- Gardez les messages et les numéros : ce sont des preuves, et ils aident à bloquer la vague suivante.

## Le vivre dans BREACH

Dans la saison 10 de [BREACH](https://breach-game.github.io/breach/), **La maison**, la mission **5. Le colis et la voix** vous met exactement à la table de cuisine d'Odile. Vous lisez ses cinq SMS avec la commande `sms`, qui montre ce que l'écran d'un téléphone ne dit pas (le vrai expéditeur, où mène vraiment un lien). Vous appelez Léa au numéro du carnet, pas à celui du message, puis l'opérateur au numéro de la facture, pour annuler la carte SIM que quelqu'un d'autre a demandée. Le débrief se termine par une fiche « à faire chez toi », et la mission suivante passe au compte qui réinitialise tous les autres : la messagerie de la famille.

{{< alert "circle-info" >}}
**À retenir**

- Un nom, un lien, une voix : rien de tout ça ne prouve qui écrit.
- On vérifie par un chemin que l'autre n'a pas choisi : le numéro qu'on avait déjà, l'adresse qu'on tape soi-même.
- Un mot de code familial et un verrou SIM chez l'opérateur, c'est dix minutes, et ça arrête la plupart de ces arnaques.
{{< /alert >}}

*Prochain épisode, samedi : un mot de passe, mille portes.*

## Sources

- ACCC / Scamwatch, [ACCC warning of suspicious messages as "Hi Mum" scams spike](https://www.scamwatch.gov.au/about-us/news-and-alerts/accc-warning-of-suspicious-messages-as-%E2%80%9Chi-mum%E2%80%9D-scams-spike) (août 2022)
- Federal Trade Commission (États-Unis), [Scammers use AI to enhance their family emergency schemes](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) (mars 2023)
- Cifas, [1,055% surge in unauthorised SIM swaps as mobile and telecoms sector hit hard by rising fraud](https://www.cifas.org.uk/newsroom/huge-surge-see-sim-swaps-hit-telco-and-mobile) (mai 2025)
