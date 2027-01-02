---
title: "SRE, or why IT practices changed"
url: https://blog.mornati.net/sre-or-why-it-practices-changed/
author: Marco Mornati
date: 2021-12-30
language: en
description: "From siloed Dev and SysAdmin teams to DevOps and SRE — a personal journey through IT's evolving practices, explaining why we keep reinventing how we build and run software."
tags: ["software-development","devops","software-engineering"]
translations:
  it: https://blog.mornati.net/it/sre-ovvero-perche-le-pratiche-it-sono-cambiate.md
  fr: https://blog.mornati.net/fr/sre-ou-pourquoi-les-pratiques-it-ont-change.md
---

# SRE, or why IT practices changed

I'm an **old geek** and I used to say this to my team all the time; not because I love being old, but because I think it helps me today understand why we are proposing some new methodologies or technologies. History helps us prevent past problems — the same applies to IT experience.

Today we are talking about SRE (Site Reliability Engineering) in many companies, and it's happening several years after the US adopted the same practice. But we're not always applying it with foundational knowledge (what problem are we solving with this?) and we create job titles because the "new generations" want this.

I'll try to give some examples here from my career to explain why we are introducing SRE (or DevOps before). If you are just looking for a complete guide to SRE I suggest you read one of [these ebooks](https://sre.google/books/). I read this one:

![Page of the book Site Reliability Engineering, How Google Runs Production Systems (O'Reilly)](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860139/blog/blog/sre-or-why-it-practices-changed/00-bkkoysyBX.png.png)

and it's a very interesting read.

But, let's get back to my history.

## In the beginning we had Dev and SysAdmin

When I started my IT career, the real one, with a salary I mean, it was 17 years ago 😱😱. I was a simple developer. My job was to write a piece of code, make it work, and that's it: someone else was in charge of **building the final binary**, and other teammates were in charge of deploying and running it in production.

**Silo IT**: you have the best experts in each domain, each one in charge of only one part of the IT environment: the dev, the CI engineer, the SysAdmin. What can go wrong?

Problems arise between the different roles. The developer team was configuring the dev laptop with a JVM which was not the one used for the build and in production (because it was a proprietary one, thanks to IBM 😠), the application server was not the same one, for the same reason and because the laptop resources were far from the production ones.

So sometimes the build was failing or not producing the same result (how many of you worked before Java annotations were invented? What about [XDoclet](https://xdoclet.sourceforge.net/xdoclet/index.html)?) and once in production, the software could have problems that the SysAdmin team was not able to fix. Because it wasn't the application server itself but maybe the application, maybe the build. How do you figure it out?

A classic example, which I met several times: after some days or weeks the application was failing or restarting, and usually it was related to the memory limit. So what could the SysAdmin team do?

* *First step*: add RAM. But this only makes the problem less frequent: every X days, the application still fails and wakes up the person on call.
* *Second step*: create a cronjob that restarts the application and "fixes" the problem. 🤩😎

I know some of you are smiling because today we would not think of this solution anymore (I hope so 😅), but how could the SysAdmin team fix something they didn't create? The application they were running was developed by the dev team (and built by the CI one).
So? **Monitoring**. The SysAdmin team installs tools to get data to try to understand and then forces the dev team to read the data and give them the solution. 🤯

## DevOps practice

Since things weren't working well, we introduced something different to remove this no-man's-land between each role.

> DevOps is a set of practices that combines software development (Dev) and IT operations (Ops). It aims to shorten the systems development life cycle and provide continuous delivery with high software quality.[1] DevOps is complementary with Agile software development; several DevOps aspects came from the Agile methodology.

*[Source](https://en.wikipedia.org/wiki/DevOps)*

We can define it differently: give more power to the developer team, bringing CI and systems closer to the code, and to the ones creating it.
But in my opinion, things didn't work as expected: DevOps went from practice to job title; it was then about automating system installation (Ansible, Puppet, ...) and we tried to find all sorts of definitions for something that wanted to be only a set of practices to fix the problem I described at the beginning.

Then it was time for Docker: cool, we can run on the dev laptop the same thing we will run in production and in the same way. No more *it was running on my laptop*. But moving to Docker without a real problem to fix produced completely crazy things.

> How can I save what changed within my Docker VM (😩)?
>
> It is not like VMWare.

But as Docker containers sometimes failed, and did not restart automatically, Kubernetes came to fix it. *The orchestrator to manage them all.*
We moved from a simple system and simple problem to something more complex without really knowing why (because for me K8s fixes another problem than the one I was describing).

## SRE to fix everything

Because DevOps failed (in some ways), we then introduced something from the US and Google, and if it is coming from Google it must surely work better 😅

> Site reliability engineering (SRE) is a set of principles and practices[1] that incorporates aspects of software engineering and applies them to infrastructure and operations problems.[2] The main goals are to create scalable and highly reliable software systems.[2] Site reliability engineering is closely related to DevOps, a set of practices that combine software development and IT operations, and SRE has also been described as a specific implementation of DevOps.[2][3]

 *[Source](https://en.wikipedia.org/wiki/Site_reliability_engineering)*

I think reading the description, we can all agree: it's almost the same thing DevOps wanted to do.

What is changing (a little bit) is how we look at our production application: the important thing is to have an application providing a service for our customers and respecting the defined SLAs; automate everything to be fast in case of problems; observe everything to be able to take actions.

An example: a cart API that should answer in less than 20ms and with an uptime of 99.9%. These are our SLAs. The next step is to track production values — easy with just NGINX access logs, BigQuery and Grafana. How many calls are not *2xx* and how many are outside the 20ms required?

FYI, Google provides a cool tool for this, [slo-generator](https://github.com/google/slo-generator). We use it on all our applications and the results are really impressive. (*December 2026: Google has since archived the project.*)

![Grafana dashboard of an SLO: availability between 0.997 and 1, burn rate and number of good and bad events, over 1 hour and 12 hours](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860140/blog/blog/sre-or-why-it-practices-changed/01-saFEbchup.png.png)

Any action taken around the application environment is there to respect your SLA and improve your contract.

Understanding that is **everything**: imagine you deploy a new pull request to production, and 20% of the HTTP calls then answer 400 or 500 (whatever, but not 2xx). The time this new version remains online reduces your uptime (impacting your **Error Budget**). How long will it take to fix it?

- Are you able to make a rollback?
- Are you able to fix the code and put a new version online?

So from this failure, we can take action around:

* The code quality, PR review process, non-regression testing...
* The CI efficiency: how long is the build? Which steps are automated? Is there any manual step?
* The CD efficiency: how is the application deployed? Is there any manual step? Does monitoring look for problems and roll back automatically?
* The production observability

The goal of DevOps and SRE is the **efficiency** of our IT. Time to market is important, automation is contributing to it but to be able to automate everything we need to observe our environments.

Dev and SysAdmin still exist, but the job has changed over the years. And changed because of the problems I tried to describe to you. There are IT people in charge of only one of the two groups, but each should have at least some visibility into the other part of the world.
Working in completely isolated silos can work, but most of the time, we're not fixing the root cause because nobody is paying attention to what's happening in the middle.
