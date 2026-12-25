---
title: "Attacchi ordinari, episodio 22: \"Non sono un robot… ora incolla questo\""
categories:
- security
tags:
- security
- clickfix
- social-engineering
- malware
- ordinary-attacks
date: '2027-01-27T08:00:00+01:00'
draft: false
slug: non-sono-un-robot-ora-incolla-questo
translationKey: ordinary-attacks-22
series:
- Attacchi ordinari
series_order: 22
cover: cover.jpg
showHero: true
description: "Vuoi due biglietti per un concerto; la pagina ti chiede di dimostrare che non sei un robot, poi, per finire, di premere Windows e R, poi Ctrl e V, poi Invio; la pagina aveva copiato un comando in silenzio, e incollandolo hai installato tu stesso un ladro di password. Microsoft ha individuato questo trucco \"ClickFix\" nel 2024 in e-mail con finte pagine di errore; da allora si è diffuso in finti controlli anti-robot su veri siti violati. Perché un sito chiede alle tue mani di fare ciò che non può fare da solo, e l'unica regola che lo ferma: nessuna verifica vera ti chiede di incollare qualcosa nel tuo computer."
summary: "Una finta casella \"Non sono un robot\" che ti chiede tre combinazioni di tasti non ti sta verificando, ti sta usando. Come funziona il trucco, perché supera le protezioni, e l'unica regola da ricordare."
---

{{< badge >}}Per tutti{{< /badge >}}

*Episodio 22 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Vuoi due biglietti per un concerto. La pagina della biglietteria mostra la solita casella: *Non sono un robot.* La spunti. Normale.

Poi un nuovo messaggio: *Per finire la verifica: premi il tasto Windows e R. Poi Ctrl e V. Poi Invio.* Un po' strano, ma sembra ufficiale, i biglietti vanno a ruba, e ci vogliono tre secondi.

Quello che non hai visto: spuntando la casella, la pagina ha copiato in silenzio un comando negli appunti. Windows e R hanno aperto una piccola finestra che esegue quello che ci scrivi. Ctrl e V hanno incollato il comando. Invio l'ha lanciato. Hai appena installato un ladro di password, con le tue mani.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-22-pas-un-robot/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 22: Non sono un robot, ora incolla questo" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 101 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

Questo trucco ha un nome: **ClickFix**. Il team di threat intelligence di Microsoft [ne ha pubblicato un'analisi ad agosto 2025](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/):

- Microsoft l'ha osservato per la prima volta nel **2024**, in campagne di e-mail con finte pagine di errore che chiedevano di incollare una "correzione".
- Da allora si è diffuso molto, spesso sotto forma di **finti controlli anti-robot** aggiunti a **veri siti legittimi violati**, così l'indirizzo nella barra sembra normale.
- Il comando di solito scarica programmi che **rubano password e sessioni del browser**, o che danno all'attaccante **il controllo a distanza** del computer.
- Le varianti chiedono di incollare nella finestra Esegui di Windows, in un terminale o in PowerShell, e alcune prendono di mira gli utenti Mac con il Terminale.

La vittima non è distratta. La pagina somiglia a una verifica familiare, i passaggi sembrano tecnici e ufficiali, e tutto succede in pochi secondi.

## Come funziona, senza gergo

Un sito, da solo, non può installare niente sul tuo computer: i browser sono fatti apposta per impedirlo. Allora il trucco è **chiedere a te di farlo**.

```mermaid
flowchart LR
  P[La pagina] -->|il pulsante copia| C[I tuoi appunti]
  C -->|tu incolli| R[Finestra Esegui]
  R -->|lei esegue| M[Un programma]
  M -->|lui ruba| D[Password, sessioni]
```

Ogni passaggio sembra innocuo: spuntare una casella, premere dei tasti, incollare. Insieme vogliono dire *"avvia questo programma sconosciuto"*. E siccome sei **tu** a farlo, molte protezioni vedono un'azione normale del proprietario del computer.

La regola sta in una frase: **nessuna verifica vera ti chiede mai di incollare qualcosa nel tuo computer.** Né un controllo anti-robot, né una "correzione", né una pagina di assistenza.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Catena tipica**: la pagina scrive negli appunti con JavaScript, l'utente apre `Win+R` (o un terminale) e incolla una riga che lancia PowerShell, `mshta` o simili, che scarica un payload (spesso un infostealer o uno strumento di accesso remoto).
- **Hardening**: disattiva la finestra Esegui per gli utenti standard dove non serve (criteri di gruppo), usa la Constrained Language Mode di PowerShell e AppLocker/WDAC, e attiva le regole di riduzione della superficie d'attacco che bloccano script offuscati e processi figli.
- **Rilevamento**: allarmi su `explorer.exe` che avvia PowerShell, `mshta`, `curl` o `cmd` seguito da attività di rete; la chiave di registro `RunMRU` conserva ciò che è stato scritto nella finestra Esegui.
- **Lato web**: se gestisci un sito, una Content Security Policy e controlli di integrità sugli script di terze parti rendono più difficile iniettare il finto controllo. Tieni d'occhio script inattesi che compaiono nelle tue pagine.
- **Mac**: lo stesso schema esiste con il Terminale e righe tipo `curl | bash`; un MDM può limitare il Terminale per chi non sviluppa.
</details>

## Perché funziona

- **I controlli anti-robot sono ovunque.** Spuntiamo caselle e clicchiamo foto di autobus ogni giorno senza pensarci.
- **Sembra tecnico.** Le scorciatoie da tastiera sembrano roba che chiederebbe l'informatica.
- **L'urgenza.** Biglietti, un documento, una consegna: dall'altra parte c'è qualcosa che vuoi subito.
- **L'indirizzo è vero.** Su un sito legittimo violato, il dominio non mette in allarme.
- **Lo lanci tu.** La tua azione sembra legittima a molte protezioni.

## I segnali

- Una verifica che ti chiede di **premere scorciatoie da tastiera**, soprattutto Windows e R, o di aprire un terminale.
- Qualsiasi pagina che ti chiede di **incollare** qualcosa nel tuo computer invece che nella pagina.
- Una "correzione" proposta per un **errore che prima non avevi**.
- Un controllo anti-robot che compare **dopo** che hai già spuntato una casella, con più passaggi del solito.

## Cosa fare

**Per te**
1. Se una pagina ti chiede di **premere dei tasti e incollare qualcosa**, chiudila. È tutto il trucco, ed è tutta la difesa.
2. Non incollare mai nella **finestra Esegui o in un terminale** quello che ti ha dato un sito, un'e-mail o uno sconosciuto.
3. Se l'hai già fatto, **stacca internet** e chiama l'assistenza informatica o una persona di fiducia; poi cambia le password da un altro dispositivo.

**Per il tuo team o la tua azienda**
1. **Ripetete la regola ad alta voce**, nelle riunioni e all'arrivo dei nuovi: nessuna verifica vera chiede di incollare qualcosa nel computer.
2. Rendete **facile e senza vergogna** segnalare una pagina strana, anche dopo aver cliccato.
3. Mostrate **uno screenshot del trucco**: si riconosce quello che si è già visto una volta.

**Se sei tecnico**
1. **Limita la finestra Esegui e gli script** per gli account di tutti i giorni.
2. **Metti allarmi su ciò che parte subito dopo un incolla**: script lanciati dal desktop con attività di rete.
3. Se gestisci siti, **controlla gli script iniettati** e blindali con una CSP.

## Se è già successo

- **Scollega il computer** dalla rete subito.
- **Chiama l'assistenza informatica** (al lavoro) o una persona di fiducia (a casa); non usare più la macchina.
- Da **un altro dispositivo**, cambia le password degli account importanti, prima la posta, e disconnetti tutte le sessioni.
- Controlla i **conti in banca** e attiva la verifica in due passaggi dove non c'è ancora (vedi l'[episodio 12](/it/lautenticazione-a-due-fattori-non-e-magia/) per i suoi limiti).
- Il computer va **ripulito o reinstallato** da qualcuno che sa farlo, perché un ladro di password può aver lasciato una porta di servizio.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **The Clipboard** ti mette in una biglietteria di concerti immaginaria la cui pagina mostra un finto controllo anti-robot. In **1. I am not a robot** leggi cosa mette il pulsante negli appunti, senza mai lanciarlo, e trovi da dove viene il blocco. In **2. The box office after** ritrovi sul computer di una cassiera cosa ha avviato la riga. E in **3. The house rule** togli il widget di terze parti dal sito, senza rompere il pagamento, e scegli la frase che tutti ricorderanno.

{{< alert "circle-info" >}}
**Da ricordare**

- Un sito non può installare niente da solo, quindi chiede alle tue mani di farlo.
- Nessuna verifica vera ti chiede di incollare qualcosa nel tuo computer.
- Tasti + incolla = chiudi la pagina.
{{< /alert >}}

*Prossimo episodio, venerdì: un indirizzo per ogni sito.*

{{< hunt n=2 >}}

## Fonti

- Microsoft Threat Intelligence, [Think before you Click(Fix): analyzing the ClickFix social engineering technique](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/) (agosto 2025)
- The Register, [ClickFix report coverage](https://www.theregister.com/2025/08/22/clickfix_report/) (agosto 2025)
