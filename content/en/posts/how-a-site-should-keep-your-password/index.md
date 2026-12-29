---
title: "Ordinary Attacks, Episode 32: How a Site Should Keep Your Password"
categories:
- security
tags:
- security
- passwords
- hashing
- password-manager
- ordinary-attacks
date: '2027-02-16T08:00:00+01:00'
draft: false
slug: how-a-site-should-keep-your-password
translationKey: ordinary-attacks-32
series:
- Ordinary Attacks
series_order: 32
cover: cover.jpg
showHero: true
description: "One day, a copy of a site's user table leaves the building: a backup, an old export, a log file. Everything then depends on one column: in plain text the passwords are read in a second, as a slow, salted fingerprint they take years. In 2024 a social network was fined 91 million euros in Europe for passwords kept in plain text on internal systems, and in 2022 a password manager lost backups of its customers' vaults. How a site should keep your password (a fingerprint, salted, slow on purpose), and what you can do on your side."
summary: "A site should never keep your password, only a slow, salted fingerprint of it. A 91-million-euro fine for plain-text passwords, a password manager's stolen vault backups, and the storage rules that make a leaked copy almost useless."
mastodon: |-
  Ordinary Attacks, episode 32: a copy of the user table leaves the building, and everything depends on one column. In plain text the passwords are read in a second; as a slow, salted fingerprint, they take years. Meta was fined 91 million euros in 2024 for plain text ones. A site that can email you your password is doing it wrong.

  #Cybersecurity #Passwords #AppSec
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 32 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

One day, a copy of a site's user table leaves the building. It doesn't have to be a dramatic attack: a backup on a forgotten share, an old export for a migration, a log file sent to a supplier for debugging.

From that moment, everything depends on **one column**: how the passwords were written down.

- In **plain text**, they're read in a second.
- As a **fast fingerprint**, most of them are found within hours.
- As a **slow, salted fingerprint**, it takes years, for each one.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-32-le-coffre/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 32: how a site should keep your password" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 89 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Meta, fined in 2024.** In 2019, Meta reported to the Irish data protection authority that some Facebook users' passwords had been **stored in plain text** on its internal systems. In September 2024, the regulator [fined the company 91 million euros](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta), recalling that it is "widely accepted" that passwords should not be stored in plain text.
- **LastPass, 2022.** The password manager announced that an attacker had copied **backups of customer vaults**. The vault contents were encrypted, so their protection then depended on **each customer's master password** and on how slow the encryption key derivation was. In 2023, [security researchers suspected](https://krebsonsecurity.com/2023/09/experts-fear-crooks-are-cracking-keys-stolen-in-lastpass-breach/) that some of those vaults were being cracked, after a series of cryptocurrency thefts.

The first story is what a site should never do. The second shows that even when things are done properly, the strength of the protection still depends on a few settings and on the user's own password.

## How it works, without jargon

A site should **never keep your password**. It should keep only a **fingerprint** of it: a value computed from the password, that can't be turned back into the password. When you log in, the site computes the fingerprint again and compares.

```mermaid
flowchart LR
  P[Your password] --> F[Slow fingerprint machine]
  S[A pinch of salt, different for each account] --> F
  F --> H[Stored fingerprint]
  H -. copy stolen .-> A[Attacker: billions of guesses, each one slow]
```

Two details make all the difference:

1. **A pinch of salt.** A random value added to each password before computing its fingerprint, so that two identical passwords give two different fingerprints, and pre-computed tables are useless.
2. **Slow on purpose.** The fingerprint machine is designed to take a fraction of a second: nothing for you at login, but enormous for someone trying billions of guesses.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Algorithms**: Argon2id first; scrypt or bcrypt where Argon2 isn't available; PBKDF2 with a high iteration count only when FIPS compliance requires it. Never MD5, SHA-1 or a plain SHA-256, even salted: they're designed to be fast. The [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) gives current parameters.
- **Salt**: unique per password, random, stored next to the hash (that's fine). An optional **pepper** (a secret kept outside the database, e.g. in an HSM or a secrets manager) adds protection if only the database leaks.
- **Upgrade path**: store the algorithm and parameters with each hash; re-hash on next successful login when parameters are raised; for legacy fast hashes, wrap them (hash the old hash) immediately rather than waiting.
- **Logs and telemetry**: never log request bodies of login, signup or reset endpoints; scrub fields named password, secret, token; test that they don't appear in error traces.
- **Backups**: encrypted, with keys stored separately from the backups; access to backups monitored like production.
- **Client-side vaults**: strong key derivation with parameters raised over time, and migration of old accounts' parameters.
</details>

## Why it works

- **Plain text is convenient.** Debugging, support, "password reminder" emails.
- **Fast is the default.** Many developers reach for the hash function they know, not the one built for passwords.
- **Old settings stay.** Parameters chosen ten years ago are rarely raised.
- **Copies multiply.** Backups, exports, test databases, logs: each one is a new door.
- **Users reuse passwords.** One cracked password opens other sites ([episode 6](/one-password-a-thousand-doors/)).

## The signs

- A site that can **send you your password** by email: it keeps it in a readable form.
- A **maximum password length** that's short, or forbidden characters.
- Database dumps or exports in **shared folders** or tickets.
- Logs that contain **request bodies** from the login page.
- Nobody knows **which algorithm** stores the passwords, or its parameters.

## What to do

**For you**
1. **One password per site**, generated and kept in a password manager.
2. Protect the manager with a **long master passphrase** (several unrelated words) and a **second factor** ([episode 12](/two-factor-is-not-magic/)).
3. If a site emails you your password, **change it** and use a unique one there.

**For your team or company**
1. Ask every supplier **how they store passwords**. Plain text or a fast fingerprint: no.
2. Prefer **single sign-on** so fewer applications hold passwords at all.
3. Treat database **exports and backups** as sensitive as production.

**For the platform**
1. A **slow, salted algorithm** (Argon2id, scrypt, bcrypt), with an upgrade path.
2. **No passwords in logs**, ever: scrub and test.
3. **Backups encrypted**, with keys kept apart and access monitored.

## If it already happened

- **Find out what leaked**: which table, which column, which algorithm and parameters.
- If passwords were in plain text or a fast hash, **force a reset** for all affected accounts.
- **Invalidate sessions and tokens** linked to those accounts.
- **Notify** the data protection authority within 72 hours and the people concerned, telling them to change the password everywhere they reused it.
- Then **fix the storage** and the copies (logs, backups, exports) that allowed it.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the side series **The Vault** takes place at a small health insurer: **1. The forgotten copy**, **2. The guessable link** and **3. A slow vault**, where you migrate to slow, salted storage, never trying to find a member's password. In the community store, **Case file 18: the key at home** is inspired by the 2022 password manager breach: **1. What stays in clear**, **2. 3 a.m.** and **3. Keys kept apart**.

{{< alert "circle-info" >}}
**Takeaway**

- One day, the copy will leave.
- Keep only a slow, salted fingerprint, never the password.
- On your side: one password per site, a manager, a second factor.
{{< /alert >}}

*Next episode, Thursday: when the trusted tool is booby-trapped.*

## Sources

- Data Protection Commission (Ireland), [Irish Data Protection Commission fines Meta Ireland €91 million](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta) (September 2024)
- KrebsOnSecurity, [Experts fear crooks are cracking keys stolen in LastPass breach](https://krebsonsecurity.com/2023/09/experts-fear-crooks-are-cracking-keys-stolen-in-lastpass-breach/) (September 2023)
- OWASP, [Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
