#!/usr/bin/env python3
"""Publish the generated solar page in three languages, with a payback calculator.

static/solar-analysis/index.html comes out of a generator that lives outside this repository and
overwrites the file at every data refresh, so nothing is ever edited in it. This script runs after
Hugo (scripts/ci/build.sh): it reads that file and writes

  public/solar-analysis/index.html          English, as generated
  public/{fr,it}/solar-analysis/index.html  translated text by text from data/solar_page.yaml

and gives the three of them links to each other, chart labels in their language and the calculator
(scripts/solar_calculator.html, static/solar-analysis/calculator.js), filled with the figures of the
page itself. A text without a translation stays in English and is printed; it never stops a build.

Standard library only (CircleCI, GitHub and the Docker image all run it): the YAML file is read by a
parser for the small subset it uses.
"""

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANGS = {"en": "", "fr": "fr/", "it": "it/"}
NUMBER = re.compile(r"\d+(?:[.,]\d+)*")


def parse_scalar(text):
    text = text.strip()
    if text.startswith("{"):
        return {k: json.loads(v) for k, v in re.findall(r'(\w+): ("(?:[^"\\]|\\.)*")', text)}
    return json.loads(text)


def load_yaml(path):
    """Nested maps with JSON-quoted strings and one-line { a: "..." } maps: what data/solar_page.yaml uses."""
    root = {}
    stack = [(-1, root)]
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        found = re.match(r'^( *)("(?:[^"\\]|\\.)*"|\w+):(.*)$', line)
        if not found:
            raise ValueError(f"{path.name}:{number}: not understood: {line}")
        indent, key, rest = len(found[1]), found[2], found[3].strip()
        key = json.loads(key) if key.startswith('"') else key
        while stack[-1][0] >= indent:
            stack.pop()
        if not rest or rest.startswith("#"):
            child = {}
            stack[-1][1][key] = child
            stack.append((indent, child))
        else:
            stack[-1][1][key] = parse_scalar(rest)
    return root


def local_number(text, lang):
    if lang == "en":
        return text
    if re.fullmatch(r"\d{1,3}(,\d{3})+(\.\d+)?", text):
        text = text.replace(",", "\0")
    text = text.replace(".", ",")
    return text.replace("\0", "\u202f" if lang == "fr" else ".")


def translate(raw, lang, texts, missing):
    text = re.sub(r"\s+", " ", raw).strip()
    if not text or text in ("&lt;/&gt;", "Mornati Blog"):
        return raw
    numbers = NUMBER.findall(text)
    key = NUMBER.sub("#", text)
    out = text
    if key in texts:
        local = [local_number(n, lang) for n in numbers]
        queue = iter(local)
        out = re.sub(r"#|\{(\d+)\}", lambda m: local[int(m[1]) - 1] if m[1] else next(queue), texts[key][lang])
    elif re.search(r"[A-Za-z]{2}", re.sub(r"kWh|&\w+;", "", key)):
        missing.add(key)
    else:
        out = NUMBER.sub(lambda m: local_number(m[0], lang), text)
    before = " " if raw[0].isspace() else ""
    after = " " if raw[-1].isspace() else ""
    if lang == "fr" and out[0] == ":":
        before = " "
    return before + out + after


def calculator(page, lang, strings):
    data = json.loads(re.search(r"const D = (\{.*\});?\s*$", page, re.M)[1])
    meta, year = data["meta"], data["year1"]
    production = year["sc"] + year["sur"]
    start = {
        "cost": meta["cout_install"], "production": round(production),
        "share": round(100 * year["sc"] / production, 1),
        "price": meta["tarif_hp"], "sale": meta["tarif_oa"], "rise": 0,
    }
    config = json.dumps({"start": start, "years": strings["years"], "never": strings["never"]}, ensure_ascii=False)
    block = (ROOT / "scripts/solar_calculator.html").read_text(encoding="utf-8")
    values = {**{k: html.escape(v) for k, v in strings.items()}, "data": html.escape(config, quote=True)}
    return re.sub(r"\{(\w+)\}", lambda m: values[m[1]], block)


STYLE = """
  .topbar .langs { margin-left: auto; display: flex; gap: 12px; font-family: "Shantell Sans", system-ui, sans-serif; font-weight: 700; font-size: .9rem; }
  .topbar .langs a { color: rgb(var(--ink)); }
  .topbar .langs a[aria-current] { text-decoration: none; background: rgb(var(--copper-soft)); padding: 0 6px; }
  #calculator { scroll-margin-top: 12px; }
  .calc p { line-height: 1.55; margin: 0 0 14px; }
  .calc-fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; }
  .calc label { display: flex; flex-direction: column; justify-content: space-between; gap: 5px; font-size: .9rem; }
  .calc input { width: 100%; padding: 9px 10px; font: 1rem "Fragment Mono", monospace; color: rgb(var(--ink-strong)); background: rgb(var(--card)); border: 2px solid rgb(var(--ink)); border-radius: 6px; }
  .calc input:focus-visible { outline: 3px dashed rgb(var(--ink)); outline-offset: 2px; }
  /* The wide tables scroll inside their own box on a phone, not the whole page. */
  @media (max-width: 760px) { table { display: block; overflow-x: auto; } .grid2 { grid-template-columns: minmax(0, 1fr); } .topbar { flex-wrap: wrap; } }
  .calc .calc-note { font-size: .85rem; color: rgb(var(--muted)); }
"""


def build(page, lang, data, missing):
    ui, texts = data["ui"][lang], data["texts"]
    block = calculator(page, lang, data["calculator"][lang])
    cut = page.index("<body>")
    end = page.rindex("<script>")
    head, body, script = page[:cut], page[cut:end], page[end:]

    if lang != "en":
        body = re.sub(r">([^<]+)<", lambda m: ">" + translate(m[1], lang, texts, missing) + "<", body)
        head = re.sub(r"<title>([^<]+)</title>", lambda m: f"<title>{translate(m[1], lang, texts, missing)}</title>", head)
        body = body.replace("Mornati Blog", ui["home"]).replace("Toggle dark appearance", ui["toggle"])
        body = body.replace('class="home" href="/"', f'class="home" href="/{LANGS[lang]}"')
        head = head.replace('<html lang="en">', f'<html lang="{lang}">')

    for label, names in data["labels"].items():
        script = script.replace(f"label: '{label}'", "label: " + json.dumps(names[lang], ensure_ascii=False))

    links = "".join(
        f'<a href="/{path}solar-analysis/" hreflang="{code}" lang="{code}"{" aria-current=page" if code == lang else ""}>{code.upper()}</a>'
        for code, path in LANGS.items())
    head = head.replace("</style>", STYLE + "</style>", 1)
    body = body.replace('<button class="appearance-toggle"', f'<nav class="langs" aria-label="{ui["languages"]}">{links}</nav>\n  <button class="appearance-toggle"', 1)
    body = body.replace("</header>", f'  <p><a href="#calculator">{ui["try"]}</a></p>\n</header>', 1)

    # Before the "before / after" section, or at the end of the page if the generator ever drops it.
    titles = ["Before / after the installation"] + list(texts["Before / after the installation"].values())
    at = next((body.index(f"<h2>{t}</h2>") for t in titles if f"<h2>{t}</h2>" in body), body.rindex("<footer>"))
    at = body.rindex("\n", 0, at) + 1
    body = body[:at] + block + "\n" + body[at:]
    script = script.replace("</body>", '<script src="/solar-analysis/calculator.js" defer></script>\n</body>')
    return head + body + script


def main():
    page = (ROOT / "static/solar-analysis/index.html").read_text(encoding="utf-8")
    data = load_yaml(ROOT / "data/solar_page.yaml")
    missing = set()
    for lang, path in LANGS.items():
        out = ROOT / "public" / path / "solar-analysis/index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(build(page, lang, data, missing), encoding="utf-8")
    for text in sorted(missing):
        print(f"::warning file=data/solar_page.yaml::solar page, still in English in FR and IT: {text}")
    print(f"solar page: en, fr, it ({len(data['texts'])} texts, {len(missing)} missing)")


if __name__ == "__main__":
    sys.exit(main())
