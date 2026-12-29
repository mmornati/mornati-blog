---
title: "Ordinary Attacks, Episode 15: the Backup That Was Empty"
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
slug: the-backup-that-was-empty
translationKey: ordinary-attacks-15
series:
- Ordinary Attacks
series_order: 15
cover: cover.jpg
showHero: true
description: "A table deleted by mistake, no panic, there's a backup every night; except that every night for three weeks, the backup said \"done\" and saved nothing. In 2017 a shipping giant lost about 150 directory servers at once because they copied each other, and was saved by one in Ghana that a power cut had taken offline; the same year, a software company lost six hours of data because none of its backup methods worked when it needed them. Why a copy that syncs isn't a backup, what the 3-2-1 rule really asks, and why a backup only exists once you've restored it."
summary: "Everyone has backups until the day they need one. A shipping giant saved by a power cut in Ghana, a software company whose safety nets all failed on the same day, and the simple habits that make a backup real: one copy out of reach, and a restore you've actually tried."
mastodon: |-
  Ordinary Attacks, episode 15: every night for three weeks the backup said "done" and saved nothing. In 2017 Maersk lost about 150 domain controllers at once, because they copied each other. One survived in Ghana, thanks to a power cut. Why a copy that syncs is not a backup, and why a backup only exists once you have restored it.

  #Cybersecurity #Backup #SysAdmin
---

{{< badge >}}At work{{< /badge >}}

*Episode 15 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Tuesday, 9 a.m. A table has been deleted by mistake during a maintenance task. Nobody panics: there's a backup every night, and the dashboard has been green for months.

Someone opens last night's backup. Zero bytes. The night before: zero bytes. And the one before.

For three weeks, since a password was changed on the database, the backup job has been connecting, finding nothing it was allowed to read, and reporting "done". Every night, a green tick. Every night, an empty file.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-15-la-sauvegarde/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 15: the backup that was empty" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 95 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **A shipping giant, 2017.** In June 2017, the destructive program NotPetya spread through the network of Maersk, one of the world's largest container shipping companies. Its roughly 150 domain controllers (the servers that hold every account and every right in the company) were set to copy each other, so that each one would back up the others. They were all wiped together. According to [Wired's reconstruction](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/), a single one survived, in Ghana, because a power cut had taken it offline at the right moment; its copy was flown to the UK to rebuild everything. The chairman later said the company [reinstalled 4,000 servers, 45,000 PCs and 2,500 applications in ten days](https://www.theregister.com/2018/01/25/after_notpetya_maersk_replaced_everything/).
- **A software company, 2017.** On 31 January 2017, during an incident on GitLab.com, an engineer deleted data on the wrong database server. The team then discovered that [none of the backup methods worked as expected](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/): the regular backups weren't being created, others had never been tested. They restored from a copy made six hours earlier for a different purpose, and six hours of data were lost. GitLab published everything, live, which is why we can learn from it.

In both cases, there were "backups". In both cases, on the day, they weren't what everyone thought.

## How it works, without jargon

A **copy that syncs is not a backup**. Sync is great for working: change a file here, it changes there. But if the file is deleted, encrypted or corrupted here, the copy faithfully follows a second later. Maersk's controllers did exactly their job: they copied the disaster.

```mermaid
flowchart LR
  O[Original] -- sync --> C[Synced copy]
  O -->|wiped or encrypted| X[Both lost]
  O -- daily backup --> B1[Copy 2: other medium]
  O -- daily backup --> B2[Copy 3: out of reach]
  B2 --> R[Restore test]
```

A real backup follows the **3-2-1 rule**: three copies of the data, on two different kinds of media, with one of them out of reach. "Out of reach" means an attacker (or a mistake) that takes over your network can't delete it: an unplugged drive, a tape in a cupboard, or cloud storage with a lock that prevents deletion for a set period, with credentials nobody on the everyday network has.

And then the rule nobody likes: **a backup only exists once you've restored it**. A green tick says the job ran. It doesn't say the file contains anything, or that you know how to put it back, or how long that takes.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Immutability**: object lock / WORM in compliance mode, or offline media. Backup credentials in a separate identity domain, with MFA, not joined to the production directory. Ransomware operators look for the backup console first.
- **Monitor content, not exit codes**: alert on size deltas, file count, age of the last good backup, and checksum verification. A job that succeeds with a size of zero should page someone.
- **Restore tests** on a schedule, into an isolated environment, timed end to end: that gives you your real recovery time, not the one in the contract.
- **Back up the things that rebuild the rest**: directory (with an offline copy, as Maersk learned), DNS, PKI, secrets vault, infrastructure as code, and the runbooks themselves (printed or offline).
- **Know your RPO and RTO** per system, and check them against the actual backup frequency and the timed restore.
- **Replication and snapshots are not backups** when they share credentials, storage or blast radius with production.
</details>

## Why it works

- **The green tick.** Monitoring checks that the job ran, not that it saved anything.
- **Nobody owns the restore.** Backups are set up once, by someone who has often moved on since.
- **Silent changes.** A password, a path, a quota, a new disk: the backup breaks without a sound.
- **Sync feels like safety.** "It's in the cloud" or "it's replicated" sounds like a backup, until the deletion is replicated too.
- **Testing is scary.** Restoring for real means taking time and risk, so it's postponed until the day it's no longer optional.

## The signs

- Nobody can say **when the last restore test** was, or how long it took.
- The backup report shows **the same size** every night, or a size that barely moves.
- The backups can be **deleted from the same account** that administers production.
- "Backup" means a **sync folder** or a replica in the same building.
- The recovery plan is **stored on the servers** it's meant to rebuild.

## What to do

**For you**
1. Your photos in the cloud are a **copy**, not a backup: if the account is lost or a file is deleted, it's gone everywhere. Add an **external drive** that you plug in once a month and then unplug.
2. Once, **try to open a file** from that drive on another computer. That's your restore test.
3. For irreplaceable things (family photos, important papers), keep **two copies in two places**: at home and with a relative, for example.

**For your team or company**
1. Apply **3-2-1**, with one copy **out of reach** of the everyday network and accounts.
2. Run a **restore test every quarter**, timed, and write down how long it really took.
3. Give the backups **an owner**, and review them after any change to the systems they protect.

**For the platform**
1. Alert on **size and age** of each backup, not on "success".
2. Keep **backup credentials separate** from the production directory.
3. Back up the **directory, the secrets and the runbooks**, with an offline copy.

## If it already happened

- **Stop writing** to the damaged system: every write can overwrite what could still be recovered.
- **List every copy** that might exist, even unofficial ones: a test environment, an export, a colleague's laptop, a replica that was offline.
- **Restore into a separate place** first, check it, then switch over.
- If it's an attack, **check the backup isn't infected** before restoring, and restore from before the intrusion date, not just before the encryption.
- Afterwards, schedule **the restore test** you didn't have, and put a date on the next one.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **Black Tuesday** has no attacker at all: an update crashes a carrier's rounds planner and sixty trucks wait at the depot. In **2. Schrödinger's backup**, rolling back doesn't repair the damaged table, so you open the archives with `tar`, read the nightly backup's journal, and find the last one that really holds something. In the community store, **Case file 32: the last controller** is inspired by the destructive program of June 2017 and a shipping company's directory saved by a power cut: the admin account that opens every server, the wave stopped, then the rebuild from the only copy left.

{{< alert "circle-info" >}}
**Takeaway**

- A copy that syncs follows the disaster. It's not a backup.
- Three copies, two media, one out of reach.
- A backup you've never restored is a hope, not a backup.
{{< /alert >}}

*Next episode, Friday: the face of the CEO, deepfakes and CEO fraud.*

## Sources

- Andy Greenberg, Wired, [The untold story of NotPetya, the most devastating cyberattack in history](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/) (August 2018)
- The Register, [After NotPetya, Maersk replaced everything: 4,000 servers, 45,000 PCs, 2,500 apps](https://www.theregister.com/2018/01/25/after_notpetya_maersk_replaced_everything/) (January 2018)
- GitLab, [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) (February 2017)
