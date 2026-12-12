---
title: "A PC doing too much: the same alert analysed three times by an AI, with a little more data each time"
categories:
- self-hosting
tags:
- self-hosting
- monitoring
- observability
- incident-response
- netflow
- home-network
- llm
- ai-agents
- claude
- privacy
date: '2026-12-13T18:00:00+01:00'
draft: false
slug: a-pc-doing-too-much-the-same-alert-analysed-three-times-by-an-ai
translationKey: pc-doing-too-much-three-ai-analyses
cover: cover.jpg
showHero: true
description: "A PC at home reaches hundreds of Internet addresses in a few minutes, and my monitoring labels it a network scan. By hand, it turned out to be a game and an ad-heavy website. The automatic AI analysis, meanwhile, said \"I don't know\", incident after incident. I replayed the same alert and gave it a little more to read each time: here is what each step brought, what it cost, and the \"gap\" it found, which was in fact my own rule."
summary: "Eleven automatic analyses in a row ended \"inconclusive\". With the alert's context, a written method and counts without addresses, the AI shows it is not a scan. With the device's name, it also says this is normal for that machine. In between: a modesty bug, a comparison made on the wrong device, and one question: how much should you tell it?"
---

One evening in December, my phone shows two notifications back to back. The first says a device at home has just downloaded several gigabytes. The second, `network_device_fanout`, says the same device reached more than 300 Internet addresses in a quarter of an hour. In my observability tool, that alert carries the MITRE label **T1046, Network Service Discovery**. In plain words: a network scan.

The device is one of the kids' PCs.

This post is about two investigations of the same alert. I did the first by hand with Claude Code, and it took ten minutes. The second is the automatic analysis my observability tool runs on every incident, with an LLM. It answered "I don't know" every time. I replayed it three times, giving it a little more to read on each pass, and that dial is what this post is about: **how much do you have to tell an AI before it becomes useful?**

{{< alert "circle-info" >}}
**The numbers and excerpts come from my real network.** I replaced the device's name with "one of the kids' PCs" and I quote no address. The AI did see the real name: that is one of the topics of this post.
{{< /alert >}}

## The alert: a PC that "scans" the Internet

Since [the traffic mirror](/who-is-really-using-my-fibre-mirroring-home-traffic-to-a-raspberry-pi/), every network flow in the house lands in my observability tool, in a stream called `netflow`. The `network_device_fanout` alert counts, every 15 minutes, how many distinct Internet addresses each device reached, and on how many ports. Above **300 addresses or 100 ports**, it fires. A normal device stays under 120 addresses and 20 ports.

The idea is simple: a device that suddenly talks to hundreds of machines looks like a scan, a worm, a proxy or a peer-to-peer client. Except it also looks like something else, and that is the whole story.

## The manual investigation: ads, not a scan

That evening, the numbers were:

* first **4.3 GB** received from Fastly, then **3.8 GB** from CloudFront an hour later: two game downloads;
* right after, **494 addresses** reached in a quarter of an hour, almost all over HTTPS, for only **17 MB**;
* an hour later, again: **393 addresses** for 9 MB, in bursts of 330 to 480 addresses in 5 minutes, with normal traffic in between.

A scan is mostly attempts that get no answer. Here, **433 of the 473 addresses had answered**, and most had exchanged more than 10 KB. These were real connections.

The question was who they were. A whois on the biggest peers returned Magnite, Criteo, PubMatic, Adform, Outbrain, Zeta Global, Amobee: **ad exchanges**. When you open a site loaded with ads, every page runs an auction, and every auction reaches dozens of ad networks in a few seconds. The PC was not attacking anyone. It was loading a site drowning in ads.

The lesson fits in one line: **the real signature of a scan is the addresses that never answer.** That evening there were 25. A real scan leaves hundreds.

## Meanwhile, the AI had already concluded: "I don't know"

My observability tool runs a root cause analysis (an RCA) on every new incident. An agent receives the incident, has the search tools (SQL, metrics, log patterns) and writes a report with a cause, a confidence and evidence. The model behind it is Claude Sonnet.

For that evening's incident, it ran for **38 seconds**, made **12 tool calls**, read about **89,000 tokens**, and concluded: **inconclusive, low confidence**.

That was no accident. The last eleven analyses, across every kind of alert, had concluded exactly the same. A twelfth had failed. They had never brought anything.

Looking closer, two reasons stood out:

* **It started from nothing.** The context it received named the incident, and that was all: not the alert's name, not the stream it queries, not its description.
* **Its path was built for applications.** Error logs, patterns, traces, metrics. Nothing like "list the peers, count the unanswered connections, compare with the previous days".

The most frustrating part is that the method was already written down. The alert's description says exactly what to look at. Nobody gave it to the agent to read.

## The dial: how much to tell it?

The easy answer would have been "give it everything". It already had access to everything, and that was useless: having the data is not enough, you have to know what to look for.

The other easy answer would have been "give it nothing", since `netflow` is the family's traffic. I actually started there: I turned off all data reads while I thought about it. My first manual rerun, with no data at all, unsurprisingly concluded that it could say nothing.

In between there is a dial, and I turned it one step at a time on the same alert. First, four changes to the agent that runs these analyses:

1. **Tell it what fired.** The alert's name, the stream it queries, its severity, its description, and the causes already recorded on earlier incidents of the same alert. It is also told to use the description as its plan.
2. **A playbook per alert type.** One Markdown file per family of alerts, with the steps to follow. For the fanout: find the device, look at the 5-minute rhythm and compare it with the day before, count unanswered SYNs, look at the ports, then identify the device.
3. **Rules per stream.** The data sharing level used to be a single value for the whole organization. Now each stream can be closed (`deny`: no call that names it leaves), opened for counts only (`aggregates`: a `select *` is refused, a `count` runs), or opened fully. A rule never raises a level.
4. **Address masking.** IP addresses are replaced with an alias before they are sent to the model.

Then I reran the analysis on a new fanout incident, fired the next morning by the same PC.

## Step 1: numbers, no names

Setting: `netflow` for counts only, every address masked. The model sees volumes and numbers of peers, never who.

The verdict: **root cause identified, medium confidence**, in **31 seconds** and **6 tool calls**. Its summary:

> Ordinary use: bursty web, CDN or QUIC activity across many hosts […]. It does not look like a scan, a worm, or a peer-to-peer client. Paging is not needed.

And this time, the reasoning is there:

* **302 addresses but only 6 ports**, 1,449 flows, 14.6 MB. The alert fired on addresses, two above the threshold, not on ports;
* bursts of 249 and 272 addresses per 5-minute bucket, with **28 to 78** in between;
* **about 10% unanswered SYNs** on port 443: most connections went through;
* HTTPS and QUIC, a single DNS resolver, no spread over high ports: neither a scan nor peer-to-peer.

Give or take, that is the reasoning I had done by hand the evening before. Without the whois, but with the method.

It also says, very honestly, what it could not check: **which device**, and **which application** is behind the bursts.

And it has one flaw it could not see. It states that "the same hour one day earlier was steady at about 30 peers per bucket". I checked: at that time the day before, the PC was off, and it has no flows at all. With masked addresses, it could not follow one device from one query to the next, so its comparison was necessarily about something else. Masking protects, but it also loses the thread.

## The modesty bug

In the meantime, I had also replayed the incident from the evening before. The report was good: "ordinary use or cloud sync, not a scan, a worm or P2P", with solid evidence. But in the tool, the incident stayed filed as **inconclusive, low confidence**.

The reason is almost funny. The tool files an incident as "root cause identified" only if **one hypothesis** carries the status `root_cause` and rests on **a decisive piece of evidence**. The model wrote "probable cause". And a probable cause is graded low.

In short, the AI was right, but too modest for the form. It had to be told the grading rule, and above all that **a benign explanation shown by the data is a real cause**: ordinary use, a backup, a threshold set too low. "It is nothing serious, and here is why" is an answer, not a failure.

That fix is what moves the verdicts in this post from "inconclusive" to "root cause identified". The model did not change, and neither did the reasoning. Only the way it is filed did.

## Step 2: names

Next setting: the agent can link the device found in `netflow` to the inventory of my network watcher, which knows each device's name, type and status. Addresses stay masked. Only the device's name comes out in clear. I also opened `netnames`, the DNS and TLS names each device looks up, for counts, so that it can say which services explain a spike.

The verdict: **root cause identified, medium confidence**, in **37 seconds** and **12 tool calls**.

> Ordinary heavy HTTPS/QUIC use by the known PC […] that just crossed the 300-peer threshold (302 peers, 6 ports); not a scan or P2P.

What the name changes:

* **it knows which device this is**: a known computer, already in the inventory, wired through powerline Ethernet;
* **it can follow it over time**: 230 to 811 addresses per hour the evening before, 297 to 353 this morning. Several hundred addresses an hour **is normal for this machine**. A threshold of 300 in 15 minutes is simply too close to its ordinary peaks;
* **its recommendation becomes concrete**: raise the threshold to 500, or exclude known workstations.

I had suggested that last point by hand the evening before, in another form: only count the addresses that never answer. It never read that conversation. It gets to the same place by another road.

Here are the three analyses of this incident side by side:

| | Automatic analysis | Step 1 | Step 2 |
|---|---|---|---|
| What it reads of `netflow` | everything, no context | counts, masked addresses | counts + device name |
| Verdict | inconclusive | root cause identified | root cause identified |
| Confidence | low | medium | medium |
| Duration | 40 s | 31 s | 37 s |
| Tool calls | – | 6 | 12 |
| Can say "not a scan" | no | yes | yes |
| Can say "normal for this device" | no | no | yes |

## What I accept to share, and why

Opening the device's name and the domain names it looks up means giving the model part of the house's browsing history. I thought about it, and decided that, for me, it was acceptable:

* **an internal IP address tells nobody anything.** An address in `10.0.0.x` exists in millions of homes;
* **visited domains are not a deep secret.** The site itself knows, my Internet provider knows, and so does any public DNS resolver;
* **how long matters as much as what.** A model provider set up to keep nothing ("zero data retention") holds that data for as long as it takes to answer, not for years.

This is a choice for my house, not a universal rule. What mattered to me was being able to make it **stream by stream**, knowing exactly what leaves. And I like one asymmetry: I give a first name to a model for thirty seconds, but I do not publish it on this blog forever.

## The "gap" it found was my own rule

The "could not check" part of the last analysis said this:

> netnames returned no dns/sni rows for this device, so I could not name the services (CDN, video, cloud) behind the bursts.

And in the next steps: "check why `netnames` has no rows for this device".

I checked. Over the last 24 hours, `netnames` holds DNS or TLS names for **33 devices in the house**. The PC is not there, not by its MAC address, its IPv4 or its IPv6. Yet `netflow` sees its traffic perfectly well: it goes through the mirror like everyone else's.

My first idea was a wiring problem, since the PC is on powerline Ethernet. Wrong track. The answer was in the service that feeds `netnames`, and I wrote it myself at the end of November: **a few devices in the house, this one included, are left out on purpose**. Their names stay in a separate stream that neither [Paeon](/paeon-an-on-call-colleague-for-my-home-server/) nor the automatic analysis may read. The AI saw nothing because I had told it not to look.

So this is not a fault. It is a setting of the dial, made a few weeks ago, that I had forgotten. And it is the best argument for reading the "could not check" section: the analysis did not know *why* it saw nothing, but it said exactly *what* it could not see, and that led me back to my own rule. If I ever open that stream, it will be able to say "game domains and ad exchanges", as I did by hand. For now, it stays closed.

## What it costs

A step 1 analysis read about 74,000 tokens, 59,000 of them from cache, and wrote 4,300. With Claude Sonnet's public prices ($2 per million input tokens, $0.10 from cache, $10 for output), that is **about 8 to 9 US cents** per incident, for about thirty seconds. The Claude Console does not break the cost down per analysis, only per day and per model: this is a calculation from the report's counters, not a line on an invoice.

Step 2 makes twice as many tool calls, but short ones: the order of magnitude stays the same.

## What I would tell you

* **Write the method in the alert's description.** That was the best investment in this whole story: the same sentence serves the human who gets the notification and the AI that analyses it.
* **Access to everything is not enough.** My analysis saw all the data and found nothing. With less data, but context and a method, it found the answer.
* **Start with counts.** You can show "this is not a scan" without seeing a single address. Open the rest only when a precise question needs it.
* **Read the "could not check" section.** That is where the step 1 comparison flaw was, and a privacy rule I had forgotten.
* **"Probable" is not "low".** If your tool grades verdicts, check that a well-supported benign explanation can be filed as a cause.

As for the PC, it is fine. It plays games, and it loads sites full of ads. The threshold is going up.

## How it was made

The first investigation was a Claude Code session connected to the observability tool through MCP: it read the streams, ran the whois lookups and closed the incidents. The changes to the analysis agent (context, playbooks, stream rules, grading) were written and tested in other Claude Code sessions, then installed on the server. For this post, a session reread the three analyses in the tool, checked in `netflow` and `netnames` what they claimed, and wrote the text. My part: deciding what the model was allowed to read, rerunning the analyses, and recognising the PC.
