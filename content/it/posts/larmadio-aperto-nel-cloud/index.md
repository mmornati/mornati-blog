---
title: "Attacchi ordinari, episodio 25: l'armadio aperto nel cloud"
categories:
- security
tags:
- security
- cloud
- iam
- least-privilege
- ordinary-attacks
date: '2027-02-02T08:00:00+01:00'
draft: false
slug: larmadio-aperto-nel-cloud
translationKey: ordinary-attacks-25
series:
- Attacchi ordinari
series_order: 25
cover: cover.jpg
showHero: true
description: "Davanti al sito di una banca c'è un filtro il cui lavoro è fermare le richieste cattive, e per farlo porta una chiave del cloud; qualcuno scopre che il filtro va a prendere un indirizzo interno su richiesta, ottiene la sua chiave, e quella chiave apre tutti gli armadi: centinaia di cartelle di clienti. Nel 2019 questo ha esposto i dati di circa 106 milioni di persone in una grande banca americana, e il regolatore le ha poi inflitto 80 milioni di dollari di multa. Perché nel cloud la domanda non è solo chi può raggiungere un servizio ma cosa apre la sua chiave se viene presa in prestito, e come un ruolo stretto per servizio tiene un errore su un solo scaffale."
summary: "Nel cloud ogni servizio porta una chiave. Un giorno una di queste verrà presa in prestito. Un firewall il cui ruolo poteva leggere tutti gli archivi, i dati di circa 106 milioni di persone, 80 milioni di dollari di multa, e le abitudini di minimo privilegio che tengono piccolo un errore di configurazione."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 25 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Davanti al sito di una banca c'è un filtro, un web application firewall. Il suo lavoro: fermare le richieste cattive prima che arrivino al sito. Per fare questo lavoro nel cloud, porta una chiave, un **ruolo**, che gli permette di leggere le sue impostazioni.

Qualcuno si accorge che si può chiedere al filtro di andare a prendere un indirizzo al posto suo, anche un indirizzo **interno**, dentro il cloud. E a uno di questi indirizzi interni, il cloud consegna a qualsiasi macchina lo chieda le credenziali temporanee del suo ruolo.

Ora qualcuno da fuori ha in mano la chiave del filtro. E quella chiave non era per uno scaffale. Poteva **elencare e leggere tutti gli armadi di archiviazione** dell'account: centinaia di cartelle di clienti, richieste di carte di credito, anni di storico.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-25-le-placard/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 25: l'armadio aperto nel cloud" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 106 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Capital One, 2019.** A luglio 2019, la banca americana [ha annunciato](https://www.capitalone.com/digital/facts2019/) che una persona esterna aveva ottenuto i dati di circa **100 milioni di persone negli Stati Uniti e circa 6 milioni in Canada**, soprattutto da richieste di carte di credito, compresi alcuni numeri di previdenza sociale e di conti bancari. L'accesso è passato da un **web application firewall configurato male** nel suo ambiente cloud, il cui ruolo aveva molti più permessi del necessario, tra cui leggere l'archivio dove stavano i dati.
- **Il regolatore, 2020.** Ad agosto 2020, il regolatore bancario americano OCC [ha inflitto una multa di 80 milioni di dollari](https://www.occ.treas.gov/news-issuances/news-releases/2020/nr-occ-2020-101.html), non per l'attacco in sé ma per **non aver valutato adeguatamente i rischi prima di spostare una parte importante dell'informatica nel cloud pubblico**, né corretto in tempo le debolezze.

Nel fornitore cloud non è stato "violato" niente. Ogni pezzo funzionava come configurato. Il problema era la configurazione.

## Come funziona, senza gergo

Nel cloud, i servizi non usano password scritte da persone. Ognuno porta un **ruolo**: una chiave che dice cosa può fare. Il ruolo del filtro, il ruolo del sito, il ruolo del backup.

```mermaid
flowchart LR
  I[Internet] --> F[Filtro]
  F -->|il suo ruolo| R{Cosa apre la chiave?}
  R -->|oggi| ALL[Tutti gli armadi di archiviazione]
  R -->|dovrebbe| ONE[Solo le sue impostazioni]
```

Quindi ci sono sempre due domande, e di solito i team fanno solo la prima:

1. **Chi può raggiungere questo servizio?** (il firewall, le regole di rete)
2. **Se qualcuno prende in prestito la sua chiave, cosa apre?** (i permessi del ruolo)

La risposta alla seconda è il tuo vero raggio d'impatto. Un filtro ha bisogno di leggere le sue impostazioni, non le cartelle dei clienti. **Una chiave, uno scaffale.**

<details>
<summary><strong>Per i tecnici</strong></summary>

- **La catena**: una server-side request forgery (SSRF) in un componente esposto, che raggiunge il servizio di metadati dell'istanza, il quale restituisce le credenziali temporanee del ruolo; il ruolo permetteva di elencare e leggere bucket S3.
- **Indurire i metadati**: imponi IMDSv2 (token di sessione, hop limit a 1) su ogni istanza; blocca l'accesso ai metadati dai container che non ne hanno bisogno.
- **Minimo privilegio per ruolo**: niente jolly su azioni o risorse; limita al bucket e al prefisso esatti; usa gli access analyzer per trovare i permessi inutilizzati e toglierli.
- **Paletti**: "block public access" a livello di account per l'archiviazione, service control policy che vietano di rendere pubblico un bucket o di collegare policy admin, e policy degli endpoint VPC che limitano i bucket raggiungibili.
- **Rilevamento**: allarmi su `ListBuckets` / `GetObject` in massa da ruoli insoliti, su credenziali usate fuori dalla tua rete, e sui picchi di trasferimento dati.
- **Protezione dei dati**: cifra con chiavi gestite da te la cui policy non si fida dello stesso ruolo largo; isola i dati sensibili in un account dedicato.
</details>

## Perché funziona

- **I ruoli sono invisibili.** Nessuno vede una chiave appesa a un servizio; è una riga in una policy.
- **"Farlo funzionare" vuol dire permessi larghi.** Restringerli richiede tempo, e la scadenza è domani.
- **Si pensa alla rete.** Si protegge chi può raggiungere un servizio e si dimentica cosa può raggiungere il servizio.
- **I permessi crescono e basta.** Si aggiungono per un test, una migrazione, un incidente, e non si tolgono mai.
- **Il cloud va veloce.** L'infrastruttura si crea col codice in pochi minuti; la revisione arriva dopo, quando arriva.

## I segnali

- Ruoli con **jolly** (`*`) su azioni o risorse.
- Un componente esposto (firewall, proxy, server web) il cui ruolo può **leggere dati**.
- Archivi **pubblici**, o aperti "temporaneamente" per condividere un file.
- Nessuno sa dire **cosa può fare ogni ruolo**, né chi ne è responsabile.
- Nessun allarme quando un ruolo si mette all'improvviso a **elencare tutti i bucket** o a scaricare in massa.

## Cosa fare

**Per te**
1. Non aprire mai un archivio a internet, **nemmeno per un minuto**, nemmeno per condividere un file; usa piuttosto un link firmato a breve scadenza.
2. Quando crei un ruolo, parti da **niente** e aggiungi solo quello che serve al servizio.
3. Per ogni servizio che costruisci, chiediti: **se la sua chiave uscisse domani, cosa si potrebbe leggere?**

**Per il tuo team o la tua azienda**
1. Tenete **l'elenco di ogni archivio e di ogni ruolo**, con un responsabile, rivisto ogni trimestre.
2. Fate di "cosa apre questa chiave?" una domanda di **progettazione e di revisione del codice**.
3. Trattate un passaggio al cloud come una **valutazione dei rischi**, non solo come un progetto di migrazione.

**Per la piattaforma**
1. **Un ruolo stretto per servizio**, limitato alle risorse esatte; togli i permessi inutilizzati.
2. **Accesso pubblico bloccato di default** a livello di account, e servizio di metadati indurito.
3. **Allarmi** su "elenca tutto", download in massa e credenziali usate dall'esterno.

## Se è già successo

- **Revoca le sessioni del ruolo** e rinnova le sue credenziali; restringi la policy prima di rimetterlo in servizio.
- **Leggi i log di audit del cloud** per sapere esattamente quali oggetti sono stati elencati e letti, e da dove.
- **Identifica i dati** esposti e le persone coinvolte; conserva i log.
- **Notifica**: il Garante entro 72 ore, e le persone coinvolte se il rischio è alto.
- Dopo, **rivedi tutti i ruoli** dello stesso tipo, non solo questo.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la **Season 6: head in the cloud** passa in rassegna gli errori tipici del cloud: **1. The open bucket**, **2. The pipeline's token**, **3. Too many rights** e **4. The consent**. Nello store della community, il **Case file 05: the role that was too wide** si ispira alla fuga di dati della banca nel 2019: in **1. The configuration review** trovi il ruolo, in **2. The gateway that helps too much** mostri fin dove porta senza toccare un solo fascicolo di cliente, e in **3. Least privilege** richiudi.

{{< alert "circle-info" >}}
**Da ricordare**

- Nel cloud ogni servizio porta una chiave. Un giorno una di queste verrà presa in prestito.
- Chiediti cosa apre ogni chiave, non solo chi può raggiungere il servizio.
- Una chiave, uno scaffale.
{{< /alert >}}

*Prossimo episodio, giovedì: il QR code sul parchimetro.*

## Fonti

- Capital One, [Information on the Capital One cyber incident](https://www.capitalone.com/digital/facts2019/) (luglio 2019)
- Office of the Comptroller of the Currency, [OCC assesses $80 million civil money penalty against Capital One](https://www.occ.treas.gov/news-issuances/news-releases/2020/nr-occ-2020-101.html) (agosto 2020)
