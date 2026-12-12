---
title: "Attacchi ordinari, episodio 20: il tuo anello debole è dal fornitore"
categories:
- security
tags:
- security
- supply-chain
- third-party-risk
- oauth
- saas
- ordinary-attacks
date: '2027-01-23T08:00:00+01:00'
draft: false
slug: il-tuo-anello-debole-e-dal-fornitore
translationKey: ordinary-attacks-20
series:
- Attacchi ordinari
series_order: 20
cover: cover.jpg
showHero: true
description: "Due anni fa il marketing ha collegato un widget di chat al database clienti con un clic su \"Consenti\"; stanotte, dal fornitore del widget, qualcuno ruba la sua chiave d'accesso; al mattino tutti i ticket dell'assistenza sono stati copiati, compresi quelli in cui qualcuno aveva incollato delle password. Nel 2013 una catena di negozi ha perso circa 40 milioni di carte tramite l'accesso del suo fornitore di refrigerazione; nel 2025 dei token rubati al fornitore di uno strumento di chat hanno aperto in un colpo i database clienti di molte aziende. Perché ogni fornitore con un accesso tiene una delle tue chiavi, e le tre domande da fare per ognuno: cosa apre, fino a quando, e chi se ne accorgerebbe se venisse usata di notte?"
summary: "La tua sicurezza non si ferma ai tuoi muri: include ogni chiave affidata a un fornitore, a un'app SaaS o a un'integrazione. L'accesso di un frigorista dietro un furto di 40 milioni di carte, un connettore di chat che ha svuotato i CRM di più aziende, e come evitare che la giornata storta di un fornitore diventi la tua."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 20 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Due anni fa, il team marketing ha collegato un widget di chat al database clienti dell'azienda, per rispondere più in fretta ai visitatori. È comparsa una schermata di autorizzazione: *ChatWidget vuole leggere ed esportare tutte le schede, accedere ai ticket dell'assistenza, accesso offline.* Un clic su **Consenti**, e funzionava. Da allora nessuno ci ha più pensato.

Stanotte, dal fornitore del widget, qualcuno entra e ruba le chiavi d'accesso delle integrazioni dei suoi clienti. Da voi non succede niente: la chiave è valida, le richieste somigliano al traffico abituale del widget.

Alle 2:14 parte un export: 48.210 ticket dell'assistenza. Al mattino è tutto uscito, compreso il ticket 8812, dove un cliente, per fare prima, aveva incollato una password di amministratore.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-20-le-prestataire/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 20: il tuo anello debole è dal fornitore" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 102 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Una catena di negozi e il suo frigorista, 2013.** A fine 2013, degli attaccanti hanno rubato i dati di circa 40 milioni di carte di pagamento dalle casse di Target, la catena di negozi americana. La loro porta d'ingresso, come ha rivelato [Krebs on Security](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/), era l'accesso di rete di un piccolo fornitore di riscaldamento e refrigerazione, che lo usava per la fatturazione e la gestione dei cantieri. Da quell'accesso del fornitore, gli attaccanti sono arrivati fino ai sistemi di pagamento.
- **L'integrazione di uno strumento di chat, 2025.** Ad agosto 2025, degli attaccanti hanno rubato i token OAuth che lo strumento di chat Drift, di Salesloft, usava per collegarsi alle istanze Salesforce dei suoi clienti. Secondo [il team di threat intelligence di Google](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift), li hanno usati per esportare grandi volumi di dati dai CRM di molte aziende, poi ci hanno cercato chiavi d'accesso, password e token che qualcuno aveva incollato in schede e ticket. Salesforce in sé non è stata violata; i token erano semplicemente validi.

In entrambi i casi, le difese delle vittime non sono state sfondate. Gli attaccanti sono entrati con una chiave che un fornitore aveva in modo legittimo.

## Come funziona, senza gergo

Ogni fornitore con un accesso ai tuoi sistemi tiene **una delle tue chiavi**: l'account VPN del manutentore, l'accesso del consulente paghe, l'app SaaS collegata alla tua posta, l'integrazione collegata al tuo CRM. Se quel fornitore viene derubato, la chiave funziona altrettanto bene per il ladro, e i tuoi allarmi vedono un visitatore familiare.

```mermaid
flowchart LR
  V[Fornitore derubato] --> K[La sua chiave verso i tuoi sistemi]
  K --> Y[I tuoi sistemi: chiave valida, nessun allarme]
  Y --> D[Dati esportati]
  K -. perimetro limitato .-> S[Solo quello che serve al compito]
  K -. data di fine .-> E[Chiave scaduta: niente]
```

Quindi per ogni chiave consegnata, tre domande:

1. **Cosa apre?** "Leggere ed esportare tutte le schede" per un widget di chat è tanto.
2. **Fino a quando?** "Accesso offline, senza scadenza" vuol dire per sempre, anche molto dopo che tutti l'hanno dimenticata.
3. **Chi se ne accorgerebbe se venisse usata di notte?** Un export di 48.000 ticket alle 2 del mattino dovrebbe svegliare qualcuno.

Meno porte apre ogni chiave, meno costa una chiave rubata.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Fai l'inventario delle autorizzazioni OAuth e delle app collegate** in ogni SaaS (CRM, posta, storage, forge): chi ha autorizzato cosa, con quali scope, ultimo utilizzo. Revoca ciò che non si usa.
- **Riduci gli scope**: sola lettura dove possibile, oggetti specifici invece di "accesso completo", niente `offline_access` / refresh token se non necessari.
- **Restrizioni di IP e policy di sessione** sulle app collegate quando la piattaforma lo permette, così un token rubato funziona solo dagli intervalli noti del fornitore.
- **Monitora l'uso dell'API**: query massive, oggetti insoliti, export fuori orario; la maggior parte dei SaaS espone log di eventi che nessuno legge.
- **I segreti non vanno nei ticket**: scansiona CRM, helpdesk e chat in cerca di chiavi e password, cambia quello che trovi, e aggiungi una regola DLP o un avviso.
- **Accesso di rete dei fornitori**: segmentato, limitato nel tempo, con MFA, tramite un bastion, mai un accesso piatto alla rete interna (la lezione del 2013).
- **Contratti**: tempi di notifica in caso di incidente, diritto di audit, e un contatto con nome e cognome per il giorno in cui succede.
</details>

## Perché funziona

- **Un clic su "Consenti".** Collegare un'app richiede pochi secondi; nessuno legge i permessi richiesti.
- **Nessuno tiene l'elenco.** Il marketing ha collegato il widget, l'informatica non sa che esiste, il fornitore nel frattempo ha cambiato proprietario.
- **Una chiave valida non fa scattare niente.** Gli strumenti di sicurezza cercano effrazioni, non un'integrazione nota che fa un grosso export.
- **I ticket diventano casseforti.** Clienti e colleghi incollano password e chiavi nelle conversazioni con l'assistenza "per fare prima".
- **Fornitori piccoli, accessi grandi.** Il budget di sicurezza del fornitore è una frazione del tuo, ma la sua chiave apre la tua porta.

## I segnali

- **App collegate** che nessuno sa spiegare, o il cui responsabile se n'è andato.
- Integrazioni con **accesso completo e senza scadenza** per un compito che ne richiede una piccola parte.
- **Export massivi** o chiamate API a orari insoliti da un'integrazione.
- Account di fornitori con accesso a **tutta la rete interna**.
- **Password o chiavi** in ticket, conversazioni o note del CRM.

## Cosa fare

**Per te**
1. **Non incollare mai una password o una chiave d'accesso** in un ticket, una chat o un'e-mail, nemmeno con l'assistenza. Usa il canale sicuro del fornitore, o cambia la password subito dopo.
2. Prima di collegare un'app al tuo account di lavoro, **leggi cosa chiede**, e chiedi all'informatica se è più del necessario.
3. Se un fornitore annuncia una violazione, **prendila sul serio**: cambia quello che può aver visto.

**Per il tuo team o la tua azienda**
1. Tenete **l'elenco di tutti i fornitori e le app collegate** con accesso ai vostri strumenti: cosa aprono, chi ne è responsabile, quando finisce.
2. Date **il minimo dei permessi**, una **data di fine**, e rivedete l'elenco ogni trimestre.
3. Chiedete ai fornitori di **avvisarvi entro pochi giorni** in caso di incidente, e sappiate chi chiamare.

**Se sei tecnico**
1. **Metti allarmi sugli export insoliti** e sull'uso dell'API da parte delle integrazioni.
2. **Rinnova regolarmente i token delle integrazioni**, e revoca quelli che nessuno usa.
3. **Scansiona ticket e CRM** in cerca di segreti, e cambia quello che trovi.

## Se è già successo

- **Revoca subito token e account del fornitore**; ricollega più tardi, con meno permessi.
- **Leggi i log API e di audit** della piattaforma per vedere cosa è stato interrogato ed esportato, e quando.
- **Cerca segreti nei dati esportati** (chiavi, password, token) e cambiali tutti: è quello che gli attaccanti proveranno dopo.
- **Valuta e notifica**: se sono usciti dati personali valgono gli obblighi abituali (Garante entro 72 ore), anche se il buco era dal fornitore.
- Dopo, **rivedi ogni app collegata**, non solo questa.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), tre case file dello store della community trattano il tema dal lato della difesa. Il **Case file 36: the refrigeration contractor** si ispira al furto di carte del 2013: segui i dati delle casse fino all'uscita, poi risali al conto di un fornitore che non avrebbe mai dovuto vederle. Il **Case file 41: the chat connector** è il caso del 2025: in **1. Converso's token** leggi il log dell'API e togli il token, e in **2. What the tickets said** cerchi nei ticket esportati le chiavi che qualcuno ci aveva incollato. Il **Case file 13: the diagnostic file** mostra un'altra strada attraverso un fornitore: una sessione di amministratore presa da un file allegato a un ticket presso un fornitore di identità.

{{< alert "circle-info" >}}
**Da ricordare**

- Ogni fornitore con un accesso tiene una delle tue chiavi.
- Per ognuno: cosa apre, fino a quando, chi se ne accorgerebbe di notte?
- Mai un segreto incollato in un ticket o in chat.
{{< /alert >}}

*Prossimo episodio, lunedì: il guasto senza attaccante.*

## Fonti

- Krebs on Security, [Target hackers broke in via HVAC company](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/) (febbraio 2014)
- Google Threat Intelligence Group, [Widespread data theft targets Salesforce instances via Salesloft Drift](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) (agosto 2025)
