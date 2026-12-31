{{- /* Markdown version: a quote. */ -}}
{{- replaceRE `(?m)^` "> " (strings.TrimSpace .Inner) -}}
