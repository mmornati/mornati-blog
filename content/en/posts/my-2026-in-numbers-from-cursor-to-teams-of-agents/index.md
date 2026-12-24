---
title: "My 2026 in Numbers: From Cursor to Teams of Agents"
categories:
- ai-coding-agents
tags:
- ai
- open-source
- home-assistant
- openrouter
- claude
- blogging
- retrospective
date: '2026-12-25T09:00:00+01:00'
draft: false
slug: my-2026-in-numbers-from-cursor-to-teams-of-agents
translationKey: year-in-review-2026
cover: cover.jpg
showHero: true
description: "A year ago, over the Christmas holidays, I was coding a game with Cursor to help my son learn Python. A year later, I run teams of agents. What happened in between, with the real numbers: GitHub, the Hitachi integration for Home Assistant, 4.1 billion tokens on OpenRouter, the projects and the blog."
summary: "From 1,124 to 10,161 GitHub contributions on personal projects, from 4 to 88 posts, 4.1 billion tokens on OpenRouter for $341. A review of a year spent learning to work with agents, including the numbers that are still small."
keyfigure: "10,161 contributions, 88 posts, 4.1 billion tokens"
---

Merry Christmas!

A year ago, during these same holidays, I was coding a game. My son was starting Python at school, and I wanted to help him with something more fun than exercises. That was the official excuse. The other reason was that I wanted to go further with agentic coding: until then, AI mostly helped me complete and understand code.

I went looking for what has happened since, in my commits, my bills and my statistics. All the numbers stop on 24 December 2026.

## The year in one table

| | 2025 | 2026 |
|---|---:|---:|
| GitHub contributions, personal projects | 1,124 | **10,161** |
| GitHub contributions, work | 803 | **2,617** |
| Pull requests opened (personal) | 161 | **2,995** |
| Issues opened (personal) | 215 | **948** |
| Posts on this blog | 4 | **88**, counting this one |

{{< chart >}}
type: 'bar',
data: {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    { label: "Personal projects", data: [337, 325, 67, 51, 792, 92, 100, 973, 885, 1924, 3102, 1513], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 },
    { label: "Work", data: [8, 135, 50, 64, 595, 387, 323, 69, 252, 206, 154, 374], backgroundColor: '#e8590c', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { stacked: true, beginAtZero: true, title: { display: true, text: "Contributions per month" } }, x: { stacked: true, grid: { display: false } } },
  plugins: { legend: { display: true, position: 'bottom' } }
}
{{< /chart >}}

It was not a steady year. On the personal side, apart from one big month in May, almost nothing happens from March to July. The orange shows why: May to July was a very busy time at work. In June and July I even made three to four times more contributions there than on my own projects. What I did there is another story.

All the other GitHub numbers in this post are about my personal projects. There, the last three months alone make up 64% of the total. The longest streak runs from 15 September to 13 December: 90 days in a row with at least one contribution. And more than 40% of the contributions fall on a Saturday or a Sunday, because all of this happens in my own time.

These numbers need to be read for what they are. I did not work nine times more. A large part of the commits and pull requests on my projects was written by agents, under my account. What the chart mostly shows is the moment my way of working changed.

## It started before Christmas, with a heat pump

I remembered the game as the beginning. My commits tell a different story.

[home-assistant-csnet-home](https://github.com/mmornati/home-assistant-csnet-home) is the Home Assistant integration that drives my Hitachi heat pump. I created it on 31 December 2024. Until mid-October 2025 it moved slowly: 61 commits in nine and a half months. Then, from 19 October to the end of the year, 109.

AI made the difference. Hitachi does not document its API. I had to understand what each field returned by the heat pump meant, and that is exactly what Claude helped me do, by reading the website's JavaScript ([I told that story here](/reverse-engineering-hitachis-cloud-api-with-ai-from-browser-devtools-to-a-full-home-assistant-integration/)). The first trace of an agent in this repository is Copilot's, on 20 October 2025. Cursor shows up nine days later, in a commit called "cursor review problem fixed".

This project stayed with me all year:

- **42 releases** in 2026, and 155 merged pull requests;
- **23 people** other than me have opened an issue or a pull request since the beginning, and five of them have code in the project. Special thanks to [davigar1391](https://github.com/davigar1391), with 17 merged pull requests, and [CrazYoshi](https://github.com/CrazYoshi), with 5;
- **68 active installations** in the [Home Assistant statistics](https://analytics.home-assistant.io/custom_integrations.json). That counter only sees people who agreed to share their data. The latest version was downloaded 287 times in three days, so the real number is probably higher.

I only have one heat pump. Everything about the other models comes from people who tested, sent their data and waited for my fixes. AI made that support much easier, but without their feedback it would have had nothing to read.

And the project paid me back: in November, its data is what let Claude confirm that [my heating circuits had been swapped for five years](/five-years-of-swapped-circuits-my-heat-pump-reviewed-with-claude/). I had been right from the start, and I am still very pleased about it.

## The Christmas game

[Cyber Code Academy](https://play.pygame.ovh/) started on 21 December 2025, with Cursor and GitHub Copilot. Five days in, the repository already had more than 250 commits. Over the whole month, a quarter of them are signed by Copilot's agent. I called it ["pure vibe coding"](/building-cyber-code-academy-a-pure-vibe-coding-experiment/).

In November 2026, I asked Opus 5.5 to review all the code with a single prompt. It found [50 problems, two of them critical](/one-year-later-a-stronger-model-reviews-my-vibe-coded-app/): anyone could delete the exercises. The security tests of the time checked the attacks I had thought of, not the code. It is the best measure I have of what changed in a year.

## A year of tools

| When | With what | What changed for me |
|---|---|---|
| Autumn 2025 | Copilot and Cursor | I move from completion to whole tasks |
| December 2025 | Cursor and Copilot | A complete application in five days |
| January | Antigravity | [Penetration tests](/vibe-coding-custom-penetration-tests-when-ai-becomes-your-security-partner/), and [Nexus-Dev](/from-tools-to-agents-the-evolution-of-nexus-dev/) to give agents a memory |
| March | BMAD, then OpenCode and OpenRouter | [Specifying before coding](/what-is-a-developer-when-we-use-coding-agents-my-1-day-bmad-experiment/), and picking the model myself |
| May to September | OpenCode and open-weight models | Watching tokens, tools, cache and price |
| Since late September | Claude Code | Teams of agents, [a shared board](/one-human-a-board-and-a-team-of-agents/), cross reviews |

At first I wrote everything in an `AGENTS.md` and guided the model task by task. Today I discuss a specification, approve tickets and settle the open questions. In October, [a plan meant for two or three engineers over six weeks](/six-weeks-in-one-night-building-a-product-in-the-agentic-era/) was built in one night. The bottleneck did not disappear: it is me.

## 4.1 billion tokens on OpenRouter

From March to September, I mostly worked with OpenCode plugged into OpenRouter. It is the part of the year when I learned the most about how models work, because everything is visible in the logs: what goes into the context, which tools are called, what comes from the cache, and what each request costs.

It is also the period when I contributed the least to my projects, and work is not the only reason. When you pay for every token of your side projects out of your own pocket, you are careful. I kept to simple uses, focused on what I really needed. It taught me to watch the bill, but it surely limited what else I could have learned.

{{< chart >}}
type: 'bar',
data: {
  labels: ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    { label: "OpenRouter tokens (millions)", data: [115, 181, 491, 258, 416, 1040, 1480, 58, 31, 29], backgroundColor: '#2b46d6', borderRadius: 4, maxBarThickness: 36 }
  ]
},
options: {
  scales: { y: { beginAtZero: true, title: { display: true, text: "Million tokens per month" } }, x: { grid: { display: false } } },
  plugins: { legend: { display: false } }
}
{{< /chart >}}

Over one year:

- **4.1 billion tokens** and 98,200 requests, for **$340.68**;
- **87.6% of the context served from the cache**. That explains an average price of $0.08 per million tokens;
- **98% of the tokens on open-weight models**, according to OpenRouter's yearly recap;
- two families make up more than 90% of the volume: **MiniMax** (2.1 billion, 1.4 of them for M3) and **DeepSeek** (1.7 billion, almost all V4 Flash).

Reading those logs, I understood that I was mostly paying for repeated context, and often for tool descriptions nobody used. That is where [LeanProxy](https://github.com/mmornati/leanproxy-mcp) and my posts on [the hidden tax of MCP servers](/the-hidden-tax-on-every-ai-request-how-mcp-servers-are-draining-your-token-budget/) come from.

The drop in October is not a detox. I moved to Claude Code, on a subscription. Paying for every token makes little sense as long as the vendors give most of them away. And I stopped holding back: on my Mac, its logs add up to at least 7.2 billion tokens since October, of which only 23 million were written by the models. Almost all the rest is context, read again at every step.

I still use OpenRouter, for something else: the [small decision models](/48-decision-models-in-three-months-jev-is-no-longer-alone-or-first/) that judge my automations. Over the last month, 28,700 requests cost $1.59.

## The projects

GitHub counts 48 repositories created this year, forks included. I also opened three organisations, for the projects too big for a single repository:

- [**Horae**](https://github.com/horae-dev) (October): a predictable, self-hosted personal agent, with its plugins;
- [**Angelia**](https://github.com/angelia-dev) (October): an event bus that tells the CI when a new version is out;
- [**BREACH**](https://github.com/breach-game) (November): a game to understand how real attacks work.

And on my own account, the ones I spent the most time on or use the most:

| Project | What it is for | 2026 commits | Stars |
|---|---|---:|---:|
| [ai-running-coach](https://github.com/mmornati/ai-running-coach) | My trail-running coach, plugged into Garmin | 449 | 32 |
| [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) | Fewer tokens wasted by MCP | 391 | 5 |
| [nexus-dev](https://github.com/mmornati/nexus-dev) | A local memory for agents | 314 | 8 |
| [graft](https://github.com/mmornati/graft) | Reviewing pull requests from agents | 305 | 12 |
| [proton-faces](https://github.com/mmornati/proton-faces) | Searching my Proton photos | 195 | 1 |
| [home-assistant-csnet-home](https://github.com/mmornati/home-assistant-csnet-home) | My heat pump in Home Assistant | 151 | 17 |
| [paeon](https://github.com/mmornati/paeon) | An on-call colleague for my server | 130 | 2 |
| [ai-finance-coach](https://github.com/mmornati/ai-finance-coach) | The family budget | 63 | 9 |
| [vigie](https://github.com/mmornati/vigie) | Checking a shop before paying | 45 | 3 |

The stars are still modest, and my most popular repository is still [docker-mock-rpmbuilder](https://github.com/mmornati/docker-mock-rpmbuilder), with 62. It dates from 2015. No agent had anything to do with it.

The one that took me the furthest is not measured in stars. On 13 September, I ran the [110 km of the Trail Côte d'Opale](/preparing-an-ultra-trail-with-ai-running-coach/) in 15 h 26. The preparation started well before the project: a plan written in February, in a private repository, with Gemini. From the end of March I carried on with OpenCode and OpenRouter. All year long I talked with my agents and adapted my training sessions, in plain Markdown files. ai-running-coach is the public version of that repository, released five days after the race.

## The blog

In August, I left Hashnode for [a self-hosted Hugo site](/migrating-from-hashnode-to-hugo-with-coolify/). 16 August is also my record of the year on GitHub: 686 contributions in one day. Since then, almost everything comes out in English, French and Italian.

I have only measured the audience this way since 8 November. In a little under seven weeks: **3,778 sessions and 5,812 page views**, my own visits included. It is a small blog, and I am fine with that. The three most read posts were all read in French:

1. [Five years of swapped circuits](/five-years-of-swapped-circuits-my-heat-pump-reviewed-with-claude/), the heat pump;
2. [Have you tried turning it off and on again?](/have-you-tried-turning-it-off-and-on-again-monitoring-a-home-network/), monitoring the network;
3. [Who is really using my fibre?](/who-is-really-using-my-fibre-mirroring-home-traffic-to-a-raspberry-pi/), the traffic at home.

I mostly write about agents, and what people read most are the stories about the house.

## LinkedIn and Mastodon

About 30% of the blog's sessions come from LinkedIn. The posts that travelled furthest there were about how we use AI more than about my projects: 53,000 impressions for ["use AI to build the tool, not to be the tool"](/use-ai-to-build-the-tool-not-to-be-the-tool/), 41,000 for the six weeks in one night.

Last week, I still decided to stop posting there. I have already made one exception, for Vigie. My notes belong here, and [I explained why](/an-open-notebook-why-i-write-and-build-so-much/). On [Mastodon](https://mastodon.social/@mmornati), I merged my two accounts in December. I have 186 followers there and far fewer impressions, but also real technical questions in reply.

## What I keep from this year

**Writing the code is no longer the expensive part.** Knowing what to build, checking it, and answering for what runs in production still is.

**A stronger model does not replace a method.** Small pull requests, an independent reviewer and a CI that blocks have caught mistakes all year, the agents' and mine.

**Reading the logs changes how you work.** I would never have understood where my tokens went without reading them.

**A user who answers is worth more than a counter.** The project that stayed with me all year has 17 stars, and people who write to me when their heat pump does something strange.

This time last year, I was discovering that you could build an application in five days. I have no idea what I will write a year from now, and that is what I like about it.

Thank you to everyone who read, tested, opened an issue or sent code. Enjoy the holidays, and switch the screens off for a while. I will try to do the same.

## Where the numbers come from

Claude Code gathered the data from my notes: the GitHub API, the git history, the Home Assistant statistics, my OpenRouter account, the blog's audience measurement, and my LinkedIn and Mastodon posts. The GitHub contributions include my private repositories. The ones from work come from my GitHub profile and are counted separately. The Claude Code total comes from the logs still present on a single computer, so it is a minimum.
