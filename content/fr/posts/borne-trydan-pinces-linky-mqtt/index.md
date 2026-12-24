---
title: "Ma borne croyait avoir de la place : des pinces au Linky, par MQTT"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- ev-charging
- linky
- mqtt
- zigbee
- load-shedding
- energy
- automation
- ai
date: '2027-01-06T09:00:00+01:00'
draft: false
slug: borne-trydan-pinces-linky-mqtt
translationKey: trydan-clamps-linky-mqtt
cover: cover.jpg
showHero: true
keyfigure: '13,2 kVA au compteur, 8,8 kW selon la borne'
description: "Le 23 décembre, la maison s'est éteinte pendant une charge : 42 A sur une seule phase, et une borne V2C Trydan qui croyait avoir de la marge. J'ai comparé vingt mois de lectures de ses pinces ampèremétriques avec le Linky, puis je les ai remplacées par le compteur lui-même, lu en Zigbee par Home Assistant et envoyé à la borne en MQTT. Les mesures, les deux erreurs faites en route, et les autres solutions possibles."
summary: "Des pinces qui lisent 12 % trop bas pendant la charge depuis le premier jour, et une lecture de jour qui décroche le 9 janvier 2026. Une coupure qui venait d'une phase, pas du total. Le support V2C qui conseille une autre source de mesure. Et la solution : Home Assistant lit le Linky en Zigbee, calcule de vrais watts et les publie en MQTT pour la borne. Avec le piège des VA pris pour des watts, ce que font les autres utilisateurs, et ce qui n'est pas encore testé."
projects:
- home-energy
---

Le 23 décembre, vers 14 h 01, la maison s'est éteinte. La voiture venait de commencer à charger.

Quinze jours plus tôt, je publiais ici [mon délestage maison](/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/), et je promettais de revenir avec les chiffres du premier vrai soir. Les voici. C'était un midi, et **le délestage n'a rien coupé**.

## Quatre-vingt-dix secondes

Home Assistant a gardé les relevés du Linky jusqu'au bout :

| Heure | Événement | Phase 2 |
|---|---|---:|
| 13:08 | Le cumulus de la cave commence sa chauffe | – |
| 13:59:01 | Celui du garage démarre aussi | 23 A |
| 13:59:26 | La borne démarre à 6 A, puis monte à 16 A en vingt secondes | 39 A |
| 14:01:10 | Les trois tournent ensemble | **42 A** |
| vers 14:01:30 | Dernières mesures avant la coupure | – |

Les deux autres phases étaient à 6 et 8 A. Le total était de 13,2 kVA, pour un abonnement de 18 : loin de mon seuil de 16,5 kVA. Mais 18 kVA en triphasé, c'est environ 30 A *par phase*. La borne avait démarré en monophasé, sur la même phase que les deux cumulus.

Dans l'article du 8 décembre, j'écrivais que chez moi, c'est le total qui compte, et je laissais la limite par phase en option, désactivée. J'avais une bonne raison : une phase avait tenu 85 minutes jusqu'à 8,9 kVA sans que rien ne se passe. **C'était la mauvaise conclusion.** Une phase qui tient une fois ne promet rien pour la suivante.

## Et la borne, que voyait-elle ?

Ma borne est une V2C Trydan, installée en avril 2025. Elle a son propre délestage : des pinces ampèremétriques, posées au tableau, lui disent ce que consomme la maison, et elle ajuste la charge en conséquence. En théorie, elle aurait dû être la première à lever le pied.

Au même moment, voici ce que chacun lisait :

| | Linky | Borne |
|---|---:|---:|
| Juste avant la coupure | 12,5 à 13,2 kVA | 8,2 à 8,8 kW |
| Plus tard, en charge avec le sèche-linge | 14,0 kVA | 9,5 kW |
| Borne en pause | 3,8 kVA | 2,5 kW |

Elle croyait avoir de la place. Alors elle est montée à 16 A.

Soyons honnêtes sur la part de chacun : même avec un total exact, 13,2 kVA restent sous les 18 de l'abonnement. La cause la plus probable de la coupure, c'est la phase. Mais un délestage qui rate un tiers de la maison ne protège de rien.

## Vingt mois de lectures

J'avais une impression : au début, ces pinces étaient assez justes, et elles se sont dégradées avec les mises à jour. Une impression, ça se vérifie. Tout est dans l'historique depuis avril 2025.

La méthode : heure par heure, la consommation réelle de la maison (les index d'énergie du Linky, plus la production des onduleurs, moins l'injection) face à la puissance « maison » annoncée par la borne. Cela fait 14 584 heures comparables. Un rapport de 1,0 veut dire une lecture exacte.

![Rapport entre la lecture de la borne et la consommation réelle, par mois : la nuit la borne lit trop haut, pendant la charge elle lit 12 % trop bas de façon stable, et de jour la lecture décroche en janvier 2026](/images/trydan-clamps-linky-mqtt/drift-fr.png)

| | Avant le 9 janvier 2026 | Depuis |
|---|---:|---:|
| Toutes les heures | 0,99 | **0,85** |
| Nuit, sans voiture | 1,18 | 1,05 |
| Jour, sans voiture | 0,91 | **0,68** |
| Voiture en charge | 0,88 | 0,88 |

Mon impression était juste, et trompeuse en même temps.

**Juste, parce qu'il y a bien une rupture, et elle est datée.** Jusqu'au 8 janvier 2026, le total du mois reste à quelques pour cent du compteur. De jour et sans voiture, la borne lit 1,04 fois la consommation réelle le 8 janvier, et 0,35 fois le 9. Du 9 au 31, la moyenne de jour est de 0,69. Le défaut, lui, n'était pas neuf : en 2025, la lecture « maison » retombait déjà à zéro, par moments, pendant deux heures de soleil sur trois. En décembre, plus rien. Le 9 janvier au matin, c'est revenu, en pire : les heures de soleil où la borne voit moins de 500 W en moyenne sont passées d'environ 5 % à 40 %.

**V2C a publié son firmware 2.4.1 le 8 janvier 2026** ([liste des versions](https://v2charge.com/be-fr/actualizaciones-trydan/)). La coïncidence est frappante, mais je m'arrête là : je n'ai pas la date à laquelle ma borne l'a installé (elle a bien disparu du réseau pendant deux minutes le 8 au soir, mais cela lui arrive aussi d'autres jours), et les notes de cette version ne parlent que d'une correction pour un autre appareil de mesure. Quelqu'un qui aurait touché une pince ce jour-là donnerait la même courbe.

**Trompeuse, parce que le « bon » début était un hasard de compensation.** La nuit, la borne lisait trop haut ; le jour et pendant les charges, trop bas. La moyenne du mois tombait juste. Et la ligne qui compte pour éviter une coupure, celle de la voiture en charge, n'a pas bougé : **12 % trop bas, depuis le premier mois**. Le délestage de la borne n'a jamais eu la bonne information au moment où il en avait besoin.

## Ce qu'en dit V2C

J'ai envoyé tout ça au support de V2C, avec les données extraites de Home Assistant. Il faut le dire, parce que c'est rare : ils répondent vite, et ils répondent à la question posée. Leur réponse a été franche : la lecture par pinces n'est malheureusement pas précise, et le mieux est de passer à une autre source de mesure.

Pas de « redémarrez la borne » : un vrai conseil.

## Les autres solutions

Avant de choisir, j'ai regardé ce que font les autres. Je n'ai pas trouvé de cas identique au mien, avec des mois de comparaison face au compteur. Mais le même sujet revient :

*   **Un compteur Shelly.** C'est ce que des utilisateurs en triphasé ont installé : sur le [forum Automobile Propre](https://www.bevolt.com/fr-fr/communaute/topic/borne-v2c-trydan-61657/?page=3), un Shelly Pro 3EM fournit ses mesures à la Trydan par le Wi-Fi. Sur [BlogTesla](https://www.blogtesla.fr/forum/viewtopic.php?t=23209), un autre a vu « 0,0 kW » dans l'app V2C jusqu'à refaire son câblage. Ça marche, mais il faut de la place au tableau.
*   **Le kit LinkyLoRa de V2C**, à [99 €](https://v2charge.com/store/fr/produit/compteur-linkylora/) : un émetteur sur la prise TIC du Linky, un récepteur dans la borne. C'est sans doute le plus simple si vous partez de zéro. Chez moi, la prise TIC est déjà prise par mon lecteur Zigbee.
*   **Laisser un logiciel piloter la borne.** Des utilisateurs d'evcc le font, avec leur propre compteur. Un des mainteneurs [déconseille](https://github.com/evcc-io/evcc/discussions/27959) d'ailleurs de compter sur la Trydan elle-même pour gérer la charge du réseau : en mars 2026, elle calculait avec une tension réglée à la main, sans mesure par phase.
*   **MQTT.** La borne sait [recevoir ses mesures de n'importe qui](https://v2charge.com/fr/support/controle-puissance/dynamique/protocole-mqtt/), du moment qu'on les publie sur les bons topics.

Mon Linky est déjà dans Home Assistant, en Zigbee. La mesure la plus fiable de la maison, celle qui décide de la coupure, était donc déjà là. Il manquait un pont.

## Le pont

{{< dav file="linky-mqtt-flow" caption="Du compteur à la borne, sans passer par les pinces. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

La Trydan écoute deux topics, en watts :

| Topic | Contenu |
|---|---|
| `trydan_v2c_grid_power` | Puissance échangée avec le réseau, négative quand la maison injecte |
| `trydan_v2c_sun_power` | Production solaire |

Home Assistant les publie toutes les dix secondes quand une voiture est branchée, une fois par minute sinon. Si une mesure manque, il n'envoie rien : mieux vaut un silence qu'une vieille valeur.

Deux détails à connaître :

*   **MQTT est rangé dans les onduleurs, pas dans les compteurs.** Dans l'application V2C Cloud : « Contrôle de puissance », type d'appareil *Onduleur*, puis MQTT. Je l'ai d'abord cherché dans la mauvaise liste.
*   **0 W dans l'application veut dire « je ne reçois rien ».** Dans mon cas, le serveur MQTT refusait la connexion : j'avais créé l'identifiant de la borne sans cliquer sur Enregistrer.

La documentation ne dit pas quel signe utiliser pendant l'injection. Je l'ai vérifié : avec 1 314 W de solaire et −1 254 W de réseau envoyés, la borne affiche 60 W pour la maison. Elle fait la somme. Négatif veut donc bien dire injecté.

## Des VA pris pour des watts

Tout marchait, les valeurs concordaient. Puis j'ai posé une question bête en regardant l'écran : comment peut-on injecter 1,2 kW alors que la pompe à chaleur est en route ?

On n'injectait pas 1,2 kW. **La puissance instantanée du Linky est en VA, pas en watts**, et Home Assistant l'envoyait à la borne comme si c'était la même chose. L'écart n'a rien d'un détail :

| Moment | Affiché par le Linky | Réel, d'après les index |
|---|---:|---:|
| Injection, fin de matinée | 1 250 VA | 754 W |
| Injection, un peu plus tard | 1 800 VA | 1 490 W |
| Pompe à chaleur en marche | 3 030 VA | 1 700 W |

Même en veille, ma pompe à chaleur affiche 412 VA pour 135 W réels. Avec ces chiffres, la borne aurait vu trop de soleil le jour et trop de consommation le soir.

Les vrais watts sont dans les index d'énergie du compteur. Mon lecteur Zigbee ne les envoie que tous les 100 Wh, mais il répond en un dixième de seconde, au Wh près, si on les lui demande. Avec Zigbee2MQTT, c'est un message :

```yaml
- action: mqtt.publish
  data:
    topic: zigbee2mqtt/linky/set
    payload: >-
      {"read": {"cluster": "seMetering",
       "attributes": ["currentSummDelivered", "currentSummReceived"]}}
```

Malgré le `set`, c'est une lecture : rien n'est écrit dans le lecteur. La différence entre deux index, divisée par le temps, donne la puissance réelle de la dernière minute.

Reste un piège. Une moyenne sur une minute est trop lente pour une borne qui s'ajuste en quelques secondes : elle ne verrait pas l'effet de sa propre décision. Home Assistant retire donc la charge de la voiture de cette moyenne, puis ajoute la puissance de charge du moment.

Vérifié pendant que la pompe à chaleur démarrait : le Linky affichait 2 615 VA tirés, les index disaient 120 W, et 120 W sont partis vers la borne.

J'ai trouvé la même erreur dans la chauffe solaire de mes cumulus et sur une carte de mon tableau de bord. Les deux sont corrigées. Si vous utilisez la puissance instantanée du Linky pour décider quoi que ce soit au soleil, regardez la vôtre.

## Le délestage, version deux

Le MQTT donne un total à la borne. Il ne lui dit rien de la phase 2. **Le délestage de Home Assistant reste donc la vraie protection**, et il a changé :

*   **Une limite de 30 A par phase**, active, avec une réaction dès le premier relevé au-dessus de 36 A.
*   **Les cumulus attendent quand la voiture charge.** Le Linky ne donne qu'un relevé par minute : le 23 décembre, attendre deux relevés aurait laissé une vingtaine de secondes de marge. Autant ne pas créer la situation.
*   **La borne ralentit avant de s'arrêter.** Il baisse son intensité, entre 6 et 16 A, juste assez. La pause ne vient qu'en dernier recours.

Il a servi le jour même, dans sa première version. À 16 h 10, pompe à chaleur, sèche-linge et voiture ensemble : 16,7 kVA. Il a mis la borne en pause, et la maison est restée allumée. C'est cette pause, plus brutale que nécessaire, qui m'a fait demander la réduction d'intensité.

Les réglages sont aussi devenus des boutons sur la page de la borne : qui gère la charge, intensité maximale, mode mono ou triphasé, pause et reprise.

## Ce que je n'ai pas encore testé

Au moment où j'écris ces lignes, le 24 décembre, la borne lit le Linky et tout concorde, mais **aucune voiture n'a encore chargé avec cette configuration**. Il me reste à vérifier :

*   que la borne compte bien sa propre charge avec ces mesures ;
*   qu'elle suit une baisse d'intensité en pleine charge ;
*   ce qu'elle fait si les messages s'arrêtent. V2C ne le documente pas. Garde-t-elle la dernière valeur, ou se met-elle en pause ?

Le lien a aussi un prix : la mesure de la borne dépend maintenant de Home Assistant.

## Pourquoi je garde cette borne

On pourrait lire tout ça comme une critique de la Trydan. C'est l'inverse. Ses pinces sont son point faible, et elle m'a laissé les remplacer sans ouvrir le tableau ni acheter quoi que ce soit : une intégration Home Assistant locale, l'intensité et le mode modifiables à distance, du MQTT documenté, un support qui répond. Avec une borne fermée, l'histoire s'arrêtait à « lecture imprécise ».

Si vous avez la même, commencez par comparer. Mettez côte à côte la puissance « maison » de la borne et votre Linky pendant une charge, puis en plein soleil. Un mois qui tombe juste ne prouve rien.

## Comment c'est fait

Le diagnostic, le délestage par phase, les boutons et le pont MQTT ont été écrits avec Claude Code en deux jours, les 23 et 24 décembre : sept pull requests sur le dépôt de ma configuration, testées avant d'arriver dans la vraie maison. Le test de la coupure rejoue les mesures de ce midi-là. L'erreur des VA était la sienne, l'identifiant non enregistré, la mienne. L'analyse des vingt mois a été faite pour cet article, par une autre session, qui a contredit une partie de ce que je lui avais demandé de confirmer.
