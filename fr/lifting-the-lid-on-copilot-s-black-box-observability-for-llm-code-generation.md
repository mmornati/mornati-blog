---
title: "Soulever le couvercle de la boîte noire de Copilot : l'observabilité de la génération de code"
url: https://blog.mornati.net/fr/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation/
author: Marco Mornati
date: 2026-06-15
language: fr
description: "Quels outils Copilot a-t-il appelés, dans quel ordre et avec quel contexte ? Deux façons de le savoir : les vues de débogage de VS Code et un pipeline OpenTelemetry avec le tableau de bord Aspire."
tags: ["ia","debogage","observabilite","llm","copilot","open-telemetry"]
translations:
  en: https://blog.mornati.net/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation.md
  it: https://blog.mornati.net/it/dentro-la-scatola-nera-di-copilot-losservabilita-della-generazione-di-codice.md
---

# Soulever le couvercle de la boîte noire de Copilot : l'observabilité de la génération de code

## Introduction : la boîte noire de la génération de code

Quand vous demandez à GitHub Copilot d'écrire une fonction, de refactoriser un module ou d'expliquer un code complexe, la réponse sort d'un modèle probabiliste. Un programme classique donne toujours le même résultat pour la même entrée. Un LLM (Large Language Model), lui, génère chaque token selon une distribution de probabilité sur son vocabulaire. Le même prompt peut donner des réponses différentes, et le raisonnement qui a mené au choix d'un outil ou d'une suite d'étapes reste opaque.

C'est un vrai problème pour qui doit faire confiance à Copilot, le déboguer ou l'auditer. Quels outils le LLM a-t-il vraiment appelés ? Comment le prompt a-t-il été construit à partir de votre contexte et de votre question ? L'agent a-t-il suivi les étapes prévues, ou pris un raccourci qui peut mener à un mauvais déploiement ou à une faille de sécurité ?

L'observabilité permet de soulever le couvercle. En capturant une télémétrie structurée (traces, spans et attributs), on voit ce que le LLM a fait : quels outils ont été appelés, dans quel ordre, avec quels paramètres, et comment la réponse a été construite. Cet article présente deux approches : les vues de débogage intégrées à VS Code, et un pipeline OpenTelemetry (OTEL) complet. Les deux se mettent en place sans gros effort.

## « Réflexion » du LLM et observabilité

### Ce que « réfléchir » veut dire pour un modèle probabiliste

Il est tentant de parler de « réflexion » ou de « raisonnement » pour un LLM. En réalité, il ne raisonne pas comme un humain : il génère des tokens l'un après l'autre, selon une probabilité qui dépend du prompt et des tokens déjà générés. Ce que l'on peut observer n'est pas ce processus interne, mais les décisions de haut niveau : quels outils appeler, dans quel ordre, et avec quel contexte.

Par exemple, si quelqu'un demande « Déploie en production », le LLM peut appeler un outil `bash` pour lancer un script de déploiement, puis `read_bash` pour lire le résultat, et enfin un skill d'entreprise qui impose une validation. Chacune de ces étapes est une action distincte, qui peut être enregistrée dans une trace. Le raisonnement qui apparaît parfois dans la réponse (« Je vais d'abord vérifier la branche… ») fait partie du texte généré : il n'a pas son propre span, et n'est visible que si la capture du contenu est activée.

### Ce que l'observabilité montre (et ne montre pas)

**Visible :**

* Quels outils ont été appelés, dans quel ordre et avec quels paramètres (par exemple la commande passée à `bash`).

* Comment le prompt a été construit à partir de la question, du contexte de l'éditeur et des fichiers récupérés.

* Les appels d'agents : quel agent a été utilisé, et le type d'opération (`invoke_agent`, `chat`, `execute_tool`).

* Les durées : combien de temps a pris chaque appel d'outil ou chaque étape.

**Non visible :**

* La génération interne token par token. La capture du contenu enregistre le prompt et la réponse, pas ce qui se passe entre les deux.

* Pourquoi le LLM a choisi un outil plutôt qu'un autre. Vous voyez que `bash` a été appelé, pas la raison de ce choix.

* La distribution de probabilité ou le score de confiance de chaque token : l'instrumentation actuelle de Copilot ne les expose pas.

Il est important de bien comprendre ces limites : l'observabilité donne un journal détaillé de ce qui s'est passé, pas le raisonnement interne du modèle. C'est un outil de diagnostic, pas une machine à lire dans les pensées.

## Méthode 1 : les vues de débogage de VS Code

VS Code a [deux vues de débogage](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view) pour inspecter une session de chat et voir comment vos prompts et votre contexte ont été traités. Ouvrez la palette de commandes (`Ctrl+Shift+P` ou `Cmd+Shift+P`), puis lancez l'une de ces commandes :

* **« Developer: Open Agent Debug Logs »** montre les événements d'une session dans l'ordre : requêtes au modèle, appels d'outils, entrées et sorties. La vue a aussi un schéma des agents, et peut exporter la session dans un fichier JSON OpenTelemetry.

* **« Developer: Show Chat Debug View »** montre le détail de chaque requête au modèle : prompt système, prompt utilisateur, contexte, définitions des outils, réponse et réponses des outils.

Ces vues sont très utiles pour voir exactement quel contexte a été envoyé, ou vérifier qu'une instruction a été suivie. Elles ont aussi des limites :

* Elles portent sur une session à la fois, sur votre machine.

* Elles n'agrègent pas de métriques entre sessions ou utilisateurs, et n'offrent pas d'historique à interroger.

* Elles n'existent que dans VS Code, pas dans l'application de bureau Copilot ni dans d'autres éditeurs.

Quand les utiliser : pour une vérification rapide, sans rien installer. Par exemple, pour confirmer que le LLM voit le bon contenu d'un fichier, ou comprendre pourquoi un prompt a été mal interprété. Pour comparer des sessions et garder les données, il faut le pipeline complet.

## Méthode 2 : l'observabilité complète avec OpenTelemetry

### L'architecture

```plaintext
Copilot (VS Code ou application de bureau)
    → Exporteur OTLP (HTTP ou gRPC)
    → OpenTelemetry Collector
    → Tableau de bord Aspire (ou autre backend)
```

Copilot envoie ses traces à une adresse OTLP. L'OpenTelemetry Collector les reçoit, les traite (regroupement, filtres, enrichissement) et les transmet à un outil de visualisation. En local, le tableau de bord Aspire est une interface simple et autonome qui affiche traces, spans et métriques.

Les principales variables d'environnement :

* `COPILOT_OTEL_ENABLED` : `true` pour activer l'export OpenTelemetry.

* `OTEL_EXPORTER_OTLP_ENDPOINT` : l'URL du récepteur OTLP (par exemple `http://localhost:4318`). Le protocole par défaut est HTTP ; pour gRPC, mettez `COPILOT_OTEL_PROTOCOL` à `grpc` et utilisez le port `4317`.

* `COPILOT_OTEL_CAPTURE_CONTENT` : `true` pour ajouter le texte complet des prompts et des réponses aux attributs des spans. **À utiliser avec prudence** : les traces deviennent très volumineuses et peuvent exposer du code sensible.

> **Note :** ces options évoluent vite : comparez-les à la page officielle de VS Code, [Monitor agent usage with OpenTelemetry](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents). En décembre 2026, elle documente deux familles de réglages. `github.copilot.chat.otel.*`, utilisée ici, concerne les sessions locales et celles des extensions ; les locales sont dépréciées, avec un retrait annoncé pour février 2027. `chat.agentHost.otel.*`, encore expérimentale, concerne les nouvelles sessions Agent Host, avec les mêmes clés `enabled`, `exporterType`, `otlpEndpoint` et `captureContent`.

### Configurer VS Code

Dans VS Code, tout se passe dans `settings.json`, avec les clés `github.copilot.chat.otel.*` :

```json
{
  "github.copilot.chat.otel.enabled": true,
  "github.copilot.chat.otel.exporterType": "otlp-http",
  "github.copilot.chat.otel.otlpEndpoint": "http://localhost:4318",
  "github.copilot.chat.otel.captureContent": true
}
```

Remplacez l'adresse par celle de votre collecteur. Pour gRPC, mettez `exporterType` à `otlp-grpc` et le port à `4317`. Laissez `captureContent` à `false` si vous ne voulez pas de prompts ni de code dans vos traces.

Si aucune trace n'arrive après une question dans le chat, lancez « Developer: Reload Window » et réessayez.

### Configurer l'application de bureau Copilot (macOS)

Pour l'application de bureau Copilot, je n'ai pas trouvé de page officielle sur OpenTelemetry. Ce qui suit lui donne les mêmes variables d'environnement que VS Code, avec un fichier plist LaunchAgent. C'est propre à macOS ; pour Windows et Linux, voyez les considérations pratiques.

1. Créez le fichier `~/Library/LaunchAgents/com.github.copilot.otel.plist` avec ce contenu :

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

2. Quittez l'application Copilot, puis chargez le LaunchAgent :

    ```bash
    launchctl load ~/Library/LaunchAgents/com.github.copilot.otel.plist
    ```

    `RunAtLoad` ouvre l'application avec les variables.

Les variables n'arrivent à l'application que si c'est le LaunchAgent qui la lance : quittez-la donc avant de charger le fichier. Pour vérifier, regardez l'environnement du processus avec `ps eww $(pgrep -f "GitHub Copilot")`.

**Note :** sous Windows, définissez les variables dans « Propriétés système → Variables d'environnement » ou avec un script de démarrage. Sous Linux, utilisez un override de service systemd, ou un script qui exporte les variables avant de lancer l'application.

### Un collecteur local avec Docker

Pour collecter et voir les traces en local, il faut un OpenTelemetry Collector et un tableau de bord. Le plus simple est Docker Compose, avec la distribution Contrib du collecteur et le tableau de bord Aspire.

Créez un fichier `docker-compose.yml` :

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
      - "127.0.0.1:18888:18888"   # Interface du tableau de bord
    environment:
      # Pas de connexion : acceptable en localhost uniquement
      ASPIRE_DASHBOARD_UNSECURED_ALLOW_ANONYMOUS: "true"
```

Puis le fichier de configuration du collecteur, `otel-collector-config.yaml` :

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
    endpoint: "aspire-dashboard:18889"   # Port OTLP gRPC du conteneur Aspire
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

Les dimensions importantes pour un LLM :

* `gen_ai.operation.name` : le type d'opération (`invoke_agent`, `chat`, `execute_tool`).

* `gen_ai.tool.name` : le nom de l'outil appelé (par exemple `read_file`, `file_search`, `bash`).

* `github.copilot.tool.parameters.skill_name` : pour un skill, son nom.

Le [connecteur `span_metrics`](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/connector/spanmetricsconnector/README.md) (appelé `spanmetrics` dans les anciennes versions) génère des métriques à partir des traces : c'est un exporteur du pipeline des traces et un récepteur du pipeline des métriques. Il permet de suivre dans le temps l'usage des outils et les types d'opérations.

### Démarrer et vérifier

1. Lancez `docker compose up` dans le dossier du fichier `docker-compose.yml`.

2. Attendez que le collecteur et le tableau de bord démarrent (cherchez « Everything is ready » dans les logs).

3. Ouvrez le tableau de bord Aspire sur `http://localhost:18888`.

4. Dans VS Code ou dans l'application Copilot (avec OTEL activé), posez une question. Les traces doivent apparaître en quelques secondes.

Un clic sur une trace montre ses spans en cascade, chacun avec ses attributs. Dans l'exemple ci-dessous, le span racine `invoke_agent` a un span enfant pour chaque appel au modèle (`chat`) et pour chaque appel d'outil (`execute_tool`). On y trouve la durée, les paramètres de l'outil et, si la capture du contenu est activée, le texte complet du prompt et de la réponse.

![Trace d'une requête Copilot dans le tableau de bord Aspire : un span invoke_agent de 17 secondes et ses spans enfants embeddings, chat et execute_tool](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860075/blog/blog/lifting-the-lid-on-copilot-s-black-box-observability-for-llm-code-generation/00-36dfb6ae-e059-4779-bfb3-bee7cd22f303.png.png)

## Comprendre les données d'une trace

### Ce que représente chaque span

Une trace Copilot typique est organisée ainsi :

* **Le span racine**, `invoke_agent <agent>` : une exécution de l'agent. Ses attributs comprennent `gen_ai.operation.name` (`invoke_agent`), `gen_ai.agent.name` et `gen_ai.conversation.id`, l'identifiant de la session.

* **Les spans enfants** :

    * `chat <modèle>` : un appel au modèle, avec `gen_ai.request.model`, `gen_ai.usage.input_tokens` et `gen_ai.usage.output_tokens`.

    * `execute_tool <outil>` : un appel d'outil, avec `gen_ai.tool.name`. Si la capture du contenu est activée, `gen_ai.tool.call.arguments` et `gen_ai.tool.call.result` contiennent les paramètres et le résultat.

    * Pour un skill, `github.copilot.tool.parameters.skill_name` contient son nom.

* **Les sous-agents** : un nouveau span `invoke_agent`, sous le span `execute_tool` qui l'a lancé.

* **Les appels MCP** : des spans `execute_tool` aussi, avec `github.copilot.tool.parameters.mcp_tool_name`.

> **Note :** les noms des attributs peuvent changer avec la version de Copilot. La liste à jour est sur la [page officielle](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents).

### Lire le fil de la « réflexion »

En lisant les spans dans l'ordre, vous reconstituez le chemin suivi par le LLM. Par exemple :

1. L'utilisateur demande : « Déploie en production. »

2. Span racine : `invoke_agent`.

3. Span enfant : `execute_tool bash` avec la commande `git status`.

4. Span enfant : `execute_tool read_bash` avec la sortie « On branch main, clean working tree. »

5. Span enfant : `execute_tool bash` avec la commande `./deploy.sh`.

6. Span enfant : `execute_tool` avec le skill d'entreprise `deploy_approval`.

Cette trace montre que le LLM a d'abord vérifié la branche, puis lancé le script de déploiement, et enfin appelé le skill de validation. Si la capture du contenu est activée, les attributs donnent aussi les commandes et les paramètres exacts, le prompt qui a mené à chaque appel et la réponse qui a déclenché l'étape suivante.

Ce ne sont pas les « pensées » du modèle, mais un journal précis de ses actions. C'est précieux quand le LLM appelle un outil que vous n'attendiez pas, ou saute une validation importante.

### Des métriques à partir des traces

Le connecteur `span_metrics` produit deux métriques à partir des traces, `traces.span.metrics.calls` et `traces.span.metrics.duration`, réparties selon les dimensions ci-dessus. Copilot envoie aussi ses propres métriques, comme `gen_ai.client.token.usage` et `copilot_chat.tool.call.count`. Vous pouvez les voir dans le tableau de bord Aspire, ou les exporter vers Prometheus et Grafana. Par exemple :

* **Le nombre d'appels d'outils** par `gen_ai.tool.name` : combien de fois chaque outil a servi.

* **La répartition des opérations** par `gen_ai.operation.name` : la part des spans `chat`, `invoke_agent` et `execute_tool`.

* **L'usage des skills** par `github.copilot.tool.parameters.skill_name` : lesquels servent le plus.

* **Les percentiles de durée** des appels d'outils et des sessions.

Ces métriques aident à comprendre les usages d'une équipe, et à repérer les lenteurs ou un outil utilisé de façon inattendue.

## Considérations pratiques

### L'effet sur les performances

Sans capture du contenu, l'export OpenTelemetry coûte très peu : les spans partent par lots, de façon asynchrone. Avec `COPILOT_OTEL_CAPTURE_CONTENT`, les traces peuvent devenir énormes (des milliers de tokens par prompt et par réponse), ce qui pèse sur la mémoire du collecteur et sur le réseau.

**Mon conseil :** activez la capture du contenu seulement pendant une session de débogage ciblée. Gardez le processeur `batch` pour réduire le nombre de requêtes. En production, pensez à l'échantillonnage (par exemple 1 % des traces).

### Sécurité et confidentialité

Le fichier Docker Compose ci-dessus publie les ports sur `127.0.0.1` uniquement, et le tableau de bord n'a pas de connexion. C'est acceptable pour du développement local, mais sur une machine partagée ou en production, il faut :

* Restreindre l'accès réseau, et retirer `ASPIRE_DASHBOARD_UNSECURED_ALLOW_ANONYMOUS` pour retrouver le jeton de connexion.

* Ajouter TLS et une clé d'API au récepteur OTLP.

* Utiliser une extension d'authentification dans le collecteur.

La capture du contenu peut enregistrer du code sensible, des secrets ou des informations internes. Pensez à la durée de conservation, et choisissez un stockage qui sait supprimer les données automatiquement. Ne laissez jamais cette capture active dans un environnement partagé sans contrôler ce qui est enregistré.

### Les différences entre plateformes

* **VS Code** : la configuration est la même sous Windows, macOS et Linux, dans `settings.json`.

* **Application de bureau Copilot** : le LaunchAgent est propre à macOS. Sous Windows, passez par les variables d'environnement du système, ou par un script qui fait `set COPILOT_OTEL_ENABLED=true` avant de lancer l'application. Sous Linux, utilisez un override systemd avec `Environment=`, ou un script qui exporte les variables.

* **Collecteur et tableau de bord** : Docker Compose marche partout. Si VS Code tourne dans un dev container, `localhost` désigne ce conteneur : utilisez `host.docker.internal` pour l'adresse OTLP.

## Pour aller plus loin

### D'autres outils de visualisation

Le tableau de bord Aspire est pratique en local, mais tout backend compatible OpenTelemetry convient :

* **Jaeger** : un classique du traçage distribué, avec de bonnes recherches et des graphes de dépendances. Il reçoit directement l'OTLP : gardez l'exporteur `otlp` et changez l'adresse.

* **Zipkin** : proche de Jaeger, avec une interface plus simple.

* **Grafana Tempo** : un stockage de traces économique et évolutif, intégré à Grafana.

Aspire est le plus simple (une seule image Docker). Jaeger et Tempo offrent plus de recherches et d'agrégations, surtout pour de gros volumes. Pour une équipe, Grafana Tempo avec le reste de la stack Grafana réunit métriques, logs et traces.

### Relier une trace à une session de chat

Pour déboguer un échange précis, il faut retrouver sa trace. Copilot ajoute un `gen_ai.conversation.id` aux spans, en plus de l'identifiant de trace. Vous pouvez le chercher dans le tableau de bord, ou exporter les traces vers un système de logs.

Pour aller plus loin, ajoutez vos propres attributs avec la variable `OTEL_RESOURCE_ATTRIBUTES` (un nom d'équipe ou de machine, par exemple).

### Vos agents et vos serveurs MCP

Si vous avez construit des agents ou des serveurs MCP utilisés par Copilot, instrumentez-les avec OpenTelemetry pour avoir des traces de bout en bout :

* Ajoutez des attributs aux spans de vos outils, avec le SDK OpenTelemetry de votre langage (Python, Node.js, Go, etc.).

* Si la requête arrive avec un en-tête `traceparent` (HTTP), utilisez-le comme parent de vos spans.

* Envoyez vos spans au même collecteur, et vérifiez qu'ils apparaissent sous la trace de Copilot.

Vous verrez alors tout le parcours : de la question de l'utilisateur au choix des outils par Copilot, jusqu'à votre propre code.

## Résumé et recommandations

**Les vues de débogage de VS Code, quand :**

* Vous déboguez rapidement un seul échange.

* Vous ne voulez rien installer.

* Une session à la fois vous suffit, sans métriques ni historique.

**Le pipeline OTEL complet, quand :**

* Vous voulez garder les traces et comparer les appels d'outils entre sessions.

* Vous voulez agréger des métriques sur plusieurs sessions ou utilisateurs.

* Vous déboguez des échanges complexes, avec des skills d'entreprise ou des outils MCP.

* Vous construisez vos propres agents.

**Démarrage rapide avec VS Code :**

1. Ajoutez les quatre réglages `github.copilot.chat.otel.*` à `settings.json`.

2. Lancez le Docker Compose de la section sur le collecteur local.

3. Utilisez Copilot : les traces apparaissent sur `http://localhost:18888`.

**Pour une équipe :**

* Déployez le collecteur comme service partagé (dans un cluster Kubernetes ou sur une VM).

* Choisissez un backend évolutif comme Grafana Tempo ou Jaeger.

* N'activez la capture du contenu qu'à la demande, avec des règles de conservation.

* Instrumentez vos agents et vos serveurs MCP.

En soulevant le couvercle de la boîte noire de Copilot, vous gagnez de quoi vérifier ses résultats, comprendre ses échecs et améliorer votre façon de développer avec l'IA.

## Sources

* [Documentation d'OpenTelemetry](https://opentelemetry.io/docs/) : configuration du collecteur et protocole OTLP.

* [Monitor agent usage with OpenTelemetry, VS Code](https://code.visualstudio.com/docs/copilot/guides/monitoring-agents) : réglages, variables d'environnement, spans et métriques.

* [Tableau de bord Aspire, mode autonome](https://aspire.dev/dashboard/standalone/) : image, ports et connexion.

* [OpenTelemetry Collector Contrib](https://github.com/open-telemetry/opentelemetry-collector-contrib) : le connecteur `span_metrics` et le processeur `batch`.

* [Debug chat interactions, VS Code](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view) : les deux vues de débogage.

*Correction du 31 décembre 2026 : les réglages, la configuration du collecteur, les noms des spans et les commandes de débogage de la première version ne correspondaient pas à la documentation officielle. Ils ont été corrigés à partir d'elle.*
