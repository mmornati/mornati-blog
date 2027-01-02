---
title: "Volets Velux solaires et gel : ne jamais forcer, fermer avant, ouvrir après"
url: https://blog.mornati.net/fr/velux-solaires-et-gel-ne-jamais-forcer-et-le-verifier-dans-les-donnees/
author: Marco Mornati
date: 2026-12-03
language: fr
description: "Un soir de novembre, trois de mes volets roulants Velux solaires ont refusé de se fermer : les coulisses étaient gelées. Velux dit de ne jamais forcer. Home Assistant ne voit pas le blocage, alors je lui ai appris à le reconnaître, à fermer avant le gel et à ouvrir après. Cinq jours de vraies données, ce qui marche, ce qui ne marche pas encore, et une recette à donner à votre assistant IA pour faire la même chose chez vous."
tags: ["home-assistant","velux","cover","frost","automation","homekit","ai","prompt"]
translations:
  en: https://blog.mornati.net/velux-solar-shutters-and-frost-never-force-and-check-it-in-the-data.md
  it: https://blog.mornati.net/it/velux-solari-e-gelo-mai-forzare-e-verificarlo-nei-dati.md
---

# Volets Velux solaires et gel : ne jamais forcer, fermer avant, ouvrir après

Le soir du 23 novembre, à 20h42, la maison a fermé les volets des chambres comme tous les soirs. Sur le toit, il faisait −1,2 °C. **Un volet s'est fermé. Les trois autres ont fait vingt-cinq secondes de bruit, puis sont revenus exactement où ils étaient : grands ouverts.**

J'ai fait ce que tout le monde fait. J'ai réessayé. Quatre fois, entre 20h44 et 21h00. Quatre refus de plus.

C'était la pire chose à faire.

## Ce que dit Velux

Mes cinq fenêtres de toit ont des volets roulants solaires Velux (la gamme SSL) : un petit panneau, une batterie, un moteur, aucun fil. Ils sont pilotés par la passerelle VELUX ACTIVE, que Home Assistant voit à travers HomeKit.

Sur le gel, le constructeur est clair, et sa notice aussi :

*   après une période humide (pluie, brouillard, ou simplement l'air d'une chambre qu'on aère), **de la condensation se dépose sur les coulisses et les lames, puis gèle** ;
*   le moteur a une **protection de surcharge** : s'il sent une résistance anormale, il s'arrête pour ne pas abîmer le mécanisme ([notice du volet SSL](https://www.bauhaus.ch/product-documents/velux_ssl_fr.pdf)) ;
*   il ne faut **jamais forcer**, et attendre le dégel. Le support Velux conseille au mieux d'entrouvrir la fenêtre pour que la chaleur de la pièce aide un peu.

La glace peut être dans les coulisses et dans le coffre sans se voir de l'extérieur. Et d'après une fiche revendeur, le moteur reste verrouillé une dizaine de minutes après un refus : mes quatre relances n'avaient aucune chance, elles ont seulement fatigué le mécanisme.

La batterie n'y était pour rien. Les volets avaient bougé normalement après plusieurs jours gris, et ils ont tous refusé exactement le premier soir de gel.

## Ce que Home Assistant ne voit pas

L'application Velux affiche « bloqué ». Home Assistant, lui, ne reçoit rien. J'ai vérifié ce que la passerelle publie en HomeKit pour chaque volet : la position demandée, la position actuelle, et l'état du mouvement. Pas de défaut, pas d'obstacle détecté.

Mais le refus laisse une **signature très nette** dans l'historique :

| | Vraie fermeture | Refus |
|---|---|---|
| État | `closing` → `closed` | `closing` → `open` |
| Position | 100 → 34 → 0 | 100 → 100 |
| Durée | 13 secondes | 20 à 60 secondes |

Un volet qui part, puis revient où il était sans avoir bougé de plus de 10 %, est un volet bloqué. C'est tout le détecteur. Rejoué sur dix jours d'historique, il a retrouvé les 7 refus du 23 novembre sans une seule fausse alerte sur les 55 autres mouvements.

## Trois règles

**1. Fermer avant le gel, une seule fois.** Dès qu'il fait nuit dehors (aucune lumière n'est perdue), si le gel arrive : 2 °C ou moins, ou bien 5 °C ou moins avec un minimum prévu à 0 °C dans la nuit. Une commande, une fois par soir, et plus rien.

**2. Reporter l'ouverture du matin.** À 7h15, les jours d'école, il gèle encore. L'ouverture n'est pas envoyée, elle est mise en attente. Elle part une seule fois, plus tard, quand il fait plus de 1 °C, ou dès 0 °C si le soleil est sorti. À 15h00, si rien n'a été possible, l'attente est abandonnée et je reçois un message : les volets restent fermés.

**3. Ne jamais relancer.** Chaque mouvement est observé. Un refus déclenche une alerte (« gel probable, ne pas réessayer »), et le volet est marqué bloqué pendant 12 heures : aucune automatisation ne lui enverra d'ordre. Si quelqu'un le relance à la main dans les dix minutes, un second message rappelle pourquoi il vaut mieux attendre.

Et l'humidité ? Physiquement, elle compte : sans eau, pas de glace. Mais chez moi, en novembre, elle est entre 85 et 96 % **tous les soirs**, y compris ceux où tout se ferme sans problème. Elle ne distingue rien. Elle est donc notée à chaque mouvement, avec le point de rosée, mais elle ne fait pas partie de la règle. C'est la température qui décide.

## Cinq jours de vraies données

| | Température extérieure (°C) | Fermeture réussie | Ouverture réussie | Refus (volet bloqué) |
|---|---:|---:|---:|---:|
| 23 11h | 2.8 |  |  |  |
| 23 12h | 4.1 |  |  |  |
| 23 13h | 5 |  |  |  |
| 23 14h | 5.8 |  |  |  |
| 23 15h | 4.6 |  |  |  |
| 23 16h | 3 |  |  |  |
| 23 17h | 1.4 |  |  |  |
| 23 18h | 0.2 |  |  |  |
| 23 19h | -0.5 |  |  |  |
| 23 20h | -1.2 |  |  | -1.2 |
| 23 21h | -1.5 |  |  |  |
| 23 22h | -1.8 |  |  |  |
| 23 23h | -1.9 |  |  |  |
| 24 00h | -2.4 |  |  |  |
| 24 01h | -2.6 |  |  |  |
| 24 02h | -2.7 |  |  |  |
| 24 03h | -2.9 |  |  |  |
| 24 04h | -2.9 |  |  |  |
| 24 05h | -3.1 |  |  |  |
| 24 06h | -3.1 |  |  |  |
| 24 07h | -2.9 |  |  |  |
| 24 08h | -2.9 |  |  |  |
| 24 09h | -2.5 |  |  |  |
| 24 10h | -0.9 |  |  |  |
| 24 11h | 0.8 |  |  |  |
| 24 12h | 2.4 |  |  |  |
| 24 13h | 3.9 |  |  |  |
| 24 14h | 5.2 |  |  |  |
| 24 15h | 4.3 |  |  |  |
| 24 16h | 2.9 |  |  |  |
| 24 17h | 1.7 | 2 |  |  |
| 24 18h | 1 |  |  |  |
| 24 19h | 0.5 |  |  |  |
| 24 20h | 0.1 |  |  |  |
| 24 21h | -0.3 |  |  |  |
| 24 22h | -0.7 |  |  |  |
| 24 23h | -0.9 |  |  |  |
| 25 00h | -1 |  |  |  |
| 25 01h | -1.1 |  |  |  |
| 25 02h | -1.1 |  |  |  |
| 25 03h | -1.2 |  |  |  |
| 25 04h | -1.5 |  |  |  |
| 25 05h | -1.8 |  |  |  |
| 25 06h | -1.7 |  |  |  |
| 25 07h | -1.8 |  |  |  |
| 25 08h | -1.6 |  |  |  |
| 25 09h | -1.6 |  |  |  |
| 25 10h | -0.5 |  |  |  |
| 25 11h | 1.4 |  | 0.4 |  |
| 25 12h | 1.9 |  |  |  |
| 25 13h | 1.6 |  |  |  |
| 25 14h | 1.4 |  |  |  |
| 25 15h | 1.5 |  |  |  |
| 25 16h | 1.3 | 1.2 |  |  |
| 25 17h | 1.1 |  |  |  |
| 25 18h | 1.1 |  |  |  |
| 25 19h | 1.1 |  |  |  |
| 25 20h | 1.4 |  |  |  |
| 25 21h | 1.3 |  |  |  |
| 25 22h | 1.4 |  |  |  |
| 25 23h | 1.3 |  |  |  |
| 26 00h | 1.2 |  |  |  |
| 26 01h | 1 |  |  |  |
| 26 02h | 0.8 |  |  |  |
| 26 03h | 0.6 |  |  |  |
| 26 04h | -0.3 |  |  |  |
| 26 05h | -1.1 |  |  |  |
| 26 06h | -1.6 |  |  |  |
| 26 07h | -1.9 |  |  |  |
| 26 08h | -2.2 |  |  |  |
| 26 09h | -2.3 |  |  |  |
| 26 10h | -1.1 |  |  |  |
| 26 11h | 0.2 |  | 0.1 | 0.1 |
| 26 12h | 1.3 |  |  |  |
| 26 13h | 2.3 |  |  |  |
| 26 14h | 3 |  |  |  |
| 26 15h | 1.9 |  |  |  |
| 26 16h | 0.3 |  |  |  |
| 26 17h | -0.9 | -0.5 |  |  |
| 26 18h | -1.4 |  |  |  |
| 26 19h | -1.7 |  |  |  |
| 26 20h | -2.2 |  |  |  |
| 26 21h | -2.7 |  |  |  |
| 26 22h | -3.1 |  |  |  |
| 26 23h | -2.6 |  |  |  |
| 27 00h | -1.8 |  |  |  |
| 27 01h | -1.2 |  |  |  |
| 27 02h | -1 |  |  |  |
| 27 03h | -0.9 |  |  |  |
| 27 04h | -0.9 |  |  |  |
| 27 05h | -2.3 |  |  |  |
| 27 06h | -3.2 |  |  |  |
| 27 07h | -3.7 |  |  |  |
| 27 08h | -4 |  |  |  |
| 27 09h | -4 |  |  |  |
| 27 10h | -1.8 |  |  |  |
| 27 11h | 0.7 |  | 0.1 | 0.1 |
| 27 12h | 2.6 |  |  |  |
| 27 13h | 3.8 |  |  |  |
| 27 14h | 4.5 |  |  |  |
| 27 15h | 3.3 |  |  |  |
| 27 16h | 1.6 |  |  |  |
| 27 17h |  | 0.9 |  |  |
| 27 18h | -1.4 |  |  |  |
| 27 19h | -1.6 |  |  |  |
| 27 20h | -1.8 |  |  |  |
| 27 21h | -2.2 |  |  |  |
| 27 22h | -2.9 |  |  |  |
| 27 23h | -3.1 |  |  |  |
| 28 00h | -2.6 |  |  |  |
| 28 01h | -2.2 |  |  |  |
| 28 02h | -2.1 |  |  |  |
| 28 03h | -2.3 |  |  |  |
| 28 04h | -2.4 |  |  |  |
| 28 05h | -3.2 |  |  |  |
| 28 06h | -3.2 |  |  |  |
| 28 07h | -3 |  |  |  |
| 28 08h | -2.8 |  |  |  |
| 28 09h | -2.4 |  | -2.5 | -2.5 |


| | Quand | Dehors | Résultat |
|---|---|---|---|
| 23 nov., fermeture habituelle | 20h42 | −1,2 °C | **3 volets sur 4 refusent**, puis 4 relances refusées |
| 24 au 27 nov., fermeture avant le gel | 16h50 à 17h10 | −0,5 à 2,0 °C | **17 fermetures, 0 refus** |
| 24 au 27 nov., ouverture reportée | 11h00 à 11h20 | 0,0 à 0,4 °C | 14 ouvertures, **2 refus** |
| 28 nov., ouverture à la main | 9h23 | −2,5 °C | 4 ouvertures, **1 refus** |

Le soir, le problème a disparu. Les nuits sont pourtant descendues jusqu'à −4,5 °C, mais les volets étaient déjà en bas depuis des heures.

Le matin, c'est moins net, et c'est la partie intéressante.

## Le matin du 28 novembre

Samedi, pas d'école, pas d'ouverture automatique à 7h15. À 9h23, quelqu'un ouvre les cinq volets à la main. Il fait −2,5 °C. D'après ma règle, c'est trop tôt de trois degrés et demi.

**Quatre volets s'ouvrent sans broncher. Le cinquième refuse.** L'alerte arrive dans la minute, personne ne le relance, il est resté fermé.

Mis à côté des deux refus de la semaine, ça dessine quelque chose :

*   les deux ouvertures refusées par l'automatisation l'ont été à **0,1 °C**, juste au-dessus de mon seuil « soleil » ;
*   les **trois refus à l'ouverture viennent des deux mêmes volets**, ceux du versant nord-nord-est, à l'opposé des panneaux solaires. Le matin, ils ne voient pas le soleil ;
*   les volets du versant ensoleillé, eux, se sont ouverts à −2,5 °C.

Ma règle traite les cinq volets de la même façon, avec un capteur de lumière posé du côté du soleil. Pour le versant nord, il ne dit rien. La température de l'air ne suffit pas : ce qui compte, c'est ce que le toit a reçu.

## La date qui dit où chercher

Ce que je préfère dans cette automatisation, ce n'est pas la règle. C'est le journal.

Chaque mouvement d'un volet produit un événement daté : quel volet, dans quel sens, réussi ou refusé, la température, l'humidité, le point de rosée. **Quand un volet bloque, je n'ai pas un vague souvenir (« il me semble que ça a coincé cette semaine »), j'ai une date et une heure.** Et avec une date, on sait exactement où aller regarder dans l'historique : la lumière à ce moment-là, la température une heure avant, ce que les autres volets ont fait à la même seconde.

C'est comme ça que les trois points du paragraphe précédent sont sortis : pas en réfléchissant, en relisant cinq jours d'événements. Et c'est ce qui permet de corriger les scripts sur des faits. Les prochaines modifications sont déjà en cours : un seuil d'ouverture plus prudent, une condition différente pour le versant nord, et une question que je n'ai pas encore tranchée (faut-il une seconde tentative, une seule, bien plus tard, pour un volet resté fermé ?).

Ce journal sert aussi à [Jev, le modèle de décision](https://blog.mornati.net/fr/jev-home-assistant-un-modele-de-decision-pour-mes-automatisations/) que j'interroge en parallèle de mes règles. Pour l'instant il observe seulement : avec un seul soir d'incident en mémoire, il ne peut pas en savoir plus que la règle. On en reparlera à la fin de l'hiver.

## Pourquoi je ne publie plus mon YAML

Pendant des années, j'ai collé le code de mes automatisations dans mes articles, [comme pour les volets et la chaleur](https://blog.mornati.net/fr/homeassistant-close-cover-to-control-the-home-temperature-v2/). Je ne le fais plus, et celle-ci montre bien pourquoi : 470 lignes, pleines de noms d'entités qui n'existent que chez moi, de seuils réglés pour mon toit, d'un capteur de lumière qui regarde ma terrasse. Vous copier ça ne vous avancerait pas. Il faudrait tout réécrire.

Ce qui se transporte d'une maison à l'autre, ce n'est pas le code. C'est **l'intention, les règles, les garde-fous, et les cas qui ont mal tourné**. Et aujourd'hui, un assistant IA sait très bien écrire une automatisation Home Assistant à partir de ça, surtout s'il peut regarder vos appareils.

Voici donc la recette de cet article. Donnez-la à votre assistant (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant. Elle lui demande de commencer par vos volets et vos capteurs, pas par les miens, et elle contient mes cas réels comme tests.

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : volets de toit motorisés et gel (Home Assistant)
Source : https://blog.mornati.net/fr/velux-solaires-et-gel-ne-jamais-forcer-et-le-verifier-dans-les-donnees/

Tu vas m'aider à créer cette automatisation dans MON Home Assistant. Ne recopie pas le code d'un autre : pars de mes appareils.

AVANT D'ÉCRIRE QUOI QUE CE SOIT
1. Liste mes volets de toit (entités cover) et dis-moi ce qu'ils exposent : position, états opening/closing, un éventuel attribut d'obstacle ou de défaut.
2. Trouve mes sources pour : la température extérieure, la prévision météo heure par heure, la lumière extérieure (capteur de luminosité, sinon la hauteur du soleil).
3. Regarde quelles automatisations ouvrent ou ferment déjà ces volets, et à quelle heure.
4. Pose-moi les questions utiles, puis attends mes réponses : orientation de chaque volet (quel versant voit le soleil le matin), pièces concernées, heure à laquelle on peut fermer sans gêner, comment je veux être prévenu.
Si tu n'as pas accès à mon Home Assistant, demande-moi ces informations au lieu de les supposer.

LE PROBLÈME
Quand l'humidité gèle dans les coulisses, le moteur du volet refuse de bouger (protection de surcharge). Le constructeur dit de ne jamais forcer et d'attendre le dégel. Réessayer ne sert à rien et fatigue le mécanisme.

CE QUE JE VEUX
A. Détecter un refus. Signature observée : le volet passe à closing (ou opening), puis revient à son état de départ en moins d'une minute, avec une position qui a bougé de moins de 10 %. Vérifie cette signature dans MON historique avant de t'y fier. Un volet devenu indisponible pendant le mouvement n'est pas un refus.
B. Fermer avant le gel. Quand il fait nuit dehors et que le gel arrive, fermer les volets encore ouverts, une seule commande, une seule fois par soir.
C. Reporter l'ouverture du matin. S'il gèle à l'heure prévue, ne pas envoyer l'ordre : le mettre en attente et l'envoyer une seule fois quand les conditions sont bonnes. Passé une heure limite, abandonner et me prévenir.
D. Tenir un journal. Chaque mouvement : date et heure, volet, sens, réussi ou refusé, température, humidité, point de rosée. C'est ce journal qui servira à corriger les seuils.

SEUILS DE DÉPART (à calibrer chez moi, ne les prends pas pour acquis)
- Fermer : température <= 2 °C, ou <= 5 °C avec un minimum prévu <= 0 °C dans la nuit.
- « Nuit » : moins de 10 lx et soleil sous 3° de hauteur.
- Ouvrir : température > 1 °C. Attention, « 0 °C avec du soleil » s'est révélé trop juste.
- Volet refusé : considéré bloqué 12 h, exclu de toutes les commandes automatiques.
- Abandon de l'ouverture en attente : 15h00.
Traite chaque versant séparément : un volet à l'ombre le matin dégèle bien plus tard qu'un volet au soleil.

GARDE-FOUS (non négociables)
- Une commande par décision. Jamais de boucle de relance, nulle part.
- Capteur de température indisponible ou inconnu : ne rien faire.
- Ne jamais bloquer une commande manuelle. Si quelqu'un relance un volet moins de 10 minutes après un refus, envoyer un rappel, rien de plus.
- Un blocage doit expirer tout seul : un volet bloqué en se fermant reste ouvert, et aucun mouvement ne viendra l'effacer.

CAS DE TEST (faits réels, novembre 2026)
1. 17h15, nuit tombée, 1,6 °C, 85 % d'humidité, minimum prévu sous 0 °C -> doit fermer. (Sans la règle, la fermeture à 20h42 par −1,2 °C a été refusée par 3 volets sur 4.)
2. Volet à 100 %, passe à closing, revient à open à 100 % après 25 s -> refus détecté, alerte, aucune relance.
3. Volet 100 -> 34 -> 0 en 13 s -> mouvement normal, pas d'alerte.
4. 7h15, −3 °C -> ouverture mise en attente, aucun ordre envoyé.
5. 11h10, 0,1 °C, soleil : 4 volets s'ouvrent, celui du versant nord refuse -> le seuil d'ouverture de ce versant doit être plus prudent.
6. 15 h, après-midi lumineuse, 1,5 °C -> ne ferme pas (il fait jour).
7. Soir à 9 °C, aucun gel prévu -> aucune action.
8. Trois volets refusent dans la même seconde -> les trois sont notés bloqués, aucun n'est oublié.

MÉTHODE
Propose-moi d'abord un plan court et tes questions. Ensuite écris l'automatisation avec mes entités, explique chaque seuil, et montre-moi comment la tester sur mon historique avant de l'activer. Commence par le détecteur et le journal seuls (ils n'envoient aucune commande), et n'ajoute les fermetures et ouvertures automatiques qu'ensuite.
~~~~~


Deux conseils. Laissez l'assistant vous poser ses questions avant d'écrire quoi que ce soit, c'est là que votre installation entre dans l'automatisation. Et gardez le journal : c'est lui qui vous dira, dans trois semaines, quel seuil était faux.

## Comment ça a été fait

L'automatisation a été conçue le soir même du 23 novembre, dans une session Claude Code sur le dépôt de ma configuration Home Assistant : lecture de l'historique des dix jours précédents, recherche de ce que dit Velux, un plan avec quatre questions pour moi, puis le code et un test qui rejoue les états réels. Cet article a été écrit cinq jours plus tard, dans une autre session, qui a relu l'historique de production (les événements de chaque mouvement, les températures heure par heure) pour en tirer les chiffres ci-dessus. C'est cette relecture qui a fait apparaître le versant nord, et une troisième session corrige maintenant les règles. Ma part : les relances inutiles du premier soir, les réponses aux questions, et l'orientation du toit.
