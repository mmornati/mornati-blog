---
title: "Attacchi ordinari, episodio 3: chi è collegato al tuo router di casa?"
categories:
- security
tags:
- security
- cybersecurity
- home-network
- router
- iot
- smart-home
- ordinary-attacks
date: '2026-12-20T08:00:00+01:00'
draft: false
slug: chi-e-collegato-al-tuo-router
translationKey: ordinary-attacks-03
series:
- Attacchi ordinari
series_order: 3
cover: cover.jpg
showHero: true
description: "Conti i dispositivi di casa e ne trovi dodici. Il router ne vede tredici. Nel 2024 l'FBI ha smantellato una rete di più di 200.000 router, telecamere e dischi di rete domestici dirottati, e nel 2025 ha avvisato che vecchi router venivano affittati a criminali. I proprietari non si sono accorti di niente. Perché il router è la porta d'ingresso della casa, le quattro cose che la lasciano aperta, i segnali, e i dieci minuti che la chiudono, per te, la tua famiglia e i lettori tecnici."
summary: "Domenica sera: dodici dispositivi in casa, tredici sul router. Il tredicesimo è una presa smart da pochi euro che nessuno ricorda. Perché router e telecamere dirottati finiscono per nascondere gli attacchi degli altri, le quattro impostazioni che lasciano aperta la porta d'ingresso, e dieci minuti di modifiche che la chiudono."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 3 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Domenica sera. Qualcuno in famiglia dice che il Wi-Fi è di nuovo lento, quindi apri l'app del router per vedere cosa succede. Già che ci sei, conti cosa è collegato: tre telefoni, due portatili, un tablet, la TV, la console, l'altoparlante in cucina, la stampante, la telecamera in soggiorno, la lampadina smart. Dodici.

Il router ne vede tredici.

Il tredicesimo ha un nome tipo `ESP-7C41`. Dopo una piccola indagine familiare, qualcuno si ricorda: una presa smart comprata a pochi euro su un marketplace, per accendere la lampada della scrivania dal telefono. Funziona, quindi tutti se ne sono dimenticati. Nessuno ci ha mai cambiato niente, nessuno sa chi la produce, e parla con Internet ogni giorno da un anno.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-03-la-box/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 3: chi è collegato al tuo router?" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 105 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Raptor Train, settembre 2024.** L'FBI e il Dipartimento di Giustizia americano hanno annunciato di aver preso il controllo, e poi neutralizzato, una rete di [più di 200.000 dispositivi consumer dirottati](https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state), negli Stati Uniti e nel mondo: router di case e piccoli uffici, telecamere IP, videoregistratori e dischi di rete. La gestiva un'azienda che lavorava per un gruppo di hacker sostenuto da uno Stato, e serviva a nascondere attacchi contro amministrazioni, università ed esercito dietro normali connessioni domestiche.
- **Vecchi router in affitto, maggio 2025.** L'FBI [ha avvisato che router a fine vita](https://www.ic3.gov/PSA/2025/PSA250507), quelli che il produttore non aggiorna più, venivano infettati e rivenduti come "proxy": dei criminali pagano per far passare il loro traffico dalla tua connessione, così sembra che arrivi da casa tua. Due di questi servizi sono stati sequestrati nello stesso momento.
- **Il punto in comune:** in entrambi i casi, i proprietari non si sono accorti di niente. Internet funzionava, la telecamera mostrava ancora il soggiorno, Netflix andava. Il dispositivo faceva solo un'altra cosa di nascosto.

È abbastanza serio che il Regno Unito ne ha fatto una legge: da aprile 2024, un prodotto connesso venduto lì [non può più essere consegnato con una password di default universale](https://www.gov.uk/government/news/new-laws-to-protect-consumers-from-cyber-criminals-come-into-force-in-the-uk) come `admin`, e il produttore deve dire per quanto tempo riceverà aggiornamenti di sicurezza. Il regolamento europeo sulla ciberresilienza porterà regole simili nell'UE nei prossimi anni. Nel frattempo, i dispositivi già nelle nostre case sono quello che sono.

## Come funziona, senza gergo

Il router è la porta d'ingresso della casa: tutto quello che arriva da Internet o che ci va passa da lì. La maggior parte di noi non apre mai le sue impostazioni dopo il giorno dell'installazione. Quattro cose spesso lasciano questa porta aperta:

```mermaid
flowchart LR
  I["Internet"] <--> R["Il tuo router<br/>(la porta d'ingresso)"]
  R --> A["1. Password admin<br/>stampata nel manuale"]
  R --> B["2. Porte aperte da sole<br/>per qualsiasi dispositivo (UPnP)"]
  R --> C["3. Un codice corto che sostituisce<br/>la password del Wi-Fi (WPS)"]
  R --> D["4. Nessun aggiornamento<br/>da anni"]
  R <--> H["Telefoni, portatili,<br/>TV, telecamera, presa da 3 €…"]
```

1. **La password da amministratore del manuale.** La password che apre le impostazioni del router è spesso quella stampata nel manuale, la stessa per migliaia di case, o scritta su un'etichetta sotto il router. Chiunque sia sul tuo Wi-Fi (un ospite, l'amico di un figlio, una presa compromessa) può entrarci con quella.
2. **Porte che si aprono da sole.** Una funzione chiamata UPnP permette a qualsiasi dispositivo di casa di chiedere al router di aprire una porta da Internet verso di sé, e il router dice sì senza chiederti niente. La console la usa per giocare online. Una telecamera economica può usarla per rendere il suo video raggiungibile da tutta Internet.
3. **Un codice corto al posto della password del Wi-Fi.** Il WPS permette di collegare un dispositivo premendo un pulsante o digitando un codice di otto cifre. Comodo, e molto più facile da indovinare di una password lunga: la sua debolezza è nota dal 2011.
4. **Nessun aggiornamento.** Molti router si aggiornano da soli, molti no, e i più vecchi non ricevono più niente. Le loro falle note restano aperte per sempre, ed è proprio di questo che parlava l'avviso del 2025.

Dietro la porta, tutti i dispositivi sono sulla stessa rete: il portatile del lavoro, i tablet dei figli, e la presa da tre euro che nessuno ha aggiornato da quando è stata comprata. Se uno di loro è compromesso, vede tutti gli altri.

<details>
<summary><strong>Per i tecnici</strong></summary>

- I port mapping **UPnP IGD** vengono creati senza autenticazione da qualsiasi client della rete locale. Guarda la tabella dei mapping del router: spesso è il modo più rapido per trovare una telecamera o un NAS esposti su Internet.
- La verifica del **PIN WPS** divide le otto cifre in due metà controllate separatamente, il che riduce lo spazio di ricerca a circa 11.000 tentativi. La modalità a pulsante è meno esposta, ma la maggior parte dei router tiene il PIN attivo quando il WPS è acceso.
- Controlla che l'**amministrazione remota da Internet** sia spenta, e che i **server DNS** del router siano quelli che ti aspetti: DNS sostituiti con un resolver malevolo sono un classico dei malware per router.
- Le botnet di proxy si vedono soprattutto da **upload insoliti di notte** e connessioni verso molte destinazioni. Un router che esporta le statistiche di traffico (o un Pi-hole o un firewall a monte) le rende visibili.
- La vera risposta per gli oggetti connessi è l'**isolamento**: una rete ospiti o una VLAN con isolamento dei client, così una presa compromessa raggiunge Internet e nient'altro.
</details>

## Perché funziona

- **Nessuno è responsabile del router.** Al lavoro c'è un reparto IT. A casa, il router l'ha installato un tecnico o chi era in casa quel giorno, e la sua pagina di impostazioni non è più stata aperta.
- **Funziona, quindi va bene.** Non c'è una spia "la tua telecamera fa parte di una botnet". Finché Internet funziona, nessuno guarda.
- **Vince la comodità.** UPnP e WPS esistono perché semplificano la vita. Sono attivi di default perché un router che "funziona da solo" genera meno chiamate all'assistenza.
- **Gli oggetti economici lo sono per un motivo.** Una presa da sei euro non ha nessun budget per gli aggiornamenti di sicurezza. Spesso nessuno sa chi la produce, quindi nessuno la correggerà mai.
- **Nessuno tiene un inventario.** Una famiglia accumula dispositivi per anni. Non si protegge quello che si è dimenticato di avere.

## I segnali

- Il router elenca un dispositivo che **nessuno in casa riconosce**.
- La password da amministratore del router è **ancora quella dell'etichetta** o del manuale.
- **UPnP o WPS** sono attivi, e non sai perché.
- Il router non viene **aggiornato da anni**, o il produttore non lo supporta più.
- L'**amministrazione remota** da Internet è attiva.
- I **server DNS** del router non sono né quelli del tuo operatore né quelli che hai scelto tu.

## Cosa fare

**Per te**
1. Apri una volta la pagina delle impostazioni del router (l'indirizzo e la password originale sono nel manuale o sull'etichetta). Cambia la **password da amministratore** con una frase lunga salvata in un password manager: non la stessa del Wi-Fi, che dai agli ospiti.
2. Spegni **WPS** e **UPnP**. Se poi la console ha bisogno di una porta per giocare online, apri quella porta a mano, per quel dispositivo.
3. Attiva gli **aggiornamenti automatici**. Se il router è fornito dal tuo operatore, gli aggiornamenti sono spesso automatici, ma queste impostazioni restano tue.

**Per la famiglia**
1. Metti gli **oggetti connessi** (prese, lampadine, telecamere, altoparlanti) sulla **rete ospiti**: hanno Internet, non il resto della casa.
2. Guarda la **lista dei dispositivi collegati** una volta a stagione, e annota cosa è cosa. Quello che nessuno riconosce viene staccato finché qualcuno non lo riconosce.
3. Prima di comprare un oggetto connesso, controlla **chi lo produce** e **per quanto tempo verrà aggiornato**. Niente nome, niente aggiornamenti: no grazie.

**Se sei tecnico**
1. Sostituisci i router che non ricevono più aggiornamenti. Guarda la lista di fine vita del produttore; l'avviso dell'FBI del 2025 cita diversi modelli.
2. Spegni l'amministrazione remota, controlla i DNS, ed esporta i log o le statistiche di traffico del router dove li guarderai.
3. Isola gli oggetti connessi su una rete o una VLAN dedicata, e tieni un inventario semplice (i lease DHCP sono un buon inizio), a casa come in ufficio.

## Se è già successo

Se trovi un dispositivo sconosciuto, o impostazioni che non hai fatto tu:

- **Cambia la password del Wi-Fi.** Tutti i dispositivi devono ricollegarsi, e quello sconosciuto sparisce. Ricollega uno alla volta quelli che conosci.
- Se la **password da amministratore o i DNS sono stati cambiati** senza di te, riporta il router alle impostazioni di fabbrica, aggiornalo, poi configuralo con i passi qui sopra. Se il router è del tuo operatore, chiamalo.
- Una telecamera, un disco di rete o una presa sospetti: **staccali**, aggiornali o resettali, e chiediti se devono davvero tornare sulla rete.
- Puoi segnalare il caso alla [Polizia Postale](https://www.commissariatodips.it).

## Vivilo in BREACH

La stagione 10 di [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), **The house**, si gioca in una casa di famiglia invece che in un'azienda. **1. The inventory** ti fa contare i dispositivi della famiglia Lemerle (pensano dodici, il router ne vede tredici), e **2. The router** ti fa aprire le impostazioni con la password del manuale, trovare la porta che l'UPnP ha aperto per la telecamera, e correggere le sei impostazioni qui sopra, compresa la discussione con una sedicenne sulla sua console. Ogni debriefing si chiude con una scheda "da fare a casa". Il percorso **Securing your home** mette tutto in ordine, con quattro storie vere.

{{< alert "circle-info" >}}
**Da ricordare**

- Si protegge solo quello che si sa di avere. Conta i tuoi dispositivi.
- Cambia la password admin del router, spegni WPS e UPnP, accendi gli aggiornamenti.
- Gli oggetti connessi vanno sulla rete ospiti. I router senza aggiornamenti vanno al riciclo.
{{< /alert >}}

*Prossimo episodio, martedì: "la tua password è scaduta", l'SMS del reparto IT.*

## Fonti

- Dipartimento di Giustizia americano, [operazione autorizzata da un tribunale contro una botnet mondiale usata da un gruppo sostenuto da uno Stato](https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state) (settembre 2024)
- FBI, [avviso I-050725-PSA sui router a fine vita](https://www.ic3.gov/PSA/2025/PSA250507) (maggio 2025)
- Governo britannico, [entrata in vigore delle nuove leggi sulla sicurezza dei prodotti connessi](https://www.gov.uk/government/news/new-laws-to-protect-consumers-from-cyber-criminals-come-into-force-in-the-uk) (aprile 2024)
