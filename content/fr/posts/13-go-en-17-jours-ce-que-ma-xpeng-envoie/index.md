---
title: "13 Go en 17 jours : ce que ma XPENG envoie, et la réponse de XPENG"
categories:
- smart-home
tags:
- xpeng
- electric-car
- privacy
- gdpr
- data-act
- networking
- monitoring
date: '2027-02-19T09:00:00+01:00'
draft: false
slug: 13-go-en-17-jours-ce-que-ma-xpeng-envoie
translationKey: xpeng-app-uploads
cover: cover.jpg
showHero: true
keyfigure: '13,4 Go envoyés en 17 jours'
description: "Mon monitoring réseau a vu mon iPhone envoyer 13,4 Go vers un stockage de XPENG en 17 jours. J'ai écrit au constructeur, avec mes mesures et six questions. Il a répondu à toutes. Ce que contiennent ces envois, le réglage qui les coupe, ce qui reste flou, et comment poser la question à votre constructeur."
summary: "Une alerte réseau, un téléphone qui envoie jusqu'à 3,7 Go dans la journée, et une question à XPENG. La réponse : des données de route pour améliorer l'aide à la conduite, qui peuvent contenir des images des caméras extérieures, et un réglage dans la voiture que j'avais activé sans m'en souvenir. Un support qui répond vraiment, et un mode d'emploi pour écrire au vôtre."
---

Cette semaine, j'ai raconté [comment je récupère les données de ma XPENG](/fr/donnees-xpeng-trois-facons-de-les-recuperer/), puis [ce qu'elles m'apprennent](/fr/un-teslamate-pour-ma-xpeng/). Il reste l'autre sens : ce que la voiture envoie, elle.

J'avais promis cette suite. Début décembre, dans [l'article sur mes alertes](/fr/paeon-dix-jours-d-astreinte-ce-que-les-vraies-alertes-m-ont-appris/), un appareil inconnu envoyait environ 1 Go d'un coup vers un stockage dont le nom faisait penser à XPENG. L'appareil inconnu, c'était mon iPhone. Et à la question « qu'est-ce qu'il y a dedans ? », je répondais : je ne sais pas encore.

Maintenant, je sais. Je l'ai demandé, et XPENG m'a répondu.

## Ce que je voyais

Chez moi, [un Raspberry Pi reçoit une copie du trafic de la maison](/fr/qui-utilise-vraiment-ma-fibre-copier-le-trafic-de-la-maison-vers-un-raspberry-pi/). Il ne lit pas le contenu, qui est chiffré. Il voit qui parle à qui, quand, et combien.

En novembre, cela donnait ceci : quand mon téléphone retrouvait le Wi-Fi de la maison après un trajet, il lui arrivait d'envoyer de gros fichiers, de 30 à 360 Mo chacun, vers un stockage d'Alibaba Cloud à Francfort. Au même moment, il contactait les serveurs de XPENG.

![Les dix journées d'envoi, de la plus petite à la plus grosse : de 41 Mo à 3,7 Go, 13,4 Go en tout](/images/xpeng-app-uploads/uploads-fr.png)

*Les journées sont rangées par taille, pas par date : la vraie courbe dirait quand je prends la voiture.*

**13,4 Go en 17 jours.** Ce n'est pas de la télémétrie. La vitesse et la batterie tiennent dans quelques mégaoctets. À cette taille, on pense à de la vidéo.

## La question

J'aurais pu écrire un article inquiet. J'ai écrit un e-mail.

Dedans, il y avait mes mesures, ce que je savais et ce que je ne savais pas. J'avais lu leur politique de confidentialité et leur page Data Act, sans y trouver ce que je voyais. J'ai ajouté que je n'étais pas contre le principe : si ces données aident à améliorer la voiture, pourquoi pas. Puis six questions :

1.  Quelles données, et pour quoi faire ?
2.  Viennent-elles du téléphone, ou de la voiture ?
3.  Y a-t-il des images des caméras ?
4.  Sur quelle base, et où revoir mon choix ?
5.  Gardées combien de temps, où, et qui y a accès ?
6.  Quel réglage les contrôle ?

J'ai aussi demandé une copie de mes données. L'accusé de réception est arrivé deux jours plus tard, avec un merci pour le travail de recherche. La réponse complète a suivi en décembre.

## La réponse

Six réponses, dans l'ordre, sans formule creuse. En résumé :

*   **Ce sont des données de route.** XPENG les appelle *Road Segment Data*, des segments de route. Elles servent à entraîner et à améliorer XPILOT, l'aide à la conduite.
*   **Elles viennent de la voiture.** Le téléphone ne fait que les transporter.
*   **Oui, il peut y avoir des images et des vidéos**, prises par les caméras extérieures.
*   **Elles sont dé-identifiées et chiffrées dans la voiture**, avant d'arriver sur le téléphone, et ne sont liées ni au numéro de série, ni au compte.
*   **C'est un programme auquel on participe par choix**, avec un interrupteur sur l'écran de la voiture.

{{< dav file="upload-flow" caption="Le trajet des données, d'après la réponse de XPENG. À l'étape 3, ce que je vois depuis la maison : la taille, pas le contenu." >}}

Cela explique aussi pourquoi je le voyais : si la voiture passe par le téléphone, et le téléphone par mon Wi-Fi, tout finit sur ma fibre.

## Le réglage que j'avais oublié

L'interrupteur s'appelle « Road Segment Data Sharing » et se trouve sur l'écran de la voiture, dans **Settings → General → Privacy & Security**. Coupé, plus rien n'est envoyé par cette fonction.

Il était activé, et c'était donc mon choix. Je ne m'en souvenais pas : sans doute un écran validé trop vite, le jour où l'on découvre une voiture neuve et où l'on veut surtout la conduire. La faute est pour moi. **Je surveille chaque paquet de mon réseau, et je n'avais pas relu les réglages de ma voiture.**

Si vous avez une XPENG, allez voir. Pas forcément pour le couper : pour savoir.

## Ce que je garde en tête

Ce sont les réponses de XPENG. Je n'ai pas de moyen de les vérifier : depuis chez moi, je vois la taille et la destination, jamais le contenu. Deux points restent ouverts.

*   **La durée.** Les données sont supprimées régulièrement, selon les besoins de l'entraînement. Il n'y a pas de chiffre.
*   **Le lieu.** Elles sont surtout stockées à Francfort. Mais elles peuvent aussi être traitées hors d'Europe, y compris au siège, en Chine, avec les clauses contractuelles prévues par le RGPD et un accès réservé aux équipes qui entraînent les modèles.

Rien de caché : ils l'ont écrit eux-mêmes, parce que je l'ai demandé. À chacun de décider si cela lui convient.

Et une aide à la conduite s'améliore avec de vraies routes. Je préfère qu'on me le dise, et pouvoir dire oui ou non.

## Bravo au support

Il faut le dire aussi quand ça se passe bien. J'ai envoyé une question technique, longue, avec des noms de serveurs et des mégaoctets. Quelqu'un l'a lue, l'a fait passer aux bonnes équipes, et m'a répondu point par point. Tous les supports ne le font pas.

La réponse contenait même deux choses de plus : une copie des données de mon compte, dans un fichier chiffré dont le mot de passe est arrivé à part, et le lien vers le portail Data Act. C'est lui qui donne cet export d'une ligne par seconde, dont est parti tout l'article de lundi.

J'avais écrit pour comprendre ce qui sortait de ma voiture. Je suis reparti avec le moyen de récupérer mes données.

## Écrire à votre constructeur

Cela vaut pour une voiture, mais aussi pour une caméra, une montre ou un aspirateur.

*   **Trouvez la bonne adresse.** Celle de la protection des données, dans la politique de confidentialité, plutôt que le support général.
*   **Donnez des faits.** Des dates, des volumes, une destination. Et dites ce que vous ignorez.
*   **Numérotez vos questions.** Il est plus difficile d'en oublier une.
*   **Citez vos droits, sans menacer.** L'[article 15 du RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj) pour une copie de vos données personnelles, l'article 4 du [Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj) pour celles que produit l'objet. Pour le RGPD, la réponse est due en un mois, prolongeable si la demande est complexe.
*   **Restez curieux.** J'ai demandé à comprendre, pas à avoir raison. Tant mieux : la moitié de la réponse était dans mes propres réglages.

Et si vous n'avez pas de Raspberry Pi qui surveille votre réseau, commencez plus simple : faites le tour des réglages de confidentialité de votre voiture. Cinq minutes, à l'arrêt.

*Article écrit avec l'aide de Claude Code, à partir de mes mesures et de mes échanges avec XPENG, que je résume. Je n'ai aucun lien avec XPENG, à part ma G6.*
