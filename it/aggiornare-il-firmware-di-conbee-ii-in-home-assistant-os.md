---
title: "Aggiornare il firmware di ConBee II in Home Assistant OS"
url: https://blog.mornati.net/it/aggiornare-il-firmware-di-conbee-ii-in-home-assistant-os/
author: Marco Mornati
date: 2021-05-02
language: it
description: "Guida passo passo per aggiornare a mano il firmware di ConBee II in Home Assistant OS (HassOS), quando Phoscon dice a torto che è già aggiornato."
tags: ["raspberry-pi","smart-home"]
translations:
  en: https://blog.mornati.net/upgrade-conbee2-firmware-in-hassos.md
  fr: https://blog.mornati.net/fr/mettre-a-jour-le-firmware-du-conbee-ii-dans-home-assistant-os.md
---

# Aggiornare il firmware di ConBee II in Home Assistant OS

Uso deCONZ con Home Assistant da 9 mesi e ho scoperto alcune cose strane nel suo funzionamento. La più strana è l'aggiornamento del firmware del gateway (per me un ConBee II): anche con un firmware vecchio di un anno, Phoscon mostra sempre il messaggio "The version is up to date" (la versione è aggiornata).

![Phoscon mostra "The version is up to date"](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861421/blog/blog/upgrade-conbee2-firmware-in-hassos/00-0CTdwfWJs.png.png)

L'unico modo per avere l'ultima versione è l'aggiornamento manuale. Funziona in Home Assistant, anche se [la documentazione ufficiale](https://github.com/dresden-elektronik/deconz-rest-plugin/wiki/Update-deCONZ-manually#update-in-docker) diceva di no quando l'ho fatto (ora descrive un metodo simile per Home Assistant OS).

> **Attenzione:** fate un backup dalle impostazioni di Phoscon prima di cominciare.

1. Per prima cosa dovete conoscere il nome del vostro gateway Zigbee. Il modo più semplice è guardare i log all'avvio dell'add-on deCONZ. Mostrano l'elenco dei dispositivi, e la riga con un "Serial" è il vostro gateway (il mio è `/dev/ttyACM1`).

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

2. Fermate l'add-on deCONZ. Potete farlo dall'interfaccia.

   ![La pagina dell'add-on deCONZ in Home Assistant, con il pulsante Stop e l'opzione Watchdog](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861422/blog/blog/upgrade-conbee2-firmware-in-hassos/01-lTlYRhOHWe.png.png)

   **Nota:** se "Watchdog" è attivo, è meglio disattivarlo durante l'operazione. Potrebbe riavviare l'add-on mentre state lavorando.

3. Collegatevi in SSH a Home Assistant (l'SSH standard, non quello del sistema operativo).

4. Avviate il container deCONZ per usare lo strumento di flash del gateway. Indicate il dispositivo trovato al passo 1 e sostituite l'`entrypoint`, che è configurato per avviare l'applicazione deCONZ. Sostituite `6.8.0` con la versione del vostro add-on, e `aarch64` con la vostra architettura se necessario (`docker images` mostra il nome esatto).

   ```bash
   docker run --rm -ti --privileged=true --device /dev/ttyACM1:/dev/ttyACM1 -v /dev/bus/usb:/dev/bus/usb --entrypoint /bin/bash homeassistant/aarch64-addon-deconz:6.8.0
   ```

5. [Scaricate l'ultimo firmware](http://deconz.dresden-elektronik.de/deconz-firmware/), se non è già nell'immagine Docker (cartella `/usr/share/deCONZ/firmware/`).

   ```bash
   wget http://deconz.dresden-elektronik.de/deconz-firmware/deCONZ_ConBeeII_0x26780700.bin.GCF
   ```

   **Nota:** il firmware di questo esempio è l'ultimo per ConBee II, uscito il 15/05/2022. Se avete un altro gateway di Dresden Elektronik, trovate il suo firmware allo stesso indirizzo.

   ![L'elenco dei firmware disponibili, com'era nel 2021](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861423/blog/blog/upgrade-conbee2-firmware-in-hassos/02-QOqN82IrN.png.png)

6. Aggiornate il firmware con questo comando:

   ```bash
   GCFFlasher_internal -d /dev/ttyACM1 -x 3 -f deCONZ_ConBeeII_0x26780700.bin.GCF
   ```

   - `-d` è il nome del dispositivo trovato al primo passo
   - `-x` è il livello di log. Con il valore 3 avrete molti dettagli
   - `-f` è il nome del file del firmware

   Dopo pochi secondi dovreste vedere i messaggi dell'aggiornamento. Questo è il mio, con la versione del 2021:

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

7. Tornate all'interfaccia e avviate l'add-on come al solito (e il Watchdog, se l'avete disattivato): la vostra rete Zigbee torna alla normalità.
