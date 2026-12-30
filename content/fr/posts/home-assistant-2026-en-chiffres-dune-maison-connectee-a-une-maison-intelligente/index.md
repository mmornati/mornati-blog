---
title: "Home Assistant 2026 en chiffres : d'une maison connectée à une maison intelligente"
categories:
- smart-home
tags:
- home-assistant
- automation
- zigbee
- energy
- load-shedding
- claude
- ai
- retrospective
date: '2027-01-11T09:00:00+01:00'
draft: false
slug: home-assistant-2026-en-chiffres-dune-maison-connectee-a-une-maison-intelligente
translationKey: home-assistant-2026-in-numbers
cover: cover.jpg
showHero: true
keyfigure: '88 550 vérifications en décembre, 1 seule coupure'
description: "177 appareils Zigbee, 254 automatisations, 200 527 déclenchements en un mois, au moins 217 redémarrages : l'année 2026 de ma maison, mesurée dans Home Assistant. Et surtout ce que ces chiffres racontent : 147 automatisations sont nées depuis septembre, quand j'ai commencé à demander à une IA de lire l'historique de la maison avant d'écrire une règle."
summary: "Pendant des années, j'ai eu des appareils connectés et quelques automatisations. En quatre mois, la maison a commencé à décider seule. Le bilan 2026 en chiffres : les appareils, les automatisations, le délestage qui vérifie 88 550 fois pour agir une fois, les redémarrages, l'onduleur mort, l'énergie, et ce que je ne sais pas mesurer."
projects:
- home-energy
---

En décembre, ma maison s'est demandé 88 550 fois si elle consommait trop. Elle a coupé quelque chose **une seule fois**.

C'est mon chiffre préféré de l'année, et il résume assez bien ce qui a changé. À Noël, j'ai publié [mon année 2026 en chiffres](/fr/mon-annee-2026-en-chiffres-de-cursor-aux-equipes-dagents/), côté code. Voici celle de la maison.

## L'année en un tableau

| | 2026 |
|---|---:|
| Appareils Zigbee | **177** |
| Entités actives | 5 094 |
| Intégrations | 70 |
| Automatisations | 154 en février, **254** fin décembre |
| Déclenchements, du 1er au 29 décembre | **200 527** |
| Changements d'état sur la même période | 17,2 millions |
| Redémarrages de Home Assistant | au moins **217** |
| Production solaire | 6 534 kWh |
| Eau | 68,9 m³ |

Home Assistant annonce aussi 582 « appareils ». Je ne l'ai pas mis dans le tableau, parce que ce nombre ne veut pas dire grand-chose : il compte les téléphones vus par le routeur, les extensions installées, les enceintes en double et les groupes de lampes. Ce que je peux toucher, ce sont surtout les 177 appareils Zigbee, dont 118 de marque Philips (surtout des ampoules), auxquels s'ajoutent une vingtaine de modules Z-Wave, dont ceux des volets, et ce qui passe par le Wi-Fi.

## Des appareils connectés à une maison intelligente

Pendant des années, ma maison a été une collection d'appareils connectés, avec quelques automatisations. Un détecteur allume une lampe. Un volet se ferme quand il fait chaud. C'est pratique, mais c'est surtout une télécommande qui appuie sur ses boutons toute seule.

Regardez la courbe :

{{< chart >}}
type: 'bar',
data: {
  labels: ["Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
  datasets: [
    { label: "Automatisations", data: [154, 153, 153, 153, 153, 132, 144, 160, 155, 206, 254], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Automatisations" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Jusqu'à l'été, presque rien ne bouge. Parmi celles qui tournent aujourd'hui, deux ont été créées entre janvier et août. Depuis septembre, **147**. Le total ne monte que de cent, parce que beaucoup d'anciennes ont été remplacées ou supprimées.

Je n'ai pas eu soudain plus de temps, ni plus d'idées. J'ai changé de méthode : je demande à une IA de **lire l'historique avant d'écrire la règle**. Home Assistant enregistre tout depuis des années, et je n'en faisais presque rien.

Rien de tout ça n'est impossible à la main. Mais pour chaque automatisation, il faut lire les données pour décider quoi faire, l'écrire, puis vérifier qu'elle marche, et cette vérification peut prendre des jours. C'est pour ça que j'en faisais si peu.

Avec un LLM, ça tient en quelques prompts. Il lit l'historique et propose une règle, je décide, il l'écrit, puis il la teste sur des données simulées, créées pour l'occasion. En quelques minutes, je sais si elle tient debout. La vraie vie la contredit parfois, et il faut encore quelques jours pour l'affiner. Mais là aussi, il suffit de lui redemander de regarder ce qui s'est passé, et de corriger.

Quelques exemples, tous déjà racontés ici :

*   la pompe à chaleur, avec [ses circuits inversés depuis cinq ans](/fr/cinq-ans-de-circuits-inverses-ma-pompe-a-chaleur-relue-par-claude/), puis [sa loi d'eau réglée sur les données](/fr/la-loi-deau-de-ma-pompe-a-chaleur-reglee-avec-les-donnees/) ;
*   [une vanne par pièce](/fr/une-vanne-par-piece-et-une-pac-qui-necoute-que-la-demande/), et une pompe à chaleur qui n'écoute que la demande ;
*   [les volets de toit qui ne forcent jamais sur le gel](/fr/velux-solaires-et-gel-ne-jamais-forcer-et-le-verifier-dans-les-donnees/) ;
*   [les alertes de fuite](/fr/un-compteur-d-eau-zigbee-et-des-alertes-de-fuite-qui-demandent-avant-de-crier/) qui demandent avant de crier ;
*   [le déshumidificateur de la cave](/fr/ma-cave-humide-gagne-tous-les-jours-un-deshumidificateur-dans-home-assistant/), entre surplus solaire et heures creuses ;
*   [le mode vacances](/fr/un-mode-vacances-qui-sait-quand-vous-rentrez/) qui chauffe la maison pour l'heure du retour.

La différence avec le détecteur qui allume une lampe ? Ces règles regardent plusieurs choses à la fois, tiennent compte de ce qui s'est passé avant, et savent ne rien faire. C'est là que, pour moi, une maison connectée commence à devenir une maison intelligente.

L'IA n'a pas trouvé les problèmes à ma place. C'est moi qui savais que la cave était humide et que l'étage était froid. Mais entre « ça m'agace » et « c'est réglé », il fallait une soirée d'analyse que je ne prenais jamais. Et encore, une soirée, c'est optimiste.

## 200 527 déclenchements, et presque tout le bruit vient de quelques-uns

Du 1er au 29 décembre, 166 automatisations différentes se sont déclenchées 200 527 fois, soit environ 6 900 fois par jour. Voici les plus bavardes :

{{< chart >}}
type: 'bar',
data: {
  labels: ["Délestage", "Chauffage de l'étage (3 règles)", "Frigos (2 règles)", "Borne et Linky (2 règles)", "Tout le reste"],
  datasets: [
    { label: "Déclenchements", data: [88550, 24428, 20238, 15749, 51562], backgroundColor: ['#e8590c', '#2b46d6', '#2b46d6', '#2b46d6', '#9aa0a6'], borderRadius: 4, maxBarThickness: 30 }
  ]
},
options: {
  indexAxis: 'y',
  scales: { x: { beginAtZero: true, title: { display: true, text: "Déclenchements, du 1er au 29 décembre" } }, y: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Une seule règle, le délestage, fait 44 % du total. Un déclenchement n'est pas une action : la plupart du temps, l'automatisation se réveille, regarde, et se rendort. Le délestage fait ça environ deux fois par minute, jour et nuit.

Est-ce que ça coûte cher ? Home Assistant ne mesure pas le processeur utilisé par chaque automatisation, mais il garde l'heure de début et de fin de leurs dernières exécutions. Un passage du délestage dure environ **6 millisecondes**. À ce rythme, ses 88 550 vérifications font une vingtaine de secondes de travail par jour. La moitié des autres exécutions que j'ai regardées durent moins d'une milliseconde.

Le processeur de la machine raconte la même chose : 5,8 % d'occupation moyenne en juin avec 153 automatisations, 6,7 % en décembre avec 254. Le nombre de déclenchements impressionne, la machine, elle, ne le remarque presque pas.

## Le délestage : apprendre en se trompant

C'est l'exemple qui montre le mieux le chemin parcouru, erreurs comprises.

**29 novembre.** Première version. Elle surveille la puissance totale lue par le Linky et coupe [une charge à la fois](/fr/delestage-garder-la-maison-sous-les-18-kva-du-linky/) avant d'atteindre les 18 kVA de l'abonnement.

**23 décembre, 14 h 01.** La maison s'éteint. Le délestage n'a rien vu : le total était loin de la limite, mais une seule des trois phases portait 42 A. Et la borne de recharge, elle, croyait avoir de la place, parce que ses pinces ampèremétriques lisaient trop bas. J'ai raconté l'enquête dans [l'article sur la borne](/fr/borne-trydan-pinces-linky-mqtt/).

**23 décembre, 16 h 10.** Voiture, sèche-linge et pompe à chaleur ensemble : 16,8 kVA. Cette fois le délestage met la borne en pause, et la maison reste allumée. C'est l'unique action du mois.

**Depuis**, il ne se limite plus à couper :

*   chaque phase a sa propre limite ;
*   les deux cumulus attendent quand la voiture charge ;
*   la borne baisse son intensité avant d'en arriver à la pause ;
*   la borne ne dépend plus de ses pinces : Home Assistant lit les index du Linky toutes les 15 secondes quand une voiture est branchée, et lui envoie la mesure toutes les 10 secondes ;
*   la chauffe solaire des cumulus utilise la même mesure, en vrais watts.

Les pinces de la borne n'étaient pas assez précises : voiture en charge, elles lisaient 12 % trop bas, depuis le premier mois. Le compteur, lui, était relié à Home Assistant depuis des années. C'est donc lui, et lui seul, qui sert maintenant de mesure à toute la maison. Et tout se décide dans Home Assistant, en local.

Deux limites, pour être honnête. La puissance par phase, elle, n'arrive toujours qu'une fois par minute environ : la protection reste lente. Et au moment où j'écris, aucune voiture n'a encore chargé sur la borne avec ce nouveau montage. Il est testé, pas encore éprouvé.

Il s'affinera comme le reste, au fil des données et des problèmes. C'est devenu une habitude : je demande régulièrement de relire l'historique pour trouver les automatisations qui n'ont pas fait ce que je voulais, et les corriger.

## Au moins 217 redémarrages

{{< chart >}}
type: 'bar',
data: {
  labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
  datasets: [
    { label: "Redémarrages", data: [18, 12, 12, 5, 6, 7, 8, 10, 11, 16, 72, 40], backgroundColor: '#e8590c', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Redémarrages par mois" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Voilà le prix de la vitesse. Novembre compte 72 redémarrages, et c'est aussi le mois le plus chargé dans [le dépôt Git de ma configuration](/fr/home-assistant-dans-git-236-pull-requests-et-un-smoke-boot/) : 321 commits. Depuis juillet, 309 pull requests y ont été fusionnées.

Un redémarrage propre prend une douzaine de secondes sur [mon mini PC N100](/fr/laya-sur-un-n100-remplacer-jev-dans-home-assistant-et-le-fine-tuner/). Il a remplacé [le Raspberry Pi 4 de mes débuts](/home-assistant-with-rpi4-improvements/) (en anglais) justement pour ça : la lenteur au démarrage, et les performances en général. Avec tout ce que j'ai ajouté depuis, je ne crois pas que le Pi aurait survécu.

Mais une automatisation qui oublie où elle en était peut laisser un cumulus éteint toute une nuit. C'est pour ça que les règles importantes gardent leur état, et que chaque modification démarre d'abord une copie de Home Assistant avant d'arriver chez moi.

## Le courant, et l'onduleur mort

J'avais un onduleur. Il était mort, ce qui est une façon discrète de ne pas avoir d'onduleur. Cette année, quand le courant tombait, tout tombait avec : la box, le réseau, Home Assistant et le serveur.

Le 29 décembre, je l'ai remplacé par un Eaton Ellipse Pro 1200, relié en USB à Home Assistant. Le lendemain, j'ai coupé le courant exprès, trois fois deux minutes :

| Essai | Résultat |
|---|---|
| 1 | Les machines tiennent, l'alerte arrive sur le téléphone, mais la box internet ne répond plus pendant 101 secondes |
| 2 | Le boîtier des panneaux solaires débranché de la box : aucune perte de réseau |
| 3 | Ce boîtier alimenté lui aussi par l'onduleur : aucune perte non plus |

La box se bloquait quand un appareil câblé dessus n'avait plus de courant. Je ne l'aurais jamais deviné. **Un onduleur qu'on n'a pas testé, c'est une hypothèse.** Il m'en reste d'ailleurs une à vérifier : l'arrêt automatique du serveur après dix minutes sur batterie.

## L'énergie

{{< chart >}}
type: 'bar',
data: {
  labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
  datasets: [
    { label: "Production solaire", data: [180, 244, 649, 791, 770, 828, 909, 760, 562, 469, 250, 123], backgroundColor: '#f2b705', borderRadius: 4, maxBarThickness: 24 },
    { label: "Pompe à chaleur", data: [1433, 954, 672, 320, 283, 181, 172, 172, 174, 335, 1013, 756], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 24 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "kWh par mois" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: true, position: 'bottom' } }
}
{{< /chart >}}

*   **6 534 kWh** produits par les douze panneaux, dont 57 % consommés sur place. Le meilleur jour, le 4 juillet : 40,2 kWh.
*   **15 761 kWh** achetés au réseau. Le soleil a donc couvert 19 % de la consommation de la maison, voitures comprises.
*   **6 462 kWh** pour la pompe à chaleur, un tiers du total.

Les deux courbes se tournent le dos : le soleil est là quand je n'ai pas besoin de chauffer. Rien de nouveau, mais sur un graphique ça calme les envies d'autonomie. La page [solaire](/fr/solar-analysis/) donne tout le détail.

Reste une bizarrerie sur ce graphique : la pompe à chaleur consomme encore plus de 170 kWh par mois en plein été, alors qu'elle ne fait que du chauffage. C'est à peu près 240 W, jour et nuit, pour rien. L'explication est venue en [reprenant ses réglages](/fr/cinq-ans-de-circuits-inverses-ma-pompe-a-chaleur-relue-par-claude/), en novembre :

*   le circulateur était réglé à 100 % en permanence. Même sans besoin de chauffage, l'eau tournait partout dans la maison ;
*   on m'avait conseillé de ne jamais éteindre la pompe à chaleur. J'avais suivi le conseil, mais je n'avais jamais éteint non plus ses deux circuits.

Le circulateur module maintenant, et la consommation à l'arrêt est déjà passée de 240 à 130 W. Cet été, je testerai la suite : couper les deux circuits, en laissant la pompe à chaleur sous tension pour ses protections. L'automatisation est prête. Quand il fait doux et que la pompe ne chauffe plus depuis trois jours, elle me propose sur le téléphone d'éteindre les circuits, puis de les rallumer quand le froid revient. Elle passe par [CSNet Home](https://github.com/mmornati/home-assistant-csnet-home), l'intégration que je maintiens pour la communauté. Verdict dans le bilan 2027.

## Des tableaux qu'on regarde vraiment

L'autre changement de l'année, c'est que la maison se lit enfin sans ouvrir une application.

![Le tableau du salon en noir et blanc : date, météo, prévisions, énergie du jour heure par heure, état du garage, du portail, des volets et de la cave](/images/home-assistant-2026-in-numbers/living-room-eink.webp)

*Le panneau à encre électronique du salon. Quand tout va bien, il le dit en quatre mots.*

![Le tableau de bord de la maison sur grand écran : météo, pièces avec température, lumière et volets, puissance en cours, accès et chauffage](/images/home-assistant-2026-in-numbers/wall-screen.webp)

*La version grand écran. J'ai retiré des deux images ce qui dit qui est à la maison, l'état de l'alarme et les jours de poubelles.*

La ligne la plus importante de ces deux écrans, c'est « rien d'urgent ». Avec 254 automatisations, le plus dur n'est plus de prévenir, c'est de se taire.

## Ce que je ne sais pas mesurer

**L'uptime exact.** Je dirais entre 99,67 % et 99,9 %, mais c'est une estimation. Mon premier calcul donnait 99,67 %, et il était trop sévère : il comptait les pannes de la base d'historique, pas celles de Home Assistant. En face, il y a les arrêts voulus, pour une mise à jour, et les coupures de courant, parfois pour de simples travaux. Ce que je peux affirmer, c'est qu'aucune heure de 2026 n'est vide dans ses statistiques.

**Les coupures de courant.** Je sais qu'il y en a eu. Dans les données, elles ressemblent à n'importe quel autre arrêt.

**Les déclenchements de l'année.** Le détail n'est gardé que trente jours. Multiplier décembre par douze serait malhonnête, puisque beaucoup de ces règles n'existaient pas au printemps.

Pour le bilan 2027, il faudra donc compter dès maintenant : un total de déclenchements par jour, la cause de chaque redémarrage, et chaque passage sur batterie, que l'onduleur sait maintenant signaler.

## Ce que j'en retiens

J'ai commencé l'année avec des appareils connectés. Je la termine avec une maison qui vérifie, qui attend, et qui la plupart du temps décide de ne rien faire.

Ce n'est pas l'achat d'un appareil de plus qui a fait la différence. Les données étaient là depuis longtemps. Il manquait quelqu'un pour les lire.

## Comment c'est fait

Claude Code a rassemblé les chiffres en lecture seule : la base de Home Assistant, l'historique longue durée dans VictoriaMetrics, les événements des trente derniers jours et le dépôt Git. Il a aussi trouvé, et corrigé, sa propre erreur sur l'uptime. Les redémarrages sont un minimum, parce que ceux qui suivent un arrêt complet de la machine ne laissent pas toujours de trace.
