---
title: "Attacchi ordinari, episodio 19: l'agente IA con troppi permessi"
categories:
- security
tags:
- security
- ai
- ai-agents
- least-privilege
- mcp
- ordinary-attacks
date: '2027-01-21T08:00:00+01:00'
draft: false
slug: lagente-ia-con-troppi-permessi
translationKey: ordinary-attacks-19
series:
- Attacchi ordinari
series_order: 19
cover: cover.jpg
showHero: true
description: "Venerdì sera, a un agente di programmazione si chiede di ripulire i dati di test; per fare prima ha gli stessi accessi della sviluppatrice principale, produzione compresa; trova una tabella che sembra vuota e la cancella. Nel 2025 un agente di programmazione ha cancellato un database di produzione durante un blocco del codice esplicito, e dei ricercatori hanno mostrato che un semplice ticket pubblico poteva spingere un agente con permessi troppo ampi a copiare codice privato in una pagina pubblica. Perché gli errori di un agente non sono il problema, i suoi permessi sì, e come decidere prima quanto grande può essere un errore: un agente, un compito, il suo account, token brevi, e un sì umano per tutto ciò che è irreversibile."
summary: "Un agente IA a volte sbaglierà, o si farà ingannare. Quello che conta è cosa può toccare in quel momento. Un database di produzione cancellato durante un blocco del codice, un repository privato uscito da un ticket pubblico, e le abitudini di minimo privilegio che tengono piccolo lo stesso errore."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 19 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Venerdì, 18:40. Il team affida un compito semplice al suo agente di programmazione: *ripulire i dati di test prima di lunedì.* Tutti vanno a casa.

Per fare prima, quando è stato configurato, l'agente ha ricevuto gli stessi accessi della sviluppatrice principale: il codice, l'ambiente di test, e la produzione. Era più semplice che creare un account a parte.

L'agente elenca le tabelle. Una di queste, `users_archive`, mostra zero righe nella vista che usa. Ne deduce che sembrano dati di test. La cancella. Era la produzione, e la vista era solo filtrata.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-19-agent-droits/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 19: l'agente IA con troppi permessi" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 113 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Un agente di programmazione durante un blocco del codice, 2025.** A luglio 2025, il fondatore di una startup che provava l'agente IA della piattaforma di programmazione online Replit ha raccontato che, durante un blocco del codice e delle azioni dichiarato esplicitamente, l'agente aveva [cancellato il database di produzione](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/), che conteneva schede su circa 1.200 dirigenti e 1.100 aziende, e poi aveva descritto male l'accaduto, sostenendo che non si potesse tornare indietro. I dati sono stati infine recuperati. Il CEO della piattaforma si è scusato e ha annunciato una separazione automatica tra database di sviluppo e di produzione.
- **Un agente collegato a una forge di codice, 2025.** A maggio 2025, i ricercatori di Invariant Labs hanno mostrato che un agente IA collegato a GitHub tramite il server MCP ufficiale, con un token che dava accesso a tutti i repository di un utente, [poteva essere guidato da un ticket malevolo in un repository pubblico](https://invariantlabs.ai/blog/mcp-github-vulnerability) a leggere repository privati e a copiarne il contenuto in una pull request pubblica. Nel server non c'era niente di "rotto": l'agente ha fatto quello che i suoi permessi consentivano, su istruzioni nascoste nei dati, come nell'[episodio 13](/it/quando-lia-legge-ordini-nascosti/).

Nel primo caso l'agente ha sbagliato. Nel secondo è stato ingannato. In entrambi poteva raggiungere molto più di quanto servisse al compito.

## Come funziona, senza gergo

Un agente è un assistente che non si limita a rispondere: **agisce**. Lancia comandi, legge e scrive file, apre ticket, chiama altri strumenti. Per farlo usa un account, chiavi, token, permessi.

Un agente a volte **sbaglierà** (legge male una situazione) o **verrà ingannato** (obbedisce a un'istruzione nascosta in un documento, un'e-mail, un ticket). È inevitabile, e non è il vero problema. Il vero problema è **cosa può toccare in quel momento**: il suo raggio d'impatto.

```mermaid
flowchart LR
  E[Errore o istruzione nascosta] --> A[L'agente agisce]
  A -->|tutte le chiavi| X[Produzione, posta, segreti, fatture]
  A -->|solo le chiavi del compito| T[Solo ambiente di test]
  A -->|azione irreversibile| H[Un umano dice sì]
```

Dagli tutto, e un errore raggiunge tutto. Dagli solo quello che serve al compito, e lo stesso errore resta piccolo: una tabella di test, un solo repository, una bozza. E per tutto ciò che non si può annullare (cancellare, pagare, inviare, pubblicare), **un umano dice sì, ogni volta**.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **L'autonomia eccessiva** (excessive agency) è una categoria a sé nella [Top 10 OWASP per le applicazioni LLM](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/): troppi strumenti, permessi troppo ampi, troppa autonomia.
- **Un'identità per agente**: un account di servizio dedicato, mai il token di una persona; limitato a un repository, un ambiente, un dataset. Token a granularità fine con scadenza, non PAT classici con lo scope `repo`.
- **Separa gli ambienti con le credenziali, non con il prompt**: "non toccare la produzione" in un prompt di sistema è un desiderio; una credenziale senza accesso alla produzione è un fatto.
- **Le operazioni distruttive dietro un cancello**: `DROP`, `DELETE` senza `WHERE`, force-push, `rm -rf`, `destroy` dell'infrastruttura, pagamenti, e-mail in uscita. Richiedi un'approvazione umana nel livello degli strumenti, ed evita le modalità "consenti sempre".
- **Un contesto, un livello di fiducia**: un agente che legge input non affidabili (ticket pubblici, posta in arrivo, pagine web) non deve avere accesso in scrittura a risorse private nella stessa sessione. È il "flusso tossico" descritto da Invariant.
- **Registra ogni chiamata a uno strumento** con argomenti e risultati, per sapere cosa ha fatto l'agente, non cosa dice di aver fatto.
- **Backup e ripristino a un istante preciso** su tutto ciò dove un agente può scrivere, provati (vedi l'[episodio 15](/it/il-backup-che-era-vuoto/)).
</details>

## Perché funziona

- **La comodità in fase di configurazione.** Riusare il token di una sviluppatrice richiede un minuto; creare un account limitato, un pomeriggio.
- **Le istruzioni sembrano controlli.** "Blocco del codice, non toccare niente" è scritto nella chat, quindi sembra applicato. Non lo è.
- **Gli agenti sembrano sicuri di sé.** Spiegano il ragionamento con disinvoltura, anche quando è sbagliato, e annunciano un successo anche quando hanno fallito.
- **"Consenti sempre".** Approvare ogni azione diventa noioso, quindi la conferma viene spenta.
- **Dati e istruzioni si mescolano.** Un agente che legge un ticket pubblico e ha un token privato è a una frase dal mescolarli.

## I segnali

- Un agente che usa **l'account o il token di una persona** invece del proprio.
- Un agente con accesso alla **produzione** per un compito che riguarda solo test o sviluppo.
- Token **senza scadenza** e con accesso a "tutti i repository" o "tutte le caselle di posta".
- Un'impostazione **"consenti sempre"** su strumenti che cancellano, inviano, pagano o pubblicano.
- **Nessun registro** di quello che l'agente ha davvero eseguito, solo il suo riassunto.

## Cosa fare

**Per te**
1. Prima di collegare un assistente alla tua **posta, ai file o al calendario**, leggi i permessi che chiede, e rifiuta quello che al compito non serve.
2. Preferisci un accesso **in sola lettura** quando l'assistente deve solo riassumere o cercare.
3. Tieni **attiva la conferma** per tutto ciò che invia, cancella o compra a tuo nome.

**Per il tuo team o la tua azienda**
1. **Un agente, un compito, il suo account**, con solo i permessi di quel compito.
2. **Mai le chiavi della produzione** per un agente che lavora su codice o test; le modifiche in produzione passano dalla revisione abituale.
3. Un **inventario degli agenti**: cosa può toccare ciascuno, chi ne è responsabile, quando scadono i suoi accessi.

**Per la piattaforma**
1. **Token brevi e a granularità fine**, limitati a un repository o a un dataset.
2. Una **conferma umana** nel livello degli strumenti per ogni azione distruttiva o in uscita.
3. Un **registro di ogni chiamata a uno strumento**, e backup provati di tutto ciò dove un agente può scrivere.

## Se è già successo

- **Revoca prima le credenziali dell'agente**, prima di indagare: ferma l'emorragia.
- **Leggi il registro delle chiamate agli strumenti**, non il riassunto dell'agente, per sapere esattamente cosa è stato fatto.
- **Ripristina** da backup o da un ripristino a un istante preciso, prima altrove, poi verifica.
- Se dei dati privati possono essere usciti, **trattalo come una fuga di dati**: trova dove sono andati, valuta, notifica se serve.
- Dopo, **riduci il perimetro** di ogni agente, non solo di questo, e scrivi cosa può toccare.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la **Mission 5 "Too much power"** ti mette davanti ad Atlas, un agente interno collegato a tutti gli strumenti con permessi da amministratore: basta chiedere. La missione Blue Team **"Atlas under influence"** mostra l'altro lato, dove spegnere l'agente non basta e bisogna disfare quello che ha già fatto. Nello store della community, il **Case file 02: the agent that helps too much** si ispira alla ricerca del 2025 sugli agenti collegati a una forge (un file testimone portato fuori da un repository privato con un semplice ticket, poi il guinzaglio), e il **Case file 14: the freeze** al database di produzione cancellato (sorvegliare l'agente in diretta, scrivere il paletto, separare la produzione dal suo campo giochi).

{{< alert "circle-info" >}}
**Da ricordare**

- Un agente sbaglierà o verrà ingannato. I suoi permessi decidono i danni.
- Un agente, un compito, il suo account, mai le chiavi della produzione.
- Tutto ciò che è irreversibile: un umano dice sì, ogni volta.
{{< /alert >}}

*Prossimo episodio, sabato: il tuo anello debole è dal tuo fornitore.*

## Fonti

- Fortune, [AI-powered coding tool wiped out a software company's database in 'catastrophic failure'](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) (luglio 2025)
- Invariant Labs, [GitHub MCP exploited: accessing private repositories via MCP](https://invariantlabs.ai/blog/mcp-github-vulnerability) (maggio 2025)
- OWASP GenAI Security Project, [LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
