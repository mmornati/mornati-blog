---
title: "Ordinary Attacks, Episode 35: Other People's Scripts"
categories:
- security
tags:
- security
- web
- supply-chain
- browser-extensions
- ordinary-attacks
date: '2027-02-22T08:00:00+01:00'
draft: false
slug: other-peoples-scripts
translationKey: ordinary-attacks-35
series:
- Ordinary Attacks
series_order: 35
cover: cover.jpg
showHero: true
description: "You type your card number on a payment page that looks like the company's own. But it loads dozens of scripts from other companies, and each one runs with the same powers as the page. In 2018 a few lines added to an airline's payment page copied customers' cards for about two weeks (a 20-million-pound fine); in 2024 a free script loaded by more than 100,000 websites changed owner and started redirecting visitors; at Christmas 2024 dozens of browser extensions were hijacked overnight. Why borrowed code is risky, and how to invite only the guests you know."
summary: "A payment page that loads dozens of other companies' scripts, a free script service bought and booby-trapped, browser extensions hijacked at Christmas. Why code fetched from elsewhere can change at any time, and the list, hosting, fingerprint and policy that keep it under control."
mastodon: |-
  Ordinary Attacks, episode 35: a payment page can load dozens of scripts from other companies, each with the same powers as the page. In 2024 a free script used by more than 100,000 websites changed owner and started redirecting visitors. Borrowed code is fetched again on every visit, so it can change without you touching anything.

  #Cybersecurity #WebDev #JavaScript #SupplyChain
---

{{< badge >}}At work{{< /badge >}}

*Episode 35 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

You type your card number on a payment page. It looks like the company's own page, with its logo and its padlock.

But behind the scenes, that page loads **dozens of scripts from other companies**: statistics, chat, advertising, fonts, A/B testing. Nobody at the company wrote them, and few people know the full list.

And each one runs **with the same powers as the page**. It can read what you type.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-35-les-scripts/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 35: other people's scripts" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 90 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **British Airways, 2018.** Attackers modified a script used by the airline's website and app, so that payment details typed by customers were also sent to a server they controlled, for about two weeks. The UK data protection authority [fined British Airways 20 million pounds](https://techcrunch.com/2020/10/16/uks-ico-downgrades-british-airways-data-breach-fine-to-20m-after-originally-setting-it-at-184m/) in 2020; it counted 429,612 customers and staff affected.
- **polyfill.io, 2024.** A free service that served a widely used compatibility script was bought by a new owner. In June 2024, researchers found it was [serving modified code](https://www.bleepingcomputer.com/news/security/polyfillio-javascript-supply-chain-attack-impacts-over-100K-sites/) that redirected some mobile visitors to scam and betting sites. More than 100,000 websites were loading it.
- **Browser extensions, Christmas 2024.** A phishing email posing as the Chrome Web Store tricked extension developers into granting access to their accounts. The security company Cyberhaven [described](https://www.cyberhaven.com/engineering-blog/cyberhavens-preliminary-analysis-of-the-recent-malicious-chrome-extension) how a trapped version of its extension was pushed to users on December 25; researchers then found [dozens of other extensions](https://www.techtarget.com/searchsecurity/news/366617636/Dozens-of-Chrome-extensions-hacked-in-threat-campaign) hit by the same campaign.

## How it works, without jargon

A script loaded from elsewhere is **not a copy**. It's **fetched again on every visit**, from someone else's server.

```mermaid
flowchart LR
  V[Visitor opens your payment page] --> P[Your page]
  P -- every visit --> T[Script on someone else's server]
  T -. changed tonight .-> X[Same script, now copying what's typed]
  X --> P
```

So whoever controls that server, the supplier, a new owner, or an attacker who got in, **can change it at any time, for everyone**, without touching your site. Your code review never sees it, because it isn't in your code.

The same goes for **browser extensions**: they can read the pages you visit, and they update themselves. A hijacked developer account means an update pushed to every user overnight.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Inventory**: list every third-party script on sensitive pages (login, payment, account), with an owner and a reason; tag managers count, and so does what they load.
- **Self-host** the scripts you can, pinned to a reviewed version; for those that must stay external, use **Subresource Integrity** (`integrity` attribute with a hash) so a changed file is refused.
- **Content Security Policy**: restrict `script-src` and `connect-src` to known origins on payment pages; use report-only mode first and collect violations. PCI DSS v4.0 (requirements 6.4.3 and 11.6.1) now asks for an inventory, authorisation and change detection of payment page scripts.
- **Isolate payment**: use the payment provider's hosted fields or hosted page, so card data never touches a page with your marketing scripts.
- **Monitoring**: watch for changes in the scripts served to real browsers (not just your repository), and for new outbound destinations.
- **Extensions**: in a company, manage browser extensions by allowlist through policy; review their permissions; for your own extensions, protect developer accounts with phishing-resistant MFA and watch for unexpected releases.
- **Domains**: when a third-party service changes owner or shuts down, remove it; retired domains get bought.
</details>

## Why it works

- **Scripts are easy to add.** One line, often added by marketing, not by developers.
- **Nobody owns the list.** Third-party scripts pile up over years.
- **They change without notice.** The file on their server isn't in your repository.
- **Extensions update themselves.** Users rarely check what changed.
- **Free services change hands.** A new owner gets all the sites that load them.

## The signs

- A payment or login page loading scripts from **many different domains**.
- Scripts **nobody can explain**, or from a service that changed owner.
- New **outbound connections** from your pages to unknown domains.
- An extension asking for **new permissions**, or changing name or behaviour after an update.
- Customer complaints about **fraud after buying** on your site.

## What to do

**For you**
1. Keep **few browser extensions**, from known publishers, and remove the ones you don't use.
2. Pay with a **virtual card** or your bank's app when you can; check your statements.
3. If an extension suddenly changes or asks for more permissions, **remove it**.

**For your team or company**
1. **List the outside scripts** on your important pages, with an owner and a reason.
2. **Remove** the ones nobody uses; marketing tools included.
3. Let only an **allowlist of extensions** run on work browsers.

**If you're technical**
1. **Host the scripts** you need yourself, or lock them with a fingerprint (Subresource Integrity).
2. **Limit what a page may load** and where it may send data (Content Security Policy).
3. Use the payment provider's **hosted fields**, so card data never meets your marketing scripts.

## If it already happened

- **Remove or replace** the script at once, and purge caches and CDNs.
- **Find the window**: since when was the modified version served, and on which pages.
- **Warn the payment provider** and the banks, so they can watch or reissue cards.
- **Notify** the data protection authority within 72 hours and the people concerned.
- Then review how scripts get on your pages, and who approves them.

## Live it in BREACH

In [BREACH](https://breach.insertnocoin.eu/), the community store has three case files on this: **Case file 34: the stowaway** (inspired by the airline: *1. The stowaway*, *2. The cargo account*), **Case file 16: somebody else's script** (inspired by the free script service: *1. Somebody else's script*, *2. The diverted visitors*, *3. Load only what you checked*) and **Case file 46: the Christmas extension** (*1. The store's notice*, *2. Version 3.10.4*).

{{< alert "circle-info" >}}
**Takeaway**

- Every script on your page is a guest with the keys.
- Invite only those you know, and lock their version.
- Your browser extensions are guests too.
{{< /alert >}}

*Next episode, Wednesday: after the leak, who to tell and how fast.*

{{< hunt n=5 >}}

## Sources

- TechCrunch, [UK's ICO downgrades British Airways data breach fine to £20M](https://techcrunch.com/2020/10/16/uks-ico-downgrades-british-airways-data-breach-fine-to-20m-after-originally-setting-it-at-184m/) (October 2020)
- BleepingComputer, [Polyfill.io JavaScript supply chain attack impacts over 100K sites](https://www.bleepingcomputer.com/news/security/polyfillio-javascript-supply-chain-attack-impacts-over-100K-sites/) (June 2024)
- Cyberhaven, [Cyberhaven's preliminary analysis of the recent malicious Chrome extension](https://www.cyberhaven.com/engineering-blog/cyberhavens-preliminary-analysis-of-the-recent-malicious-chrome-extension) (December 2024)
- TechTarget, [Dozens of Chrome extensions hacked in threat campaign](https://www.techtarget.com/searchsecurity/news/366617636/Dozens-of-Chrome-extensions-hacked-in-threat-campaign) (January 2025)
