---
title: "Surveiller le Niveau de Sel de Votre Adoucisseur avec Home Assistant"
url: https://blog.mornati.net/fr/monitoring-water-softener-salt-level-with-home-assistant/
author: Marco Mornati
date: 2026-08-16
language: fr
description: "Comment surveiller le niveau de sel de votre adoucisseur d'eau en utilisant un capteur de fuite d'eau Zigbee waterproof et une automatisation Home Assistant."
tags: ["maison-intelligente","home-assistant","zigbee","zigbee2mqtt","adoucisseur","iot"]
translations:
  en: https://blog.mornati.net/monitoring-water-softener-salt-level-with-home-assistant.md
  it: https://blog.mornati.net/it/sorvegliare-il-livello-del-sale-delladdolcitore-con-home-assistant.md
---

# Surveiller le Niveau de Sel de Votre Adoucisseur avec Home Assistant

Si vous avez un adoucisseur d'eau à la maison, vous savez combien il est important de maintenir le réservoir de sel rempli. Manquer de sel signifie que de l'eau dure circule dans votre maison, ce qui peut endommager les appareils, laisser des dépôts de tartre et assécher votre peau. Mais comment savoir quand il est temps de remplir avant qu'il ne soit trop tard ?

## La Solution Intelligente

Au lieu de vérifier manuellement le niveau de sel (ou d'oublier de vérifier jusqu'à ce qu'il soit trop tard), vous pouvez mettre en place un système de surveillance intelligent utilisant un **capteur de fuite d'eau** placé directement dans le réservoir de sel. Le concept est ingénieusement simple :

> **Quand le niveau de sel descend suffisamment bas pour que l'eau atteigne le capteur, il est temps de remplir.**

Cette approche fonctionne car dans un adoucisseur d'eau, la saumure se trouve au fond du réservoir. Pendant que le sel se dissout, le niveau d'eau reste stable, mais quand le sel est presque épuisé, le capteur (placé à un point stratégique bas) se mouille - déclenchant une alerte.

## L'Appareil Recommandé : Capteur de Fuite d'Eau Aqara

J'utilise le **Capteur de Fuite d'Eau Aqara (modèle SJCGQ11LM)** pour cet usage, et je le recommande pour plusieurs raisons :

| Caractéristique | Détails |
|-----------------|---------|
| **Étanchéité** | **IP67** - Entièrement antipoussière et waterproof |
| **Connectivité** | Zigbee (nécessite un hub compatible ou Zigbee2MQTT) |
| **Autonomie** | Plus de 2 ans sur une pile CR2032 |
| **Taille** | Compact : 50mm de diamètre, s'intègre facilement dans les réservoirs |
| **Compatibilité** | Fonctionne avec Home Assistant via Zigbee2MQTT, ZHA, ou Aqara Hub |

La **certification IP67** est cruciale ici - le capteur sera immergé dans l'eau (ou la saumure) régulièrement, et cette certification garantit qu'il peut supporter d'être dans l'eau sans dommage. Le capteur détecte l'eau à seulement 0,5mm de profondeur, ce qui le rend parfait pour une détection précoce.

**Où l'acheter :**
- [Amazon](https://www.amazon.com/dp/B07D39MSZS)
- [AliExpress](https://www.aliexpress.com/item/4000071259351.html)
- [Domadoo (UE)](https://www.domadoo.fr/en/peripheriques/4519-aqara-capteur-d-eau-zigbee-6970504210257.html)

## Implémentation

### 1. Configuration Zigbee2MQTT

D'abord, assurez-vous que votre capteur est appairé avec votre réseau Zigbee. Dans votre `zigbee2mqtt/configuration.yaml`, ajoutez un nom convivial :

```yaml
'0x00158d00xxxxxxxx':
  friendly_name: water_sensor_softner
```

### 2. L'Automatisation

Cette automatisation se déclenche quand le capteur détecte de l'eau (ce qui signifie que le sel est bas) :

```yaml
- id: '1761499181494'
  alias: 'Water: Low Salt in Softener'
  description: Alert when water softener salt is low (sensor sits in salt tank; water reaching it means low salt).
  triggers:
  - entity_id: binary_sensor.water_sensor_softner_water_leak
    from: 'off'
    to: 'on'
    trigger: state
  conditions: []
  actions:
  - action: notify.notify
    data:
      message: '⚠️ Manque de sel dans l''adoucisseur ! Action requise : remplir le réservoir de sel.'
  mode: single
```

### Comment Ça Marche

1. Le capteur repose au fond du réservoir de sel, suspendu au-dessus de la saumure
2. Tant qu'il y a assez de sel, le capteur reste sec
3. Quand le sel descend à un niveau critique, l'eau touche les sondes du capteur
4. Le capteur envoie un signal `water_leak: true` via Zigbee
5. Home Assistant détecte le changement d'état et déclenche l'automatisation
6. Vous recevez une notification pour remplir le sel

## Options de Personnalisation

Vous pouvez améliorer cette installation avec :

- **Notifications multiples** : ajoutez des actions pour email, Telegram ou annonces vocales
- **Intégration dashboard** : ajoutez le capteur à votre dashboard Home Assistant
- **Suivi historique** : surveillez la fréquence des déclenchements pour optimiser votre calendrier de remplissage
- **Vannes intelligentes** : coupez automatiquement l'eau en ajoutant une électrovanne (avancé)

## Faites la même chose chez vous, avec votre assistant IA

Le YAML ci-dessus est propre à ma maison : mon capteur, mes noms d'entités, mon service de notification. Le recopier ne vous avancerait pas beaucoup. Ce qui se transporte d'une maison à l'autre, c'est l'intention, les règles et les garde-fous. Voici donc la recette à donner à votre assistant IA (Claude, ChatGPT, celui que vous utilisez), idéalement connecté à votre Home Assistant. Elle lui demande de partir de vos appareils, pas des miens.

**Recette pour votre assistant IA**

Mon code ne marcherait pas chez vous : pas les mêmes appareils, pas les mêmes capteurs. Donnez plutôt cette recette à votre assistant IA. Elle décrit l'intention, les règles, les garde-fous et des cas de test tirés de mes données, et lui demande de partir de votre installation.

~~~~~text
RECETTE : alerte de niveau de sel de l'adoucisseur (Home Assistant)
Source : https://blog.mornati.net/fr/monitoring-water-softener-salt-level-with-home-assistant/

Tu vas m'aider à créer cette automatisation dans MON Home Assistant. Ne recopie pas le code d'un autre : pars de mes appareils.

AVANT D'ÉCRIRE QUOI QUE CE SOIT
1. Trouve mes capteurs de fuite d'eau et ce que chacun expose : état sec/mouillé, pile, disponibilité.
2. Demande-moi lequel est dans le bac à sel de l'adoucisseur. Ne le devine pas d'après son nom.
3. Liste les services de notification que j'utilise déjà.
4. Pose-moi tes questions, puis attends mes réponses : le capteur est-il prévu pour l'immersion (celui de l'article est IP67), à quelle hauteur est-il posé dans le bac, qui prévenir et comment.
Si tu n'as pas accès à mon Home Assistant, demande-moi au lieu de supposer.

LE PROBLÈME
Un adoucisseur sans sel envoie de l'eau dure dans toute la maison : tartre, appareils abîmés. Je veux être prévenu avant de manquer de sel, sans avoir à ouvrir le bac pour regarder.

CE QUE JE VEUX
A. Un capteur de fuite est placé bas dans le bac à sel. Avec assez de sel, il reste sec. Quand le sel est presque épuisé, l'eau l'atteint : c'est le signal.
B. Quand le capteur passe de sec à mouillé, m'envoyer une notification : il manque du sel, il faut remplir le bac.
C. Une alerte par événement, aucune répétition tant que le capteur reste mouillé.
D. En option, demande-moi d'abord : d'autres canaux (e-mail, Telegram, voix), une carte sur le tableau de bord, un historique des déclenchements.

SEUILS DE DÉPART (à calibrer chez moi)
- Déclenchement : le passage sec -> mouillé, sans délai.
- Le capteur de l'article réagit dès 0,5 mm d'eau : c'est sa hauteur dans le bac qui décide de l'avance que j'aurai. Aide-moi à la choisir.

GARDE-FOUS (non négociables)
- Capteur indisponible ou inconnu : ne rien faire. Ce n'est pas une alerte de manque de sel.
- Un capteur qui revient d'un état indisponible ne doit pas alerter : seul un vrai passage de sec à mouillé compte.
- Cette automatisation ne fait que prévenir. Elle ne touche jamais à une vanne ni à l'arrivée d'eau, sauf demande explicite de ma part.

CAS DE TEST
1. Assez de sel, capteur sec -> il ne se passe rien.
2. Le capteur passe de sec à mouillé -> une notification : manque de sel, remplir le bac.
3. Le capteur reste mouillé pendant des jours -> pas de deuxième notification.
4. Capteur indisponible, puis de retour, mouillé ou sec -> aucune alerte.
5. Bac rempli, capteur de nouveau sec, puis mouillé plus tard -> une nouvelle notification.

MÉTHODE
Propose-moi d'abord un plan court et tes questions. Ensuite écris l'automatisation avec mes entités, explique chaque choix, et montre-moi comment la tester avant de l'activer, par exemple en trempant le capteur dans un verre d'eau. N'ajoute les options qu'une fois l'alerte de base en place.
~~~~~


## Conclusion

Cette solution DIY simple mais efficace transforme votre adoucisseur en appareil intelligent. Plus de devinettes ou de jours d'eau dure inattendus. Le coût total est inférieur à 30 € pour le capteur, et la tranquillité d'esprit n'a pas de prix.

---

**Articles connexes :**
- [Intégrer le Compteur d'Eau Intelligent Everblue avec Home Assistant](https://blog.mornati.net/fr/integrating-the-everblue-smart-water-meter-with-home-assistant/)
- [Home Assistant : des boutons Zigbee pour piloter d'autres appareils](https://blog.mornati.net/fr/boutons-zigbee-pour-piloter-dautres-appareils-avec-home-assistant/)
- [Home Assistant : Contrôle des Volets selon la Température](https://blog.mornati.net/fr/homeassistant-close-cover-to-control-the-home-temperature-v2/)
