---
title: "Due anni di solare: i veri numeri, il vero ROI"
url: https://blog.mornati.net/it/due-anni-di-solare-i-veri-numeri-e-il-roi/
author: Marco Mornati
date: 2026-08-16
language: it
description: "24 mesi di dati misurati su un impianto di 12 pannelli sul tetto: produzione, autoconsumo, vendita del surplus e ritorno reale dell'investimento."
tags: ["solar-panels","energy","home-assistant","data"]
translations:
  en: https://blog.mornati.net/two-years-of-solar-the-real-numbers-and-roi.md
  fr: https://blog.mornati.net/fr/two-years-of-solar-the-real-numbers-and-roi.md
---

# Due anni di solare: i veri numeri, il vero ROI

Due anni fa, in una mattina di sole di settembre, dodici rettangoli scuri sono comparsi sul mio tetto. Non c'erano ancora dashboard domotiche, né un monitor dell'energia, né la telemetria degli inverter. Solo un installatore, qualche trapano e tre micro-inverter APS DS3 collegati al quadro elettrico di casa.

Questo articolo risponde alla domanda che tutti fanno quando gli installatori se ne vanno: **cosa mi ha dato davvero questo impianto da allora?**

Ho 24 mesi di dati misurati: i rapporti mensili di produzione dei micro-inverter, i prelievi mensili dalla rete del contatore Linky, una fattura annuale del contratto di vendita dell'energia, e un'istanza Home Assistant che legge produzione e registri di rete quasi in tempo reale. Tutto quello che segue viene da queste fonti: niente di modellato, niente di estrapolato oltre a un'interpolazione mensile per dividere ore di punta e ore ridotte.

> Una precisazione prima dei numeri: non sono un installatore, né un elettricista, né un consulente finanziario. Le cifre qui sotto sono quelle di casa mia, e non corrisponderanno alle vostre. Le tariffe cambiano secondo il paese, il contratto e l'anno. Niente di quello che leggete è un consiglio di investimento.

> **Aggiornamento del 20 dicembre 2026.** Le cifre sulla ricarica dell'auto elettrica in questo articolo erano sbagliate: la mia estrazione perdeva quasi tutta la ricarica notturna. Le ho ricalcolate, sempre fino al 10 agosto 2026. Produzione, surplus, guadagno e ROI non cambiano. La [dashboard](https://blog.mornati.net/it/solar-analysis/) ora va oltre quella data, quindi i suoi totali sono più alti di quelli scritti qui.

## In breve: i numeri principali

| Misura | Valore |
| --- | --- |
| Pannelli | 12 (≈ 6 kWp) su 3 micro-inverter APS DS3 (4 per inverter) |
| Messa in servizio | settembre 2024 |
| Produzione totale (24 mesi) | **12.461 kWh** |
| Autoconsumo | **7.572 kWh (60,8%)** |
| Surplus immesso in rete e pagato (contratto OA) | **4.889 kWh** |
| Guadagno totale stimato (acquisti evitati + vendita OA) | **2.234 €** |
| Ritorno stimato su un impianto da 13.000 € (tasse incluse) | **≈ 11,1 anni** |

La dashboard interattiva dietro a questi numeri (produzione, prelievo, bilancio mensile, guadagno e totale cumulato) è su [**/it/solar-analysis/**](https://blog.mornati.net/it/solar-analysis/). Sono gli stessi dati usati nel resto dell'articolo: qui sono riassunti, nella dashboard potete esplorarli.

## L'impianto, in breve

- **12 pannelli**, divisi in 3 gruppi da 4 (un gruppo per micro-inverter). Nessun ottimizzatore per pannello: i DS3 gestiscono da soli l'MPPT di ogni pannello.
- **Nessuna batteria.** Tutto il surplus va in rete ed è pagato con il contratto residenziale francese "Obligation d'Achat" (OA) a 0,1301 €/kWh (prima fascia, fino a 9.600 kWh/anno), poi a 0,0500 €/kWh.
- **Tariffe usate per calcolare il costo evitato** (tutto incluso, opzione base in stile EDF): ore di punta 0,2110 €/kWh, ore ridotte 0,1624 €/kWh, abbonamento fisso 30,59 €/mese. Suppongo che il solare autoconsumato sostituisca soprattutto acquisti in ore di punta.
- **Monitoraggio**: Home Assistant con:
  - il contatore di energia dell'ECU APS (`sensor.ecu_lifetime_energy`, ora a 12.476,8 kWh),
  - il rapporto mensile ufficiale dei micro-inverter (i numeri dietro a ogni grafico),
  - i registri Linky "energia attiva immessa" ed "energia attiva prelevata".

Un discorso più dettagliato su *se conviene aggiungere una batteria adesso*, con questi numeri, è nel mio articolo precedente [Una batteria solare conviene nel 2026?](https://blog.mornati.net/it/una-batteria-solare-conviene-nel-2026/). La risposta breve: non ancora, il risparmio è troppo piccolo rispetto al costo della batteria, a meno che le tariffe cambino.

## Anno 1, anno 2 e ultimi 12 mesi

La tabella qui sotto viene dal blocco "riepilogo annuale" della dashboard, che usa la fattura per l'anno 1 e il registro Linky di immissione per l'anno 2. L'anno 2 è parziale (dati fino al 10 agosto 2026).

| Periodo | Produzione | Autoconsumo | Surplus immesso | Evitato | Vendita OA | Guadagno totale |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Anno 1** (set 2024 → ago 2025) | 6.498 kWh | 4.067 kWh | 2.431 kWh | 858,18 € | 316,26 € | **1.174,44 €** |
| **Anno 2** (set 2025 → ago 2026, parziale) | 5.963 kWh | 3.505 kWh | 2.458 kWh | 739,59 € | 319,78 € | **1.059,37 €** |
| **Ultimi 12 mesi completi** (ago 2025 → lug 2026) | 6.429 kWh | 3.801 kWh | 2.629 kWh | — | — | **1.144 €** |
| **Totale 24 mesi** | 12.461 kWh | 7.572 kWh | 4.889 kWh | 1.597,77 € | 636,04 € | **2.233,84 €** |

Alcune cose saltano all'occhio:

1. **La produzione è più stabile da un anno all'altro di quanto pensassi.** L'anno 1 sembra un po' più soleggiato dell'anno 2 (6.498 kWh contro 5.963 kWh), ma la finestra mobile di 12 mesi (6.429 kWh) sta nel mezzo. Fa pensare soprattutto alle variazioni del meteo, non a un calo.
2. **L'autoconsumo resta intorno al 60%.** Circa il 60,8% di ogni kWh prodotto è stato usato in casa. *Attenzione: questo 60,8% è una cifra riconciliata con la fattura OA dell'anno 1 e con il registro Linky "energia attiva immessa" (vedi la sezione sul metodo). Interrogando VictoriaMetrics (l'archivio a lungo termine dietro a HA), l'auto ha assorbito circa **593 kWh** di solare tra aprile 2025 e il 10 agosto 2026 (vedi la sezione sull'auto elettrica). È circa il 5% della produzione dei 24 mesi, ed è già compreso nel 60,8%: quello che l'auto consuma in casa non passa mai dal contatore di immissione.*
3. **Il surplus cresce lentamente** (2.431 → ~2.458 kWh). Dipende dall'estate, che pesa di più nell'anno 2: più sole nelle ore centrali, più energia immessa. La produzione dell'anno 2 è un po' più bassa, ma la parte che arriva quando nessuno è in casa è più alta.

## Perché mi fido di questi numeri

La produzione è la parte facile: il rapporto mensile dei micro-inverter è affidabile come un estratto conto, ed è quello su cui si basa la fattura.

L'autoconsumo è la parte più difficile. Ecco il mio trucco:

- Nell'anno 1, il surplus OA che mi è stato **pagato** è esattamente 2.431 kWh. È scritto in fattura, non è una stima.
- Cerco un "autoconsumo giornaliero di base" per tentativi (tecnicamente, una ricerca binaria), finché la produzione mensile dell'anno 1 meno questa base dà i 2.431 kWh di surplus a fine anno. La base che ci riesce è **13,54 kWh/giorno** per l'anno 1 e **12,44 kWh/giorno** per l'anno 2 (più bassa perché l'anno 2 è parziale e la prima metà è dominata dai mesi invernali).
- Le cifre mensili di autoconsumo della dashboard sono il risultato di questo modello. Sono coerenti con il surplus fatturato, ma non hanno la precisione di una fattura.

Non è una divisione perfetta. La ripartizione dell'autoconsumo tra ore di punta e ore ridotte è approssimata, interpolando gli indici Linky su ogni giorno. Se cercate un dettaglio più fine del giorno, il pipeline che lo produce è nella lista delle cose da fare.

## La dashboard interattiva

Tutto quello che avete letto finora è un riassunto. La [dashboard](https://blog.mornati.net/it/solar-analysis/) contiene gli stessi dati, in versione interattiva.

Mostra quattro grafici su 24 mesi:

1. **Produzione mensile**: dal rapporto degli inverter, valore esatto.
2. **Prelievo mensile dalla rete (punta / ridotte)**: dai rapporti mensili del gestore di rete, con la ripartizione ottenuta per interpolazione.
3. **Bilancio mensile**: la produzione divisa in autoconsumo e surplus immesso, più il prelievo dalla rete.
4. **Guadagno mensile e cumulato**: barre per il guadagno, una linea per il totale.

Ci sono anche il riepilogo annuale, un riassunto su 12 mesi completi, un confronto prima/dopo del prelievo dalla rete e le note sul metodo.

**Perché non l'ho inserita direttamente nell'articolo:**

- La pagina è lunga (quattro grafici e diverse tabelle). Sul telefono obbligherebbe a scorrere molto prima di tornare alla storia.
- Chart.js pesa, e si scaricherebbe a ogni visita dell'articolo. Come pagina separata, viene caricato solo da chi vuole davvero esplorare.
- È più facile da condividere come indirizzo a sé: utile a un installatore che vuole mostrare a un cliente cosa sono "24 mesi di dati misurati".

## La V2C Trydan e la ricarica dell'auto

Il più grande cambiamento nelle abitudini di casa dopo i pannelli è stata la wallbox V2C Trydan in garage, che ricarica quella delle due auto elettriche che è collegata. È configurata in **modalità full solar** (il nome usato dall'app V2C). In Home Assistant corrisponde a `select.charge_mode` su `mixed`, che gestisce solo il cambio di fase, più l'interruttore della modulazione dinamica dell'intensità, che è quello che evita il prelievo minimo dalla rete. La wallbox usa solo la corrente permessa dal surplus solare, scende fino al minimo e si ferma quando la produzione è troppo bassa. Nell'uso normale **non** preleva un minimo di 2 kW dalla rete: esiste un'altra configurazione V2C che lo fa, ma non è quella usata qui. Se l'auto resta collegata di notte e si apre la fascia delle ore ridotte, la wallbox riprende una ricarica completa dalla rete a 11 kW, per arrivare al livello di carica voluto. In pratica è il caso più frequente: **circa il 69% dell'energia di ricarica passa tra le 22:00 e le 06:00** (vedi il grafico per ora della [dashboard](https://blog.mornati.net/it/solar-analysis/)).

In concreto, la Trydan oggi è impostata così:

- **Modalità di ricarica**: `mixed` (selettore HA, gestisce il cambio di fase; l'app V2C chiama **full solar** il comportamento senza minimo dalla rete, con la modulazione dinamica attiva)
- **Modulazione dinamica dell'intensità**: attiva
- **Intensità minima**: 6 A per fase (≈ 1,4 kW monofase / ≈ 4,1 kW trifase; sotto questa soglia la Trydan non ricarica, anche se il surplus è più piccolo, per evitare che l'auto segnali un errore)
- **Intensità massima**: 16 A per fase (3 × 16 A = 11 kW trifase; il picco osservato nei dati è 10,67 kW, che conferma il trifase)
- **Sensori in tempo reale in Home Assistant**: `sensor.evse_10_0_0_120_charge_power` (potenza attuale, W), `sensor.evse_10_0_0_120_house_power` (consumo della casa visto dalla wallbox), `sensor.evse_10_0_0_120_photovoltaic_power` (produzione solare vista dalla wallbox), `sensor.car_solar_percentage` (% della ricarica che viene dal sole, derivata dai tre precedenti), `sensor.car_average_charge_power` (kW, media della sessione attiva), e i sensori `utility_meter` a lungo termine `sensor.car_daily_energy`, `sensor.car_weekly_energy_meter`, `sensor.car_monthly_energy_meter` (kWh dal contatore della wallbox), più `sensor.car_daily_solar_energy`, `sensor.car_weekly_solar_energy_meter`, `sensor.car_monthly_solar_energy` (kWh dal sole, = `min(charge_power, photovoltaic_power)`).

In modalità full solar l'auto diventa il carico più elastico della casa. Quando una mattina di sole diventa un pomeriggio nuvoloso, la Trydan scende da 16 A per fase verso il minimo di 6 A. Se una nuvola passa mentre l'auto sta ancora ricaricando, la differenza arriva sì dalla rete, ma solo finché la modulazione dinamica decide di **mettere in pausa** la sessione (succede quando il surplus scende sotto ~1,4 kW / 6 A). Quindi, a essere onesti, non si può dire "quasi tutto il surplus OA è solare che l'auto non è riuscita ad assorbire". Piuttosto: **l'auto assorbe una parte reale ma limitata del surplus** (vedi i numeri qui sotto).

Questo cambia il modo di leggere il 60,8%: è la parte di produzione *uscita dai pannelli e consumata in casa*, auto compresa. Dividendola, la situazione da quando c'è la Trydan è questa:

| Dove va la produzione (apr 2025 → 10 ago 2026) | kWh | parte della produzione |
| --- | ---: | ---: |
| Auto dal solare (`min(charge_power, photovoltaic_power)`) | **593** | ~6% |
| Resto della casa dal solare (frigo, internet, cucina, scaldabagni di mezzogiorno…) | ~4.984 | ~49% |
| Surplus immesso in rete (pagato OA) | ~4.556 | ~45% |
| **Produzione totale** | **~10.134** | **100%** |

| Dove va il prelievo dalla rete (stesso periodo) | kWh | parte del prelievo |
| --- | ---: | ---: |
| Auto dalla rete (ricarica notturna, picchi sopra il solare) | ~2.635 | ~16% |
| Resto della casa dalla rete | ~14.116 | ~84% |
| **Prelievo Linky totale** | **~16.751** | **100%** |

In totale l'auto ha ricevuto **~3.228 kWh**, di cui **~18% dal sole**.

Il 60,8% della dashboard è una cifra su 24 mesi (set 2024 → ago 2026) che comprende entrambe le voci. Da quando c'è la wallbox la parte è ~55%: quel periodo contiene due primavere e quasi due estati, quindi più energia immessa. Il solare usato dall'auto vale **~13% del surplus immesso** nello stesso periodo: una parte vera, ma l'auto lascia ancora andare via quasi tutto il surplus. La fattura OA e il registro Linky "energia immessa" non vedono questa divisione. La dashboard la mostra nella sezione sull'auto elettrica, con i dati di VictoriaMetrics.

> **Una nota onesta sui dati.** L'archivio di Home Assistant per i sensori della wallbox conserva solo ~7 giorni per la piattaforma v2c, troppo poco per dei totali annuali. Per avere i numeri dell'auto sono sceso di un livello, fino a **VictoriaMetrics** (l'archivio a lungo termine verso cui HA esporta tramite InfluxDB). Gli stessi dati sono raccolti anche da alcuni `utility_meter` già presenti nella configurazione (`sensor.car_daily_energy`, `sensor.car_monthly_energy_meter`, `sensor.car_daily_solar_energy`, `sensor.car_monthly_solar_energy`; quest'ultimo è `min(charge_power, photovoltaic_power) / 1000`). La prima versione di questo articolo leggeva quei dati una volta all'ora e scartava le ore senza una lettura fotovoltaica. Ma quel sensore di notte non invia nulla: quasi tutta la ricarica notturna spariva dal calcolo orario, ed è così che avevo ottenuto un 73% di solare durante il giorno. Integrando ogni lettura si ottiene **~60% di solare tra le 06:00 e le 22:00**, e un totale che corrisponde al contatore della wallbox con meno dell'1% di differenza.

## I due scaldabagni e la fascia ridotta di mezzogiorno

Il secondo carico elastico che vale la pena raccontare è la coppia di scaldabagni elettrici, uno in cantina e uno in garage. All'inizio seguivano le ore ridotte standard di EDF (circa 22:30 → 06:30 in inverno, spostate più tardi d'estate): l'energia di rete più economica, ma anche la meno adatta al solare.

L'idea da provare era semplice: invece di farli funzionare di notte, spostarli nella **fascia ridotta di mezzogiorno** (~12:00 → 14:00), l'unico momento della giornata in cui il prezzo è quello delle ore ridotte *e* il sole è vicino al suo massimo. In una giornata di sole gli scaldabagni funzionano quasi solo con il solare. In una giornata nuvolosa usano comunque la tariffa ridotta. In entrambi i casi evitano le ore di punta.

Con Home Assistant è facilissimo. I due scaldabagni sono comandati da un solo relè su un contatore Shelly EM (`switch.energy_meter_cumulus`), e alcune automazioni dedicate fanno il resto:

- **`automation.cumulus_cave_actives_en_hc`** e **`automation.cumulus_garage_actives_en_hc`**: accendono gli scaldabagni all'inizio di ogni fascia ridotta (verificato con `last_triggered`: l'ultima esecuzione è delle 12:09 ora locale, cioè l'inizio della fascia di mezzogiorno).
- **`automation.comulus_desactives_en_hp`**: li spegne alla fine della fascia (ultima esecuzione alle 14:09 ora locale, cioè la fine delle 14:00).
- **`automation.cumulus_cave_night_completion_if_needed`** e **`automation.cumulus_garage_night_completion_if_needed`**: li riaccendono nella fascia ridotta notturna *solo se* i serbatoi sono sotto l'obiettivo (l'interruttore `input_boolean.force_cumulus_hc` mi permette di forzare un ciclo notturno completo quando ci sono ospiti, ecc.).

I sensori che uso per tenerli d'occhio:

- `sensor.cumulus_cave_daily_on_time` e `sensor.cumulus_garage_daily_on_time`: ore di funzionamento di oggi, per scaldabagno (di solito ~2 h in cantina e ~1 h in garage in una giornata di sole, quasi zero in una giornata fredda e coperta).
- `sensor.daily_cave_energy` e `sensor.daily_garage_energy`: kWh al giorno per scaldabagno (quello in cantina è più grande e funziona più a lungo).
- `sensor.energy_meter_cumulus_cave_energy` e `sensor.energy_meter_cumulus_garage_energy`: kWh totali dall'installazione del contatore.

I due scaldabagni assorbono parecchio (~2 kW ciascuno), quindi sono il carico più grande della casa dopo l'auto. Concentrarli nella fascia ridotta di mezzogiorno trasforma in acqua calda il surplus che altrimenti sarebbe finito in rete. È il modo giusto di usare quell'energia, e la dashboard lo mostra indirettamente: il surplus immesso ogni giorno è quello che gli scaldabagni *non* hanno assorbito.

## Il lato Home Assistant (in un paragrafo)

Oltre ai sensori della wallbox, i numeri di produzione sono confrontati con un sensore in tempo reale che guardo sul telefono quasi ogni giorno. Negli ultimi 90 giorni, il sensore di produzione giornaliera ha una media di **13,59 kWh/giorno**: quasi esattamente quello che darebbe un calcolo veloce dal totale annuale e da una normale stagionalità estate/inverno. Il contatore totale dell'ECU è avanti dello 0,13% rispetto alla somma dei rapporti mensili, cioè nel rumore dei reset e degli orari sfasati. La fattura OA si basa sul rapporto, quindi in caso di differenza vince il rapporto.

I sensori di previsione (la produzione di oggi e di domani calcolata dalla copertura nuvolosa prevista) servono a una decisione precisa: *quale auto collegare stasera, visto il sole previsto domani*. È più sottile del vecchio "aspetto il sole o ricarico stanotte": permette alla V2C Trydan di avviare da sola una sessione quando la previsione di domani è abbastanza buona perché il sole faccia la maggior parte del lavoro.

Se vi interessa, posso raccontare più avanti la configurazione di HA. In breve: un paio di sensori REST, un sensore `template`, sei `utility_meter` (tre per l'energia totale dell'auto, `sensor.evse_10_0_0_120_charge_energy`, tre per il solare, `sensor.car_daily_solar_charging`) e una piccola automazione che guarda la previsione del surplus per scegliere la notte più economica in cui ricaricare.

## ROI: 11,1 anni. Cosa può cambiarlo?

Caso di base: **13.000 € di costo, 1.144–1.174 € di guadagno all'anno → 11,1 anni di ritorno** (11,4 anni con la finestra mobile).

Alcune prove prese dai miei appunti:

| Scenario | Differenza dal caso di base | Nuovo ritorno |
| --- | --- | --- |
| Tariffe +10% ovunque (punta, ridotte, OA) | +114 €/anno di guadagno | **≈ 10,1 anni** |
| Degrado dei pannelli dello 0,5%/anno (dato del settore) | –6 €/anno al 12° anno | **≈ 11,2 anni** |
| Guasto degli inverter al 12° anno (~2.500 € per 3 sostituzioni) | spesa una tantum | **≈ 12,6 anni** |
| Due terzi a est e un terzo a ovest invece che tutto a sud | da –8 a –12% di produzione | **≈ 12,4 anni** |
| Batteria da 5 kWh aggiunta oggi (≈ 6.000 €) | riduce il surplus e aumenta l'autoconsumo, ma da sola rientra in ~17 anni | **totale ~13,5 anni** |

In breve: **il solare nel nord della Francia si ripaga, ma senza miracoli**. È come un conto di risparmio protetto dall'inflazione, che protegge un po' anche dai problemi della rete. Se cercate un *rendimento*, storicamente non batterete la borsa. Se cercate un *risparmio prevedibile e stabile, senza dover guardare uno schermo*, fa il suo lavoro.

## Cosa cambierei se ricominciassi

- Metterei circa due terzi dei pannelli a est e un terzo a ovest, invece che tutti a sud. La produzione è più bassa dell'8–12% in assoluto, ma la curva è più piatta durante la giornata e la parte immessa in rete è nettamente più piccola. Pensando a una futura batteria, è un profilo più interessante.
- Terrei i micro-inverter DS3: tollerano *molto* bene l'ombra parziale degli alberi dei vicini, e l'MPPT per pannello qui si ripaga davvero.
- Metterei in conto una batteria al 4° o 5° anno, **non al primo**. I numeri del mio articolo precedente valgono ancora: ai prezzi attuali, il ritorno della sola batteria non è interessante, ma la *possibilità* di avere più avanti un posto dove spostare energia o fare da riserva ha un valore reale, quando le tariffe cambieranno.

## Metodo e avvertenze

- **Fonte della produzione:** il rapporto mensile APS, totale 12.461 kWh su 24 mesi. Il contatore ECU in HA segna 12.476,8 kWh (≈ 0,13% di differenza, nel rumore dei reset). Il pagamento si basa sul valore degli inverter, quindi è quello che fa fede qui.
- **Prelievo dalla rete:** letture mensili del gestore di rete francese (esatte). La divisione mensile tra punta e ridotte è un'interpolazione lineare dei registri Linky: abbastanza precisa a livello mensile, non adatta ad analisi giornaliere.
- **Autoconsumo:** anno 1 riconciliato esattamente con i 2.431 kWh di surplus OA in fattura. Anno 2 stimato dal registro Linky "energia attiva immessa" (2.457,9 kWh), sotto il limite di 9.600 kWh/anno della prima fascia. **Attenzione:** il 60,8% è l'autoconsumo *di tutta la casa*, quello che vedono la fattura OA e il registro Linky. Il solare assorbito dall'auto (~593 kWh da aprile 2025 al 10 agosto 2026) è già dentro, non si aggiunge. La divisione mensile resta un modello adattato a quei totali annuali, e la separazione tra auto e resto della casa viene dai sensori della wallbox, non dalla fattura.
- **Tariffe:** opzione base in stile EDF, tutto incluso. Punta 0,2110 €, ridotte 0,1624 €, vendita OA 0,1301 €. Il vostro contratto è quasi certamente diverso.
- **Confronto prima/dopo del prelievo dalla rete:** il "prima" va da gennaio ad agosto 2024 (8 mesi), il "dopo" da settembre 2024 al 10 agosto 2026 (≈ 23,6 mesi). Le stagioni non sono le stesse, in mezzo è arrivata una wallbox, e il riscaldamento si concentra nei mesi invernali. Il confronto è solo indicativo: prendete il passaggio da 41,3 a 37,2 kWh/giorno come una *direzione*, più che come una *misura*.
- **Non è un consiglio finanziario.** Condivido i dati di casa mia. Fate i vostri conti, con le vostre tariffe e i vostri consumi, prima di decidere.

Se volete i dati mensili grezzi (JSON), o avete domande su un mese preciso della dashboard, lasciate un commento: sono felice di approfondire.
