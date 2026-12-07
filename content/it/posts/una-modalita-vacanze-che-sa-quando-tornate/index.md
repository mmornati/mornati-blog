---
title: "Una modalità vacanze che sa quando tornate: casa calda all'arrivo, non tre giorni dopo"
categories:
- smart-home
tags:
- home-assistant
- heating
- heat-pump
- underfloor-heating
- water-heater
- calendar
- automation
- ai
- prompt
date: '2026-12-13T07:00:00.000000+00:00'
draft: false
slug: una-modalita-vacanze-che-sa-quando-tornate
translationKey: holiday-mode-return
cover: cover.jpg
showHero: true
keyfigure: 'Pavimento: 0,1 °C all’ora. Camere: fino a 1,8 °C.'
description: "La mia vecchia modalità vacanze abbassava le camere alla partenza e rimetteva tutto al nostro arrivo, e non toccava mai il riscaldamento a pavimento, troppo lento per essere riacceso. La nuova legge un rientro previsto da un calendario, calcola quando deve ripartire ogni sistema, e fa trovare pavimento, camere e acqua calda pronti all'arrivo. Le regole, le trappole (un rientro anticipato, un viaggio prolungato, un calendario dimenticato) e una ricetta da dare al vostro assistente IA."
summary: "Partenza e rientro vengono da un evento di un calendario dedicato (modificabile dal telefono durante il viaggio). Tre sistemi, tre anticipi: il pavimento ha un anticipo calcolato, (temperatura abituale − temperatura attuale) / 0,1 °C/h + 6 h, tra 24 e 72 h; le camere ripartono 6 ore prima; i boiler usano l'ultima notte in fascia ridotta che finisce prima del rientro. Un viaggio sotto le 72 ore non abbassa affatto il pavimento. Rientro anticipato, viaggio prolungato, modifiche a mano rispettate, calendario dimenticato. 121 verifiche, e ancora nessun viaggio vero."
---

Quattro anni fa ho scritto un [semplice script di simulazione di presenza](/home-assistant-simple-presence-simulation-script/), e qualche giorno dopo un modo di [comandare le automazioni da un calendario Google](/home-assistant-control-automation-with-google-calendar/). La casa aveva una modalità vacanze: alla partenza le camere andavano in eco, i boiler si fermavano, le luci facevano finta. Al rientro tutto tornava normale. E il piano terra non veniva mai abbassato.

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

{{< dav file="holiday-mode-flow" caption="Dall'evento del calendario a una casa calda. L'animazione parte da sola; aprite il player per andare un passo alla volta." >}}

## Le trappole

**Un rientro anticipato.** Quando tutte e quattro le persone sono via da 30 minuti, la casa è "vista vuota". Da lì in poi, uno qualsiasi di noi a casa da 10 minuti chiude la modalità vacanze, qualunque cosa dica il calendario. Prima che la casa sia stata vista vuota (l'evento è iniziato, stiamo ancora facendo le valigie), niente la chiude. Alcuni telefoni sono tracciati via WiFi e vanno e vengono, da qui i ritardi; una presenza sconosciuta non viene mai contata come assente.

**Un viaggio prolungato di giorni.** La ripartenza del pavimento è una decisione, e resta valida se il rientro si sposta di qualche ora. Se il rientro si allontana di più dell'anticipo massimo, è una nuova decisione: il pavimento viene riabbassato e si calcola un nuovo orario di ripartenza.

**Qualcuno cambia una temperatura a mano.** Quando il pavimento riparte, torna alla temperatura abituale solo se la sua impostazione è ancora quella delle vacanze. Se qualcuno l'ha cambiata (dal telefono, per esempio), non viene toccata e una notifica lo dice.

**Ci dimentichiamo il calendario.** Se siamo via tutti e quattro da 24 ore, la modalità vacanze è spenta e non c'è nessun evento in corso, ricevo una notifica con un pulsante: "attiva la modalità vacanze". Una volta per assenza.

**L'estate.** Se la zona della pompa di calore non è in riscaldamento, non si abbassa niente. Se non è disponibile al momento di abbassarla, un avviso lo dice.

## Testata, non ancora vissuta

Questa versione è in funzione dal 6 dicembre. Non ha ancora visto un viaggio vero, e non vi dirò quando sarà il primo. Il package viene riprodotto nell'immagine di Home Assistant di produzione con ognuno dei casi qui sopra: **121 verifiche**, tra cui un rientro modificato dal telefono durante il viaggio, un viaggio corto che non tocca il pavimento, un rientro anticipato, una temperatura cambiata a mano, un riavvio a metà ripartenza e un calendario dimenticato.

I numeri che contano (quanto è caldo davvero il pavimento quando apriamo la porta) arriveranno dal primo rientro vero. La temperatura del pavimento e ogni decisione sono registrate per questo.

## La ricetta per il vostro assistente

Il vostro riscaldamento, il vostro pavimento (se ce l'avete) e i vostri boiler non sono i miei. Quello che viaggia è l'idea: dare alla casa la data del rientro, e lasciare che ogni sistema torni indietro nel tempo da lì alla propria velocità. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant.

{{< ai-prompt >}}

Due consigli. Misurate prima il vostro sistema più lento: la sua velocità di risalita decide tutto. E mettete il viaggio in un calendario che potete modificare dal telefono: la data di rientro che si sposta è il caso normale, non l'eccezione.

## Come è stato fatto

Il package è stato scritto in una sessione di Claude Code sul repository della mia configurazione di Home Assistant, che ha usato la cronologia del pavimento di un viaggio dello scorso inverno per ricavare gli 0,1 °C all'ora, poi ha scritto la gestione del calendario, i tre anticipi, le trappole e il replay da 121 verifiche. È arrivato a casa attraverso la [pipeline Git dell'articolo di ieri](/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/). La mia parte è stata rispondere alle sue domande su come viaggiamo. E tenere le nostre date di viaggio lontane da questo blog.
