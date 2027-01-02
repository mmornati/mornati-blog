---
title: "L'API cloud di Hitachi decifrata con l'IA: dai DevTools del browser a un'integrazione Home Assistant completa"
url: https://blog.mornati.net/it/lapi-cloud-di-hitachi-decifrata-con-lia-fino-a-home-assistant/
author: Marco Mornati
date: 2026-02-25
language: it
description: "Come ho usato l'IA per il reverse engineering dell'API cloud di Hitachi, senza documentazione, e costruito un'integrazione completa per Home Assistant."
tags: ["ai","python","reverse-engineering","home-assistant","hitachi"]
translations:
  en: https://blog.mornati.net/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration.md
  fr: https://blog.mornati.net/fr/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration.md
---

# L'API cloud di Hitachi decifrata con l'IA: dai DevTools del browser a un'integrazione Home Assistant completa

Quando Hitachi ha sostituito il vecchio sistema Hi-Kumo con il [modulo ATW-IOT-01](https://device.report/manual/12211094), ha rotto tutte le integrazioni Home Assistant esistenti per le sue pompe di calore. Il nuovo sistema fa passare tutto da un servizio cloud chiamato [CSNet Manager](https://www.csnetmanager.com), e non c'è nessuna API pubblica, nessuna documentazione, nessun SDK. Solo un'app web.

Ho deciso di farne il reverse engineering e di costruire da zero un'[integrazione Home Assistant completa](https://github.com/mmornati/home-assistant-csnet-home). Non passando settimane a leggere JavaScript a mano e a ricostruire le chiamate HTTP, ma usando l'IA come strumento principale. Ecco come ho fatto, e come potete usare lo stesso metodo per qualsiasi servizio web non documentato.

---

## Passo 1: ispezionare l'applicazione web

La prima cosa che ho fatto è stata aprire il sito CSNet Manager e lanciare i DevTools del browser. La **scheda Rete** è la vostra migliore amica quando fate il reverse engineering di un'applicazione web.

![La pagina di accesso di CSNet Manager](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798706491/blog/blog/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration/csnet_login_page.png.png)

Dopo l'accesso, la dashboard mostra un'interfaccia pulita con le zone di riscaldamento (nel mio caso due, "Bibliothèque" e "Salon") e le loro temperature impostate e attuali:

![La dashboard di CSNet Manager con le due zone, Bibliothèque e Salon](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798706490/blog/blog/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration/csnet_dashboard.png.png)

Ma il vero tesoro è quello che succede dietro le quinte. Filtrando le richieste XHR/Fetch nella scheda Rete, ho visto subito che l'app web chiama diversi endpoint REST, e tutti rispondono in JSON:

| Endpoint | Scopo |
|---|---|
| `/login` | Autenticazione con token XSRF |
| `/data/elements` | **Il principale**: temperature, modalità, allarmi, per tutte le zone |
| `/data/installationdevices` | Dettagli dei dispositivi, stato del riscaldamento, impostazioni, limiti di temperatura |
| `/data/installationalarms` | Allarmi attivi e storico |
| `/data/indoor/heat_setting` | Endpoint POST per cambiare le impostazioni (temperatura, modalità, ecc.) |
| `/data/rooms` | Configurazione delle stanze |
| `/data/installations` | Metadati dell'installazione |
| `/data/user` | Dati del profilo utente |

Aprendo direttamente `/data/elements`, potevo vedere la risposta JSON grezza:

![La risposta JSON grezza di /data/elements, con i campi privati nascosti](https://res.cloudinary.com/blog-mornati-net/image/upload/v1798706489/blog/blog/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration/csnet_api_json_response.png.png)

> **💡 Consiglio:** se fate il reverse engineering di un servizio web, cominciate dalla scheda Rete. Se l'API risponde in JSON (e non in un formato binario proprietario), siete fortunati: il resto del lavoro sarà molto più semplice.

Era la prima "buona notizia": l'API è fatta di semplici chiamate HTTP con risposte JSON. Niente WebSocket, niente GraphQL, nessun protocollo binario offuscato. Solo il buon vecchio REST.

---

## Passo 2: capire i dati, la parte difficile

Ecco un esempio della risposta di `/data/elements` (ripulita dai dati privati):

```json
{
  "status": "success",
  "data": {
    "name": "Maison de Marco",
    "weatherTemperature": 11,
    "elements": [
      {
        "deviceName": "Hitachi PAC",
        "parentName": "Salon",
        "elementType": 1,
        "mode": 1,
        "realMode": 1,
        "onOff": 1,
        "operationStatus": 5,
        "settingTemperature": 18.5,
        "currentTemperature": 23.0,
        "ecocomfort": 1,
        "alarmCode": 0,
        "c1Demand": false,
        "c2Demand": true,
        "silentMode": -1,
        "fanSpeed": -1,
        "doingBoost": false,
        "yutaki": true
      }
    ]
  }
}
```

I nomi dei campi sono abbastanza chiari, ma cosa significano i **valori**? Che differenza c'è tra `elementType: 1` e `elementType: 5`? Cos'è `operationStatus: 5`? A cosa corrisponde `ecocomfort: 1`?

E qui sta la vera sfida: **ho un solo dispositivo, con una sola configurazione**. Due circuiti d'acqua, nessuno scaldabagno, nessuna piscina, nessun ventilconvettore. Per rendere l'integrazione utile a tutti, dovevo supportare configurazioni che non ho. Come si fa a capire dati che non si sono mai visti?

---

## Passo 3: leggere il codice JavaScript. Bingo

La risposta era lì, sotto i miei occhi, nella scheda Sorgenti del browser. I file JavaScript dell'app web CSNet Manager contengono **tutta la logica** per interpretare i dati dell'API. E per fortuna sono poco offuscati.

In un file come `csnet.js` ho trovato esattamente quello che mi serviva:

**Codici dello stato di funzionamento:**

```javascript
// Dal codice JavaScript di CSNet Manager
var OPST_OFF = 0;
var OPST_COOL_D_OFF = 1;
var OPST_COOL_T_OFF = 2;
var OPST_COOL_T_ON = 3;
var OPST_HEAT_D_OFF = 4;
var OPST_HEAT_T_OFF = 5;  // ← il mio "Salon" ha questo valore!
var OPST_HEAT_T_ON = 6;
var OPST_DHW_OFF = 7;
var OPST_DHW_ON = 8;
var OPST_SWP_OFF = 9;
var OPST_SWP_ON = 10;
var OPST_ALARM = 11;
```

**Controllo dei limiti di temperatura:**

```javascript
function validateValue(v, def) {
    if (v != null && v != undefined && v != 0 && v != -1)
        return v;
    return def;
}
```

**Tipi di elemento:**

- `elementType 1` = circuito aria C1 (pompa di calore standard, 8-35 °C)
- `elementType 2` = circuito aria C2
- `elementType 3` = DHW (acqua calda sanitaria)
- `elementType 4` = SWP (piscina)
- `elementType 5` = circuito acqua C1 (Yutaki/Hydro, 20-80 °C)
- `elementType 6` = circuito acqua C2

**Origini degli allarmi**, **costanti per la velocità dei ventilatori**, **tipi OTC (Outdoor Temperature Compensation, la compensazione climatica)**: c'era tutto, scritto chiaramente in JavaScript, in attesa di essere tradotto in Python.

> **💡 L'idea chiave:** quando un servizio web non ha una documentazione dell'API, il codice JavaScript *è* la documentazione. Il browser deve capire i dati per mostrarli, quindi il codice è di fatto un'implementazione di riferimento.

---

## Passo 4: entra in gioco l'IA

Ora arrivava la parte divertente. Invece di leggere a mano migliaia di righe di JavaScript e di riportare in Python ogni costante, ogni condizione, ogni caso limite, ho dato tutto a un'IA.

### L'architetto: Claude Opus

Ho usato **Claude Opus** (disponibile in strumenti come Antigravity e GitHub Copilot) come **architetto**. Ecco cosa gli ho chiesto:

1. **Analizzare i file JavaScript**: capire il modello dei dati, le costanti, la logica
2. **Incrociarli con le risposte JSON dell'API**: collegare ogni campo al suo significato
3. **Progettare l'architettura dell'integrazione Home Assistant**: entità, sensori, coordinator, config flow
4. **Creare issue GitHub dettagliate**: ognuna una user story con criteri di accettazione, note tecniche e dettagli di implementazione

L'IA ha prodotto una suddivisione ordinata in fasi:

| Fase | Tema | Esempi di issue |
|---|---|---|
| **Fase 1** | Funzioni HVAC di base | Entità climate, controllo della temperatura, cambio di modalità, limiti di temperatura dinamici |
| **Fase 2** | Sensori e monitoraggio | Sensori di temperatura, allarmi, stato del dispositivo, stato di funzionamento |
| **Fase 3** | Funzioni avanzate | Modalità silenziosa, velocità dei ventilatori, OTC, scaldabagno, piscina |

Ogni issue era più o meno così:

> **[Enhancement] Aggiungere il supporto della modalità silenziosa** (#64)
>
> **Cosa:** aggiungere il controllo della modalità silenziosa in base al campo `silentMode` dell'API elements
>
> **Note tecniche:** il JavaScript usa `silentMode: 0` per spento e `silentMode: 1` per acceso. Il valore `-1` indica che la funzione non è disponibile per questo dispositivo.
>
> **Criteri di accettazione:**
> - Un'entità switch che attiva o spegne la modalità silenziosa
> - L'entità viene creata solo quando silentMode ≠ -1
> - Il cambio invia una POST a `/data/indoor/heat_setting` con il parametro `silentMode`

Potete vedere tutte queste issue nella [pagina delle issue su GitHub](https://github.com/mmornati/home-assistant-csnet-home/issues?q=is%3Aissue+state%3Aclosed).

---

## Passo 5: lo sviluppo guidato dall'IA

Con l'architettura definita e le issue create, sono passato alla **fase di implementazione**. Ecco il metodo che ho seguito per tutto il progetto:

### Il modello architetto + sviluppatore

```text
┌──────────────────────────────────────────────────────────┐
│  Claude Opus (Architetto)                                │
│  • Analizza il codice JS e le risposte JSON              │
│  • Progetta l'architettura                               │
│  • Crea issue dettagliate, con criteri di accettazione   │
└──────────────────────┬───────────────────────────────────┘
                       │ Issue dettagliate
                       ▼
┌──────────────────────────────────────────────────────────┐
│  Claude Sonnet / Copilot (Sviluppatore)                  │
│  • Implementa ogni issue in una PR                       │
│  • Scrive gli unit test                                  │
│  • Segue le decisioni di architettura                    │
└──────────────────────┬───────────────────────────────────┘
                       │ Pull request
                       ▼
┌──────────────────────────────────────────────────────────┐
│  Io (code review + test)                                 │
│  • Rileggo ogni PR                                       │
│  • Provo sull'hardware reale                             │
│  • Confronto con l'app web CSNet Manager                 │
│  • Unisco o chiedo modifiche                             │
└──────────────────────────────────────────────────────────┘
```

**Perché due modelli?** Usare un modello molto capace (Claude Opus) per l'architettura e uno più veloce ed economico (Claude Sonnet, GitHub Copilot) per l'implementazione tiene i costi ragionevoli senza perdere qualità. L'architetto produce specifiche così dettagliate che un modello meno potente riesce a implementarle con precisione.

Per ogni issue:

1. L'IA che scrive il codice crea un feature branch
2. Implementa il codice seguendo le specifiche dell'issue
3. Scrive gli unit test
4. Crea una PR con la descrizione di tutte le modifiche
5. Io rileggo il codice, lo provo sulla mia vera pompa di calore Hitachi e lo unisco

Potete vedere tutta la storia nelle [pull request](https://github.com/mmornati/home-assistant-csnet-home/pulls?q=is%3Apr+is%3Aclosed): ogni PR è una sola funzione o una sola correzione, con una descrizione chiara di cosa è stato fatto e perché.

---

## Passo 6: migliorare con la community, l'arma segreta

È qui che il progetto ha preso vita davvero. Costruire la prima integrazione era una cosa. Farla funzionare per **tutti** era un'altra.

Vi ricordate la sfida di prima? Ho una sola configurazione (due circuiti d'acqua, nessuno scaldabagno, nessuna piscina). Come si supporta hardware che non si possiede?

**La risposta: la community.**

Poche settimane dopo la prima versione su [HACS](https://hacs.xyz/), 4-5 utenti con configurazioni Hitachi diverse hanno cominciato a provarla regolarmente e a raccontarmi i risultati. Ogni nuovo tester era come trovare un pezzo del puzzle che non potevo comprare:

- 🔥 **Un utente aveva l'acqua calda sanitaria (DHW)** → abbiamo scoperto `elementType: 3` e il campo `settingTempDHW`, e poi costruito l'entità scaldabagno
- 🏊 **Un altro aveva il riscaldamento della piscina** → abbiamo trovato `elementType: 4`, con il suo intervallo 24-33 °C
- 🌡️ **Un utente con una Yutaki S2 + un boiler Yutampo** ([#52](https://github.com/mmornati/home-assistant-csnet-home/issues/52)) → ha confermato che l'integrazione funziona con i circuiti d'acqua (`elementType: 5` e `6`)
- 💨 **Qualcuno con dei ventilconvettori** ha segnalato velocità diverse ([#127](https://github.com/mmornati/home-assistant-csnet-home/issues/127)) → abbiamo aggiunto i due modelli di velocità, vecchio e standard
- 📊 **Gli utenti hanno chiesto più sensori** (dati del compressore, temperature esterne, velocità delle pompe) → abbiamo mostrato più dati dell'endpoint `installationdevices`

Ogni volta che qualcuno scriveva "Ho questa configurazione ed ecco il mio JSON di `elements`", sapevo che potevamo ampliare il supporto. La risposta JSON di `/data/elements` è diventata la nostra **lingua comune per il debug**: ogni utente poteva copiarla dal suo browser e condividerla (nascondendo i dati privati) per aiutare a riconoscere i campi sconosciuti.

> **Il vero momento "eureka":** ogni volta che qualcuno diceva "Ho questo impianto e posso provare", sembrava di sbloccare un nuovo livello. Senza questi volontari non avremmo mai potuto provare la piscina o i ventilconvettori.

I tester hanno anche aiutato a trovare bug nascosti: temperature lette male ([#137](https://github.com/mmornati/home-assistant-csnet-home/issues/137)), stato di funzionamento sbagliato ([#122](https://github.com/mmornati/home-assistant-csnet-home/issues/122)), problemi nella gestione delle credenziali ([#153](https://github.com/mmornati/home-assistant-csnet-home/issues/153)).

---

## Il risultato

Oggi l'[integrazione Hitachi CSNet Home](https://github.com/mmornati/home-assistant-csnet-home) è un componente personalizzato completo per Home Assistant, con:

- **Entità climate** per zona, con modalità HVAC (caldo/freddo/spento), preset (comfort/eco) e controllo della temperatura
- **Entità scaldabagno** con modalità eco/performance
- **Più di 40 sensori** per temperature, stato di funzionamento, allarmi, dati del compressore e altro
- **Funzioni avanzate**: modalità silenziosa, velocità dei ventilatori, monitoraggio OTC (compensazione climatica)
- **Sistema di allarmi** con notifiche persistenti e storico
- **Supporto multizona** per i circuiti aria e acqua C1/C2

I numeri che raccontano la storia:

| Misura | Valore |
|---|---|
| Issue chiuse | più di 166 |
| Release | 29 |
| Contributori | 11 |
| Codice Python | ~5.000 righe (integrazione + test) |
| CI/CD | più di 32 combinazioni di test su più di 7 versioni di HA |
| HACS | ✅ Disponibile |

---

## IA o lavoro a mano: il fattore tempo

Voglio essere onesto su cosa ha fatto e cosa non ha fatto l'IA in questo progetto.

### Dove l'IA è stata eccellente

- **Traduzione del codice (JS → Python):** l'IA leggeva il JavaScript, capiva la logica e produceva il Python equivalente in pochi minuti. A mano ci sarebbero volute ore
- **Riconoscimento di schemi:** collegare nomi di campi poco chiari a costanti sensate, in migliaia di righe di JS
- **Codice di base:** struttura dell'integrazione, config flow, piattaforme delle entità, tutta l'impalcatura che richiede tempo ma segue schemi chiari
- **Divisione in issue:** trasformare un progetto complesso in user story ben strutturate e realizzabili

### Cosa l'IA non poteva fare

- **Provare l'hardware reale.** Solo i dispositivi veri collegati al cloud CSNet possono confermare che l'integrazione funziona
- **Capire i casi limite da un solo esempio.** L'IA poteva collegare `elementType: 1` a "circuito aria", ma non poteva sapere che `elementType: 5` codifica la temperatura in modo diverso (moltiplicata per 10) senza vedere la logica JS
- **Sostituire il dialogo con la community.** Capire che alcuni utenti hanno vecchi ventilconvettori con velocità diverse ha richiesto conversazioni umane e debug

### Il confronto dei tempi

- **Con l'IA:** integrazione di base in **2-3 giorni**. Completa e migliorata con la community in **qualche settimana**
- **Senza IA (stima):** per l'integrazione di base servirebbero **2-3 settimane** per leggere JavaScript, capire i protocolli e scrivere Python a mano. Con tutte le funzioni? **Mesi.**

L'IA non ha risparmiato l'80% del *pensare*: ha risparmiato l'80% dello *scrivere e tradurre*. Il lavoro umano è rimasto essenziale: decidere l'architettura, rileggere il codice, provare sull'hardware reale e lavorare con la community.

---

## Tocca a voi: una ricetta per il reverse engineering di un servizio web

Se volete usare questo metodo con un altro servizio web non documentato, ecco i passi:

### 1. 🔍 Ispezionare il traffico di rete

- Aprite i DevTools → scheda Rete
- Usate l'app web e individuate le chiamate all'API
- Cercate risposte JSON: è il caso migliore

### 2. 📖 Leggere il codice JavaScript

- Cercate nella scheda Sorgenti del JS non minificato
- Usate `prettier` o il vostro IDE per formattare il codice minificato
- Cercate costanti, enum, funzioni di conversione

### 3. 🤖 Dare tutto a un'IA

- Date all'IA: il codice JavaScript + esempi di risposte JSON + il contesto su cosa fa l'app web
- Chiedetele di collegare ogni campo, individuare il modello dei dati e scrivere una specifica tecnica
- Usate un modello capace (Claude Opus, GPT-5.x) per questa analisi

### 4. 📋 Creare issue strutturate

- Chiedete all'IA di produrre issue GitHub dettagliate a partire dalla specifica
- Ogni issue = una funzione, con criteri di accettazione e note tecniche
- Organizzatele in fasi (prima le funzioni di base, poi i miglioramenti)

### 5. 💻 Implementare con l'aiuto dell'IA

- Usate un'IA per il codice (Claude Sonnet, Copilot) per implementare ogni issue
- Tenete le PR piccole e mirate
- **Rileggete sempre il codice voi stessi**: l'IA fa errori difficili da vedere

### 6. 👥 Pubblicare presto e ascoltare la community

- Non aspettate la perfezione
- Chi ha configurazioni diverse troverà cose che voi non avreste mai visto
- Rendete facile la condivisione dei dati (risposte JSON, log di debug)

---

## Per finire

Quello che ho costruito con l'IA si poteva fare benissimo a mano. Ispezionare le chiamate di rete, leggere JavaScript, capire i formati dei dati: è normale reverse engineering. Gli sviluppatori lo fanno da decenni.

Ma i tempi sono completamente diversi. Quello che con l'IA ha richiesto giorni, senza avrebbe richiesto settimane. L'IA si è occupata della parte noiosa (leggere migliaia di righe di JavaScript, collegare le costanti, generare il codice di base), mentre io mi concentravo su quello che gli umani fanno meglio: architettura, test e collaborazione con la community.

La vera magia non era solo l'IA. Era l'unione tra uno sviluppo accelerato dall'IA e una community di 4-5 utenti appassionati, ognuno con la sua configurazione Hitachi, che hanno dato riscontri regolari, provato le funzioni che servivano a loro e aiutato l'integrazione a passare da un prototipo a qualcosa che funziona davvero per tutti.

---

**Link:**

- 📦 **Repository:** [github.com/mmornati/home-assistant-csnet-home](https://github.com/mmornati/home-assistant-csnet-home)
- 📚 **Documentazione:** [mmornati.github.io/home-assistant-csnet-home](https://mmornati.github.io/home-assistant-csnet-home)
- 💬 **Discussioni:** [GitHub Discussions](https://github.com/mmornati/home-assistant-csnet-home/discussions)
- 🛒 **HACS:** cercate "csnet home" o "Hitachi"

*Avete già fatto il reverse engineering di un servizio web con l'IA? Avete trovato un dispositivo solo cloud che aveva bisogno di un'integrazione locale? Mi piacerebbe leggere la vostra esperienza: lasciate un commento o aprite una discussione sul repository!*
