---
title: "Attacchi ordinari, episodio 2: cosa incolliamo negli assistenti IA"
categories:
- security
tags:
- security
- cybersecurity
- ai
- llm
- shadow-ai
- data-protection
- ordinary-attacks
date: '2026-12-18T08:00:00+01:00'
draft: false
slug: cosa-incolliamo-negli-assistenti-ia
translationKey: ordinary-attacks-02
series:
- Attacchi ordinari
series_order: 2
cover: cover.jpg
showHero: true
description: "Un contratto da riassumere entro lunedì, un assistente IA sul telefono, e trenta pagine incollate in un colpo solo. Alcuni ingegneri di un grande produttore di chip hanno fatto lo stesso con del codice sorgente nel 2023, migliaia di conversazioni condivise sono finite nei motori di ricerca nel 2025, e in uno studio più di un file su cinque inviato a questi strumenti conteneva dati sensibili. Dove va davvero quello che incolli, perché lo fanno tutti, i segnali, e cosa fare, per te, il tuo team e chi gestisce i sistemi."
summary: "Venerdì, 17:40, trenta pagine di un contratto riservato incollate in un assistente IA personale. Il riassunto è perfetto, e il contratto è uscito dall'azienda. I quattro posti dove finisce il tuo testo, perché vietare questi strumenti non funziona, e i tre gesti che funzionano: pulire prima di incollare, uno strumento approvato per tutti, e un filtro su quello che esce."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 2 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Venerdì, sei meno venti. La tua responsabile ti inoltra un contratto di servizio di trenta pagine con una nota: "Mi mandi una sintesi dei rischi prima della riunione di lunedì?"

Hai un treno da prendere. Sul telefono c'è l'assistente IA che usi per tutto: le ricette, i messaggi di compleanno, le e-mail in inglese. Copi tutto il contratto, lo incolli, e scrivi "riassumi i rischi principali per noi". Trenta secondi dopo, la risposta è ottima: cinque punti, la penale individuata, una domanda da fare al cliente. La inoltri alla responsabile con un pollice in su.

Nessuno è stato attaccato. Niente è stato rubato. Ma il nome del cliente, il prezzo, la penale e la firma del direttore finanziario ora stanno in un account personale, presso un servizio con cui la tua azienda non ha nessun contratto, in una cronologia che probabilmente non svuoterai mai.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-02-ce-quon-colle/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 2: cosa incolliamo negli assistenti IA" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 100 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Un grande produttore di chip, primavera 2023.** Poche settimane dopo aver permesso ai suoi ingegneri di usare ChatGPT, Samsung ha scoperto che alcuni dipendenti ci avevano incollato codice sorgente interno e appunti di riunione, per correggere bug e scrivere verbali. A maggio, una nota interna [ha vietato gli strumenti di IA generativa sui dispositivi e sulle reti dell'azienda](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak), citando il rischio di non poter più recuperare né cancellare quei dati. Nessuno è stato hackerato: delle persone facevano il loro lavoro più in fretta.
- **Le conversazioni condivise, estate 2025.** La finestra di condivisione di ChatGPT aveva una casella: *Rendi questa chat individuabile*. La gente la spuntava per mandare una conversazione a un collega, senza capire che voleva dire anche ai motori di ricerca. Migliaia di conversazioni, alcune con nomi, CV o lavoro riservato, [si trovavano su Google](https://www.theregister.com/2025/08/01/openai_removes_chatgpt_selfdoxing_option/) prima che OpenAI togliesse l'opzione il 31 luglio 2025.
- **Cosa misurano le aziende.** Harmonic Security ha analizzato i prompt e i file inviati agli strumenti di IA dai dipendenti dei suoi clienti in tre mesi del 2025: [il 22% dei file e circa il 4% dei prompt conteneva dati sensibili](https://www.helpnetsecurity.com/2025/08/05/genai-sensitive-data-exposure/), con il codice sorgente in testa, spesso tramite account personali.

## Come funziona, senza gergo

Incollare un testo in un assistente IA sembra come scrivere su un quaderno. È più simile a un'e-mail mandata a un'azienda che non conosci, e che ne tiene una copia.

```mermaid
flowchart LR
  A["Tu<br/>(dentro l'azienda)"] -->|incolla| B["Un servizio di IA<br/>account personale"]
  B --> C["1. Salvato nella cronologia"]
  B --> D["2. Forse usato per l'addestramento<br/>(secondo le impostazioni)"]
  B --> E["3. Condiviso con un link"]
  B --> F["4. Esposto se l'account<br/>viene rubato"]
```

Quattro cose possono succedere a quello che incolli, e nessuna ha bisogno di un attaccante:

1. **Esce dall'azienda.** Su un account personale, l'azienda non ha nessun contratto con il servizio, nessuna voce sulla durata di conservazione, e nessun modo di chiederne la cancellazione.
2. **Resta.** La maggior parte degli assistenti tiene la tua cronologia per farti tornare indietro. Mesi dopo, il contratto è ancora lì.
3. **Può servire ad addestrare il prossimo modello**, a seconda del servizio e di impostazioni che quasi nessuno apre. Le offerte business di solito lo escludono, quelle per i privati spesso no, di default.
4. **Può diventare pubblico**: un link condiviso alla persona sbagliata o indicizzato da un motore di ricerca, o un account preso con una password riusata altrove (sarà un prossimo episodio). Tutta la cronologia se ne va con lui.

<details>
<summary><strong>Per i tecnici</strong></summary>

- Il rischio è soprattutto una questione di **governance dei dati**, non di comportamento del modello: conservazione, esclusione dall'addestramento, localizzazione dei dati, sub-responsabili, e l'esistenza di un accordo sul trattamento con il fornitore. Le offerte enterprise offrono in genere nessun addestramento sui tuoi dati, SSO, impostazioni di conservazione e log di audit. Quelle consumer no.
- I dati sensibili escono anche dalle **funzioni di IA integrate in altri strumenti** (estensioni del browser, trascrittori di riunioni, correttori), non solo dalle finestre di chat. Un inventario richiede log di rete, non solo un questionario.
- Un **gateway o una regola DLP** sul traffico verso i domini di IA può individuare grandi incollaggi e upload, bloccare i pattern di segreti noti (chiavi API, IBAN, codici fiscali) e reindirizzare allo strumento approvato. È un guardrail, non un muro: un telefono in 4G ci gira intorno, ed è per questo che lo strumento approvato deve essere abbastanza buono da essere preferito.
- Per il GDPR, incollare dati personali di clienti o dipendenti in un servizio non approvato è un trasferimento a un responsabile del trattamento senza contratto: è affare del DPO, non solo dell'IT.
</details>

## Perché funziona

Perché questi strumenti sono davvero utili, e chi li usa sta cercando di fare bene il proprio lavoro.

- **Fanno risparmiare tempo vero.** Riassumere trenta pagine in trenta secondi non è pigrizia, è l'uso previsto dello strumento. Vietarlo vuol dire chiedere alle persone di essere più lente dei colleghi.
- **Sembra privato.** Una finestra di chat sembra una conversazione con se stessi. Niente sullo schermo dice "stai mandando questo a un'altra azienda".
- **Nessuno ha detto cosa è permesso.** In molte aziende non c'è né uno strumento approvato né una regola. Quindi ognuno usa il proprio account, e nessuno lo dichiara: è quella che si chiama *shadow AI*.
- **Le conseguenze sono invisibili.** Non si rompe niente il giorno dopo. I dati sono altrove, tranquilli, finché una fuga, un procedimento giudiziario o un link condiviso non li fa riemergere.

## I segnali

Fermati dieci secondi prima di incollare se:

- Il testo contiene **nomi di clienti, colleghi o pazienti**, importi, condizioni contrattuali, o qualsiasi cosa marcata come riservata.
- Contiene **codice, file di configurazione, log o chiavi**: i segreti si nascondono lì più spesso di quanto pensi.
- Stai usando un **account personale**, o non sai se la tua azienda ha uno strumento approvato.
- Stai per cliccare su **condividi**, e non hai controllato chi può vedere il link.
- Un collega dice "io incollo tutto, va bene": forse, se è lo strumento approvato. Chiedi quale.

## Cosa fare

**Per te**
1. Prima di incollare, togli nomi, importi, identificativi e segreti. "Cliente A, importo X" dà lo stesso riassunto.
2. Usa lo strumento approvato dalla tua azienda, con l'account di lavoro. Se non c'è, chiedilo: probabilmente non sei l'unico ad averne bisogno.
3. Apri una volta le impostazioni del tuo assistente: disattiva l'addestramento sulle tue conversazioni se puoi, e cancella la cronologia che non ti serve.

**Per il tuo team o la tua azienda**
1. Fornite uno strumento di IA approvato, con un contratto che escluda l'addestramento sui vostri dati, e abbastanza buono da essere preferito a quelli personali.
2. Scrivete una regola di una pagina che dica cosa ci si può mettere (pubblico, interno) e cosa mai (dati dei clienti, dati sanitari, segreti), con esempi.
3. Rendetelo normale: chiunque deve poter dire "ho usato l'IA per questo" senza paura. Non si protegge quello che nessuno dichiara.

**Se sei tecnico**
1. Mappa dove vanno i dati: log del proxy e del DNS verso i servizi di IA, estensioni del browser, funzioni di IA attive nei vostri strumenti SaaS.
2. Metti un gateway o una regola DLP davanti ai domini di IA: individua i grandi upload e i pattern di segreti, e indirizza allo strumento approvato.
3. Imponi l'SSO sullo strumento approvato, imposta la conservazione, e disattiva la condivisione pubblica delle conversazioni quando il prodotto lo permette.

## Se è già successo

Se hai incollato qualcosa che non dovevi:

- **Cancella la conversazione** dalla cronologia, e controlla se ne hai condiviso il link. Se sì, cancella il link.
- **Avvisa il tuo responsabile, o il team di sicurezza o il DPO.** Non è una confessione, è un'informazione: potrebbero dover controllare le condizioni del servizio, e se ci sono dati personali, il GDPR impone loro delle scadenze.
- **Se era un segreto** (una password, una chiave API, un token), consideralo trapelato: cambialo subito. Un segreto incollato presso terzi non è più un segreto.

## Vivilo in BREACH

Nello store della community di [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 17: what gets pasted** si ispira al caso del 2023: sotto mandato, individui i grandi upload nel log di un gateway di IA, scrivi il filtro che tiene il riservato in casa, e l'ultima missione racconta i fatti, con le fonti. Il **Side series: Shadow AI** ti porta in un'agenzia di selezione dove nessuno ha dichiarato di usare l'IA: con la DPO, ritrovi nei log dove vanno i CV.

{{< alert "circle-info" >}}
**Da ricordare**

- Incollare in un'IA è mandare fuori. Incolla solo quello che manderesti per e-mail a uno sconosciuto.
- Usa lo strumento approvato con l'account di lavoro. Se non c'è, chiedilo.
- Se hai incollato un segreto, non è più un segreto: cambialo.
{{< /alert >}}

*Prossimo episodio, domenica: chi è collegato al tuo router di casa?*

## Fonti

- Bloomberg, [Samsung vieta l'IA ai dipendenti dopo una fuga di dati tramite ChatGPT](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak) (maggio 2023)
- The Register, [OpenAI toglie l'opzione che rendeva individuabili le chat condivise](https://www.theregister.com/2025/08/01/openai_removes_chatgpt_selfdoxing_option/) (agosto 2025)
- Help Net Security, [Harmonic Security: dati sensibili nei file e nei prompt inviati alle IA, T2 2025](https://www.helpnetsecurity.com/2025/08/05/genai-sensitive-data-exposure/)
