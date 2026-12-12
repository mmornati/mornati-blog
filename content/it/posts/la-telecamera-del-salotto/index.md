---
title: "Attacchi ordinari, episodio 11: la telecamera del salotto"
categories:
- security
tags:
- security
- cybersecurity
- iot
- cameras
- smart-home
- privacy
- ordinary-attacks
date: '2027-01-05T08:00:00+01:00'
draft: false
slug: la-telecamera-del-salotto
translationKey: ordinary-attacks-11
series:
- Attacchi ordinari
series_order: 11
cover: cover.jpg
showHero: true
description: "Domenica sera, una notifica: nuovo accesso all'account della tua telecamera, da una città dove non sei mai stato. La telecamera inquadra il salotto dove giocano i bambini. Nel 2016 centinaia di migliaia di telecamere e videoregistratori sono stati presi con una sessantina di password di fabbrica e hanno fatto cadere grandi siti web; nel 2021 un solo account di assistenza presso un produttore poteva vedere più di 150.000 telecamere di clienti. Le chiavi che ha davvero una telecamera di casa, quelle che controlli tu, e i cinque minuti che chiudono la maggior parte."
summary: "Una telecamera di casa ha più chiavi di quanto il suo proprietario pensi: la password di fabbrica, quella dell'account, le condivisioni dimenticate, e il cloud del produttore. Cosa è successo con la botnet di telecamere del 2016 e l'intrusione presso un produttore nel 2021, e la routine di cinque minuti che chiude le porte che controlli tu."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 11 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Domenica, 21:14. Il telefono vibra: una notifica dall'app della telecamera. *Nuovo accesso al tuo account: Cracovia, Polonia, Chrome su Windows.* Non sei mai stato a Cracovia.

La telecamera è in salotto. L'hai comprata due anni fa per controllare il cane durante il giorno, poi è rimasta lì. I bambini ci giocano. L'app mostra l'immagine in diretta, come sempre. Niente di strano. Ed è proprio questa la domanda: se qualcun altro stesse guardando, cambierebbe qualcosa?

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-11-la-camera/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 11: la telecamera del salotto" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 102 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Lo sciame di telecamere, 2016.** Un malware chiamato Mirai scandagliava Internet in cerca di telecamere, videoregistratori e router, e provava ad accedere con [una breve lista di una sessantina di nomi utente e password di fabbrica](https://www.cisa.gov/ncas/alerts/TA16-288A) (`admin/admin`, `root/12345`…). Centinaia di migliaia di dispositivi hanno risposto. Il 21 ottobre 2016, tutti insieme, hanno sommerso Dyn, un'azienda che dice ai browser dove si trovano i siti web, e [grandi siti sono rimasti irraggiungibili per ore](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/) negli Stati Uniti e in Europa. I proprietari delle telecamere non si sono accorti di niente.
- **Le chiavi del produttore, 2021.** A marzo 2021 degli intrusi sono entrati in Verkada, un produttore di telecamere di sicurezza collegate al cloud, da un account di assistenza, e poi hanno ottenuto un accesso da amministratore. Secondo la Federal Trade Commission americana, [potevano vedere più di 150.000 telecamere di clienti in diretta](https://www.bleepingcomputer.com/news/security/verkada-to-pay-295m-for-security-failures-leading-to-breaches/): ospedali, scuole, carceri, aziende. Verkada contesta le dimensioni ma nel 2024 ha chiuso un accordo con la FTC: 2,95 milioni di dollari e un programma di sicurezza.

Il primo caso è la porta lasciata aperta. Il secondo, una porta che non vedi. La maggior parte delle telecamere di casa ha entrambe.

## Come funziona, senza gergo

Una telecamera di casa ha più chiavi di quanto il suo proprietario pensi:

1. **La password di fabbrica**, sulla telecamera stessa. Sui modelli vecchi o economici è la stessa per tutti gli esemplari, stampata nel manuale. Se non è mai stata cambiata e la telecamera è raggiungibile da Internet, un robot la troverà.
2. **La password del tuo account**, sull'app del produttore. Se è riutilizzata da un altro sito che ha subito una fuga di dati ([episodio 6](/it/una-password-mille-porte/)), chiunque può entrare al posto tuo, da Cracovia o da dove vuole. È quello che diceva la notifica.
3. **Le condivisioni**: il vecchio telefono venduto ancora collegato, la tata invitata due estati fa, un vecchio coinquilino, un parente che se n'è andato. Ogni condivisione è una chiave che hai dato.
4. **Il cloud del produttore.** Il video passa spesso dai suoi server. Il suo personale, i suoi strumenti di assistenza e la sua sicurezza sono una chiave che non hai in mano.

```mermaid
flowchart LR
  F[Password di fabbrica] --> CAM((Telecamera))
  A[Password dell'account] --> CAM
  S[Condivisioni dimenticate] --> CAM
  M[Cloud del produttore] -.-> CAM
```

La quarta non la controlli. Le prime tre sì, e anche **dove guarda la telecamera**: una telecamera sulla porta d'ingresso è uno strumento di sicurezza; una telecamera sulla cameretta dei bambini o sul bagno è un rischio che devi essere sicuro di volere.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Non esporre mai telecamere o videoregistratori direttamente su Internet**: niente port forwarding, UPnP disattivato sul router. Per vederle da fuori usa il relay del produttore o una tua VPN.
- **Segmenta**: telecamere e altri oggetti connessi su una loro VLAN o rete ospiti, senza accesso al resto della rete di casa, e idealmente autorizzati a raggiungere solo i server del produttore.
- **Aggiornamenti del firmware** automatici; controlla la durata del supporto prima di comprare. Una telecamera che non riceve più aggiornamenti va sostituita o isolata.
- **Le regole stanno arrivando**: da aprile 2024 il Regno Unito vieta le password predefinite universali sui prodotti connessi per il consumo, e il Cyber Resilience Act europeo imporrà aggiornamenti di sicurezza e nessuna vulnerabilità sfruttabile nota alla vendita. Non sistema le telecamere già sugli scaffali e sui muri.
- **In un'installazione solo locale** (RTSP verso un registratore di casa come Frigate), il cloud della telecamera si può bloccare del tutto al firewall, togliendo la quarta chiave, al prezzo di gestirlo da te.
- **Controlla l'account**: sessioni attive, dispositivi collegati, utenti condivisi e integrazioni (assistenti vocali, servizi di automazione) sono tutte porte d'ingresso.
</details>

## Perché funziona

- **"Pronta all'uso" vuol dire "nessuno l'ha configurata".** La telecamera funziona appena tolta dalla scatola, quindi nessuno cambia niente.
- **Una telecamera non ha uno schermo.** Nessun avviso, nessun banner "qualcun altro sta guardando". Le telecamere infette continuavano a fare il loro lavoro.
- **Le condivisioni sono per sempre.** Nessuno toglie la tata dopo l'estate, né il vecchio telefono dopo averlo venduto.
- **L'account è un account come un altro.** Stessa password del forum, del negozio online, del servizio di streaming.
- **Ci fidiamo del marchio.** E il marchio si fida dei suoi strumenti di assistenza, proprio da dove sono entrati gli intrusi del 2021.

## I segnali

- Una **notifica di accesso** da un luogo o un dispositivo che non conosci.
- La telecamera **si muove, accende la luce o parla** senza che nessuno in famiglia la tocchi.
- **Utenti sconosciuti** nella lista delle condivisioni, o dispositivi che non riconosci nelle sessioni dell'account.
- Impostazioni **cambiate da sole**: orari di registrazione, notifiche disattivate.
- La connessione di casa all'improvviso **lenta**, o il tuo operatore che ti segnala che un dispositivo in casa attacca altre macchine.

## Cosa fare

**Per te**
1. Dai all'account della telecamera una **password unica** e attiva il **secondo passaggio** (un codice o un'app) se il produttore lo offre. Se non lo offre, pensa a un altro produttore.
2. Se la telecamera ha una sua password, **cambia quella di fabbrica**. Attiva gli **aggiornamenti automatici**.
3. Scegli **dove guarda**: non le camere da letto, non il bagno. Molte telecamere hanno una modalità privacy o uno sportellino: usalo quando sei in casa.

**Per la famiglia**
1. Una volta all'anno, apri l'app e guarda **con chi è condivisa la telecamera** e quali dispositivi sono collegati. Togli chi non conosci o non serve più.
2. Di' alla famiglia, e alla tata, **dove sono le telecamere**. Una telecamera di cui nessuno sa niente è un problema, anche in casa propria.
3. Prima di vendere o regalare una telecamera, **ripristinala** e toglila dal tuo account.

**Se sei tecnico**
1. Metti le telecamere su **una rete separata** (un Wi-Fi ospiti è un buon inizio).
2. **Non aprirle mai su Internet** con il port forwarding; disattiva l'UPnP.
3. Sostituisci le telecamere che non ricevono più **aggiornamenti**.

## Se è già successo

- **Cambia subito la password dell'account**, da un dispositivo di cui ti fidi, e **disconnetti tutte le altre sessioni** dalle impostazioni dell'app.
- **Attiva il secondo passaggio**, poi controlla la lista delle condivisioni e dei dispositivi collegati, e togli tutto ciò che è sconosciuto.
- **Ripristina la telecamera** alle impostazioni di fabbrica se pensi che sia stata toccata la telecamera stessa (non solo l'account), poi riconfigurala con una nuova password e l'ultimo aggiornamento.
- Se delle immagini possono essere state viste o registrate, soprattutto di bambini, **fai denuncia** alla Polizia Postale e segnalalo al produttore.
- Se la stessa password era usata altrove, **cambiala ovunque**.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), **Season 10 · 3. The living-room camera** comincia proprio con questa notifica: il produttore della telecamera segnala un accesso insolito all'account di Élise. Leggi la cronologia degli accessi, trovi l'indirizzo che non è quello della famiglia e come è entrato, poi chiudi tutto: sessione, password, e una condivisione che tutti avevano dimenticato. Nello store della community, il **Case file 30: the swarm of cameras** rigioca la botnet del 2016 dal punto di vista di un piccolo cliente, e il **Case file 37: a hundred and fifty thousand windows** l'intrusione del 2021 presso un produttore di telecamere, prima in una clinica, poi dal produttore.

{{< alert "circle-info" >}}
**Da ricordare**

- Una telecamera è una finestra: sappi chi ne ha le chiavi.
- Password unica, secondo passaggio, aggiornamenti attivi, password di fabbrica cambiata.
- Una volta all'anno si controllano le condivisioni. E si sceglie dove guarda la telecamera.
{{< /alert >}}

*Prossimo episodio, giovedì: l'autenticazione a due fattori non è magia.*

## Fonti

- CISA (US-CERT), [Heightened DDoS threat posed by Mirai and other botnets, TA16-288A](https://www.cisa.gov/ncas/alerts/TA16-288A) (ottobre 2016)
- KrebsOnSecurity, [Hacked cameras, DVRs powered today's massive internet outage](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/) (ottobre 2016)
- BleepingComputer, [Verkada to pay $2.95M for security failures leading to breaches](https://www.bleepingcomputer.com/news/security/verkada-to-pay-295m-for-security-failures-leading-to-breaches/) (agosto 2024)
