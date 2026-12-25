// The treasure hunt, checked on what ships: the words of data/hunt.yaml must name the reward page the lock looks for,
// and that address must not leak from the lock. Run: node scripts/ci/hunt_test.js [public]
const fs = require("fs"), path = require("path"), assert = require("assert");
const { slug } = require(path.resolve("assets/js/hunt.js"));
assert.strictEqual(slug("  Pause, RESPIRE vérifie  rappelle/partage. "), "pause-respire-verifie-rappelle-partage");
assert.strictEqual(slug("admin123"), "admin123");

const yaml = fs.readFileSync("data/hunt.yaml", "utf8"), out = process.argv[2] || "public";
let built = 0;
for (const lang of ["en", "fr", "it"]) {
  const words = yaml.split(`\n${lang}:\n`)[1].match(/words: \[(.*)\]/)[1].split(",").map((w) => w.trim());
  assert.strictEqual(words.length, 5);
  const page = (name) => fs.readFileSync(`content/${lang}/page/${name}.md`, "utf8");
  const url = (name) => page(name).match(/^url: (.*)$/m)[1];
  assert.strictEqual(url("hunt-reward"), `${url("hunt")}${slug(words.join(" "))}/`, `${lang}: the reward page doesn't match the words`);
  for (const name of ["hunt", "hunt-ticket-1041", "hunt-ticket-1042", "hunt-reward"]) {
    assert.ok(/^robots: noindex$/m.test(page(name)) && /^ {2}disable: true$/m.test(page(name)), `${lang}: ${name} must stay hidden`);
  }
  // Before its date (buildFuture = false) the hunt is simply not in public/.
  const hub = path.join(out, url("hunt"), "index.html");
  if (!fs.existsSync(hub)) continue;
  built++;
  assert.ok(fs.existsSync(path.join(out, url("hunt-reward"), "index.html")));
  // The list of simple pages must not name it either (build.list = never).
  assert.ok(!fs.readFileSync(path.join(out, url("hunt"), "../page/index.html"), "utf8").includes(url("hunt")), `${lang}: a hunt page is listed`);
  assert.ok(!fs.readFileSync(hub, "utf8").includes(slug(words.join(" "))), `${lang}: the hunt page gives the answer away`);
}
console.log(`hunt: words and pages ok, ${built ? `built in ${built} languages` : "not published yet"}`);
