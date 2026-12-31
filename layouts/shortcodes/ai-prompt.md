{{- /* Markdown version: the prompt itself, in a fence longer than any inside it. */ -}}
{{- $res := .Page.Resources.GetMatch (.Get "file" | default "prompt.txt") -}}
**{{ i18n "aiprompt.title" }}**

{{ i18n "aiprompt.intro" }}

~~~~~text
{{ $res.Content | strings.TrimSpace }}
~~~~~
