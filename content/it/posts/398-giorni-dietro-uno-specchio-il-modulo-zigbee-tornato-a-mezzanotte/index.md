---
title: "398 giorni dietro uno specchio: il modulo Zigbee tornato a mezzanotte e un quarto"
categories:
- smart-home
tags:
- home-assistant
- zigbee
- zigbee2mqtt
- sonoff
- esp32
- ai
- claude
- prompt
date: '2027-01-26T09:00:00+01:00'
draft: false
slug: 398-giorni-dietro-uno-specchio-il-modulo-zigbee-tornato-a-mezzanotte
translationKey: zigbee-module-behind-the-mirror
cover: cover.jpg
showHero: true
keyfigure: '398 giorni offline, un terzo di secondo per tornare'
description: "Un modulo Sonoff ZBMINIL2 è chiuso dietro un grande specchio, senza un pulsante raggiungibile, e non ha seguito il cambio di rete Zigbee della casa. Ho riacceso la vecchia rete su un MacBook, costruito uno sniffer con un ESP32-C6 e aspettato. Il ritorno trama per trama, il passaggio sulla nuova rete e il prompt per costruire lo sniffer."
summary: "Bisognava smontare lo specchio, diceva l'IA. Ho preferito lasciare accesa la vecchia rete ancora una notte. Alle 00:15 del 1° gennaio il modulo è tornato da solo, e un ESP32-C6 in ascolto ha registrato tutto: perché è potuto entrare in una rete chiusa, perché parla ogni 0,75 secondi, e come è passato sulla nuova rete in tre tentativi."
---

Nella mia sala da pranzo c'è un grande specchio a mosaico con due applique. Dietro c'è un piccolo modulo Zigbee che le accende. E da novembre 2025 non c'era più luce.

<img src="/images/398-days-behind-a-mirror/mirror.webp" alt="Lo specchio durante la posa: una cornice di legno, riquadri di specchio anticato, alcuni ancora mancanti, e due applique accese" style="max-width:min(100%,420px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

*Durante la posa, a ottobre 2023. Una volta montati i riquadri, nessuno arriva più a quello che c'è dietro.*

Il modulo è un **Sonoff ZBMINIL2**, un modello senza neutro. Per cambiargli rete bisogna premere per cinque secondi il suo pulsante. Il pulsante è dietro lo specchio. Si può anche azionare dieci volte un interruttore a muro collegato al modulo. Io non ne ho collegato nessuno.

## Tre reti, e un assente

La mia rete Zigbee aveva problemi di stabilità. Ho guardato le frequenze, le ho confrontate con il Wi-Fi e ho deciso di cambiare canale. È successo in due tempi.

| Periodo | Rete | Canale | Lo specchio |
|---|---|---|---|
| Fino al 29 novembre 2025 | Zigbee2MQTT, chiavetta Sonoff | 15 | Presente |
| Fino al 14 febbraio 2026 | ZHA | 20 | Mai visto |
| Da allora | Zigbee2MQTT, chiavetta Nabu Casa ZBT-2 | 25 | Assente |

ZHA da me funzionava meno bene, con circa 175 dispositivi. Ne avevo dedotto che fossero troppi. Cercando per questo articolo, non ho trovato nulla che lo dimostri: le testimonianze accusano piuttosto [la chiavetta, il suo firmware o qualche dispositivo troppo chiacchierone](https://community.inovelli.com/t/large-zigbee-network-experiences/15878). Con la nuova chiavetta e il canale 25, in ogni caso, è tutto stabile.

Ogni volta era una **rete nuova**, non la vecchia spostata su un altro canale. Bisognava quindi associare di nuovo i dispositivi, e per farlo premere il loro pulsante. Lo specchio è rimasto sintonizzato su una rete che non esisteva più.

## Riaccendere una rete morta

Mi restavano due cose: la vecchia chiavetta USB, mai resettata, e un backup del 2024. Ho raccontato l'idea a Claude: e se riaccendessimo la vecchia rete per far tornare il modulo? Risposta, come sempre: nessun problema.

<img src="/images/398-days-behind-a-mirror/dongle.webp" alt="La chiavetta Sonoff Zigbee 3.0 USB Dongle Plus con la sua antenna, collegata a un adattatore accanto al MacBook" style="max-width:min(100%,340px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

Il 31 dicembre alle 16:15 la chiavetta è collegata al mio MacBook. Per prima cosa la leggiamo, senza scriverci nulla. C'è ancora tutto: il canale, la chiave di cifratura, e lo specchio nella lista dei dispositivi. Due minuti dopo, uno Zigbee2MQTT avviato sul Mac riprende la vecchia rete da dove si era fermata. La rete di casa continua lì accanto, su un altro canale.

Manca solo lo specchio.

Stacco un interruttore del quadro. Niente. Scollego l'alimentazione dello specchio, poi la rimetto. Niente. Verifichiamo che la chiavetta riceva bene: sente 57 dispositivi dell'altra rete. E ancora niente.

## Costruire un orecchio

Zigbee2MQTT mostra solo quello che arriva alla sua rete. Se il modulo chiamava altrove, o senza riuscire a collegarsi, non l'avrei mai saputo. Bisognava ascoltare la radio stessa.

Avevo una scheda **ESP32-C6** che uso per le prove. La sua radio parla 802.15.4, lo strato su cui è costruito Zigbee. Tre minuti dopo era uno sniffer. Il principio sta in quattro punti:

*   **La scheda ascolta tutto e non trasmette niente.** In modalità "promiscuous" tiene anche i messaggi destinati ad altri.
*   **Un solo canale alla volta**, tra i sedici di Zigbee. Per sorvegliare gli altri bisogna saltare dall'uno all'altro, e qualcosa si perde.
*   **Ogni trama esce via USB**, con il canale, la potenza e i byte grezzi.
*   **Uno script sul Mac fa il resto**: aggiunge l'ora, legge l'intestazione, salva tutto e mi avvisa se compare l'indirizzo dello specchio.

Il contenuto dei messaggi è cifrato, l'intestazione no. Senza nessuna chiave si vede quindi già chi parla con chi, quando, e con che forza. Basta per sapere se un modulo è vivo.

Prima di credere al silenzio, abbiamo provato la scheda su due reti note: la nuova, canale 25, e la vecchia, canale 15. Le sentiva entrambe. Lo specchio no, neanche a 40 cm.

## "Bisogna aprire lo specchio"

Alle 17:07, un'altra interruzione di corrente, questa volta quella giusta. Le precedenti avevano probabilmente toccato solo una presa del soggiorno. Al ritorno della corrente, lo sniffer capta una ventina di chiamate "c'è una rete qui?", molto probabilmente le lampade delle stanze vicine. La vecchia rete risponde. Nessuno entra.

Il verdetto di Claude: modulo senza corrente, guasto, o che ha dimenticato tutto. In tutti e tre i casi bisogna aprire lo specchio. Mettiamo via tutto.

Dieci minuti dopo rifaccio la domanda: e se lasciassimo acceso per qualche ora? Poche possibilità, secondo lui. Senza una nuova interruzione, "molto basse". Ma non costava niente, così ho ricollegato la chiavetta alle 17:41 e ho lasciato il Mac acceso, con la chiavetta e la scheda, dall'altra parte della stanza, a otto o nove metri. Era la sera di San Silvestro.

A mezzanotte e un quarto, una notifica sul telefono. **Lo specchio era tornato, da solo.**

## 00:15:06

Lo sniffer ascoltava. Ecco la scena, in parole semplici:

| Ora | Chi | Cosa dice | Nome Zigbee |
|---|---|---|---|
| 00:15:06.568 | specchio → tutti | c'è una rete qui? | *beacon request* |
| 00:15:06.569 | chiavetta → tutti | sì, ma sono chiusa | *beacon* |
| 00:15:06.675 | specchio → chiavetta | sono io, fammi rientrare | *rejoin request* |
| 00:15:06.902 | specchio → chiavetta | un messaggio per me? | *data request* |
| 00:15:06.902 | chiavetta → specchio | va bene, ecco il tuo indirizzo | *rejoin response* |
| 00:15:06.903 | specchio → tutti | sono qui, a questo indirizzo | *device announce* |
| 00:15:09.264 | specchio → chiavetta | luce spenta |  |

Un terzo di secondo tra la prima chiamata e l'annuncio, dopo 398 giorni. Gli orari sono quelli del Mac, che legge la scheda a piccoli blocchi: sono affidabili per l'ordine, meno per il millisecondo.

La seconda riga è la più interessante. Ogni rete annuncia se accetta nuovi dispositivi, e la mia diceva **no**: l'associazione era chiusa. Il modulo è entrato lo stesso.

Il fatto è che non era nuovo. La sua richiesta era cifrata con la chiave della vecchia rete, quella che aveva sempre tenuto in memoria. Zigbee lo chiama *rejoin* sicuro, e [la documentazione di Silicon Labs](https://docs.silabs.com/zigbee/9.0.0/zigbee-concepts/network-activities) lo conferma: un dispositivo che ha la chiave giusta non ha bisogno che l'associazione sia aperta. **Non aveva dimenticato niente.** E aprire l'associazione per tutto il pomeriggio non serviva a nulla.

Perché alle 00:15 e non alle 17:07? Non lo so. Forse distanzia le ricerche con il passare del tempo, ma non ho trovato nulla che lo documenti per questo modulo. In tutta la sera c'è una sola chiamata che posso attribuirgli con certezza, ed era quella buona.

## "Un messaggio per me?"

Dopo il ritorno, il modulo non smette più di parlare. Tra le 00:15 e le 10:52 lo sniffer ha contato **51.394 volte** la stessa domanda: "un messaggio per me?". Una ogni 0,75 secondi.

È normale. Senza neutro, è alimentato attraverso la lampada, con pochissima corrente. Tiene quindi il ricevitore spento quasi sempre. Quando Home Assistant manda un ordine, è la chiavetta, o il router più vicino, a conservarlo. Il modulo viene a prenderlo.

Questo risponde anche a una mia domanda della sera prima: perché non mandargli un messaggio "svegliati", visto che conosciamo il suo indirizzo? Perché ascolta solo subito dopo aver chiesto. Finché non parla, nessuno può parlargli.

Queste piccole domande non danno fastidio a nessuno. Sulla mia rete attuale, cinque moduli di questo tipo facevano un terzo dei messaggi captati, ma lo 0,6% del tempo di trasmissione.

{{< dav file="mirror-rejoin" caption="Il ritorno sulla vecchia rete, poi il passaggio sulla nuova. L'animazione va da sola; aprite il lettore per avanzare passo per passo." >}}

## Le prove in cantina

Alle 10:47 accendo lo specchio a distanza, e le applique si illuminano. Restava la parte più rischiosa: dirgli di lasciare la vecchia rete e sperare che cercasse la nuova. Se non lo faceva, lo perdevo di nuovo, senza un pulsante per recuperarlo.

In cantina ho lo stesso modello, con un pulsante a muro. Ha fatto da cavia.

Non è stato semplice. Il modulo lascia la rete e si mette a cercare dopo circa cinque secondi, senza pulsante: buona notizia. Poi un router vicino lo rifiuta sette volte, lo accetta, e venti secondi dopo lui se ne va. Un'interruzione di corrente non lo risveglia. Dieci pressioni sul pulsante a muro, sì. Rientra dallo stesso router, e se ne va di nuovo dopo venti secondi.

Quel router è **il mio contatore d'acqua**, quello che ho [costruito e pubblicato qui](/it/un-contatore-d-acqua-zigbee-e-avvisi-di-perdita-che-chiedono-prima-di-gridare/) qualche settimana fa.

Al terzo tentativo abbiamo aperto l'associazione attraverso altri dispositivi della cantina, senza di lui. Il modulo è entrato dalla presa del deumidificatore, ed è rimasto. Due fallimenti da una parte, un successo dall'altra: non è una prova, e [altri hanno visto uscite simili](https://github.com/Koenkk/zigbee2mqtt/issues/33323) con hardware diverso. Ma ho un firmware da rileggere.

## Lo specchio, in tre tentativi

Alle 11:18 apriamo la nuova rete attraverso sei lampadine vicine allo specchio, e solo quelle. Poi parte l'ordine: lascia la vecchia rete.

| Ora | Chi | Cosa dice |
|---|---|---|
| 11:18:07 | chiavetta → specchio | lascia questa rete |
| 11:18:11.486 | specchio → tutti | c'è una rete qui? |
| 11:18:12.117 | lampadina del divano → specchio | accettato |
| 11:18:17.204 | specchio → tutti | c'è una rete qui? |
| 11:18:17.815 | lampadina della sala → specchio | accettato |
| 11:18:23.750 | specchio → tutti | c'è una rete qui? |
| 11:18:24.335 | lampadina del divano → specchio | accettato |
| 11:18:24.545 | specchio → tutti | sono qui, a questo indirizzo |

Due volte viene accettato e ricomincia a cercare. La terza è quella buona. Non so cosa sia mancato alle prime due, e sul momento non ce ne siamo nemmeno accorti: Zigbee2MQTT annunciava un ingresso in cinque secondi. Il resto l'ha raccontato lo sniffer.

Questa volta è entrato come un qualsiasi dispositivo nuovo:

| | Il ritorno, 00:15 | Il passaggio, 11:18 |
|---|---|---|
| Cosa dice | "Sono io" (*rejoin*) | "Sono nuovo" (*association*) |
| Conosce la chiave della rete | Sì | No, la riceve dopo |
| Associazione aperta | Non necessaria | Obbligatoria |
| Tentativi | 1 | 3 |

I venti secondi fatidici passano. Rimane. Ha ritrovato il suo nome in Home Assistant, e la sala da pranzo la sua luce.

## Se capita a voi

*   **Non resettate la vecchia chiavetta** finché manca un dispositivo. La rete è lì dentro.
*   **Provate a cambiare canale prima di cambiare rete.** Zigbee2MQTT [lo sa fare](https://www.zigbee2mqtt.io/guide/configuration/zigbee-network.html) con alcune chiavette, e solo alcuni dispositivi vanno associati di nuovo. Cambiare la chiave di cifratura, invece, obbliga a rifarli tutti.
*   **Riaccendete la vecchia rete, e datele tempo.** Ore, non minuti.
*   **Fate le prove su un modulo identico** di cui potete raggiungere il pulsante.
*   **Collegate un interruttore** prima di chiudere il muro, il controsoffitto o lo specchio. Dieci scatti mi avrebbero evitato tutto questo.

## Il prompt dello sniffer

Non metto il codice: il firmware è di una cinquantina di righe, e il vostro assistente lo scriverà per la vostra scheda. Ecco invece la richiesta, riformulata a posteriori con quello che mi ha insegnato quella notte. Servono un ESP32-C6 e un cavo USB.

{{< ai-prompt file="prompt.txt" >}}

Se preferite qualcosa di pronto, Espressif descrive [uno sniffer per ESP32-C6 collegato a Wireshark](https://developer.espressif.com/blog/2026/11/zephyr-ieee802154-wireshark-sniffer/). In ogni caso, ascoltate solo la vostra rete.

## Com'è stato fatto

La vecchia rete, lo sniffer e la migrazione sono stati pilotati da Claude Code, tra il pomeriggio del 31 dicembre e la tarda mattinata del 1° gennaio. Un'altra sessione ha riletto le catture per questo articolo. È lei che ha trovato il beacon "chiuso" e i tre tentativi.

Senza Claude non avrei né riacceso quella rete né letto quelle trame. Ma alle 17:08 aveva concluso che bisognava aprire lo specchio. Quello che ha funzionato è stato non spegnere.
