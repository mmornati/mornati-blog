---
title: "Mettre à jour le firmware du ConBee II dans Home Assistant OS"
url: https://blog.mornati.net/fr/mettre-a-jour-le-firmware-du-conbee-ii-dans-home-assistant-os/
author: Marco Mornati
date: 2021-05-02
language: fr
description: "Guide pas à pas pour mettre à jour à la main le firmware du ConBee II dans Home Assistant OS (HassOS), quand Phoscon affirme à tort qu'il est à jour."
tags: ["raspberry-pi","smart-home"]
translations:
  en: https://blog.mornati.net/upgrade-conbee2-firmware-in-hassos.md
  it: https://blog.mornati.net/it/aggiornare-il-firmware-di-conbee-ii-in-home-assistant-os.md
---

# Mettre à jour le firmware du ConBee II dans Home Assistant OS

J'utilise deCONZ avec Home Assistant depuis 9 mois, et j'ai découvert des choses étranges dans son fonctionnement. La plus étrange est la mise à jour du firmware de la passerelle (pour moi, un ConBee II) : même avec un firmware vieux d'un an, Phoscon affiche toujours le message « The version is up to date » (la version est à jour).

![Phoscon affiche « The version is up to date »](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861421/blog/blog/upgrade-conbee2-firmware-in-hassos/00-0CTdwfWJs.png.png)

La seule façon d'avoir la dernière version est la mise à jour manuelle. Elle fonctionne dans Home Assistant, même si [la documentation officielle](https://github.com/dresden-elektronik/deconz-rest-plugin/wiki/Update-deCONZ-manually#update-in-docker) disait le contraire quand je l'ai faite (elle décrit maintenant une méthode proche pour Home Assistant OS).

> **Attention :** faites une sauvegarde depuis les réglages de Phoscon avant de commencer.

1. Il faut d'abord connaître le nom de votre passerelle Zigbee. Le plus simple est de regarder les logs au démarrage de l'add-on deCONZ. Ils donnent la liste des appareils, et la ligne avec un « Serial » est votre passerelle (la mienne est `/dev/ttyACM1`).

   ```text
   [s6-init] making user provided files available at /var/run/s6/etc...exited 0.
   [s6-init] ensuring user provided files have correct perms...exited 0.
   [fix-attrs.d] applying ownership & permissions fixes...
   [fix-attrs.d] done.
   [cont-init.d] executing container initialization scripts...
   [cont-init.d] firmware.sh: executing...
   [20:26:11] INFO: GCFFlasher V3_17 (c) dresden elektronik ingenieurtechnik gmbh
   Path             | Vendor | Product | Serial     | Type
   -----------------+--------+---------+------------+-------
   /dev/ttyACM0     | 0x1CF1 | 0x0030  |            | ConBee II
   /dev/ttyACM1     | 0x1CF1 | 0x0030  | DE111111111  | ConBee II
   /dev/ttyAMA0     | 0x0000 | 0x0000  |            | RaspBee
   ```

2. Arrêtez l'add-on deCONZ. Vous pouvez le faire dans l'interface.

   ![La page de l'add-on deCONZ dans Home Assistant, avec le bouton Stop et l'option Watchdog](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861422/blog/blog/upgrade-conbee2-firmware-in-hassos/01-lTlYRhOHWe.png.png)

   **Note :** si « Watchdog » est activé, il vaut mieux le désactiver pendant l'opération. Il pourrait redémarrer l'add-on pendant que vous travaillez.

3. Connectez-vous en SSH à Home Assistant (le SSH standard, pas celui du système).

4. Démarrez le conteneur deCONZ pour utiliser l'outil de flash de la passerelle. Indiquez l'appareil trouvé à l'étape 1 et remplacez l'`entrypoint`, prévu pour démarrer l'application deCONZ. Remplacez `6.8.0` par la version de votre add-on, et `aarch64` par votre architecture si besoin (`docker images` donne le nom exact).

   ```bash
   docker run --rm -ti --privileged=true --device /dev/ttyACM1:/dev/ttyACM1 -v /dev/bus/usb:/dev/bus/usb --entrypoint /bin/bash homeassistant/aarch64-addon-deconz:6.8.0
   ```

5. [Téléchargez le dernier firmware](http://deconz.dresden-elektronik.de/deconz-firmware/), s'il n'est pas déjà dans l'image Docker (dossier `/usr/share/deCONZ/firmware/`).

   ```bash
   wget http://deconz.dresden-elektronik.de/deconz-firmware/deCONZ_ConBeeII_0x26780700.bin.GCF
   ```

   **Note :** le firmware de cet exemple est le dernier pour le ConBee II, sorti le 15/05/2022. Si vous avez une autre passerelle de Dresden Elektronik, son firmware est à la même adresse.

   ![La liste des firmwares disponibles, telle qu'elle était en 2021](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861423/blog/blog/upgrade-conbee2-firmware-in-hassos/02-QOqN82IrN.png.png)

6. Mettez à jour le firmware avec cette commande :

   ```bash
   GCFFlasher_internal -d /dev/ttyACM1 -x 3 -f deCONZ_ConBeeII_0x26780700.bin.GCF
   ```

   - `-d` est le nom de l'appareil trouvé à la première étape
   - `-x` est le niveau de log. Avec la valeur 3, vous aurez beaucoup de détails
   - `-f` est le nom du fichier du firmware

   Après quelques secondes, vous devriez voir les messages de la mise à jour. Voici la mienne, avec la version de 2021 :

   ```text
   root@5b3be22b1c2c:/# GCFFlasher_internal -d /dev/ttyACM1 -x 3 -f deCONZ_ConBeeII_0x266b0700.bin.GCF
   GCFFlasher V3_17 (c) dresden elektronik ingenieurtechnik gmbh
   18:25:22:294 using firmware file: deCONZ_ConBeeII_0x266b0700.bin.GCF
   18:25:22:348 ls dev: /dev/ttyACM0 (0x0000/0x0000) sn:
   18:25:22:348 ls dev: /dev/ttyACM1 (0x0000/0x0000) sn:
   18:25:22:349 ls dev: /dev/ttyAMA0 (0x0000/0x0000) sn:
   Reboot device /dev/ttyACM1 (ConBee II)
   18:25:23:362 query bootloader v1 ID after 1006 ms
   18:25:23:863 close serial after 1507
   18:25:24:874 query bootloader v3 ID after 2517 ms
   18:25:24:874 TX c081027dffc0
   18:25:25:375 close serial after 3018
   18:25:25:385 query deCONZ firmware version
   18:25:25:387 SLIP RX frame length: 9
   deCONZ firmware version 26680700
   18:25:25:388 send watchdog reset 2 seconds
   18:25:25:388 TX c00b02000c0005002602000000baffc0
   18:25:25:390 set watchdog ttl status: 0x00
   18:25:25:395 wait reboot: 2100 ms
   18:25:29:500 query bootloader v1 ID after 2004 ms
   18:25:29:512 RX 60 bytes ASCII
   R21B18 Bootloader
   Vers: 2.07
   build: Jun 17 2019
   , 08:48:53
    after 2016 ms
   18:25:29:513 bootloader start after 2016 ms
   R21B18 Bootloader
   Vers: 2.07
   build: Jun 17 2019
   18:25:29:515 GCF_ResetDeviceDone
   18:25:29:517 bootloader v1 update firmware
   flashing 164377 bytes: |==============================|
   verify: .
   SUCCESS
   Wait 10 seconds until application starts
   18:25:49:051 verify application is running
   18:25:49:063 query deCONZ firmware version
   18:25:49:065 SLIP RX frame length: 9
   deCONZ firmware version 266B0700
   18:25:49:065 ok, application is running
   root@5b3be22b1c2c:/# exit
   ```

7. Revenez dans l'interface et démarrez l'add-on comme d'habitude (et le Watchdog, si vous l'avez désactivé) : votre réseau Zigbee revient à la normale.
