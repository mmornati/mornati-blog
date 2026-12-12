---
title: "Attacchi ordinari, episodio 10: la fattura con il nuovo IBAN"
categories:
- security
tags:
- security
- cybersecurity
- bec
- fraud
- email
- dmarc
- ordinary-attacks
date: '2027-01-03T08:00:00+01:00'
draft: false
slug: la-fattura-con-il-nuovo-iban
translationKey: ordinary-attacks-10
series:
- Attacchi ordinari
series_order: 10
cover: cover.jpg
showHero: true
description: "Una mail dal tuo fornitore di sempre: stesso logo, stessa firma, stesso tono, e un piccolo cambiamento, l'IBAN. Tra il 2013 e il 2015 due giganti della tecnologia hanno pagato più di 100 milioni di dollari a una copia falsa di un loro vero fornitore; nel 2024 l'FBI ha registrato 2,77 miliardi di dollari persi per questa frode. Perché i controlli della mail passano tutti, perché l'unica verifica che funziona si fa fuori dalla mail, e la regola semplice che la ferma: un nuovo IBAN si conferma al telefono, a un numero che avevi già."
summary: "La fattura falsa non sembra falsa: arriva da un dominio sosia configurato bene, o dalla vera casella violata del fornitore. Come due giganti della tecnologia hanno perso più di 100 milioni di dollari così, perché autenticato non vuol dire nostro, e la regola della chiamata di verifica che la ferma in ogni azienda, dal panificio alla multinazionale."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 10 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Lunedì, 9:47. Nella casella dell'amministrazione, una mail da un fornitore con cui lavori da anni. Stesso logo, stessa firma, stesso tono cortese, il numero di fattura segue il precedente. Un piccolo cambiamento:

> *Buongiorno, la nostra banca è cambiata. Per la fattura F-2611 usate queste nuove coordinate. Cordiali saluti.*

L'importo, 18.400 €, corrisponde all'ordine. La mail ha passato il filtro antispam, nessun banner di avviso, nessun errore di ortografia. Il nuovo conto è in un altro paese, ma i fornitori cambiano banca di continuo. Inserisci il nuovo IBAN, il bonifico parte a mezzogiorno.

Tre settimane dopo chiama il vero fornitore: non è stato pagato.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-10-la-facture/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 10: la fattura con il nuovo IBAN" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 104 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Due giganti della tecnologia, dal 2013 al 2015.** Un truffatore ha registrato una società con lo stesso nome di un vero produttore taiwanese di hardware che riforniva Facebook e Google, ha aperto conti bancari a quel nome e ha mandato fatture, contratti e lettere false da indirizzi email sosia. Le due aziende hanno versato circa [99 milioni e 23 milioni di dollari](https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/) prima che qualcuno se ne accorgesse. È stato condannato a cinque anni di carcere nel 2019; la maggior parte dei soldi è stata recuperata, dopo anni di procedure.
- **Miliardi ogni anno.** Il centro denunce dell'FBI la chiama *business email compromise* (in Italia si parla spesso di "truffa del CEO" o "man in the mail"). Nel 2024 ha ricevuto 21.442 denunce e registrato [2,77 miliardi di dollari di perdite dichiarate](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf), la seconda frode più costosa dopo le truffe sugli investimenti. E sono solo i casi denunciati negli Stati Uniti.

Se ha funzionato con aziende che hanno interi team di sicurezza, può funzionare con un panificio, uno studio medico o un comune. Il trucco non è tecnico. È un cambio di IBAN che nessuno verifica.

## Come funziona, senza gergo

Ci sono due modi per mandare quella mail, e portano allo stesso posto.

1. **Un dominio sosia.** Il truffatore compra un indirizzo quasi identico a quello del fornitore: `fournitures-amaud.fr` invece di `fournitures-arnaud.fr` (una *rn* è diventata una *m*), un trattino in più, `.com` invece di `.it`. Poi lo configura bene. I controlli che fa il tuo server di posta (SPF, DKIM, DMARC) **passano tutti**, perché la mail arriva davvero da quel dominio. Questi controlli provano che la mail viene dal dominio che dichiara, non che quel dominio sia quello che conosci. Autenticato non vuol dire nostro.
2. **La vera casella del fornitore, violata.** Ancora più semplice: il truffatore ruba la password di qualcuno presso il fornitore (una falsa pagina di accesso, [episodio 4](/it/la-tua-password-e-scaduta-il-falso-sms-dellit/); una password riutilizzata, [episodio 6](/it/una-password-mille-porte/)), legge gli scambi per qualche settimana, e risponde in una vera conversazione al momento giusto, dal vero indirizzo.

```mermaid
flowchart LR
  A[Mail del fornitore, falsa o violata] --> B[Nuovo IBAN]
  B --> C{Verificato fuori dalla mail?}
  C -- No --> D[Bonifico al truffatore]
  C -- Sì: chiamata a un numero noto --> E[Frode fermata]
```

In entrambi i casi, **niente nella mail stessa** permette di esserne sicuri. L'unico controllo che funziona passa da un altro canale: richiamare il fornitore a un numero **che avevi già** (una vecchia fattura, il contratto, l'anagrafica fornitori), mai quello della mail, che può portare al truffatore.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Proteggi il tuo dominio** perché non si possa falsificarlo direttamente: SPF con i tuoi veri mittenti, DKIM su ogni servizio di invio, e DMARC portato gradualmente da `p=none` a `p=quarantine` poi `p=reject`, usando i report aggregati per trovare prima i mittenti legittimi (newsletter, software di fatturazione, CRM). Non ferma i sosia, ma ferma l'attacco più economico.
- **Individua i sosia in ricezione**: segnala i mittenti nuovi e i domini registrati di recente, mostra un banner "esterno" ben visibile, e usa la rilevazione dei domini simili del tuo gateway di posta per il tuo dominio e quelli dei fornitori principali.
- **Sorveglia i cugini del tuo dominio**: i log di Certificate Transparency e il monitoraggio delle registrazioni rivelano i sosia del tuo nome, spesso prima che vengano usati. Registrare tu stesso i più ovvi costa poco.
- **La compromissione di una casella** si vede nei log di audit: nuove regole della casella (inoltro, spostamento in RSS o archivio), accessi da paesi nuovi, autorizzazioni OAuth ad app sconosciute. MFA resistente al phishing ([episodio 4](/it/la-tua-password-e-scaduta-il-falso-sms-dellit/)) sugli account che gestiscono i pagamenti.
- **Nell'ERP o nello strumento bancario**: ogni cambio di IBAN di un fornitore fa scattare un blocco, un'attività di chiamata e un secondo approvatore. Da ottobre 2025 le banche dell'area euro verificano anche la corrispondenza tra il nome del beneficiario e l'IBAN nei bonifici: leggi l'avviso quando compare.
</details>

## Perché funziona

- **Sembra esattamente lavoro normale.** I fornitori cambiano davvero banca. Le fatture arrivano davvero per mail. Niente stona.
- **I controlli della mail rassicurano tutti.** Nessun avviso, nessuna cartella spam: tutto dice "legittimo".
- **Il momento.** Il messaggio arriva a fine mese, prima delle ferie, quando una fattura è davvero attesa, perché il truffatore ha letto gli scambi veri.
- **La pressione, con garbo.** "Il vecchio conto è chiuso, il bonifico verrà respinto, aggiornate oggi per favore."
- **Nessuno è responsabile della verifica.** L'amministrazione pensa che gli acquisti abbiano controllato, gli acquisti pensano che controlli la banca, e la banca per anni ha controllato solo il numero di conto.

## I segnali

- **Un cambio di coordinate bancarie**, per mail, qualunque sia il motivo. Da solo, è il segnale.
- Un nuovo conto **in un altro paese** o intestato a un nome diverso da quello del fornitore.
- **Urgenza o segretezza**: "oggi", "il vecchio conto è chiuso", "non chiamarmi, sono in riunione".
- Un indirizzo del mittente **quasi** giusto, o un indirizzo di risposta diverso dal mittente.
- Un **numero di telefono** insolito nella firma, o diverso dalla tua anagrafica.

## Cosa fare

**Per te**
1. Un nuovo IBAN in una mail: **richiama il fornitore** al numero che hai già, mai quello del messaggio, e conferma le coordinate a voce.
2. Non cambiare mai coordinate bancarie partendo da una sola mail, anche se arriva da qualcuno che conosci, anche se è urgente.
3. Se qualcosa non torna, dillo al tuo responsabile. Un giorno di ritardo costa meno di un bonifico perso.

**Per il tuo team o la tua azienda**
1. Scrivete la regola: **nessun cambio di IBAN senza chiamata** a un numero noto, annotata nella scheda del fornitore.
2. **Due persone** approvano ogni cambio di coordinate, e il primo bonifico verso quelle nuove.
3. Dite ai vostri clienti **che non cambierete mai IBAN** con una semplice mail, sulle fatture e sul sito. Li protegge, e protegge la vostra reputazione.

**Se sei tecnico**
1. Pubblica SPF, DKIM e una politica DMARC a `p=reject` per il tuo dominio quando i report sono puliti.
2. Segnala nella posta i domini sosia, quelli recenti e i mittenti nuovi.
3. Rendi il cambio di IBAN nell'ERP un flusso bloccante: blocco, attività di chiamata, secondo approvatore.

## Se è già successo

- **Chiama subito la tua banca**, non domani: chiedi il richiamo del bonifico. Nelle prime ore o nei primi giorni, a volte i soldi si possono bloccare presso la banca che li ha ricevuti.
- **Fai denuncia** alla Polizia Postale (anche online su [commissariatodips.it](https://www.commissariatodips.it/)) e avvisa l'ufficio antifrode della tua banca.
- **Avvisa il vero fornitore**: la sua casella potrebbe essere violata, e anche gli altri suoi clienti sono nel mirino.
- **Controlla le tue caselle** (regole, accessi sconosciuti): il truffatore potrebbe aver letto anche il tuo lato.
- **Conserva tutto**: la mail con le intestazioni complete, la fattura, le conferme bancarie.

## Vivilo in BREACH

La serie speciale **The look-alike domain** di [BREACH](https://breach-game.github.io/breach/) (in inglese e francese) segue un piccolo studio di commercialisti i cui clienti ricevono fatture false con un nuovo IBAN. In **1. The invoice that changes bank**, leggi le intestazioni della mail falsa, vedi SPF, DKIM e DMARC passare, interroghi il whois del dominio e capisci perché "autenticato" non vuol dire "nostro". In **2. Our own name** i truffatori usano il vero dominio dello studio: leggi la sua politica con `dig` e rafforzi SPF e DMARC senza rompere la newsletter. **3. What the website tells** chiede come facessero i truffatori a sapere chi paga le fatture e con quale software, e ti fa ridurre quello che lo studio pubblica.

{{< alert "circle-info" >}}
**Da ricordare**

- Ogni cambio di IBAN per mail è sospetto finché non è verificato fuori dalla mail.
- Si richiama a un numero che avevi già, mai a quello del messaggio.
- Autenticato non vuol dire nostro: i controlli provano da dove arriva la mail, non che sia qualcuno che conosci.
{{< /alert >}}

*Prossimo episodio, martedì: la telecamera del salotto.*

## Fonti

- SecurityWeek, [Lithuanian man sentenced to prison over BEC scheme targeting Facebook, Google](https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/) (dicembre 2019)
- FBI Internet Crime Complaint Center, [2024 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf) (aprile 2025)
