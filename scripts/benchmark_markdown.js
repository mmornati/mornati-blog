// Markdown version of the System One benchmark page, for readers that run no JavaScript (AI assistants, mostly):
//   node scripts/benchmark_markdown.js            writes static/system-one-benchmark.md
//   node scripts/benchmark_markdown.js --check    fails when that file is out of date (scripts/ci/validate.sh)
// Most tables of the page are drawn by its own script. That script runs here against a stand-in for the browser, so the
// figures come from the page and are never computed a second time. Run it after each change to the page.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const target = path.join(root, "static/system-one-benchmark.md");
const html = fs.readFileSync(path.join(root, "static/system-one-benchmark/index.html"), "utf8");
const URL_PAGE = "https://blog.mornati.net/system-one-benchmark/";

// --- the browser, as far as the page needs it ---
const elements = {};
const element = (id) => {
  const tag = html.match(new RegExp(`<(\\w+)[^>]*\\bid="${id}"[^>]*>`));
  let inner = "";
  const el = {
    value: "", checked: !!tag && /\bchecked\b/.test(tag[0]), textContent: "", dataset: {},
    get innerHTML() { return inner; },
    set innerHTML(v) { inner = v; el.value = (v.match(/<option value="([^"]*)" selected/) || [])[1] || el.value; },
    addEventListener() {}, querySelectorAll: () => [], setAttribute() {}, classList: { contains: () => false, toggle() {}, add() {} },
  };
  if (tag && tag[1] === "select") {
    const body = html.slice(tag.index).split("</select>")[0];
    el.value = (body.match(/<option value="([^"]*)"[^>]*selected/) || body.match(/<option value="([^"]*)"/) || [])[1] || "";
  }
  return el;
};
const document = {
  getElementById: (id) => (elements[id] = elements[id] || element(id)),
  querySelector: () => null, querySelectorAll: () => [],
  documentElement: { classList: { contains: () => false, toggle() {}, add() {} } },
};
function Chart() { this.options = {}; this.update = () => {}; }
Chart.defaults = { font: {} };
const script = html.slice(html.lastIndexOf("<script>") + 8, html.lastIndexOf("</script>"));
vm.runInNewContext(script + "\nObject.keys(DRAW).filter(k => k !== 'explore').forEach(k => DRAW[k]());", {
  document, Chart, location: { hash: "" }, history: { replaceState() {} }, localStorage: { getItem: () => null, setItem() {} },
  window: { addEventListener() {}, matchMedia: () => ({ matches: false }) }, console,
});

// --- HTML to Markdown, for the tags this page uses ---
const entities = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", ldquo: "“", rdquo: "”", rsquo: "’", ndash: "–", mdash: "—", middot: "·", times: "×", rarr: "→" };
const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&(\w+);/g, (m, n) => entities[n] || m);
const inline = (s) => decode(s
  .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) => `[${t}](${new URL(h, URL_PAGE)})`)
  .replace(/<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/g, "**$2**").replace(/<(i|em)\b[^>]*>([\s\S]*?)<\/\1>/g, "*$2*")
  .replace(/<code[^>]*>([\s\S]*?)<\/code>/g, "`$1`").replace(/<span class="(?:pill|badge[^"]*)">([\s\S]*?)<\/span>/g, " ($1)")
  .replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const table = (s) => {
  const rows = [...s.matchAll(/<tr[^>]*>([\s\S]*?)(?=<\/tr>|<tr|$)/g)]
    .map((r) => [...r[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => inline(c[1]).replace(/\|/g, "\\|")));
  const line = (c) => `| ${c.join(" | ")} |`;
  return rows.length ? "\n\n" + [line(rows[0]), `|${"---|".repeat(rows[0].length)}`, ...rows.slice(1).map(line)].join("\n") + "\n\n" : "";
};
const convert = (s) => {
  const tables = [];
  s = s.replace(/<div class="card[^"]*"><div class="v">([\s\S]*?)<\/div><div class="l">([\s\S]*?)<\/div><\/div>/g, "<li><b>$1</b>: $2</li>")
    .replace(/<span class="badge[^"]*">click a header to sort<\/span>/g, "")
    .replace(/<label>Run <select id="([\w-]+)"><\/select><\/label>/g, (_, id) =>
      `<p>Run: ${elements[id].innerHTML.match(new RegExp(`value="${elements[id].value}"[^>]*>([^<]*)<`))[1]}</p>`)
    .replace(/<canvas[^>]*><\/canvas>/g, "<p><i>Chart: see the web page.</i></p>")
    .replace(/<(script|style|svg|select|button|label|canvas)\b[\s\S]*?<\/\1>/g, "").replace(/<h2>\s*Prompt by prompt[\s\S]*?(?=<\/section>)/, "")
    .replace(/<([\w]+)([^>]*\bid="([\w-]+)"[^>]*)>\s*<\/\1>/g, (m, tag, attrs, id) => {
      const el = elements[id];
      return el && (el.innerHTML || el.textContent) ? `<${tag}${attrs}>${el.innerHTML || el.textContent}</${tag}>` : "";
    })
    .replace(/<table[^>]*>([\s\S]*?)<\/table>/g, (_, t) => `\n\n@@${tables.push(table(t)) - 1}@@\n\n`)
    .replace(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, t) => `\n\n${"#".repeat(+n)} ${inline(t)}\n\n`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, t) => `\n- ${inline(t)}`)
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/g, (_, t) => `\n\n${inline(t)}\n\n`)
    .replace(/<\/?(div|section|ul|ol|header|main|nav|footer)\b[^>]*>/g, "\n\n");
  return s.split(/\n\s*\n/).map((b) => (/^\s*(#|- )/.test(b) ? b.trim() : inline(b))).filter(Boolean).join("\n\n").replace(/^(- .*)\n\n(?=- )/gm, "$1\n")
    .replace(/@@(\d+)@@/g, (_, n) => tables[n].trim());
};
const header = html.match(/<h1>[\s\S]*?(?=<nav)/)[0].replace(/ · <a href="\/system-one-benchmark\.md">[^<]*<\/a>/, "");
const sections = [...html.matchAll(/<section class="tab[^"]*" id="tab-(\w+)"[^>]*>([\s\S]*?)<\/section>/g)].filter((m) => m[1] !== "explore")
  .map((m) => `${convert(`<h2>${html.match(new RegExp(`data-tab="${m[1]}"[^>]*>([^<]*)<`))[1]}</h2>`)}\n\n${convert(m[2]).replace(/^(#+) /gm, "#$1 ")}`);
const out = `---
title: "System One benchmark"
url: ${URL_PAGE}
author: Marco Mornati
updated: ${script.match(/const GEN = "([\d-]+)"/)[1]}
language: en
---

${convert(header)}

*Charts and the prompt-by-prompt explorer are on the [web page](${URL_PAGE}).*

${sections.join("\n\n")}
`;

if (process.argv.includes("--check")) {
  if (!fs.existsSync(target) || fs.readFileSync(target, "utf8") !== out) {
    console.error("static/system-one-benchmark.md is out of date: run node scripts/benchmark_markdown.js");
    process.exit(1);
  }
  if (!html.includes('href="/system-one-benchmark.md"')) {
    console.error("the benchmark page has lost its link to /system-one-benchmark.md");
    process.exit(1);
  }
  console.log("benchmark page: Markdown version up to date");
} else {
  fs.writeFileSync(target, out);
  console.log(`wrote ${path.relative(root, target)} (${Math.round(out.length / 1024)} KB)`);
}
