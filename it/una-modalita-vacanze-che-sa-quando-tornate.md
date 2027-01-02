---
title: "Una modalità vacanze che sa quando tornate: casa calda all'arrivo, non tre giorni dopo"
url: https://blog.mornati.net/it/una-modalita-vacanze-che-sa-quando-tornate/
author: Marco Mornati
date: 2026-12-13
language: it
description: "La mia vecchia modalità vacanze abbassava le camere alla partenza e rimetteva tutto al nostro arrivo, e non toccava mai il riscaldamento a pavimento, troppo lento per essere riacceso. La nuova legge un rientro previsto da un calendario, calcola quando deve ripartire ogni sistema, e fa trovare pavimento, camere e acqua calda pronti all'arrivo. Le regole, le trappole (un rientro anticipato, un viaggio prolungato, un calendario dimenticato) e una ricetta da dare al vostro assistente IA."
tags: ["home-assistant","heating","heat-pump","underfloor-heating","water-heater","calendar","automation","ai","prompt"]
translations:
  en: https://blog.mornati.net/a-holiday-mode-that-knows-when-you-come-back.md
  fr: https://blog.mornati.net/fr/un-mode-vacances-qui-sait-quand-vous-rentrez.md
---

# Una modalità vacanze che sa quando tornate: casa calda all'arrivo, non tre giorni dopo

Quattro anni fa ho scritto un [semplice script di simulazione di presenza](https://blog.mornati.net/it/simulazione-di-presenza-con-home-assistant/), e qualche giorno dopo un modo di [comandare le automazioni da un calendario Google](https://blog.mornati.net/it/comandare-le-automazioni-di-home-assistant-con-google-calendar/). La casa aveva una modalità vacanze: alla partenza le camere andavano in eco, i boiler si fermavano, le luci facevano finta. Al rientro tutto tornava normale. E il piano terra non veniva mai abbassato.

**Al rientro**, e **mai abbassato**: erano questi i due problemi.

## Un pavimento è lento

Il piano terra è scaldato da un pavimento radiante su una pompa di calore. È comodo, ed è lentissimo. La cronologia di un viaggio dello scorso inverno lo dice: **circa 0,1 °C all'ora**. Passare da 17 a 19,8 °C ha richiesto una trentina di ore.

Le camere al piano di sopra hanno valvole termostatiche, e guadagnano da 0,8 a 1,8 °C all'ora. I boiler hanno bisogno di una notte in fascia ridotta.

Quindi abbassare il pavimento e riportarlo "alla normalità quando entriamo" vorrebbe dire un piano terra freddo per un giorno e mezzo. Non abbassarlo mai, come faceva la casa, butta via il risparmio di ogni viaggio lungo. E camere e acqua calda ripartivano solo quando eravamo già lì.

Quello che mancava non era una regola migliore. Era **una data: il rientro previsto**.

## Il rientro viene da un calendario

Adesso c'è un calendario dedicato in Home Assistant, "vacanze casa". Qualsiasi evento lì dentro vuol dire che la famiglia è via, senza parole chiave. L'inizio dell'evento è la partenza, la fine è il rientro previsto.

*   L'inizio dell'evento attiva la modalità vacanze. La fine la disattiva, ma solo se l'aveva attivata il calendario, o se il rientro previsto è passato. Una modalità vacanze disattivata a mano non viene mai combattuta.
*   Ogni ora, durante il viaggio, l'evento in corso viene riletto. **Se restiamo due giorni in più, sposto l'evento dal telefono**, e la casa sposta con lui ogni orario di riaccensione, e mi dice quelli nuovi.
*   La modalità vacanze si può sempre attivare a mano. La partenza è allora adesso, e il rientro quello impostato sulla dashboard. Nessun rientro vuol dire che non riparte niente finché la modalità non viene disattivata, e la notifica lo dice.

## Tre sistemi, tre anticipi

**Il pavimento ha un anticipo calcolato.** Un 24 ore fisso lo lascerebbe indietro di uno o due gradi dopo un viaggio lungo; un 72 ore fisso sprecherebbe il risparmio di uno corto. Quindi:

> anticipo = (temperatura abituale − temperatura attuale del pavimento) / 0,1 °C all'ora + 6 ore di margine, tra 24 e 72 ore

La temperatura abituale è la mediana dei giorni normali (le vacanze e il giorno dopo sono esclusi), oppure quella salvata alla partenza. Se la temperatura attuale non è un numero, si usa l'anticipo massimo: nel dubbio vince il comfort. Con 20 °C abituali, un pavimento a 18 °C e un rientro domenica alle 18, il pavimento torna a 20 °C sabato alle 16.

Una volta ripartito, l'anticipo viene congelato. Senza questo, il pavimento che si scalda accorcerebbe il proprio anticipo, e verrebbe riabbassato a metà ripartenza.

E **un viaggio sotto le 72 ore non abbassa affatto il pavimento**: non avrebbe il tempo di raffreddarsi e di essere riscaldato con un qualche risparmio.

**Le camere ripartono 6 ore prima del rientro.** Le loro valvole sono abbastanza veloci.

**I boiler ripartono nell'ultima notte in fascia ridotta che finisce prima del rientro**, così l'acqua è calda all'arrivo, al prezzo notturno. Un rientro alle 5 usa la notte prima.

![Dall'evento del calendario a una casa calda. L'animazione parte da sola; aprite il player per andare un passo alla volta.](https://blog.mornati.net/it/una-modalita-vacanze-che-sa-quando-tornate/holiday-mode-flow.svg)

## Le trappole

**Un rientro anticipato.** Quando tutte e quattro le persone sono via da 30 minuti, la casa è "vista vuota". Da lì in poi, uno qualsiasi di noi a casa da 10 minuti chiude la modalità vacanze, qualunque cosa dica il calendario. Prima che la casa sia stata vista vuota (l'evento è iniziato, stiamo ancora facendo le valigie), niente la chiude. Alcuni telefoni sono tracciati via WiFi e vanno e vengono, da qui i ritardi; una presenza sconosciuta non viene mai contata come assente.

**Un viaggio prolungato di giorni.** La ripartenza del pavimento è una decisione, e resta valida se il rientro si sposta di qualche ora. Se il rientro si allontana di più dell'anticipo massimo, è una nuova decisione: il pavimento viene riabbassato e si calcola un nuovo orario di ripartenza.

**Qualcuno cambia una temperatura a mano.** Quando il pavimento riparte, torna alla temperatura abituale solo se la sua impostazione è ancora quella delle vacanze. Se qualcuno l'ha cambiata (dal telefono, per esempio), non viene toccata e una notifica lo dice.

**Ci dimentichiamo il calendario.** Se siamo via tutti e quattro da 24 ore, la modalità vacanze è spenta e non c'è nessun evento in corso, ricevo una notifica con un pulsante: "attiva la modalità vacanze". Una volta per assenza.

**L'estate.** Se la zona della pompa di calore non è in riscaldamento, non si abbassa niente. Se non è disponibile al momento di abbassarla, un avviso lo dice.

## Riprodotta su un anno di assenze

Per verificare le regole, le ho riprodotte sulle assenze vere degli ultimi dodici mesi. Due fonti dicono quando la casa era vuota. Il flag vacanze che attivavo a mano, conservato nel mio VictoriaMetrics: è quello che la casa *credeva*. E il contatore dell'acqua: **una casa in cui nessuno usa un solo litro per ore è una casa vuota**, quindi l'ultimo litro prima del buco è la partenza e il primo dopo è il rientro, con la precisione di un'ora. È quello che è successo davvero.

Riscaldamento considerato acceso fino ad aprile, spento da maggio. Le ultime due righe sono simulate, per i viaggi di due e tre giorni che il pavimento rende interessanti:

| Assenza | Flag messo a mano | Via, secondo il contatore dell'acqua | Durata | Pavimento | Camere | Boiler |
|---|---|---|---|---|---|---|
| Natale 2025 | ven 19 dic 18:46 → ven 26 dic 7:58 | ven 19 dic 20:00 → ven 26 dic 13:00 | 161 h | abbassato; trovato a 17 °C, anticipo 36 h, ripartito gio 25 dic all'1:00 | ven 26, 7:00 | notte tra 25 e 26 |
| Febbraio 2026 | lun 23 feb 21:00 → sab 28 feb 8:11 | lun 23 feb 16:00 → sab 28 feb 11:00 | 115 h | abbassato; anticipo 26 h, ripartito ven 27 alle 9:00 | sab 28, 5:00 | notte tra 27 e 28 |
| Weekend di aprile | ven 17 apr 5:13 → *rimasto acceso* | ven 17 apr 12:00 → lun 20 apr 11:00 | 71 h | **non abbassato**: un'ora sotto le 72 h | lun 20, 5:00 | notte tra 19 e 20 |
| Aprile, 3 giorni | *ancora acceso* → ven 24 apr 0:30 | mar 21 apr 16:00 → sab 25 apr 9:00 | 89 h | abbassato; anticipo 26 h, ripartito ven 24 alle 7:00 | sab 25, 3:00 | notte tra 24 e 25 |
| Maggio | gio 14 mag 9:23 → sab 16 mag 18:31 | 15 e 16 mag senza un litro | 57 h | riscaldamento spento: intatto | riscaldamento spento | notte tra 15 e 16 |
| Luglio | sab 11 lug 12:53 → mar 14 lug 10:29 | 12 e 13 lug senza un litro | 70 h | riscaldamento spento: intatto | riscaldamento spento | notte tra 13 e 14 |
| Luglio, weekend | ven 24 lug 13:18 → dom 26 lug 12:13 | 25 lug senza un litro | 47 h | riscaldamento spento: intatto | riscaldamento spento | notte tra 25 e 26 |
| Agosto, 2 settimane | sab 1 ago 9:44 → gio 13 ago 19:04 | sab 1 ago 10:00 → ven 14 ago 21:00 | 323 h | riscaldamento spento: intatto | riscaldamento spento | notte tra 13 e 14 |
| Agosto, 4 giorni | dom 23 ago 7:39 → gio 27 ago 11:01 | dom 23 ago 8:00 → ven 28 ago 18:00 | 130 h | riscaldamento spento: intatto | riscaldamento spento | notte tra 27 e 28 |
| *Simulato: un weekend* | | *ven 18:00 → dom 18:00* | *48 h* | *non abbassato* | *dom, 12:00* | *notte tra sab e dom* |
| *Simulato: 3 giorni* | | *ven 18:00 → lun 18:00* | *72 h* | *abbassato; si raffredda appena, anticipo 24 h (il minimo), ripartito dom alle 18:00* | *lun, 12:00* | *notte tra dom e lun* |

**Il flag e il contatore vanno raramente d'accordo, ed è tutto il senso di questo articolo.** A febbraio il flag è stato acceso cinque ore dopo la partenza, dalla strada. Ad agosto è stato spento la sera prima del nostro arrivo, e il 27 agosto più di un giorno in anticipo. Ad aprile un solo flag ha coperto un'intera settimana, mentre il contatore mostra qualcuno a casa il 20 e il 21 aprile tra due viaggi. Un flag messo a mano fa ripartire tutto nel momento in cui lo tocchi, raramente in quello giusto. Un rientro scritto in un calendario, e un rientro anticipato rilevato dalla casa, correggono esattamente questi tre errori.

**Natale è l'unico con un pavimento misurato.** Era a 17 °C, quindi l'anticipo vale (20 − 17) / 0,1 + 6 = 36 ore. La cronologia di quel viaggio mostra che il pavimento ha impiegato circa 30 ore per risalire da 17 a 19,8 °C: ripartito 36 ore prima, sarebbe stato a 20 °C qualche ora prima che aprissimo la porta. È il margine che fa il suo lavoro.

**Il weekend di aprile è un'ora sotto la linea.** 71 ore: il pavimento resta com'è. Abbassarlo avrebbe voluto dire circa 45 ore a 18 °C per un pavimento che si starebbe ancora raffreddando al momento della ripartenza, e 26 ore di riscaldamento per tornare. Con un pavimento radiante, i viaggi corti non fanno risparmiare quasi niente, ed è per questo che esiste il minimo di 72 ore.

**I tre giorni simulati mostrano l'altro lato.** A 72 ore il pavimento viene abbassato, ma si raffredda così lentamente che è ancora vicino ai 19 °C al momento del calcolo: si applica il minimo di 24 ore, e la casa risparmia circa due giorni di riscaldamento a pavimento. È da qualche parte tra due e tre giorni che abbassare un pavimento comincia a valerne la pena. Il vostro metterà quella linea altrove: misuratelo.

I casi simulati, Natale, e un viaggio di 72 ore con la sonda di temperatura guasta (l'anticipo massimo di 72 ore si mangia allora tutto il viaggio, e il pavimento non viene toccato) sono entrati nel replay del package, che ora conta 155 verifiche. Copre anche quello che quest'anno non ha fornito: un rientro spostato dal telefono, una temperatura cambiata a mano, un riavvio a metà ripartenza, e un calendario dimenticato.

## La ricetta per il vostro assistente

Il vostro riscaldamento, il vostro pavimento (se ce l'avete) e i vostri boiler non sono i miei. Quello che viaggia è l'idea: dare alla casa la data del rientro, e lasciare che ogni sistema torni indietro nel tempo da lì alla propria velocità. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant.

**Una ricetta per il tuo assistente IA**

Il mio codice a casa tua non funzionerebbe: dispositivi diversi, sensori diversi. Dai invece questa ricetta al tuo assistente IA. Descrive l'intenzione, le regole, le protezioni e alcuni casi di test presi dai miei dati, e gli chiede di partire dal tuo impianto.

~~~~~text
RICETTA: una modalità vacanze che fa trovare la casa pronta al rientro previsto (Home Assistant)
Fonte: https://blog.mornati.net/it/una-modalita-vacanze-che-sa-quando-tornate/

Mi aiuterai a costruirla nel MIO Home Assistant. Non copiare gli anticipi di qualcun altro: misura il mio riscaldamento.

PRIMA DI SCRIVERE QUALSIASI COSA
1. Trova la mia modalità vacanze o assenza attuale (un helper, un gruppo di presenza, niente) ed elenca ogni automazione che la legge.
2. Elenca i sistemi da abbassare durante l'assenza e da far ripartire prima del rientro: zone di riscaldamento (e il loro tipo: pavimento radiante, radiatori con valvole termostatiche, zona della pompa di calore, elettrico), boiler, altro.
3. Per ogni zona di riscaldamento, misura la velocità di risalita in °C all'ora dalla mia cronologia: trova un periodo passato in cui è stata abbassata e poi rialzata, e mostrami la curva. Se non c'è, dimmelo, e chiedimi di fare una prova.
4. Trova come Home Assistant conosce la mia fascia ridotta e la mia presenza (persone, tracker, e quali vanno e vengono).
5. Fammi le domande utili, poi aspetta le mie risposte: le temperature di vacanza, il viaggio più corto per cui vale la pena abbassare la zona più lenta, quante persone contano come "la famiglia", come voglio essere avvisato.
Se non hai accesso al mio Home Assistant, chiedimi queste informazioni invece di supporle.

COSA VOGLIO
A. Un calendario locale dedicato ai viaggi. Qualsiasi evento = la famiglia è via. Inizio dell'evento = partenza, fine = rientro previsto. Eventi con orario (la fine di un evento "tutto il giorno" è mezzanotte).
B. L'inizio dell'evento attiva la modalità vacanze; la fine la disattiva solo se l'aveva attivata il calendario o se il rientro previsto è passato. Ogni ora durante il viaggio, rileggi l'evento in corso: se l'ho spostato dal telefono, aggiorna il rientro e dammi i nuovi orari di ripartenza.
C. Attivare la modalità vacanze a mano mette la partenza ad adesso; il rientro viene da un helper di data sulla dashboard. Nessun rientro valido = non riparte niente finché la modalità non viene disattivata (e la notifica lo dice).
D. Un sensore binario per sistema, "ancora abbassato", che le automazioni esistenti leggono al posto della modalità vacanze stessa.
E. Zona più lenta (per esempio un pavimento radiante): anticipo = (temperatura abituale - temperatura attuale) / velocità misurata + margine, limitato tra un minimo e un massimo (da me: 0,1 °C/h, 6 h di margine, 24-72 h). Se la temperatura non è un numero, usa il massimo (vince il comfort). Congela l'anticipo una volta fatta la ripartenza. Un viaggio più corto di una durata minima (da me: 72 h) non abbassa affatto questa zona.
F. Zone veloci (radiatori con valvole termostatiche): ripartenza un numero fisso di ore prima del rientro (da me: 6 h).
G. Boiler: ripartenza nell'ultima notte in fascia ridotta che finisce prima del rientro.
H. Alla ripartenza di una zona, rimetti la temperatura abituale solo se quella attuale è ancora quella delle vacanze; se qualcuno l'ha cambiata, non toccarla e dillo.
I. Rientro anticipato: quando tutti sono via da 30 minuti ("casa vista vuota"), chiunque a casa da 10 minuti chiude la modalità vacanze. Prima di "vista vuota", niente la chiude.
J. Calendario dimenticato: tutti via da 24 ore, nessuna modalità vacanze, nessun evento -> una notifica con un pulsante per attivarla, una volta per assenza.

PROTEZIONI (non negoziabili)
- Ogni data e ogni decisione che deve sopravvivere a un riavvio vive in helper.
- Una presenza sconosciuta o non disponibile non viene mai contata come "via".
- Un viaggio prolungato di più dell'anticipo massimo è una nuova decisione (riabbassare, ricalcolare); uno spostamento di qualche ora mantiene la ripartenza.
- Nel dubbio (valore mancante, nessuna temperatura abituale), scegli il comfort, non il risparmio.
- Non annunciare partenze o rientri da nessuna parte in pubblico, e tieni le notifiche sui miei telefoni.

CASI DI TEST (fatti reali, dicembre 2026)
1. 20 °C abituali, pavimento a 18 °C, rientro domenica alle 18, 0,1 °C/h, margine 6 h -> pavimento riportato a 20 °C sabato alle 16 (anticipo di 26 h).
2. Temperatura del pavimento non disponibile -> anticipo di 72 h.
3. Un viaggio di 48 ore -> il pavimento non viene abbassato; camere e boiler sì.
4. Rientro spostato da domenica a martedì dal telefono, durante il viaggio -> nuovi orari di ripartenza calcolati e notificati.
5. Rientro spostato di 3 ore dopo la ripartenza del pavimento -> la ripartenza resta, il pavimento non viene riabbassato.
6. Temperatura del pavimento portata a 19 °C a mano durante il viaggio -> non toccata alla ripartenza, una notifica lo dice.
7. L'evento inizia alle 8, alle 8:30 sono ancora tutti a casa -> la modalità vacanze resta attiva; alle 10 sono tutti via da 30 minuti; alle 15 una persona è a casa da 10 minuti -> rientro anticipato, modalità vacanze disattivata, riparte tutto.
8. Rientro alle 5 -> i boiler usano la notte in fascia ridotta prima, non quella che finisce dopo il rientro.

METODO
Mostrami prima le velocità di risalita che hai misurato e le tue domande. Poi scrivi il package con le mie entità e spiega ogni anticipo. Riproducilo su un viaggio finto (partenza, rientro modificato, rientro anticipato) prima di contarci, e registra la temperatura del pavimento e ogni decisione per poter verificare il primo rientro vero.
~~~~~


Due consigli. Misurate prima il vostro sistema più lento: la sua velocità di risalita decide tutto. E mettete il viaggio in un calendario che potete modificare dal telefono: la data di rientro che si sposta è il caso normale, non l'eccezione.

## Come è stato fatto

Il package è stato scritto in una sessione di Claude Code sul repository della mia configurazione di Home Assistant, che ha usato la cronologia del pavimento di un viaggio dello scorso inverno per ricavare gli 0,1 °C all'ora, poi ha scritto la gestione del calendario, i tre anticipi, le trappole e il replay da 155 verifiche. È arrivato a casa attraverso la [pipeline Git dell'articolo di ieri](https://blog.mornati.net/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/). La mia parte è stata rispondere alle sue domande su come viaggiamo. E tenere le nostre prossime date di viaggio lontane da questo blog: quelle passate non rischiano niente.
