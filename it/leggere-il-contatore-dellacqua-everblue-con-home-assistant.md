---
title: "Integrare il contatore dell'acqua smart Everblue con Home Assistant"
url: https://blog.mornati.net/it/leggere-il-contatore-dellacqua-everblue-con-home-assistant/
author: Marco Mornati
date: 2024-04-30
language: it
description: "Leggere un contatore dell'acqua smart Everblue in Home Assistant con un Raspberry Pi e un modulo radio CC1101: ricerca della frequenza, crontab, sensori MQTT e problemi comuni."
tags: ["smart-home","home-assistant","water-meter"]
translations:
  en: https://blog.mornati.net/integrating-the-everblue-smart-water-meter-with-home-assistant.md
  fr: https://blog.mornati.net/fr/integrating-the-everblue-smart-water-meter-with-home-assistant.md
---

# Integrare il contatore dell'acqua smart Everblue con Home Assistant

Benvenuti in questa guida dettagliata, in cui condivido la mia esperienza con uno dei progetti più difficili che ho affrontato con Home Assistant: l'integrazione del contatore dell'acqua smart Everblue. Vi accompagno in tutto il processo, passo dopo passo.

## Introduzione

In Francia molte case hanno ormai il [contatore dell'acqua Everblue](https://emea.itron.com/products/everblu-cyble-enhanced). Le società dell'acqua amano questi dispositivi perché permettono la lettura a distanza, senza dover entrare nelle case, cosa difficile quando non c'è nessuno. Quello che rende Everblue particolarmente interessante è la connettività: i tecnici leggono i consumi senza fili, evitando bollette sbagliate a causa di una lettura mancata. Va però detto che, per i limiti di legge sulle trasmissioni radio, questi dispositivi funzionano solo in orario di lavoro e nei giorni feriali.

## Perché integrare Everblue con Home Assistant?

Mi piace automatizzare tutto il possibile in casa, e integrare Everblue con Home Assistant mi permette di seguire da vicino i consumi d'acqua. Questa configurazione aiuta a rispondere a domande come «Quanta acqua usa una doccia?» o «Quanto consuma la lavatrice?». Con Everblue nella dashboard Energia di Home Assistant potete seguire queste misure nel tempo, capire le vostre abitudini e ottimizzare i consumi. Per questo progetto vi serviranno:

* Un Raspberry Pi (va bene qualsiasi modello; io ho usato un vecchio RPi Rev B)
* Un modulo radio CC1101, che lavora sulla frequenza dei 433 MHz, usata da molti dispositivi domestici

L'avventura è cominciata con la decodifica del protocollo di comunicazione del contatore Everblue, grazie a un gruppo di appassionati francesi che ha gettato le basi. Potete leggere [la loro ricerca originale](https://web.archive.org/web/20251010024237/http://www.lamaisonsimon.fr/wiki/doku.php?id=maison2:compteur_d_eau:compteur_d_eau) (in francese) e il [primo progetto pubblicato su GitHub](https://github.com/neutrinus/everblu-meters), oggi non più mantenuto. Da lì sono nati diversi altri progetti, su piattaforme come Raspberry Pi, ESP8266 ed ESP32.

## L'integrazione passo dopo passo

Dopo aver provato diverse versioni, ho scelto un fork per Raspberry Pi, quello più adatto ai miei obiettivi. È abbastanza semplice, se seguite le istruzioni del [readme del progetto su GitHub](https://github.com/hallard/everblu-meters-pi):

1. Attivate SPI con `raspi-config`.
2. Installate WiringPi e libmosquitto-dev.
3. Configurate nel codice i parametri del contatore e di MQTT.
4. Compilate ed eseguite il codice per cominciare a ricevere i dati.
5. Create un crontab per automatizzare la lettura una volta al giorno.

Ricordatevi di regolare la frequenza se necessario, perché sono possibili piccoli scostamenti dai 433 MHz standard. Se il dispositivo non viene trovato subito, potrebbero servire più scansioni.

```bash
./everblu_meters 0
```

Se la scansione riporta la frequenza 0, il dispositivo non è stato trovato. A volte servono diversi tentativi prima di trovare la frequenza giusta. Quando funziona, vedrete un messaggio come questo:

```json
{
  "date": "Sat Jul 15 13:06:04 2023",
  "frequency": "433.8000",
  "min": "433.7900",
  "max": "433.8100"
}
```

Finita la configurazione, programmate una sola lettura al giorno per risparmiare la batteria del contatore e, ricordatevi, solo in orario di lavoro!

Ho creato un semplice crontab:

```bash
crontab -e
```

Con questo contenuto:

```text
0 10 * * 1-5 /home/mmornati/everblu-meters-pi/everblu_meters 433.7560 >> /tmp/everblu.log 2>&1
```

Viene eseguito ogni giorno feriale alle 10, e i log scritti in `/tmp/everblu.log` mi permettono di verificare che tutto funzioni.

Il contenuto del file:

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

**La cosa interessante** nelle informazioni restituite dal contatore Everblue è il suo orario di funzionamento (`from 06H to 18H`), utile per programmare la lettura.

## Mostrare le informazioni in Home Assistant

L'ultimo passo consiste nel creare in Home Assistant i sensori che mostrano i dati dei topic MQTT:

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

Ora potete aggiungere il sensore dei consumi alla dashboard Energia e seguire il vostro consumo d'acqua.

![Impostazioni della dashboard Energia di Home Assistant, con il sensore water_meter_consumption come fonte d'acqua](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860065/blog/blog/integrating-the-everblue-smart-water-meter-with-home-assistant/00-9dfd9559-95cf-4b7c-8e55-075ae0d3dc49.png.png)

## Problemi comuni

Ogni tanto lo script non trova il contatore Everblue. L'ho modificato per riprovare più volte prima di arrendersi, e questo risolve il problema nella maggior parte dei casi. Se il problema continua, di solito sparisce il giorno dopo.

![La parte di everblu_meters.c da modificare: la chiamata a get_meter_data()](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860066/blog/blog/integrating-the-everblue-smart-water-meter-with-home-assistant/01-126ac512-d8a4-43e4-9ac5-33243213165f.png.png)

Sostituite la riga 323 di `everblu_meters.c` (`meter_data = get_meter_data();`) con questo codice:

```cpp
int i=0;
do {
    printf("Reading data...");
    meter_data = get_meter_data();
    i++;
    sleep(5);
} while (i<10 && !meter_data.ok);
```

## Conclusione

L'integrazione del contatore Everblue in Home Assistant è stata piena di ostacoli, soprattutto nei primi tentativi con l'ESP32, ma la configurazione finale con un Raspberry Pi funziona bene. Mi aiuta a capire meglio i consumi d'acqua di casa e dimostra quanto la domotica possa servire a gestire le risorse in modo efficiente.

Spero che questa guida vi aiuti a integrare il vostro contatore dell'acqua smart. Se avete problemi o domande, scrivetemi o lasciate un commento qui sotto.
