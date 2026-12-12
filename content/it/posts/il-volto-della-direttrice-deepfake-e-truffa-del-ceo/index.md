---
title: "Attacchi ordinari, episodio 16: il volto della direttrice, deepfake e truffa del CEO"
categories:
- security
tags:
- security
- deepfake
- ceo-fraud
- social-engineering
- ai
- ordinary-attacks
date: '2027-01-15T08:00:00+01:00'
draft: false
slug: il-volto-della-direttrice-deepfake-e-truffa-del-ceo
translationKey: ordinary-attacks-16
series:
- Attacchi ordinari
series_order: 16
cover: cover.jpg
showHero: true
description: "Un messaggio della direttrice generale su un'operazione riservata, una videochiamata in cui la direttrice, il direttore finanziario e un avvocato sono sullo schermo, e quindici bonifici da fare oggi senza dirlo a nessuno; solo che tutti nella chiamata sono falsi. Nel 2024 un dipendente di una società di ingegneria ha inviato così circa 25 milioni di dollari; nel 2025 la voce clonata di un ministro italiano ha chiamato degli imprenditori per chiedere soldi, e uno di loro ha pagato circa un milione di euro. Perché vedere non è più una prova, perché la truffa passa sempre da un canale che controlla il truffatore, e le tre abitudini che la fermano: riattaccare, richiamare un numero che hai già, e far firmare una seconda persona."
summary: "Un volto e una voce ormai si fabbricano con pochi minuti di video. Come una videochiamata truccata è costata 25 milioni di dollari a una società, come la voce clonata di un ministro ha raccolto un milione di euro, e perché la difesa non è riconoscere il falso ma verificare su un canale che controlli tu."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 16 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Un messaggio della direttrice generale, sulla solita app di messaggistica, con la sua foto: *Operazione riservata, molto delicata. Entra subito nella videochiamata. Non una parola con nessuno prima della firma.*

Entri. Sullo schermo: la direttrice, il direttore finanziario, un avvocato che non conosci. I volti sono quelli giusti, le voci pure, la direttrice fa perfino la battutina che fa sempre. L'operazione viene spiegata in fretta, i tempi sono stretti: quindici bonifici, oggi, verso conti che ti verranno mandati.

Tutti nella chiamata sono falsi. L'unica persona vera della riunione sei tu.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-16-le-visage/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 16: il volto della direttrice" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 108 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Una società di ingegneria, 2024.** A gennaio 2024, un dipendente dell'ufficio di Hong Kong di Arup, società di ingegneria britannica, riceve un messaggio su una "transazione riservata" che sembra arrivare dal direttore finanziario del gruppo. All'inizio è diffidente, poi entra in una videochiamata in cui il direttore finanziario e diversi colleghi compaiono e parlano. Dopo la chiamata fa [15 bonifici per un totale di 200 milioni di dollari di Hong Kong, circa 25 milioni di dollari](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/), verso cinque conti. Arup ha confermato che sono state usate "voci e immagini false". La truffa è venuta alla luce solo quando il dipendente ha poi contattato la sede centrale.
- **Italia, 2025.** A febbraio 2025, diversi imprenditori italiani ricevono chiamate da quella che sembra la voce del ministro della Difesa, che chiede soldi urgenti per liberare dei giornalisti rapiti all'estero, da rimborsare poi dallo Stato. Il ministro ha dato l'allarme pubblicamente appena l'ha saputo; [una persona aveva pagato circa un milione di euro](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme), che la polizia è poi riuscita a bloccare.

In entrambi i casi, chi ha pagato non era sprovveduto. Ha visto o sentito qualcuno di cui aveva ogni motivo di fidarsi.

## Come funziona, senza gergo

Oggi **un volto e una voce si fabbricano con pochi minuti di video o di audio**: un'intervista, un intervento a un convegno, un video pubblicato su un social. Il risultato non è perfetto, ma su uno schermo piccolo, di fretta, con una "connessione pessima" come scusa, basta. **Vedere non è più una prova.**

Quello che la truffa non può falsificare è il **canale**. Arriva sempre da un canale che controlla il truffatore: il suo messaggio, il suo link alla chiamata, il suo numero di telefono. Finché resti dentro quel canale, tutto conferma tutto.

```mermaid
flowchart LR
  M[Il loro messaggio] --> L[Il loro link alla videochiamata]
  L --> F[Volti e voci falsi]
  F --> T[Bonifici]
  M -. esci dal canale .-> C[Richiama il numero che hai già]
  C --> R[La persona vera: mai chiesto]
  C --> S[Una seconda persona firma]
```

La verifica quindi non è mai "sembra vero?", ma **"ho verificato su un canale che controllo io?"**: riattacca, richiama il numero che hai già in rubrica o nell'elenco aziendale, e fai approvare da una seconda persona. Un falso perfetto non sopravvive a una richiamata.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Non contare sul rilevamento**: i rilevatori di deepfake sono una corsa agli armamenti; un processo che ignora l'aspetto della chiamata è robusto per costruzione.
- **Verifica fuori banda** per ogni pagamento, cambio di beneficiario, reset di credenziali o export di dati chiesto a voce o in video: richiamata a un numero dell'elenco aziendale, mai a quello della richiesta.
- **Fallo rispettare dagli strumenti**: doppia approvazione nel sistema di pagamento, periodo di attesa sui nuovi beneficiari, soglie che fanno scattare un secondo controllo. L'eccezione per "urgente e riservato" è la vulnerabilità.
- **Riduci la materia prima**: le lunghe registrazioni pulite di voce e volto dei dirigenti sono dati di addestramento. Non puoi toglierle tutte, ma nessun processo deve dipendere dal riconoscere una voce.
- **Segreti condivisi** per dirigenti e assistenti (una domanda a cui solo la persona vera sa rispondere), rinnovati e mai scritti nella chat dove arriva la richiesta.
- **Segnala e condividi**: queste campagne colpiscono più aziende insieme; avvisa subito la banca (un bonifico a volte si può richiamare nelle prime ore) e la Polizia Postale.
</details>

## Perché funziona

- **L'autorità.** Chiede la capa, la capa è sullo schermo. Dire di no sembra insubordinazione.
- **Il segreto.** "Non una parola con nessuno" ti isola proprio dalle persone che vedrebbero il problema.
- **L'urgenza.** "Oggi, prima della chiusura." Niente tempo per pensare, niente tempo per chiamare.
- **La pressione del gruppo.** Più persone nella chiamata, tutte d'accordo: è difficile essere quello o quella che dubita.
- **Ci fidiamo dei nostri sensi.** Per migliaia di anni, un volto e una voce noti hanno voluto dire che la persona era lì.

## I segnali

- Una richiesta che combina **soldi, urgenza e segreto**: questa combinazione da sola è il segnale.
- Un **canale nuovo**: un account di messaggistica personale, un link a una chiamata che non avevi in agenda, un numero sconosciuto.
- La persona **evita lo scambio**: immagine sempre uguale, poco botta e risposta, "connessione pessima".
- Una richiesta di **saltare la procedura**: "non serve passare dall'amministrazione", "firmo le carte dopo".
- Per un parente: una **chiamata di panico** per soldi, da un numero sconosciuto, "non dirlo a mamma e papà".

## Cosa fare

**Per te**
1. Concorda una **parola d'ordine di famiglia**, una domanda o una parola che conoscete solo voi, da usare quando qualcuno chiama in preda al panico chiedendo soldi.
2. Se un parente o "la banca" chiama per dei soldi: **riattacca e richiama** il numero che hai già.
3. Rendi i tuoi profili **meno pubblici** se pubblichi molti video: non è una garanzia, è meno materiale.

**Per il tuo team o la tua azienda**
1. **Nessun bonifico solo su una chiamata o un messaggio.** Sempre una richiamata a un numero noto, preso dall'elenco aziendale.
2. **Due persone** per ogni bonifico sopra una soglia, e per ogni cambio di coordinate bancarie.
3. Dite a tutti, ad alta voce, che **rifiutare una richiesta urgente del capo per verificarla è la mossa giusta**, e che il capo li ringrazierà.

**Se sei tecnico**
1. Rendi doppia approvazione e richiamata **obbligatorie negli strumenti di pagamento**, non facoltative in una policy.
2. Aggiungi un **ritardo sui nuovi beneficiari**, e allarmi quando un bonifico importante va verso un conto mai usato.
3. Togli dal processo ogni **eccezione "urgente e riservato"**.

## Se è già successo

- **Chiama subito la banca**: un bonifico a volte si può bloccare o richiamare se agisci entro poche ore.
- **Sporgi denuncia** alla Polizia Postale, con tutti i messaggi, numeri e link.
- **Avvisa la persona vera** di cui è stata usata l'identità, e il resto dell'azienda: la stessa campagna spesso prende di mira più persone.
- **Conserva tutto**: cronologia della chat, registro delle chiamate, e-mail; aiutano l'indagine e la banca.
- Dopo, **non dare la colpa al dipendente**: cambia il processo che ha permesso a una sola persona di mandare soldi su una chiamata.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 23: the director's face** si ispira alla truffa del 2024. In **1. Strictly confidential** leggi le intestazioni della richiesta, in **2. The callback** richiami la vera direttrice al numero giusto e blocchi i bonifici, e in **3. Two signatures** fissi le regole che un falso perfetto non può superare.

{{< alert "circle-info" >}}
**Da ricordare**

- Un volto e una voce si falsificano. Vedere non è più una prova.
- Soldi + urgenza + segreto = stop.
- Riattacca, richiama un numero che hai già, e fai firmare una seconda persona.
{{< /alert >}}

*Prossimo episodio, domenica: il Wi-Fi del bar della stazione, visto onestamente.*

## Fonti

- Fortune, [A deepfake 'CFO' tricked the British design firm behind the Sydney Opera House in $25 million fraud](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/) (maggio 2024)
- Euronews, [Scammers clone Italian defence minister's voice with AI in ransom scheme](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme) (febbraio 2025)
