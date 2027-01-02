---
title: "Upgrade ConBee II Firmware in HassOS"
url: https://blog.mornati.net/upgrade-conbee2-firmware-in-hassos/
author: Marco Mornati
date: 2021-05-02
language: en
description: "Step-by-step guide to manually upgrade the ConBee II firmware in HassOS (Home Assistant OS) when Phoscon falsely reports your firmware is up to date."
tags: ["raspberry-pi","smart-home"]
translations:
  it: https://blog.mornati.net/it/aggiornare-il-firmware-di-conbee-ii-in-home-assistant-os.md
  fr: https://blog.mornati.net/fr/mettre-a-jour-le-firmware-du-conbee-ii-dans-home-assistant-os.md
---

# Upgrade ConBee II Firmware in HassOS

I've been using deCONZ with Home Assistant for the last 9 months and discovered some strange things in the way deCONZ works. The strangest one is the gateway firmware update (for me a ConBee II): even if you're running year-old firmware, in Phoscon you always get the message "The version is up to date".

![Phoscon says "The version is up to date"](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861421/blog/blog/upgrade-conbee2-firmware-in-hassos/00-0CTdwfWJs.png.png)

The only way to get the latest firmware version is the manual upgrade process. It works in Home Assistant, even if [the official documentation](https://github.com/dresden-elektronik/deconz-rest-plugin/wiki/Update-deCONZ-manually#update-in-docker) said no when I did it (it now describes a similar method for Home Assistant OS).

> **Warning:** make a backup from the Phoscon settings before you start.

1. First of all you need to know the device name of your Zigbee gateway. The easiest way is to check the logs at the start of the deCONZ add-on. They show the list of devices, and the line with a 'Serial' is your gateway (mine is `/dev/ttyACM1`).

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

2. Stop the deCONZ add-on. You can do it in the interface.

   ![The deCONZ add-on page in Home Assistant, with the Stop button and the Watchdog option](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861422/blog/blog/upgrade-conbee2-firmware-in-hassos/01-lTlYRhOHWe.png.png)

   **Note:** if 'Watchdog' is activated, it is better to disable it during this process. It could start the add-on again while you are working.

3. SSH to Home Assistant (standard SSH, not the OS-level one).

4. Start the deCONZ container to use the gateway flasher binary. Here, specify the device from step 1 and override the `entrypoint`, which is configured to start the deCONZ app. Replace `6.8.0` with the version of your add-on, and `aarch64` with your architecture if needed (`docker images` shows the exact name).

   ```bash
   docker run --rm -ti --privileged=true --device /dev/ttyACM1:/dev/ttyACM1 -v /dev/bus/usb:/dev/bus/usb --entrypoint /bin/bash homeassistant/aarch64-addon-deconz:6.8.0
   ```

5. [Download the latest firmware](http://deconz.dresden-elektronik.de/deconz-firmware/), if it is not already in the Docker image (folder `/usr/share/deCONZ/firmware/`).

   ```bash
   wget http://deconz.dresden-elektronik.de/deconz-firmware/deCONZ_ConBeeII_0x26780700.bin.GCF
   ```

   **Note:** the firmware in this example is the latest one for the ConBee II, released on 15/05/2022. If you have a different gateway from Dresden Elektronik, you can find its firmware at the same URL.

   ![The list of available firmware files, as it was in 2021](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786861423/blog/blog/upgrade-conbee2-firmware-in-hassos/02-QOqN82IrN.png.png)

6. Upgrade the firmware with the following command:

   ```bash
   GCFFlasher_internal -d /dev/ttyACM1 -x 3 -f deCONZ_ConBeeII_0x26780700.bin.GCF
   ```

   - `-d` is the device name found in the first step
   - `-x` is the log level. With the value 3 you'll get lots of details
   - `-f` is the firmware file name

   After just a few seconds, you should see the firmware upgrade messages. This is my upgrade, with the 2021 version:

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

7. Go back to the interface and start the add-on as usual (and the Watchdog, if you disabled it) to bring your Zigbee network back to normal.
