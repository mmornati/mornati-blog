---
title: "Recuperare i dati della mia XPENG: tre modi, di cui uno per tutti"
categories:
- smart-home
- programming
tags:
- xpeng
- electric-car
- home-assistant
- data-act
- open-source
- self-hosting
- mqtt
- go
- privacy
- ai
date: '2027-02-15T09:00:00+01:00'
draft: false
slug: dati-xpeng-tre-modi-per-recuperarli
translationKey: xpeng-data-three-ways
cover: cover.jpg
showHero: true
keyfigure: '1 riga al secondo, 30 giorni indietro'
description: "Quando ho comprato la mia XPENG G6, recuperare i miei dati non era «né pianificato né previsto». Quasi due anni dopo ho tre modi per farlo: una chiavetta sulla presa diagnostica, il cloud dell'app, e l'export ufficiale che il Data Act obbliga XPENG a fornire. Cosa dà ognuno, cosa può rompersi, e xpeng-bridge, il piccolo programma libero che li riunisce."
summary: "Una chiavetta WiCAN Pro che si svuota al ritorno a casa, il cloud di XPENG letto in diretta con un secondo account, e l'export ufficiale: una riga al secondo su 30 giorni, senza certificato né hardware. Quale dato viene da dove, perché la posizione cambia tutto, cosa può fermarsi domani, e come tenere lo storico a casa con un solo file Compose."
---

Sulle auto elettriche si legge tutto e il contrario di tutto. Prima di comprare la mia XPENG G6 ho passato mesi a informarmi. Da allora, quasi due anni: zero problemi.

Mi mancava una cosa. Mi piacciono i numeri, soprattutto quando aiutano a fare meglio. Quanto consuma davvero, d'inverno, in autostrada? Quanto costano 100 km? La batteria si sta consumando? Con una Tesla si installa [TeslaMate](https://github.com/teslamate-org/teslamate) e si hanno le risposte. All'inizio l'ho chiesto a XPENG: non era né pianificato, né previsto.

Oggi ho questi dati in tre modi diversi. **Il terzo funziona senza hardware, senza secondo account e senza smanettare**, e viene da XPENG. Se avete fretta, [andateci subito](#lexport-ufficiale).

## Di chi sono questi dati?

Dal 12 settembre 2025 l'Europa ha una risposta. Il [Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj) dice che l'utente di un oggetto connesso può ottenere i dati che produce, gratis e con la stessa qualità del fabbricante. In modo continuo e in tempo reale, ma solo «se pertinente e tecnicamente possibile».

Per le auto, la Commissione ha pubblicato una [guida](https://digital-strategy.ec.europa.eu/en/library/guidance-vehicle-data-accompanying-data-act). Cita la posizione, il livello della batteria, i consumi. Non ha la forza di una sentenza, e niente impone un'API.

Ogni marca fa quindi a modo suo. Tesla ha un'API ufficiale, a pagamento oltre un [credito mensile](https://developer.tesla.com/docs/fleet-api/billing-and-limits). BMW propone CarData, che alcuni utenti collegano [direttamente in MQTT](https://community.home-assistant.io/t/bmw-cardata-directly-via-mqtt/999864). In casa Volkswagen, l'accesso non ufficiale usato da molti [è stato limitato](https://github.com/robinostlund/homeassistant-volkswagencarnet/issues/977) nel 2026, e resta un portale Data Act.

La mia opinione è semplice: l'auto è mia, i viaggi sono miei. Leggere questi dati dovrebbe essere normale.

## Passo zero: passare da qualcun altro

Nell'aprile 2025 avevo scritto un primo strumento, [xpeng-mate](https://github.com/mmornati/xpeng-mate). Prendeva i dati da ABRP, il pianificatore di viaggi, e li mostrava in Grafana. Funzionava, con un abbonamento e un intermediario in più. Non era a casa mia.

## La chiavetta sulla presa diagnostica

La [WiCAN Pro](https://www.crowdsupply.com/meatpi-electronics/wican-pro) si collega alla presa OBD, come lo strumento di un meccanico, e legge quello che le centraline dell'auto si dicono. Costa 89 dollari.

Bisogna poi saper tradurre. Nessuno documenta i codici della G6: sono stati trovati in tanti, in [una discussione GitHub](https://github.com/meatpiHQ/wican-fw/issues/371) aperta nel marzo 2025. Io ho aggiunto qualche pezzo, come l'altitudine o la temperatura del liquido di raffreddamento, e uno dei miei è stato corretto da un altro partecipante. Il profilo attuale deve molto soprattutto a stevelea, frankyman88 e jcugat.

Il firmware 6, ancora in beta mentre scrivo, ha cambiato le cose: la chiavetta registra tutto sulla sua scheda SD, poi ripete il viaggio all'arrivo.

{{< dav file="wican-flow" caption="Dalla presa diagnostica allo storico. L'animazione gira da sola; aprite il lettore per avanzare passo per passo." >}}

È la fonte più ricca sulla batteria: la sua salute, la tensione di ogni cella, 35 sonde di temperatura. Ha tre limiti.

*   **Si svuota a casa.** Finché l'auto non ritrova il Wi-Fi, non ho niente. Si può aggirare con il Wi-Fi dell'auto e una VPN, al prezzo di un'altra cosa da configurare.
*   **Il suo orologio va indietro.** Ho misurato 226 secondi di ritardo. Bisogna riallineare i viaggi.
*   **Non conosce la posizione.**

Quest'ultimo punto sembra secondario. Non lo è. Senza posizione, una ricarica è «altrove», un viaggio ha una distanza ma non una destinazione, e un consumo alto resta senza spiegazione. Autostrada o montagna? Con la posizione, il diario si legge da solo.

## Il cloud dell'app

L'app del telefono, lei, sa dov'è l'auto. Il progetto [xpengtoolkit](https://github.com/xpengtoolkit/xpengtoolkit) ha capito come parla con i server di XPENG, e ne ha fatto un'integrazione Home Assistant completa.

Il trucco è creare un **secondo account XPENG**, poi condividere l'auto con lui dall'app. XPENG accetta una sola sessione per account: con il vostro, il telefono verrebbe disconnesso.

E a quel punto arriva tutto in diretta: batteria, posizione, porte, finestrini, pneumatici, riscaldamento. Se volete comandare l'auto da Home Assistant, è questo il progetto che vi serve.

### La mia versione: xpeng-bridge

Volevo qualcosa di più piccolo, con meno diritti. [xpeng-bridge](https://mmornati.github.io/xpeng-bridge/) è un programma in Go, in un solo container, [libero](https://github.com/mmornati/xpeng-bridge). Non è partito da zero: il suo codice di protocollo è un adattamento di quello di xpengtoolkit, con licenza MIT. Senza di loro non esisterebbe.

*   **Vive fuori da Home Assistant.** L'account e la sessione restano nel container. Home Assistant riceve solo dei valori, via MQTT, e qualsiasi altro strumento può leggerli.
*   **Sa solo leggere.** Nel suo codice non esiste nessun comando. Non può né aprire, né avviare l'auto.
*   **Lascia dormire l'auto.** Svegliarla consuma la batteria da 12 V. Di base non le chiede niente. A casa mia lo autorizzo a interrogarla ogni 30 secondi in marcia e ogni 5 minuti in carica.

{{< dav file="bridge-flow" caption="Due ingressi, che funzionano l'uno senza l'altro: la diretta e l'export." >}}

### Il certificato, onestamente

Per parlare con questi server bisogna presentare il certificato contenuto nell'app ufficiale. Non identifica una persona: è lo stesso per tutti. Appartiene a XPENG, quindi xpeng-bridge non lo fornisce. xpengtoolkit spiega [come estrarlo dalla propria copia dell'app](https://github.com/xpengtoolkit/xpengtoolkit/blob/HEAD/custom_components/xpeng/certs/README.md). Attenzione, non c'è più nelle versioni Android recenti, dalla 3.13.0 in poi.

Va detto chiaramente: **questa strada può fermarsi domani mattina.** Se XPENG cambia il certificato o chiude l'API, la diretta si spegne. XPENG può anche limitare un account che la usa. Io la uso sapendolo.

## L'export ufficiale

Pensavo che XPENG non offrisse ancora niente. Mi sbagliavo, ed è stata XPENG a dirmelo: avevo scritto loro per un'altra domanda sui miei dati, e il loro team mi ha risposto, con un link a questo portale. La loro pagina [Data Act](https://www.xpeng.com/data-act/my-data) permette al proprietario di chiedere i suoi dati e di scaricarli.

Ho provato, senza crederci troppo: 30 giorni, tutte le categorie. Pochi minuti dopo avevo tre file CSV e **592.203 righe: una al secondo, ogni volta che l'auto è sveglia.**

È più preciso di tutto quello che avevo costruito. Velocità, potenza, batteria, pneumatici, e anche quello che i miei strumenti non vedevano: le accelerazioni e l'angolo del volante. Su un viaggio di 251 km, l'export dà 53,5 kWh, e la mia chiavetta 53,8.

Mancano la posizione, la salute della batteria e la diretta. E il passato si ferma a 30 giorni: quello che non si è chiesto in tempo è perso.

### Dal file allo storico

xpeng-bridge sa quindi leggere anche questi file, e **questa parte funziona da sola**: niente secondo account, niente certificato, niente Home Assistant. Bastano Docker e una cartella vuota.

```bash
curl -LO https://raw.githubusercontent.com/mmornati/xpeng-bridge/main/compose.yaml
docker compose --profile grafana up -d
docker compose logs xpeng-bridge
```

Il programma parte con il suo database e Grafana. I log danno un codice per aprire la pagina di configurazione, dove ogni parte si accende separatamente.

![La pagina di configurazione di xpeng-bridge: lo storico è acceso, la diretta e Home Assistant sono spenti](/images/xpeng-data-three-ways/setup.png)

Poi si trascina lo ZIP di XPENG sulla pagina di importazione. Quello che è già noto viene saltato: lo stesso file aggiunto due volte, la seconda non scrive niente. I file sono letti in memoria e mai conservati, e il numero di telaio dell'auto, presente in ogni riga, non viene letto.

![La pagina di importazione: un export aggiunto, 64 periodi e 1.240.664 punti scritti](/images/xpeng-data-three-ways/import.png)

Sono incluse tre dashboard Grafana: i viaggi, le ricariche, l'auto.

![Un viaggio in autostrada seguito da una ricarica rapida in Grafana: velocità, potenza, livello e temperatura della batteria](/images/xpeng-data-three-ways/grafana-one-drive.png)

*Queste tre schermate mostrano un'auto inventata. Il progetto contiene uno script che ne scrive l'export: potete provare tutto senza auto.*

### E ogni settimana, da solo

Chiedere un file a mano è una cosa che si fa due volte, poi si dimentica. Il bridge può quindi inviare la mia richiesta al posto mio, una volta a settimana, aspettare il file e importarlo.

Mi collego io stesso al sito di XPENG, captcha compreso, poi incollo nella pagina la riga `Cookie` del mio browser. **Quella riga vale una password**: resta nel container e non si condivide. Quando XPENG chiude la sessione, tutto si ferma e Home Assistant mi avvisa.

Il primo giro completo è stato il 28 dicembre: richiesta alle 11:55, dati importati alle 12:00. Prima c'erano voluti due tentativi falliti, perché il sito rispondeva con un errore 502 a un header troppo corto.

## Quale dato viene da dove

| Dato | Chiavetta WiCAN | Cloud | Export |
|---|:---:|:---:|:---:|
| Velocità, chilometraggio, batteria | sì | sì | sì |
| **Posizione** | no | **sì** | no |
| Tensione e corrente della batteria | sì | in carica | sì |
| **Salute della batteria, celle, 12 V** | **sì** | no | no |
| Temperature della batteria | 35 sonde | no | min e max |
| Motore, acceleratore | sì | no | sì |
| **Accelerazioni, volante** | no | no | **sì** |
| Porte, pneumatici | no | sì | sì |
| **Finestrini, chiusura, riscaldamento** | no | **sì** | no |

| In pratica | Chiavetta WiCAN | Cloud | Export |
|---|---|---|---|
| Da comprare | la chiavetta | niente | niente |
| Quando | al ritorno a casa | in diretta | fino al giorno prima |
| Dettaglio | da 1 a 10 s | 30 s in marcia | 1 s |
| Il passato | dall'installazione | dall'installazione | 30 giorni |
| Certificato, secondo account | no | sì | no |
| Ufficiale | no | no | **sì** |

Nessuno dei tre sostituisce gli altri. A casa mia finiscono nello stesso database, con una regola per non contare niente due volte: prima la chiavetta, il cloud nei suoi buchi, l'export per il resto.

Se dovessi dare un consiglio:

*   **Solo curiosi?** Chiedete l'export e apritelo. Niente da installare.
*   **Volete tenere lo storico?** xpeng-bridge con il solo export.
*   **L'auto in Home Assistant?** xpengtoolkit, o xpeng-bridge se vi basta leggere.
*   **Seguire l'usura della batteria?** La chiavetta.

## Avete un'altra XPENG?

Tutto questo è stato verificato su una sola auto, la mia G6 europea. Niente nel codice è riservato a questo modello, ma una G9 o una X9 potrebbe chiamare le sue colonne in un altro modo.

La pagina di importazione ha un pulsante per saperlo, «Check the compatibility». Non aggiunge niente e funziona anche senza database. Scrive un rapporto da incollare in una [issue](https://github.com/mmornati/xpeng-bridge/issues), senza numero di telaio, né data, né posizione, né chilometraggio. Rileggetelo prima di pubblicarlo, e tenete l'export per voi.

## Cosa chiedo a XPENG

L'essenziale è fatto, e fatto bene: un export al secondo, gratuito, pronto in pochi minuti. Mancano la posizione, e un'API in lettura per non dover copiare un cookie. Quel giorno cancellerò metà del mio codice con piacere.

Restava da sapere cosa raccontano questi numeri: l'inverno, l'autostrada, le ricariche, la batteria. È l'argomento del prossimo articolo, mercoledì.

## Com'è stato fatto

xpeng-bridge è stato scritto con Claude Code. Io decido, provo sull'auto vera e rileggo. I confronti tra le fonti sono stati fatti per questo articolo, sui miei dati.

*Progetto non ufficiale, senza legami con XPENG.*
