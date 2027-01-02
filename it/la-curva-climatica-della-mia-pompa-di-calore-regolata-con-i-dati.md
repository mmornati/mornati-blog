---
title: "La curva climatica della mia pompa di calore, regolata con i dati"
url: https://blog.mornati.net/it/la-curva-climatica-della-mia-pompa-di-calore-regolata-con-i-dati/
author: Marco Mornati
date: 2026-11-28
language: it
description: "Tre settimane dopo aver rimesso a posto i circuiti della mia pompa di calore, la casa finalmente scalda come si deve. Restava da trovare la temperatura dell'acqua giusta. Come funziona una curva climatica, quali segnali di Home Assistant dicono che l'acqua è troppo calda, cosa abbiamo cambiato (e cosa ha dato), e perché ho scelto di non scendere oltre. Primo articolo di una serie di tre."
tags: ["home-assistant","hitachi","heat-pump","csnet","underfloor-heating","claude","energy"]
translations:
  en: https://blog.mornati.net/my-heat-pump-heating-curve-tuned-with-data.md
  fr: https://blog.mornati.net/fr/la-loi-deau-de-ma-pompe-a-chaleur-reglee-avec-les-donnees.md
---

# La curva climatica della mia pompa di calore, regolata con i dati

Tre settimane fa ho raccontato come [abbiamo scoperto, con Claude, che i due circuiti della mia pompa di calore erano invertiti da cinque anni](https://blog.mornati.net/it/cinque-anni-di-circuiti-invertiti-la-mia-pompa-di-calore-rivista-con-claude/). Il riscaldamento a pavimento del piano terra era comandato dal termostato del piano di sopra, i radiatori ricevevano acqua a 25 °C, e la valvola miscelatrice che "non funzionava in automatico" obbediva al circuito sbagliato. Una volta rimessa a posto la configurazione, la casa ha finalmente scaldato come doveva.

Ma rimettere a posto i circuiti era solo il primo passo. Con una pompa di calore ogni grado d'acqua in più si paga in rendimento, e ora che avevo dati puliti volevo sapere **qual era la temperatura dell'acqua appena sufficiente**. È l'argomento di questa piccola serie:

1.  **La curva climatica, regolata con i dati** (questo articolo): come funziona una curva climatica, quali segnali dicono che l'acqua è troppo calda, cosa abbiamo cambiato.
2.  **Una valvola per stanza, e una pompa di calore che ascolta solo la richiesta**: le automazioni Home Assistant che regolano ogni camera del piano di sopra e comandano la pompa di calore, con il numero di movimenti delle valvole e quanto costa in batterie.
3.  **Il bilancio dell'inverno**: comfort e consumi su tutta la stagione, confrontati con l'inverno scorso. Questo articolo dà già un primo confronto con l'inverno scorso.

## La curva climatica, in due minuti

Una pompa di calore non produce calore: lo **sposta** dall'aria esterna all'acqua del riscaldamento. Più la differenza tra le due è grande, più lavora per ogni kWh di calore. Per questo si cerca sempre l'acqua più fredda possibile: l'ordine di grandezza citato spesso è **dal 2 al 3% di rendimento (COP) guadagnato per ogni grado d'acqua in meno**.

Però una casa perde più calore quando fuori fa freddo. La **curva climatica** (*OTC* per Hitachi) fa da collegamento: dà la temperatura dell'acqua da produrre in funzione della temperatura esterna. Se fa mite, l'acqua può essere tiepida; se gela, serve acqua più calda.

Sulla mia Yutaki ogni circuito ha la sua curva, che esiste in due forme:

*   **per punti**: due punti (per esempio "acqua a 50 °C quando fuori ci sono −10 °C" e "acqua a 21 °C quando ci sono +20 °C"), una retta tra i due, e un tratto piatto oltre;
*   **per curva**: una retta che parte da 20 °C d'acqua con 20 °C fuori e sale di una **pendenza** (da 0,2 a 2,2) per ogni grado esterno in meno. Con una pendenza di 0,6 si chiede acqua a 32 °C quando fuori ci sono 0 °C.

Entrambe si possono spostare in blocco (*offset*), e la pompa di calore aggiunge una **compensazione ambiente**: quando la stanza del termostato è sotto il set point, spinge l'acqua un po' più in alto. Abbiamo misurato l'effetto il 17 nov.: **circa 2 °C d'acqua in più per ogni grado di set point** (set point 17-18 °C → acqua a 32-33 °C, 19 °C → 36 °C, 20 °C → 37 °C).

Un ultimo punto cambia tutto in una casa con due circuiti: **c'è un solo compressore**. La pompa di calore produce l'acqua per il circuito che chiede la temperatura più alta, e il pavimento (C2) poi raffredda la sua miscelandola con il ritorno, grazie alla valvola a tre vie. A casa mia sono quindi i **radiatori del piano di sopra (C1) a fissare la temperatura dell'acqua di tutta la casa**. Il pavimento, invece, ha bisogno solo di circa 31 °C con 0 °C fuori. Ogni grado in più chiesto dai radiatori è un grado che la pompa di calore produce per niente.

![Le curve climatiche dei miei due circuiti: la curva dei radiatori prima del 14 nov. (60 °C a −10 °C), quella dopo (50 °C a −10 °C), la curva del pavimento (pendenza 0,6), e i set point reali dell'acqua dal 22 al 27 nov., che cadono sulla nuova curva dei radiatori](https://res.cloudinary.com/blog-mornati-net/image/upload/v1795860221/blog/blog/heat-pump-heating-curve/heating-curves-it.webp.webp)

I punti verdi sono i set point reali dell'acqua della pompa di calore, in media giornaliera, durante l'ondata di freddo di fine novembre: seguono la curva dei radiatori quasi al grado. È proprio lei a comandare.

Un dettaglio pratico: CSNet dice che *tipo* di curva usa ogni circuito, ma non i suoi valori. Dalla versione 2.14 dell'[integrazione CSNet](https://github.com/mmornati/home-assistant-csnet-home) si possono ricopiare i valori del comando nelle opzioni, e Home Assistant mostra allora, per ogni circuito, la temperatura dell'acqua che la curva chiede in quel momento. È questo che permette di vedere su un grafico se la pompa di calore segue la sua curva o se qualcos'altro la spinge.

## I segnali che dicono che l'acqua è troppo calda

Nessuno ti dice "la tua curva climatica è troppo alta". Ma una casa ben strumentata lo mostra in diversi modi, ed è incrociando questi segnali che siamo andati avanti.

**1. Il tempo di apertura delle valvole.** Dall'11 nov. ogni radiatore del piano di sopra ha una valvola connessa che regola sul sensore della sua stanza (i dettagli nel prossimo articolo). Se le stanze tengono il set point mentre le valvole sono chiuse quasi sempre, vuol dire che ogni minuto di apertura porta molto calore: l'acqua è più calda del necessario. Dal 12 al 14 nov. le valvole delle camere erano aperte solo **dal 6 al 13% del tempo**.

**2. Riscaldamenti brevi che superano il set point.** Quando una valvola si apre, una camera guadagna mezzo grado in un quarto d'ora, poi continua a salire dopo la chiusura, perché il radiatore resta caldo. Risultato: un dente di sega di quasi un grado attorno al set point. Con acqua meno calda le aperture sono più lunghe e la temperatura più stabile.

**3. La velocità di riscaldamento di ogni stanza.** Home Assistant ora registra ogni episodio di riscaldamento (inizio, durata, temperatura all'inizio e alla fine, temperatura esterna) e ne ricava una velocità di riscaldamento mediana per stanza. Oggi: **2,4 °C/h per una camera, 1,3 °C/h per l'altra, 0,9 °C/h per la biblioteca**. La stanza più lenta è quella che fissa il limite inferiore: se l'acqua diventa troppo fredda, è lei che la mattina non arriverà più al set point.

**4. Il tempo di preriscaldamento al mattino.** Le camere passano dai 18 °C della notte ai 19 °C al risveglio. Con un preriscaldamento di 90 minuti ci arrivano in circa un'ora. C'è ancora margine.

**5. La differenza tra quello che chiede il pavimento e quello che produce la pompa di calore.** A fine novembre, con 0 °C fuori, la pompa di calore produceva acqua a 40 °C per un pavimento che ne chiedeva 31. Tutta la differenza era per i radiatori.

## Cosa abbiamo cambiato, in ordine

Quattro regolazioni in due settimane. Il grafico qui sotto le colloca rispetto alla temperatura esterna, al set point dell'acqua della pompa di calore e al suo COP di ogni giorno (calore prodotto diviso per l'elettricità misurata dal contatore della pompa di calore).

![Novembre 2026 giorno per giorno: temperatura esterna, set point dell'acqua della pompa di calore e COP del giorno, con le quattro regolazioni: circuiti rimessi a posto (11 nov.), curva dei radiatori da 60 a 50 °C (14 nov.), Home Assistant comanda la pompa di calore (16 nov.), margine da 1 a 0,5 °C (25 nov.)](https://res.cloudinary.com/blog-mornati-net/image/upload/v1795860225/blog/blog/heat-pump-heating-curve/november-timeline-it.webp.webp)

| Data | Regolazione | Perché |
|---|---|---|
| 11 nov. | Circolatore: velocità fissa 100% → regolazione ΔT | Portata troppo alta, differenza mandata/ritorno di 1-2 °C invece di 5. Il consumo da ferma è passato da circa 240 W a 130 W. |
| 11 nov. | Circuiti rimessi a posto | Vedi [l'articolo precedente](https://blog.mornati.net/it/cinque-anni-di-circuiti-invertiti-la-mia-pompa-di-calore-rivista-con-claude/). L'acqua sale di circa 12 °C a parità di temperatura esterna: i radiatori ricevono finalmente di che scaldare. |
| 14 nov. | Curva dei radiatori: **60 → 50 °C a −10 °C** (21 °C a +20 °C invariato) | Valvole aperte dal 6 al 13% del tempo, biblioteca a 21 °C con un set point di 19. |
| 16 nov. | Home Assistant comanda il set point CSNet del piano di sopra | Il termostato a muro chiedeva calore tutta la notte mentre tutte le valvole erano chiuse. |
| 25 nov. | Margine della pompa di calore: **1 → 0,5 °C** | Le valvole scaldavano 3-5 h al giorno, ma la pompa di calore restava in richiesta 15-17 h. |

L'11 novembre il set point dell'acqua sale di colpo: è il prezzo dei radiatori che finalmente scaldano. Il 14 la nuova curva lo fa riscendere di 4-5 °C. Dal 21 in poi è il freddo a farlo risalire, seguendo la nuova curva.

Quello che salta all'occhio sulla curva del COP è soprattutto la **temperatura esterna**: poco più di 3 con 9-10 °C fuori (17-20 novembre), intorno a 2,2 con 0 °C. Per isolare l'effetto della regolazione bisogna confrontare giorni alla stessa temperatura. Il 14 e il 22 novembre hanno avuto entrambi 2,2 °C di media fuori:

| | 14 nov. (curva a 60 °C) | 22 nov. (curva a 50 °C) |
|---|---|---|
| Set point medio dell'acqua | 38,6 °C | 37,7 °C |
| COP del giorno | 2,12 | 2,28 (+7,5%) |
| Elettricità della pompa di calore | 53,0 kWh | 46,0 kWh (−13%) |
| Piano di sopra (media) | 20,1 °C | 18,5 °C |
| Piano terra (media) | 19,3 °C | 19,5 °C |

Questa tabella va letta onestamente. La differenza di set point dell'acqua è più piccola di quanto farebbe pensare la curva (0,9 °C), perché il 14 Home Assistant non comandava ancora il set point del termostato e la compensazione ambiente entrava in gioco. E buona parte del 13% viene dal fatto che **il piano di sopra era surriscaldato il 14**: 20,1 °C di media, con la biblioteca a 21 °C. Il 22 il piano di sopra è al suo set point, con la notte a 18 °C. È proprio questo lo scopo: smettere di produrre calore che nessuno ha chiesto.

Per il margine del 25 novembre **non ho ancora un effetto misurabile**: il set point medio dell'acqua è passato da 40,3 °C il 24 a 39,7 °C il 25, poi 40,2 e 40,1 °C nei giorni seguenti, con un po' più di freddo fuori ogni giorno. A questo livello vince il rumore delle singole giornate. Vedremo su più settimane.

## E rispetto all'inverno scorso?

L'inverno scorso la casa funzionava ancora con i circuiti invertiti: la pompa di calore produceva l'acqua secondo la curva pensata per il pavimento, la valvola a tre vie era in manuale e il circolatore girava al 100% giorno e notte. Cosa hanno davvero cambiato tutte queste modifiche, rispetto a quella situazione?

**Prima, una trappola.** Il mio primo confronto diceva che l'inverno scorso la pompa di calore consumava **il doppio** a parità di temperatura esterna. Era sbagliato: il sensore "temperatura esterna media" che mi ero costruito in Home Assistant leggeva **da 3 a 5 °C in più** l'inverno scorso (8,9 °C di media a gennaio, quando la mia stazione Netatmo e la sonda Ecojoko, che concordano tra loro, dicevano da 3,4 a 4 °C). I giorni "miti" dell'inverno scorso erano in realtà giorni freddi. Tutto quello che segue usa la stazione Netatmo.

**La temperatura dell'acqua.** Home Assistant non ha registrato le temperature dell'acqua della pompa di calore l'inverno scorso (questi sensori esistono solo da giugno 2026). Ma ottobre e inizio novembre 2026, prima della correzione, avevano esattamente la stessa configurazione: l'acqua era a **24-28 °C** con 5-10 °C fuori. Oggi è a 30-34 °C con lo stesso tempo, e intorno ai 40 °C quando gela. L'acqua è quindi **da 6 a 10 °C più calda** di prima: è il prezzo di radiatori che finalmente scaldano.

**I consumi.** Il contatore della pompa di calore è lo stesso da ottobre 2024. A parità di temperatura esterna:

| Fuori | Inverno 2025-26 | Dal 15 nov. 2026 |
|---|---|---|
| da −2 a 0 °C | 69,2 kWh/g · casa a 18,5 / 20,0 °C | 62,0 kWh/g · 18,6 / 19,3 °C |
| da 0 a 2 °C | 58,0 kWh/g · 19,1 / 19,7 °C | 56,9 kWh/g · 18,7 / 19,4 °C |
| da 2 a 4 °C | 43,8 kWh/g · 19,9 / 20,8 °C | 39,3 kWh/g · 19,2 / 19,6 °C |
| da 6 a 8 °C | 31,4 kWh/g · 20,5 / 21,5 °C | 24,5 kWh/g · 19,2 / 19,7 °C |
| da 8 a 10 °C | 21,8 kWh/g · 20,0 / 20,9 °C | 16,4 kWh/g · 19,0 / 19,8 °C |

*(temperature: piano di sopra / piano terra, medie del giorno)*

Consumiamo dal 10 al 25% in meno con il tempo mite, e più o meno lo stesso quando gela. Ma la casa non è la stessa: l'inverno scorso era **da 0,5 a 1,5 °C più calda**, e il piano terra saliva a 21-21,5 °C appena faceva mite, perché il pavimento riceveva l'acqua senza alcuna regolazione. Per un confronto onesto bisogna rapportare i consumi alla differenza tra interno ed esterno:

![Elettricità della pompa di calore al giorno in base alla differenza tra interno ed esterno: i giorni dell'inverno 2025-26 formano una tendenza, i giorni di ottobre-novembre 2026 prima della correzione stanno un po' sotto, quelli dopo il 15 novembre ci stanno sopra](https://res.cloudinary.com/blog-mornati-net/image/upload/v1795860222/blog/blog/heat-pump-heating-curve/last-winter-it.webp.webp)

A parità di differenza, i giorni dal 15 novembre cadono **sulla tendenza dell'inverno scorso**: 501 kWh misurati in 13 giorni, contro 510 kWh previsti (−2%, ben dentro la dispersione da un giorno all'altro). Un po' meno con il tempo mite, un po' di più quando gela.

In altre parole: l'acqua è da 6 a 10 °C più calda, il che costa in rendimento, eppure la pompa di calore non consuma di più per grado di differenza. Quel costo in più è compensato da tutto il resto: il circolatore che modula, la pompa di calore che scalda il piano di sopra solo quando una stanza lo chiede, le notti a 18 °C, e la fine del surriscaldamento del piano terra. E la casa ora è **al suo set point in ogni stanza**, invece di 21 °C sotto e un piano di sopra che dipendeva dalla curva del pavimento. E ora che tutto il resto è a posto, ogni grado d'acqua in meno sarebbe un guadagno netto. Restava da capire se ne vale la pena.

**E il COP dell'inverno scorso?** CSNet conserva un contatore di calore mensile da ottobre 2025. Diviso per l'elettricità del contatore della pompa di calore, darebbe un COP da **3,2 a 3,6** l'inverno scorso, contro 2,7 a novembre 2026. Non mi fido: con il circolatore al 100% e una differenza mandata/ritorno di 1-2 °C, quel contatore sovrastimava nettamente il calore. Ha contato da 9 a 14 kWh di calore al giorno in piena estate, senza alcun bisogno di riscaldamento, e dall'1 al 10 novembre 2026 indicava da 64 a 113 kWh al giorno, dove il calcolo portata × differenza di temperatura ne dava da 30 a 72. Da quando il circolatore è in modalità ΔT, le due misure concordano a pochi punti percentuali su una settimana. Quindi la cattiva impostazione del circolatore non costava solo elettricità: **falsava anche la misura**. I COP di oggi (circa 2,2 a 0 °C, 3 a 10 °C) sono i primi numeri affidabili di questa pompa di calore.

## Conviene scendere ancora?

Il miglior indicatore resta il primo: quanto tempo scaldano le valvole ogni giorno?

![Ore al giorno in cui le valvole di ogni stanza scaldano, dal 13 al 27 nov.: da 2 a 5 ore per le camere fino al 21, poi da 4 a 6 ore quando gela; la biblioteca sale fino a 9 ore](https://res.cloudinary.com/blog-mornati-net/image/upload/v1795860227/blog/blog/heat-pump-heating-curve/valve-hours-it.webp.webp)

Anche nella settimana più fredda (circa 0 °C di media, −3 °C di notte), le valvole delle camere scaldano solo **dalle 4 alle 6 ore al giorno**. La biblioteca sale a 8-9 ore, ma è anche la stanza che si scalda più lentamente, e la sua valvola non si chiude mai del tutto (resta aperta al 10% perché l'acqua possa sempre circolare da qualche parte). In altre parole, i radiatori restano chiusi tre quarti del tempo mentre fuori gela. L'acqua a 40 °C è ancora più calda del necessario.

Quindi il margine c'è. Per chi vuole sfruttarlo, il metodo è semplice, invece di un unico grande salto:

1.  **Abbassare il punto freddo della curva dei radiatori di 2-3 °C alla volta** (50 → 47 °C a −10 °C, poi forse 45 °C), lasciando com'è il punto a +20 °C.
2.  **Aspettare almeno una settimana**, per avere sia giorni freddi sia giorni miti.
3.  **Tenere d'occhio tre numeri**: le ore di riscaldamento delle valvole (saliranno, è voluto), la camera più lenta al risveglio (deve arrivare a 19 °C entro i 90 minuti di preriscaldamento), e il COP a parità di temperatura esterna.
4.  **Fermarsi quando la stanza più lenta comincia a non farcela** nelle mattine di gelo, e risalire di un gradino.

Prima di farlo, ho voluto sapere quanto avrebbe reso. Passare da 50 a 47 °C significa 1 °C d'acqua in meno con 10 °C fuori, 2 °C con 0 °C e 2,5 °C con −5 °C. Con la regola del 2-3% di COP per grado, fa **dal 4 al 6% di consumi in meno**, soprattutto quando fa freddo. Su una stagione di riscaldamento di circa 5.500 kWh per questa pompa di calore, sono **da 200 a 300 kWh l'anno, cioè da 50 a 80 €**. È una stima, non una misura.

Dall'altra parte, cosa si perde: radiatori che scaldano il 10-15% più lentamente, un preriscaldamento del mattino un po' più lungo, e il rischio di una stanza fresca nelle mattine di gran freddo. Le stanze più esposte sono proprio le più lente: una delle camere (1,3 °C/h) e la biblioteca (0,9 °C/h), dove si trova il termostato della pompa di calore. Al piano terra non cambierebbe nulla: la pompa di calore produrrebbe comunque acqua più calda di quella che chiede il pavimento, e la valvola a tre vie si aprirebbe semplicemente un po' di più.

**Ho deciso di restare a 50 °C.** 80 € l'anno non sono pochi, ma una casa alla temperatura giusta al momento giusto conta di più per noi, soprattutto le mattine d'inverno. Oggi ogni stanza tiene il suo set point, anche con −3 °C, e a parità di differenza di temperatura la pompa di calore consuma quanto l'inverno scorso, ma per una casa finalmente equilibrata. Il grosso del lavoro era altrove: i circuiti, il circolatore, le valvole, il pilotaggio della pompa di calore. Quello che resta è ottimizzazione al margine, e preferisco tenerla in riserva.

Resta anche un difetto che la curva climatica da sola non correggerà: il compressore parte **2-3 volte all'ora** per cicli di 8-13 minuti. La pompa di calore (20 kW) è sovradimensionata per una casa che chiede in media 5-6 kW quando gela. Un'acqua meno calda allunga un po' i cicli, ma sarà un argomento a parte.

## Cosa mi porto a casa

Una curva climatica non si regola una volta per tutte seguendo la tabella dell'installatore. Quella dei miei radiatori (60 °C a −10 °C) c'era dall'installazione e nessuno l'aveva mai messa in discussione: con i circuiti invertiti, tanto, non serviva a niente.

Quello che è cambiato è avere **segnali che rispondono alla domanda**: valvole che dicono per quanto tempo scaldano, sensori che misurano la velocità di riscaldamento di ogni stanza, un contatore che dà il COP del giorno. Con questi, regolare la curva climatica non è più una questione di sensazioni ("stasera fa un po' fresco"), è un ciclo: si abbassa, si misura, si tiene o si torna indietro.

## Fare lo stesso a casa propria, con un assistente IA

I miei numeri sono specifici di casa mia: i miei radiatori, il mio riscaldamento a pavimento, una pompa di calore sovradimensionata e camere che ci piacciono a 19 °C. Copiare la mia curva servirebbe a poco, la tua non ha nessun motivo di fermarsi a 50 °C. Quello che si trasporta da una casa all'altra è la ricetta qui sotto: i segnali da cercare, l'ordine delle modifiche, i paracadute e i miei casi reali come test. Dalla al tuo assistente (Claude, ChatGPT, quello che usi di solito), meglio se collegato al tuo Home Assistant, e lascia che parta dal tuo storico e non dal mio.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: regolare la curva climatica di una pompa di calore con i dati registrati (Home Assistant)
Fonte: https://blog.mornati.net/it/la-curva-climatica-della-mia-pompa-di-calore-regolata-con-i-dati/

Aiutami a trovare la temperatura dell'acqua più bassa che tiene confortevole la MIA casa. È un metodo di regolazione, non un'automazione: tu leggi il mio storico e proponi, le impostazioni le cambio io sul comando della pompa di calore.

PRIMA DI PROPORRE QUALSIASI COSA
1. Trova nel mio Home Assistant, per ruolo: temperatura esterna, set point dell'acqua della pompa di calore, temperature di mandata e di ritorno, contatore elettrico, calore prodotto, temperatura e set point di ogni stanza, e ciò che dice quando ogni radiatore scalda (apertura della valvola, richiesta).
2. Leggi tutti i giorni di riscaldamento dello storico e dimmi cosa manca.
3. Fammi le tue domande, poi aspetta le mie risposte: la curva di ogni circuito come la mostra il comando, i miei set point di notte e del mattino, la durata del preriscaldamento.
Se non hai accesso al mio Home Assistant, chiedi a me invece di supporre.

IL PROBLEMA
Ogni grado d'acqua in più si paga in rendimento (si cita spesso dal 2 al 3% di COP per grado). La mia curva non è mai stata messa in discussione dall'installazione. Solo i dati possono mostrare che è troppo alta.

COSA VOGLIO
A. Prima l'analisi. I segni che l'acqua è troppo calda: valvole aperte per una piccola parte del tempo mentre le stanze tengono il set point, riscaldamenti brevi che lo superano, preriscaldamento del mattino finito in anticipo.
B. La velocità di riscaldamento mediana di ogni stanza. La più lenta fissa il limite inferiore.
C. Un COP giornaliero, confrontato solo tra giorni alla stessa temperatura esterna.
D. Poi l'ordine delle modifiche: prima ciò che non è la curva (portata del circolatore, pompa di calore in richiesta mentre nessuna stanza chiede), poi la curva.

VALORI DI PARTENZA (quelli dell'autore, da calibrare a casa mia)
- Passo: 2-3 °C in meno sul punto freddo della curva, punto mite invariato.
- Almeno una settimana tra due modifiche.
- Differenza mandata/ritorno: circa 5 °C. Con 1-2 °C la portata è troppo alta.
- La camera più lenta arriva al set point del mattino entro il preriscaldamento (90 minuti da lui).

PARACADUTE
- Una sola modifica alla volta.
- Tu non cambi nulla sulla pompa di calore: lo faccio io a mano, dopo aver fotografato i valori di prima.
- Controlla la sonda esterna con una seconda prima di confrontare due periodi.
- Non trarre conclusioni da un solo giorno.
- Se la stanza più lenta non ce la fa nelle mattine di gelo, risali di un gradino e fermati.

CASI DI TEST (fatti reali presi dall'articolo)
1. Valvole delle camere aperte dal 6 al 13% del tempo, una stanza a 21 °C con un set point di 19 -> acqua troppo calda: abbassare il punto freddo (il suo è passato da 60 a 50 °C).
2. Due giorni a 2,2 °C fuori, 53,0 poi 46,0 kWh, ma il piano di sopra a 20,1 poi a 18,5 °C -> parte del risparmio viene dalla fine del surriscaldamento, non dalla curva.
3. Set point medio dell'acqua di 40,3, 39,7, 40,2 poi 40,1 °C dopo una modifica -> nessun effetto misurabile per ora, aspettare più settimane.
4. Sonda esterna a 8,9 °C di media a gennaio quando altre due concordano su 3,4-4 °C -> scartarla e rifare il confronto.
5. Settimana intorno a 0 °C, valvole delle camere che scaldano dalle 4 alle 6 ore al giorno, set point tenuti -> c'è ancora margine: proporre un passo con il suo guadagno (dal 4 al 6% da lui) e il suo costo (radiatori il 10-15% più lenti).

METODO
Prima un piano breve e le tue domande. Poi l'analisi con i suoi numeri. Poi UNA SOLA modifica, con il numero che la giustifica, il guadagno atteso, cosa perdo, i tre numeri da tenere d'occhio (ore di riscaldamento delle valvole, stanza più lenta al risveglio, COP a parità di temperatura esterna) e il valore a cui tornare. Poi aspetta almeno una settimana prima di proporre la successiva.
~~~~~


## Come è stato fatto

Diverse sessioni di Claude Code con Opus 5.5, distribuite su due settimane, nel repository dell'integrazione CSNet e in quello della mia configurazione Home Assistant. Claude ha letto lo storico di Home Assistant (tramite OpenObserve, che riceve tutti gli eventi e le metriche di HA, e tramite una copia in sola lettura del database del recorder per le statistiche a lungo termine), ha calcolato i tempi di apertura delle valvole e i COP giornalieri, ha proposto ogni modifica con i numeri che la giustificavano, e ha scritto le automazioni e i sensori (velocità di riscaldamento, set point della pompa di calore, curva climatica nell'integrazione). Le regolazioni della pompa di calore vera e propria le ho fatte a mano sul comando, fotografando prima ogni schermata. Questo articolo è stato scritto in un'altra sessione, a partire da quei dati e dalle note di quelle sessioni; i grafici sono stati generati dagli stessi dati.
