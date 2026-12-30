---
title: "Home Assistant 2026 in numeri: dai dispositivi connessi alla casa intelligente"
categories:
- smart-home
tags:
- home-assistant
- automation
- zigbee
- energy
- load-shedding
- claude
- ai
- retrospective
date: '2027-01-11T09:00:00+01:00'
draft: false
slug: home-assistant-2026-in-numeri-dai-dispositivi-connessi-alla-casa-intelligente
translationKey: home-assistant-2026-in-numbers
cover: cover.jpg
showHero: true
keyfigure: '88.550 controlli a dicembre, 1 solo distacco'
description: "177 dispositivi Zigbee, 254 automazioni, 200.527 attivazioni in un mese, almeno 217 riavvii: il 2026 di casa mia, misurato in Home Assistant. E soprattutto quello che questi numeri raccontano: 147 automazioni sono nate da settembre, quando ho iniziato a chiedere a un'IA di leggere lo storico della casa prima di scrivere una regola."
summary: "Per anni ho avuto dispositivi connessi e qualche automazione. In quattro mesi, la casa ha iniziato a decidere da sola. Il 2026 in numeri: i dispositivi, le automazioni, il distacco carichi che controlla 88.550 volte per agire una volta, i riavvii, il gruppo di continuità morto, l'energia, e quello che non so misurare."
projects:
- home-energy
---

A dicembre, casa mia si è chiesta 88.550 volte se stava consumando troppo. Ha staccato qualcosa **una volta sola**.

È il mio numero preferito dell'anno, e riassume piuttosto bene quello che è cambiato. A Natale ho pubblicato [il mio 2026 in numeri](/it/il-mio-2026-in-numeri-da-cursor-ai-team-di-agenti/), dal lato del codice. Ecco quello della casa.

## L'anno in una tabella

| | 2026 |
|---|---:|
| Dispositivi Zigbee | **177** |
| Entità attive | 5.094 |
| Integrazioni | 70 |
| Automazioni | 154 a febbraio, **254** a fine dicembre |
| Attivazioni, dall'1 al 29 dicembre | **200.527** |
| Cambi di stato nello stesso periodo | 17,2 milioni |
| Riavvii di Home Assistant | almeno **217** |
| Produzione solare | 6.534 kWh |
| Acqua | 68,9 m³ |

Home Assistant dichiara anche 582 «dispositivi». Non l'ho messo nella tabella perché non vuol dire granché: conta i telefoni visti dal router, le estensioni installate, gli altoparlanti doppi e i gruppi di lampade. Quello che posso toccare sono soprattutto i 177 dispositivi Zigbee, di cui 118 a marchio Philips (in gran parte lampadine), più una ventina di moduli Z-Wave, compresi quelli delle tapparelle, e quello che passa dal Wi-Fi.

## Dai dispositivi connessi a una casa intelligente

Per anni casa mia è stata una collezione di dispositivi connessi, con qualche automazione. Un sensore accende una lampada. Una tapparella si chiude quando fa caldo. È comodo, ma è soprattutto un telecomando che preme i suoi tasti da solo.

Guardate la curva:

{{< chart >}}
type: 'bar',
data: {
  labels: ["Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"],
  datasets: [
    { label: "Automazioni", data: [154, 153, 153, 153, 153, 132, 144, 160, 155, 206, 254], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Automazioni" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Fino all'estate non si muove quasi niente. Tra quelle attive oggi, due sono state create tra gennaio e agosto. Da settembre, **147**. Il totale cresce solo di cento, perché molte di quelle vecchie sono state sostituite o eliminate.

Non ho avuto di colpo più tempo, né più idee. Ho cambiato metodo: chiedo a un'IA di **leggere lo storico prima di scrivere la regola**. Home Assistant registra tutto da anni, e io non ne facevo quasi niente.

Niente di tutto questo è impossibile a mano. Ma per ogni automazione bisogna leggere i dati per decidere cosa fare, scriverla, poi controllare che funzioni, e questo controllo può richiedere giorni. Per questo ne facevo così poche.

Con un LLM bastano pochi prompt. Legge lo storico e propone una regola, io decido, lui la scrive, poi la prova su dati simulati, creati per l'occasione. In pochi minuti so se sta in piedi. La vita reale a volte la smentisce, e serve ancora qualche giorno per affinarla. Ma anche lì basta chiedergli di riguardare quello che è successo, e di correggere.

Qualche esempio, tutti già raccontati qui:

*   la pompa di calore, con [i circuiti invertiti da cinque anni](/it/cinque-anni-di-circuiti-invertiti-la-mia-pompa-di-calore-rivista-con-claude/), poi [la curva climatica regolata con i dati](/it/la-curva-climatica-della-mia-pompa-di-calore-regolata-con-i-dati/);
*   [una valvola per stanza](/it/una-valvola-per-stanza-e-una-pompa-di-calore-che-ascolta-solo-la-richiesta/), e una pompa di calore che ascolta solo la richiesta;
*   [le tapparelle da tetto che non forzano mai sul gelo](/it/velux-solari-e-gelo-mai-forzare-e-verificarlo-nei-dati/);
*   [gli avvisi di perdita](/it/un-contatore-d-acqua-zigbee-e-avvisi-di-perdita-che-chiedono-prima-di-gridare/) che chiedono prima di gridare;
*   [il deumidificatore della cantina](/it/la-mia-cantina-umida-vince-ogni-giorno-un-deumidificatore-in-home-assistant/), tra surplus solare e ore vuote;
*   [la modalità vacanze](/it/una-modalita-vacanze-che-sa-quando-tornate/) che fa trovare la casa calda al rientro.

La differenza con il sensore che accende una lampada? Queste regole guardano più cose insieme, tengono conto di quello che è successo prima, e sanno non fare niente. Per me è lì che una casa connessa comincia a diventare una casa intelligente.

L'IA non ha trovato i problemi al posto mio. Ero io a sapere che la cantina era umida e che il primo piano era freddo. Ma tra «mi dà fastidio» e «è risolto» c'era una serata di analisi che non trovavo mai il tempo di fare. E una serata è una stima ottimista.

## 200.527 attivazioni, e quasi tutto il rumore viene da poche regole

Dall'1 al 29 dicembre, 166 automazioni diverse si sono attivate 200.527 volte, circa 6.900 volte al giorno. Ecco le più chiacchierone:

{{< chart >}}
type: 'bar',
data: {
  labels: ["Distacco carichi", "Riscaldamento primo piano (3 regole)", "Frigoriferi (2 regole)", "Wallbox e contatore (2 regole)", "Tutto il resto"],
  datasets: [
    { label: "Attivazioni", data: [88550, 24428, 20238, 15749, 51562], backgroundColor: ['#e8590c', '#2b46d6', '#2b46d6', '#2b46d6', '#9aa0a6'], borderRadius: 4, maxBarThickness: 30 }
  ]
},
options: {
  indexAxis: 'y',
  scales: { x: { beginAtZero: true, title: { display: true, text: "Attivazioni, dall'1 al 29 dicembre" } }, y: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Una sola regola, il distacco carichi, fa il 44 % del totale. Un'attivazione non è un'azione: quasi sempre l'automazione si sveglia, guarda, e si riaddormenta. Il distacco carichi lo fa circa due volte al minuto, giorno e notte.

Costa caro? Home Assistant non misura il processore usato da ogni automazione, ma conserva l'ora di inizio e di fine delle ultime esecuzioni. Un passaggio del distacco carichi dura circa **6 millisecondi**. A questo ritmo, i suoi 88.550 controlli fanno una ventina di secondi di lavoro al giorno. La metà delle altre esecuzioni che ho guardato dura meno di un millisecondo.

Il processore della macchina racconta la stessa cosa: 5,8 % di uso medio a giugno con 153 automazioni, 6,7 % a dicembre con 254. Il numero di attivazioni fa impressione, ma la macchina quasi non se ne accorge.

## Il distacco carichi: imparare sbagliando

È l'esempio che mostra meglio la strada fatta, errori compresi.

**29 novembre.** Prima versione. Sorveglia la potenza totale letta dal Linky, il contatore francese, e stacca [un carico alla volta](/it/distacco-carichi-restare-sotto-i-18-kva-del-linky/) prima di arrivare ai 18 kVA del contratto.

**23 dicembre, ore 14:01.** La casa si spegne. Il distacco carichi non ha visto niente: il totale era lontano dal limite, ma una sola delle tre fasi portava 42 A. E la wallbox, lei, credeva di avere spazio, perché le sue pinze amperometriche leggevano troppo basso. Ho raccontato l'indagine nell'[articolo sulla wallbox](/it/wallbox-trydan-pinze-linky-mqtt/).

**23 dicembre, ore 16:10.** Auto, asciugatrice e pompa di calore insieme: 16,8 kVA. Stavolta il distacco carichi mette in pausa la wallbox, e la casa resta accesa. È l'unica azione del mese.

**Da allora** non si limita più a staccare:

*   ogni fase ha il suo limite;
*   i due scaldabagni aspettano quando l'auto è in carica;
*   la wallbox abbassa la corrente prima di arrivare alla pausa;
*   la wallbox non dipende più dalle sue pinze: Home Assistant legge i contatori di energia del Linky ogni 15 secondi quando un'auto è collegata, e le invia la misura ogni 10 secondi;
*   il riscaldamento solare degli scaldabagni usa la stessa misura, in watt veri.

Le pinze della wallbox non erano abbastanza precise: con l'auto in carica leggevano il 12 % in meno, fin dal primo mese. Il contatore, invece, era collegato a Home Assistant da anni. È quindi lui, e solo lui, a fare da misura per tutta la casa. E tutto si decide in Home Assistant, in locale.

Due limiti, per onestà. La potenza per fase arriva ancora solo una volta al minuto circa: la protezione resta lenta. E mentre scrivo, nessuna auto ha ancora caricato sulla wallbox con questa nuova configurazione. È testata, non ancora messa alla prova.

Si affinerà come il resto, con i dati e con i problemi. È diventata un'abitudine: chiedo regolarmente di rileggere lo storico per trovare le automazioni che non hanno fatto quello che volevo, e correggerle.

## Almeno 217 riavvii

{{< chart >}}
type: 'bar',
data: {
  labels: ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"],
  datasets: [
    { label: "Riavvii", data: [18, 12, 12, 5, 6, 7, 8, 10, 11, 16, 72, 40], backgroundColor: '#e8590c', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Riavvii al mese" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Ecco il prezzo della velocità. Novembre conta 72 riavvii, ed è anche il mese più intenso nel [repository Git della mia configurazione](/it/home-assistant-in-git-236-pull-request-e-uno-smoke-boot/): 321 commit. Da luglio vi sono state unite 309 pull request.

Un riavvio pulito dura una dozzina di secondi sul [mio mini PC N100](/it/laya-su-un-n100-sostituire-jev-in-home-assistant-e-fare-il-fine-tuning/). Ha sostituito [il Raspberry Pi 4 dei miei inizi](/home-assistant-with-rpi4-improvements/) (in inglese) proprio per questo: la lentezza all'avvio, e le prestazioni in generale. Con tutto quello che ho aggiunto da allora, non credo che il Pi sarebbe sopravvissuto.

Ma un'automazione che dimentica a che punto era può lasciare uno scaldabagno spento per tutta la notte. Per questo le regole importanti conservano il loro stato, e ogni modifica avvia prima una copia di Home Assistant e solo dopo arriva a casa mia.

## La corrente, e il gruppo di continuità morto

Avevo un gruppo di continuità. Era morto, che è un modo discreto di non avere un gruppo di continuità. Quest'anno, quando andava via la corrente, andava via tutto: il router, la rete, Home Assistant e il server.

Il 29 dicembre l'ho sostituito con un Eaton Ellipse Pro 1200, collegato in USB a Home Assistant. Il giorno dopo ho staccato la corrente apposta, tre volte per due minuti:

| Prova | Risultato |
|---|---|
| 1 | Le macchine reggono, l'avviso arriva sul telefono, ma il router del provider non risponde più per 101 secondi |
| 2 | La centralina dei pannelli solari scollegata dal router: nessuna perdita di rete |
| 3 | Anche la centralina alimentata dal gruppo di continuità: di nuovo nessuna perdita |

Il router si bloccava quando un apparecchio collegato via cavo restava senza corrente. Non l'avrei mai indovinato. **Un gruppo di continuità che non hai provato è un'ipotesi.** Me ne resta anche una da verificare: lo spegnimento automatico del server dopo dieci minuti a batteria.

## L'energia

{{< chart >}}
type: 'bar',
data: {
  labels: ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"],
  datasets: [
    { label: "Produzione solare", data: [180, 244, 649, 791, 770, 828, 909, 760, 562, 469, 250, 123], backgroundColor: '#f2b705', borderRadius: 4, maxBarThickness: 24 },
    { label: "Pompa di calore", data: [1433, 954, 672, 320, 283, 181, 172, 172, 174, 335, 1013, 756], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 24 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "kWh al mese" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: true, position: 'bottom' } }
}
{{< /chart >}}

*   **6.534 kWh** prodotti dai dodici pannelli, di cui il 57 % consumato in casa. Il giorno migliore, il 4 luglio: 40,2 kWh.
*   **15.761 kWh** comprati dalla rete. Il sole ha quindi coperto il 19 % dei consumi della casa, auto comprese.
*   **6.462 kWh** per la pompa di calore, un terzo del totale.

Le due curve si danno le spalle: il sole c'è quando non ho bisogno di scaldare. Niente di nuovo, ma su un grafico calma la voglia di autonomia. La [pagina solare](/it/solar-analysis/) ha tutti i dettagli.

Resta una stranezza su questo grafico: la pompa di calore consuma ancora più di 170 kWh al mese in piena estate, anche se fa solo riscaldamento. Sono circa 240 W, giorno e notte, per niente. La spiegazione è arrivata [rivedendo le sue impostazioni](/it/cinque-anni-di-circuiti-invertiti-la-mia-pompa-di-calore-rivista-con-claude/), a novembre:

*   il circolatore era impostato al 100 % in permanenza. Anche senza bisogno di riscaldare, l'acqua girava in tutta la casa;
*   mi avevano consigliato di non spegnere mai la pompa di calore. Avevo seguito il consiglio, ma non avevo mai spento nemmeno i suoi due circuiti.

Ora il circolatore modula, e il consumo a riposo è già sceso da 240 a 130 W. Quest'estate proverò il passo successivo: spegnere i due circuiti, lasciando la pompa di calore alimentata per le sue protezioni. L'automazione è pronta. Quando il clima è mite e la pompa non scalda da tre giorni, mi propone sul telefono di spegnere i circuiti, poi di riaccenderli quando torna il freddo. Passa da [CSNet Home](https://github.com/mmornati/home-assistant-csnet-home), l'integrazione che mantengo per la comunità. Il verdetto nel bilancio 2027.

## Schermi che si guardano davvero

L'altro cambiamento dell'anno è che la casa si legge finalmente senza aprire un'app.

![Lo schermo del salotto in bianco e nero: data, meteo, previsioni, energia del giorno ora per ora, stato del garage, del cancello, delle tapparelle e della cantina](/images/home-assistant-2026-in-numbers/living-room-eink.webp)

*Il pannello a inchiostro elettronico del salotto (in francese, come la casa). «Tout est en ordre»: tutto a posto.*

![La dashboard della casa su grande schermo: meteo, stanze con temperatura, luce e tapparelle, potenza in corso, accessi e riscaldamento](/images/home-assistant-2026-in-numbers/wall-screen.webp)

*La versione per grande schermo. Da entrambe le immagini ho tolto chi è in casa, lo stato dell'allarme e i giorni della spazzatura.*

La riga più importante di questi due schermi è «rien d'urgent», niente di urgente. Con 254 automazioni, il difficile non è più avvisare, è stare zitti.

## Quello che non so misurare

**L'uptime esatto.** Direi tra il 99,67 % e il 99,9 %, ma è una stima. Il mio primo calcolo dava 99,67 %, ed era troppo severo: contava i guasti del database dello storico, non quelli di Home Assistant. Dall'altra parte ci sono gli arresti voluti, per un aggiornamento, e le interruzioni di corrente, a volte per semplici lavori. Quello che posso affermare è che nessuna ora del 2026 è vuota nelle sue statistiche.

**Le interruzioni di corrente.** So che ce ne sono state. Nei dati somigliano a qualsiasi altro arresto.

**Le attivazioni dell'anno.** Il dettaglio si conserva solo per trenta giorni. Moltiplicare dicembre per dodici sarebbe disonesto, visto che tante di queste regole in primavera non esistevano.

Per il bilancio del 2027 bisogna quindi contare da subito: un totale di attivazioni al giorno, la causa di ogni riavvio, e ogni passaggio a batteria, che il gruppo di continuità ora sa segnalare.

## Cosa mi resta

Ho iniziato l'anno con dei dispositivi connessi. Lo finisco con una casa che controlla, aspetta, e che quasi sempre decide di non fare niente.

Non è stato l'acquisto di un dispositivo in più a fare la differenza. I dati c'erano da tempo. Mancava qualcuno che li leggesse.

## Com'è stato fatto

Claude Code ha raccolto i numeri in sola lettura: il database di Home Assistant, lo storico di lungo periodo in VictoriaMetrics, gli eventi degli ultimi trenta giorni e il repository Git. Ha anche trovato, e corretto, il proprio errore sull'uptime. I riavvii sono un minimo, perché quelli che seguono un arresto completo della macchina non lasciano sempre traccia.
