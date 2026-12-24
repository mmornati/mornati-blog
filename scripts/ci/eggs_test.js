// The words the search box answers itself, checked on the scripts that ship. Run after a build: node scripts/ci/eggs_test.js [public]
const fs = require("fs"), path = require("path"), assert = require("assert");
const dir = path.join(process.argv[2] || "public", "js");
for (const lang of ["en", "fr", "it"]) {
  const file = fs.readdirSync(dir).filter((f) => f.startsWith(`eggs-${lang}.`)).map((f) => path.join(dir, f))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
  global.window = {};
  const { find } = require(path.resolve(file)), { commands } = window.nbEggs;
  const hit = (typed) => commands.indexOf(find(commands, typed));
  const expected = { "sudo reboot": 0, " Coffee ": 1, "café": 1, "caffè": 1, "rm -rf /": 2, "Quadretto": 3, ":q!": 4,
    "lumière salon": 5, "living room light": 5, "luce salotto": 5 };
  for (const [typed, n] of Object.entries(expected)) assert.strictEqual(hit(typed), n, `${lang}: "${typed}"`);
  // Real searches stay real searches.
  for (const typed of ["", "home assistant", "coffee machine", "pseudo", "rm", "q", "lumière"]) assert.strictEqual(hit(typed), -1, `${lang}: "${typed}"`);
  for (const c of commands) assert(c.title && c.text, `${lang}: ${c.match} has no text`);
  assert(commands[5].url, `${lang}: the living-room light has no post`);
}
console.log("eggs: commands ok in en, fr, it");
