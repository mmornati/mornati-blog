---
title: "Récupérer les données de ma XPENG : trois façons, dont une pour tout le monde"
categories:
- smart-home
- programming
tags:
- xpeng
- electric-car
- home-assistant
- data-act
- open-source
- self-hosting
- mqtt
- go
- privacy
- ai
date: '2027-02-15T09:00:00+01:00'
draft: false
slug: donnees-xpeng-trois-facons-de-les-recuperer
translationKey: xpeng-data-three-ways
cover: cover.jpg
showHero: true
keyfigure: '1 ligne par seconde, 30 jours en arrière'
description: "À l'achat de ma XPENG G6, récupérer mes données n'était « ni planifié ni prévu ». Presque deux ans plus tard, j'ai trois façons de le faire : une clé sur la prise diagnostic, le cloud de l'application, et l'export officiel que le Data Act oblige XPENG à fournir. Ce que donne chacune, ce qui peut casser, et xpeng-bridge, le petit programme libre qui les réunit."
summary: "Une clé WiCAN Pro qui se vide au retour à la maison, le cloud de XPENG lu en direct avec un second compte, et l'export officiel : une ligne par seconde sur 30 jours, sans certificat ni matériel. Quelle donnée vient d'où, pourquoi la position change tout, ce qui peut s'arrêter demain, et comment garder son historique chez soi avec un seul fichier Compose."
---

On lit tout et son contraire sur les voitures électriques. Avant d'acheter ma XPENG G6, j'ai passé des mois à me renseigner. Depuis, bientôt deux ans : zéro problème.

Il me manquait une chose. J'aime les chiffres, surtout quand ils aident à faire mieux. Combien elle consomme vraiment, l'hiver, sur autoroute ? Combien coûtent 100 km ? Est-ce que la batterie s'use ? Avec une Tesla, on installe [TeslaMate](https://github.com/teslamate-org/teslamate) et on a les réponses. J'ai posé la question à XPENG au début : ce n'était ni planifié, ni prévu.

Aujourd'hui, j'ai ces données de trois façons différentes. **La troisième marche sans matériel, sans second compte et sans bricolage**, et elle vient de XPENG. Si vous êtes pressé, [allez-y directement](#lexport-officiel).

## À qui sont ces données ?

Depuis le 12 septembre 2025, l'Europe a une réponse. Le [Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj) dit que l'utilisateur d'un objet connecté peut obtenir les données qu'il produit, gratuitement et dans la même qualité que le fabricant. En continu et en temps réel, mais seulement « si c'est pertinent et techniquement possible ».

Pour les voitures, la Commission a publié un [guide](https://digital-strategy.ec.europa.eu/en/library/guidance-vehicle-data-accompanying-data-act). Il cite la position, le niveau de batterie, la consommation. Ce guide n'a pas la force d'un jugement, et rien n'impose une API.

Chaque marque fait donc à sa façon. Tesla a une API officielle, payante au-delà d'une [remise mensuelle](https://developer.tesla.com/docs/fleet-api/billing-and-limits). BMW propose CarData, que des utilisateurs branchent [directement en MQTT](https://community.home-assistant.io/t/bmw-cardata-directly-via-mqtt/999864). Chez Volkswagen, l'accès non officiel que beaucoup utilisaient [a été restreint](https://github.com/robinostlund/homeassistant-volkswagencarnet/issues/977) en 2026, et il reste un portail Data Act.

Mon avis est simple : c'est ma voiture, ce sont mes trajets. Lire ces données devrait être normal.

## Étape zéro : passer par un autre

En avril 2025, j'avais écrit un premier outil, [xpeng-mate](https://github.com/mmornati/xpeng-mate). Il récupérait les données dans ABRP, le planificateur de trajets, pour les afficher dans Grafana. Ça marchait, avec un abonnement et un intermédiaire de plus. Ce n'était pas chez moi.

## La clé sur la prise diagnostic

La [WiCAN Pro](https://www.crowdsupply.com/meatpi-electronics/wican-pro) se branche sur la prise OBD, comme l'outil d'un garagiste, et lit ce que les calculateurs de la voiture se disent. Elle est vendue 89 dollars.

Encore faut-il savoir traduire. Personne ne documente les codes de la G6 : ils ont été trouvés à plusieurs, dans [une discussion GitHub](https://github.com/meatpiHQ/wican-fw/issues/371) ouverte en mars 2025. J'y ai apporté quelques morceaux, comme l'altitude ou la température du liquide de refroidissement, et l'un d'eux a été corrigé par un autre participant. Le profil actuel doit surtout à stevelea, frankyman88 et jcugat.

Le firmware 6, encore en bêta quand j'écris, a changé la donne : la clé enregistre tout sur sa carte SD, puis rejoue le trajet à l'arrivée.

{{< dav file="wican-flow" caption="De la prise diagnostic à l'historique. L'animation tourne toute seule ; ouvrez le lecteur pour avancer étape par étape." >}}

C'est la source la plus riche sur la batterie : sa santé, la tension de chaque cellule, 35 sondes de température. Elle a trois limites.

*   **Elle se vide à la maison.** Tant que la voiture n'a pas retrouvé le Wi-Fi, je n'ai rien. On peut contourner avec le Wi-Fi de la voiture et un VPN, au prix d'une installation de plus.
*   **Son horloge dérive.** J'ai mesuré 226 secondes de retard. Il faut recaler les trajets.
*   **Elle ne connaît pas la position.**

Ce dernier point paraît secondaire. Il ne l'est pas. Sans position, une recharge est « ailleurs », un trajet a une distance mais pas de destination, et une consommation élevée reste sans explication. Autoroute ou montagne ? Avec elle, le journal se lit tout seul.

## Le cloud de l'application

L'application du téléphone, elle, sait où est la voiture. Le projet [xpengtoolkit](https://github.com/xpengtoolkit/xpengtoolkit) a compris comment elle parle aux serveurs de XPENG, et en a fait une intégration Home Assistant complète.

L'astuce est de créer un **second compte XPENG**, puis de lui partager la voiture depuis l'application. XPENG n'accepte qu'une session par compte : avec le vôtre, votre téléphone serait déconnecté.

Et là, tout arrive en direct : batterie, position, portes, vitres, pneus, chauffage. Si vous voulez piloter la voiture depuis Home Assistant, c'est ce projet qu'il vous faut.

### Ma version : xpeng-bridge

J'ai voulu quelque chose de plus petit, avec moins de droits. [xpeng-bridge](https://mmornati.github.io/xpeng-bridge/) est un programme en Go, dans un seul conteneur, [libre](https://github.com/mmornati/xpeng-bridge). Il n'est pas parti de zéro : son code de protocole est un portage de celui de xpengtoolkit, sous licence MIT. Sans eux, il n'existerait pas.

*   **Il vit hors de Home Assistant.** Le compte et la session restent dans le conteneur. Home Assistant ne reçoit que des valeurs, par MQTT, et n'importe quel autre outil peut les lire aussi.
*   **Il ne sait que lire.** Aucune commande n'existe dans son code. Il ne peut ni ouvrir, ni démarrer la voiture.
*   **Il laisse la voiture dormir.** La réveiller use la batterie 12 V. Par défaut, il ne lui demande rien. Chez moi, je l'autorise à l'interroger toutes les 30 secondes en roulant et toutes les 5 minutes en charge.

{{< dav file="bridge-flow" caption="Deux entrées, qui marchent l'une sans l'autre : le direct et l'export." >}}

### Le certificat, soyons honnêtes

Pour parler à ces serveurs, il faut présenter le certificat contenu dans l'application officielle. Il n'identifie pas une personne : c'est le même pour tout le monde. Il appartient à XPENG, donc xpeng-bridge ne le fournit pas. xpengtoolkit explique [comment l'extraire de sa propre copie de l'application](https://github.com/xpengtoolkit/xpengtoolkit/blob/HEAD/custom_components/xpeng/certs/README.md). Attention, il n'est plus dans les versions Android récentes, à partir de la 3.13.0.

Il faut donc le dire clairement : **cette voie peut s'arrêter demain matin.** Si XPENG change le certificat ou ferme l'API, le direct s'éteint. XPENG peut aussi restreindre un compte qui l'utilise. Je m'en sers en le sachant.

## L'export officiel

Je pensais que XPENG ne proposait toujours rien. J'avais tort, et c'est XPENG qui me l'a dit : je leur avais écrit pour une autre question sur mes données, et leur équipe m'a répondu, avec un lien vers ce portail. Leur page [Data Act](https://www.xpeng.com/data-act/my-data) permet au propriétaire de demander ses données et de les télécharger.

J'ai testé, sans trop y croire : 30 jours, toutes les catégories. Quelques minutes plus tard, j'avais trois fichiers CSV et **592 203 lignes : une par seconde, dès que la voiture est éveillée.**

C'est plus fin que tout ce que j'avais construit. Vitesse, puissance, batterie, pneus, et même ce que mes outils ne voyaient pas : les accélérations et l'angle du volant. Sur un trajet de 251 km, l'export donne 53,5 kWh, et ma clé 53,8.

Il manque la position, la santé de la batterie et le direct. Et l'historique s'arrête à 30 jours : ce qu'on n'a pas demandé à temps est perdu.

### Du fichier à l'historique

xpeng-bridge sait donc aussi lire ces fichiers, et **cette partie marche seule** : pas de second compte, pas de certificat, pas de Home Assistant. Il suffit de Docker et d'un dossier vide.

```bash
curl -LO https://raw.githubusercontent.com/mmornati/xpeng-bridge/main/compose.yaml
docker compose --profile grafana up -d
docker compose logs xpeng-bridge
```

Le programme démarre avec sa base de données et Grafana. Les journaux donnent un code pour ouvrir la page de réglage, où chaque partie s'allume séparément.

![La page de réglage de xpeng-bridge : l'historique est allumé, le direct et Home Assistant sont éteints](/images/xpeng-data-three-ways/setup.png)

Ensuite, on dépose le ZIP de XPENG sur la page d'import. Ce qui est déjà connu est sauté : le même fichier déposé deux fois n'écrit rien la seconde. Les fichiers sont lus en mémoire, jamais gardés, et le numéro de série de la voiture, présent sur chaque ligne, n'est pas lu.

![La page d'import : un export ajouté, 64 périodes et 1 240 664 points écrits](/images/xpeng-data-three-ways/import.png)

Trois tableaux de bord Grafana sont fournis : les trajets, les recharges, la voiture.

![Un trajet d'autoroute puis une charge rapide dans Grafana : vitesse, puissance, niveau et température de la batterie](/images/xpeng-data-three-ways/grafana-one-drive.png)

*Ces trois captures montrent une voiture inventée. Le projet contient un script qui en fabrique l'export : vous pouvez tout essayer sans voiture.*

### Et chaque semaine, tout seul

Demander un fichier à la main, on le fait deux fois, puis on oublie. La passerelle peut donc envoyer ma demande à ma place, une fois par semaine, attendre le fichier et l'importer.

Je me connecte moi-même sur le site de XPENG, captcha compris, puis je colle dans la page la ligne `Cookie` de mon navigateur. **Cette ligne vaut un mot de passe** : elle reste dans le conteneur et ne se partage pas. Quand XPENG ferme la session, tout s'arrête et Home Assistant me prévient.

Le premier passage complet a eu lieu le 28 décembre : demande à 11 h 55, données importées à 12 h 00. Il avait fallu deux essais ratés avant, parce que le site répondait par une erreur 502 à un en-tête trop court.

## Quelle donnée vient d'où

| Donnée | Clé WiCAN | Cloud | Export |
|---|:---:|:---:|:---:|
| Vitesse, kilométrage, batterie | oui | oui | oui |
| **Position** | non | **oui** | non |
| Tension et courant de la batterie | oui | en charge | oui |
| **Santé de la batterie, cellules, 12 V** | **oui** | non | non |
| Températures de la batterie | 35 sondes | non | min et max |
| Moteur, accélérateur | oui | non | oui |
| **Accélérations, volant** | non | non | **oui** |
| Portes, pneus | non | oui | oui |
| **Vitres, verrouillage, chauffage** | non | **oui** | non |

| En pratique | Clé WiCAN | Cloud | Export |
|---|---|---|---|
| À acheter | la clé | rien | rien |
| Quand | au retour à la maison | en direct | jusqu'à la veille |
| Finesse | 1 à 10 s | 30 s en roulant | 1 s |
| Le passé | depuis l'installation | depuis l'installation | 30 jours |
| Certificat, second compte | non | oui | non |
| Officiel | non | non | **oui** |

Les trois ne se remplacent pas. Chez moi, elles vont dans la même base, avec une règle pour ne rien compter deux fois : la clé d'abord, le cloud dans ses trous, l'export pour le reste.

Si je devais conseiller :

*   **Juste curieux ?** Demandez l'export et ouvrez-le. Rien à installer.
*   **Garder l'historique ?** xpeng-bridge avec l'export seul.
*   **La voiture dans Home Assistant ?** xpengtoolkit, ou xpeng-bridge si la lecture suffit.
*   **Suivre l'usure de la batterie ?** La clé.

## Vous avez une autre XPENG ?

Tout ceci a été vérifié sur une seule voiture, ma G6 européenne. Rien dans le code n'est réservé à ce modèle, mais une G9 ou une X9 peut nommer ses colonnes autrement.

La page d'import a un bouton pour le savoir, « Vérifier la compatibilité ». Il n'ajoute rien et marche même sans base de données. Il écrit un rapport à coller dans une [issue](https://github.com/mmornati/xpeng-bridge/issues), sans numéro de série, ni date, ni position, ni kilométrage. Relisez-le avant de le publier, et gardez l'export lui-même pour vous.

## Ce que je demande à XPENG

L'essentiel est fait, et bien fait : un export à la seconde, gratuit, prêt en quelques minutes. Il manque la position, et une API en lecture pour ne pas avoir à recopier un cookie. Ce jour-là, je supprimerai la moitié de mon code avec plaisir.

Restait à savoir ce que ces chiffres racontent : l'hiver, l'autoroute, les recharges, la batterie. C'est le sujet du prochain article, mercredi.

## Comment c'est fait

xpeng-bridge a été écrit avec Claude Code. Je décide, je teste sur la vraie voiture et je relis. Les comparaisons entre les sources ont été faites pour cet article, sur mes propres données.

*Projet non officiel, sans lien avec XPENG.*
