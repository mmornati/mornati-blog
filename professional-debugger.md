---
title: "Professional debugger"
url: https://blog.mornati.net/professional-debugger/
author: Marco Mornati
date: 2021-10-02
language: en
description: "A personal reflection on growing from a developer to a \"debugger\" — how short consulting missions, teaching, and deep troubleshooting shaped my career."
tags: ["developer","debugging","coding","software-engineering"]
translations:
  it: https://blog.mornati.net/it/debugger-di-professione.md
  fr: https://blog.mornati.net/fr/debogueur-professionnel.md
---

# Professional debugger

Where did this passion come from, and when did it start? Sometimes I think about everything I've done in my career and what each step contributed to where I am today.

## Early years

In the first years of my career, when I was a "simple" developer coding and learning all day long, I started going out of my comfort zone. Coding with your team is "easy" (yeah, I know not always, but it is my story and I use the words I want 😂), but what about teaching others? What about going on short missions to help fix bugs? This is what I did and, trust me, it wasn't easy for the younger me.

My company at that time ([Bytecode](https://www.byte-code.com/), if someone is interested) was a Red Hat partner and, thanks to this, I started teaching "everything around Java"; mostly it was the JBoss training, but Red Hat has other trainings in the Java panorama. And with the training weeks, I even started consulting. You could sum up my job as "come and help us understand what we are unable to understand".
At that time I thought both activities were very stressful: you **can't be prepared for the unknown**, but today I know it was the best thing I could do to be stronger and to quickly enlarge my knowledge.

## The debugger

The missions were always about a week long with the same pattern:

* **The first morning**: a technical meeting to learn about the architecture, the code and the problem.
* **The first afternoon**: prepare the laptop with everything needed to debug the problem.
* Debug, test, check, ask... that was my week.
* **The last day**: a report about the solution, when found, or about a possible way to fix the bug by the company itself.

For sure, each time, a guy with 3-4 years of experience coming into a company full of veterans was frowned upon. And I felt the same. What do I have to teach these people? This is the project they are working on every day, in a framework they master and they have more experience than I have. Each time... everywhere in Europe.
What helped me was to think: "they're skilled for sure, but if they called someone from outside, it's because they couldn't find the issue themselves". So here we go...

In a few hours I needed to understand how they coded the project, how they configured the servers (clouds were only in the sky at that time 😂), how I could access everything, and to start to debug, run load tests, review code, ... A "3-4 years experience guy"!
I don't remember if I succeeded every time, but I'm sure most of the time I helped the company fix the problem or finding a possible solution. Each time, anyway, they were happy I could help them.
Each time I was happy too and surprised to see how I could go far in debugging things and finding the root cause. Each time it was a real pleasure.
As a developer, it's the same feeling as when you find the fix for something you've been looking at all day, but 10 times stronger. Because I was a developer needing to understand so much more than just a piece of code: I needed to understand networks, server and JVM configurations, databases, ... and everything related to applications developed and deployed by someone else.

## Today

Now my job is a bit different, but when the situation arises I'm still always helping debug things. Not with the same stress as before, but always with the same pleasure and always with a big smile on my face in the end.

I'm managing technical people, the new generation of developers: the "Cloud Developers"... and I'm not always able to make them love this part of the job. The code is cool for sure, the code is what we can see and what our "customers" are using... but if we can't make it work smoothly in production, or even just deploy it in production, everything we did becomes useless.

So, "younger developer", trust me: production isn't just a matter for System Administrators, especially today with everything managed by someone outside the company. In the same way you debug your code, checking "step by step" each variable value, you can debug your infrastructure. Find at which step a call can block; understand from which components an HTTP call is coming to your webserver; understand how the application server is managing it; the memory and CPU interaction; the database calls, ... there is a ton of things to know 😱😅🤩. Don't just look at your IDE... the world can be even better outside.

And when you will then come back to your IDE you will know. You will know how your code will work in production. You will know how to write better and faster code.

Trust me: the whole of IT is love and pleasure 😎
