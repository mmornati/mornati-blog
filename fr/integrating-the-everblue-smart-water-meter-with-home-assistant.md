---
title: "Intégrer le compteur d'eau intelligent Everblue avec Home Assistant"
url: https://blog.mornati.net/fr/integrating-the-everblue-smart-water-meter-with-home-assistant/
author: Marco Mornati
date: 2024-04-30
language: fr
description: "Lire un compteur d'eau intelligent Everblue dans Home Assistant avec un Raspberry Pi et un module radio CC1101 : recherche de la fréquence, crontab, capteurs MQTT et problèmes courants."
tags: ["smart-home","home-assistant","water-meter"]
translations:
  en: https://blog.mornati.net/integrating-the-everblue-smart-water-meter-with-home-assistant.md
  it: https://blog.mornati.net/it/leggere-il-contatore-dellacqua-everblue-con-home-assistant.md
---

# Intégrer le compteur d'eau intelligent Everblue avec Home Assistant

Bienvenue dans ce guide détaillé, où je partage mon expérience sur l'un des projets les plus difficiles que j'aie réalisés avec Home Assistant : l'intégration du compteur d'eau intelligent Everblue. Je vous accompagne dans tout le processus, étape par étape.

## Introduction

En France, de nombreuses maisons sont maintenant équipées du [compteur d'eau Everblue](https://fr.itron.com/fr/products/everblu-cyble-enhanced). Les compagnies des eaux aiment ces appareils car ils permettent le relevé à distance, sans devoir entrer chez les gens, ce qui est difficile quand personne n'est là. Ce qui rend l'Everblue particulièrement intéressant, c'est sa connectivité : les techniciens lisent la consommation d'eau sans fil, ce qui évite les factures fausses à cause d'un relevé manqué. Il faut cependant noter qu'en raison des limites réglementaires sur les transmissions sans fil, ces appareils ne fonctionnent que pendant les heures de travail en semaine.

## Pourquoi intégrer Everblue avec Home Assistant ?

J'aime automatiser tout ce qui peut l'être dans ma maison, et intégrer Everblue à Home Assistant me permet de suivre de près ma consommation d'eau. Cette configuration permet de répondre à des questions comme « Combien d'eau utilise une douche ? » ou « Combien consomme la machine à laver ? ». Avec Everblue dans le tableau de bord Énergie de Home Assistant, vous pouvez suivre ces mesures dans le temps, comprendre vos habitudes et optimiser votre consommation. Pour ce projet, vous aurez besoin de :

* Un Raspberry Pi (n'importe quel modèle conviendra ; j'ai utilisé un ancien RPi Rev B)
* Un module sans fil CC1101, qui fonctionne à la fréquence 433 MHz — couramment utilisée dans divers appareils ménagers

L'aventure a commencé par le décodage du protocole de communication du compteur Everblue, grâce à un groupe de passionnés français qui ont posé les bases. Vous pouvez lire [leur recherche d'origine](https://web.archive.org/web/20251010024237/http://www.lamaisonsimon.fr/wiki/doku.php?id=maison2:compteur_d_eau:compteur_d_eau) et le [premier projet publié sur GitHub](https://github.com/neutrinus/everblu-meters), qui n'est plus maintenu aujourd'hui. Plusieurs projets sont partis de là, sur des plateformes comme Raspberry Pi, ESP8266 et ESP32.

## L'intégration étape par étape

Après avoir essayé différentes versions, j'ai choisi un fork pour Raspberry Pi, celui qui correspondait le mieux à mes objectifs. C'est assez simple si vous suivez les instructions détaillées dans le [readme du projet GitHub](https://github.com/hallard/everblu-meters-pi) :

1. Activez SPI via `raspi-config`.
2. Installez WiringPi et libmosquitto-dev.
3. Configurez les paramètres du compteur et MQTT dans le code.
4. Compilez et exécutez le code pour commencer à recevoir des données.
5. Configurez un crontab pour automatiser le relevé une fois par jour.

Pensez à ajuster la fréquence si nécessaire, car de légers écarts par rapport aux 433 MHz standard sont possibles. Si l'appareil n'est pas détecté initialement, vous devrez peut-être effectuer plusieurs scans.

```bash
./everblu_meters 0
```

Si le scan renvoie une fréquence de 0, l'appareil n'a pas été trouvé. Il faut parfois plusieurs essais avant de trouver la bonne fréquence. Quand cela fonctionne, vous verrez un message comme ceci :

```json
{
  "date": "Sat Jul 15 13:06:04 2023",
  "frequency": "433.8000",
  "min": "433.7900",
  "max": "433.8100"
}
```

Une fois la configuration faite, planifiez une seule lecture par jour pour économiser la batterie du compteur et, rappelez-vous, uniquement pendant les heures de travail !

J'ai créé un simple crontab :

```bash
crontab -e
```

Avec le contenu suivant :

```text
0 10 * * 1-5 /home/mmornati/everblu-meters-pi/everblu_meters 433.7560 >> /tmp/everblu.log 2>&1
```

Cela s'exécute chaque jour de semaine à 10h, et les logs écrits dans `/tmp/everblu.log` me permettent de vérifier que tout fonctionne.

Le contenu du fichier :

```text
CC1101 Verion : 0x0014
CC1101 found OK!
Base MQTT topic is now everblu/cyble-23-0123456-pi
Connected to MQTT broker (almost)
Trying to query Cyble at 433.7560MHz
Reading data...MQTT : Subscribed OK (mid: 1): 2
Consumption   : 222583 Liters
Battery left  : 166 Months
Read counter  : 160 times
Working hours : from 06H to 18H
Local Time    : Fri Apr 26 10:00:09 2024
RSSI  /  LQI  : -48dBm  /  -128
CC1101 Verion : 0x0014
CC1101 found OK!
Base MQTT topic is now everblu/cyble-23-0123456-pi
Connected to MQTT broker (almost)
Trying to query Cyble at 433.7560MHz
Reading data...MQTT : Subscribed OK (mid: 1): 2
Consumption   : 223486 Liters
Battery left  : 166 Months
Read counter  : 161 times
Working hours : from 06H to 18H
Local Time    : Mon Apr 29 10:00:09 2024
RSSI  /  LQI  : -48dBm  /  -128
```

**Le point intéressant** dans les informations renvoyées par le compteur Everblue, ce sont ses heures de fonctionnement (`from 06H to 18H`), utiles pour planifier la lecture.

## Afficher les informations dans Home Assistant

La dernière étape consiste à créer des capteurs dans Home Assistant pour afficher les données des topics MQTT :

```yaml
mqtt:
  sensor:
    - name: "water_meter_consumption"
      state_topic: "everblu/cyble-23-0123456-pi/json"
      unique_id: "water_meter_consumption"
      value_template: "{{ value_json.liters }}"
      unit_of_measurement: "L"
      device_class: water
      state_class: total_increasing
    - name: "water_meter_last_read"
      state_topic: "everblu/cyble-23-0123456-pi/json"
      unique_id: "water_meter_last_read"
      value_template: "{{ value_json.ts | as_datetime }}"
      device_class: timestamp
```

Vous pouvez maintenant ajouter le capteur de consommation à votre tableau de bord Énergie et suivre votre consommation d'eau.

![Réglages du tableau de bord Énergie de Home Assistant, avec le capteur water_meter_consumption comme source d'eau](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860065/blog/blog/integrating-the-everblue-smart-water-meter-with-home-assistant/00-9dfd9559-95cf-4b7c-8e55-075ae0d3dc49.png.png)

## Problèmes courants

De temps en temps, le script ne trouve pas le compteur Everblue. Je l'ai modifié pour réessayer plusieurs fois avant d'abandonner, ce qui résout le problème la plupart du temps. Si le problème persiste, il disparaît en général le lendemain.

![La partie de everblu_meters.c à modifier : l'appel à get_meter_data()](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860066/blog/blog/integrating-the-everblue-smart-water-meter-with-home-assistant/01-126ac512-d8a4-43e4-9ac5-33243213165f.png.png)

Remplacez la ligne 323 de `everblu_meters.c` (`meter_data = get_meter_data();`) par le code suivant :

```cpp
int i=0;
do {
    printf("Reading data...");
    meter_data = get_meter_data();
    i++;
    sleep(5);
} while (i<10 && !meter_data.ok);
```

## Conclusion

L'intégration du compteur Everblue dans Home Assistant a été semée d'embûches, surtout lors des premiers essais sur ESP32, mais la configuration finale avec un Raspberry Pi fonctionne bien. Elle m'aide à mieux comprendre notre consommation d'eau, et elle montre ce que la domotique peut apporter à une gestion efficace des ressources.

J'espère que ce guide vous aidera à intégrer votre propre compteur d'eau intelligent. Si vous rencontrez des problèmes ou avez des questions, n'hésitez pas à me contacter ou à commenter ci-dessous.
