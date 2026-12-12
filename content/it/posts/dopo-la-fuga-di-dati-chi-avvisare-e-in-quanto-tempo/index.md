---
title: "Attacchi ordinari, episodio 36: dopo la fuga di dati, chi avvisare e in quanto tempo"
categories:
- security
tags:
- security
- data-breach
- gdpr
- incident-response
- ordinary-attacks
date: '2027-02-24T08:00:00+01:00'
draft: false
slug: dopo-la-fuga-di-dati-chi-avvisare-e-in-quanto-tempo
translationKey: ordinary-attacks-36
series:
- Attacchi ordinari
series_order: 36
cover: cover.jpg
showHero: true
description: "Venerdì, ore 18: il team conferma che dati dei clienti sono usciti dall'azienda. La domanda non è più come, ma chi avvisare, cosa dire, ed entro quando, e l'orologio è già partito. Nel 2023 una falla in un software di trasferimento file ha colpito migliaia di organizzazioni, molte delle quali l'hanno saputo da un fornitore settimane dopo; nel 2026 due operatori telefonici francesi hanno ricevuto una multa di 42 milioni di euro, anche perché le mail inviate ai clienti non dicevano abbastanza. La regola delle 72 ore, il messaggio che aiuta davvero le persone, e il piano da scrivere prima che serva."
summary: "Dopo una fuga di dati, chi va avvisato, in quanto tempo, e con quali parole: le 72 ore per il Garante, l'informazione alle persone senza ritardo, la fuga di un fornitore che diventa la tua, e una multa da 42 milioni di euro che ha giudicato anche le mail ai clienti. E il piano da preparare finché è tutto tranquillo."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 36 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Venerdì, ore 18. Il team lo conferma: **dati dei clienti sono usciti dall'azienda**. Nessuno sa ancora esattamente quali, né quanti.

La domanda non è più *come*. È: **chi avvisiamo, cosa diciamo, ed entro quando?** L'avvocata è in ferie, il direttore è in aereo, e nessuno ricorda dove sia la procedura.

E l'orologio è già partito.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-36-apres-la-fuite/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 36: dopo la fuga di dati, chi avvisare e in quanto tempo" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 103 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **MOVEit Transfer, 2023.** Tra maggio e giugno 2023, un gruppo criminale ha usato una falla di MOVEit Transfer, un software di trasferimento file, per rubare dati alle organizzazioni che lo usavano. Molte vittime non erano nemmeno clienti del software: lo era il loro fornitore di buste paga, l'assicuratore o il fondo pensione. L'azienda di sicurezza Emsisoft, che ha contato le comunicazioni pubbliche, [è arrivata a 2.771 organizzazioni e circa 95 milioni di persone](https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/) a maggio 2024, un conteggio che, precisa, contiene doppioni. Per molti, la notizia è arrivata da un fornitore, settimane dopo il furto.
- **Free e Free Mobile, 2026.** A gennaio 2026, l'autorità francese per la protezione dei dati [ha multato i due operatori per 42 milioni di euro](https://www.cnil.fr/en/sanction-free-2026) dopo un attacco di ottobre 2024 che ha raggiunto i dati di circa 24 milioni di contratti. Oltre alle mancanze di sicurezza, la CNIL ha rilevato che **le mail inviate agli abbonati non contenevano le informazioni obbligatorie**, quindi le persone non potevano capire bene le conseguenze né come proteggersi.

## Come funziona, senza gergo

In Europa, il GDPR fissa due orologi.

```mermaid
flowchart LR
  F[Fuga confermata] --> A[Garante: entro 72 ore]
  F --> P[Persone coinvolte, se il rischio è alto: senza ritardo]
  F --> O[Gli altri: fornitori, clienti, assicuratore, polizia, banca]
  P --> M[Un messaggio chiaro: cosa è successo, cosa cambia, cosa fare]
```

1. **L'autorità** (il Garante per la protezione dei dati personali in Italia) va avvisata **entro 72 ore** da quando si viene a conoscenza della violazione, anche se non si sa ancora tutto: la notifica si può completare dopo.
2. **Le persone coinvolte** vanno avvisate **senza ingiustificato ritardo** quando il rischio per loro è alto, **con parole semplici**.

Un messaggio utile dice tre cose: **cosa è successo**, **cosa cambia per loro**, e **cosa possono fare adesso** (cambiare quella password, diffidare di quei falsi messaggi, scrivere a quell'indirizzo). Dirlo tardi, o dirlo in modo vago, lascia le persone esposte all'attacco successivo: il phishing che sfrutta la fuga di dati.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Orologi**: GDPR art. 33 (autorità, 72 h dalla conoscenza, notifica in più fasi ammessa) e art. 34 (persone, senza ingiustificato ritardo se rischio alto); NIS2 aggiunge un preallarme entro 24 h e una notifica entro 72 h per i soggetti essenziali e importanti; i contratti spesso impongono di avvisare i clienti entro 24-72 h; i dati delle carte portano con sé il processo PCI e dell'acquirer.
- **Prove**: si può dire cosa è uscito solo se si hanno i log: accessi ai database e allo storage a oggetti, volumi in uscita, log applicativi con identificativi utente, conservati abbastanza a lungo (mesi, non giorni) e fuori dalla portata dell'attaccante.
- **Mappa dei dati**: sapere dove stanno i dati personali, compresi export, backup, copie di test e fornitori; è ciò che trasforma "non lo sappiamo" in "questi 12.000 clienti, questi campi".
- **Fornitori**: contratti con un termine di notifica, un contatto che risponde di notte, e il diritto ai dettagli necessari per la tua notifica.
- **Procedura**: un albero decisionale (dati personali? quale rischio? chi decide?), modelli pre-approvati in ogni lingua, un registro delle violazioni (art. 33(5), anche quelle non notificate), e un'esercitazione all'anno.
- **Minimizzazione**: un dato mai conservato non va notificato; cancella i vecchi clienti e i vecchi export.
</details>

## Perché va male

- **Nessuno si è preparato.** La procedura esiste da qualche parte, ma nessuno sa chi decide.
- **La paura di dirlo.** Aspettare "di saperne di più" fa scadere le 72 ore.
- **Log mancanti.** Senza, è impossibile dire cosa è uscito, quindi chi è coinvolto.
- **Il linguaggio legale.** Messaggi scritti per proteggere l'azienda invece che per aiutare le persone.
- **Il silenzio del fornitore.** Quando la fuga è da un fornitore, lo si sa tardi, e l'orologio resta il tuo.

## I segnali

- Nessuno sa rispondere, oggi, a **"chi decide di notificare?"**
- Nessun **modello** per il Garante né per i clienti.
- Log conservati **solo pochi giorni**.
- Contratti con i fornitori **senza termine di notifica**.
- Una lista dei posti dove stanno i dati personali **vecchia di anni**, o inesistente.

## Cosa fare

**Per te**
1. Se ricevi un avviso di fuga di dati, **cambia la password coinvolta** (e ovunque l'avessi riusata).
2. **Aspettati falsi messaggi** che sfruttano la fuga: falsi rimborsi, false "verifiche di sicurezza". Vai tu sul sito ufficiale.
3. Se sono usciti dati bancari, **controlla gli estratti conto** e gli addebiti diretti.

**Per il tuo team o la tua azienda**
1. Decidete **adesso chi decide**, chi scrive e chi chiama, con un sostituto per ognuno.
2. Preparate **modelli** per il Garante e per le persone coinvolte, con parole semplici.
3. Mettete un **termine di notifica** nei contratti con i fornitori.

**Se sei tecnico**
1. **Conserva i log** che dicono cosa è uscito, abbastanza a lungo e fuori portata.
2. **Sappi dove stanno i dati personali**, export e copie compresi.
3. **Conservane meno**: cancella ciò che non serve più.

## Se è già successo

- **Fai partire l'orologio**: annota quando ne sei venuto a conoscenza.
- **Notifica il Garante** entro 72 ore con ciò che sai, poi completa.
- **Avvisa le persone** con parole semplici: cosa, cosa cambia, cosa fare.
- **Avvisa i fornitori e i partner** coinvolti, e sporgi denuncia se è un reato.
- **Registra tutto** nel registro delle violazioni, poi fai un'analisi a mente fredda.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 27: the extra page** dello store della community si ispira al furto tramite software di trasferimento del 2023, e si gioca interamente dal lato della difesa: **1. The extra page**, dove trovi cosa ha lasciato l'intruso e chiudi la porta, e **2. The list**, dove elenchi cosa è uscito e chi va avvisato. L'ultima missione racconta i fatti, con le fonti.

{{< alert "circle-info" >}}
**Da ricordare**

- 72 ore per il Garante, senza ritardo per le persone a rischio alto.
- Un buon messaggio: cosa è successo, cosa cambia, cosa fare.
- Scrivi il piano prima che serva.
{{< /alert >}}

*Prossimo episodio, venerdì: l'ultimo. Difendere la propria casa.*

## Fonti

- Emsisoft, [Unpacking the MOVEit Breach: Statistics and Analysis](https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/) (aggiornato a maggio 2024)
- CNIL, [Data breach: FREE MOBILE and FREE fined €42 million](https://www.cnil.fr/en/sanction-free-2026) (gennaio 2026)
- Regolamento (UE) 2016/679 (GDPR), [articoli 33 e 34](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
