---
title: "Attacchi ordinari, episodio 33: quando lo strumento di fiducia è una trappola"
categories:
- security
tags:
- security
- supply-chain
- open-source
- ci-cd
- ordinary-attacks
date: '2027-02-18T08:00:00+01:00'
draft: false
slug: quando-lo-strumento-di-fiducia-e-una-trappola
translationKey: ordinary-attacks-33
series:
- Attacchi ordinari
series_order: 33
cover: cover.jpg
showHero: true
description: "La tua applicazione non è solo il tuo codice: sono centinaia di pezzi scritti da altri, e ti fidi perché li usano tutti. Proprio per questo un attaccante preferisce intrappolare un pezzo. Nel 2024 una libreria di compressione di Linux nascondeva una porta di servizio aggiunta da un collaboratore di fiducia da due anni; nel 2025 uno strumento di compilazione usato in più di 23.000 progetti è stato modificato da un giorno all'altro e ricopiava le loro chiavi segrete nei log. Come si intrappola la catena del software, perché un'etichetta di versione non è una garanzia, e cosa fissare, elencare e limitare."
summary: "Una porta di servizio in una libreria Linux scoperta per mezzo secondo, uno strumento di compilazione usato da 23.000 progetti che da un giorno all'altro inizia a far uscire segreti, un worm che si replica in npm. Perché i pezzi di fiducia vengono intrappolati, e come fissare le versioni, un inventario e meno segreti limitano i danni."
---

{{< badge >}}Team tecnici{{< /badge >}}

*Episodio 33 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

La tua applicazione non è solo il tuo codice. Sono **centinaia di pezzi scritti da altri**: librerie, librerie di librerie, strumenti di compilazione, aggiornamenti automatici. Nessuno li legge tutti. Ti fidi perché li usano tutti.

Proprio per questo un attaccante preferisce **intrappolare un pezzo** invece di attaccare te direttamente: intrappolato una volta, arriva in migliaia di aziende, dalla porta principale, firmato e aggiornato.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-33-la-chaine/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 33: quando lo strumento di fiducia è una trappola" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 113 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **SolarWinds, 2020.** Degli attaccanti hanno inserito codice malevolo negli aggiornamenti di Orion, un prodotto di monitoraggio di rete. L'azienda ha indicato che fino a circa 18.000 clienti avevano installato l'aggiornamento intrappolato; il governo americano ha emesso una [direttiva d'emergenza](https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise) chiedendo alle amministrazioni di scollegarlo.
- **xz Utils, 2024.** Una libreria di compressione presente in molti sistemi Linux nascondeva una [porta di servizio](https://www.openwall.com/lists/oss-security/2024/03/29/4) nelle versioni 5.6.0 e 5.6.1, aggiunta da un collaboratore che si era guadagnato la fiducia del progetto in circa due anni. Un ingegnere [l'ha scoperta](https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know) perché i suoi accessi SSH duravano circa **mezzo secondo di troppo**. È stata fermata prima di arrivare nella maggior parte delle distribuzioni stabili.
- **tj-actions/changed-files, 2025.** Una GitHub Action usata in [più di 23.000 repository](https://unit42.paloaltonetworks.com/github-actions-supply-chain-attack/) ha visto le sue etichette di versione spostate verso codice malevolo che **ricopiava i segreti della CI nei log**, visibili a tutti nei progetti pubblici. La [CISA](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066) ha chiesto agli utenti di rinnovare i propri segreti.
- **Shai-Hulud, 2025.** Un worm che si replica da solo si è diffuso nel registro di pacchetti npm, rubando i token degli sviluppatori per pubblicare versioni intrappolate dei loro altri pacchetti. [La CISA ha contato](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) più di 500 pacchetti compromessi.

## Come funziona, senza gergo

La maggior parte dei progetti dice: *dammi la versione 1 di questo strumento*. È un'**etichetta**. E un'etichetta **si può spostare**.

```mermaid
flowchart LR
  P[Il tuo progetto chiede strumento@v1] --> L[Etichetta v1]
  L -- ieri --> G[Il codice verificato]
  L -. stanotte, spostata .-> B[Il codice intrappolato]
  X[Il tuo progetto fissa strumento@3f9c2e1] --> G
```

Da un giorno all'altro, la versione 1 punta a un altro codice, senza che da te sia cambiata una riga. La prossima compilazione lo esegue, con **tutti i segreti a cui ha accesso**: chiavi cloud, token di pubblicazione, chiavi di firma.

Fissa invece l'**impronta esatta** del codice (un hash di commit, un checksum del pacchetto), e un'etichetta spostata non cambia più niente finché qualcuno da te non decide di aggiornare.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Fissare le versioni**: riferire le GitHub Actions di terzi con lo SHA di commit completo, non con il tag; usare lockfile con hash di integrità (`package-lock.json`, `poetry.lock`, `go.sum`) e installare in CI in modalità bloccata; fissare le immagini di base per digest.
- **Periodo di attesa**: lasciar invecchiare le nuove versioni qualche giorno prima di adottarle in automatico (la maggior parte delle versioni malevole viene scoperta in ore o giorni); Dependabot e Renovate supportano un'età minima.
- **Privilegio minimo in CI**: `GITHUB_TOKEN` in sola lettura di default; segreti limitati per ambiente e per job; preferire la federazione OIDC di breve durata alle chiavi cloud permanenti; mai segreti per workflow avviati da fork.
- **Inventario**: generare uno SBOM per build (CycloneDX o SPDX) e tenerlo interrogabile, perché "siamo coinvolti da X?" sia una query, non una settimana di grep.
- **Provenienza**: verificare firme e attestazioni di build dove esistono (Sigstore, SLSA, provenance npm).
- **Lato pubblicazione**: 2FA o trusted publishing per i propri pacchetti; tag e branch protetti; allarme sulla riscrittura dei tag.
- **Uscita di rete**: limitare le connessioni in uscita dei runner, perché un passaggio intrappolato non possa mandare fuori i segreti facilmente.
</details>

## Perché funziona

- **La fiducia è transitiva.** Ti fidi di una libreria, che si fida di altre venti.
- **Nessuno legge gli aggiornamenti.** Gli aggiornamenti automatici portano codice nuovo ogni giorno.
- **Le compilazioni hanno le chiavi.** Le pipeline di CI hanno spesso più accessi di qualsiasi sviluppatore.
- **I maintainer sono sommersi.** Un nuovo arrivato disponibile è il benvenuto, e gli attaccanti pazienti lo sanno.
- **Le etichette sembrano stabili.** "v1" suona come una cosa fissa. Non lo è.

## I segnali

- Una dipendenza che **cambia proprietario** o maintainer all'improvviso.
- Una versione pubblicata **senza un cambiamento corrispondente** nel codice sorgente pubblico.
- Una compilazione che diventa **più lenta** o fa **chiamate di rete inattese**.
- **Segreti che compaiono nei log**, o token usati da posti sconosciuti.
- Un'etichetta di versione che ora punta a **un altro commit**.

## Cosa fare

**Per te**
1. Installa app e aggiornamenti solo dallo **store ufficiale**.
2. **Togli** le app e le estensioni del browser che non usi più.
3. Lascia attivi gli aggiornamenti automatici: anche la maggior parte delle correzioni arriva così.

**Per il tuo team o la tua azienda**
1. Tenete **la lista di cosa compone i vostri software**, per rispondere in un'ora a "siamo coinvolti?".
2. Sappiate **chi mantiene** i pezzi critici, e sosteneteli se ne dipendete.
3. Fate la stessa domanda ai fornitori sui loro software ([episodio 20](/it/il-tuo-anello-debole-e-dal-fornitore/)).

**Per la piattaforma**
1. **Fissate per impronta** (hash di commit, lockfile con integrità), e aspettate qualche giorno prima di adottare una versione nuovissima.
2. Date agli strumenti di compilazione **meno segreti possibile**, di breve durata, limitati per job.
3. Generate uno **SBOM** per build e un allarme sulla riscrittura dei tag da cui dipendete.

## Se è già successo

- **Trova dove gira il pezzo**: quali repository, quali compilazioni, quali server, quali versioni.
- **Rinnova ogni segreto** che le compilazioni coinvolte potevano vedere, partendo dalle chiavi cloud e di pubblicazione.
- **Cancella i log esposti** e verifica se i token usciti sono stati usati.
- **Fissa una versione sana nota** e ricompila da runner puliti.
- Di' ai clienti cosa sai, e cosa non sai ancora.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la **season 2, the build chain**, si svolge in una software house: **1. In the open**, **2. Highest version wins** e **3. The missing question**. Nello store della community, diversi case file si ispirano a casi reali: **Case file 01: the trusted script**, **Case file 06: half a second too long**, **Case file 19: the tag that moved**, **Case file 29: the signed update** e **Case file 42: the hidden copy**.

{{< alert "circle-info" >}}
**Da ricordare**

- Fidati degli strumenti, ma sappi quali.
- Un'etichetta di versione può spostarsi. Un'impronta no.
- Meno segreti ha la tua compilazione, meno ne può prendere un pezzo intrappolato.
{{< /alert >}}

*Prossimo episodio, sabato: il nuovo collega che non esiste.*

## Fonti

- CISA, [Emergency Directive 21-01: Mitigate SolarWinds Orion Code Compromise](https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise) (dicembre 2020)
- Andres Freund, [backdoor in upstream xz/liblzma leading to ssh server compromise](https://www.openwall.com/lists/oss-security/2024/03/29/4), oss-security (marzo 2024)
- Akamai, [XZ Utils Backdoor: Everything You Need to Know](https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know) (2024)
- CISA, [Supply Chain Compromise of Third-Party GitHub Action, CVE-2025-30066](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066) (marzo 2025)
- Unit 42, [GitHub Actions Supply Chain Attack](https://unit42.paloaltonetworks.com/github-actions-supply-chain-attack/) (2025)
- CISA, [Widespread Supply Chain Compromise Impacting npm Ecosystem](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) (settembre 2025)
