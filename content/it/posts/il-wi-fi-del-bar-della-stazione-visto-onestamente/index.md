---
title: "Attacchi ordinari, episodio 17: il Wi-Fi del bar della stazione, visto onestamente"
categories:
- security
tags:
- security
- wi-fi
- evil-twin
- travel
- phishing
- ordinary-attacks
date: '2027-01-17T08:00:00+01:00'
draft: false
slug: il-wi-fi-del-bar-della-stazione-visto-onestamente
translationKey: ordinary-attacks-17
series:
- Attacchi ordinari
series_order: 17
cover: cover.jpg
showHero: true
description: "Venti minuti prima del treno, due reti al bar della stazione, Bar Ospiti e Bar Ospiti 5G, e una pagina di benvenuto che ti chiede di accedere con il tuo account di posta; solo che il bar non ha mai creato quella rete. Uno sguardo onesto sul Wi-Fi pubblico: grazie alla cifratura, un vicino vede i nomi dei siti che visiti, non quello che leggi o scrivi; i rischi veri sono altrove, come le reti false per cui un uomo è stato incriminato in Australia nel 2024, che chiedevano ai passeggeri di aeroporti e aerei le credenziali della posta. Perché \"mai usare il Wi-Fi pubblico\" è un consiglio superato, e l'unica regola che lo sostituisce."
summary: "\"Mai usare il Wi-Fi pubblico\" era un buon consiglio nel 2010. Oggi quasi tutto è cifrato, e i pericoli veri sono una rete gemella che chiede la tua password, una cartella condivisa con tutta la sala, e un portatile che si collega a tutto ciò che ha un nome familiare."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 17 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Bar della stazione, venti minuti prima del treno. Apri il portatile. Due reti: **Bar-Ospiti**, e **Bar-Ospiti-5G**, con un segnale migliore. Un adesivo sul tavolo dice perfino "Wi-Fi più veloce: Bar-Ospiti-5G".

Scegli la più veloce. Si apre una pagina di benvenuto, con i colori del bar: *Benvenuto! Per collegarti, accedi con il tuo account di posta.* Due campi: indirizzo e-mail, password della posta.

Il bar non ha mai creato quella rete. E una pagina di Wi-Fi non ha mai bisogno della password della tua posta.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-17-le-wifi/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 17: il Wi-Fi del bar della stazione" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 121 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa succede davvero

- **Prima, la buona notizia.** Oggi la grandissima parte delle pagine web viene caricata in HTTPS, il lucchetto nella barra degli indirizzi: il [Transparency Report di Google](https://transparencyreport.google.com/https/overview) mostra caricamenti cifrati in Chrome ben sopra il 90% su tutte le piattaforme principali. Su un Wi-Fi condiviso, un vicino (o il gestore del bar) può vedere **quali siti** visiti, ma non cosa ci leggi, scrivi o scarichi. L'immagine dell'hacker al tavolo accanto che legge le tue e-mail è, in gran parte, un ricordo.
- **Il vero rischio: la rete falsa.** A giugno 2024, la polizia federale australiana ha [incriminato un uomo](https://afp.gov.au/news-centre/media-release/man-charged-over-creation-evil-twin-free-wifi-networks-access-personal) accusato di aver creato finti Wi-Fi gratuiti, dei "gemelli malvagi", in diversi aeroporti e su voli nazionali. Chi si collegava finiva su una pagina che chiedeva di accedere con la propria posta o con un social. Secondo la polizia, sui suoi dispositivi sono state trovate decine di credenziali di altre persone. (Sono accuse; il caso è davanti ai giudici.) Il punto di partenza: il personale di una compagnia aerea ha notato una rete sospetta durante un volo.

Il pericolo quindi non è il Wi-Fi in sé. È la pagina che chiede quello che non ha motivo di chiedere.

## Come funziona, senza gergo

Quello che viaggia sul Wi-Fi del bar è come una lettera in una **scatola chiusa a chiave**: tutti vedono l'indirizzo sulla scatola (il nome del sito), nessuno la può aprire senza la chiave. È quello che fa il lucchetto.

Gli attacchi che funzionano aggirano la scatola:

```mermaid
flowchart LR
  Y[Il tuo portatile] --> R[Rete vera: Bar-Ospiti]
  Y --> T[Rete gemella: Bar-Ospiti-5G]
  T --> P[Finta pagina di benvenuto]
  P --> X[La password della tua posta, a loro]
  R --> S[Siti: lucchetto, nomi visibili]
```

1. **La rete gemella.** Chiunque può creare una rete con qualsiasi nome, basta un telefono in uno zaino. La sua pagina di benvenuto chiede una password "per collegarti": il furto è quello.
2. **I vicini.** Su alcune reti ospiti tutti i dispositivi possono parlarsi. Una cartella lasciata in condivisione, o un vecchio servizio in ascolto sul portatile, è alla portata di tutta la sala.
3. **Il collegamento automatico.** Il portatile ricorda tutte le reti a cui si è collegato. Una rete che si chiama come quella del tuo ultimo hotel, e ci si collega da solo, senza chiedere.

Ecco perché il vecchio consiglio, *mai usare il Wi-Fi pubblico*, è superato. Quello nuovo è più semplice: **non scrivere mai una password in una pagina di Wi-Fi**.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Cosa trapela su una rete aperta con HTTPS**: le query DNS (salvo DoH/DoT), lo SNI dell'handshake TLS (finché ECH non sarà diffuso), gli indirizzi IP, il volume e il ritmo del traffico. Non il contenuto, non i percorsi, non i cookie.
- **HSTS e la sua preload list** impediscono il ritorno a HTTP sui siti che li usano; il captive portal è l'unico momento in cui l'utente accetta una pagina in HTTP semplice, ed è per questo che le reti gemelle lo usano.
- **Evil twin / access point pirata**: stesso SSID o un nome simile, segnale più forte, phishing tramite captive portal. Lato gestore, rilevamento con il WIDS / la rogue AP detection del controller.
- **Isolamento dei client** (AP isolation) sulle reti ospiti per bloccare il traffico tra dispositivi; lato portatile, il profilo "rete pubblica" del sistema spegne rilevamento e condivisione.
- **OWE (Wi-Fi Enhanced Open)** cifra il traffico di ogni client su una rete aperta senza password; non autentica l'access point, quindi non ferma una gemella.
- **Reti salvate**: sfoltire l'elenco, disattivare il collegamento automatico alle reti aperte; per i dispositivi aziendali, imporlo via policy.
- **VPN**: utile per raggiungere gli strumenti interni e nascondere i metadati DNS/SNI alla rete locale; non protegge una password scritta in una pagina di phishing.
</details>

## Perché funziona

- **"Più veloce", "5G", "Gratis"**: scegliamo la rete che suona meglio, e la gemella suona sempre meglio.
- **Le pagine di benvenuto sono normali.** Hotel, treni e aeroporti ci hanno insegnato a compilare un modulo per avere Internet.
- **Accedi con…** Siamo abituati ai pulsanti che usano la posta o l'account social per accedere altrove, quindi una pagina che lo chiede non stupisce.
- **La fretta.** Venti minuti prima del treno, vuoi la connessione, non un ragionamento.
- **I nostri dispositivi vogliono aiutarci.** Collegamento automatico e condivisione sono funzioni utili, finché non lo sono più.

## I segnali

- **Due reti** con un nome quasi identico, di cui una "più veloce" o "5G" che il personale non conosce.
- Una pagina di benvenuto che chiede la password della **posta, di un social o dell'account di lavoro**.
- Una pagina di benvenuto che **non è sul dominio abituale** del bar, o che chiede un numero di carta "per verifica".
- Il portatile **si collega da solo** a una rete che non ricordi di aver scelto.
- Un avviso del browser su un **certificato**, su un sito che usi tutti i giorni.

## Cosa fare

**Per te**
1. **Chiedi al personale il nome esatto della rete**, e controlla che sia quella a cui ti colleghi.
2. **Non scrivere mai una password in una pagina di Wi-Fi.** Al massimo un indirizzo e-mail, un numero di camera, un codice del biglietto; mai la password di qualcosa.
3. Per le cose delicate (banca, pratiche, salute), usa l'**hotspot del telefono**: è la tua rete.
4. Ogni tanto, **cancella le reti salvate** che non usi più, e disattiva il collegamento automatico alle reti aperte.

**Per il tuo team o la tua azienda**
1. Portatili aziendali con **condivisione e rilevamento spenti** sulle reti pubbliche (il profilo "rete pubblica").
2. Una **VPN aziendale** per gli strumenti interni, così niente di interno viene mai raggiunto direttamente da un bar.
3. Date ai colleghi che viaggiano **l'unica regola**: nessuna password in una pagina di Wi-Fi, e segnalare ogni pagina che ne chiede una.

**Se il Wi-Fi lo gestisci tu** (bar, hotel, ospiti in ufficio)
1. **Isola gli ospiti** tra loro sulla rete ospiti.
2. **Sorveglia le reti gemelle** con la rogue AP detection del controller, ed esponi il nome esatto della rete dove i clienti lo vedono.
3. Preferisci un **Wi-Fi aperto cifrato** (Enhanced Open) se l'hardware lo permette, e non chiedere mai una password nella tua pagina di benvenuto.

## Se è già successo

- **Cambia subito la password** scritta nella pagina di Wi-Fi, da un'altra rete, e ovunque l'avessi riutilizzata.
- **Attiva l'autenticazione a due fattori** su quell'account se non c'era, e controlla le sessioni attive e le opzioni di recupero.
- **Dimentica la rete** sul dispositivo così non ci si ricollega.
- **Avvisa il bar** (o la compagnia aerea, l'hotel): forse non sanno che da loro gira una gemella.
- Se era un account di lavoro, **avvisa subito l'informatica**: è una password rubata, non un Wi-Fi scadente.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **L'Escale** è esattamente questo episodio, visto dal lato del bar e solo in modalità audit: in **1. What you really see** leggi una cattura e scopri che i viaggiatori mostrano solo i nomi dei siti, in **2. The twin** segui un adesivo "Wi-Fi più veloce" fino a una rete che il bar non ha mai creato e la fai rimuovere, in **3. The neighbours** chiudi il passaggio tra ospiti, e in **4. Before the train** fai pulizia nelle reti salvate del tuo portatile. Il percorso **On the road** collega tutto ai QR code e ai messaggi che imitano un servizio noto.

{{< alert "circle-info" >}}
**Da ricordare**

- Sul Wi-Fi del bar, un vicino vede quali siti, non cosa ci fai.
- Il vero pericolo è una pagina che chiede una password "per collegarti".
- Mai una password in una pagina di Wi-Fi. L'hotspot del telefono per le cose delicate.
{{< /alert >}}

*Prossimo episodio, martedì: la password rubata quattro anni fa.*

## Fonti

- Google, [La crittografia HTTPS sul Web, Transparency Report](https://transparencyreport.google.com/https/overview)
- Australian Federal Police, [Man charged over creation of 'evil twin' free WiFi networks to access personal data](https://afp.gov.au/news-centre/media-release/man-charged-over-creation-evil-twin-free-wifi-networks-access-personal) (giugno 2024)
