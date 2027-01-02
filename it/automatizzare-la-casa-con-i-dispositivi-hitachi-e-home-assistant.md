---
title: "Automatizzare la casa con i dispositivi Hitachi: un'integrazione personalizzata per Home Assistant"
url: https://blog.mornati.net/it/automatizzare-la-casa-con-i-dispositivi-hitachi-e-home-assistant/
author: Marco Mornati
date: 2025-01-26
language: it
description: "Collegare i dispositivi Hitachi a Home Assistant con un'integrazione CS-Net personalizzata, per controllarli e seguirne lo stato in tempo reale."
tags: ["integration","smart-home","home-assistant"]
translations:
  en: https://blog.mornati.net/seamlessly-automate-your-home-with-hitachi-devices-a-custom-home-assistant-integration.md
  fr: https://blog.mornati.net/fr/seamlessly-automate-your-home-with-hitachi-devices-a-custom-home-assistant-integration.md
---

# Automatizzare la casa con i dispositivi Hitachi: un'integrazione personalizzata per Home Assistant

La domotica ha cambiato il nostro modo di vivere la casa, con più controllo, comodità ed efficienza. Oggi sono felice di presentarvi un'integrazione personalizzata che collega i dispositivi Hitachi a Home Assistant, per creare automazioni migliori.

## Perché questa integrazione?

Di recente Hitachi ha cambiato molto il suo modulo wireless. I cambiamenti semplificano il loro ecosistema, ma creano nuovi problemi agli appassionati di domotica:

* **Hardware più semplice:** Hitachi è passata da due moduli costosi per la connessione wireless a un solo modulo, più economico.

    ![I moduli per collegare una pompa di calore Yutaki a internet: due vecchi moduli sostituiti dal solo ATW-IOT-01](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860124/blog/blog/seamlessly-automate-your-home-with-hitachi-devices-a-custom-home-assistant-integration/00-04f567af-74ab-40ea-9bf1-8951e090b90b.png.png)

* **Connessione limitata:** il nuovo modulo si collega solo tramite l'applicazione e il sito ufficiali. Le possibilità di prima, come le API o Modbus, non ci sono più.
* **La soluzione:** analizzando come il sito ufficiale comunica con i dispositivi, ho trovato un elenco di URL con le informazioni necessarie per comandarli. Questa scoperta è diventata la base dell'integrazione.

L'integrazione sfrutta queste informazioni per comandare i dispositivi Hitachi direttamente da Home Assistant.

> **Nota:** possiedo solo una pompa di calore Hitachi Yutaki, quindi non sono sicuro di come funzioni con altri dispositivi.

## Le funzioni principali

L'integrazione, disponibile su [GitHub](https://github.com/mmornati/home-assistant-csnet-home), aggiunge diverse possibilità alla vostra casa smart:

* **Dispositivi supportati:** funziona con gli apparecchi Hitachi che usano il protocollo di comunicazione CS-Net.
* **Stato in tempo reale:** vedete gli aggiornamenti e la diagnostica direttamente in Home Assistant.
* **Controllo completo:** regolate a distanza temperatura, modalità e accensione.
* **Pronta per le automazioni:** usate il motore di automazione di Home Assistant per creare regole e trigger in base all'attività del dispositivo.

## Come funziona

L'integrazione usa il protocollo CS-Net per comunicare con i dispositivi Hitachi supportati. Una volta installata, crea una connessione tra Home Assistant e i vostri apparecchi, in entrambe le direzioni: comandi e aggiornamenti di stato. L'installazione è semplice e richiede poche conoscenze tecniche.
Per comunicare usa le vostre credenziali CSNet Home e, in caso di errore, si autentica di nuovo. Per ora non esiste un modo migliore per parlare con il servizio.

## Guida all'installazione, passo per passo

Ecco come cominciare:

1. **Scaricate l'integrazione:** aggiungete il repository dell'integrazione ai repository personalizzati di HACS.
2. **Installate:** cercate "csnet" o "hitachi" nell'elenco delle integrazioni disponibili in HACS.
3. **Riavviate Home Assistant:** serve per attivare l'integrazione.
4. **Aggiungete la nuova integrazione:** andate nella sezione "Dispositivi" e aggiungetela (con le stesse parole di ricerca usate in HACS).
5. **Configurate:** l'interfaccia chiede le vostre credenziali e, se tutto va bene, mostra i dispositivi di climatizzazione trovati e chiede dove si trovano.

Per i dettagli, i consigli in caso di problemi e le altre opzioni di configurazione, guardate la [documentazione su GitHub](https://github.com/mmornati/home-assistant-csnet-home).

## Esempi di uso reale

L'integrazione apre la porta a molte possibilità:

* **Risparmio di energia:** automatizzate il climatizzatore Hitachi per tenere la temperatura giusta nelle ore di punta e ridurre i consumi quando non serve.
* **Comfort:** abbinate i dispositivi Hitachi a dei sensori di movimento, per regolarli in base alla presenza nelle stanze.
* **Tutto insieme:** collegate gli apparecchi Hitachi ad altri dispositivi smart, come termostati, luci e assistenti vocali.

## E adesso?

È solo l'inizio. I prossimi aggiornamenti porteranno:

* **Più dispositivi supportati:** compatibilità con altri prodotti Hitachi.
* **Contributi della community:** commenti, segnalazioni di bug e richieste di funzioni dalla community di Home Assistant sono i benvenuti.

## Conclusione

Questa integrazione per Home Assistant permette di sfruttare al massimo i dispositivi Hitachi e di portarli in una casa smart moderna. Con più controllo, meno consumi e più comfort, è il momento di fare un passo avanti con la vostra domotica.

Pronti a cominciare? Andate sul [repository GitHub](https://github.com/mmornati/home-assistant-csnet-home) per scaricare l'integrazione, e non dimenticate di raccontarmi la vostra esperienza. Costruiamo insieme una casa più smart e più connessa!
