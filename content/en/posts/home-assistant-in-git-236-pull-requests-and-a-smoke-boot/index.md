---
title: "My Home Assistant lives in Git: 236 pull requests, a smoke boot, and agents that never touch the server"
categories:
- smart-home
- devops
tags:
- home-assistant
- gitops
- github-actions
- ci
- docker
- claude-code
- ai
- prompt
date: '2026-12-12T07:00:00.000000+00:00'
draft: false
slug: home-assistant-in-git-236-pull-requests-and-a-smoke-boot
translationKey: home-assistant-gitops
cover: cover.jpg
showHero: true
keyfigure: '236 PRs since July, 134 from coding agents, 0 edits on the server'
description: "Every automation of the last four posts got to my house the same way: a pull request on a Git repository, a CI that boots the real Home Assistant image with the change, and a merge that the server pulls on its own. Changes made in the UI come back as pull requests too. Since July: 236 pull requests, 134 opened by coding agents, 95 drift backups merged automatically. How it works, what it caught, and a recipe to set it up with your AI assistant."
summary: "The HA GitOps app (my fork of askb/ha-gitops) keeps /config and a private GitHub repository in sync both ways. Every PR goes through one CI job: lint, secret scan, Home Assistant's config check, and a smoke boot of the production version in Docker that fails on any unexpected error in the log. Drift PRs from the UI merge themselves when green; human and agent PRs never do. What the fork added, with screenshots of its panel on a demo box. A daily watch boots the next stable release and opens an issue before an upgrade. The self-hosted runner, the costs, the numbers, and the recipe."
---

The last four posts on this blog described automations: [load shedding](/load-shedding-keep-the-house-under-the-linky-limit/), [leak alerts](/a-zigbee-water-meter-and-leak-alerts-that-ask-before-they-shout/), [two cars on one meter](/two-cars-one-meter-telling-them-apart-by-their-charging-curve/), [a dehumidifier](/my-damp-cellar-wins-every-day-a-dehumidifier-in-home-assistant/). Each one ends with "written in a Claude Code session on my Home Assistant configuration repository". This post is about that repository, because it is the reason I let coding agents write automations for my house at all.

**No agent ever edits a file on the Home Assistant server.** They open pull requests. A machine boots Home Assistant with the change. I merge. The server pulls.

## The loop

The configuration (`configuration.yaml`, `automations.yaml`, the packages, the templates, the scripts, the dashboards in YAML) lives in a private GitHub repository. The HA GitOps app (more on it below) keeps it in sync with `/config`, in both directions:

*   **From Git to the house**: after a merge, the add-on pulls the new commits onto the server. It reloads the automations by itself; a small automation of mine reloads the rest that packages define (templates, helpers, timers, scripts), so a merged package does not run with missing helpers until the next restart.
*   **From the house to Git**: when something changes in `/config` (I edited an automation in the UI, a HACS update rewrote a file), the add-on commits it on an `auto-backup/` branch and opens a pull request.

Secrets never go to Git. `secrets.yaml`, `.storage/`, databases and logs are ignored. For CI, a `secrets.fake.yaml` holds a stub for every `!secret` key, and the CI fails if a reference has no stub.

{{< dav file="ha-gitops-flow" caption="From a branch to the house, and from the UI back to Git. The animation plays on its own; open the player to go one step at a time." >}}

## The app: a fork, and what it added

The sync is done by **HA GitOps**, a Home Assistant app (an add-on, in the old vocabulary). The idea and the first versions are not mine: they come from [askb/ha-gitops](https://github.com/askb/ha-gitops), by Anil Belur. That is where the principles of this post started: no force-push, every drift becomes a pull request, a CI with Home Assistant's config check and a smoke boot gates the merge, stub secrets in CI, and merged PRs flow back to the box. The rules that recognise a secret written in plain text in an ordinary file come from there too.

I use it through [my fork, mmornati/ha-gitops](https://github.com/mmornati/ha-gitops), which is what runs at home today (0.7.0). Since October, about forty-five commits went into it, most of them because something real went wrong on my box:

| Version | What it added |
|---|---|
| 0.4.0 | Real-time sync (signed GitHub webhook, a cheap `git ls-remote` poll, a file watcher), one rolling backup PR instead of a new one per run, the config checked before any reload, MQTT entities and buttons in Home Assistant, and the GitHub token kept out of `/config/.git` (and so out of HA backups) |
| 0.4.1 – 0.4.3 | Fixes from the field: a lock that BusyBox understands, no false "stash conflict" after a merged backup, a backup PR that still opens when it touches thousands of files |
| 0.4.4 | Never commit copies of secret files, and **hold back** any file that looks like it contains a secret: it stays on the box and is listed, never sent |
| 0.5.0 – 0.5.2 | A panel inside Home Assistant: what is on the box, in review, held back, what landed on main, with discard, merge, revert and restart; it follows the Home Assistant theme |
| 0.6.0 | The bash engine replaced by a tested Python package |
| 0.7.0 | Fewer files held back for nothing, and a say on the ones that are: *not a secret, back it up*, or *ignore this file* |

Here is the panel. These screenshots come from the real app, version 0.7.0, run on a throwaway demo box with the project's own test fixtures: a fictional "Maison Démo" configuration, a fake GitHub and a fake Home Assistant. No file, commit or name in them comes from my house, and the "password" in the held-back file is a fake one written for the demo.

![The HA GitOps panel: two files not backed up yet, two in backup PR #1 with checks passed, one file held back because it looks like it contains a secret, and the last commits on main](ha-gitops-panel.webp)

*The box against GitHub at a glance. The held-back `mqtt.yaml` is open: the rule that held it, and the two choices added in 0.7.0. Its content is never shown, nor sent to GitHub.*

![The same panel on a phone, in the dark theme](ha-gitops-panel-phone.webp)

*On a phone, in the dark theme: the panel follows the theme Home Assistant uses.*

## One CI job, cheapest first

Every pull request runs a single job, and its steps stop at the first failure:

| Step | What it catches |
|---|---|
| yamllint, Prettier, actionlint, zizmor | Syntax, style, and unsafe workflows |
| gitleaks | A secret committed by mistake |
| Home Assistant config check | Invalid configuration, for the version production runs |
| **Smoke boot** | Everything the check doesn't see |

The smoke boot is the step that matters. It boots **the exact Home Assistant version that production runs** in Docker, with this configuration and the fake secrets, waits for "Home Assistant initialized", waits 20 more seconds for late integrations, probes the frontend from inside the container, and then reads the log. **Any ERROR or CRITICAL line fails the PR**, unless it matches one of 20 precise patterns in an allowlist (no MQTT broker in CI, no LAN devices, no cloud credentials). The script also reports allowlist entries that matched nothing, so they get removed when they stop being needed.

A static check says the YAML is valid. A smoke boot says Home Assistant starts with it, and nothing complains. The gap between the two is where runtime errors live: a template that only fails when it is rendered, a helper referenced before it exists, an integration that rejects an option at setup.

On top of the smoke boot, most packages have their own replay test (30 folders under `tests/`), run by hand or by the agent before the PR. They are what the "N checks" numbers in the previous posts refer to.

## Who merges what

**Drift PRs merge themselves.** A PR from an `auto-backup/` branch is merged automatically once the CI job is green. It is the house telling Git what changed, and it has already been running for a while. If it fails CI, it stays open and I look.

**Human and agent PRs never do.** I read them, and I merge them. That is the whole contract with the coding agents: they can write anything, test anything, and propose anything, but the only path to the house goes through a green CI and my click.

## Where the CI runs, and what it costs

The repository is private, on the free plan. GitHub bills every job rounded up to the minute, so separate parallel jobs for each check cost about 11 billed minutes per push for 4 minutes of work. Now it is one job, and no run on the merge commit (the PR run already tested the merged result).

The job also runs on a **self-hosted runner** on a mini-PC at home when a repository variable says so. It runs in Docker with its own Docker daemon, behind a firewall that keeps it away from the home network. An optional switch flips the variable automatically when the free minutes are nearly used up. The write token for auto-merge never leaves GitHub's own runners.

## The watch before an upgrade

A second workflow runs every day: the same config check and smoke boot, but against the **latest stable** Home Assistant instead of production. If it fails, it opens an issue labelled `ha-upgrade-blocker`: "don't upgrade the server until this is closed". The issue closes itself when the watch passes, or when production has caught up and the PR checks cover that version.

It has fired once so far. On 3 December, the smoke boot of 2026.12.0 failed with this configuration. The issue reminded me every day, and closed on 6 December when production moved to 2026.12.0. A third weekly workflow re-scans the whole history for secrets.

## The numbers

| Since 19 July 2026 | |
|---|---|
| Pull requests | 236 |
| Opened by Claude Code sessions | 134 |
| Drift backups from the house | 95 |
| Dependabot (workflow updates) | 4 |
| Merged | 218 |
| Upgrade-blocker issues | 1 |

The curve says the rest: 4 pull requests in July, 29 in September, 44 in October, **131 in November**. That is when most of what this blog described lately was built. It would not have been possible, or at least not sane, by editing files on the server.

## The recipe for your assistant

You don't need my repository to do this. Give this recipe to your assistant (Claude, ChatGPT, whichever one you use); it is the setup, in the order I would do it again.

{{< ai-prompt >}}

Two tips. Start with the smoke boot and an empty allowlist, and add entries one by one with a comment each: the allowlist is where bugs hide if you are lazy. And let drift PRs merge themselves only after the CI has been red for a real reason at least once, so you know it bites.

## How it was made

Most of the CI, the tests and the runner were written in Claude Code sessions on the repository itself, and so were some of the fork's changes, which is a nice circularity: the agents built the gate they now have to pass. The numbers above come from the GitHub API and the repository's README; the fork's history from its changelog. The screenshots were taken by that session on the demo box described above. My part: the rule that no agent touches the server, the rule that only drift merges itself, and every merge that wasn't drift.
