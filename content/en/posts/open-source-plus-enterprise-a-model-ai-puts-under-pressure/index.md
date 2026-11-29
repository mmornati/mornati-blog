---
title: "Open source + Enterprise: a business model AI puts under pressure"
categories:
- ai-coding-agents
tags:
- ai
- open-source
- licensing
- business-model
- self-hosting
- software-engineering
date: '2026-12-04T06:00:00.000000+00:00'
draft: false
slug: open-source-plus-enterprise-a-model-ai-puts-under-pressure
translationKey: open-source-plus-enterprise-a-model-ai-puts-under-pressure
cover: cover.jpg
showHero: true
description: Many open source projects live on a free edition and a paid edition that adds a few features. As SaaS, you pay for operations and the model holds. Self-hosted, a coding agent can now write the missing feature in an afternoon. A tour of the 2025 and 2026 examples, what the licences really allow, and who is most at risk.
summary: A free edition under an open licence, a paid Enterprise edition with SSO, audit logs and the admin console. This model pays the bills for many open source vendors. What happens to it when a coding agent can write the missing feature? Recent examples (Tailwind, Cal.com, MinIO, chardet), a reading of the licences, and why I worry more about the vendors than about open source.
keyfigure: 'Tailwind: about 80% less revenue, 75 million downloads a month'
---

You install an open source tool on your server. It does what you want, except for one thing: login with the company account, or the audit log, or fine-grained roles. The feature exists, but in the Enterprise edition. Two years ago you had two choices: pay, or go without. Today there is a third one, and it takes an afternoon: ask a coding agent to write what is missing.

This post is a reflection, not a tutorial. I wonder what happens to the "one free version, one paid version with a few more features" business model when writing those features costs almost nothing. I looked for examples and reread the licences. One warning up front: there are many opinions on this topic and very few numbers.

## 1. The model in two minutes

It is called **open core**. The vendor publishes the core of the product under an open licence. It then sells one of these two things, often both:

- **a hosted service** (SaaS): the vendor runs the product for you;
- **a self-hosted Enterprise edition**: you run it yourself, with a licence key that unlocks features.

What sits behind the paywall looks the same from one product to the next: SSO (SAML, SCIM), audit logs, fine-grained permissions, an admin console, high availability. Paid SSO is common enough to have a nickname, the "SSO tax", and [a site that lists the vendors doing it](https://sso.tax/). Grafana and Metabase, for example, keep SAML for their paid plans.

## 2. As SaaS, the model holds

When you pay for a hosted service, you are not paying for code. You are paying for servers, backups, upgrades, and someone who gets up at night when it goes down. A coding agent does none of that for you. So this model looks solid to me, as long as the price stays in line with the cost of running it.

It is not safe from everything. In February 2026, software stocks fell sharply on the idea that companies would build their tools in-house with AI. Other analysts, [SaaStr for example](https://www.saastr.com/the-2026-saas-crash-its-not-what-you-think), mostly see slowing growth and budgets redirected to AI. I am not settling that debate. I only note that "build or buy" is being asked again everywhere.

## 3. Self-hosted, the maths has changed

The case I care about is the other one: I host the tool myself, and the vendor sells me a key to unlock a feature.

This model rested on a simple calculation. Writing SSO or an audit log yourself took weeks from a developer who knew the project. The licence cost less. With a coding agent, the first half of that calculation has changed: the agent reads the project's code, works out where to plug the feature in, and writes it.

I found no figures showing a drop in Enterprise edition sales. What I found is people trying:

- In July 2026, [Magnus Hedemark](https://magnus919.com/2026/07/vibe-coding-open-core-out-of-its-lockbox-i-use-the-source/) analysed Meetily, an MIT-licensed meeting assistant with a paid Pro tier. He had an agent write a PDF export in one pass: 611 lines of Rust across 7 files. He says the module does not compile as is yet and would need testing. He also rates SSO, multi-user and audit as "high" or "very high" effort himself.
- In October 2026, [Ed Huang, CTO of PingCAP](https://www.pingcap.com/blog/open-source-agents-write-code/), wrote that a nicer dashboard has become trivial for an agent, and that peripheral features no longer keep customers locked in. He adds that companies increasingly keep their changes in private forks and send nothing back to the project.

These are two accounts, not a measured trend. But they describe well what anyone can try at home.

## 4. Fork, patch, or a module on the side

There are three ways to fill a gap, and they do not cost the same over time.

**The fork.** You copy the project and change its code. It is the most powerful option and the most expensive: at every new release, you have to carry your changes over. There is even a GitHub organisation, [withsso](https://github.com/withsso), that maintains forks of projects with SSO added.

**The patch.** You keep the official project and apply a few changes on top at every upgrade. Lighter, but it breaks as soon as the surrounding code moves.

**The module on the side.** You do not touch the project. You add something around it: a plugin if the project has an extension system, a small service that reads its database or its API, or a proxy placed in front. For SSO this is an old practice: you put an authentication proxy in front of the application, and the application receives a user who is already identified. An export, a report, an alert, a user sync: all of these can live outside the project.

This third way is the one AI really opens up. A separate module is small, has a clear boundary, and survives upgrades better. It is exactly the kind of work an agent does well. I have to be honest: I found no published, documented example of this approach. That makes sense, since the people doing it have no reason to say so.

## 5. What the licences say

"Am I allowed to?" The answer depends on exactly what you do. I am not a lawyer, and what follows is my reading of the texts.

| Family | Examples | Writing your own feature | Unlocking or copying the paid code |
|---|---|---|---|
| Permissive core + proprietary `ee/` folder | GitLab (MIT + EE licence), Langfuse | Allowed | Not allowed without a subscription |
| Copyleft core + `ee/` | Documenso, Docmost, Cal.com until 2026 | Allowed, with the AGPL obligations | Not allowed without a subscription |
| Source-available | Elastic License 2.0, n8n, Open WebUI | Allowed for internal use, within the licence limits | Not allowed, sometimes explicitly |

A few useful details:

- **Writing is not unlocking.** In many projects, the paid code is visible in the repository, in an `ee/` folder. Reading it is easy, using it is not. [GitLab's EE licence](https://gitlab.com/gitlab-org/gitlab/-/raw/master/ee/LICENSE) lets you copy and modify that code for development and testing, but production use needs a valid subscription, and that also applies to your own changes to that code. Rewriting the feature from scratch in the MIT core is a different thing.
- **The Elastic License 2.0** sets [three limits](https://www.elastic.co/licensing/elastic-license): do not offer the software to third parties as a hosted service, do not circumvent the licence key, do not remove the licence notices. The second one is aimed squarely at "I just disable the check".
- **The AGPL** lets you modify and run your version without distributing it (section 2). But if users connect to it over a network, [section 13](https://www.gnu.org/licenses/agpl-3.0.html) requires you to offer them the source code of your modified version. What that means when those users are only your colleagues is not something everyone agrees on.
- **n8n** [allows internal use](https://docs.n8n.io/n8n-community-license/sustainable-use-license) under its Sustainable Use License, and puts files with `.ee.` in their name under a separate Enterprise licence.

And then there is the grey area. In March 2026, the maintainer of [chardet](https://simonwillison.net/2026/Mar/5/chardet), a Python library, published a version 7 rewritten with the help of an AI and moved it from the LGPL to the MIT licence. The original author disputed his right to do so. The Free Software Foundation replied that a model which has ingested the original code does not produce a clean rewrite. No court has ruled. So "the AI wrote it" is not a legal answer.

## 6. What AI does not replace

Before concluding that paid editions are dead, look at what you really buy with them.

- **Maintenance.** Writing the feature costs an afternoon. Keeping it working at every project upgrade, for years, costs much more.
- **Security.** Authentication and permissions are precisely where a mistake is expensive. In a July 2026 article, [Thoughtworks](https://www.thoughtworks.com/insights/blog/open-source/zero-cost-fallacy-open-source-agentic-era) points out that reimplementing has a cost in time, money and security, and that some code, such as cryptography, cannot be reliably rewritten.
- **Compliance.** A certification is not something you add with a patch.
- **Responsibility.** That is the word Ed Huang keeps: a contract, a service commitment, someone who answers when it breaks. A large company is buying someone to call.

For a bank, these four points are enough to keep paying. For a small team or an individual hosting their own tools, they weigh much less. So the model wears out from the bottom of the market first.

## 7. The real loser: the "open source + Enterprise" vendor

This is my main worry. The ones most at risk are neither the users nor open source in general. They are the companies whose revenue rests on this model.

The best documented example sits next to my topic. In January 2026, [Tailwind Labs](https://www.devclass.com/ai-ml/2026/01/08/tailwind-labs-lays-off-75-percent-of-its-engineers-thanks-to-brutal-impact-of-ai/4079571) laid off three of its four engineers. Its founder speaks of about 80% less revenue and documentation traffic down about 40% since early 2023, while the framework reaches about 75 million downloads a month. Assistants write Tailwind without anyone visiting the site, and the site was what sold the paid products. Here AI rewrote nothing: it cut the path between the free project and the paid offer.

On the economists' side, [a January 2026 paper](https://arxiv.org/abs/2601.15494) models the same mechanism: when users go through an agent, maintainers lose the direct contact that paid them, and fewer projects get published. It is a theoretical model, not a measurement.

How are vendors reacting? Several have moved away from open source over the last two years:

- **Cal.com** closed its production code in April 2026 and left a community version, Cal.diy, under MIT. The [stated reason](https://cal.com/blog/cal-com-goes-closed-source-why) is security: AI can now look for flaws in public code. [Discourse replied](https://blog.discourse.org/2026/04/discourse-is-not-going-closed-source) that it was a business decision presented as a security decision.
- **MinIO** removed the admin console from its community edition in 2025, then [stopped publishing Docker images](https://linuxiac.com/minio-steering-users-toward-paid-subscriptions/), steering users to its paid offer.
- **Open WebUI** added a [branding clause](https://docs.openwebui.com/license/) in 2025: above a certain number of users, removing the logo requires an Enterprise licence.
- **NocoDB** reportedly moved from the AGPL to a "fair-code" licence in January 2026 (I only have a secondary source for this one).

The cause needs care. Only one of these vendors, Cal.com, mentions AI, and not to protect its sales. The previous big wave (Elastic, Redis, HashiCorp) was aimed at cloud providers reselling those projects as hosted services. So I cannot write "they are leaving open source because of AI". I can write that the reflex to close already exists, and that AI gives them one more reason.

That reflex has a price, and we have already seen it. When Elasticsearch, Redis and Terraform changed licence, forks were born: OpenSearch, Valkey, OpenTofu. Part of the community left with them. Elastic [added the AGPL back in 2024](https://www.infoworld.com/article/3499400/elastics-return-to-open-source.html), Redis [in 2025](https://www.theregister.com/2025/05/01/redis_returns_to_open_source/). They came back.

So the vendor is caught from both sides. If it stays open, its paid features become easy to redo. If it closes, it invites someone to take the last open version and carry on without it. And with a coding agent, keeping a fork alive takes fewer people than before.

## 8. Open source itself can carry on

This is the part that reassures me. The AI that weakens the vendor is also the one that makes open source cheaper to produce.

Recoding a whole project used to be a team effort over several years. Developers now do it with an agent, often without saying so. Nothing stops them from publishing the result under a fully open licence, with no paid edition to protect. If a project closes or empties its free version, the alternative can arrive within months, carried by two or three people.

Two caveats, so I do not oversell it. The first is legal: the chardet case shows that an AI rewrite of code you have in front of you does not necessarily erase the original licence. The second is human: writing a project is fast, maintaining it for ten years still takes people, and those people have to live on something. If "open source + Enterprise" stops paying, another model will have to be found.

## 9. Limits of this reflection

- **No sales figures.** Everything I found on the erosion of Enterprise editions is opinion or personal account. The only solid number, Tailwind, is about a different mechanism.
- **Often secondary sources.** I read the licence texts quoted here and Cal.com's announcement, but several facts (MinIO, NocoDB, Open WebUI) come from the trade press.
- **I am not a lawyer.** The licence section is a reading, not advice. Licences change: reread the `LICENSE` file of the project you care about.
- **An essay I could not read.** An often-cited article on this topic describes an agent rebuilding paid features in two hours. The site did not let me read it, so I do not rely on it.

## 10. Wrapping up

I am of two minds. I worry about the companies that built their revenue on a free edition and a paid edition that adds features. What they were selling was code that was hard to write, and that code is becoming easy to write. What is left for them to sell is what an agent does not produce: operations, guarantees, responsibility. Some will manage. Others will close their code, and find that it no longer protects them as much as it used to.

For open source itself, I am fairly confident. It never depended on a single business model, and it has never been this cheap to produce. What would worry me more is that we get used to free versions that are emptier and emptier, telling ourselves the agent will fill in the rest.

And you: have you already had an agent write a feature the vendor was selling? I am curious how it went at the first upgrade.
