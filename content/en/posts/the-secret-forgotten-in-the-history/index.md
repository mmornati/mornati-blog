---
title: "Ordinary Attacks, Episode 8: The Secret Forgotten in the History"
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
slug: the-secret-forgotten-in-the-history
translationKey: ordinary-attacks-08
series:
- Ordinary Attacks
series_order: 8
cover: cover.jpg
showHero: true
description: "Friday evening, an access key committed \"just to test\"; Monday, the file deleted. The repository is public and Git forgets nothing: the key is one command away, and it still works. In 2025, nearly 29 million new secrets were found in public commits on GitHub, and 70% of those leaked in 2022 still worked two years later. A car maker's key sat in a public repository for five years. Why deleting isn't revoking, who reads your pushes within minutes, the right order when it happens, and how to keep secrets out of the code."
summary: "A key committed on Friday, a file deleted on Monday, a public repository that remembers everything. Millions of secrets leak like this every year, and most stay valid for years. Why deleting the file changes nothing, the order that does (revoke, then clean), and the habits and tools that stop the commit before it leaves."
mastodon: |-
  Ordinary Attacks, episode 8: a key committed on Friday "just to test", the file deleted on Monday. Git keeps it, and the key still works. Of the secrets leaked on GitHub in 2022, 70% were still valid two years later. Why deleting is not revoking, and the right order when it happens.

  #Cybersecurity #Git #DevSecOps #Secrets
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 8 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Friday, 6:42 pm. A deployment is broken and the weekend is close. To test faster, a developer puts the API key straight into a config file and commits it: `add config (temp)`. It works. They fix the deploy and go home.

Monday morning, they remember, delete the file and commit again: `remove config file`. The code is clean. The review sees nothing.

Except the repository is public, or will be one day, or has been cloned on a laptop, a CI runner and a fork. And Git keeps every version:

```bash
$ git log --oneline
e41b2c0  Mon 09:10  remove config file
9d03aa7  Fri 19:02  fix deploy
a3f9c12  Fri 18:42  add config (temp)
$ git show a3f9c12
+ API_KEY=sk_live_4f9a…7c21
```

And that key still works.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-08-le-secret/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 8: the secret forgotten in the history" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 84 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Millions every year.** GitGuardian scans public GitHub commits continuously. In its 2026 report, it counts [28,649,024 new secrets found in public commits in 2025](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026-pr), 34% more than the year before: cloud keys, database passwords, API tokens, AI service keys.
- **And they stay valid.** In its 2025 report, the same company tested the secrets it had found in 2022: [70% still worked in 2024](https://www.infoq.com/news/2025/03/gitguardian-secret-sprawl-report). Nobody had revoked them. Deleting the line or the file is what people do; revoking the key at the provider is what people forget.
- **Five years in plain sight.** In October 2022, Toyota announced that a subcontractor building the website of its T-Connect service had [published part of the source code on a public GitHub repository in December 2017](https://www.theregister.com/2022/10/11/toyota_source_code_email_leak/), with the access key to a data server inside. The key stayed public for nearly five years, and gave access to 296,019 customer email addresses and management numbers. Toyota made the repository private and changed the key; it couldn't say whether anyone had used it.

None of these needed an attack in the usual sense. The key was simply there, readable by anyone who looked.

## How it works, without jargon

Git doesn't store "the current code". It stores **every version** that was ever committed, linked one to the next. Deleting a file creates a new version without it, but the previous versions are still there, intact, and `git log` lists them. Every **clone**, **fork**, mirror and CI cache has its own full copy of that history.

```mermaid
flowchart LR
  V1[v1] --> V2[v2: key added]
  V2 --> V3[v3]
  V3 --> V4[v4: file deleted]
  V2 -.-> C1[every clone]
  V2 -.-> C2[every fork]
  V2 -.-> C3[CI caches, mirrors]
```

On public platforms, **robots read every push** as it happens, looking for exactly these patterns: an AWS key, a Stripe key, a database URL with a password. Security researchers who plant fake keys on purpose regularly see them tried within minutes. Some of these robots belong to the platforms and providers, who revoke what they find. Others don't.

So the order matters:

1. **Revoke the key** at the provider (and create a new one). Once revoked, the copy in the history is harmless.
2. **Then clean the history** if you want (rewrite it, ask the platform to purge caches). Without step 1, this is cosmetic: copies already exist.
3. **Keep keys out of the code** from the start, so the next "just to test" doesn't happen.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Rotation is the fix; history rewriting is hygiene.** `git filter-repo` (or BFG) removes the blob, but forks, clones, pull request refs and CI artifacts keep it. On GitHub, cached views of a deleted commit can stay reachable by SHA until support purges them.
- **Shift left with two layers**: a pre-commit hook (gitleaks, trufflehog, ggshield) on developers' machines, and server-side **push protection** (GitHub secret scanning push protection, GitLab secret push protection) that blocks the push even when the hook was skipped.
- **Scan the whole history and every repository**, not just new commits, including private ones: "private" is one setting or one breach away from "public". Also scan CI logs, container images and wikis.
- **Prefer short-lived credentials**: OIDC federation from CI to the cloud (no long-lived key stored at all), workload identities, tokens with an expiry. A key that expires in an hour is a much smaller problem when it leaks.
- **Keep an inventory**: every secret with its owner, scope, creation and expiry date. Without it, rotation after a leak becomes archaeology. A deploy robot is an account with more rights than most humans (that's BREACH season 6, mission 2).
- **Canary tokens** (fake credentials that alert when used) in repos and CI help detect who is reading.
</details>

## Why it works

- **"Just to test" is human.** Under pressure, the fastest path wins, and putting the key in the file is the fastest path.
- **Deleting feels like fixing.** The file is gone from the current code, the review is green, the developer's conscience is clean.
- **Revoking costs something.** You need access to the provider's console, you must update every service that uses the key, and you might break production. So people postpone.
- **"It's a private repository."** Until it's open-sourced, forked by a contractor, mirrored, or the code host account is compromised.
- **Nobody owns the key.** Created by someone who has since left, used by three services, documented nowhere.

## The signs

- A commit message like **"remove secrets"**, "oops", "delete .env" or "remove credentials".
- A **`.env`**, `config.json`, `credentials` or `id_rsa` file in the history, even if it's gone now.
- A **security alert from your code platform** or a provider (cloud, payment, AI service) saying one of your keys was found in public.
- **Usage you don't recognise** on a cloud or API account: costs, regions, calls at night.
- Keys **with no expiry date and no known owner** in your secret store, or no secret store at all.

## What to do

**For you**
1. A key that leaked, even for five minutes, even in a private repository, is **revoked and replaced**, never just deleted from the code.
2. Never put a key in a file that Git tracks: use environment variables loaded from a local, git-ignored file, or your team's secret manager.
3. Install a pre-commit secret scanner on your machine. It takes five minutes and catches the Friday evening commit.

**For your team or company**
1. Have **one place for secrets** (a vault or the platform's secret manager) and a documented way to get them locally.
2. Turn on **secret scanning and push protection** on every repository, private ones included.
3. Write the **leak procedure** in three lines (revoke, check usage, then clean) and make it blame-free: the person who reports a leak in five minutes is the one who saved the day.

**For the platform**
1. Replace long-lived keys with **short-lived credentials** wherever possible, starting with CI to cloud.
2. Keep an **inventory** of every key: owner, scope, expiry date.
3. Scan the **full history** of all repositories once, revoke what you find, then keep scanning continuously.

## If it already happened

- **Revoke the key now**, at the provider, and issue a new one. Then update the services that used it.
- **Check what was done with it**: provider logs (cloud trail, API usage, billing) since the date of the commit, not since you noticed.
- **Look for other secrets** in the same repository and its history: a leak rarely comes alone.
- **Then clean the history** and ask the code platform to purge cached references if the repository is public.
- **Report it** internally (and to customers or authorities if personal data was reachable), and add the pattern to your scanner.

## Live it in BREACH

[BREACH](https://breach.insertnocoin.eu/) starts exactly here. In **Mission 1: Footprint**, the very first of the game, you look at what a company shows the world without realising it: DNS, job listings, a public code forge. You clone a repository and read its history with `git log` and `git show`, until you find a key committed "temporarily" on a Friday evening and removed on Monday. In **Season 6 · 2. The pipeline's token**, you follow a deployment robot's token that was printed into a public CI log during a debugging session, and see why a robot account deserves the same care as an administrator's.

{{< alert "circle-info" >}}
**Takeaway**

- Deleted is not revoked. Git keeps every version, and so does every copy.
- When a key leaks: revoke first, check its usage, clean after.
- A pre-commit scanner, push protection and short-lived credentials stop the next one.
{{< /alert >}}

*Next episode, Friday: Monday, 6:12 am, the ransomware.*

## Sources

- GitGuardian, [The State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026-pr) (March 2026)
- InfoQ, [on GitGuardian's State of Secrets Sprawl 2025 report](https://www.infoq.com/news/2025/03/gitguardian-secret-sprawl-report) (March 2025)
- The Register, [Toyota dev left key to customer info on public GitHub page for five years](https://www.theregister.com/2022/10/11/toyota_source_code_email_leak/) (October 2022)
