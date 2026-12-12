---
title: "Attacchi ordinari, episodio 8: il segreto dimenticato nella cronologia"
categories:
- security
tags:
- security
- devsecops
- git
- secrets
- secret-scanning
- github
- ordinary-attacks
date: '2026-12-30T08:00:00+01:00'
draft: false
slug: il-segreto-dimenticato-nella-cronologia
translationKey: ordinary-attacks-08
series:
- Attacchi ordinari
series_order: 8
cover: cover.jpg
showHero: true
description: "Venerdì sera, una chiave di accesso nel commit \"solo per provare\"; lunedì, il file cancellato. Il repository è pubblico e Git non dimentica niente: la chiave è a un comando di distanza, e funziona ancora. Nel 2025 sono stati trovati quasi 29 milioni di nuovi segreti nei commit pubblici su GitHub, e il 70% di quelli usciti nel 2022 funzionava ancora due anni dopo. La chiave di una casa automobilistica è rimasta cinque anni in un repository pubblico. Perché cancellare non è revocare, chi legge i tuoi push in pochi minuti, l'ordine giusto quando succede, e come tenere i segreti fuori dal codice."
summary: "Una chiave nel commit di venerdì, un file cancellato lunedì, un repository pubblico che ricorda tutto. Milioni di segreti escono così ogni anno, e la maggior parte resta valida per anni. Perché cancellare il file non cambia niente, l'ordine che conta (revocare, poi pulire), e le abitudini e gli strumenti che fermano il commit prima che parta."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 8 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Venerdì, 18:42. Un deploy è rotto e il weekend è vicino. Per provare più in fretta, uno sviluppatore mette la chiave API direttamente in un file di config e fa il commit: `aggiunta config (temporanea)`. Funziona. Sistema il deploy e torna a casa.

Lunedì mattina se ne ricorda, cancella il file e fa un altro commit: `rimosso file config`. Il codice è pulito. La review non vede niente.

Solo che il repository è pubblico, o lo sarà un giorno, o è stato clonato su un portatile, un runner di CI e un fork. E Git tiene ogni versione:

```bash
$ git log --oneline
e41b2c0  lun 09:10  rimosso file config
9d03aa7  ven 19:02  fix deploy
a3f9c12  ven 18:42  aggiunta config (temporanea)
$ git show a3f9c12
+ API_KEY=sk_live_4f9a…7c21
```

E quella chiave funziona ancora.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-08-le-secret/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 8: il segreto dimenticato nella cronologia" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 101 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Milioni ogni anno.** GitGuardian analizza di continuo i commit pubblici di GitHub. Nel rapporto 2026 conta [28.649.024 nuovi segreti trovati nei commit pubblici nel 2025](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026-pr), il 34% in più dell'anno prima: chiavi cloud, password di database, token API, chiavi di servizi di IA.
- **E restano validi.** Nel rapporto 2025, la stessa azienda ha testato i segreti trovati nel 2022: [il 70% funzionava ancora nel 2024](https://www.infoq.com/news/2025/03/gitguardian-secret-sprawl-report). Nessuno li aveva revocati. Cancellare la riga o il file è quello che si fa; revocare la chiave dal fornitore è quello che si dimentica.
- **Cinque anni in bella vista.** A ottobre 2022 Toyota ha annunciato che un fornitore incaricato del sito del suo servizio T-Connect aveva [pubblicato parte del codice sorgente su un repository GitHub pubblico a dicembre 2017](https://www.theregister.com/2022/10/11/toyota_source_code_email_leak/), con dentro la chiave di accesso a un server di dati. La chiave è rimasta pubblica per quasi cinque anni, e dava accesso a 296.019 indirizzi email e numeri cliente. Toyota ha reso privato il repository e cambiato la chiave; non ha potuto dire se qualcuno l'avesse usata.

Nessuno di questi casi ha richiesto un attacco nel senso classico. La chiave era semplicemente lì, leggibile da chiunque guardasse.

## Come funziona, senza gergo

Git non conserva "il codice attuale". Conserva **ogni versione** mai inviata con un commit, collegata alla successiva. Cancellare un file crea una nuova versione senza di esso, ma le versioni precedenti sono ancora lì, intatte, e `git log` le elenca. Ogni **clone**, ogni **fork**, ogni mirror e ogni cache di CI ha la sua copia completa di quella cronologia.

```mermaid
flowchart LR
  V1[v1] --> V2[v2: chiave aggiunta]
  V2 --> V3[v3]
  V3 --> V4[v4: file cancellato]
  V2 -.-> C1[ogni clone]
  V2 -.-> C2[ogni fork]
  V2 -.-> C3[cache di CI, mirror]
```

Sulle piattaforme pubbliche, **dei robot leggono ogni push** appena arriva, cercando proprio questi schemi: una chiave AWS, una chiave Stripe, un URL di database con password. I ricercatori che piazzano apposta delle chiavi finte le vedono spesso provate nel giro di minuti. Alcuni di questi robot sono delle piattaforme e dei fornitori, che revocano quello che trovano. Altri no.

Quindi l'ordine conta:

1. **Revocare la chiave** dal fornitore (e crearne una nuova). Una volta revocata, la copia nella cronologia è innocua.
2. **Poi pulire la cronologia** se vuoi (riscriverla, chiedere alla piattaforma di svuotare le cache). Senza il punto 1 è cosmetica: le copie esistono già.
3. **Tenere le chiavi fuori dal codice** fin dall'inizio, così il prossimo "solo per provare" non succede.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **La rotazione è la correzione; riscrivere la cronologia è igiene.** `git filter-repo` (o BFG) rimuove il blob, ma fork, cloni, ref delle pull request e artefatti di CI lo tengono. Su GitHub un commit cancellato può restare raggiungibile tramite SHA finché il supporto non lo elimina.
- **Due livelli a monte**: un hook pre-commit (gitleaks, trufflehog, ggshield) sulle macchine degli sviluppatori, e la **protezione al push** lato server (GitHub secret scanning push protection, GitLab secret push protection) che blocca il push anche quando l'hook è stato saltato.
- **Analizza tutta la cronologia e tutti i repository**, non solo i nuovi commit, privati compresi: "privato" è a un'impostazione o a una compromissione da "pubblico". Analizza anche i log di CI, le immagini dei container e le wiki.
- **Preferisci credenziali di breve durata**: federazione OIDC dalla CI al cloud (nessuna chiave a lunga durata salvata), identità dei workload, token con scadenza. Una chiave che scade in un'ora è un problema molto più piccolo quando esce.
- **Tieni un inventario**: ogni segreto con il suo responsabile, il perimetro, la data di creazione e di scadenza. Senza, la rotazione dopo una fuga diventa archeologia. Un robot di deploy è un account con più diritti della maggior parte degli umani (è la missione 2 della stagione 6 di BREACH).
- Dei **canary token** (credenziali finte che danno l'allarme quando vengono usate) nei repository e nella CI aiutano a vedere chi legge.
</details>

## Perché funziona

- **"Solo per provare" è umano.** Sotto pressione vince la strada più breve, e mettere la chiave nel file è la più breve.
- **Cancellare sembra correggere.** Il file è sparito dal codice attuale, la review è verde, la coscienza dello sviluppatore è a posto.
- **Revocare costa qualcosa.** Serve l'accesso alla console del fornitore, bisogna aggiornare ogni servizio che usa la chiave, e si rischia di rompere la produzione. Quindi si rimanda.
- **"È un repository privato."** Finché non viene pubblicato open source, forkato da un fornitore, messo in mirror, o finché l'account dell'hosting del codice non viene compromesso.
- **Nessuno è responsabile della chiave.** Creata da qualcuno che se n'è andato, usata da tre servizi, documentata da nessuna parte.

## I segnali

- Un messaggio di commit come **"remove secrets"**, "oops", "rimosso .env" o "tolte credenziali".
- Un file **`.env`**, `config.json`, `credentials` o `id_rsa` nella cronologia, anche se oggi non c'è più.
- Un **avviso di sicurezza dalla tua piattaforma di codice** o da un fornitore (cloud, pagamenti, servizio di IA) che dice che una tua chiave è stata trovata in pubblico.
- Un **utilizzo che non riconosci** su un account cloud o API: costi, regioni, chiamate di notte.
- Chiavi **senza scadenza né responsabile noto** nel tuo vault, o nessun vault.

## Cosa fare

**Per te**
1. Una chiave uscita, anche per cinque minuti, anche in un repository privato, si **revoca e si sostituisce**, non si cancella mai soltanto dal codice.
2. Non mettere mai una chiave in un file tracciato da Git: usa variabili d'ambiente caricate da un file locale ignorato da Git, o il gestore di segreti del team.
3. Installa uno scanner di segreti in pre-commit sulla tua macchina. Cinque minuti, e ferma il commit del venerdì sera.

**Per il tuo team o la tua azienda**
1. Abbiate **un solo posto per i segreti** (un vault o il gestore di segreti della piattaforma) e un modo documentato per recuperarli in locale.
2. Attivate **l'analisi dei segreti e la protezione al push** su tutti i repository, privati compresi.
3. Scrivete la **procedura di fuga** in tre righe (revocare, controllare l'uso, poi pulire) e rendetela senza colpe: chi segnala una fuga in cinque minuti è chi ha salvato la giornata.

**Per la piattaforma**
1. Sostituisci le chiavi a lunga durata con **credenziali di breve durata** dove possibile, cominciando dalla CI verso il cloud.
2. Tieni un **inventario** di ogni chiave: responsabile, perimetro, scadenza.
3. Analizza **tutta la cronologia** di tutti i repository una volta, revoca quello che trovi, poi continua in modo continuo.

## Se è già successo

- **Revoca la chiave adesso**, dal fornitore, e creane una nuova. Poi aggiorna i servizi che la usavano.
- **Controlla cosa ci è stato fatto**: log del fornitore (tracce cloud, uso dell'API, fatturazione) dalla data del commit, non da quando te ne sei accorto.
- **Cerca altri segreti** nello stesso repository e nella sua cronologia: una fuga raramente arriva da sola.
- **Poi pulisci la cronologia** e chiedi alla piattaforma di eliminare i riferimenti in cache se il repository è pubblico.
- **Segnalalo** internamente (e a clienti o autorità se erano raggiungibili dati personali), e aggiungi lo schema al tuo scanner.

## Vivilo in BREACH

[BREACH](https://breach-game.github.io/breach/) (in inglese e francese) comincia proprio da qui. Nella **Mission 1: Footprint**, la primissima del gioco, guardi quello che un'azienda mostra al mondo senza rendersene conto: DNS, offerte di lavoro, una forge di codice pubblica. Cloni un repository e ne leggi la cronologia con `git log` e `git show`, fino a trovare una chiave inserita "temporaneamente" un venerdì sera e tolta il lunedì. In **Season 6 · 2. The pipeline's token**, segui il token di un robot di deploy stampato in un log di CI pubblico durante una sessione di debug, e vedi perché un account robot merita la stessa cura di quello di un amministratore.

{{< alert "circle-info" >}}
**Da ricordare**

- Cancellato non è revocato. Git tiene ogni versione, e anche ogni copia.
- Quando esce una chiave: prima revocare, controllare l'uso, pulire dopo.
- Uno scanner in pre-commit, la protezione al push e credenziali brevi fermano la prossima.
{{< /alert >}}

*Prossimo episodio, venerdì: lunedì, 6:12, il ransomware.*

## Fonti

- GitGuardian, [The State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026-pr) (marzo 2026)
- InfoQ, [sul rapporto State of Secrets Sprawl 2025 di GitGuardian](https://www.infoq.com/news/2025/03/gitguardian-secret-sprawl-report) (marzo 2025)
- The Register, [Toyota dev left key to customer info on public GitHub page for five years](https://www.theregister.com/2022/10/11/toyota_source_code_email_leak/) (ottobre 2022)
