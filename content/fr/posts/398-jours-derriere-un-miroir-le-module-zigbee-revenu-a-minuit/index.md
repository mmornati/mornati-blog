---
title: "398 jours derrière un miroir : le module Zigbee revenu à minuit et quart"
categories:
- smart-home
tags:
- home-assistant
- zigbee
- zigbee2mqtt
- sonoff
- esp32
- ai
- claude
- prompt
date: '2027-01-26T09:00:00+01:00'
draft: false
slug: 398-jours-derriere-un-miroir-le-module-zigbee-revenu-a-minuit
translationKey: zigbee-module-behind-the-mirror
cover: cover.jpg
showHero: true
keyfigure: '398 jours hors ligne, un tiers de seconde pour revenir'
description: "Un module Sonoff ZBMINIL2 est enfermé derrière un grand miroir, sans bouton accessible, et il n'a pas suivi le changement de réseau Zigbee de la maison. J'ai rallumé l'ancien réseau sur un MacBook, construit un sniffer avec un ESP32-C6, et attendu. Le retour trame par trame, le passage sur le nouveau réseau, et le prompt pour construire le sniffer."
summary: "Il fallait démonter le miroir, disait l'IA. J'ai préféré laisser l'ancien réseau allumé une nuit de plus. À 00 h 15 le 1er janvier, le module est revenu seul, et un ESP32-C6 en mode écoute a tout enregistré : pourquoi il a pu entrer dans un réseau fermé, pourquoi il parle toutes les 0,75 seconde, et comment il est passé sur le nouveau réseau en trois essais."
---

Dans ma salle à manger, il y a un grand miroir en mosaïque avec deux appliques dessus. Derrière, il y a un petit module Zigbee qui les allume. Et depuis novembre 2025, il n'y avait plus de lumière.

<img src="/images/398-days-behind-a-mirror/mirror.webp" alt="Le miroir pendant sa pose : un cadre en bois, des carreaux de miroir vieilli dont plusieurs manquent encore, et deux appliques allumées" style="max-width:min(100%,420px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

*Pendant la pose, en octobre 2023. Une fois les carreaux en place, plus personne n'accède à ce qui est derrière.*

Le module est un **Sonoff ZBMINIL2**, un modèle sans neutre. Pour le changer de réseau, il faut appuyer cinq secondes sur son bouton. Le bouton est derrière le miroir. On peut aussi basculer dix fois un interrupteur mural relié au module. Je n'en ai relié aucun.

## Trois réseaux, et un absent

Mon réseau Zigbee avait des problèmes de stabilité. J'ai regardé les fréquences, comparé avec le Wi-Fi, et décidé de changer de canal. Ça s'est fait en deux temps.

| Période | Réseau | Canal | Le miroir |
|---|---|---|---|
| Jusqu'au 29 novembre 2025 | Zigbee2MQTT, clé Sonoff | 15 | Présent |
| Jusqu'au 14 février 2026 | ZHA | 20 | Jamais vu |
| Depuis | Zigbee2MQTT, clé Nabu Casa ZBT-2 | 25 | Absent |

ZHA marchait moins bien chez moi, avec environ 175 appareils. J'en avais déduit que c'était trop pour lui. En cherchant pour cet article, je n'ai rien trouvé qui le prouve : les témoignages accusent plutôt [la clé, son firmware ou quelques appareils trop bavards](https://community.inovelli.com/t/large-zigbee-network-experiences/15878). Avec la nouvelle clé et le canal 25, en tout cas, tout est stable.

À chaque fois, c'était un **nouveau réseau**, pas l'ancien déplacé sur un autre canal. Il fallait donc appairer les appareils à nouveau, et pour ça, appuyer sur leur bouton. Le miroir est resté réglé sur un réseau qui n'existait plus.

## Rallumer un réseau mort

Il me restait deux choses : l'ancienne clé USB, jamais réinitialisée, et une sauvegarde de 2024. J'ai exposé l'idée à Claude : et si on rallumait l'ancien réseau pour que le module revienne ? Réponse, comme toujours : pas de problème.

<img src="/images/398-days-behind-a-mirror/dongle.webp" alt="La clé Sonoff Zigbee 3.0 USB Dongle Plus, avec son antenne, branchée sur un adaptateur à côté du MacBook" style="max-width:min(100%,340px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

Le 31 décembre à 16 h 15, la clé est branchée sur mon MacBook. On commence par la lire, sans rien y écrire. Tout est encore dedans : le canal, la clé de chiffrement, et le miroir dans la liste des appareils. Deux minutes plus tard, un Zigbee2MQTT lancé sur le Mac reprend l'ancien réseau là où il s'était arrêté. Le réseau de la maison continue à côté, sur un autre canal.

Il ne manque que le miroir.

Je coupe un disjoncteur. Rien. Je débranche l'arrivée électrique du miroir, puis je la remets. Rien. On vérifie que la clé reçoit bien : elle entend 57 appareils de l'autre réseau. Et toujours rien.

## Construire une oreille

Zigbee2MQTT ne montre que ce qui arrive à son réseau. Si le module appelait ailleurs, ou sans réussir à se connecter, je n'en saurais rien. Il fallait écouter la radio elle-même.

J'avais une carte **ESP32-C6**, que j'utilise pour mes essais. Sa radio parle 802.15.4, la couche sur laquelle Zigbee est construit. Trois minutes plus tard, c'était un sniffer. Le principe tient en quatre points :

*   **La carte écoute tout et n'émet rien.** En mode « promiscuous », elle garde aussi les messages qui ne lui sont pas destinés.
*   **Un seul canal à la fois**, parmi les seize de Zigbee. Pour surveiller les autres, il faut sauter de l'un à l'autre, et on rate des choses.
*   **Chaque trame part en USB**, avec son canal, sa puissance et ses octets bruts.
*   **Un script sur le Mac fait le reste** : il ajoute l'heure, lit l'en-tête, enregistre tout, et m'alerte si l'adresse du miroir apparaît.

Le contenu des messages est chiffré, mais pas l'en-tête. Sans aucune clé, on voit donc déjà qui parle à qui, quand, et avec quelle force. C'est suffisant pour savoir si un module est vivant.

Avant de croire au silence, on a testé la carte sur deux réseaux connus : le nouveau, canal 25, et l'ancien, canal 15. Elle entendait les deux. Le miroir, non, même à 40 cm.

## « Il faut ouvrir le miroir »

À 17 h 07, nouvelle coupure, la bonne cette fois. Les précédentes n'avaient sans doute touché qu'une prise du salon. Au retour du courant, le sniffer capte une vingtaine d'appels « y a-t-il un réseau ici ? », très probablement les lampes des pièces voisines. L'ancien réseau répond. Personne n'entre.

Le verdict de Claude : module sans courant, en panne, ou qui a tout oublié. Dans les trois cas, il faut ouvrir le miroir. On range tout.

Dix minutes plus tard, je repose la question : et si on laissait tourner quelques heures ? Peu de chances, selon lui. Sans nouvelle coupure, « très faibles ». Mais ça ne coûtait rien, alors j'ai rebranché la clé à 17 h 41 et laissé le Mac allumé, avec la clé et la carte, de l'autre côté de la pièce, à huit ou neuf mètres. C'était le réveillon.

À minuit et quart, mon téléphone vibre. **Le miroir était revenu, tout seul.**

## 00:15:06

Le sniffer écoutait. Voici la scène, remise en clair :

| Heure | Qui | Ce qu'il dit | Nom Zigbee |
|---|---|---|---|
| 00:15:06.568 | miroir → tous | y a-t-il un réseau ici ? | *beacon request* |
| 00:15:06.569 | clé → tous | oui, mais je suis fermé | *beacon* |
| 00:15:06.675 | miroir → clé | c'est moi, laisse-moi rentrer | *rejoin request* |
| 00:15:06.902 | miroir → clé | un message pour moi ? | *data request* |
| 00:15:06.902 | clé → miroir | d'accord, voici ton adresse | *rejoin response* |
| 00:15:06.903 | miroir → tous | je suis là, à cette adresse | *device announce* |
| 00:15:09.264 | miroir → clé | lumière éteinte |  |

Un tiers de seconde entre le premier appel et l'annonce, après 398 jours. Les heures sont celles du Mac, qui lit la carte par petits paquets : elles sont fiables pour l'ordre, moins pour la milliseconde.

La deuxième ligne est la plus intéressante. Chaque réseau annonce s'il accepte de nouveaux appareils, et le mien disait **non** : l'appairage était fermé. Le module est entré quand même.

C'est qu'il n'était pas nouveau. Sa demande était chiffrée avec la clé de l'ancien réseau, celle qu'il gardait en mémoire depuis le début. Zigbee appelle ça un *rejoin* sécurisé, et [la documentation de Silicon Labs](https://docs.silabs.com/zigbee/9.0.0/zigbee-concepts/network-activities) le confirme : un appareil qui possède la bonne clé n'a pas besoin que l'appairage soit ouvert. **Il n'avait rien oublié.** Et ouvrir l'appairage tout l'après-midi ne servait à rien.

Pourquoi à 00 h 15 et pas à 17 h 07 ? Je ne sais pas. Il espace peut-être ses recherches avec le temps, mais je n'ai rien trouvé qui le documente pour ce module. Dans la soirée, je n'ai qu'un seul appel que je peux lui attribuer avec certitude, et c'était le bon.

## « Un message pour moi ? »

Après son retour, le module ne s'arrête plus de parler. Entre 00 h 15 et 10 h 52, le sniffer a compté **51 394 fois** la même question : « un message pour moi ? ». Une toutes les 0,75 seconde.

C'est normal. Sans neutre, il est alimenté à travers la lampe, avec très peu de courant. Il éteint donc son récepteur presque tout le temps. Quand Home Assistant envoie un ordre, c'est la clé, ou le routeur le plus proche, qui le garde. Le module vient le chercher.

Ça explique aussi une de mes questions de la veille : pourquoi ne pas lui envoyer un message « réveille-toi », puisqu'on connaît son adresse ? Parce qu'il n'écoute que juste après avoir demandé. Tant qu'il ne parle pas, personne ne peut lui parler.

Ces petites questions ne gênent personne. Sur mon réseau actuel, cinq modules de ce genre faisaient un tiers des messages captés, mais 0,6 % du temps d'antenne.

{{< dav file="mirror-rejoin" caption="Le retour sur l'ancien réseau, puis le passage sur le nouveau. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

## Répéter à la cave

À 10 h 47, j'allume le miroir à distance, et les appliques s'éclairent. Restait le plus risqué : lui dire de quitter l'ancien réseau et espérer qu'il cherche le nouveau. S'il ne le faisait pas, je le reperdais, sans bouton pour le rattraper.

J'ai le même modèle à la cave, avec un bouton mural. Il a servi de cobaye.

Le résultat n'a pas été simple. Le module quitte le réseau et se met à chercher en cinq secondes, sans bouton : bonne nouvelle. Puis un routeur voisin refuse sept fois de le laisser entrer, l'accepte, et vingt secondes plus tard, il repart. Une coupure de courant ne le réveille pas. Dix appuis sur le bouton mural, si. Il rentre par le même routeur, et repart encore au bout de vingt secondes.

Ce routeur, c'est **mon propre compteur d'eau**, celui que j'ai [construit et publié ici](/fr/un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier/) il y a quelques semaines.

Au troisième essai, on a ouvert l'appairage par d'autres appareils de la cave, sans lui. Le module est entré par la prise du déshumidificateur, et il est resté. Deux échecs d'un côté, un succès de l'autre : ce n'est pas une preuve, et [d'autres ont vu des départs semblables](https://github.com/Koenkk/zigbee2mqtt/issues/33323) avec du matériel différent. Mais j'ai un firmware à relire.

## Le miroir, en trois essais

À 11 h 18, on ouvre le nouveau réseau par six ampoules proches du miroir, et seulement elles. Puis l'ordre part : quitte l'ancien réseau.

| Heure | Qui | Ce qu'il dit |
|---|---|---|
| 11:18:07 | clé → miroir | quitte ce réseau |
| 11:18:11.486 | miroir → tous | y a-t-il un réseau ici ? |
| 11:18:12.117 | ampoule du canapé → miroir | accepté |
| 11:18:17.204 | miroir → tous | y a-t-il un réseau ici ? |
| 11:18:17.815 | ampoule de la salle → miroir | accepté |
| 11:18:23.750 | miroir → tous | y a-t-il un réseau ici ? |
| 11:18:24.335 | ampoule du canapé → miroir | accepté |
| 11:18:24.545 | miroir → tous | je suis là, à cette adresse |

Deux fois, il est accepté et recommence à chercher. La troisième est la bonne. Je ne sais pas ce qui a manqué aux deux premières, et sur le moment, on ne l'a même pas vu : Zigbee2MQTT annonçait une entrée en cinq secondes. C'est le sniffer qui a raconté le reste.

Cette fois, il est entré comme n'importe quel appareil neuf :

| | Le retour, 00 h 15 | Le passage, 11 h 18 |
|---|---|---|
| Ce qu'il dit | « C'est moi » (*rejoin*) | « Je suis nouveau » (*association*) |
| Il connaît la clé du réseau | Oui | Non, il la reçoit ensuite |
| Appairage ouvert | Pas nécessaire | Obligatoire |
| Essais | 1 | 3 |

Les vingt secondes fatidiques passent. Il reste. Il a retrouvé son nom dans Home Assistant, et la salle à manger sa lumière.

## Si ça vous arrive

*   **Ne réinitialisez pas l'ancienne clé** tant qu'un appareil manque. C'est elle qui contient le réseau.
*   **Essayez de changer de canal avant de changer de réseau.** Zigbee2MQTT [sait le faire](https://www.zigbee2mqtt.io/guide/configuration/zigbee-network.html) avec certaines clés USB, et seuls certains appareils sont à appairer de nouveau. Changer la clé de chiffrement, en revanche, oblige à tous les refaire.
*   **Rallumez l'ancien réseau, et laissez-lui du temps.** Des heures, pas des minutes.
*   **Répétez sur un module identique**, dont vous pouvez atteindre le bouton.
*   **Reliez un interrupteur** avant de refermer le mur, le faux plafond ou le miroir. Dix bascules m'auraient évité tout ça.

## Le prompt du sniffer

Je ne mets pas le code : il fait une cinquantaine de lignes, et votre assistant l'écrira pour votre carte. Voici plutôt la demande, reformulée après coup avec ce que cette nuit m'a appris. Il vous faut un ESP32-C6 et un câble USB.

{{< ai-prompt file="prompt.txt" >}}

Si vous préférez du tout fait, Espressif décrit [un sniffer pour ESP32-C6 relié à Wireshark](https://developer.espressif.com/blog/2026/11/zephyr-ieee802154-wireshark-sniffer/). Dans tous les cas, n'écoutez que votre propre réseau.

## Comment c'est fait

L'ancien réseau, le sniffer et la migration ont été pilotés par Claude Code, entre l'après-midi du 31 décembre et la fin de matinée du 1er janvier. Une autre session a relu les captures pour cet article. C'est elle qui a trouvé la balise « fermé » et les trois essais.

Sans Claude, je n'aurais ni rallumé ce réseau, ni lu ces trames. Mais à 17 h 08, il avait conclu qu'il fallait ouvrir le miroir. Ce qui a marché, c'est de ne pas éteindre.
