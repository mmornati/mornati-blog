---
title: "Attacchi ordinari, episodio 9: lunedì, 6:12, il ransomware"
categories:
- security
tags:
- security
- cybersecurity
- ransomware
- backups
- incident-response
- vpn
- ordinary-attacks
date: '2027-01-01T08:00:00+01:00'
draft: false
slug: lunedi-612-il-ransomware
translationKey: ordinary-attacks-09
series:
- Attacchi ordinari
series_order: 9
cover: cover.jpg
showHero: true
description: "Lunedì, 6:12, in un piccolo municipio: nessuna cartella condivisa si apre, ognuna contiene lo stesso messaggio che chiede 80.000 €, e qualcosa gira ancora sulla rete. Nel 2021 un grande oleodotto americano si è fermato per giorni dopo un'intrusione da un vecchio accesso remoto protetto da una sola password; nel 2024 l'agenzia francese per la cybersicurezza ha gestito 218 incidenti negli enti locali, circa 18 al mese. Perché il ransomware è l'ultimo passo di un attacco cominciato settimane prima, cosa fare nella prima ora, e le due cose che decidono come finisce il lunedì."
summary: "Il messaggio di riscatto è la fine della storia, non l'inizio: settimane prima qualcuno è entrato da un accesso dimenticato, ha esplorato, ed è andato dritto ai backup. Cosa è successo a un oleodotto americano e nei municipi francesi, cosa fare nella prima ora (staccare, non spegnere, chiamare), e perché un backup fuori portata e un piano su carta decidono tutto."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 9 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Lunedì, 6:12. Nel municipio di un piccolo comune, l'unico informatico arriva presto per preparare la settimana. Apre le cartelle condivise: urbanistica, mensa, anagrafe, personale. Nessuna si apre. Ogni file ha una nuova estensione, e in ogni cartella c'è lo stesso file di testo:

> *I tuoi file sono cifrati. Per recuperarli, paga 80.000 € entro 72 ore.*

Sul file server, un processo che nessuno riconosce gira ancora, e avanza nella cartella dei backup.

La sindaca arriva alle 8. Fino ad allora, una domanda: stacchiamo tutto, l'intera rete, i telefoni, il sito, i pagamenti della mensa? O proviamo a isolare solo quello che è infetto?

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-09-lundi-6h12/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 9: lunedì, 6:12, il ransomware" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 114 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Un oleodotto, 2021.** A maggio 2021 Colonial Pipeline, che trasporta una grossa parte del carburante della costa est degli Stati Uniti, ha fermato il suo oleodotto per diversi giorni dopo un ransomware sulla rete degli uffici. Il suo amministratore delegato ha poi spiegato al Senato americano che gli attaccanti erano entrati da [un vecchio account VPN che non doveva più essere usato, protetto da una sola password e senza secondo fattore](https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237). L'azienda ha pagato circa 4,4 milioni di dollari in bitcoin. Un mese dopo il Dipartimento di Giustizia americano [ne ha sequestrati circa 2,3 milioni](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside).
- **Gli enti locali francesi, 2024.** L'agenzia nazionale francese per la cybersicurezza (ANSSI) ha gestito [218 incidenti cyber negli enti locali nel 2024](https://cert.ssi.gouv.fr/uploads/CERTFR-2025-CTI-002.pdf), circa 18 al mese, soprattutto in comuni e unioni di comuni. Venticinque erano compromissioni da ransomware, e 21 di queste hanno perturbato gravemente il funzionamento dell'ente: anagrafe, mense scolastiche, servizi sociali, stipendi.

In entrambi i casi il messaggio di riscatto è stata la prima cosa che qualcuno ha visto. Era l'ultima cosa che gli attaccanti avevano fatto.

## Come funziona, senza gergo

Un ransomware raramente comincia il lunedì mattina. Il messaggio è la **fine** di una sequenza cominciata settimane prima:

```mermaid
flowchart LR
  A[Un accesso dimenticato: vecchia VPN, desktop remoto, password rubata] --> B[Esplorazione silenziosa per giorni o settimane]
  B --> C[Diritti di amministratore, poi i backup]
  C --> D[Dati copiati all'esterno]
  D --> E[Cifratura, di notte o nel weekend]
  E --> F[Il messaggio, lunedì mattina]
```

1. **L'ingresso** di solito è banale: un accesso remoto che nessuno ricorda, una password riutilizzata o rubata ([episodio 6](/it/una-password-mille-porte/)), un apparato VPN non aggiornato.
2. **L'esplorazione** è silenziosa: l'attaccante si guarda intorno con strumenti normali, trova gli account di amministrazione e i file server.
3. **I backup** sono un bersaglio, non un dettaglio: se si possono cancellare o cifrare anche loro, la vittima non ha altra scelta che pagare. Molti gruppi copiano anche i dati, per minacciare di pubblicarli.
4. **La cifratura** arriva per ultima, quando nessuno guarda: sabato notte, un ponte, le vacanze.

Per questo due cose decidono come finisce il lunedì. Un **backup che l'attaccante non può raggiungere** (scollegato, o impossibile da modificare o cancellare, e da cui qualcuno ha già davvero ripristinato). E un **piano scritto prima**: chi decide, chi chiama chi, cosa si stacca e in che ordine, scritto su carta perché la rete non ci sarà.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Accesso iniziale**: fai l'inventario e chiudi gli accessi remoti esposti (profili VPN, RDP, vecchi apparati), imponi la MFA su tutti, aggiorna per primi gli apparati di frontiera. Gli account ereditati e quelli di servizio che possono aprire una sessione interattiva sono porte classiche.
- **Rilevare prima della cifratura**: nuovi account admin, strumenti di amministrazione remota (PsExec, software RMM) a orari strani, un account di backup o di servizio che si collega da una postazione, accessi massivi alle condivisioni, tentativi di cancellare le shadow copy o i cataloghi di backup. Ognuno è un allarme più economico del messaggio.
- **Backup**: 3-2-1 con almeno una copia offline o immutabile (object lock, credenziali separate, dominio di amministrazione separato). La console di backup non deve essere raggiungibile con un account admin del dominio. Prova ripristini completi, non solo di file, e cronometrali.
- **Contenimento**: isola invece di spegnere (memoria e log sono prove); segmenta perché isolare una VLAN non voglia dire fermare tutto il municipio. Cambia le credenziali privilegiate (krbtgt due volte compreso) prima di ripristinare, altrimenti ripristini nel dominio di un attaccante.
- **Ripristinare senza reinfettare**: ricostruisci da immagini pulite, ripristina i dati da prima della data di intrusione, non solo da prima della cifratura. In Italia l'ACN pubblica indicazioni e raccoglie le notifiche; fai denuncia alla Polizia Postale.
</details>

## Perché funziona

- **I vecchi accessi sono invisibili.** Il team IT dell'oleodotto non sapeva che il profilo VPN esistesse ancora. Quello che nessuno ricorda, nessuno lo sorveglia.
- **Le piccole strutture hanno un solo informatico.** Un municipio, una clinica, una PMI: una persona, nessuna reperibilità notturna, nessun team di sicurezza.
- **I backup sono spesso sulla stessa rete.** Raggiungibili con lo stesso account admin che l'attaccante ha appena ottenuto.
- **Nessuno ha provato.** La prima volta che il team si chiede "chi decide?" è alle 6:12, con il telefono della sindaca spento.
- **Pagare sembra la strada più veloce.** Spesso non lo è: gli strumenti di decifratura sono lenti e imperfetti, i dati sono già stati copiati, e pagare ti segna come cliente per la prossima volta.

## I segnali

- **File che non si aprono più**, con una nuova estensione, e un file di testo in ogni cartella.
- Un computer all'improvviso **lentissimo**, con il disco sempre al lavoro.
- **Antivirus disattivato** o avvisi di sicurezza inattesi nei giorni precedenti.
- **Account sconosciuti** con diritti di amministratore, o accessi notturni su account di solito tranquilli.
- Job di backup **falliti o cancellati** di recente.

## Cosa fare

**Per te**
1. Un file non si apre e un messaggio chiede soldi: **stacca il cavo di rete** (o spegni il Wi-Fi), **non spegnere il computer**, e **chiama subito l'IT**, da un telefono.
2. Non provare a sistemare da solo, non pagare, non rispondere al messaggio.
3. Annota cosa hai visto e a che ora: i primi minuti aiutano chi dovrà indagare.

**Per il tuo team o la tua azienda**
1. Un **backup che la rete non può raggiungere**, e un ripristino completo provato almeno una volta all'anno.
2. Un **piano di crisi su carta**: chi decide, i numeri di telefono (compresi l'assicurazione e il fornitore di risposta agli incidenti), cosa staccare per primo, come lavorare senza informatica per qualche giorno.
3. Provatelo una volta: un esercizio a tavolino di due ore rivela i buchi che costerebbero due settimane.

**Se sei tecnico**
1. Chiudi gli accessi remoti dimenticati, e richiedi un **secondo passaggio** su tutti gli altri.
2. Separa il sistema di backup dagli account di amministrazione principali, e metti un allarme su chiunque lo tocchi.
3. Sorveglia i passi prima del messaggio: nuovi account admin, strumenti di amministrazione remota di notte, accessi massivi ai file.

## Se è già successo

- **Isola, non spegnere**: stacca dalla rete le macchine infette, lasciale accese per l'indagine.
- **Chiedi aiuto**: il tuo fornitore informatico, l'assicurazione cyber, e in Italia l'Agenzia per la Cybersicurezza Nazionale (CSIRT Italia) per gli enti e le aziende soggette a notifica. Fai denuncia alla Polizia Postale.
- **Non pagare per riflesso**: controlla prima se i backup sono sopravvissuti, e se esiste uno strumento di decifratura gratuito su [No More Ransom](https://www.nomoreransom.org/).
- **Cambia tutte le password privilegiate** prima di ripristinare, da macchine pulite.
- **Ripristina da prima dell'intrusione**, non solo da prima della cifratura: l'attaccante era lì settimane prima. Avvisa le persone i cui dati potrebbero essere stati copiati, e il Garante privacy entro 72 ore.

## Vivilo in BREACH

La stagione 4 di [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), **The town hall**, è questo episodio, giocato dalla parte della difesa. **1. Monday, 6:12 am** ti mette sui log del municipio di Corbelle mentre qualcosa gira ancora: trova l'account di backup che si collega da una postazione con una password, quando arriva sempre da un server con una chiave, e decidi cosa staccare. **2. The crisis cell** ti fa consigliare una sindaca che deve decidere prima di mezzogiorno, **3. Restore without reinfecting** e **4. Never again** fanno quello che dice il titolo. Nello store della community, il **Case file 39: five in the morning** si ispira all'oleodotto del 2021: un vecchio accesso remoto, un riscatto all'alba, e un'ora per decidere se fermare tutto.

{{< alert "circle-info" >}}
**Da ricordare**

- Il ransomware è l'ultimo passo. L'accesso dimenticato, l'esplorazione e l'attacco ai backup sono arrivati settimane prima, e si possono vedere.
- Nei primi minuti: staccare, non spegnere, chiamare.
- Un backup fuori portata e un piano su carta decidono come finisce il lunedì.
{{< /alert >}}

*Prossimo episodio, domenica: la fattura con il nuovo IBAN.*

## Fonti

- Dark Reading, [Colonial Pipeline CEO: ransomware attack started via pilfered "legacy" VPN account](https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237) (giugno 2021)
- Dipartimento di Giustizia degli Stati Uniti, [Department of Justice seizes $2.3 million in cryptocurrency paid to the ransomware extortionists Darkside](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside) (giugno 2021)
- CERT-FR / ANSSI, [Synthèse de la menace ciblant les collectivités territoriales](https://cert.ssi.gouv.fr/uploads/CERTFR-2025-CTI-002.pdf) (febbraio 2025)
