---
title: 'Ordinary Attacks, Episode 0: Most Breaches Need No Genius'
categories:
- security
tags:
- security
- cybersecurity
- social-engineering
- phishing
- awareness
- breach
- ordinary-attacks
date: '2026-12-14T08:00:00+01:00'
draft: false
slug: ordinary-attacks-security-explained-for-everyone
translationKey: ordinary-attacks-00
series:
- Ordinary Attacks
series_order: 0
cover: cover.jpg
showHero: true
description: 'Ordinary Attacks is a new series on this blog: one real security situation per episode, every two days, told for anyone who uses a computer at work or a phone at home. A phone call to the help desk, a text about a parcel, a key forgotten in a project, an AI assistant that reads hidden orders. What really happened, how it works without jargon, why it works on smart people, the signs, and what to do about it, on three levels. Each episode comes with a short narrated video in English, French and Italian.'
summary: 'BREACH shows real attacks from the inside, but it needs a terminal. This series tells the same stories without one. One ordinary situation per episode, every two days until the end of February, each with what really happened, how it works, the signs, three levels of things to do, and a short video. This is episode 0: why, and how it works.'
---

When I published [BREACH](/breach-a-new-hacking-game/), the most common message I got was not about a bug or a mission. It was some version of: *"I'm not technical, but I'd like to understand this. Can I play?"*

Honestly, not really. BREACH has a terminal, a network map and log files. It's built for people who want to type `nmap` and see what happens. But the stories behind its missions are not technical at all. An intern who wants to help. A text about a parcel. A video call with a boss who isn't the boss. A key forgotten in an old project. Anyone who works with a computer, or has a phone, has already been on the receiving end of one of them, or will be.

So this is a new series, for everyone else: **Ordinary Attacks**.

## The film version, and the real one

In films, a hacker types very fast in a dark room, green text scrolls down the screen, and a progress bar says *ACCESS GRANTED*. In real life it looks like this:

- In April 2025, someone called the IT help desk of **Marks & Spencer** pretending to be an employee, and got a password and the second factor reset. The ransomware that followed [cost the company around £300 million](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/). Days later, **Co-op** fell to the same phone trick and [confirmed that the data of all 6.5 million members had been copied](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records).
- In January 2026, an app built "without writing a line of code" [exposed 1.5 million API tokens](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys), because a key sat in the page with no rules behind it.
- In 2024, an employee of the engineering firm **Arup** [sent about $25 million](https://www.scworld.com/news/deepfake-video-conference-convinces-employee-to-send-25m-to-scammers) after a video call where the CFO and several colleagues were all fakes.

No genius, no zero-day. A phone, a message, a mistake, and someone who looked where nobody else did. The numbers say the same thing. Verizon's [2026 Data Breach Investigations Report](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds) finds a person involved (a click, a call, an error) in **62% of breaches**. ENISA puts phishing at around [60% of initial intrusions in Europe](https://www.enisa.europa.eu/news/etl-2025-eu-consistently-targeted-by-diverse-yet-convergent-threat-groups). That's why the series is called *ordinary*: most attacks are. And the good news is that most of the defence is ordinary too.

## The video version

Every episode comes with a short video (60 to 90 seconds) that sums it up, for when you don't have time to read, or want to send it to someone who never will. Here is the one for this episode:

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-00-manifeste/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 0" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*Press Play (sound on, subtitles are already there). The voice is synthetic, and the video is not a video file: every frame is drawn in JavaScript ([how it's made](/canvas-videos-with-voice-over-in-javascript/)). English, French and Italian are in the control bar.*

## How each episode works

Every episode follows the same structure, so you always know where to look:

1. **The scene.** A situation you might live tomorrow, at work or at home. If you recognise it, the episode is for you.
2. **What really happened.** One real incident, sometimes two, with dates, numbers and sources.
3. **How it works, without jargon.** A diagram and a comparison from everyday life. The technical details are in a box you can open if you want them, and skip if you don't.
4. **Why it works.** This is the part I care about most. These attacks don't work on careless people: they work on helpful, busy, polite people, which is all of us. Urgency, authority, the wish to help, "it's not my job to check": that's what an attacker uses.
5. **The signs.** A short list of things that should make you stop for ten seconds.
6. **What to do, on three levels.** What *you* can do tonight. What to ask of *your team or company*. And, *if you're technical*, the rule, the setting or the check that closes the door. Three things at most per level.
7. **If it already happened.** The reflexes for the first ten minutes, who to call, and what not to do.
8. **Live it in BREACH.** The mission of the game that tells the same story from the inside, for the curious.
9. **The takeaway.** Three lines, written to be pasted in a team chat.

Each episode also says who it is for: **Everyone**, **At work** or **Tech teams**. Most are for everyone or for anyone at work. A few go deeper for the people who build and run systems.

## What's coming

Thirty-seven episodes, one every two days at 8 a.m. (Paris time), from Wednesday 16 December until the end of February. They mix six themes, so you don't get nine episodes on phishing in a row:

- **People, the way in.** The fake IT technician on the phone, the "your password has expired" text, two-factor authentication that isn't magic, the deepfake of the boss, the invoice with a new bank account, the fake "I'm not a robot" box, the QR code on the parking meter, the door held open out of politeness, the new colleague who doesn't exist.
- **Passwords and accounts.** One password, a thousand doors. The password stolen four years ago. How a website should store yours. One email address per site.
- **At home.** Who is connected to your router, the living-room camera, grandma's phone, the Wi-Fi at the station café, and the question nobody wants to ask: does someone know where I am?
- **AI at work.** What we paste into AI assistants, the chatbot that promises anything, hidden orders that an AI reads and follows, the agent with too many rights, the stolen API key and its bill, and why "it works" is not "it's safe".
- **Company systems.** The secret forgotten in a project's history, the patch never applied, the cloud cupboard left open, the old door nobody closed, the supplier who is your weakest link, the software supply chain, other people's scripts on your pages.
- **The day it happens.** Monday, 6:12 a.m., ransomware. The backup that was empty. The outage with no attacker. The alert nobody read. Who to tell after a leak, and how fast. And a last episode to close the loop.

The first one, on Wednesday, is the phone call to the help desk.

## The rules I follow

A few rules, the same as in the game:

- **No recipe.** I explain the *kind* of problem and how it plays out, never a step-by-step that would work as is against a real system.
- **No fear for its own sake.** Every problem comes with what to do about it, and it has to be doable by a normal person on a normal day.
- **No blaming the victim.** The employee who clicked, the help desk agent who reset the password, the grandmother who answered: the episode explains why the trap was well made, not why they were stupid.
- **Sources for every number.** Dates are precise, links go to the primary source whenever there is one.

## Live it in BREACH

If you want to see these stories from the attacker's chair (always under contract) and then from the defender's, [BREACH](https://breach-game.github.io/breach/) is free, runs in the browser on a computer, and needs no account. Mission 0, *The mandate*, takes five minutes and explains the most important rule of all: without written permission, even "just looking" is a crime. And if you're not technical at all, start with season 10, *The house*: it's played in a family home, with a "to do at home" card at the end of each debrief.

{{< alert "circle-info" >}}
**Takeaway**

- Most attacks are ordinary: a call, a message, a forgotten key. Not a genius in a dark room.
- They work on helpful, busy, polite people. That's everyone, so it's nobody's shame.
- Most defence is ordinary too. One episode every two days, starting Wednesday.
{{< /alert >}}

## Sources

- Verizon, [2026 Data Breach Investigations Report](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)
- ENISA, [Threat Landscape 2025](https://www.enisa.europa.eu/news/etl-2025-eu-consistently-targeted-by-diverse-yet-convergent-threat-groups)
- Infosecurity Magazine, [M&S puts the cost of the cyber attack at £300m](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/)
- TechCrunch, [Co-op confirms hackers stole all 6.5 million customer records](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records)
- SC World, [Deepfake video conference convinces employee to send $25M to scammers](https://www.scworld.com/news/deepfake-video-conference-convinces-employee-to-send-25m-to-scammers)
- Wiz, [Exposed Moltbook database reveals millions of API keys](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys)
