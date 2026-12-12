---
title: "Un PC che esagera: lo stesso alert analizzato tre volte da un'IA, con qualche dato in più ogni volta"
categories:
- self-hosting
tags:
- self-hosting
- monitoring
- observability
- incident-response
- netflow
- home-network
- llm
- ai-agents
- claude
- privacy
date: '2026-12-13T18:00:00+01:00'
draft: false
slug: un-pc-che-esagera-lo-stesso-alert-analizzato-tre-volte-da-unia
translationKey: pc-doing-too-much-three-ai-analyses
cover: cover.jpg
showHero: true
description: "Un PC di casa contatta centinaia di indirizzi Internet in pochi minuti, e il mio monitoraggio lo etichetta come scansione di rete. A mano, erano un gioco e un sito pieno di pubblicità. L'analisi automatica con l'IA, invece, rispondeva \"non lo so\", incidente dopo incidente. Ho rigiocato lo stesso alert dandole qualcosa in più da leggere ogni volta: ecco cosa ha portato ogni passo, quanto è costato, e il \"buco\" che ha trovato, che in realtà era una mia regola."
summary: "Undici analisi automatiche di fila finivano con \"non conclusivo\". Con il contesto dell'alert, un metodo scritto e dei conteggi senza indirizzi, l'IA dimostra che non è una scansione. Con il nome del dispositivo, dice anche che per quella macchina è normale. In mezzo: un bug di modestia, un confronto fatto sul dispositivo sbagliato, e una domanda: quanto bisogna dirle?"
---

Una sera di dicembre, il mio telefono mostra due notifiche una dopo l'altra. La prima dice che un dispositivo di casa ha appena scaricato diversi gigabyte. La seconda, `network_device_fanout`, dice che lo stesso dispositivo ha contattato più di 300 indirizzi Internet in un quarto d'ora. Nel mio strumento di osservabilità, quell'alert porta l'etichetta MITRE **T1046, Network Service Discovery**. In parole semplici: una scansione di rete.

Il dispositivo è il PC di uno dei ragazzi.

Questo articolo racconta due indagini sullo stesso alert. La prima l'ho fatta a mano con Claude Code, e ci sono voluti dieci minuti. La seconda è l'analisi automatica che il mio strumento di osservabilità lancia su ogni incidente, con un LLM. Rispondeva "non lo so" ogni volta. L'ho rigiocata tre volte dandole un po' di più da leggere a ogni giro, ed è questa manopola che mi interessa qui: **quanto bisogna dire a un'IA perché diventi utile?**

{{< alert "circle-info" >}}
**I numeri e gli estratti vengono dalla mia vera rete.** Ho sostituito il nome del dispositivo con "il PC di uno dei ragazzi" e non cito nessun indirizzo. L'IA, invece, ha visto il vero nome: è proprio uno dei temi dell'articolo.
{{< /alert >}}

## L'alert: un PC che "scansiona" Internet

Da quando ho messo in piedi [il mirroring del traffico](/it/chi-usa-davvero-la-mia-fibra-copiare-il-traffico-di-casa-su-un-raspberry-pi/), ogni flusso di rete di casa arriva nel mio strumento di osservabilità, in uno stream chiamato `netflow`. L'alert `network_device_fanout` conta, ogni 15 minuti, quanti indirizzi Internet diversi ha contattato ogni dispositivo, e su quante porte. Sopra **300 indirizzi o 100 porte**, scatta. Un dispositivo normale resta sotto i 120 indirizzi e le 20 porte.

L'idea è semplice: un dispositivo che all'improvviso parla con centinaia di macchine assomiglia a una scansione, a un worm, a un proxy o a un client peer-to-peer. Solo che assomiglia anche a qualcos'altro, ed è tutta qui la storia.

## L'indagine a mano: pubblicità, non una scansione

Quella sera, i numeri erano questi:

* prima **4,3 GB** ricevuti da Fastly, poi **3,8 GB** da CloudFront un'ora dopo: due download di giochi;
* subito dopo, **494 indirizzi** contattati in un quarto d'ora, quasi tutti in HTTPS, per soli **17 MB**;
* un'ora dopo, di nuovo: **393 indirizzi** per 9 MB, a raffiche da 330 a 480 indirizzi in 5 minuti, con traffico normale nel mezzo.

Una scansione è fatta soprattutto di tentativi senza risposta. Qui, **433 dei 473 indirizzi avevano risposto**, e la maggior parte aveva scambiato più di 10 KB. Erano connessioni vere.

Restava da capire con chi. Un whois sui corrispondenti più grossi ha dato Magnite, Criteo, PubMatic, Adform, Outbrain, Zeta Global, Amobee: **concessionarie pubblicitarie**. Quando si apre un sito pieno di pubblicità, ogni pagina lancia un'asta, e ogni asta contatta decine di concessionarie in pochi secondi. Il PC non attaccava nessuno. Caricava un sito sommerso dalle pubblicità.

La lezione sta in una riga: **la vera firma di una scansione sono gli indirizzi che non rispondono mai.** Quella sera erano 25. Una vera scansione ne lascia centinaia.

## Nel frattempo, l'IA aveva già concluso: "non lo so"

Il mio strumento di osservabilità lancia un'analisi delle cause (una RCA) su ogni nuovo incidente. Un agente riceve l'incidente, ha gli strumenti di ricerca (SQL, metriche, pattern dei log) e scrive un rapporto con una causa, una confidenza e delle prove. Il modello dietro è Claude Sonnet.

Per l'incidente di quella sera, ha girato per **38 secondi**, ha fatto **12 chiamate agli strumenti**, ha letto circa **89.000 token**, e ha concluso: **non conclusivo, confidenza bassa**.

Non era un caso. Le ultime undici analisi, su ogni tipo di alert, avevano concluso esattamente la stessa cosa. Una dodicesima era fallita. Non avevano mai portato niente.

Guardando meglio, due motivi saltavano all'occhio:

* **Partiva da zero.** Il contesto che riceveva nominava l'incidente, e basta: né il nome dell'alert, né lo stream che interroga, né la sua descrizione.
* **Il suo percorso era pensato per le applicazioni.** Log di errore, pattern, trace, metriche. Niente che somigli a "elencare i corrispondenti, contare le connessioni senza risposta, confrontare con i giorni precedenti".

La parte più frustrante è che il metodo era già scritto. La descrizione dell'alert dice esattamente cosa guardare. Ma nessuno la dava da leggere all'agente.

## La manopola: quanto dirle?

La risposta facile sarebbe stata "diamole tutto". Aveva già accesso a tutto, e non serviva a niente: avere i dati non basta, bisogna sapere cosa cercarci.

L'altra risposta facile sarebbe stata "non diamole niente", visto che `netflow` è il traffico della famiglia. Anzi, ho cominciato proprio da lì: ho spento ogni lettura dei dati il tempo di pensarci. Il mio primo rilancio manuale, senza alcun dato, ha ovviamente concluso che non poteva dire niente.

In mezzo c'è una manopola, e l'ho girata un passo alla volta sullo stesso alert. Prima, quattro modifiche all'agente che fa girare queste analisi:

1. **Dirle cosa è scattato.** Il nome dell'alert, lo stream che interroga, la sua gravità, la sua descrizione, e le cause già annotate sugli incidenti precedenti dello stesso alert. Le si dice anche di usare la descrizione come piano.
2. **Un playbook per tipo di alert.** Un file Markdown per famiglia di alert, con i passi da seguire. Per il fanout: trovare il dispositivo, guardare il ritmo su 5 minuti e confrontarlo con il giorno prima, contare i SYN senza risposta, guardare le porte, poi identificare il dispositivo.
3. **Regole per stream.** Il livello di condivisione dei dati era un unico valore per tutta l'organizzazione. Ora ogni stream può essere chiuso (`deny`: nessuna chiamata che lo nomina parte), aperto solo per i conteggi (`aggregates`: un `select *` è rifiutato, un `count` passa), o aperto del tutto. Una regola non alza mai un livello.
4. **Il mascheramento degli indirizzi.** Gli IP vengono sostituiti con un alias prima di essere inviati al modello.

Poi ho rilanciato l'analisi su un nuovo incidente fanout, scattato la mattina dopo per lo stesso PC.

## Passo 1: numeri, niente nomi

Impostazione: `netflow` solo per i conteggi, tutti gli indirizzi mascherati. Il modello vede volumi e numeri di corrispondenti, mai chi.

Il verdetto: **causa identificata, confidenza media**, in **31 secondi** e **6 chiamate agli strumenti**. Il suo riassunto:

> Ordinary use: bursty web, CDN or QUIC activity across many hosts […]. It does not look like a scan, a worm, or a peer-to-peer client. Paging is not needed.

E stavolta il ragionamento c'è:

* **302 indirizzi ma solo 6 porte**, 1.449 flussi, 14,6 MB. L'alert è scattato sugli indirizzi, a due unità dalla soglia, non sulle porte;
* raffiche da 249 e 272 indirizzi per fascia di 5 minuti, con **da 28 a 78** nel mezzo;
* **circa il 10 % di SYN senza risposta** sulla porta 443: la maggior parte delle connessioni è andata a buon fine;
* HTTPS e QUIC, un solo resolver DNS, nessun ventaglio di porte alte: né scansione, né peer-to-peer.

Più o meno, è il ragionamento che avevo fatto a mano la sera prima. Senza il whois, ma con il metodo.

Dice anche, con molta onestà, cosa non ha potuto verificare: **quale dispositivo**, e **quale applicazione** c'è dietro le raffiche.

E ha un difetto che non poteva vedere. Afferma che "la stessa ora del giorno prima era stabile, attorno a 30 indirizzi per fascia". Ho controllato: a quell'ora il giorno prima, il PC era spento, e non ha nessun flusso. Con gli indirizzi mascherati, non poteva seguire un dispositivo da una query all'altra, quindi il suo confronto riguardava per forza qualcos'altro. Mascherare protegge, ma fa anche perdere il filo.

## Il bug di modestia

Nel frattempo, avevo rigiocato anche l'incidente della sera prima. Il rapporto era buono: "uso ordinario o sincronizzazione cloud, non una scansione, né un worm, né P2P", con prove solide. Ma nello strumento l'incidente restava classificato come **non conclusivo, confidenza bassa**.

Il motivo è quasi comico. Lo strumento classifica un incidente come "causa identificata" solo se **un'ipotesi** ha lo stato `root_cause` e si appoggia su **una prova decisiva**. Il modello scriveva "causa probabile". E una causa probabile vale confidenza bassa.

In breve, l'IA aveva ragione, ma era troppo modesta per il modulo. Le si è dovuto spiegare la regola di classificazione, e soprattutto che **una spiegazione innocua dimostrata dai dati è una vera causa**: un uso ordinario, un backup, una soglia troppo bassa. "Non è niente di grave, ed ecco perché" è una risposta, non un fallimento.

È questa correzione che fa passare i verdetti di questo articolo da "non conclusivo" a "causa identificata". Il modello non è cambiato, il ragionamento nemmeno. È cambiato solo il modo di registrarlo.

## Passo 2: i nomi

Impostazione successiva: l'agente può collegare il dispositivo trovato in `netflow` all'inventario del mio strumento di sorveglianza della rete, che conosce nome, tipo e stato di ogni dispositivo. Gli indirizzi restano mascherati. Solo il nome del dispositivo esce in chiaro. Ho anche aperto `netnames`, i nomi DNS e TLS consultati da ogni dispositivo, per i conteggi, così che possa dire quali servizi spiegano un picco.

Il verdetto: **causa identificata, confidenza media**, in **37 secondi** e **12 chiamate agli strumenti**.

> Ordinary heavy HTTPS/QUIC use by the known PC […] that just crossed the 300-peer threshold (302 peers, 6 ports); not a scan or P2P.

Cosa cambia il nome:

* **sa di quale dispositivo si tratta**: un computer noto, già nell'inventario, collegato in Ethernet tramite powerline;
* **può seguirlo nel tempo**: da 230 a 811 indirizzi all'ora la sera prima, da 297 a 353 stamattina. Qualche centinaio di indirizzi all'ora **è normale per questa macchina**. Una soglia di 300 in 15 minuti è semplicemente troppo vicina ai suoi picchi ordinari;
* **la sua raccomandazione diventa concreta**: alzare la soglia a 500, oppure escludere le postazioni note.

Quest'ultimo punto l'avevo proposto a mano la sera prima, in un'altra forma: contare solo gli indirizzi che non rispondono mai. Non ha mai letto quella conversazione. Arriva allo stesso punto per un'altra strada.

Ecco le tre analisi di questo incidente fianco a fianco:

| | Analisi automatica | Passo 1 | Passo 2 |
|---|---|---|---|
| Cosa legge di `netflow` | tutto, senza contesto | conteggi, indirizzi mascherati | conteggi + nome del dispositivo |
| Verdetto | non conclusivo | causa identificata | causa identificata |
| Confidenza | bassa | media | media |
| Durata | 40 s | 31 s | 37 s |
| Chiamate agli strumenti | – | 6 | 12 |
| Sa dire "non è una scansione" | no | sì | sì |
| Sa dire "normale per lui" | no | no | sì |

## Cosa accetto di condividere, e perché

Aprire il nome del dispositivo e i nomi di dominio consultati vuol dire dare al modello un pezzo della cronologia di navigazione di casa. Ci ho pensato, e ho deciso che per me era accettabile:

* **un indirizzo IP interno non dice niente a nessuno.** Un indirizzo in `10.0.0.x` esiste in milioni di case;
* **i domini visitati non sono un segreto assoluto.** Il sito stesso lo sa, il mio provider lo sa, e così qualsiasi resolver DNS pubblico;
* **la durata conta quanto il contenuto.** Un fornitore di modelli configurato per non conservare nulla ("zero data retention") tiene quei dati il tempo di rispondere, non per anni.

È una scelta per casa mia, non una regola universale. Quello che mi importava era poterla fare **stream per stream**, sapendo esattamente cosa esce. E mi piace un'asimmetria: do un nome di battesimo a un modello per trenta secondi, ma non lo pubblico su questo blog per sempre.

## Il "buco" che ha trovato era una mia regola

La parte "non ho potuto verificare" dell'ultima analisi diceva questo:

> netnames returned no dns/sni rows for this device, so I could not name the services (CDN, video, cloud) behind the bursts.

E nei passi successivi: "verificare perché `netnames` non ha righe per questo dispositivo".

Ho verificato. Nelle ultime 24 ore, `netnames` contiene nomi DNS o TLS per **33 dispositivi di casa**. Il PC non c'è, né col suo indirizzo MAC, né con l'IPv4, né con l'IPv6. Eppure `netflow` vede benissimo il suo traffico: passa dal mirroring, come quello di tutti gli altri.

La mia prima idea era un problema di cablaggio, visto che il PC è collegato tramite powerline. Pista sbagliata. La risposta era nel servizio che alimenta `netnames`, e l'avevo scritto io a fine novembre: **alcuni dispositivi di casa, tra cui questo, ne sono esclusi apposta**. I loro nomi restano in uno stream a parte, che né [Paeon](/it/paeon-un-collega-di-reperibilita-per-il-mio-server-di-casa/) né l'analisi automatica hanno il diritto di leggere. L'IA non ha visto niente perché le avevo vietato di guardare.

Quindi non è un guasto. È una tacca della manopola, regolata qualche settimana fa, che avevo dimenticato. Ed è il miglior argomento per leggere la sezione "non verificato": l'analisi non sapeva *perché* non vedeva niente, ma ha detto esattamente *cosa* non vedeva, e questo mi ha riportato alla mia stessa regola. Se un giorno aprirò quello stream, potrà dire "domini di giochi e concessionarie pubblicitarie", come avevo fatto io a mano. Per ora, resta chiuso.

## Quanto costa

Un'analisi del passo 1 ha letto circa 74.000 token, di cui 59.000 dalla cache, e ne ha scritti 4.300. Con il listino pubblico di Claude Sonnet (2 $ per milione di token in ingresso, 0,10 $ dalla cache, 10 $ in uscita), sono **circa 8-9 centesimi di dollaro** per incidente, per una trentina di secondi. La console Claude non dettaglia il costo analisi per analisi, solo per giorno e per modello: è un calcolo dai contatori del rapporto, non una riga di fattura.

Il passo 2 fa il doppio delle chiamate agli strumenti, ma brevi: l'ordine di grandezza resta lo stesso.

## Cosa vi direi

* **Scrivete il metodo nella descrizione dell'alert.** È stato il miglior investimento di tutta questa storia: la stessa frase serve a chi riceve la notifica e all'IA che la analizza.
* **Avere accesso a tutto non basta.** La mia analisi vedeva tutti i dati e non trovava niente. Con meno dati, ma con contesto e metodo, ha trovato.
* **Cominciate dai conteggi.** Si dimostra "non è una scansione" senza vedere un solo indirizzo. Aprite il resto solo quando una domanda precisa lo richiede.
* **Leggete la sezione "non verificato".** È lì che stavano il difetto di confronto del passo 1 e una regola sulla privacy che avevo dimenticato.
* **"Probabile" non vuol dire "bassa".** Se il vostro strumento classifica i verdetti, verificate che una spiegazione innocua ben dimostrata possa essere registrata come causa.

Quanto al PC, sta bene. Gioca, e carica siti pieni di pubblicità. La soglia, invece, salirà.

## Come è stato fatto

La prima indagine era una sessione Claude Code collegata allo strumento di osservabilità via MCP: ha letto gli stream, fatto i whois e chiuso gli incidenti. Le modifiche all'agente di analisi (contesto, playbook, regole per stream, classificazione) sono state scritte e testate in altre sessioni Claude Code, poi installate sul server. Per questo articolo, una sessione ha riletto le tre analisi nello strumento, verificato in `netflow` e `netnames` quello che affermavano, e scritto il testo. La mia parte: decidere cosa il modello poteva leggere, rilanciare le analisi, e riconoscere il PC.
