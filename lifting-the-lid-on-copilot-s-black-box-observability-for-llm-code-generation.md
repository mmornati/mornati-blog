---
title: "Lifting the Lid on Copilot's Black Box: Observability for LLM Code Generation"
url: https://blog.mornati.net/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation/
author: Marco Mornati
date: 2026-06-15
language: en
description: "Which tools did Copilot call, in what order and with what context? Two ways to find out: the debug views of VS Code and an OpenTelemetry pipeline with the Aspire dashboard."
tags: ["ai","debugging","observability","llm","copilot","open-telemetry"]
translations:
  it: https://blog.mornati.net/it/dentro-la-scatola-nera-di-copilot-losservabilita-della-generazione-di-codice.md
  fr: https://blog.mornati.net/fr/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation.md
---

# Lifting the Lid on Copilot's Black Box: Observability for LLM Code Generation

## Introduction: The Black Box of AI Code Generation

When you ask GitHub Copilot to write a function, refactor a module, or explain a complex piece of code, the response you get is the output of a probabilistic model. Unlike a traditional deterministic program—where the same input always produces the same output—an LLM (Large Language Model) generates each token based on a probability distribution over its vocabulary. The same prompt can yield different completions across invocations, and the internal reasoning that led to a particular choice of tool or sequence of steps is opaque.

This black‑box nature poses a fundamental challenge for developers who need to trust, debug, or audit Copilot’s behaviour. How do you know which tools the LLM actually invoked? How was the prompt assembled from your context and your question? Did the agent follow the intended chain of thought, or did it take a shortcut that could lead to an incorrect deployment or a security risk?

Observability offers a way to lift the lid on that black box. By capturing structured telemetry—traces, spans, and attributes—we can see exactly what the LLM did: which tools were called, in what order, with what parameters, and how the final response was constructed. This article presents two practical approaches to gaining that visibility: the built‑in debug tools in VS Code and a full‑fledged OpenTelemetry (OTEL) pipeline. Both are accessible to senior developers and can be set up with minimal overhead.

## Understanding LLM "Thinking" vs. Observability

### What "Thinking" Means for a Probabilistic Model

It is tempting to anthropomorphize LLMs and talk about them “thinking” or “reasoning.” In reality, an LLM does not reason in the human sense; it generates token sequences by repeatedly sampling from a probability distribution conditioned on the input prompt and the tokens generated so far. The “thinking” we can observe is not the internal token‑by‑token process (which remains hidden unless we explicitly capture the raw prompt and response text), but rather the high‑level decisions the model makes about which tools to invoke, in what order, and how to assemble context.

For example, when a user asks “Deploy to production,” the LLM might decide to call a `bash` tool to run a deployment script, then call a `read_bash` tool to check the output, and finally invoke an enterprise skill that enforces a deployment approval workflow. Each of these steps is a discrete action that can be recorded in a trace. The chain‑of‑thought prompting that sometimes appears in the response (e.g., “First, I will check the current branch…”) is part of the generated text; it is not directly visible as a separate span unless you have enabled content capture and the LLM includes it in the response.

### What Observability Reveals (and What It Doesn't)

**Visible:**

*   Which tools were called, in what order, and with what parameters (e.g., the command string passed to `bash`).
    
*   How the prompt was constructed from the user’s input, the current editor context, and any retrieved files or snippets.
    
*   Agent invocations: which agent was used and the operation type (`invoke_agent`, `chat`, `execute_tool`).
    
*   Timing information: how long each tool call or agent step took.
    

**Not visible:**

*   The internal token‑by‑token generation process (unless content capture is enabled, which records the full prompt and response text).
    
*   Why the LLM chose one tool over another—only the outcome is recorded. For instance, you can see that `bash` was called, but not that it was selected because the LLM “thought” it was the most appropriate tool.
    
*   The probability distribution or confidence scores for each token. Those are not exposed in the current Copilot instrumentation.
    

Understanding these boundaries is critical: observability gives you a detailed log of what happened, but it does not explain the model’s internal reasoning. It is a diagnostic tool, not a mind‑reading device.

## Method 1: VS Code's Built-in LLM Debug Tools

VS Code has [two debug views](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view) that let you inspect a chat session and see how your prompts and context were processed. Open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`), then run one of these commands:

*   **“Developer: Open Agent Debug Logs”** shows the events of a session in chronological order: model requests, tool calls, their inputs and outputs. It also has a flow chart of the agents, and can export the session to an OpenTelemetry JSON file.
    
*   **“Developer: Show Chat Debug View”** shows the details of each request to the model: system prompt, user prompt, context, tool definitions, response and tool responses.
    

These views are very useful when you want to see exactly what context was included, or verify that a particular instruction was followed. They also have limits:

*   They work on one session at a time, on your machine.
    
*   They do not aggregate metrics across sessions or users, and there is no history to query.
    
*   They exist only in VS Code, not in the Copilot desktop app or other editors.
    

When to use this approach: when you need a fast check without any dependency, for example to confirm that the LLM sees the correct file contents, or to find out why a prompt was misinterpreted. To compare sessions and keep the data, you need the full observability pipeline.

## Method 2: Full Observability with OpenTelemetry (Deep Dive)

### Architecture Overview

The recommended architecture for capturing Copilot telemetry is:

```plaintext
Copilot (VS Code or Desktop App)
    → OTLP Exporter (gRPC or HTTP)
    → OpenTelemetry Collector
    → Aspire Dashboard (or other backend)
```

Copilot, when configured to export OpenTelemetry data, sends traces and spans to an OTLP endpoint. The OpenTelemetry Collector receives these traces, processes them (batch, filter, enrich), and forwards them to a visualization backend. For local development, the Aspire Dashboard (part of .NET Aspire) provides a simple, self‑contained UI that displays traces, spans, and metrics.

Key environment variables control this pipeline:

*   `COPILOT_OTEL_ENABLED`: set to `true` to enable OpenTelemetry export.
    
*   `OTEL_EXPORTER_OTLP_ENDPOINT`: the URL of the OTLP receiver (e.g., `http://localhost:4318`). The default protocol is HTTP; for gRPC, set `COPILOT_OTEL_PROTOCOL` to `grpc` and use port `4317`.
    
*   `COPILOT_OTEL_CAPTURE_CONTENT`: set to `true` to include the full prompt and response text in span attributes. **Use with caution**—this can generate very large traces and may expose sensitive code.
    

> **Note:** These options move fast: check them against the official VS Code page, [Monitor agent usage with OpenTelemetry](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents). In December 2026 it documents two families of settings. `github.copilot.chat.otel.*`, used here, covers the local and extension‑hosted sessions; the local ones are deprecated, with removal announced for February 2027. `chat.agentHost.otel.*`, still experimental, covers the new Agent Host sessions, with the same `enabled`, `exporterType`, `otlpEndpoint` and `captureContent` keys.

### Configuration: VS Code

In VS Code, you configure OpenTelemetry through the `settings.json` file. Add the following keys under `github.copilot.chat.otel.*`:

```json
{
  "github.copilot.chat.otel.enabled": true,
  "github.copilot.chat.otel.exporterType": "otlp-http",
  "github.copilot.chat.otel.otlpEndpoint": "http://localhost:4318",
  "github.copilot.chat.otel.captureContent": true
}
```

Replace the endpoint with your collector’s address. To use gRPC, set `exporterType` to `otlp-grpc` and change the port to `4317`. Leave `captureContent` to `false` if you do not want prompts and code in your traces.

If no trace arrives after a chat request, run “Developer: Reload Window” and try again.

### Configuration: Copilot Desktop App (macOS)

For the Copilot desktop app, I found no official page about OpenTelemetry. What follows gives it the same environment variables as VS Code, with a LaunchAgent plist file. This is a macOS‑specific approach; Windows and Linux users should refer to the platform alternatives (see the Practical Considerations section).

**Step‑by‑step plist creation:**

1.  Create a plist file at `~/Library/LaunchAgents/com.github.copilot.otel.plist` with the following content:
    

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.github.copilot.otel</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/bin/open</string>
        <string>/Applications/GitHub Copilot.app</string>
    </array>
    <key>EnvironmentVariables</key>
    <dict>
        <key>COPILOT_OTEL_ENABLED</key>
        <string>true</string>
        <key>OTEL_EXPORTER_OTLP_ENDPOINT</key>
        <string>http://localhost:4318</string>
        <key>COPILOT_OTEL_CAPTURE_CONTENT</key>
        <string>false</string>
    </dict>
    <key>RunAtLoad</key>
    <true/>
</dict>
</plist>
```

2.  Quit the Copilot desktop app, then load the LaunchAgent:
    
    ```bash
    launchctl load ~/Library/LaunchAgents/com.github.copilot.otel.plist
    ```
    
    `RunAtLoad` opens the app with the variables.
    

The variables only reach the app when the LaunchAgent starts it, so quit the app before loading the file. To check that they are set, look at the environment of the process with `ps eww $(pgrep -f "GitHub Copilot")`.

**Note:** This method only works on macOS. For Windows, set system‑wide environment variables via “System Properties → Environment Variables” or use a startup script. For Linux, use a systemd service override or a shell wrapper that exports the variables before launching the app.

### Local Collector Setup with Docker

To collect and visualize traces locally, you need an OpenTelemetry Collector and a dashboard. The simplest setup uses Docker Compose with the OpenTelemetry Collector Contrib distribution and the Aspire Dashboard.

Create a `docker-compose.yml` file:

```yaml
services:
  otel-collector:
    image: otel/opentelemetry-collector-contrib:latest
    command: ["--config=/etc/otel-collector-config.yaml"]
    volumes:
      - ./otel-collector-config.yaml:/etc/otel-collector-config.yaml:ro
    ports:
      - "127.0.0.1:4317:4317"   # gRPC
      - "127.0.0.1:4318:4318"   # HTTP
    depends_on:
      - aspire-dashboard

  aspire-dashboard:
    image: mcr.microsoft.com/aspire/dashboard:latest
    ports:
      - "127.0.0.1:18888:18888"   # Dashboard UI
    environment:
      # No login: fine on localhost only
      ASPIRE_DASHBOARD_UNSECURED_ALLOW_ANONYMOUS: "true"
```

Now create the collector configuration file `otel-collector-config.yaml`:

```yaml
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: "0.0.0.0:4317"
      http:
        endpoint: "0.0.0.0:4318"

processors:
  batch:
    timeout: 1s
    send_batch_size: 1024

connectors:
  span_metrics:
    dimensions:
      - name: gen_ai.operation.name
        default: unknown
      - name: gen_ai.tool.name
        default: unknown
      - name: github.copilot.tool.parameters.skill_name
        default: unknown

exporters:
  otlp/aspire:
    endpoint: "aspire-dashboard:18889"   # OTLP gRPC port of the dashboard container
    tls:
      insecure: true

  debug:
    verbosity: basic

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [batch]
      exporters: [otlp/aspire, span_metrics, debug]
    metrics:
      receivers: [otlp, span_metrics]
      processors: [batch]
      exporters: [otlp/aspire]
```

Key dimensions for LLM observability:

*   `gen_ai.operation.name`: identifies the type of LLM operation (`invoke_agent`, `chat`, `execute_tool`).
    
*   `gen_ai.tool.name`: the name of the tool called (e.g., `read_file`, `file_search`, `bash`).
    
*   `github.copilot.tool.parameters.skill_name`: for enterprise skills, the name of the skill invoked.
    

The [`span_metrics` connector](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/connector/spanmetricsconnector/README.md) (called `spanmetrics` in older versions) generates metrics from trace data: it is an exporter of the traces pipeline and a receiver of the metrics pipeline. It lets you track tool usage frequency and operation types over time.

### Starting and Verifying the Setup

1.  Run `docker compose up` in the directory containing the `docker-compose.yml` file.
    
2.  Wait for the collector and dashboard to start (check logs for “Everything is ready”).
    
3.  Open the Aspire Dashboard at `http://localhost:18888`.
    
4.  In VS Code or the Copilot desktop app (with OTEL enabled), start a chat or use Copilot features. You should see traces appearing in the dashboard within a few seconds.
    

The dashboard will show a list of traces. Clicking on a trace reveals a waterfall view of spans, each with its attributes. In the example below, the root span `invoke_agent` has a child span for each model call (`chat`) and each tool call (`execute_tool`). The span attributes will include the parameters passed to the tool, the duration, and (if content capture is enabled) the full prompt and response text.

![Trace of one Copilot request in the Aspire dashboard: an invoke_agent span of 17 seconds with its embeddings, chat and execute_tool child spans](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860075/blog/blog/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation/00-36dfb6ae-e059-4779-bfb3-bee7cd22f303.png.png)

## Understanding the Trace Data

### What Each Span Represents

A typical Copilot trace contains the following span hierarchy:

*   **Root span**, `invoke_agent <agent>`: one agent run. Its attributes include `gen_ai.operation.name` (`invoke_agent`), `gen_ai.agent.name` and `gen_ai.conversation.id`, the identifier of the session.
    
*   **Child spans**:
    
    *   `chat <model>`: one call to the model, with `gen_ai.request.model`, `gen_ai.usage.input_tokens` and `gen_ai.usage.output_tokens`.
        
    *   `execute_tool <tool>`: one tool call, with `gen_ai.tool.name`. With content capture on, `gen_ai.tool.call.arguments` and `gen_ai.tool.call.result` hold the parameters and the result.
        
    *   For a skill, `github.copilot.tool.parameters.skill_name` holds its name.
        
*   **Subagents**: a new `invoke_agent` span, under the `execute_tool` span that started it.
    
*   **MCP tool calls**: `execute_tool` spans too, with `github.copilot.tool.parameters.mcp_tool_name`.
    

> **Note:** The attribute names may change with the Copilot version. For the up‑to‑date list, see the [official page](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents).

### Interpreting the "Thinking" Flow

By reading the sequence of spans in a trace, you can reconstruct the LLM’s decision path. Consider this example:

1.  User asks: “Deploy to production.”
    
2.  Root span: `invoke_agent`.
    
3.  Child span: `execute_tool bash` with command `git status`.
    
4.  Child span: `execute_tool read_bash` with output “On branch main, clean working tree.”
    
5.  Child span: `execute_tool bash` with command `./deploy.sh`.
    
6.  Child span: `execute_tool` with the enterprise skill `deploy_approval`.
    

From this trace, you can see that the LLM first checked the current branch, then decided to run a deploy script, and finally invoked an approval skill. If content capture is enabled, the attributes also give you the exact commands and parameters, the prompt that led to each tool call and the response that generated the next step.

This flow is not a record of the model’s internal “thoughts” but a precise log of the actions it took. It is invaluable for debugging unexpected behaviour, such as when the LLM calls a tool you did not intend or skips a critical validation step.

### Metrics from Traces

The `span_metrics` connector in the collector produces two metrics from the traces, `traces.span.metrics.calls` and `traces.span.metrics.duration`, split by the dimensions above. Copilot also sends its own metrics, such as `gen_ai.client.token.usage` and `copilot_chat.tool.call.count`. You can see them in the Aspire dashboard, or export them to Prometheus and Grafana. For example:

*   **Tool call count** by `gen_ai.tool.name`: how often each tool was used.
    
*   **Operation type distribution** by `gen_ai.operation.name`: proportion of `chat`, `invoke_agent` and `execute_tool` spans.
    
*   **Skill invocation frequency** by `github.copilot.tool.parameters.skill_name`: which enterprise skills are most used.
    
*   **Duration percentiles** for tool calls and chat sessions.
    

These aggregated metrics help you understand usage patterns and identify performance bottlenecks or unexpected tool usage across your team.

## Practical Considerations

### Performance Impact

Enabling OpenTelemetry export adds minimal overhead when content capture is off—the exporter batches spans and sends them asynchronously. However, enabling `COPILOT_OTEL_CAPTURE_CONTENT` can generate very large traces (prompts and responses can be thousands of tokens). This can increase memory usage in the collector and network bandwidth.

**Recommendation:** Enable content capture only during targeted debugging sessions, not continuously. Use the `batch` processor in the collector to reduce the number of outgoing requests. For production use, consider sampling traces (e.g., keep 1% of traces) to reduce volume.

### Security and Privacy

The Docker Compose file above publishes the ports on `127.0.0.1` only, and the dashboard has no login. This is acceptable for local development, but if you run the collector on a shared or production machine, you should:

*   Restrict network access, and remove `ASPIRE_DASHBOARD_UNSECURED_ALLOW_ANONYMOUS` to get the login token back.
    
*   Add TLS encryption and an API key for the OTLP receiver.
    
*   Use authentication middleware in the collector.
    

Content capture includes potentially sensitive code, secrets, or proprietary information. Be mindful of data retention policies—consider setting a TTL on the collector’s memory or using a database that supports automatic deletion. Never leave content capture enabled in a shared environment without auditing what is being recorded.

### Cross-Platform Limitations

*   **VS Code configuration** works identically on Windows, macOS, and Linux via `settings.json`.
    
*   **Copilot desktop app**: the LaunchAgent approach is macOS‑only. On Windows, set environment variables via System Properties → Environment Variables (system‑wide) or use a batch script that launches the app with `set COPILOT_OTEL_ENABLED=true`. On Linux, use a systemd service override with `Environment=` directives, or a shell wrapper that exports the variables before running the app.
    
*   **Collector and dashboard**: Docker Compose works on all platforms. If VS Code runs inside a dev container, `localhost` is the container itself: use `host.docker.internal` for the OTLP endpoint.
    

## Advanced Topics and Alternatives

### Alternative Visualization Tools

The Aspire Dashboard is convenient for local development, but you can replace it with any OpenTelemetry‑compatible backend:

*   **Jaeger**: a classic distributed tracing tool with powerful query capabilities and service dependency graphs. It receives OTLP directly, so keep the `otlp` exporter and change the endpoint.
    
*   **Zipkin**: similar to Jaeger, with a simpler UI.
    
*   **Grafana Tempo**: a scalable, cost‑efficient trace storage backend that integrates with Grafana for dashboards.
    

Trade‑offs: Aspire offers the simplest setup (single Docker image), while Jaeger and Tempo provide richer querying and aggregation features, especially for large trace volumes. For a team setting, consider using Grafana Tempo with the Grafana stack for unified metrics, logs, and traces.

### Correlating Traces to Chat Sessions

To debug a specific user interaction, you need to map the trace to the chat session. The Copilot instrumentation puts a `gen_ai.conversation.id` on the spans, next to the trace ID. You can search for this ID in the dashboard or export traces to a log aggregation system. If your collector is configured to log span data, you can grep for the session ID in the collector’s output.

For deeper correlation, add your own attributes with the `OTEL_RESOURCE_ATTRIBUTES` variable (a team or a machine name, for example).

### Extending to Custom Agents and MCP Servers

If you have built custom agents or MCP servers that interact with Copilot, you can instrument them with OpenTelemetry to get end‑to‑end traces. For example:

*   Add span attributes to your MCP server’s tool handlers using the OpenTelemetry SDK for your language (Python, Node.js, Go, etc.).
    
*   If the request reaches your server with a `traceparent` header (HTTP), use it as the parent of your spans.
    
*   Send your spans to the same collector, and check that they appear under the Copilot trace.
    

This allows you to see the full journey: from the user’s question, through Copilot’s tool selection, to your custom logic and back.

## Summary and Recommendations

**When to use VS Code built‑in debug tools:**

*   Quick, one‑off debugging of a single chat interaction.
    
*   No external dependencies—works out of the box.
    
*   Limited to one session at a time, without metrics or history.
    

**When to use the full OTEL setup:**

*   You want to keep the traces and compare the sequence of tool calls between sessions.
    
*   You want to aggregate metrics across multiple sessions or users.
    
*   You are debugging complex interactions involving enterprise skills or MCP tools.
    
*   You are building custom agents and need end‑to‑end trace correlation.
    

**Quick start guide for VS Code users:**

1.  Add the four `github.copilot.chat.otel.*` settings to your `settings.json`.
    
2.  Run the Docker Compose setup from the Local Collector Setup section.
    
3.  Start using Copilot—traces appear in Aspire Dashboard at `http://localhost:18888`.
    

**Full setup for teams:**

*   Deploy the OpenTelemetry Collector as a shared service (e.g., in a Kubernetes cluster or on a VM).
    
*   Use a scalable backend like Grafana Tempo or Jaeger.
    
*   Enable content capture only on demand, and implement retention policies.
    
*   Instrument custom agents and MCP servers for unified observability.
    

**Next steps:**

*   Experiment with content capture to see the full prompt/response in traces.
    
*   Build metric dashboards in Grafana using the `span_metrics` dimensions.
    
*   Extend the setup to cover your own tools and agents.
    

By lifting the lid on Copilot’s black box, you gain the confidence to trust its outputs, diagnose failures, and optimise your AI‑assisted development workflow.

## Sources

*   [OpenTelemetry Documentation](https://opentelemetry.io/docs/) — used for collector configuration and OTLP protocol details.
    
*   [Monitor agent usage with OpenTelemetry, VS Code](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents): settings, environment variables, spans and metrics.
    
*   [Aspire dashboard, standalone mode](https://aspire.dev/dashboard/standalone/): image, ports and login.
    
*   [OpenTelemetry Collector Contrib](https://github.com/open-telemetry/opentelemetry-collector-contrib) — reference for the `span_metrics` connector and batch processor.
    
*   [Debug chat interactions, VS Code](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view): the two debug views.

*Correction, 31 December 2026: the settings, the collector configuration, the span names and the debug commands of the first version did not match the official documentation. They have been corrected from it.*
