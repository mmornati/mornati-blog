{{- /* Markdown version: the figures of the chart as a table. The Chart.js options are close enough to YAML once a space
follows each key. Series of {x, y} points get one table each; the others share the labels as first column. */ -}}
{{- $src := printf "{%s}" (replaceRE `([{,]\s*)(\w+):` "$1$2: " (replaceRE `(?m)^\s*(\w+):` "$1: " (strings.TrimSpace .Inner))) -}}
{{- $src = replaceRE `,(\s*[}\]])` "$1" $src -}}
{{- $c := transform.Unmarshal (dict "format" "yaml") $src -}}
{{- $axes := slice -}}
{{- range $k := slice "x" "y" "y1" -}}
  {{- with index ($c.options.scales | default dict) $k -}}{{- with .title -}}{{- with .text -}}{{- $axes = $axes | append (printf "%s: %s" $k .) -}}{{- end -}}{{- end -}}{{- end -}}
{{- end -}}
{{- with $c.options.plugins -}}{{- with .title -}}{{- with .text }}**{{ . }}**

{{ end -}}{{- end -}}{{- end -}}
{{- with $axes }}*{{ delimit . " · " }}*

{{ end -}}
{{- $sets := $c.data.datasets -}}
{{- if $c.data.labels -}}
| |{{ range $sets }} {{ .label | default "" }} |{{ end }}
|---|{{ range $sets }}---:|{{ end }}
{{- range $i, $l := $c.data.labels }}
| {{ if reflect.IsSlice $l }}{{ delimit $l " " }}{{ else }}{{ $l }}{{ end }} |{{ range $sets }} {{ with index .data $i }}{{ . }}{{ else }}{{ if eq (index .data $i) 0 }}0{{ end }}{{ end }} |{{ end }}
{{- end }}
{{- else -}}
{{- range $sets }}
| {{ .label }}: x | y |
|---:|---:|
{{- range .data }}
| {{ .x }} | {{ .y }} |
{{- end }}
{{ end -}}
{{- end }}
