---
title: "Un TeslaMate per la mia XPENG: cosa dicono davvero i miei viaggi"
categories:
- smart-home
tags:
- xpeng
- electric-car
- home-assistant
- ev-charging
- battery
- energy
- grafana
- self-hosting
- privacy
- ai
date: '2027-02-17T09:00:00+01:00'
draft: false
slug: un-teslamate-per-la-mia-xpeng
translationKey: xpeng-teslamate
cover: cover.jpg
showHero: true
keyfigure: '20,5 kWh/100 km sotto 5 °C, 15,2 sopra 20 °C'
description: "Una dashboard in stile TeslaMate per la mia XPENG G6, in Home Assistant. I consumi secondo la temperatura e la velocità, cinque ricariche rapide a confronto, il costo di 100 km a casa, lo stato della batteria dopo 35.000 km, e il mio modo di guidare misurato ogni secondo. Con i buchi nei dati, e quello che dicono di me."
summary: "Il freddo costa un terzo di consumo in più sui miei viaggi quotidiani. Tra 30 e 100 km/h la velocità non cambia quasi niente; a 120, sì. Una batteria a 9 °C si ricarica comunque dal 10 all'80 % in 24 minuti. Dopo 35.000 km ha conservato il 99 % della sua salute. I miei numeri, come sono calcolati, quelli che non ho, e perché non mostro la mia mappa."
---

Lunedì raccontavo [come recupero i dati della mia XPENG](/it/dati-xpeng-tre-modi-per-recuperarli/): una chiavetta, il cloud dell'app e l'export ufficiale. Ecco cosa ne ho fatto, e soprattutto cosa ho imparato.

Una precisazione prima di cominciare. L'auto ha 35.000 km, ma **il mio diario ne descrive solo circa 7.000**: 297 viaggi, di cui 82 approssimativi. Prima di settembre la chiavetta è rimasta scollegata per mesi interi: resta solo il contachilometri, quindi una stima. I numeri qui sotto vengono dai chilometri misurati davvero, fino al 28 dicembre 2026.

## La dashboard

![Due schede della mia dashboard: 19.810 km in 12 mesi con i mesi misurati e stimati, e i consumi secondo la temperatura e la velocità](/images/xpeng-teslamate/ha-overview.png)

*Le mie vere schede, con i miei veri numeri. Esistono solo in francese: le ho scritte per casa mia. In blu scuro quello che è misurato («relevés»), in azzurro quello che è stimato («estimés»).*

Tutto è in Home Assistant, in una dashboard con sette schede: l'auto, lo storico, le ricariche, le statistiche, i luoghi, la guida e la manutenzione. A quei due blu ci tengo: un grafico che nasconde i suoi buchi mente.

Dietro, le misure sono in VictoriaMetrics. Il mio Home Assistant dimentica i dettagli dopo una decina di giorni, il database li tiene per dieci anni. **Il diario, invece, non è mai congelato.** Viene ricalcolato dalle misure. Un viaggio che arriva in ritardo va al suo posto, nel mese giusto e con il consumo giusto. L'importazione del primo export di XPENG ha così aggiunto 75 viaggi in un colpo solo.

## Il freddo

![Consumi secondo la temperatura: 20,5 kWh/100 km sotto 5 °C, 15,2 sopra 20 °C](/images/xpeng-teslamate/temperature-it.png)

Sotto i 5 °C la mia G6 consuma **un terzo in più** che tra 15 e 20 °C. Sono i piccoli viaggi di tutti i giorni, riscaldamento compreso.

La prima versione di questo grafico era sbagliata. Mescolava tutti i viaggi, e la fascia da 10 a 15 °C saliva a 18,5 invece di 16,2. Il meteo non c'entrava: qualche lungo viaggio in autostrada era capitato in quei giorni. Ho quindi tenuto solo i viaggi sotto i 70 km/h di media. Una media può essere esatta e raccontare sciocchezze.

Due riserve: la temperatura è quella di casa mia, non della strada, e le due barre a destra contano solo 17 viaggi. Da rifare in primavera.

## La velocità

L'export di XPENG dà una riga al secondo. Si può quindi fare la domanda in un altro modo: in questo preciso istante, a questa velocità, quanto consuma?

![Consumi secondo la velocità: circa da 16 a 18 kWh/100 km tra 30 e 100 km/h, 25,9 tra 120 e 130](/images/xpeng-teslamate/speed-it.png)

Ci si immagina una curva che sale con la velocità. **Da 30 a 100 km/h è quasi piatta.** Poi vince l'aria: 21,4 già dai 100 km/h, 25,9 tra 120 e 130. E sotto i 30 km/h consuma più che a 90. Il riscaldamento gira lo stesso, ma si fa meno strada.

Con gli 86 kWh che misuro nella batteria, farebbe circa 330 km di autostrada a dicembre, dal 100 allo 0 %, e più di 500 su strada normale. Nessuno guida dal 100 allo 0 %, ma la differenza è utile prima di partire.

Altra sorpresa, la frenata. In quel mese il recupero ha restituito 4 kWh ogni 100 km. Senza, ne avrei consumati 24 invece di 20.

## Le ricariche rapide

![Potenza di cinque ricariche rapide secondo il livello della batteria: la migliore arriva a 204 kW e passa dal 10 all'80 % in 24 minuti](/images/xpeng-teslamate/charge-it.png)

In un mese, cinque vere ricariche rapide, sempre con la batteria fredda, tra 7 e 11 °C all'inizio. La migliore è salita a **204 kW, e dal 10 all'80 % in 24 minuti**.

Due cose da ricordare:

*   **La colonnina conta quanto l'auto.** Le linee quasi piatte, verso 95 e 140 kW, sembrano il limite della colonnina. Dal 20 all'80 %, la stessa auto ha impiegato 19 minuti su una e 34 su un'altra.
*   **Dopo l'80 % non ne vale più la pena.** Qualunque sia la colonnina, la potenza scende verso 80 kW, poi verso 60.

L'export ha anche corretto il mio diario. Gli mancavano delle ricariche fatte lontano da casa, perché la chiavetta non aveva visto tutto.

## Il costo

A casa, 100 km mi costano circa **3 € nelle ore a tariffa ridotta**, e 3,50 € al prezzo medio che ho pagato davvero. Le perdite di ricarica sono comprese: circa il 95 % di quello che la wallbox eroga arriva nella batteria.

Manca metà della storia. Le mie 14 ricariche fatte altrove sono nel diario, ma senza il prezzo: nessuna delle mie fonti lo conosce, bisogna inserirlo a mano. Finché non è fatto, non ho un costo globale, e preferisco dirlo piuttosto che inventarne uno.

## La batteria

È la grande domanda con un'elettrica. Dopo 35.000 km:

| Misura | Valore |
|---|---:|
| Salute indicata dall'auto | 99 % |
| Capacità che calcolo, su 16 ricariche | 86,3 kWh su 87,2 |
| Perdita da ferma | 0,65 % al giorno |

Le prime due righe vengono da due calcoli diversi e dicono la stessa cosa. È rassicurante, ma è un po' presto per concludere. Geotab, su migliaia di auto, misura una perdita media del [2,3 % all'anno](https://www.geotab.com/press-release/ev-battery-health-degradation-fast-charging-study/). Quello che conterà è la stessa misura tra tre anni.

## La mia guida, senza voto

![La scheda Guida: 92 % del tempo con dolcezza, e ogni secondo di guida posto secondo l'accelerazione, la frenata e le curve](/images/xpeng-teslamate/ha-driving.png)

*«Accélère» vuol dire accelera, «ralentit» rallenta, «virage» curva.*

Questa è un po' un gadget, e lo ammetto. Ogni secondo di guida è posto su un bersaglio: verso l'alto accelero, verso il basso rallento, ai lati curvo. Più è scuro, più tempo ci passo.

Verdetto: 92 % del tempo con dolcezza, e **93 % dei rallentamenti senza toccare il pedale del freno**. Nessun punteggio, nessuna medaglia: solo misure.

## La mappa

![Una mappa dimostrativa con un percorso inventato tra Nantes e Quimper](/images/xpeng-teslamate/ha-map.png)

*La mappa è quella vera, il percorso è inventato.*

Con la posizione letta dal cloud, ogni viaggio si disegna su una mappa, e un diario di distanze diventa un diario di viaggi. I miei non li mostro. Sfocarli non basterebbe: anche da lontano, basta vedere dove si incontrano tutte le linee.

## Quando l'auto avvisa

Una dashboard bisogna ricordarsi di aprirla. Un avviso arriva da solo:

*   uno pneumatico sotto la pressione consigliata, misurato **a freddo**, perché uno pneumatico caldo sembra sempre ben gonfio;
*   l'auto rimasta aperta;
*   una ricarica che si è fermata prima della fine;
*   la sera, un promemoria per collegarla se il livello è basso.

## Cosa dicono di me questi dati

In qualche settimana di misure si sa a che ora parto, quando la casa è vuota, dove vado spesso e come freno. Un ladro, un assicuratore o un datore di lavoro saprebbe cosa farne.

Ho scelto di tenerli a casa mia. Ma **ce li ha anche XPENG**: l'export lo dimostra, esce dai loro server, con 30 giorni di ogni pressione sul pedale. Gli altri costruttori probabilmente non sono diversi. Chiedere il proprio export è anche un modo per vedere quello che si cede. E l'auto invia anche dati molto più pesanti: ho chiesto a XPENG cosa fossero, e racconto la loro risposta venerdì.

## Cosa non so ancora

*   **Un'estate completa.** Le mie misure sono soprattutto d'autunno e d'inverno.
*   **Il vero costo globale**, con le colonnine pubbliche.
*   **Le altre XPENG.** Tutto viene da una sola G6.

La mia dashboard Home Assistant è troppo legata a casa mia per essere pubblicata così com'è. Ma le tre dashboard Grafana incluse in [xpeng-bridge](https://mmornati.github.io/xpeng-bridge/) danno l'essenziale, i viaggi, le ricariche e l'auto, a partire dal solo export ufficiale.

E se doveste tenere una cosa sola: passare da 120 a 100 km/h vuol dire un kWh su sei in meno, senza regolare niente.

## Com'è stato fatto

Le schede, il diario e gli avvisi sono stati scritti con Claude Code, come xpeng-bridge. I grafici di questo articolo sono stati calcolati a parte, sul file di XPENG. Per le schermate, le vere schede sono state mostrate con una copia del diario svuotata di tutti i suoi luoghi.
