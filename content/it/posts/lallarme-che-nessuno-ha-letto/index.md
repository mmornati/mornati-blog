---
title: "Attacchi ordinari, episodio 30: l'allarme che nessuno ha letto"
categories:
- security
tags:
- security
- detection
- soc
- incident-response
- ordinary-attacks
date: '2027-02-12T08:00:00+01:00'
draft: false
slug: lallarme-che-nessuno-ha-letto
translationKey: ordinary-attacks-30
series:
- Attacchi ordinari
series_order: 30
cover: cover.jpg
showHero: true
description: "Sullo schermo della sicurezza scorrono centinaia di allarmi, come ogni sera; uno è rosso, software malevolo, gravità massima; qualcuno lo vede e lo passa avanti, nessuno agisce, e tre settimane dopo milioni di carte bancarie sono sparite. Nel 2013 il nuovissimo strumento di rilevamento di una grande catena americana ha dato l'allarme più volte; gli allarmi sono stati inoltrati, poi lasciati senza seguito, e circa 40 milioni di carte sono state rubate. Perché un allarme senza responsabile è solo un'informazione, come quello vero annega nel rumore, e cosa fa un buon allarme: raro, chiaro, con un nome e una prima azione."
summary: "Lo strumento ha suonato, l'allarme è stato visto, inoltrato, e nessuno ha agito. Perché il rilevamento senza risposta non cambia niente, come il rumore e la mancanza di un responsabile fanno passare l'allarme importante, e come costruire meno allarmi, su cui qualcuno agisce davvero."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 30 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Martedì, 22:47. Sullo schermo della sicurezza scorrono gli allarmi: una scansione di porte, un login fallito, un certificato in scadenza. Centinaia, come ogni sera.

Una riga è rossa: **software malevolo, critico.** La persona di turno la vede, la annota, e la inoltra al team responsabile.

Nessuno agisce. Né quella sera, né il giorno dopo. Tre settimane più tardi, milioni di carte bancarie sono state copiate alle casse.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-30-l-alerte/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 30: l'allarme che nessuno ha letto" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 99 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Target, fine 2013.** Gli attaccanti sono entrati con l'accesso di un fornitore (abbiamo raccontato questa parte nell'[episodio 20](/it/il-tuo-anello-debole-e-dal-fornitore/)). Mentre installavano il loro software malevolo sui sistemi di cassa, **il nuovissimo strumento di rilevamento di Target ha dato l'allarme, più volte**, al livello di gravità più alto. Il team che lo sorvegliava giorno e notte l'ha annotato e ha avvisato il team di sicurezza della sede. Secondo [Bloomberg Businessweek](https://www.bloomberg.com/news/articles/2014-03-13/target-missed-warnings-in-epic-hack-of-credit-card-data), non è seguito niente.
- **Il Senato.** Un rapporto dello staff della commissione Commercio del Senato americano (marzo 2014) ha anche concluso che Target sembrava non aver reagito a diversi avvisi automatici del suo software anti-intrusione.
- **Il risultato.** Circa **40 milioni di carte di pagamento** e i dati personali di fino a **70 milioni di persone** sono stati rubati, secondo l'azienda. Interpellata sugli allarmi, [una portavoce ha detto](https://www.bankinfosecurity.com/did-target-ignore-security-warning-a-6630) che, col senno di poi, l'azienda stava verificando se decisioni diverse avrebbero cambiato l'esito.

Gli esperti citati all'epoca hanno indicato l'ovvio: un team di sicurezza che riceve **centinaia o migliaia di allarmi al giorno** può facilmente perdere, o sottovalutare, quello che conta.

## Come funziona, senza gergo

Il rilevamento è solo metà del lavoro. Un allarme su cui **nessuno agisce** non protegge niente.

```mermaid
flowchart LR
  T[Strumento di rilevamento] --> A[Migliaia di allarmi]
  A --> N{Un responsabile e un piano?}
  N -->|no| W[Tutti lo vedono, tutti aspettano]
  N -->|sì| R[Qualcuno agisce, in pochi minuti]
```

Due cose fanno fallire gli allarmi:

1. **Il rumore.** Quando ogni allarme è "urgente", nessuno lo è. Si impara a scorrere, e quello vero annega.
2. **Nessun responsabile.** Un allarme senza nome è solo un'informazione. Tutti lo vedono, e ognuno pensa che agirà qualcun altro. Inoltrare sembra agire, ma non lo è.

Un buon allarme è **raro, chiaro, e arriva con un nome e una prima azione**: chi lo guarda, entro quando, e la prima cosa da fare (isolare la macchina, bloccare l'account).

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Qualità prima della quantità**: misura il tasso di falsi positivi per regola, togli o regola quelle rumorose; ogni regola deve avere una motivazione scritta, un responsabile e un playbook di risposta.
- **La gravità deve voler dire qualcosa**: un allarme "critico" sveglia una persona con un tempo di risposta breve; ciò che non lo merita non deve essere critico.
- **Prima risposta automatica** per i rilevamenti affidabili: isolare l'host, disattivare l'account, bloccare l'hash, poi lasciare indagare le persone. Gli strumenti di rilevamento spesso arrivano col blocco automatico spento; decidilo esplicitamente.
- **Un'escalation che chiude il cerchio**: un allarme viene preso in carico, assegnato e chiuso con una motivazione; gli allarmi critici non presi in carico salgono automaticamente.
- **Testare la catena**: test di rilevamento regolari (test atomici, purple team, canary token), controllando che l'allarme arrivi alla persona giusta e faccia partire l'azione prevista.
- **Correlare**: un allarme malware su una cassa più un traffico in uscita insolito è una storia, non due ticket.
</details>

## Perché funziona

- **La stanchezza da allarmi.** Migliaia di allarmi inutili insegnano a ignorarli tutti.
- **Strumenti nuovi.** Uno strumento appena installato è ancora "in taratura"; ci si fida meno dei suoi allarmi.
- **Responsabilità diluita.** Sorveglianza qui, risposta là: ognuno pensa che se ne occupi l'altro.
- **Inoltrare mette la coscienza a posto.** Il ticket passa, la coscienza è tranquilla.
- **Bloccare fa paura.** Si esita ad attivare le risposte automatiche per paura di rompere la produzione.

## I segnali

- Più allarmi al giorno di quanti chiunque possa **leggere**.
- Allarmi critici **non presi in carico** o senza un responsabile con un nome.
- "Sorveglianza" e "risposta" in **team diversi**, senza un playbook comune.
- Strumenti di rilevamento in modalità **"solo allarme"**, mesi dopo l'installazione.
- Nessuno ha **testato** di recente se un allarme raggiunge una persona alle 3 di notte.

## Cosa fare

**Per te**
1. Quando uno strumento ti avvisa, **non limitarti a inoltrare**. Chiedi chi agisce, ed entro quando.
2. Se non sai se un allarme conta, **fallo salire a voce**: telefona, non limitarti a una mail.
3. Annota cosa hai visto e fatto; conterà dopo.

**Per il tuo team o la tua azienda**
1. **Meno allarmi, migliori**: ognuno con un responsabile, una scadenza e un primo passo scritto.
2. Date a sorveglianza e risposta **un playbook comune** e un solo posto dove vivono gli allarmi.
3. Dopo ogni incidente, rivedete **gli allarmi ignorati**, senza cercare colpevoli.

**Per la piattaforma**
1. **Taglia il rumore**: regola o togli le regole con molti falsi positivi.
2. **Automatizza la prima risposta** agli allarmi critici affidabili.
3. **Testa la consegna**: simula dei rilevamenti e verifica che arrivino a qualcuno che agisce.

## Se è già successo

- **Ricostruisci la cronologia**: quando è arrivato il primo allarme, chi l'ha visto, cosa è seguito.
- **Contieni subito**: isola i sistemi colpiti, rinnova le credenziali, blocca gli indicatori.
- **Notifica** come richiesto (Garante, circuiti delle carte, persone coinvolte).
- **Correggi il processo, non solo la persona**: responsabile, gravità, playbook, automazione.
- **Controlla gli altri allarmi ignorati** dello stesso periodo; spesso ce ne sono altri.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 36: the refrigeration contractor** dello store della community si ispira alla fuga di dati della catena del 2013: in **1. Two alerts closed** riapri ciò che era stato archiviato, e in **2. The refrigeration contractor** risali la pista fino al fornitore. Per allenare le basi della lettura degli allarmi, i training **Reading a log** e **Your first rule** insegnano a contare, filtrare, concludere, e scrivere una regola di cui fidarsi.

{{< alert "circle-info" >}}
**Da ricordare**

- Un allarme su cui nessuno agisce è solo rumore.
- Meno allarmi, ognuno con un nome e una prima azione.
- Inoltrare non è agire.
{{< /alert >}}

*Prossimo episodio, domenica: la porta che si tiene per gentilezza.*

## Fonti

- Bloomberg Businessweek, [Missed Alarms and 40 Million Stolen Credit Card Numbers: How Target Blew It](https://www.bloomberg.com/news/articles/2014-03-13/target-missed-warnings-in-epic-hack-of-credit-card-data) (marzo 2014)
- BankInfoSecurity, [Did Target ignore security warning?](https://www.bankinfosecurity.com/did-target-ignore-security-warning-a-6630) (marzo 2014)
- Commissione Commercio del Senato americano, *A "Kill Chain" Analysis of the 2013 Target Data Breach*, rapporto dello staff (marzo 2014)
- Krebs on Security, [Target hackers broke in via HVAC company](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/) (febbraio 2014)
