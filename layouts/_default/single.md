{{- /* A post as plain Markdown, at /<slug>.md. Shortcodes print their Markdown version (layouts/shortcodes/*.md); links and
images get full addresses, since the file is read away from the site. Checked by scripts/ci/markdown_test.py. */ -}}
{{- $base := strings.TrimSuffix "/" site.BaseURL -}}
{{- $body := .RenderShortcodes -}}
{{- $body = replaceRE `\{\{__hugo_ctx[^}]*\}\}\n?` "" $body -}}
{{- $body = replaceRE `(\]\(|(?:src|href|poster)=")/([^/])` (printf "${1}%s/${2}" $base) $body -}}
{{- $body = replaceRE `(!\[[^\]\n]*\]\()([\w][\w./-]*\.\w+[\s)])` (printf "${1}%s${2}" .Permalink) $body -}}
---
title: {{ .Title | jsonify (dict "noHTMLEscape" true) }}
url: {{ .Permalink }}
author: {{ site.Params.Author.name }}
date: {{ .Date.Format "2006-01-02" }}
{{- if gt (.Lastmod.Format "2006-01-02") (.Date.Format "2006-01-02") }}
updated: {{ .Lastmod.Format "2006-01-02" }}
{{- end }}
language: {{ site.Language.Lang }}
{{- with .Description }}
description: {{ . | jsonify (dict "noHTMLEscape" true) }}
{{- end }}
{{- with .Params.series }}
series: {{ delimit . ", " | jsonify (dict "noHTMLEscape" true) }}
{{- end }}
{{- with .Params.tags }}
tags: {{ . | jsonify (dict "noHTMLEscape" true) }}
{{- end }}
{{- with .Translations }}
translations:
{{- range . }}{{ $l := .Language.Lang }}{{ with .OutputFormats.Get "MARKDOWN" }}
  {{ $l }}: {{ .Permalink }}
{{- end }}{{ end }}
{{- end }}
---

# {{ .Title }}

{{ $body | strings.TrimSpace }}
