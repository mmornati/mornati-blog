{{- /* Markdown version: the diagram as an image. */ -}}
{{- $name := .Get "file" -}}
{{- with .Page.Resources.GetMatch (printf "%s.svg" $name) }}![{{ $.Get "caption" | default $name }}]({{ .Permalink }}){{ end -}}
