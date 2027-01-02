---
title: "Automatisez facilement votre maison avec les appareils Hitachi : une intégration personnalisée pour Home Assistant"
url: https://blog.mornati.net/fr/seamlessly-automate-your-home-with-hitachi-devices-a-custom-home-assistant-integration/
author: Marco Mornati
date: 2025-01-26
language: fr
description: "Intégrez les appareils Hitachi avec Home Assistant en utilisant une intégration personnalisée CS-Net pour la surveillance et le contrôle en temps réel."
tags: ["integration","smart-home","home-assistant"]
translations:
  en: https://blog.mornati.net/seamlessly-automate-your-home-with-hitachi-devices-a-custom-home-assistant-integration.md
  it: https://blog.mornati.net/it/automatizzare-la-casa-con-i-dispositivi-hitachi-e-home-assistant.md
---

# Automatisez facilement votre maison avec les appareils Hitachi : une intégration personnalisée pour Home Assistant

La domotique a transformé notre façon d'interagir avec nos espaces de vie, offrant un contrôle, un confort et une efficacité sans précédent. Aujourd'hui, je suis ravi de présenter une intégration personnalisée qui comble le fossé entre les appareils Hitachi et Home Assistant pour de meilleures automatisations.

## Pourquoi cette automatisation ?

Hitachi a récemment apporté des changements importants à son module sans fil. Ces changements, qui visent à simplifier l'écosystème, ont introduit de nouveaux défis pour les passionnés de domotique :

* **Matériel simplifié :** Hitachi est passé de deux modules coûteux pour la connectivité sans fil à un seul module plus économique.

    ![Le matériel pour connecter une pompe à chaleur Yutaki à internet : deux anciens modules remplacés par le seul ATW-IOT-01](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860124/blog/blog/seamlessly-automate-your-home-with-hitachi-devices-a-custom-home-assistant-integration/00-04f567af-74ab-40ea-9bf1-8951e090b90b.png.png)

* **Options de connectivité limitées :** Le nouveau module est conçu pour se connecter exclusivement via l'application officielle et le site web, supprimant les options précédemment disponibles comme les API ou Modbus.
* **Découverte de la solution :** En analysant comment le site officiel communique avec les appareils, j'ai identifié une liste d'URL contenant les informations de contrôle nécessaires. Cette découverte est devenue la base pour construire cette automatisation personnalisée.

Cette intégration comble le fossé en exploitant ces connaissances, permettant un contrôle direct des appareils Hitachi au sein de l'écosystème Home Assistant.

> **Note :** Comme je possède uniquement une pompe à chaleur Hitachi Yutaki, je ne suis pas sûr du fonctionnement de l'intégration avec d'autres appareils.

## Fonctionnalités clés de l'intégration

Cette intégration personnalisée, disponible sur [GitHub](https://github.com/mmornati/home-assistant-csnet-home), apporte des capacités puissantes à votre configuration domotique :

* **Support des appareils :** Intégration transparente avec les appareils Hitachi utilisant le protocole de communication CS-Net.
* **Surveillance en temps réel :** Visualisez les mises à jour de statut et les diagnostics directement dans Home Assistant.
* **Contrôle complet :** Ajustez les paramètres de l'appareil comme la température, le mode et l'état d'alimentation à distance.
* **Prêt pour l'automatisation :** Exploitez le moteur d'automatisation de Home Assistant pour créer des règles et des déclencheurs basés sur l'activité de l'appareil.

## Comment ça fonctionne

Cette intégration exploite le protocole CS-Net pour communiquer avec les appareils Hitachi pris en charge. Une fois installée, elle établit une connexion entre Home Assistant et vos appareils, permettant une communication bidirectionnelle pour le contrôle et les mises à jour de statut. Le processus d'installation est simple et nécessite un minimum d'expertise technique.
Elle utilise vos identifiants CSNet Home pour établir la communication et, lorsque des erreurs se produisent, elle s'authentifie à nouveau. Pour l'instant, il n'y a pas de meilleure façon de communiquer avec le service.

## Guide d'installation étape par étape

Voici comment commencer :

1. **Téléchargez l'intégration :** Ajoutez le dépôt de l'intégration aux dépôts personnalisés HACS.
2. **Installez :** Installez en recherchant "csnet" ou "hitachi" dans la liste des intégrations HACS disponibles.
3. **Redémarrez Home Assistant :** Rechargez votre instance pour activer l'intégration.
4. **Ajoutez la nouvelle intégration :** Allez dans la section "Appareils" et ajoutez la nouvelle intégration (en utilisant les mêmes filtres que dans HACS).
5. **Configurez :** L'interface vous demandera vos identifiants, et si tout se passe bien, elle affichera les appareils climate trouvés et demandera leur emplacement.

Pour les étapes détaillées, les conseils de dépannage et les options de configuration supplémentaires, consultez la [documentation sur GitHub](https://github.com/mmornati/home-assistant-csnet-home).

## Cas d'usage réels

Cette intégration ouvre la porte à de nombreuses possibilités :

* **Économies d'énergie :** Automatisez votre climatiseur Hitachi pour maintenir des températures optimales pendant les heures de pointe et réduisez l'utilisation quand ce n'est pas nécessaire.
* **Automatisation du confort :** Couplez vos appareils Hitachi avec des capteurs de mouvement pour ajuster les réglages selon l'occupation de la pièce.
* **Écosystème unifié :** Intégrez vos appareils Hitachi avec d'autres appareils intelligents, comme les thermostats, les lumières et les assistants vocaux, pour un contrôle transparent.

## Et la suite ?

Ce n'est que le début. Les mises à jour futures incluront :

* **Support étendu des appareils :** Ajout de compatibilité avec plus de produits Hitachi.
* **Contributions communautaires :** Les commentaires, les rapports de bugs et les demandes de fonctionnalités de la communauté Home Assistant sont les bienvenus.

## Conclusion

Cette intégration personnalisée pour Home Assistant permet aux utilisateurs de débloquer le plein potentiel de leurs appareils Hitachi, et de les intégrer à une maison connectée moderne. Avec un contrôle amélioré, des économies d'énergie et du confort à portée de main, il est temps de faire passer votre domotique au niveau supérieur.

Prêt à commencer ? Visitez le [dépôt GitHub](https://github.com/mmornati/home-assistant-csnet-home) pour télécharger l'intégration, et n'oubliez pas de partager votre expérience et vos commentaires. Construisons ensemble un avenir plus intelligent et plus connecté !
