---
title: "La mia wallbox credeva di avere margine: dalle pinze al Linky, via MQTT"
categories:
- smart-home
- solar-energy
tags:
- home-assistant
- ev-charging
- linky
- mqtt
- zigbee
- load-shedding
- energy
- automation
- ai
date: '2027-01-06T09:00:00+01:00'
draft: false
slug: wallbox-trydan-pinze-linky-mqtt
translationKey: trydan-clamps-linky-mqtt
cover: cover.jpg
showHero: true
keyfigure: '13,2 kVA al contatore, 8,8 kW per la wallbox'
description: "Il 23 dicembre la casa si è spenta durante una ricarica: 42 A su una sola fase, e una wallbox V2C Trydan che credeva di avere margine. Ho confrontato venti mesi di letture delle sue pinze amperometriche con il Linky, il contatore francese, poi le ho sostituite con il contatore stesso, letto in Zigbee da Home Assistant e inviato alla wallbox via MQTT. Le misure, i due errori fatti per strada e le altre soluzioni possibili."
summary: "Pinze che leggono il 12% in meno durante la ricarica fin dal primo giorno, e una lettura diurna che crolla il 9 gennaio 2026. Un blackout che veniva da una fase, non dal totale. Il supporto V2C che consiglia un'altra fonte di misura. E la soluzione: Home Assistant legge il Linky in Zigbee, calcola watt veri e li pubblica via MQTT per la wallbox. Con la trappola dei VA presi per watt, cosa fanno gli altri utenti e cosa non è ancora testato."
projects:
- home-energy
---

Il 23 dicembre, verso le 14:01, la casa si è spenta. L'auto aveva appena iniziato a caricare.

Due settimane prima avevo pubblicato qui [il mio distacco carichi fatto in casa](/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/), promettendo di tornare con i numeri della prima vera serata. Eccoli. Era ora di pranzo, e **il distacco carichi non ha staccato niente**.

## Novanta secondi

Home Assistant ha conservato le letture del Linky, il contatore francese, fino all'ultimo:

| Ora | Evento | Fase 2 |
|---|---|---:|
| 13:08 | Lo scaldabagno della cantina inizia a scaldare | – |
| 13:59:01 | Parte anche quello del garage | 23 A |
| 13:59:26 | La wallbox parte a 6 A, poi sale a 16 A in venti secondi | 39 A |
| 14:01:10 | Tutti e tre insieme | **42 A** |
| verso le 14:01:30 | Ultime misure prima del blackout | – |

Le altre due fasi erano a 6 e 8 A. Il totale era di 13,2 kVA, per un contratto da 18: lontano dalla mia soglia di 16,5 kVA. Ma 18 kVA in trifase sono circa 30 A *per fase*. La wallbox era partita in monofase, sulla stessa fase dei due scaldabagni.

Nell'articolo dell'8 dicembre scrivevo che a casa mia conta il totale, e lasciavo il limite per fase come opzione, disattivata. Avevo una buona ragione: una fase aveva retto 85 minuti, fino a 8,9 kVA, senza conseguenze. **Era la conclusione sbagliata.** Una fase che regge una volta non promette niente per la prossima.

## E la wallbox, cosa vedeva?

La mia wallbox è una V2C Trydan, installata ad aprile 2025. Ha la sua gestione dei carichi: delle pinze amperometriche nel quadro elettrico le dicono quanto consuma la casa, e lei regola la ricarica. In teoria doveva essere la prima a rallentare.

Nello stesso momento, ecco cosa leggeva ciascuno:

| | Linky | Wallbox |
|---|---:|---:|
| Subito prima del blackout | da 12,5 a 13,2 kVA | da 8,2 a 8,8 kW |
| Più tardi, in carica con l'asciugatrice | 14,0 kVA | 9,5 kW |
| Wallbox in pausa | 3,8 kVA | 2,5 kW |

Credeva di avere margine. Quindi è salita a 16 A.

Per essere onesti sulle responsabilità: anche con un totale esatto, 13,2 kVA restano sotto i 18 del contratto. La causa più probabile del blackout è la fase. Ma una gestione dei carichi che non vede un terzo della casa non protegge da niente.

## Venti mesi di letture

Avevo un'impressione: all'inizio queste pinze erano abbastanza precise, e sono peggiorate con gli aggiornamenti. Un'impressione si può verificare. Lo storico c'è tutto, da aprile 2025.

Il metodo: ora per ora, il consumo reale della casa (gli indici di energia del Linky, più la produzione degli inverter, meno l'immissione in rete) contro la potenza « casa » dichiarata dalla wallbox. Sono 14.584 ore confrontabili. Un rapporto di 1,0 vuol dire lettura esatta.

![Rapporto tra la lettura della wallbox e il consumo reale, per mese: di notte la wallbox legge troppo alto, durante la ricarica legge stabilmente il 12% in meno, e di giorno la lettura crolla a gennaio 2026](/images/trydan-clamps-linky-mqtt/drift-it.png)

| | Prima del 9 gennaio 2026 | Dopo |
|---|---:|---:|
| Tutte le ore | 0,99 | **0,85** |
| Notte, senza auto | 1,18 | 1,05 |
| Giorno, senza auto | 0,91 | **0,68** |
| Auto in carica | 0,88 | 0,88 |

La mia impressione era giusta, e ingannevole allo stesso tempo.

**Giusta, perché la rottura c'è, e ha una data.** Fino all'8 gennaio 2026 il totale del mese resta a pochi punti percentuali dal contatore. Di giorno e senza auto, la wallbox legge 1,04 volte il consumo reale l'8 gennaio, e 0,35 volte il 9. Dal 9 al 31 la media di giorno è 0,69. Il difetto in sé non era nuovo: nel 2025 la lettura « casa » cadeva già a zero, a tratti, in due ore di sole su tre. A dicembre, più niente. La mattina del 9 gennaio è tornato, peggiore: le ore di sole in cui la wallbox vede in media meno di 500 W sono passate da circa il 5% al 40%.

**V2C ha pubblicato il firmware 2.4.1 l'8 gennaio 2026** ([elenco delle versioni](https://v2charge.com/be-fr/actualizaciones-trydan/)). La coincidenza colpisce, ma mi fermo qui: non ho la data in cui la mia wallbox l'ha installato (è sparita dalla rete per due minuti la sera dell'8, ma le capita anche in altri giorni), e le note di quella versione parlano solo di una correzione per un altro dispositivo di misura. Qualcuno che avesse toccato una pinza quel giorno darebbe la stessa curva.

**Ingannevole, perché il « buon » inizio era fatto di errori che si compensavano.** Di notte la wallbox leggeva troppo alto; di giorno e durante le ricariche, troppo basso. La media del mese tornava. E la riga che conta per evitare un blackout, quella dell'auto in carica, non si è mai mossa: **il 12% in meno, dal primo mese**. La gestione dei carichi della wallbox non ha mai avuto l'informazione giusta quando le serviva.

## Cosa dice V2C

Ho mandato tutto al supporto di V2C, con i dati estratti da Home Assistant. È abbastanza raro da meritare di essere detto: rispondono in fretta, e rispondono alla domanda. La risposta è stata franca: la lettura con le pinze purtroppo non è precisa, e la cosa migliore è passare a un'altra fonte di misura.

Niente « riavvii la wallbox »: un consiglio vero.

## Le altre soluzioni

Prima di scegliere ho guardato cosa fanno gli altri. Non ho trovato un caso identico al mio, con mesi di confronto con il contatore. Ma lo stesso tema ritorna:

*   **Un misuratore Shelly.** È quello che hanno installato alcuni utenti in trifase: sul [forum Automobile Propre](https://www.bevolt.com/fr-fr/communaute/topic/borne-v2c-trydan-61657/?page=3) (in francese), uno Shelly Pro 3EM passa le misure alla Trydan via Wi-Fi. Su [BlogTesla](https://www.blogtesla.fr/forum/viewtopic.php?t=23209), un altro ha visto « 0,0 kW » nell'app V2C finché non ha rifatto il cablaggio. Funziona, ma serve spazio nel quadro.
*   **Il kit LinkyLoRa di V2C**, a [99 €](https://v2charge.com/store/fr/produit/compteur-linkylora/): un trasmettitore sulla porta cliente del Linky, un ricevitore nella wallbox. Probabilmente la scelta più semplice se si parte da zero. A casa mia quella porta è già occupata dal mio lettore Zigbee.
*   **Lasciare che un software piloti la wallbox.** Alcuni utenti di evcc lo fanno, con il loro contatore. Uno dei manutentori [sconsiglia](https://github.com/evcc-io/evcc/discussions/27959) proprio di affidarsi alla Trydan per la gestione dei carichi: a marzo 2026 calcolava con una tensione impostata a mano, senza misura per fase.
*   **MQTT.** La wallbox sa [ricevere le misure da chiunque](https://v2charge.com/fr/support/controle-puissance/dynamique/protocole-mqtt/), purché siano pubblicate sui topic giusti.

Il mio Linky è già in Home Assistant, in Zigbee. La misura più affidabile della casa, quella che decide il distacco, era quindi già lì. Mancava un ponte.

## Il ponte

{{< dav file="linky-mqtt-flow" caption="Dal contatore alla wallbox, senza passare dalle pinze. L'animazione gira da sola; aprite il lettore per avanzare passo per passo." >}}

La Trydan ascolta due topic, in watt:

| Topic | Contenuto |
|---|---|
| `trydan_v2c_grid_power` | Potenza scambiata con la rete, negativa quando la casa immette |
| `trydan_v2c_sun_power` | Produzione solare |

Home Assistant li pubblica ogni dieci secondi quando un'auto è collegata, una volta al minuto altrimenti. Se manca una misura non invia niente: meglio il silenzio di un valore vecchio.

Due dettagli da sapere:

*   **MQTT è tra gli inverter, non tra i contatori.** Nell'app V2C Cloud: controllo di potenza, tipo di dispositivo *Inverter*, poi MQTT. All'inizio l'ho cercato nella lista sbagliata.
*   **0 W nell'app vuol dire « non ricevo niente ».** Nel mio caso il server MQTT rifiutava la connessione: avevo creato l'utente della wallbox senza cliccare su Salva.

La documentazione non dice quale segno usare durante l'immissione. L'ho verificato: con 1.314 W di solare e −1.254 W di rete inviati, la wallbox mostra 60 W per la casa. Fa la somma. Negativo vuol dire quindi proprio immesso in rete.

## Dei VA presi per watt

Tutto funzionava, i valori coincidevano. Poi ho fatto una domanda ingenua guardando lo schermo: come si possono immettere 1,2 kW con la pompa di calore accesa?

Non stavamo immettendo 1,2 kW. **La potenza istantanea del Linky è in VA, non in watt**, e Home Assistant la mandava alla wallbox come se fosse la stessa cosa. Lo scarto non è un dettaglio:

| Momento | Mostrato dal Linky | Reale, dagli indici |
|---|---:|---:|
| Immissione, tarda mattinata | 1.250 VA | 754 W |
| Immissione, poco dopo | 1.800 VA | 1.490 W |
| Pompa di calore in funzione | 3.030 VA | 1.700 W |

Anche in standby, la mia pompa di calore mostra 412 VA per 135 W reali. Con questi numeri la wallbox avrebbe visto troppo sole di giorno e troppo consumo la sera.

I watt veri sono negli indici di energia del contatore. Il mio lettore Zigbee li invia solo ogni 100 Wh, ma risponde in un decimo di secondo, al Wh, se glieli si chiede. Con Zigbee2MQTT è un messaggio:

```yaml
- action: mqtt.publish
  data:
    topic: zigbee2mqtt/linky/set
    payload: >-
      {"read": {"cluster": "seMetering",
       "attributes": ["currentSummDelivered", "currentSummReceived"]}}
```

Nonostante il `set`, è una lettura: nel lettore non viene scritto niente. La differenza tra due indici, divisa per il tempo, dà la potenza reale dell'ultimo minuto.

Resta una trappola. Una media su un minuto è troppo lenta per una wallbox che si regola in pochi secondi: non vedrebbe l'effetto della propria decisione. Home Assistant toglie quindi la ricarica dell'auto da quella media, poi aggiunge la potenza di ricarica del momento.

Verificato mentre la pompa di calore partiva: il Linky mostrava 2.615 VA prelevati, gli indici dicevano 120 W, e 120 W sono partiti verso la wallbox.

Ho trovato lo stesso errore nel riscaldamento solare dei miei scaldabagni e su una scheda della mia dashboard. Sono corretti entrambi. Se usate la potenza istantanea del Linky per decidere qualcosa quando c'è il sole, controllate la vostra.

## Il distacco carichi, versione due

MQTT dà alla wallbox un totale. Non le dice niente della fase 2. **Il distacco carichi di Home Assistant resta quindi la vera protezione**, ed è cambiato:

*   **Un limite di 30 A per fase**, attivo, con reazione già dalla prima lettura sopra i 36 A.
*   **Gli scaldabagni aspettano quando l'auto carica.** Il Linky dà una sola lettura al minuto: il 23 dicembre, aspettarne due avrebbe lasciato una ventina di secondi di margine. Meglio non creare la situazione.
*   **La wallbox rallenta prima di fermarsi.** La sua corrente viene abbassata, tra 6 e 16 A, quanto basta. La pausa arriva solo come ultima risorsa.

È servito lo stesso giorno, nella sua prima versione. Alle 16:10, pompa di calore, asciugatrice e auto insieme: 16,7 kVA. Ha messo in pausa la wallbox, e la casa è rimasta accesa. È quella pausa, più brusca del necessario, che mi ha fatto chiedere la riduzione della corrente.

Le impostazioni sono anche diventate dei pulsanti sulla pagina della wallbox: chi gestisce la ricarica, corrente massima, modo mono o trifase, pausa e ripresa.

## Cosa non ho ancora testato

Mentre scrivo, il 24 dicembre, la wallbox legge il Linky e tutto coincide, ma **nessuna auto ha ancora caricato con questa configurazione**. Mi resta da verificare:

*   che la wallbox conti bene la propria ricarica con queste misure;
*   che segua un abbassamento di corrente in piena carica;
*   cosa fa se i messaggi si fermano. V2C non lo documenta. Tiene l'ultimo valore o va in pausa?

Il collegamento ha anche un prezzo: la misura della wallbox ora dipende da Home Assistant.

## Perché mi tengo questa wallbox

Si potrebbe leggere tutto questo come una critica alla Trydan. È il contrario. Le pinze sono il suo punto debole, e mi ha lasciato sostituirle senza aprire il quadro né comprare niente: un'integrazione Home Assistant locale, corrente e modo modificabili a distanza, MQTT documentato, un supporto che risponde. Con una wallbox chiusa, la storia si fermava a « lettura imprecisa ».

Se avete la stessa, cominciate dal confronto. Mettete fianco a fianco la potenza « casa » della wallbox e il vostro contatore durante una ricarica, poi in pieno sole. Un mese in cui i conti tornano non prova niente.

## Come è stato fatto

La diagnosi, il distacco carichi per fase, i pulsanti e il ponte MQTT sono stati scritti con Claude Code in due giorni, il 23 e il 24 dicembre: sette pull request sul repository della mia configurazione, testate prima di arrivare nella casa vera. Il test del blackout riproduce le misure di quel giorno. L'errore dei VA era di Claude, l'utente non salvato era mio. L'analisi dei venti mesi è stata fatta per questo articolo, da un'altra sessione, che ha contraddetto una parte di quello che le avevo chiesto di confermare.
