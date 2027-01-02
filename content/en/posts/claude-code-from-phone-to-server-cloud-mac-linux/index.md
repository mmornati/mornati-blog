---
title: "Working from My Phone as If I Were at My PC: Claude Code Across the Cloud, a Mac and a Headless Linux Box"
categories:
- ai-coding-agents
tags:
- ai
- claude-code
- remote-control
- ai-agents
- linux
- systemd
- self-hosting
- security
- workflow
date: '2027-01-04T09:00:00+01:00'
draft: false
slug: claude-code-from-phone-to-server-cloud-mac-linux
translationKey: claude-code-phone-cloud-devices
cover: cover.jpg
showHero: true
description: "More and more often, I send a request to Claude from my phone without opening a PC. The cloud handles a large part of it, but it can't see my network, my services or my data. Here is how Claude Code moves from the cloud to one of my machines, how I turned a small headless Linux box into an always-available one (systemd service included), and where to put secrets so Claude can use them without reading them."
summary: "Three ways to give Claude a real machine from a phone: a cloud session that borrows your computer, a project that sends a task to it, or a session opened directly on it. What each one needs, how to configure a cloud environment and its network secrets, how to run Remote Control as a permanent service on a headless Linux box, and the limits to know before letting an agent work in your home."
keyfigure: 'One phone, one cloud, two machines'
mastodon: |-
  More and more often I send a request to Claude Code from my phone and never open a PC. The cloud does a lot, but it can't see my network, my logs or my data. Three ways to give it a real machine, how I run Remote Control as a systemd service on a small headless Linux box, and where to put the secrets.

  #ClaudeCode #SelfHosting #Linux #AIAgents
---

A year ago, asking a coding agent for something meant opening the laptop, opening a terminal, and going to the right folder. Today, more and more often, I don't open a PC at all. I type the request on my phone, put the phone away, and review the result later.

For code that lives on GitHub, the cloud is enough. For everything else, Claude has to work **on a machine of mine**. Since late October, that has been my MacBook: the Claude Desktop app stays open, and I drive its sessions from my phone. It works very well, on one condition: leaving the laptop on, and wearing out its battery for nothing. So I have just added a second machine, a small Linux box that is already running all the time.

This post explains what is possible, how to choose, and how to configure it.

I use Claude because that is my personal subscription. Other tools are heading the same way, but the details below are those of Claude Code, checked against its documentation in late December 2026. It moves fast, so keep the links at hand.

## 1. 2026, the year the agent left the terminal

A few dates to measure the distance:

- **November 26, 2025.** Anthropic publishes [a post on harnesses](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) for long-running agents. The harness is everything around the model: tools, rules, checks, memory between sessions.
- **January 2026.** [OpenClaw](https://en.wikipedia.org/wiki/OpenClaw), an open source autonomous agent you drive from your messaging app, takes its current name on the 30th, its third that month.
- **February 2.** OpenAI releases [the Codex app](https://openai.com/index/introducing-the-codex-app/) for macOS.
- **February 5 and 11.** Mitchell Hashimoto writes about ["harness engineering"](https://mitchellh.com/writing/my-ai-adoption-journey): when the agent gets something wrong, you fix its surroundings so the mistake doesn't come back. Six days later, OpenAI uses the same term to describe [a product of about a million lines](https://openai.com/index/harness-engineering/), built in five months without a single hand-written line.
- **February 25.** Claude Code gets [Remote Control](https://www.helpnetsecurity.com/2026/02/25/anthropic-remote-control-claude-code-feature/): a session runs on your machine, and you drive it from your phone.
- **March 24.** [Auto mode](https://claude.com/blog/auto-mode) arrives, where a classifier checks each action instead of asking you for permission.
- **August.** A machine running Remote Control [shows up as a device](https://code.claude.com/docs/en/whats-new/2026-w34) in the mobile app. You can open a session on it without preparing one first.
- **November 30.** Cloud sessions can [run commands on your computer](https://claude.com/changelog/local-folders-in-cloud-sessions).

In one year, we went from "the agent is in my terminal" to "the agent works somewhere, and I choose where".

My own use remains fairly simple. I have some automated tasks, but most of the time I am still the one asking. What changed is **where I ask from**.

## 2. What the cloud does well, and where it stops

A cloud session is a fresh virtual machine at Anthropic, with your GitHub repository cloned into it. It keeps going when you put the phone away. For fixing a bug, writing tests, updating a dependency or opening a pull request, it is perfect, and none of my machines needs to be on.

Then come the other requests:

- "The home server has been short on memory since this morning, find out why."
- "Install this service, and check that it restarts by itself."
- "Test this script on my real data, not on a sample."
- "This sensor stopped responding, look at the logs."
- "Run the app build on the Mac."

The cloud alone can't help with any of these. It sees neither my local network, nor my logs, nor my containers, nor Xcode. And my data has no reason to end up in a repository just so it can be read.

So the question isn't "cloud or PC?". It is: **how do I go from one to the other without getting up?**

## 3. Three ways to give Claude a machine

This is where it is easy to mix everything up, because all three look alike on the phone's screen.

```mermaid
flowchart TD
  T[Phone] --> C[Cloud session]
  T --> P[Project]
  T --> R[Device, in the Code tab]
  C -- through the Claude Desktop app --> M[Mac]
  P -- through Remote Control --> M
  P -- through Remote Control --> L[Headless Linux]
  R -- through Remote Control --> M
  R -- through Remote Control --> L
```

| | Where the session runs | What the machine needs | Good for |
| --- | --- | --- | --- |
| **A cloud session borrows the computer** | In the cloud, with commands on the machine | The Claude Desktop app open (macOS or Linux, Windows on its way) | Mostly cloud work with one local step |
| **A project sends a task to it** | On the machine | Claude Desktop, or `claude remote-control` | A stream of tasks, some of which need your home |
| **You open the session on it** | On the machine | Claude Desktop, or `claude remote-control` | Everything happens on the machine |

### The cloud session that borrows your computer

You start in the cloud and write "run the build on my Mac". Claude then asks to use a folder on the computer, you accept, and it carries on: it runs the command at your place, reads the result, and resumes its work in the cloud.

So yes, it switches by itself, but not behind your back: [it asks for access to the folder first](https://code.claude.com/docs/en/claude-code-on-the-web#use-a-folder-on-your-computer-from-a-cloud-session), and the machine's name stays at the top of the session, with a button to disconnect it. One detail to watch: once access is granted, commands *start* in that folder, but they can reach outside it.

### The project that picks the machine

A [project](https://code.claude.com/docs/en/claude-projects) (in public beta) is one long conversation where Claude splits tasks into parallel threads. By default, they run in the cloud. You can tell it that a task must run on your computer, and define in advance the folders it may use without asking again. Some of my sessions on the Mac already start this way.

### The session opened directly on the machine

In the app's **Code** tab, the **Devices** list shows my machines. I tap the right one, choose a folder, and type. The session runs over there, with that machine's files, tools and MCP servers. The phone is only a window.

This is the route I use for the server. Like projects, it works **with no screen and no desktop app**. The cloud session that borrows a computer, on the other hand, needs Claude Desktop.

## 4. Preparing the cloud: environments

Before the machines, there is the cloud itself. Every cloud session starts in an [environment](https://code.claude.com/docs/en/cloud-environments), which you edit from the selector under the message box on claude.ai/code. It holds four things:

- **Network access**: none, limited (package registries, GitHub, and the domains you add) or full.
- **Environment variables**, in `.env` format.
- **A setup script**, to install whatever is missing. It runs as root on Ubuntu, and its result is cached.
- **Network secrets.**

A setup script can be two lines long:

```bash
#!/bin/bash
apt update && apt install -y shellcheck
```

### Where to put a secret

This is the point not to miss, because the two boxes look alike:

| | Environment variable | Network secret |
| --- | --- | --- |
| Claude can read the value | **Yes**, and so can every command it runs | **No** |
| Where it lives | Inside the virtual machine | Outside the virtual machine |
| Good for | `LOG_LEVEL=debug`, a time zone | An API key, a token |

With a [network secret](https://code.claude.com/docs/en/cloud-environments#add-network-secrets), you provide a key and the list of domains it is valid for. Claude calls the API without a key, and a proxy adds it to the request **after** it leaves the virtual machine. Claude can use it, but can't print it, write it to a log, or copy it into a commit.

Two limits. The API must be reachable from the internet, so a service that only exists on your local network stays out of reach. And a network secret protects **the key, not what the key allows**: if it can delete everything, so can Claude. A read-only key is still the best protection.

## 5. The Mac: a few settings

On the Mac, everything happens in the Claude Desktop app, under **Settings > Code**, in the **Remote Control** group:

1. **Use Remote Control from your phone and other devices**: choose **Continue and start new sessions**. The phone can then pick up a running session and open a new one.
2. **Folders**: add the folders where Claude is allowed to start. A few specific projects are better than your whole home directory.
3. **Let cloud sessions use this computer**: turn it on only if you want cloud sessions to borrow the machine.
4. **Keep computer awake for Claude Code**: set it to **While Remote Control is on**, to avoid automatic sleep.

It is quick, and it is what I have been using since late October. But it only works while the Mac is on, and a laptop gets closed and goes into a bag. Keeping it awake all day in case I have a question means wearing out its battery for nothing. Hence the other machine.

## 6. The headless Linux box: a service that never stops

At home I have a small Linux server that runs all the time. No screen, no keyboard, just SSH. The idea: it should show up in my phone's device list, every day, without me thinking about it.

### Install and sign in

You need a recent Linux (Ubuntu 20.04 or Debian 10 at least) and 4 GB of memory.

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

```bash
claude auth login
```

With no browser on the server, open the displayed link on another machine, then paste the code into the terminal. Remote Control needs this full sign-in: an API key or a token created by `claude setup-token` won't work.

### A first try by hand

```bash
cd ~/projects && claude remote-control --name home-server
```

This first run has to happen in a real terminal, because it asks two questions a service couldn't answer: whether to enable Remote Control, and whether to trust the folder. After that, the space bar shows a QR code. Send a message from the phone, such as "what is this machine's name?". If it answers, press `Ctrl+C` and move on to the service.

### Turning it into a service

The documentation suggests `tmux` or `screen` to keep the session open. That survives an SSH disconnect, but not a reboot. And the Remote Control server exits by itself after about ten minutes without network. A systemd service solves both. This setup is mine, it isn't in the official documentation.

In `~/.config/systemd/user/claude-remote.service`:

```ini
[Unit]
Description=Claude Code Remote Control
# The server exits after ~10 min without network: always start it again
StartLimitIntervalSec=0

[Service]
WorkingDirectory=%h/projects
Environment=PATH=%h/.local/bin:/usr/local/bin:/usr/bin:/bin
# A key set here would replace the claude.ai sign-in
UnsetEnvironment=ANTHROPIC_API_KEY ANTHROPIC_AUTH_TOKEN ANTHROPIC_BASE_URL CLAUDE_CODE_OAUTH_TOKEN
ExecStart=%h/.local/bin/claude remote-control --name home-server --spawn same-dir --capacity 2 --permission-mode default
Restart=always
RestartSec=60
# Protect the machine's other services
MemoryHigh=1536M
MemoryMax=2G
OOMPolicy=continue

[Install]
WantedBy=default.target
```

Then allow this user's services to start without an open session, and enable it:

```bash
sudo loginctl enable-linger "$USER"
```

```bash
systemctl --user daemon-reload && systemctl --user enable --now claude-remote.service
```

The choices that matter:

- **`--capacity 2`**: two sessions at a time. The default is 32, far too many for a small machine that has other things to do.
- **`--spawn same-dir`**: sessions share the same folder. If yours is a Git repository, use `worktree` instead, so each one gets its own copy.
- **`--permission-mode default`**: Claude asks before acting, and I answer from the phone.
- **The memory cap**: a session that runs away is stopped before it bothers the rest.

To test it, I killed the process. A minute later, the service was back and had picked up the same session. Then came a real reboot of the machine, on 29 December: the service came back by itself, about a minute after startup.

### Remember the sign-in that expires

The Claude sign-in has an end date, and using it doesn't extend it. For me, it is about a month. The day it expires, the machine disappears from the phone, and that is always the day you need it.

```bash
claude auth status --text
```

This command shows the date. I added a small daily check that sends me a notification a week ahead.

## 7. Keeping an eye on it

When an agent works on a server with no screen, I want to be able to read back what it did. Claude Code can export its metrics, logs and traces with [OpenTelemetry](https://code.claude.com/docs/en/monitoring-usage), to any compatible tool. A few more lines in the service:

```ini
Environment=CLAUDE_CODE_ENABLE_TELEMETRY=1
Environment=OTEL_METRICS_EXPORTER=otlp OTEL_LOGS_EXPORTER=otlp
Environment=OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf
Environment=OTEL_EXPORTER_OTLP_ENDPOINT=https://collector.example.com
Environment=OTEL_LOG_TOOL_DETAILS=1
Environment=OTEL_RESOURCE_ATTRIBUTES=host.name=home-server
# The authentication header, in a file only you can read
EnvironmentFile=%h/.config/claude-remote.env
```

With `host.name`, I compare the Mac and the Linux box in the same dashboard: sessions, tools used, errors, tokens.

By default, the text of your requests and the details of the commands are not sent. `OTEL_LOG_TOOL_DETAILS` adds the commands, and other options add the requests and the answers. It is very useful for understanding what happened, but **a secret printed by a command then ends up in your logs**. Turn it on only towards a tool you control, with a short retention period.

## 8. Before letting an agent into your home

On the network side, it is sound: the machine opens no port and only makes outgoing HTTPS connections. However, the conversation, including what the tools return, is stored at Anthropic while Remote Control is connected. Execution stays at your place, the transcript doesn't.

The real subject is what the agent can do once it is there:

- **The service's user.** Claude has the rights of the account that starts it. If that account is in the `docker` group, it is almost root. That is my case, because I want to manage my containers from the phone, and it is why I keep the permission prompts. If you only want to code, create a dedicated user, with neither `sudo` nor `docker`.
- **The phone.** It becomes a remote control for your server. Turn on **Require trusted devices** in your Claude settings: only enrolled devices can then drive your sessions.
- **Auto mode.** A project thread running on your machine uses auto mode by default, even if the service starts in `default` mode. To avoid that, the documentation suggests passing a `--settings` file with `disableAutoMode`.
- **Local secrets.** There is no magic proxy here: whatever your user can read, Claude can read.

For that last point, a minimum in `~/.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "Read(~/.ssh/**)",
      "Read(~/.config/claude-remote.env)",
      "Read(//**/.env)"
    ]
  }
}
```

These rules block Claude's reading tools, but not a script that would open the file itself. To go further, there is the command [sandbox](https://code.claude.com/docs/en/sandboxing), or a user that simply has no access to those files. The second is easier to understand, and so harder to get wrong.

## So, which one?

My rule fits in three lines:

- **The code is on GitHub**: the cloud. Nothing to switch on.
- **It needs the Mac** (Xcode, an app, a working folder): a cloud session that borrows it, or a session directly on it.
- **It needs the house** (a service, logs, real data): the Linux box, always there.

The funny part is that none of this is really new. A machine that stays on, a service that restarts, a user with the right permissions: that is classic system administration. What is new is that at the other end there is no longer a tiny terminal on a phone screen, but someone you can explain the problem to.

And a question that comes to me away from my desk no longer waits until I get home.

## How it was made

The service described here was installed with Claude Code, from a conversation on the Mac: the agent read the documentation, checked the state of the server, wrote the service, and tested the restart. This post starts from my notes and from that session. Every feature was checked again in the official documentation on December 21, 2026. The machine names, paths and addresses in the examples are made up.

## Sources

- Claude Code: [Remote Control](https://code.claude.com/docs/en/remote-control), [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web), [cloud environments](https://code.claude.com/docs/en/cloud-environments), [projects](https://code.claude.com/docs/en/claude-projects), [mobile app](https://code.claude.com/docs/en/mobile), [desktop app](https://code.claude.com/docs/en/desktop), [authentication](https://code.claude.com/docs/en/authentication), [permissions](https://code.claude.com/docs/en/permissions), [telemetry](https://code.claude.com/docs/en/monitoring-usage)
- Anthropic, [Local tools are now available in Claude Code cloud sessions](https://claude.com/changelog/local-folders-in-cloud-sessions) (November 30, 2026) and [Auto mode](https://claude.com/blog/auto-mode) (March 24, 2026)
- Anthropic, [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) (November 26, 2025)
- OpenAI, [Harness engineering](https://openai.com/index/harness-engineering/) (February 11, 2026) and [Introducing the Codex app](https://openai.com/index/introducing-the-codex-app/) (February 2, 2026)
- Mitchell Hashimoto, [My AI Adoption Journey](https://mitchellh.com/writing/my-ai-adoption-journey) (February 5, 2026)
- Help Net Security, [Remote Control for Claude Code](https://www.helpnetsecurity.com/2026/02/25/anthropic-remote-control-claude-code-feature/) (February 25, 2026)
- Wikipedia, [OpenClaw](https://en.wikipedia.org/wiki/OpenClaw)
