---
title: "Attacchi ordinari, episodio 34: il nuovo collega che non esiste"
categories:
- security
tags:
- security
- hiring
- identity
- remote-work
- ordinary-attacks
date: '2027-02-20T08:00:00+01:00'
draft: false
slug: il-nuovo-collega-che-non-esiste
translationKey: ordinary-attacks-34
series:
- Attacchi ordinari
series_order: 34
cover: cover.jpg
showHero: true
description: "Un ottimo candidato da remoto: un curriculum solido, un colloquio video scorrevole, buone referenze. Lunedì l'azienda spedisce il portatile, a un indirizzo cambiato all'ultimo momento. Solo che il collega non esiste: il volto, il nome e il percorso erano presi in prestito. Nel 2024 un'azienda di sicurezza ha raccontato che il portatile di un neoassunto così aveva tentato di caricare un software malevolo in pochi minuti, e nel 2025 l'FBI ha avvisato che falsi dipendenti da remoto, una volta scoperti, chiedevano riscatti per i dati rubati. Come passano le false assunzioni, i piccoli segnali, e le verifiche che restano gentili."
summary: "Falsi dipendenti da remoto, con identità prese in prestito, vengono assunti, ricevono un portatile e gli accessi che ne derivano. Cosa hanno visto un'azienda di sicurezza e l'FBI, perché l'assunzione da remoto ha delle falle, e le verifiche di identità, spedizione e accessi che le chiudono senza trasformare l'arrivo in un interrogatorio."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 34 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Un ottimo candidato da remoto. Un curriculum solido, un colloquio video scorrevole, buone referenze. Il team è sollevato: la posizione era aperta da mesi.

Lunedì, l'azienda spedisce il portatile. L'indirizzo di consegna è cambiato all'ultimo momento, ma succede: la gente trasloca.

Solo che **il collega non esiste**. Il volto, il nome e il percorso erano presi in prestito. E il portatile, con i suoi accessi al codice, ai clienti e agli strumenti interni, adesso è in altre mani.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-34-le-collegue/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 34: il nuovo collega che non esiste" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 108 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **KnowBe4, 2024.** L'azienda di formazione alla sicurezza [ha raccontato pubblicamente](https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us) di aver assunto un ingegnere software da remoto che aveva superato i colloqui video e i controlli dei precedenti, con un'identità rubata e una foto ritoccata. Poco dopo l'accensione del Mac spedito, questo ha iniziato a tentare di caricare un software malevolo. Gli strumenti di sicurezza dell'azienda l'hanno rilevato e il team ha isolato il portatile in circa mezz'ora. L'azienda afferma, nelle sue [FAQ successive](https://blog.knowbe4.com/north-korean-fake-it-worker-faq), che nessun dato è stato compromesso e che il software malevolo non è stato eseguito. L'indagine, con l'FBI, ha collegato la persona a una rete nordcoreana.
- **L'allerta dell'FBI, 2025.** In un [avviso pubblico](https://www.ic3.gov/PSA/2025/PSA250123), l'FBI ha avvisato che informatici nordcoreani assunti da remoto dalle aziende rubavano dati e codice sorgente, e che una volta scoperti, alcuni **chiedevano un riscatto** per non pubblicarli.

Queste reti si appoggiano sull'**identità di persone vere**, su complici che ricevono i portatili in una "fattoria di computer" e li tengono accesi, e su strumenti di controllo remoto per lavorare da altrove.

## Come funziona, senza gergo

L'assunzione da remoto è **una catena di verifiche fatte da lontano**: un documento d'identità, una videochiamata, una telefonata, una referenza. Ognuna si può prendere in prestito o falsificare.

```mermaid
flowchart LR
  C[Curriculum e identità presa in prestito] --> I[Colloquio video, telecamera spesso spenta o sostituto]
  I --> H[Assunto]
  H --> L[Portatile spedito a un altro indirizzo]
  L --> R[Strumenti di controllo remoto dal primo giorno]
  R --> A[Accesso a codice, dati, clienti]
```

Nessuno deve entrare di nascosto. L'azienda **apre la porta da sola**, spedisce le chiavi, e dà gli accessi che servono a un nuovo dipendente. A tradire il piano non è un grosso indizio, ma **piccoli dettagli che non tornano**.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Identità**: verifica del documento con controllo di presenza (liveness), fatta dalle risorse umane o da un fornitore al momento dell'offerta; confrontare l'identità con i dati di busta paga, fiscali e bancari (un conto intestato a un altro nome è un indizio classico).
- **Colloqui**: telecamera accesa almeno per una parte del processo; un breve esercizio tecnico dal vivo; attenzione ai ritardi, a una voce che non torna, a risposte lette da uno schermo.
- **Spedizione**: spedire il portatile solo all'indirizzo verificato all'assunzione; ogni cambio passa da una seconda verifica; corriere che chiede il documento del destinatario.
- **Postazione**: bloccare gli strumenti di controllo remoto non approvati (RMM, desktop remoto) e i dispositivi IP-KVM; segnalare quando un nuovo dispositivo si collega da un paese, un hosting o un'uscita VPN inattesi.
- **Accessi**: privilegio minimo per i nuovi, che cresce col tempo; niente produzione né dati dei clienti nelle prime settimane senza necessità.
- **Sorveglianza**: clonazioni massicce di codice o download di dati, più account usati dallo stesso dispositivo, accessi a orari che non tornano col fuso orario dichiarato.
- **Uscita**: quando ne trovi uno, revocare tutto in una volta, conservare le prove, e aspettarsi un tentativo di estorsione; segnalare alle autorità.
</details>

## Perché funziona

- **Assumere da remoto è diventato normale.** Nessuno si aspetta di incontrarsi.
- **I talenti sono rari.** Un buon candidato è benvenuto, e si va veloci.
- **Le identità si comprano.** Nomi veri, documenti veri, percorsi veri.
- **L'arrivo deve essere rapido.** Si danno gli accessi in fretta perché si possa iniziare.
- **Le piccole stranezze trovano una scusa.** Una telecamera rotta, un trasloco, una connessione scarsa.

## I segnali

- Una telecamera **sempre spenta**, o un volto che non somiglia del tutto alla foto.
- Un **indirizzo di consegna** che cambia all'ultimo momento.
- **Strumenti di controllo remoto** installati dal primo giorno.
- Un nuovo collega che chiede **accessi che non gli servono**.
- Orari di lavoro **che non tornano** col fuso orario dichiarato, o un conto bancario intestato a un altro nome.

## Cosa fare

**Per te**
1. Se un nuovo collega **non mostra mai il volto**, evita le domande semplici, o chiede accessi inutili, **parlane con il tuo responsabile**.
2. Non condividere mai il tuo account né i tuoi codici per "aiutarlo a iniziare".
3. Non serve accusare: descrivi cosa hai visto.

**Per il tuo team o la tua azienda**
1. **Verificate davvero l'identità** al momento dell'offerta, con un controllo di presenza.
2. **Spedite il portatile solo all'indirizzo verificato**; ogni cambio passa da una seconda verifica.
3. **Incontratevi una volta di persona** se potete, o almeno chiedete la telecamera accesa.

**Se sei tecnico**
1. Dai ai nuovi **il minimo di accessi** per iniziare.
2. **Blocca gli strumenti di controllo remoto** non approvati.
3. **Segnala** un portatile che si collega da posti o uscite VPN inattesi.

## Se è già successo

- **Revoca tutti gli accessi** in una volta: account, token, chiavi SSH, ruoli cloud.
- **Recupera o cancella** il portatile da remoto, e conserva le prove.
- **Stabilisci cosa è stato consultato**: repository clonati, dati scaricati, sistemi toccati.
- **Aspettati un'estorsione**: non trattare da solo; sporgi denuncia.
- Riprendi la catena di assunzione per vedere dove avrebbe potuto fermarsi.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 44: the first day** dello store della community si ispira alla storia dell'azienda di sicurezza: **1. The new hire's laptop**, dove leggi la postazione e la isoli, e **2. The hiring, backwards**, dove ripercorri l'assunzione passo dopo passo per vedere dove avrebbe potuto fermarsi. L'ultima missione racconta i fatti, con le fonti.

{{< alert "circle-info" >}}
**Da ricordare**

- Assumere è anche aprire una porta.
- Verifica chi c'è dietro, con gentilezza ma davvero.
- Accessi minimi all'inizio: la fiducia cresce col tempo.
{{< /alert >}}

*Prossimo episodio, lunedì: gli script degli altri.*

## Fonti

- KnowBe4, [How a North Korean Fake IT Worker Tried to Infiltrate Us](https://blog.knowbe4.com/how-a-north-korean-fake-it-worker-tried-to-infiltrate-us) (luglio 2024)
- KnowBe4, [Frequently Asked Questions About KnowBe4's Fake IT Worker Blog](https://blog.knowbe4.com/north-korean-fake-it-worker-faq) (2024)
- FBI, [North Korean IT Workers Conducting Data Extortion](https://www.ic3.gov/PSA/2025/PSA250123), PSA I-012325-PSA (gennaio 2025)
