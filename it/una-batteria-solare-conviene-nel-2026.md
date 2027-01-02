---
title: "Una batteria solare conviene nel 2026?"
url: https://blog.mornati.net/it/una-batteria-solare-conviene-nel-2026/
author: Marco Mornati
date: 2026-03-22
language: it
description: "Come simulare il ritorno di una batteria solare: un'analisi tecnica con VictoriaMetrics e Home Assistant su un impianto da 6 kWp in Francia."
tags: ["home-assistant","solar-panels","solar-energy"]
translations:
  en: https://blog.mornati.net/is-a-solar-battery-worth-it-in-2026.md
  fr: https://blog.mornati.net/fr/une-batterie-solaire-est-elle-rentable-en-2026.md
---

# Una batteria solare conviene nel 2026?

All'inizio del 2026, la domanda per chi ha dei pannelli solari è cambiata. Non si tratta più solo di sapere quanti pannelli stanno sul tetto, ma quanta di quell'energia si può davvero tenere per sé. Con i prezzi dell'elettricità in Francia che continuano a salire, ho deciso di analizzare i numeri del mio impianto da **6 kWp**, per capire se una batteria domestica è finalmente un investimento sensato.

Vivo nel **nord della Francia**, quindi per me la sfida è doppia: meno sole che nel sud, e un riscaldamento invernale (con la pompa di calore) che consuma molto.

In questo articolo condivido i risultati dell'analisi di un anno e mezzo di produzione e spiego la simulazione. Include i dati reali della mia ultima fattura EDF OA (il contratto francese di vendita dell'energia), e quindi anche **il mancato guadagno della vendita**.

## L'energia nel 2026: il peso del contratto

Le tariffe di vendita sono cambiate molto. Per il mio impianto le condizioni sono ottime e questo, per assurdo, cambia la convenienza di una batteria:

* **Costo di acquisto (rete):** ~0,208 €/kWh (ore di punta) / ~0,164 €/kWh (ore ridotte)
* **Tariffa di vendita (il mio contratto):** **0,1301 €/kWh** (fino a 9.600 kWh/anno)
* **Tariffa di vendita (nuovi contratti 2026):** **0,0400 €/kWh**

Il calcolo si basa sul risparmio netto: se accumulo 1 kWh per non comprarlo a 0,20 €, ma avrei potuto venderlo a 0,13 €, il mio **guadagno reale è solo 0,07 €**.

## Perché le medie giornaliere ingannano

Molti simulatori online usano le medie giornaliere. **È un errore.** Per capire il ritorno di una batteria servono **dati orari**. Una media può dire che avete prodotto 15 kWh e consumato 15 kWh. Ma se la produzione è a mezzogiorno e il consumo a mezzanotte, senza batteria comprate il 100% dell'energia notturna.

### Il mio profilo di consumo (dati reali)

Per capire l'utilità di una batteria, bisogna prima separare il consumo di base della casa dai carichi più grandi. Nel mio caso sono due: la **pompa di calore** in inverno e la ricarica dell'**auto elettrica**.

L'analisi di un anno completo mostra una differenza enorme tra le stagioni, accentuata dal riscaldamento:

| Stagione | Notte (23:00-07:00) | Giorno (07:00-23:00) | Totale giornaliero |
| --- | --- | --- | --- |
| **Inverno (con pompa di calore)** | **18,7 kWh** | ~12,3 kWh | **~31 kWh** |
| **Estate** | **7,9 kWh** | ~4,1 kWh | **~12 kWh** |

#### L'impatto dell'auto elettrica

È qui che le medie diventano una trappola. In un anno ho fatto **132 sessioni di ricarica**, per un totale di **2.454 kWh**. Una ricarica tipica può arrivare a **60 kWh** in una sola notte.

Se si includono queste ricariche nella media notturna, si ottengono **17,1 kWh/notte**. Ma in realtà:

* **Il 70% delle notti** (senza ricarica dell'auto) il mio consumo è moderato.
* **Il 30% delle notti** esplode per caricare l'auto.

È un punto fondamentale: la ricarica notturna di un'auto elettrica usa già la **tariffa ridotta (0,1637 €)**. Usare una batteria per caricare l'auto vorrebbe dire accumulare elettricità (con il 10% di perdita) per usarla allo stesso prezzo... dal punto di vista economico, un'operazione a guadagno zero.

Il risultato è chiaro: nel nord, **l'inverno non porta nulla**. La mia pompa di calore consuma tutto. In **estate**, invece, il surplus è enorme. Nella mia ultima fattura ho immesso in rete **2.431 kWh**, per **316,27 €** di ricavi (senza contare l'incentivo).

## Analisi del ROI: l'impatto della tariffa di vendita

Ecco la simulazione, che confronta il mio contratto attuale con uno firmato oggi.

### Scenario A: il mio contratto (0,1301 €/kWh)

Qui ogni kWh accumulato è un kWh "perso" per la vendita a un prezzo alto.

| Batteria | Costo totale | Risparmio rete | Mancata vendita | **Risparmio netto** | **Ritorno** |
| --- | --- | --- | --- | --- | --- |
| 5 kWh | 3.400 € | 282 € | 176 € | **106 €** | 32 anni |
| 10 kWh | 4.800 € | 564 € | 352 € | **212 €** | 23 anni |
| 15 kWh | 6.200 € | 845 € | 528 € | **317 €** | **20 anni** |

**Verdetto:** con una tariffa di vendita così alta, la batteria **non conviene assolutamente**. Ci vorrebbero 20 anni per ripagarla, ben oltre la sua durata probabile.

### Scenario B: nuovo impianto nel 2026 (0,0400 €/kWh)

Per chi compra oggi, il prezzo basso del surplus cambia tutto.

| Batteria | Costo totale | Risparmio rete | Mancata vendita | **Risparmio netto** | **Ritorno** |
| --- | --- | --- | --- | --- | --- |
| 5 kWh | 3.400 € | 282 € | 54 € | **228 €** | 15 anni |
| 10 kWh | 4.800 € | 564 € | 109 € | **455 €** | **10 anni** |
| 15 kWh | 6.200 € | 845 € | 164 € | **681 €** | **9 anni** |

**Verdetto:** con un nuovo contratto, **una batteria da 10-15 kWh si ripaga** in 9-10 anni, più o meno la durata della garanzia dei produttori.

## La parte tecnica: come ho verificato questi numeri

Ho costruito un pipeline di analisi per "rigiocare" l'ultimo anno e mezzo, simulando l'aggiunta di una batteria.

1. **Archivio a lungo termine:** uso **VictoriaMetrics** per conservare i dati della mia ECU APSystems e del mio contatore Linky.
2. **Estrazione:** uno script Python (`collect_data.py`) scarica i dati a blocchi di 31 giorni, per evitare i timeout.
3. **Simulazione:** lo script `battery_simulator.py` calcola lo stato di carica (**SoC**) ora per ora, con un'efficienza del 90%.

```python
# Estratto della logica di simulazione
for hour in data:
    net_power = production - consumption
    if net_power > 0:
        # Carico la batteria con il surplus (vendita persa a 0,1301 €)
        current_soc += min(net_power, capacity - current_soc) * 0.90
    else:
        # Scarico per evitare di comprare dalla rete a 0,208 €
        current_soc -= min(abs(net_power), current_soc)
```

## Conclusione: conviene farlo?

L'analisi è chiara:

1. **Se avete un vecchio contratto (circa 0,13 €/kWh):** dal punto di vista economico, **non fatelo**. Vendere il surplus rende di più che usarlo con una batteria costosa.
2. **Se cominciate oggi (0,04 €/kWh):** la batteria è **indispensabile** per sfruttare al massimo l'investimento.
3. **L'incentivo:** in Francia, l'autoconsumo con vendita del surplus dà diritto a un incentivo (nel mio caso **1.380 €**). Aiuta a pagare l'impianto, ma non cambia la logica della batteria.

Nel 2026 scegliere una batteria è una questione di **contratto** tanto quanto di tecnologia.

Trovate gli script e i dati sul mio GitHub: [ha-energy-analysis](https://github.com/mmornati/ha-energy-analysis).
