---
title: "Ordinary Attacks, Episode 9: Monday, 6:12 am, the Ransomware"
categories:
- security
tags:
- security
- cybersecurity
- ransomware
- backups
- incident-response
- vpn
- ordinary-attacks
date: '2027-01-01T08:00:00+01:00'
draft: false
slug: monday-612-am-the-ransomware
translationKey: ordinary-attacks-09
series:
- Ordinary Attacks
series_order: 9
cover: cover.jpg
showHero: true
description: "Monday, 6:12 am, at a small town hall: none of the shared folders open, each holds the same note asking for €80,000, and something is still running on the network. In 2021 a major US fuel pipeline stopped for days after attackers came in through an old remote access protected by a single password; in 2024, France's cyber agency handled 218 incidents at local authorities, about 18 a month. Why ransomware is the last step of an attack that started weeks before, what to do in the first hour, and the two things that decide how Monday ends."
summary: "The ransom note is the end of the story, not the beginning: weeks before, someone came in through a forgotten access, explored, and went after the backups. What happened at a US pipeline and in French town halls, what to do in the first hour (unplug, don't switch off, call), and why a backup out of reach and a plan on paper decide everything."
mastodon: |-
  Ordinary Attacks, episode 9: Monday, 6:12 am, a small town hall, and every shared folder holds the same ransom note. The note is the end of the story: the attackers came in weeks before. In 2021 a US fuel pipeline stopped for days because of one old VPN account with a single password. What to do in the first hour, and what decides how Monday ends.

  #Cybersecurity #Ransomware #Backup
---

{{< badge >}}For everyone{{< /badge >}}

*Episode 9 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Monday, 6:12 am. At the town hall of a small town, the only IT person arrives early to prepare the week. They open the shared folders: planning, canteen, registry, HR. None of them open. Every file has a new extension, and in every folder there is the same text file:

> *Your files are encrypted. To recover them, pay €80,000 within 72 hours.*

On the file server, a process nobody recognises is still running, still working its way through the backup share.

The mayor will be in at 8. Before that, one question: do we cut everything, the whole network, the phones, the website, the payments for the canteen? Or do we try to isolate just what's infected?

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-09-lundi-6h12/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 9: Monday, 6:12 am, the ransomware" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 99 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **A fuel pipeline, 2021.** In May 2021, Colonial Pipeline, which carries a large share of the fuel used on the US East Coast, shut down its pipeline for several days after a ransomware attack on its office network. Its CEO later told the US Senate that the attackers came in through [a legacy VPN account that was no longer meant to be in use, protected by a single password and no second factor](https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237). The company paid about $4.4 million in bitcoin. A month later, the US Department of Justice [seized about $2.3 million of it](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside).
- **French local authorities, 2024.** France's national cyber agency (ANSSI) handled [218 cyber incidents at local authorities in 2024](https://cert.ssi.gouv.fr/uploads/CERTFR-2025-CTI-002.pdf), about 18 a month, mostly in towns and groups of towns. Twenty-five were ransomware compromises, and 21 of those seriously disrupted how the authority worked: civil registry, school canteens, social services, payroll.

In both cases the ransom note was the first thing anyone saw. It was the last thing the attackers did.

## How it works, without jargon

Ransomware rarely starts on Monday morning. The note is the **end** of a sequence that began weeks earlier:

```mermaid
flowchart LR
  A[A forgotten access: old VPN, remote desktop, stolen password] --> B[Quiet exploring for days or weeks]
  B --> C[Admin rights, then the backups]
  C --> D[Data copied out]
  D --> E[Encryption, at night or on a weekend]
  E --> F[The note, Monday morning]
```

1. **The way in** is usually boring: a remote access nobody remembers, a password reused or stolen ([episode 6](/one-password-a-thousand-doors/)), a VPN appliance not updated.
2. **The exploring** is quiet: the attacker looks around with ordinary tools, finds the administrator accounts and the file servers.
3. **The backups** are a target, not an afterthought: if they can be deleted or encrypted too, the victim has no choice but to pay. Many groups also copy data out, to threaten publication.
4. **Encryption** comes last, when nobody is watching: Saturday night, a long weekend, a holiday.

That's why two things decide how Monday ends. A **backup the attacker can't reach** (disconnected, or that can't be modified or deleted, and that someone has actually restored from). And a **plan written before**: who decides, who calls whom, what we cut and in what order, written on paper because the network won't be there.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Initial access**: inventory and close internet-facing remote access (VPN profiles, RDP, old appliances), enforce MFA on all of it, patch edge devices first. Legacy accounts and service accounts that can log in interactively are classic entry points.
- **Detection before encryption**: new admin accounts, use of remote admin tools (PsExec, RMM software) at odd hours, a backup or service account logging in from a workstation, mass access to file shares, attempts to delete shadow copies or backup catalogs. Each is a cheaper alarm than the note.
- **Backups**: 3-2-1 with at least one copy offline or immutable (object lock, separate credentials, separate admin domain). Backup consoles must not be reachable with domain admin credentials. Test full restores, not just file restores, and time them.
- **Containment**: isolate rather than power off (memory and logs are evidence); segment so that one isolated VLAN doesn't mean the whole town hall stops. Rotate privileged credentials (including krbtgt twice) before restoring, or you restore into an attacker's domain.
- **Restore without reinfecting**: rebuild from known-good images, restore data from before the intrusion date, not just before encryption. In France, ANSSI and Cybermalveillance publish guides; report to the authorities and file a complaint.
</details>

## Why it works

- **Old accesses are invisible.** The pipeline's IT team didn't know the VPN profile still existed. What nobody remembers, nobody watches.
- **Small structures have one IT person.** A town hall, a clinic, a small company: one person, no night shift, no security team.
- **Backups are often on the same network.** Reachable with the same admin account the attacker just obtained.
- **Nobody rehearsed.** The first time the team asks "who decides?" is at 6:12 am, with the mayor's phone switched off.
- **Paying looks like the fastest option.** It often isn't: decryption tools are slow and imperfect, the data has already been copied out, and paying marks you as a customer for next time.

## The signs

- **Files that won't open**, with a new extension, and a text file in every folder.
- A computer suddenly **very slow**, with the disk constantly busy.
- **Antivirus disabled** or unexpected security alerts in the days before.
- **Unknown accounts** with admin rights, or logins at night from accounts that are usually quiet.
- Backup jobs that **failed or were deleted** recently.

## What to do

**For you**
1. A file won't open and a note asks for money: **unplug the network cable** (or turn off Wi-Fi), **don't switch the computer off**, and **call IT** right away, from a phone.
2. Don't try to fix it yourself, don't pay, don't reply to the note.
3. Note what you saw and when: the first minutes help the people who'll investigate.

**For your team or company**
1. A **backup the network can't reach**, and a full restore tested at least once a year.
2. A **crisis plan on paper**: who decides, the phone numbers (including your insurer and your incident response contact), what to cut first, how to work without IT for a few days.
3. Rehearse it once: a two-hour tabletop exercise reveals the gaps that would cost two weeks.

**If you're technical**
1. Close forgotten remote accesses, and require a **second step** on all the others.
2. Separate the backup system from the main admin accounts, and alert on anyone touching it.
3. Watch for the steps before the note: new admin accounts, remote admin tools at night, mass file access.

## If it already happened

- **Isolate, don't switch off**: unplug infected machines from the network, keep them powered on for the investigation.
- **Call for help**: your IT provider, your cyber insurer, and in France the [Cybermalveillance platform](https://www.cybermalveillance.gouv.fr/) or ANSSI for public bodies. File a complaint.
- **Don't pay by reflex**: check first whether backups survived, and whether a free decryptor exists on [No More Ransom](https://www.nomoreransom.org/).
- **Change all privileged passwords** before restoring, from clean machines.
- **Restore from before the intrusion**, not just before the encryption: the attacker was there weeks earlier. Tell the people whose data may have been copied, and the data protection authority within 72 hours.

## Live it in BREACH

Season 4 of [BREACH](https://breach.insertnocoin.eu/), **The town hall**, is this episode, played from the defender's side. **1. Monday, 6:12 am** puts you on the logs of the town hall of Corbelle while something is still running: find the backup account that logs in from a workstation with a password, when it only ever comes from a server with a key, and decide what to cut. **2. The crisis cell** has you advise a mayor who must decide before noon, **3. Restore without reinfecting** and **4. Never again** do what their titles say. In the community store, **Case file 39: five in the morning** is inspired by the 2021 pipeline: an old remote access, a ransom at dawn, and an hour to decide whether to stop everything.

{{< alert "circle-info" >}}
**Takeaway**

- Ransomware is the last step. The forgotten access, the exploring and the attack on backups came weeks before, and can be seen.
- In the first minutes: unplug, don't switch off, call.
- A backup out of reach and a plan on paper decide how Monday ends.
{{< /alert >}}

*Next episode, Sunday: the invoice with the new bank details.*

## Sources

- Dark Reading, [Colonial Pipeline CEO: ransomware attack started via pilfered "legacy" VPN account](https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237) (June 2021)
- US Department of Justice, [Department of Justice seizes $2.3 million in cryptocurrency paid to the ransomware extortionists Darkside](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside) (June 2021)
- CERT-FR / ANSSI, [Synthèse de la menace ciblant les collectivités territoriales](https://cert.ssi.gouv.fr/uploads/CERTFR-2025-CTI-002.pdf) (February 2025)
