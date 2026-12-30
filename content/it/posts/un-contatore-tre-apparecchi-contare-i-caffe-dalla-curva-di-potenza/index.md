---
title: "Un contatore, tre apparecchi: contare i caffè dalla curva di potenza"
categories:
- smart-home
tags:
- home-assistant
- z-wave
- energy
- shelly
- automation
- ai
- prompt
date: '2027-02-01T09:00:00+01:00'
draft: false
slug: un-contatore-tre-apparecchi-contare-i-caffe-dalla-curva-di-potenza
translationKey: coffee-counter-power-curve
cover: cover.jpg
showHero: true
keyfigure: 'Un caffè sono 30-60 secondi a 1,5 kW'
description: "Uno schermo connesso, una macchina da caffè e un bollitore condividono un solo contatore Z-Wave nella mia cucina. Da quell'unica curva di potenza Home Assistant capisce quando la macchina si sveglia, quando sta uscendo un caffè e quando qualcuno prepara un tè, e conta i caffè. Come ogni apparecchio firma il suo consumo, le trappole, due anni di cronologia riletti con le regole, e una ricetta da dare al vostro assistente IA. Serve a qualcosa? No. Ma il metodo sì."
summary: "Dopo aver distinto due auto su un solo contatore in garage, ho provato lo stesso metodo in cucina: uno schermo sempre acceso, una macchina da caffè e un bollitore dietro un solo modulo Z-Wave, che manda al massimo una misura ogni 30 secondi. Un risveglio assomiglia a un caffè, il bollitore nasconde la macchina, eppure bastano poche soglie. Le firme, le regole, la scheda, cosa sbaglia, e la ricetta."
projects:
- home-energy
---

Quanti caffè beviamo al giorno? In casa niente dipende dalla risposta. Il contatore della mia cucina poteva darla lo stesso.

Nel 2022 avevo raccontato come [rilevare la fine del ciclo di una lavatrice](/homeassistant-detect-washing-machine-cycle-completion/) (in inglese) con una presa che misura i consumi. Una presa, un apparecchio, una domanda: ha finito? Lo scorso novembre sono andato un po' più in là, in garage, dove [due auto elettriche condividono un solo contatore](/it/due-auto-un-contatore-riconoscerle-dalla-curva-di-ricarica/): ognuna firma la sua ricarica in modo abbastanza netto da poterla riconoscere.

Meno di due settimane dopo, ho provato lo stesso metodo su qualcosa di molto più breve di una ricarica: un caffè.

## Tre apparecchi, un solo numero

In cucina ci sono tre cose attaccate dietro lo stesso contatore:

- un **Nest Hub**, sempre acceso;
- la **macchina da caffè**, in grani, che va in standby quando nessuno la usa;
- un **bollitore**, per il tè.

Il contatore è uno [Shelly Wave PM Mini](https://www.shelly.com/products/shelly-qubino-wave-pm-mini), un piccolo modulo Z-Wave che si nasconde nel muro, dietro le prese. Misura e basta: non ha un relè, quindi non può spegnere niente. Mi va bene così, qui non c'è niente da spegnere.

Home Assistant riceve **un solo numero**, la potenza totale dei tre. E non lo riceve spesso: quando la potenza cambia, il modulo manda al massimo una misura ogni 30 secondi. Un caffè dura più o meno quello. In due anni di cronologia, due caffè su tre stanno in una sola misura.

Quindi non è proprio una curva. Sono poche istantanee.

## Una mattina, letta con calma

Ecco una vera mattina di dicembre, esattamente come l'ha mandata il contatore.

{{< chart >}}
type: 'line',
data: {
  datasets: [
    { label: "Risveglio", data: [{x:0,y:450},{x:65,y:1382}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#d5dbe3' },
    { label: "Caffè", data: [{x:1.2,y:1485},{x:84.2,y:1485}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#b0784a' },
    { label: "Bollitore", data: [{x:114.7,y:1976}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#ffbf6b' },
    { label: "Spegnimento", data: [{x:46.8,y:21}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#9fd3ff' },
    { label: "Incerto", data: [{x:17,y:280}], showLine: false, clip: false, pointRadius: 7, borderColor: '#15171c', backgroundColor: '#ff9fc4' },
    { label: "Potenza (W)", data: [{x:0,y:450},{x:0.5,y:2.5},{x:1.2,y:1485},{x:1.8,y:3.2},{x:5.8,y:2.1},{x:16.5,y:33},{x:17,y:280},{x:17.5,y:2.5},{x:46.8,y:21},{x:47.3,y:2.1},{x:65,y:1382},{x:65.5,y:287},{x:66,y:21},{x:66.6,y:3.1},{x:84.2,y:1485},{x:84.7,y:81},{x:85.2,y:2.5},{x:114.2,y:310},{x:114.7,y:1976},{x:116.7,y:1205},{x:117.2,y:1.9},{x:125,y:1.9}], stepped: true, pointRadius: 0, borderWidth: 2, borderColor: '#2b46d6', backgroundColor: '#2b46d6' }
  ]
},
options: {
  scales: { x: { type: 'linear', min: 0, max: 125, title: { display: true, text: "Minuti dalla prima pressione" } }, y: { beginAtZero: true, max: 2200, ticks: { stepSize: 500 }, title: { display: true, text: "W" } } },
  plugins: { legend: { labels: { usePointStyle: true } } }
}
{{< /chart >}}

Qualcuno preme il pulsante: la macchina si sveglia, scalda e si risciacqua. Un minuto dopo, un caffè. Più tardi la macchina si spegne da sola, con un picco minuscolo a 21 W. Si sveglia di nuovo, fa un altro caffè, poi tocca al bollitore, a quasi 2 kW.

Due caffè contati. Sul punto rosa torno più sotto.

## Ogni apparecchio firma il suo consumo

Prima di scrivere qualsiasi regola ho chiesto la cronologia: 404 misure su una decina di giorni di novembre. Ecco cosa ne è uscito.

| Cosa succede | Potenza | Durata | Conta come caffè? |
|---|---|---|---|
| Tutto a riposo, schermo compreso | 2-3 W | quasi tutto il giorno | no |
| La macchina si sveglia, con un risciacquo | circa 1,4 kW | circa 30 s | **no** |
| Un caffè | circa 1,5 kW | 30-60 s | **sì** |
| Il bollitore | circa 1,9 kW | 2-5 min | no |
| La macchina si spegne da sola | 7-27 W | una misura | no |

Il Nest Hub è il più facile. Non fa mai niente di visibile: fa parte del fondo di 2-3 W, e le regole lo ignorano.

## Le trappole

**Il risveglio assomiglia a un caffè.** Stessa resistenza, quasi la stessa potenza, stessa durata. Nessuna soglia separa i due. A separarli è l'*ordine*: il primo riscaldamento dopo uno standby non è mai un caffè. La regola deve quindi ricordarsi se la macchina è sveglia.

**La macchina dice quando va a dormire.** Si spegne mezz'ora dopo l'ultimo utilizzo, con un piccolo picco. In due anni, 2.043 spegnimenti su 2.062 sono arrivati 29-30 minuti dopo l'ultima attività. È il segnale più regolare di tutta la cucina, ed è quello che annuncia che il prossimo riscaldamento sarà un risveglio.

**Il bollitore nasconde la macchina.** Due criteri lo distinguono: supera i 1.750 W, oppure scalda per più di due minuti. Una bella conferma è arrivata dal timer qui sopra: usare il bollitore non ritarda lo spegnimento della macchina, quindi è davvero un altro apparecchio.

**Un caffè è breve.** Con una misura ogni 30 secondi, alcuni caffè vengono presi in discesa, a 650 o 870 W invece di 1.500. Da qui una soglia bassa: da 600 W in su, qualcosa sta scaldando.

## Le regole

Sta tutto in un piccolo sensore *template* che si ricorda a che punto era:

1. Sopra gli 8 W, qualcosa è in funzione. Sopra i 600 W, qualcosa scalda.
2. Quando il riscaldamento finisce, lo si guarda all'indietro. Un picco di 1.750 W o più, oppure due minuti o più: era il **bollitore**.
3. Altrimenti, se prima la macchina dormiva: era un **risveglio**.
4. Altrimenti: **un caffè in più**.
5. Un picco sotto i 100 W, circa 29 minuti dopo l'ultimo utilizzo: la macchina **dorme** di nuovo.

{{< dav file="coffee-counter-flow" caption="Un numero, tre apparecchi. L'animazione parte da sola; aprite il player per andare un passo alla volta." >}}

## La scheda

Poi ho voluto vederlo. La scheda disegna la macchina e cambia con quello che vede il contatore. Qui sono valori simulati dati alla scheda vera, perché prendere un caffè di 30 secondi con uno screenshot richiede pazienza. Parla francese, come il resto della casa.

![Quattro stati della scheda del caffè: la macchina che si sveglia a 1,4 kW, un caffè che esce a 1,5 kW, il bollitore che scalda a 1,9 kW mentre la macchina dorme, e la macchina pronta con tre caffè oggi](/images/one-meter-three-appliances-counting-coffees/card-four-states.webp)

*Il risveglio («La machine se réveille»), il caffè che esce («Un café coule»), il bollitore («La bouilloire chauffe») e la macchina pronta, con il caffè ancora fumante. Valori simulati.*

Quando esce un caffè, la tazza si riempie. Quando il bollitore scalda, compare accanto alla macchina addormentata, con una nota che precisa che non è un caffè. Il resto del tempo la macchina dorme e la scheda dà i numeri del giorno:

<img src="/images/one-meter-three-appliances-counting-coffees/card-asleep.webp" alt="La scheda completa con la macchina in standby: 4 caffè oggi, 7 ieri, 32 in 7 giorni, 4,6 al giorno in media, più l'energia della presa e un utilizzo del bollitore" style="max-width:min(100%,400px);height:auto;display:block;margin:1.5rem auto" loading="lazy">

## Conta giusto?

I dieci giorni di novembre sono stati prima contati direttamente nelle misure grezze: 62 caffè e 8 utilizzi del bollitore. Un test li ripete nella stessa versione di Home Assistant della casa, e ritrova lo stesso conto per ogni giorno.

Poi sono tornato più indietro. Il contatore è lì da settembre 2024, molto prima del conteggio. Ho quindi applicato le stesse regole a più di due anni: 5.435 riscaldamenti.

{{< chart >}}
type: 'bar',
data: {
  labels: ["600","650","700","750","800","850","900","950","1000","1050","1100","1150","1200","1250","1300","1350","1400","1450","1500","1550","1600","1650","1700","1750","1800","1850","1900","1950","2000","2050","2100 e +"],
  datasets: [
    { label: "Sotto i 1.750 W", data: [40,31,41,51,53,62,71,66,83,76,69,105,116,137,162,239,375,768,1120,883,341,176,44,null,null,null,null,null,null,null,null], backgroundColor: '#b0784a', borderRadius: 3 },
    { label: "Da 1.750 W: bollitore", data: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,19,22,37,93,86,51,12,6], backgroundColor: '#ffbf6b', borderRadius: 3 }
  ]
},
options: {
  scales: { x: { stacked: true, grid: { display: false }, title: { display: true, text: "Picco di potenza del riscaldamento (W)" } }, y: { stacked: true, beginAtZero: true, title: { display: true, text: "Riscaldamenti" } } }
}
{{< /chart >}}

Due colline con un avvallamento in mezzo, e la soglia di 1.750 W cade nell'avvallamento. È stata scelta su dieci giorni, e regge su due anni.

Il risultato: **circa 3.100 caffè** da settembre 2024, 3,8 al giorno in media, e 17 nel giorno più intenso.

Non è perfetto, e conosco una parte dei motivi:

- **Il punto rosa.** 280 W, macchina sveglia. Non abbastanza per essere contato. Eppure lo spegnimento è arrivato 29 minuti dopo, quindi qualcuno la macchina l'ha usata. Probabilmente un caffè caduto tra due misure. Ci sono 89 casi così in due anni, cioè fino al 3% di caffè in più.
- **Un caffè durante il bollitore.** Cinque picchi sopra i 3 kW in due anni: molto probabilmente tutti e due insieme. Quel caffè è perso.
- **Un vuoto di memoria.** Il 30 novembre il contatore è tornato da 3 a 2 in piena mattina, e la giornata è finita con due caffè in meno. Probabilmente un riavvio di Home Assistant.
- **Un riscaldamento, un caffè.** Due tazze in una volta sola conterebbero per una.

E il più onesto: ho confrontato il contatore con i dati, mai con un foglio di carta attaccato alla macchina. Avrebbe ragione il foglio.

## Serve a qualcosa?

No.

Del numero di caffè non faccio niente. Nessuna automazione dipende da lui, nessuna notifica parte al quinto. Ho comunque imparato che i tre apparecchi insieme consumano circa 65 kWh all'anno, una quindicina di euro, e che quasi un terzo se ne va nei 2 W di standby. Nemmeno questo mi cambierà la vita.

Quello che mi tengo è il metodo. Un contatore davanti a più apparecchi non è un contatore inutile: **se ogni apparecchio ha il suo modo di consumare, un solo numero basta per distinguerli**. In garage risponde a domande vere: quale auto sta caricando, quanta energia è andata in ciascuna, e se una ricarica è stata interrotta. In cucina è un gioco con le stesse regole: leggere prima la cronologia, trovare cosa fa uno che gli altri non fanno, cercare il caso che rompe la regola, e ripetere tutto prima di fidarsi.

È anche un buon esercizio, se volete provare. Nessuno resta a piedi perché un caffè è stato contato male.

## La ricetta per il vostro assistente

Le mie soglie a casa vostra non valgono niente: un'altra macchina, un altro bollitore, un altro contatore. Date questa ricetta al vostro assistente (Claude, ChatGPT, quello che usate), idealmente collegato al vostro Home Assistant.

{{< ai-prompt >}}

Un consiglio: controllate prima di tutto con che ritmo il vostro contatore manda le misure. È quello che decide cosa potrete vedere. Con una misura ogni 30 secondi un caffè si vede appena; con una ogni cinque minuti, lasciate perdere.

## Come è stato fatto

Il sensore, il suo test e la scheda sono stati scritti in Claude Code, sul repository di configurazione del mio Home Assistant, partendo dalla cronologia del contatore. La mia parte: sapere cosa c'è attaccato dietro, che nessuna curva dice, e confermare che il misterioso 1,9 kW del pomeriggio era il bollitore.
