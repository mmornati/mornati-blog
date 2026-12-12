---
title: "Attacchi ordinari, episodio 18: la password rubata quattro anni fa"
categories:
- security
tags:
- security
- infostealer
- passwords
- mfa
- credentials
- ordinary-attacks
date: '2027-01-19T08:00:00+01:00'
draft: false
slug: la-password-rubata-quattro-anni-fa
translationKey: ordinary-attacks-18
series:
- Attacchi ordinari
series_order: 18
cover: cover.jpg
showHero: true
description: "Quattro anni fa, una copia gratuita di un programma a pagamento sul computer di famiglia; in sottofondo, un piccolo programma ha copiato tutte le password salvate, tra cui un account di lavoro; quattro anni dopo qualcuno la usa per entrare, e funziona ancora. È così che circa 165 clienti di una piattaforma di dati online sono stati derubati nel 2024, con password che venivano da infezioni risalenti al 2020, su account senza secondo passaggio. Come funzionano gli infostealer, perché una password rubata non scade da sola, e le tre serrature che chiudono la porta: un secondo passaggio ovunque, dispositivi che controlli, e password cambiate dopo un'infezione."
summary: "Gli infostealer non rompono niente: prendono in silenzio quello che il browser conserva, e il pacchetto aspetta sul mercato per anni. Come vecchie infezioni hanno alimentato i furti di dati del 2024 su una piattaforma online, perché quasi la metà delle macchine infette con accessi di lavoro non erano dispositivi aziendali, e come rendere inutile una vecchia password."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 18 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Quattro anni fa, sul computer di famiglia in salotto, qualcuno installa una versione "completa e gratuita" di un programma di fotoritocco che normalmente si paga. Funziona benissimo. Nessuno nota niente.

In sottofondo, in pochi secondi, un piccolo programma copia tutto quello che il browser ricorda: 87 password salvate, un migliaio di cookie, le sessioni aperte. Tra queste, l'accesso all'account di lavoro di un genitore, usato una volta da casa per finire una pratica. Il pacchetto parte.

Quattro anni dopo, la password dell'account di lavoro non è mai stata cambiata, e nessuno ha attivato un secondo passaggio. Qualcuno la usa per entrare. Funziona ancora.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-18-le-mot-de-passe-vole/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 18: la password rubata quattro anni fa" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 120 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Clienti di una piattaforma di dati online, 2024.** Nella primavera 2024, degli attaccanti sono entrati negli account di clienti di Snowflake, una piattaforma di dati online molto usata, e hanno rubato grandi volumi di dati prima di chiedere riscatti. L'indagine di Mandiant ha mostrato che la piattaforma in sé non era stata violata: [la maggior parte delle credenziali veniva da vecchie infezioni di infostealer](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion), alcune risalenti al 2020, spesso su computer di fornitori o personali. Almeno il 79,7% degli account usati aveva credenziali già esposte, gli account colpiti non avevano l'autenticazione a più fattori, e circa 165 organizzazioni sono state avvisate.
- **Non dispositivi aziendali, 2025.** Il rapporto annuale di Verizon sulle violazioni ha esaminato i log degli infostealer contenenti accessi di lavoro e ha trovato che [il 46% di quei computer infetti non era gestito dall'azienda](https://www.helpnetsecurity.com/2025/04/23/verizon-2025-data-breach-investigations-report-dbir/), e conteneva credenziali sia personali sia di lavoro: computer di famiglia, portatili personali, dispositivi di cui al lavoro nessuno sapeva niente.

In entrambi i casi, l'attacco che ha fatto male nel 2024 era cominciato anni prima, su un computer che l'azienda non controllava.

## Come funziona, senza gergo

Un **infostealer** (ladro di informazioni) è un piccolo programma che arriva insieme a qualcosa di allettante: un software craccato, un trucco per un gioco, un finto aggiornamento, un'estensione "gratuita". Non cifra niente, non mostra niente, non rompe niente. Prende, in pochi secondi, **quello che il browser conserva**: password salvate, cookie, sessioni aperte, a volte portafogli di criptovalute e file. Poi, di solito, si cancella.

```mermaid
flowchart LR
  A[Software craccato] --> B[L'infostealer parte]
  B --> C[Password, cookie, sessioni copiati]
  C --> D[Log venduto, rivenduto, in attesa]
  D --> E[Anni dopo: accesso a un servizio]
  E -->|nessun secondo passaggio| F[Funziona]
  E -->|secondo passaggio| G[Bloccato]
```

Il pacchetto, chiamato "log", viene venduto su mercati dedicati, rivenduto, aggregato. Nessuno ha fretta: **una password che nessuno ha cambiato resta valida per anni**. Un giorno qualcuno ordina i log per nomi di dominio interessanti e li prova, uno per uno.

Tre serrature chiudono questa porta:

1. **Un secondo passaggio su ogni account.** La password da sola non apre più niente. (Come abbiamo visto nell'[episodio 12](/it/lautenticazione-a-due-fattori-non-e-magia/), non tutti i secondi passaggi si equivalgono, ma qualsiasi è meglio di nessuno.)
2. **Dispositivi che controlli.** Account di lavoro su dispositivi di lavoro, dove antivirus e aggiornamenti sono gestiti.
3. **Password cambiate dopo un'infezione.** Quando un dispositivo risulta infetto, tutto quello che conteneva va considerato rubato, oggi, non fra quattro anni.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Le famiglie di infostealer** (Lumma, RedLine, Vidar, StealC e i loro successori) sono vendute come servizio; i log contengono credenziali salvate, cookie, compilazione automatica, e spesso uno screenshot e il profilo del sistema. I cookie di sessione permettono di aggirare una MFA già superata: rinnova le sessioni, non solo le password.
- **Imponi la MFA a livello dell'identity provider** per ogni SaaS, compresi gli account locali storici e gli account di servizio che "non possono" averla; i clienti di Snowflake sono stati colpiti su account fuori dal SSO.
- **Network policy / allow-list di IP** su piattaforme di dati e console di amministrazione, per limitare da dove funzionano delle credenziali valide.
- **Monitoraggio delle fughe**: abbonati a feed di log di infostealer o a servizi di notifica delle violazioni per i tuoi domini, poi forza reset e revoca delle sessioni per gli account trovati.
- **Fiducia nel dispositivo**: un accesso condizionato che richiede un dispositivo gestito o conforme blocca un login dal PC di famiglia, anche con la password giusta.
- **Fornitori**: i loro portatili sono la tua superficie d'attacco. Fai passare il loro accesso dal tuo identity provider, con MFA e controllo del dispositivo, e limitalo nel tempo.
</details>

## Perché funziona

- **Non succede niente di visibile.** Nessuna richiesta di riscatto, nessun computer lento. Il furto è invisibile il giorno stesso.
- **Le password non scadono.** Molti servizi non chiedono mai di cambiarle, e nessuno ricorda quali erano salvate dove.
- **"Solo una volta da casa".** Entrare in un account di lavoro da un dispositivo personale sembra innocuo.
- **I vecchi account sfuggono alle regole.** Single sign-on e MFA vengono aggiunti agli strumenti principali, non al vecchio account di servizio creato cinque anni fa.
- **Il software craccato tenta.** È gratis, funziona, e il rischio sembra astratto.

## I segnali

- Un **avviso di accesso** da un paese o un dispositivo sconosciuto, su un account che usi di rado.
- Una notifica che il tuo indirizzo compare in un **log di infostealer o in una violazione**, da un servizio di monitoraggio o dall'informatica.
- Un computer su cui di recente è girato **un software craccato, un trucco per giochi o una versione "gratuita"** di uno strumento a pagamento.
- Account di lavoro che **non passano dal** single sign-on aziendale o non hanno un secondo passaggio.
- **Password salvate** nel browser di un computer condiviso o di famiglia.

## Cosa fare

**Per te**
1. **Niente software craccato**, trucchi per giochi o "versioni complete gratuite" su un computer da cui accedi a qualcosa di importante.
2. Usa un **gestore di password** invece di lasciare che il browser salvi tutto, e **una password diversa per ogni sito** ([episodio 6](/it/una-password-mille-porte/)).
3. Attiva il **secondo passaggio** ovunque esista, cominciando dalla posta.
4. Se un computer è stato infettato, **cambia le password da un altro dispositivo** e chiudi tutte le sessioni.

**Per il tuo team o la tua azienda**
1. **Account di lavoro solo su dispositivi di lavoro**, o su dispositivi personali registrati e controllati dall'azienda.
2. **Il secondo passaggio obbligatorio su ogni servizio**, compresi quelli vecchi e quelli fuori dal single sign-on.
3. Date ai **fornitori** un accesso tramite il vostro sistema di identità, con le stesse regole, e una data di fine.

**Se sei tecnico**
1. **Sorveglia i feed di fughe e di log di infostealer** per i tuoi domini, e resetta quello che trovi.
2. **Fai scadere sessioni e token** insieme alle password.
3. Limita piattaforme di dati e console di amministrazione a **reti note e dispositivi conformi**.

## Se è già successo

- **Cambia la password** di ogni account che il computer infetto conteneva, da un dispositivo pulito, cominciando da posta e account di lavoro.
- **Chiudi tutte le sessioni** e revoca i token: su alcuni servizi un cookie rubato continua a funzionare dopo il cambio di password.
- **Pulisci o reinstalla** il computer infetto prima di riusarlo per qualcosa di importante.
- **Avvisa l'informatica** se c'era un account di lavoro, anche anni dopo: controlleranno cosa è stato consultato.
- Verifica che le **opzioni di recupero** (telefono, indirizzo di riserva) non siano state cambiate.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), il **Case file 22: the living-room password** si ispira ai furti del 2024. In **1. The contractor's laptop** apri l'archivio lasciato da uno spyware su un computer personale, in **2. No second step** fermi le copie revocando la credenziale giusta, e in **3. Safe places** cambi la serratura e rispondi alla richiesta di riscatto.

{{< alert "circle-info" >}}
**Da ricordare**

- Un infostealer prende quello che il browser conserva, senza rumore, e il pacchetto aspetta per anni.
- Una password rubata non scade da sola.
- Un secondo passaggio ovunque, account di lavoro su dispositivi di lavoro, e cambiare tutto dopo un'infezione.
{{< /alert >}}

*Prossimo episodio, giovedì: l'agente IA con troppi permessi.*

## Fonti

- Mandiant (Google Cloud), [UNC5537 targets Snowflake customer instances for data theft and extortion](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion) (giugno 2024)
- Help Net Security, [Verizon 2025 Data Breach Investigations Report](https://www.helpnetsecurity.com/2025/04/23/verizon-2025-data-breach-investigations-report-dbir/) (aprile 2025)
