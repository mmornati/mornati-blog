---
title: "Attacchi ordinari, episodio 15: il backup che era vuoto"
categories:
- security
tags:
- security
- backup
- disaster-recovery
- ransomware
- resilience
- ordinary-attacks
date: '2027-01-13T08:00:00+01:00'
draft: false
slug: il-backup-che-era-vuoto
translationKey: ordinary-attacks-15
series:
- Attacchi ordinari
series_order: 15
cover: cover.jpg
showHero: true
description: "Una tabella cancellata per errore, niente panico, c'è un backup ogni notte; solo che ogni notte da tre settimane il backup diceva \"completato\" e non salvava niente. Nel 2017 un gigante del trasporto marittimo ha perso in un colpo circa 150 server di directory perché si copiavano tra loro, ed è stato salvato da un server in Ghana che un blackout aveva messo offline; lo stesso anno un'azienda di software ha perso sei ore di dati perché nessuno dei suoi metodi di backup funzionava quando serviva. Perché una copia sincronizzata non è un backup, cosa chiede davvero la regola 3-2-1, e perché un backup esiste solo quando l'hai ripristinato."
summary: "Tutti hanno dei backup fino al giorno in cui ne hanno bisogno. Un gigante del trasporto salvato da un blackout in Ghana, un'azienda le cui reti di sicurezza hanno ceduto tutte lo stesso giorno, e le abitudini semplici che rendono un backup reale: una copia fuori portata, e un ripristino provato davvero."
---

{{< badge >}}Al lavoro{{< /badge >}}

*Episodio 15 di [Attacchi ordinari](/it/attacchi-ordinari-la-sicurezza-spiegata-a-tutti/), una serie su vere situazioni di sicurezza, raccontate senza gergo.*

## La scena

Martedì, ore 9. Una tabella è stata cancellata per errore durante una manutenzione. Nessuno si agita: c'è un backup ogni notte, e la dashboard è verde da mesi.

Qualcuno apre il backup della notte. Zero byte. Quello prima: zero byte. E quello prima ancora.

Da tre settimane, da quando è stata cambiata una password sul database, il job di backup si collega, non trova niente che abbia il diritto di leggere, e scrive "completato". Ogni notte una spunta verde. Ogni notte un file vuoto.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-15-la-sauvegarde/?embed=1&lang=it&subs=1" title="Attacchi ordinari, episodio 15: il backup che era vuoto" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'episodio in 109 secondi (con l'audio, sottotitoli inclusi). Inglese e francese sono nella barra dei controlli.*

## Cosa è successo davvero

- **Un gigante del trasporto marittimo, 2017.** A giugno 2017 il programma distruttivo NotPetya si è propagato nella rete di Maersk, uno dei più grandi armatori di portacontainer al mondo. I suoi circa 150 domain controller (i server che custodiscono tutti gli account e tutti i diritti dell'azienda) erano configurati per copiarsi a vicenda, così che ognuno facesse da backup agli altri. Sono stati cancellati tutti insieme. Secondo [la ricostruzione di Wired](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/), uno solo è sopravvissuto, in Ghana, perché un blackout l'aveva messo offline al momento giusto; la sua copia è stata portata nel Regno Unito per ricostruire tutto. Il presidente del gruppo ha poi raccontato che l'azienda ha [reinstallato 4.000 server, 45.000 PC e 2.500 applicazioni in dieci giorni](https://www.theregister.com/2018/01/25/after_notpetya_maersk_replaced_everything/).
- **Un'azienda di software, 2017.** Il 31 gennaio 2017, durante un incidente su GitLab.com, un ingegnere ha cancellato dati sul server di database sbagliato. Il team ha poi scoperto che [nessuno dei metodi di backup funzionava come previsto](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/): i backup regolari non venivano creati, altri non erano mai stati provati. Hanno ripristinato una copia fatta sei ore prima per un altro scopo, e sei ore di dati sono andate perse. GitLab ha pubblicato tutto, in diretta, ed è per questo che possiamo impararne qualcosa.

In entrambi i casi c'erano dei "backup". In entrambi i casi, il giorno in cui servivano, non erano quello che tutti credevano.

## Come funziona, senza gergo

Una **copia sincronizzata non è un backup**. La sincronizzazione è perfetta per lavorare: modifichi un file qui, cambia anche là. Ma se il file viene cancellato, cifrato o rovinato qui, la copia lo segue fedelmente un secondo dopo. I domain controller di Maersk hanno fatto esattamente il loro lavoro: hanno copiato il disastro.

```mermaid
flowchart LR
  O[Originale] -- sync --> C[Copia sincronizzata]
  O -->|cancellato o cifrato| X[Persi entrambi]
  O -- backup quotidiano --> B1[Copia 2: altro supporto]
  O -- backup quotidiano --> B2[Copia 3: fuori portata]
  B2 --> R[Prova di ripristino]
```

Un vero backup segue la **regola 3-2-1**: tre copie dei dati, su due tipi di supporto diversi, di cui una fuori portata. "Fuori portata" vuol dire che un attaccante (o un errore) che prende il controllo della tua rete non può cancellarla: un disco scollegato, un nastro in un armadio, o uno storage cloud con un blocco che impedisce la cancellazione per un periodo fissato, con accessi che nessuno ha sulla rete di tutti i giorni.

E poi la regola che non piace a nessuno: **un backup esiste solo quando l'hai ripristinato**. Una spunta verde dice che il job è partito. Non dice che il file contiene qualcosa, né che sai rimetterlo a posto, né quanto tempo ci vuole.

<details>
<summary><strong>Per i tecnici</strong></summary>

- **Immutabilità**: object lock / WORM in modalità compliance, o supporti offline. Le credenziali dei backup in un dominio di identità separato, con MFA, non unito alla directory di produzione. Chi gestisce un ransomware cerca per prima la console dei backup.
- **Monitora il contenuto, non il codice di uscita**: allarmi sulle variazioni di dimensione, sul numero di file, sull'età dell'ultimo backup valido, e verifica dei checksum. Un job che riesce con dimensione zero deve svegliare qualcuno.
- **Prove di ripristino** pianificate, in un ambiente isolato, cronometrate dall'inizio alla fine: quello è il tuo vero tempo di ripristino, non quello del contratto.
- **Fai il backup di ciò che serve a ricostruire il resto**: la directory (con una copia offline, come ha imparato Maersk), il DNS, la PKI, il vault dei segreti, l'infrastructure as code, e le procedure stesse (stampate o offline).
- **Conosci RPO e RTO** per ogni sistema, e confrontali con la frequenza reale dei backup e con il ripristino cronometrato.
- **Repliche e snapshot non sono backup** quando condividono credenziali, storage o perimetro d'impatto con la produzione.
</details>

## Perché funziona

- **La spunta verde.** Il monitoraggio controlla che il job sia partito, non che abbia salvato qualcosa.
- **Nessuno è responsabile del ripristino.** I backup vengono impostati una volta, da qualcuno che spesso nel frattempo è passato ad altro.
- **I cambiamenti silenziosi.** Una password, un percorso, una quota, un disco nuovo: il backup si rompe senza un rumore.
- **La sincronizzazione sembra sicurezza.** "È nel cloud" o "è replicato" suona come un backup, finché non viene replicata anche la cancellazione.
- **Provare fa paura.** Ripristinare davvero richiede tempo e comporta un rischio, quindi si rimanda fino al giorno in cui non è più facoltativo.

## I segnali

- Nessuno sa dire **quando è stata fatta l'ultima prova di ripristino**, né quanto è durata.
- Il report dei backup mostra **la stessa dimensione** ogni notte, o una dimensione che quasi non si muove.
- I backup possono essere **cancellati dallo stesso account** che amministra la produzione.
- "Backup" vuol dire una **cartella sincronizzata** o una replica nello stesso edificio.
- Il piano di ripristino è **salvato sui server** che dovrebbe ricostruire.

## Cosa fare

**Per te**
1. Le tue foto nel cloud sono una **copia**, non un backup: se perdi l'account o cancelli un file, sparisce ovunque. Aggiungi un **disco esterno** che colleghi una volta al mese e poi scolleghi.
2. Una volta, **prova ad aprire un file** da quel disco su un altro computer. È la tua prova di ripristino.
3. Per ciò che è insostituibile (foto di famiglia, documenti importanti), tieni **due copie in due posti**: a casa e da un parente, per esempio.

**Per il tuo team o la tua azienda**
1. Applicate il **3-2-1**, con una copia **fuori portata** della rete e degli account di tutti i giorni.
2. Fate una **prova di ripristino ogni trimestre**, cronometrata, e annotate quanto è durata davvero.
3. Date **un responsabile** ai backup, e rivedeteli dopo ogni modifica ai sistemi che proteggono.

**Per la piattaforma**
1. Metti allarmi su **dimensione ed età** di ogni backup, non su "riuscito".
2. Tieni **le credenziali dei backup separate** dalla directory di produzione.
3. Fai il backup di **directory, segreti e procedure**, con una copia offline.

## Se è già successo

- **Smetti di scrivere** sul sistema danneggiato: ogni scrittura può sovrascrivere ciò che si potrebbe ancora recuperare.
- **Elenca tutte le copie** che potrebbero esistere, anche non ufficiali: un ambiente di test, un export, il portatile di un collega, una replica che era offline.
- **Ripristina prima altrove**, verifica, poi passa in produzione.
- Se è un attacco, **controlla che il backup non sia infetto** prima di ripristinare, e ripristina una versione precedente alla data dell'intrusione, non solo alla cifratura.
- Dopo, pianifica **la prova di ripristino** che non avevi fatto, e fissa la data della prossima.

## Vivilo in BREACH

In [BREACH](https://breach-game.github.io/breach/) (in inglese e francese), la serie speciale **Black Tuesday** non ha nessun attaccante: un aggiornamento manda in crash il pianificatore dei giri di un trasportatore e sessanta camion aspettano al deposito. In **2. Schrödinger's backup**, tornare indietro non ripara la tabella danneggiata: apri gli archivi con `tar`, leggi il log del backup notturno, e trovi l'ultimo che contiene davvero qualcosa. Nello store della community, il **Case file 32: the last controller** si ispira al programma distruttivo di giugno 2017 e alla directory di un armatore salvata da un blackout: l'account di amministrazione che apre tutti i server, l'ondata fermata, poi la ricostruzione dall'unica copia rimasta.

{{< alert "circle-info" >}}
**Da ricordare**

- Una copia sincronizzata segue il disastro. Non è un backup.
- Tre copie, due supporti, una fuori portata.
- Un backup mai ripristinato è una speranza, non un backup.
{{< /alert >}}

*Prossimo episodio, venerdì: il volto della direttrice, deepfake e truffa del CEO.*

## Fonti

- Andy Greenberg, Wired, [The untold story of NotPetya, the most devastating cyberattack in history](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/) (agosto 2018)
- The Register, [After NotPetya, Maersk replaced everything: 4,000 servers, 45,000 PCs, 2,500 apps](https://www.theregister.com/2018/01/25/after_notpetya_maersk_replaced_everything/) (gennaio 2018)
- GitLab, [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) (febbraio 2017)
