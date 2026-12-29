---
title: "Ordinary Attacks, Episode 33: When the Trusted Tool Is Booby-Trapped"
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
slug: when-the-trusted-tool-is-booby-trapped
translationKey: ordinary-attacks-33
series:
- Ordinary Attacks
series_order: 33
cover: cover.jpg
showHero: true
description: "Your application is not only your code: it's hundreds of pieces written by others, and you trust them because everyone uses them. That's exactly why an attacker would rather trap one piece. In 2024 a Linux compression library hid a back door added by a contributor trusted for two years; in 2025 a build tool used in more than 23,000 projects was changed overnight and printed their secret keys into the logs. How the software supply chain gets trapped, why a version label is not a guarantee, and what to pin, list and limit."
summary: "A back door in a Linux library caught by half a second, a build tool used by 23,000 projects that started leaking secrets overnight, a self-replicating worm in npm. Why trusted pieces get trapped, and how pinning, an inventory and fewer secrets limit the damage."
mastodon: |-
  Ordinary Attacks, episode 33: your application is mostly code written by others. In 2024 a back door in the xz library was caught because SSH logins took half a second too long. In 2025 a GitHub Action used by 23,000 repositories started printing secrets into the logs. A version label can be moved, a fingerprint can't.

  #Cybersecurity #SupplyChain #OpenSource #DevSecOps
---

{{< badge >}}Tech teams{{< /badge >}}

*Episode 33 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Your application is not only your code. It's **hundreds of pieces written by others**: libraries, libraries of libraries, build tools, automatic updates. Nobody reads them all. You trust them because everyone uses them.

That's exactly why an attacker would rather **trap one piece** than attack you directly: trap it once, and it reaches thousands of companies, through the front door, signed and up to date.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-33-la-chaine/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 33: when the trusted tool is booby-trapped" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 92 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **SolarWinds, 2020.** Attackers slipped malicious code into updates of Orion, a network monitoring product. The company said that up to about 18,000 customers had installed the trapped update; the US government issued an [emergency directive](https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise) asking agencies to disconnect it.
- **xz Utils, 2024.** A compression library present in many Linux systems hid a [back door](https://www.openwall.com/lists/oss-security/2024/03/29/4) in versions 5.6.0 and 5.6.1, added by a contributor who had built trust over about two years. An engineer [noticed it](https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know) because his SSH logins took about **half a second too long**. It was caught before reaching most stable distributions.
- **tj-actions/changed-files, 2025.** A GitHub Action used in [more than 23,000 repositories](https://unit42.paloaltonetworks.com/github-actions-supply-chain-attack/) had its version tags moved to malicious code that **printed CI secrets into the logs**, visible to anyone on public projects. [CISA](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066) told users to rotate their secrets.
- **Shai-Hulud, 2025.** A self-replicating worm spread through the npm package registry, stealing developers' tokens and using them to publish trapped versions of their other packages. [CISA counted](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) more than 500 compromised packages.

## How it works, without jargon

Most projects say: *give me version 1 of this tool*. That's a **label**. And a label can be **moved**.

```mermaid
flowchart LR
  P[Your project asks for tool@v1] --> L[Label v1]
  L -- yesterday --> G[Code you checked]
  L -. tonight, moved .-> B[Trapped code]
  X[Your project pins tool@3f9c2e1] --> G
```

Overnight, version 1 points to different code, and nobody changed a line on your side. Your next build runs it, with **every secret the build has access to**: cloud keys, publishing tokens, signing keys.

Pin the **exact fingerprint** of the code instead (a commit hash, a package checksum), and a moved label changes nothing until someone on your side decides to update.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Pinning**: reference third-party GitHub Actions by full commit SHA, not by tag; use lock files with integrity hashes (`package-lock.json`, `poetry.lock`, `go.sum`) and install in CI with the locked mode; pin base images by digest.
- **Cooldown**: let new releases age a few days before automated adoption (most malicious versions are detected within hours or days); Dependabot and Renovate support minimum release age.
- **Least privilege in CI**: default `GITHUB_TOKEN` to read-only; scope secrets per environment and per job; prefer short-lived OIDC federation to long-lived cloud keys; never expose secrets to workflows triggered by forks.
- **Inventory**: generate an SBOM per build (CycloneDX or SPDX) and keep it searchable, so "are we affected by X?" is a query, not a week of grep.
- **Provenance**: verify signatures and build provenance where available (Sigstore, SLSA attestations, npm provenance).
- **Publishing side**: 2FA or trusted publishing for your own packages; protected tags and branches; alert on tag rewrites.
- **Egress**: restrict outbound network from build runners so a trapped step can't easily send secrets out.
</details>

## Why it works

- **Trust is transitive.** You trust a library, which trusts twenty others.
- **Nobody reads updates.** Automatic upgrades bring new code every day.
- **Builds hold the keys.** CI pipelines often have more access than any developer.
- **Maintainers are overloaded.** A helpful newcomer is welcome, and patient attackers know it.
- **Labels feel stable.** "v1" sounds like a fixed thing. It isn't.

## The signs

- A dependency that **changes owner** or maintainers suddenly.
- A release with **no matching change** in the public source code.
- A build that becomes **slower** or makes **unexpected network calls**.
- **Secrets appearing in logs**, or tokens used from unknown places.
- A tool's version tag that now points to a **different commit**.

## What to do

**For you**
1. Install apps and updates from the **official store** only.
2. **Remove** apps and browser extensions you no longer use.
3. Keep automatic updates on: most supply chain fixes arrive that way too.

**For your team or company**
1. Keep a **list of what your software is made of**, so you can answer "are we affected?" in an hour.
2. Know **who maintains** the critical pieces, and support them if you depend on them.
3. Ask suppliers the same question about their own software ([episode 20](/your-weakest-link-is-at-your-supplier/)).

**For the platform**
1. **Pin by fingerprint** (commit hash, lock file with integrity), and wait a few days before adopting brand new releases.
2. Give build tools the **fewest secrets possible**, short-lived, scoped per job.
3. Generate an **SBOM** per build and alert on tag rewrites in what you depend on.

## If it already happened

- **Find where the piece runs**: which repositories, builds, servers, which versions.
- **Rotate every secret** the affected builds could see, starting with cloud and publishing keys.
- **Delete exposed logs** and check whether the leaked tokens were used.
- **Pin a known good version** and rebuild from clean runners.
- Tell your customers what you know, and what you don't yet.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), **season 2, the build chain**, takes place at a software company: **1. In the open**, **2. Highest version wins** and **3. The missing question**. In the community store, several case files are inspired by real incidents: **Case file 01: the trusted script**, **Case file 06: half a second too long**, **Case file 19: the tag that moved**, **Case file 29: the signed update** and **Case file 42: the hidden copy**.

{{< alert "circle-info" >}}
**Takeaway**

- Trust the tools, but know which ones.
- A version label can move. A fingerprint can't.
- The fewer secrets your build holds, the less a trapped piece can take.
{{< /alert >}}

*Next episode, Saturday: the new colleague who doesn't exist.*

## Sources

- CISA, [Emergency Directive 21-01: Mitigate SolarWinds Orion Code Compromise](https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise) (December 2020)
- Andres Freund, [backdoor in upstream xz/liblzma leading to ssh server compromise](https://www.openwall.com/lists/oss-security/2024/03/29/4), oss-security (March 2024)
- Akamai, [XZ Utils Backdoor: Everything You Need to Know](https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know) (2024)
- CISA, [Supply Chain Compromise of Third-Party GitHub Action, CVE-2025-30066](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066) (March 2025)
- Unit 42, [GitHub Actions Supply Chain Attack](https://unit42.paloaltonetworks.com/github-actions-supply-chain-attack/) (2025)
- CISA, [Widespread Supply Chain Compromise Impacting npm Ecosystem](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) (September 2025)
