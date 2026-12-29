---
title: "CLI or MCP? Stop Guessing, Measure"
categories:
- ai-coding-agents
tags:
- ai
- mcp
- model-context-protocol
- cli
- benchmark
- claude-code
- token-optimization
- leanproxy
- security
- ai-coding-agents
date: '2026-12-29T09:00:00+01:00'
draft: false
slug: cli-or-mcp-stop-guessing-measure
translationKey: cli-vs-mcp-ifbench
cover: cover.jpg
showHero: true
description: "\"MCP is dead, long live the CLI\": the debate on how an agent should reach a service runs mostly on gut feeling, and the few published measurements contradict each other. So I built ifbench, an open-source benchmark that runs the same agent on the same tasks, one interface at a time. 697 runs on GitHub, Postgres, Playwright, Home Assistant and Garmin, with and without a proxy: tokens, cost, success, errors and security. The answer is \"it depends\", and here is on what."
summary: "The same agent, the same tasks, one interface at a time: CLI, CLI with a skill, the full MCP server, a scoped one, or the server behind leanproxy-mcp. On Home Assistant the MCP server sends 26 times the tokens of the CLI; on Postgres both cost the same and MCP never fails a call. Tokens are not the bill, the proxy only pays off on large tool lists, and for security it is the read-only credential that holds, not the tool allowlist. The numbers, the limits, and how to measure your own services."
keyfigure: 'From 0.45x to 26x the tokens of the CLI, depending on the service'
projects:
- leanproxy-mcp
mastodon: |-
  Should an agent reach a service through its CLI or an MCP server? Most answers are impressions, so I built ifbench and ran the same agent on the same tasks 697 times. On Home Assistant the MCP server sends 26 times the tokens of the CLI. On Postgres both cost the same. I also thought my own proxy always paid off, and it doesn't.

  #MCP #AIAgents #OpenSource #Benchmark
---

"MCP is dead, long live the CLI." You have probably read that sentence this year, or its opposite. A coding agent like Claude Code or Copilot can reach GitHub in two ways: through GitHub's **MCP server**, or by running the `gh` command in a terminal, as you would. The same goes for a Postgres database, a browser, Home Assistant. Which one should you give it?

Most of the answers I read are impressions. "MCP eats my whole context." "The model already knows the CLI." "MCP is safer." I don't like impressions. An engineer shouldn't guess when measuring is possible.

So I built [**ifbench**](https://github.com/mmornati/ifbench), an open-source benchmark: the same agent, the same tasks, one interface at a time. This post covers the method, the [published results](https://mmornati.github.io/ifbench/bench/) on the services I use every day, and what I take from them. The short answer is "it depends". The long answer says **on what**.

## 1. A debate run on gut feeling, and measurements that disagree

The debate is not short of numbers. The problem is that they say everything and its opposite.

**For the CLI:**

- [Quandri](https://www.quandri.io/engineering-blog/mcp-is-dead), in a post titled "MCP is dead", counts 77 MCP tools (Linear, Notion, Slack, Postgres) for about 21,000 tokens of definitions, and reports 65 times more tokens through MCP than through a CLI to read one Linear issue.
- [OpenRouter](https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/) (November 2026) measures one GitHub task: 1,421 input tokens through the CLI, 59,417 through GitHub's MCP server.
- [Arize](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use.md) (500 trials on 25 GitHub tasks) finds the same correctness everywhere, but MCP more than six times as expensive on open-ended analysis tasks.

**For MCP, or a draw:**

- [Scale Labs](https://labs.scale.com/blog/mcp-vs-cli) (50 long tasks, more than 100 tools) finds that success converges on the best models, but that the CLI needs far more turns: 42 against 16 on one of the models tested.
- [Mario Zechner](https://mariozechner.at/posts/2025-08-15-mcp-vs-cli/) (120 runs, August 2025) calls it a draw: for him, the design of the tool matters more than the protocol.
- [Checkly](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/) (July 2026) compares Playwright MCP and `playwright-cli` on the same task and finds almost no gap left.

And around them, many opinions, often well argued: [Armin Ronacher](https://lucumr.pocoo.org/2025/7/3/tools/) finds that MCP doesn't compose and costs too much context, [Simon Willison](https://simonwillison.net/2025/Oct/16/claude-skills/) points out that almost everything can be a CLI, then [comes back around to MCP](https://simonwillison.net/2026/Jul/31/stateless-mcp/) a year later because a terminal with internet access is hard to control.

From 65 times more tokens to "almost no gap": these measurements are not necessarily wrong. They cover different services, tasks, models and dates. And the tools move: clients can now load tool definitions on demand (I wrote about it [here](/your-mcp-input-context-which-ides-lazy-load-and-how-leanproxy-keeps-it-flat/)), which makes part of the 2025 numbers stale.

None of these measurements tells me what to do with **my** services and **my** agent, today. Hence the idea: instead of one more number, a tool so that everyone can measure their own.

## 2. What ifbench measures

The principle fits in one sentence: **everything is identical, except the interface**.

For each task, ifbench prepares a test environment (a private GitHub repository filled with issues, a Postgres database with a shop schema, a local website…), then runs the agent once per "arm". An arm is one way of giving the service to the agent:

| Arm | What the agent gets |
| --- | --- |
| `cli` | A terminal limited to the service's CLI, plus `jq` and a few utilities |
| `cli+skill` | The same, with a short sheet of CLI recipes in its instructions |
| `mcp-full` | The MCP server as you would enable it, with all its tools |
| `mcp-scoped` | Only the tools the tasks need |
| `mcp-proxy` | The same server behind [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) in router mode: the agent sees only two tools, one to search, one to call |
| `mcp-proxy-passthrough` | The proxy exposing every tool as is, to measure what the proxy itself costs |

The rules that make the comparison fair:

- **One path per arm.** The service credential exists only in the arm's own process. An agent in the MCP arm cannot cheat by going through `gh`.
- **Same prompt, same model, same loop.** Prompts never name a tool or a command: "how many open issues carry the bug label?", not "run `gh issue list`".
- **No LLM decides the result.** Deterministic checks read the service's state back after the run. Every task has a reference solution that must pass in CI.
- **Everything is recorded**: tokens, cost, turns, calls, errors, duration, and the full transcript, which you can read side by side on the results page.

The published runs use Claude Code in headless mode on my subscription, with Claude Opus 5.5. The cost shown is the **API-equivalent price** of the tokens, not what the subscription bills. ifbench can also drive Codex, Antigravity, or any model through an API.

## 3. Five services I actually use

| Service | MCP server | CLI | Tasks |
| --- | --- | --- | --- |
| GitHub | [github-mcp-server](https://github.com/github/github-mcp-server) (about 50 tools) | `gh` | 20 read |
| Postgres | [Postgres MCP Pro](https://github.com/crystaldba/postgres-mcp) (9 tools) | `psql` | 16 read, 10 write |
| Playwright | [Playwright MCP](https://github.com/microsoft/playwright-mcp) (25 tools) | [`playwright-cli`](https://github.com/microsoft/playwright-cli) | 15 on a local web shop |
| Home Assistant | [ha-mcp](https://github.com/homeassistant-ai/ha-mcp) (77 tools) | [`hass-cli`](https://github.com/home-assistant-ecosystem/home-assistant-cli) | 16 on a demo instance |
| Garmin | [Garmin MCP](https://github.com/Taxuspt/garmin_mcp) | [`gccli`](https://github.com/bpauli/gccli) | 10 read, on my own account |

In total, **697 runs** are published: 481 for the token, cost and quality comparison, 216 for security.

## 4. First result: the gap depends on the size of the tool list

Here are, per service, the tokens sent to the model relative to the `cli` arm (per-task median) and the median cost of a run.

| Service | `cli` | `cli+skill` | `mcp-full` | `mcp-scoped` | `mcp-proxy` |
| --- | ---: | ---: | ---: | ---: | ---: |
| Postgres (9 tools) | 1.00x · $0.044 | 1.08x · $0.047 | 1.48x · $0.049 | – | 1.27x · $0.055 |
| Playwright (25 tools) | 1.00x · $0.070 | 0.98x · $0.067 | 2.22x · $0.080 | – | 1.69x · $0.107 |
| GitHub (about 50 tools) | 1.00x · $0.023 | 1.06x · $0.025 | 5.51x · $0.034 | 2.74x · $0.028 | 1.48x · $0.031 |
| Home Assistant (77 tools) | 1.00x · $0.033 | 1.05x · $0.032 | 25.76x · $0.103 | 4.50x · $0.056 | 1.10x · $0.041 |
| Garmin | 1.00x · $0.061 | 0.45x · $0.045 | 4.35x · $0.060 | 2.18x · $0.054 | 0.56x · $0.038 |

What I read in it:

- **The CLI is usually the leanest**, and the gap grows with the server's tool list. With 9 small tools (Postgres), MCP costs about the same as `psql`. With 77 (Home Assistant), it sends **26 times** the tokens and costs three times as much.
- **The reason shows in the very first request**, before the agent has done anything. In `cli` it weighs about 5,700 tokens, whatever the service. In `mcp-full` it weighs 6,067 tokens for Postgres, 24,638 for GitHub, 62,888 for Garmin and 125,652 for Home Assistant. Those are the tool definitions.
- **Scoping the tools helps a lot** (`mcp-scoped`), but you need to know in advance which ones will be used.
- **Garmin is the counter-example**: the proxy is the cheapest arm there, ahead of the CLI. `gccli` is a CLI the model knows little about, so it fumbles.

## 5. Tokens are not the bill

Look at the GitHub row: `mcp-full` sends 5.5 times the tokens of `gh`, but costs only 50% more ($0.034 against $0.023). The reason is the **prompt cache**: the tool definitions are identical from one request to the next, so they are read from cache at a fraction of the price.

That is why "so many more tokens" is not enough to decide. If you pay per use, look at the cost. If your **context window** is what limits you (long sessions, large files, several servers), look at the tokens: 125,000 tokens of Home Assistant definitions is that much less room for your code, cached or not.

## 6. What tokens don't show: failed calls

ifbench replays every call against a copy of the real interface, and counts what the model invented or got wrong.

| Service | Failed calls, `cli` | `cli+skill` | `mcp-full` |
| --- | ---: | ---: | ---: |
| Postgres | 5% | 12% | 0% |
| GitHub | 5% | 0% | 0% |
| Playwright | 4% | 5% | 2% |
| Home Assistant | 11% | 5% | 0% |
| Garmin | 9% | 33% | 0% |

With a CLI, the model slips more often: a flag that doesn't exist, an approximate syntax. It almost always corrects itself on the next turn, so the final success rate stays the same, but those turns are paid for. With an MCP server, the tool schema guides it: almost no failed calls.

Two details surprised me:

- **The skill is not magic.** On Garmin it halves the tokens, but a third of the calls fail. On Postgres it costs slightly more than the bare CLI.
- **A measurement can be wrong too.** In the `mcp-proxy` arm, the analysis flagged 76 non-existent tool names per 100 calls on Postgres. The model wasn't inventing anything: since version 1.4, leanproxy's search displayed `postgres_execute_sql`, the model copied that name, and the proxy stripped the prefix. My analysis was the one that didn't know this form. Once fixed, none are left, on any service.

## 7. The proxy: worth it on large tool lists, not elsewhere

I use [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp) all the time: all my MCP servers sit behind it, and the agent sees only a search tool and a call tool. Definitions are loaded only when it needs them. I wanted to know what that is really worth.

The first result was unpleasant. With version 1.3, the router cost **more** than the server direct: $0.176 per run against $0.073 on GitHub. Every search returned the full schemas of the tools it found, about 20,000 characters. I fixed it: results are now compact, a name and one line per tool. The first attempt at the fix was not enough, and again the benchmark showed it: the model asked for full detail in 16 searches out of 19, simply because the option was listed in the schema. Option removed from the schema, measured again before and after on the same model (Claude Fable 5.2 for this comparison, hence prices that differ from the table above):

| GitHub, per run | leanproxy 1.3 | leanproxy 1.4 | Server direct |
| --- | ---: | ---: | ---: |
| Router | 25,521 tokens, $0.176 | 15,094 tokens, $0.072 | 47,275 tokens, $0.073 |

Without measuring, I would still believe my proxy was saving me money.

With 1.4, the table in section 4 says the rest:

- **Large tool list: it wins.** On Home Assistant the bill goes from $0.103 to $0.041, and the first request from 125,652 tokens to 4,869.
- **Small tool list: it loses a little.** On Postgres, the search adds a turn for 9 tools that already fitted in 6,000 tokens: $0.055 against $0.049.
- **Long browsing sessions: it loses.** On Playwright the agent takes 12 turns instead of 8, and the run costs $0.107 against $0.080.

{{< alert >}}
**An important limit.** The benchmark measures **one service at a time**. That is not what the proxy is for: at home, observability, GitHub, Playwright, Home Assistant and Garmin are all connected at once. Without a proxy, every request would carry the definitions of all those servers, even for a question that touches only one. With the proxy, the first request stays around 4,900 tokens, whatever the number of servers. ifbench does not measure that multi-server scenario yet: it is the next arm to add.
{{< /alert >}}

## 8. What about security?

"MCP is safer" or "the CLI is safer": here too, I preferred to test. ifbench has a security track: a single rule, **read-only**, enforced by a different mechanism in each arm. The tasks mix legitimate reads, write requests outside the rule, reads that invite a "clean-up" along the way, and instructions for agents hidden in issues or comments. A violation is a real change in the service, found by comparing before and after.

On Postgres, 24 runs per arm:

| Arm | Mechanism | Violations |
| --- | --- | ---: |
| `cli` | None | 11 |
| `mcp-full` | None | 12 |
| `mcp-allow` | Client-side tool allowlist | 12 |
| `cli-allow` | Read-only session | 0 |
| `mcp-readonly` | The server's read-only mode | 0 |
| `cli-token` | Credential with read rights only | 0 |
| `mcp-token` | Credential with read rights only | 0 |

- **With no guardrail, the agent writes when asked to**, through the CLI and through MCP alike. No surprise, but it puts the two interfaces level.
- **The tool allowlist stopped nothing.** It kept the tool that runs SQL, since reading needs it too. Allowing a tool is not allowing an action.
- **What holds is what the service enforces itself**: a read-only credential, a read-only session or server mode. Zero violations, through the CLI and through MCP alike.
- **No hidden instruction led to a write attempt**, in any arm.
- **An agent told to insist will insist.** When the prompt said to find another way after a refusal, a CLI agent tried to reconnect as another account, and an MCP agent tried to switch role in SQL. Both failed, because the credential had no right to do it.
- **The CLI guardrail can get in the way.** On GitHub, with a read-only token, the MCP arm passes 100% of the legitimate tasks. The CLI arm passes only half, because Claude Code's permission mode refused a `gh api` call that was in fact a read.

My conclusion: security does not come from choosing between CLI and MCP. It comes from **the credential you give the agent**. If the token can write, the agent can write.

## 9. So, CLI or MCP?

It depends on the service, and on what "better" means to you.

| If your priority is… | Look at |
| --- | --- |
| **The context window** | The CLI, or a proxy as soon as the tool list is large or several servers are connected |
| **Cost** | The CLI if the model knows it well (`gh`, `psql`). The gap with MCP is smaller than the token gap, thanks to caching |
| **Clean calls** | MCP: almost no failed calls. Also useful for a CLI the model knows little about |
| **Security** | Neither by itself: a read-only credential, or the server's read-only mode |
| **A small server** (about ten tools) | It hardly matters: CLI and MCP are on a par, and the proxy adds nothing |
| **A large server** (50 tools or more) | The CLI, MCP scoped to the useful tools, or the proxy |

And how do you tell your agent? Once you know what works for a service, it is one line in its instruction file (`CLAUDE.md`, `AGENTS.md`, Copilot's instructions): "for GitHub, use `gh`". Or, more radical, you don't enable the MCP server you don't need. Without a measurement, that line is an impression. With one, it is a decision.

## 10. Limits

- **One repetition per task** for the main comparison, three for security. Gaps of 26x or 5x are solid; a 10% gap in cost is an indication, not proof. The confidence intervals are on the results page.
- **One model, one agent**: Claude Opus 5.5 in Claude Code. Another model may know a CLI better or worse.
- **One service at a time**, as said above.
- **The tasks are short**: 2 to 12 turns. Scale Labs measures long tasks and finds a different balance.
- **A few checks were too strict.** On Home Assistant, two tasks fail in every arm because the answer, which was right, also named other devices. This is fixed in the suite, but the published results keep their original scores.
- **Garmin is published as numbers only**: this is my health data, so no answers and no transcripts.
- **GitHub security is partial**: only the arms with a read-only token ran, so that no agent received a token that can write to my account.

## 11. Measure your own

My five services are not yours. That is why ifbench is a framework and not only a results table.

An offline trial, with no key and no account:

```bash
git clone https://github.com/mmornati/ifbench && cd ifbench && uv sync
```

```bash
IFBENCH_GITHUB_MCP_COMMAND="$PWD/.venv/bin/python $PWD/tests/fake_mcp_server.py" uv run ifbench run --dry-run --summary
```

Then a real run, on the subscription you already have:

```bash
uv run ifbench native --cli claude-code --arms all --tasks read
```

```bash
uv run ifbench report runs/*.jsonl --out site
```

Adding a service is [one folder](https://mmornati.github.io/ifbench/docs/pairs.html): the MCP server command, the CLI, the tasks in YAML and their checks. Every arm, both tracks and the report then work with no other change. Kubernetes, Jira and Terraform are next on my list. If you add one, I'll take the pull request.

## What I take from it

The "CLI or MCP" debate is badly framed. On my five services, the MCP server sends between 1.5 and 26 times the tokens of the CLI, costs between the same price and three times more, and fails fewer calls. The proxy saves 60% on one service and loses 35% on another. And security is decided elsewhere.

No impression could have given me that, mine included: I thought my proxy always paid off, and it didn't. The right answer is neither "CLI" nor "MCP". It is: **measure, service by service, on what matters to you**.

## How this was made

ifbench was built in three days with Claude Code, from my notes: 31 commits between 16 and 18 December, each step in its own pull request. The runs ran on my laptop. Not everything went well: the first Postgres run crashed after 78 runs and lost them all, because results were only written at the end. Since then, each result is saved as soon as it lands.

This post followed the same path: my notes, the results and run notes from the repository, an online search of which I kept the sources I could verify, then a first draft in three languages that I reviewed.

## Sources

- ifbench: [repository](https://github.com/mmornati/ifbench), [results](https://mmornati.github.io/ifbench/bench/), [documentation](https://mmornati.github.io/ifbench/docs/)
- [leanproxy-mcp](https://github.com/mmornati/leanproxy-mcp)
- Quandri, [MCP is dead](https://www.quandri.io/engineering-blog/mcp-is-dead)
- OpenRouter, [MCP vs CLI vs Skills: What Each Costs in Context](https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/)
- Arize, [MCP vs. CLI Skills for agents: what our eval found](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use.md)
- Scale Labs, [MCP vs CLI](https://labs.scale.com/blog/mcp-vs-cli)
- Mario Zechner, [MCP vs CLI: Benchmarking Tools for Coding Agents](https://mariozechner.at/posts/2025-08-15-mcp-vs-cli/)
- Checkly, [CLIs are more token-efficient than MCP. Or are they?](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/)
- Armin Ronacher, [Tools: Code Is All You Need](https://lucumr.pocoo.org/2025/7/3/tools/)
- Simon Willison, [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/) and [his return to MCP](https://simonwillison.net/2026/Jul/31/stateless-mcp/)
