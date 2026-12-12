---
title: "Attacchi ordinari, episodio 1: la falsa chiamata all'help desk"
categories:
- security
tags:
- security
- cybersecurity
- social-engineering
- vishing
- help-desk
- mfa
- ordinary-attacks
date: '2026-12-16T08:00:00+01:00'
draft: false
slug: il-falso-tecnico-al-telefono
translationKey: ordinary-attacks-01
series:
- Attacchi ordinari
series_order: 1
cover: cover.jpg
showHero: true
description: "Una collega chiama l'help desk: telefono nuovo, non riesce ad accedere, scadenza tra un'ora, potresti solo resettare la password e il codice? Nel 2025 chiamate come questa hanno aperto le porte di Marks & Spencer e di Co-op, e nel 2023 quelle di un gruppo di casinò, per centinaia di milioni di danni. Cosa è successo davvero, come funziona senza nessuna falla tecnica, perché funziona con bravi operatori dell'help desk, i segnali, e cosa fare, per te, il tuo team e chi gestisce i sistemi."
summary: "Lunedì, 8:50, una collega chiama l'help desk perché ha un telefono nuovo e una scadenza. Solo che non è lei. La telefonata che è costata circa 300 milioni di sterline a Marks & Spencer, perché funziona con persone che vogliono aiutare, e i tre gesti che la rendono inutile, dal «riattacca e richiama» al secondo fattore che non si può dettare."
---

{{< badge >}}Per tutti{{< /badge >}} {{< badge >}}Al lavoro{{< /badge >}}

*Episodio 1 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Lunedì, nove meno dieci. Squilla il telefono dell'help desk.

"Ciao, sono Giulia, della contabilità. Scusa il disturbo, ho cambiato telefono questo weekend e adesso non riesco più ad accedere, l'app mi chiede un codice che non ricevo più. La chiusura del mese è alle dieci e la mia responsabile mi sta già chiedendo dove sono i miei numeri… Potresti solo resettarmi la password e mettere il codice sul telefono nuovo? Per favore?"

Conosce il nome della sua responsabile. Sa che la chiusura è oggi. Sembra stressata, educata, un po' imbarazzata. L'operatore ha dodici ticket in coda e l'obiettivo di chiuderne ognuno in meno di cinque minuti. Vuole aiutare. E lo fa. Quattro minuti dopo, "Giulia" è dentro.

Solo che non era Giulia.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-01-faux-technicien/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 1: la falsa chiamata all'help desk" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 85 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

Non è un'ipotesi. È, quasi parola per parola, l'inizio di alcuni degli attacchi più costosi degli ultimi anni.

- **Marks & Spencer, aprile 2025.** Gli attaccanti hanno chiamato l'help desk fingendosi dipendenti, e hanno ottenuto il reset di password e di secondi fattori. Da lì si sono mossi nella rete e hanno lanciato un ransomware. Gli ordini online si sono fermati per settimane, e l'azienda ha stimato il costo in [circa 300 milioni di sterline](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/).
- **Co-op, pochi giorni dopo.** Stessa tecnica, stesso tipo di chiamata. Co-op ha spento una parte dei suoi sistemi in tempo per fermare il ransomware, ma [ha confermato che i dati di tutti i suoi 6,5 milioni di soci erano stati copiati](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records).
- **MGM Resorts, settembre 2023.** Il gruppo dietro questi attacchi ha trovato un dipendente su LinkedIn, ha chiamato l'help desk fingendosi lui, e ha ottenuto l'accesso al suo account. Camere d'albergo, slot machine e prenotazioni sono state bloccate per una decina di giorni, e MGM [ha stimato l'impatto in circa 100 milioni di dollari](https://www.insurancejournal.com/news/national/2024/01/31/758619.htm).

L'agenzia americana per la cybersicurezza CISA e l'FBI descrivono lo schema nel loro [avviso su questo gruppo](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a): raccogliere nomi e dati personali, poi convincere l'help desk a resettare le credenziali o il secondo fattore, spesso fingendosi un dipendente.

Lo stesso trucco funziona anche al contrario. A luglio 2020, degli attaccanti [hanno chiamato dipendenti di Twitter presentandosi come il reparto IT](https://www.dfs.ny.gov/Twitter_Report), per un "problema con la VPN", e li hanno mandati su una falsa pagina di login. Con gli accessi ottenuti hanno preso di mira 130 account, tra cui quelli di Barack Obama, Joe Biden, Elon Musk e Apple, per pubblicare una truffa in Bitcoin. Il regolatore di New York che ha indagato ha scoperto che lo strumento interno usato era aperto a più di 1.000 dipendenti.

## Come funziona, senza gergo

Immagina un palazzo con un'ottima serratura su ogni porta. La serratura è la password più il codice sul telefono (il "secondo fattore"). È difficile da scassinare. Ma il palazzo ha anche una portineria con un passe-partout, il cui lavoro è far entrare chi ha perso il badge. L'attaccante non tocca la serratura: va in portineria e dice di aver perso il badge.

```mermaid
flowchart LR
  A["1. Un profilo pubblico<br/>nome, ruolo, responsabile"] --> B["2. Una chiamata all'help desk<br/>urgenza + una buona ragione"]
  B --> C["3. Reset<br/>nuova password,<br/>codice sul telefono dell'attaccante"]
  C --> D["4. Dentro come 'Giulia'<br/>con tutti i suoi accessi"]
  D --> E["5. Poi: dati copiati,<br/>ransomware"]
```

Tutto quello che serve all'attaccante per il passo 1 è pubblico o in vendita: un profilo professionale dà il nome, il ruolo e spesso il responsabile; una vecchia fuga di dati dà un numero personale o una data di nascita; il sito dell'azienda dà il numero dell'help desk. Il passo 2 dura pochi minuti. Il passo 3 è quello che conta: l'help desk ha *legittimamente* il potere di cambiare chi possiede un account. Dopo, la password migliore del mondo non serve a niente, perché l'attaccante *è* Giulia per tutti i sistemi.

<details>
<summary><strong>Per i tecnici</strong></summary>

- Il passo vulnerabile è il **processo di recupero dell'account**, non l'autenticazione. La maggior parte dei provider di identità permette a un operatore dell'help desk di resettare una password, cancellare i metodi MFA o emettere un accesso temporaneo. Chi convince l'operatore eredita l'account.
- Una **MFA resistente al phishing** (chiavi FIDO2, passkey legate a un dispositivo) impedisce di inoltrare un codice in tempo reale, ma non impedisce all'help desk di registrare un *nuovo* autenticatore per l'attaccante. Il processo di recupero deve essere solido quanto il fattore che sostituisce.
- La traccia tipica nei log: un metodo di autenticazione rimosso o aggiunto, una password resettata da un amministratore, poi un accesso da un nuovo dispositivo o da un nuovo paese nei minuti successivi. Questa sequenza merita un allarme prioritario, soprattutto sugli account privilegiati.
- Le misure raccomandate dalla CISA per questo gruppo includono MFA resistente al phishing, controllo delle applicazioni, monitoraggio degli strumenti di accesso remoto e backup offline: [AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a).
</details>

## Perché funziona

Non perché gli operatori dell'help desk siano distratti. Perché fanno bene il loro lavoro.

- **Il loro lavoro è aiutare.** Un help desk esiste per sbloccare le persone. Dire "no" a una collega stressata sembra un fallimento.
- **Sono misurati sulla velocità.** Tempo di risoluzione, ticket all'ora, voto di soddisfazione. Nessuno riceve un premio per la chiamata che ha rallentato.
- **L'urgenza fa parte della storia.** La chiusura alle dieci, la responsabile che aspetta, il cliente sull'altra linea. L'urgenza riduce il tempo che passiamo a pensare.
- **I dettagli suonano giusti.** Un nome, un team, una responsabile, il gergo giusto. Prendiamo "sa delle cose sull'azienda" come prova di "lavora nell'azienda". Non lo è: quei dettagli sono pubblici.
- **Controllare sembra maleducato.** Chiedere a una collega di dimostrare chi è sembra un'accusa. Gli attaccanti contano su questa gentilezza.

## I segnali

Fermati dieci secondi se una chiamata ha diversi di questi elementi:

- Ti chiedono di **resettare una password o il secondo fattore**, o di aggiungere un nuovo telefono, soprattutto per un responsabile o un amministratore.
- Un'**urgenza** che non lascia il tempo di verificare ("sono in riunione tra due minuti", "la chiusura è alle dieci").
- La persona **non può o non vuole** essere richiamata al numero che l'azienda ha già ("il mio vecchio telefono è rotto, chiamami su questo").
- Una **pressione gerarchica**: "il mio direttore ne ha bisogno subito", "dirò alla tua responsabile che mi hai bloccata".
- Qualcuno **ti chiama** "dall'IT" per un problema che non hai segnalato, e ti chiede un codice o di accedere da un link.

## Cosa fare

**Per te**
1. Non leggere mai un codice ad alta voce al telefono, a nessuno, nemmeno "all'IT". Un vero help desk non ha mai bisogno del codice che hai appena ricevuto.
2. Se qualcuno ti chiama "dall'IT" o "dalla banca", riattacca e richiama il numero che conosci già (l'intranet, il retro della carta), non quello che ti danno.
3. Quando sei *tu* a chiamare l'help desk, aspettati di essere verificato e non prenderla male. Un help desk che verifica protegge anche il tuo account.

**Per il tuo team o la tua azienda**
1. Fate in modo che ogni reset di password o di secondo fattore passi da una **richiamata al numero registrato**, o da una conferma del responsabile della persona su un altro canale. Nessuna eccezione per l'urgenza, e soprattutto nessuna per i dirigenti.
2. Date agli operatori dell'help desk il diritto esplicito di dire no, e valutateli anche su questo: chi ha rallentato una chiamata sospetta va ringraziato, non penalizzato.
3. Dite a tutti, una volta, che l'IT non chiederà mai un codice al telefono. Così ognuno sa cosa non è normale.

**Se sei tecnico**
1. Tratta il recupero dell'account come un'azione privilegiata: verifica dell'identità solida (richiamata al numero dell'anagrafica HR, conferma del responsabile, verifica in video con documento) e un breve ritardo prima che un nuovo fattore sia utilizzabile per gli amministratori.
2. Metti un allarme sulla sequenza "reset + nuovo metodo + nuovo dispositivo", e rileggi ogni giorno le modifiche MFA degli amministratori.
3. Passa a una MFA resistente al phishing (chiavi di sicurezza, passkey) e limita chi può resettare cosa: un operatore dell'help desk non dovrebbe poter resettare un amministratore di dominio.

## Se è già successo

Se hai dato un codice o una password a qualcuno al telefono:

- **Chiama subito il tuo reparto IT**, al numero che conosci, e di' esattamente cosa hai dato e quando. I minuti contano: possono chiudere le sessioni e bloccare l'account.
- **Cambia la password** da un dispositivo di fiducia, e controlla quali telefoni o app sono registrati come secondo fattore.
- **Non cancellare niente** (registro chiamate, SMS, e-mail): è quello che aiuta a capire cosa è successo.
- A casa, per un account personale, vale lo stesso: chiama il vero servizio, cambia la password, e puoi segnalare il caso alla [Polizia Postale](https://www.commissariatodips.it).

Se lavori all'help desk e pensi di aver resettato la persona sbagliata: avvisa subito il team di sicurezza. Un reset per errore costa una chiamata un po' imbarazzante. Un reset che nessuno segnala può costare l'azienda.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la missione 2, **The talkative intern**, ti mette dall'altra parte della linea: Théo, stagista alla chat del supporto, conosce le regole e vuole davvero aiutare, e tu devi ottenere quello che ti serve senza minacce né bugie sulla legge. Il debriefing mostra poi la conversazione dal lato di NovaMind. Per la storia completa del caso Twitter, lo store della community propone il **Case file 03: The phone call** (difficoltà 1, giocato sotto mandato, chiuso da una scheda con le fonti).

{{< alert "circle-info" >}}
**Da ricordare**

- Una voce al telefono non è un'identità. I dettagli che suonano giusti sono spesso pubblici.
- Mai un codice al telefono. Se qualcuno ti chiama, riattacca e richiama il numero che conosci.
- Un reset è un atto delicato: richiamata al numero registrato, ogni volta, anche quando è urgente.
{{< /alert >}}

*Prossimo episodio, venerdì: cosa incolliamo negli assistenti IA.*

## Fonti

- Infosecurity Magazine, [M&S stima il costo dell'attacco in circa 300 milioni di sterline](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/)
- TechCrunch, [Co-op conferma il furto dei dati di 6,5 milioni di soci](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records)
- Insurance Journal, [MGM Resorts e il costo dell'attacco di settembre 2023](https://www.insurancejournal.com/news/national/2024/01/31/758619.htm)
- CISA e FBI, [avviso AA23-320A su Scattered Spider](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) (aggiornato a luglio 2025)
- Dipartimento dei servizi finanziari dello Stato di New York, [rapporto d'indagine su Twitter](https://www.dfs.ny.gov/Twitter_Report) (ottobre 2020)
