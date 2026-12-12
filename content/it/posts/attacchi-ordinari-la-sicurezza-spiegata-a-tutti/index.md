---
title: 'Attacchi ordinari, episodio 0: la maggior parte degli attacchi non richiede nessun genio'
categories:
- security
tags:
- security
- cybersecurity
- social-engineering
- phishing
- awareness
- breach
- ordinary-attacks
date: '2026-12-14T08:00:00+01:00'
draft: false
slug: attacchi-ordinari-la-sicurezza-spiegata-a-tutti
translationKey: ordinary-attacks-00
series:
- Attacchi ordinari
series_order: 0
cover: cover.jpg
showHero: true
description: "Attacchi ordinari è una nuova serie su questo blog: una vera situazione di sicurezza per episodio, ogni due giorni, raccontata per chiunque usi un computer al lavoro o un telefono a casa. Una telefonata all'help desk, un SMS per un pacco, una chiave dimenticata in un progetto, un assistente IA che legge ordini nascosti. Cosa è successo davvero, come funziona senza gergo, perché funziona anche con persone intelligenti, i segnali, e cosa fare, su tre livelli. Ogni episodio ha un breve video narrato in italiano, francese e inglese."
summary: "BREACH mostra gli attacchi veri dall'interno, ma serve un terminale. Questa serie racconta le stesse storie senza. Una situazione ordinaria per episodio, ogni due giorni fino a fine febbraio, con cosa è successo davvero, come funziona, i segnali, cosa fare su tre livelli, e un breve video. Questo è l'episodio 0: perché, e come funziona."
---

Quando ho pubblicato [BREACH](/it/breach-un-nuovo-gioco-di-hacking/), il messaggio che ho ricevuto più spesso non parlava né di un bug né di una missione. Era una variante di: *"Non sono un tecnico, ma vorrei capire. Posso giocare?"*

Sinceramente, non proprio. BREACH ha un terminale, una mappa della rete e dei log da leggere. È fatto per chi ha voglia di scrivere `nmap` e vedere cosa succede. Ma le storie dietro le sue missioni non hanno niente di tecnico. Uno stagista che vuole aiutare. Un SMS per un pacco. Una videochiamata con un capo che non è il capo. Una chiave dimenticata in un vecchio progetto. Chiunque lavori con un computer, o abbia un telefono, ne è già stato il bersaglio, o lo sarà.

Quindi ecco una nuova serie, per tutti gli altri: **Attacchi ordinari**.

## La versione del film, e quella vera

Nei film, un hacker scrive velocissimo in una stanza buia, il testo verde scorre sullo schermo, e una barra di avanzamento finisce su *ACCESSO CONSENTITO*. Nella vita vera, assomiglia piuttosto a questo:

- Ad aprile 2025, qualcuno ha chiamato l'help desk di **Marks & Spencer** fingendosi un dipendente, e ha ottenuto il reset di una password e del secondo fattore. Il ransomware che è seguito [è costato all'azienda circa 300 milioni di sterline](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/). Pochi giorni dopo, **Co-op** è caduta con la stessa telefonata, e [ha confermato che i dati di tutti i suoi 6,5 milioni di soci erano stati copiati](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records).
- A gennaio 2026, un'app costruita "senza scrivere una riga di codice" [ha esposto 1,5 milioni di token API](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys), perché una chiave stava nella pagina senza nessuna regola dietro.
- Nel 2024, un dipendente della società di ingegneria **Arup** [ha inviato circa 25 milioni di dollari](https://www.scworld.com/news/deepfake-video-conference-convinces-employee-to-send-25m-to-scammers) dopo una videochiamata in cui il direttore finanziario e diversi colleghi erano tutti falsi.

Nessun genio, nessuna falla sconosciuta. Un telefono, un messaggio, un errore, e qualcuno che ha guardato dove nessuno aveva guardato. I numeri dicono la stessa cosa. Il [rapporto 2026 di Verizon sulle violazioni di dati](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds) trova una persona coinvolta (un clic, una chiamata, un errore) nel **62% delle violazioni**. L'ENISA stima che il phishing sia all'origine di circa il [60% delle intrusioni in Europa](https://www.enisa.europa.eu/news/etl-2025-eu-consistently-targeted-by-diverse-yet-convergent-threat-groups). Ecco perché la serie si chiama *ordinari*: la maggior parte degli attacchi lo è. E la buona notizia è che anche la maggior parte delle difese lo è.

## La versione video

Ogni episodio ha un breve video (da 60 a 90 secondi) che lo riassume, per quando non hai tempo di leggere, o per mandarlo a qualcuno che non leggerà mai. Ecco quello di questo episodio:

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-00-manifeste/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 0" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*Premi Play (con l'audio, i sottotitoli ci sono già). La voce è sintetica, e il video non è un file video: ogni fotogramma è disegnato in JavaScript ([come è fatto](/it/video-narrati-senza-file-video-canvas-javascript/)). Inglese e francese sono nella barra dei controlli.*

## Come è fatto un episodio

Ogni episodio segue la stessa struttura, così sai sempre dove guardare:

1. **La scena.** Una situazione che potresti vivere domani, al lavoro o a casa. Se la riconosci, l'episodio è per te.
2. **Cosa è successo davvero.** Un incidente reale, a volte due, con date, numeri e fonti.
3. **Come funziona, senza gergo.** Uno schema e un paragone della vita di tutti i giorni. I dettagli tecnici sono in un riquadro da aprire se li vuoi, e da saltare se no.
4. **Perché funziona.** È la parte che conta di più per me. Questi attacchi non funzionano con le persone distratte: funzionano con le persone disponibili, di fretta ed educate, cioè con tutti noi. L'urgenza, l'autorità, la voglia di aiutare, il "non tocca a me controllare": ecco cosa usa un attaccante.
5. **I segnali.** Una breve lista di quello che deve farti fermare dieci secondi.
6. **Cosa fare, su tre livelli.** Quello che *tu* puoi fare stasera. Quello da chiedere al *tuo team o alla tua azienda*. E, *se sei tecnico*, la regola, l'impostazione o il controllo che chiude la porta. Al massimo tre gesti per livello.
7. **Se è già successo.** I riflessi dei primi dieci minuti, chi chiamare, e cosa non fare.
8. **Vivilo in BREACH.** La missione del gioco che racconta la stessa storia dall'interno, per i curiosi.
9. **Da ricordare.** Tre righe, scritte per essere incollate in una chat di team.

Ogni episodio dice anche a chi si rivolge: **Tutti**, **Al lavoro** o **Team tecnici**. La maggior parte è per tutti o per chiunque lavori. Alcuni vanno più a fondo, per chi costruisce e gestisce i sistemi.

## Cosa arriva

Trentasette episodi, uno ogni due giorni alle 8 (ora di Parigi), da mercoledì 16 dicembre a fine febbraio. Mescolano sei temi, per evitare nove episodi di phishing di fila:

- **Le persone, la porta d'ingresso.** Il falso tecnico al telefono, l'SMS "la tua password è scaduta", l'autenticazione a due fattori che non è magica, il deepfake della direttrice, la fattura con un nuovo IBAN, la falsa casella "non sono un robot", il QR code sul parchimetro, la porta tenuta aperta per gentilezza, il nuovo collega che non esiste.
- **Password e account.** Una password, mille porte. La password rubata quattro anni fa. Come un sito dovrebbe conservare la tua. Un indirizzo e-mail per sito.
- **A casa.** Chi è collegato al tuo router, la telecamera del soggiorno, il telefono della nonna, il Wi-Fi del bar della stazione, e la domanda che nessuno vuole fare: qualcuno sa dove sono?
- **L'IA al lavoro.** Cosa incolliamo negli assistenti IA, il chatbot che promette qualsiasi cosa, gli ordini nascosti che un'IA legge ed esegue, l'agente con troppi permessi, la chiave API rubata e la sua bolletta, e perché "funziona" non vuol dire "è sicuro".
- **I sistemi dell'azienda.** Il segreto dimenticato nella cronologia di un progetto, la patch mai applicata, l'armadio aperto nel cloud, la vecchia porta che nessuno ha chiuso, il fornitore che è il tuo anello debole, la catena del software, gli script degli altri sulle tue pagine.
- **Il giorno in cui succede.** Lunedì, ore 6:12, il ransomware. Il backup che era vuoto. Il guasto senza attaccante. L'allarme che nessuno ha letto. Chi avvisare dopo una fuga di dati, e in quanto tempo. E un ultimo episodio per chiudere il cerchio.

Il primo, mercoledì, parla della telefonata all'help desk.

## Le regole che seguo

Qualche regola, le stesse del gioco:

- **Nessuna ricetta.** Spiego il *tipo* di problema e come si svolge, mai un passo passo che funzionerebbe così com'è contro un sistema reale.
- **Niente paura gratuita.** Ogni problema arriva con cosa si può fare, e deve essere fattibile da una persona normale, in un giorno normale.
- **Non si dà la colpa alle vittime.** Il dipendente che ha cliccato, l'operatore dell'help desk che ha resettato la password, la nonna che ha risposto: l'episodio spiega perché la trappola era fatta bene, non perché queste persone sarebbero stupide.
- **Una fonte per ogni numero.** Le date sono precise, e i link vanno alla fonte originale quando c'è.

## Vivilo in BREACH

Se vuoi vedere queste storie dalla poltrona dell'attaccante (sempre sotto contratto), e poi da quella del difensore, [BREACH](https://breach-game.github.io/breach/) è gratuito, gira nel browser su computer, e non chiede nessun account. Per ora è in inglese e in francese. La missione 0, *The mandate*, dura cinque minuti e spiega la regola più importante: senza un'autorizzazione scritta, anche "solo guardare" è un reato. E se non sei per niente tecnico, comincia dalla stagione 10, *The house*: si gioca in una casa di famiglia, con una scheda "da fare a casa" alla fine di ogni debriefing.

{{< alert "circle-info" >}}
**Da ricordare**

- La maggior parte degli attacchi è ordinaria: una chiamata, un messaggio, una chiave dimenticata. Non un genio in una stanza buia.
- Funzionano con le persone disponibili, di fretta ed educate. Cioè tutti: quindi non è una vergogna per nessuno.
- Anche la maggior parte delle difese è ordinaria. Un episodio ogni due giorni, da mercoledì.
{{< /alert >}}

## Fonti

- Verizon, [Data Breach Investigations Report 2026](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)
- ENISA, [Threat Landscape 2025](https://www.enisa.europa.eu/news/etl-2025-eu-consistently-targeted-by-diverse-yet-convergent-threat-groups)
- Infosecurity Magazine, [il costo dell'attacco a M&S, circa 300 milioni di sterline](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/)
- TechCrunch, [Co-op conferma il furto dei dati di 6,5 milioni di soci](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records)
- SC World, [la videochiamata falsa e i 25 milioni di dollari di Arup](https://www.scworld.com/news/deepfake-video-conference-convinces-employee-to-send-25m-to-scammers)
- Wiz, [il database esposto di Moltbook](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys)
