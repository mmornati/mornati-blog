// The solar page in its three languages, checked after a build: node scripts/ci/solar_test.js [public]
const fs = require("fs"), path = require("path"), assert = require("assert");
const root = process.argv[2] || "public";
const { gain, payback, net } = require(path.resolve(root, "solar-analysis/calculator.js"));
for (const [lang, dir] of [["en", ""], ["fr", "fr"], ["it", "it"]]) {
  const page = fs.readFileSync(path.join(root, dir, "solar-analysis/index.html"), "utf8");
  assert(page.includes(`<html lang="${lang}">`), lang);
  assert.strictEqual(page.split('id="calculator"').length, 2, `${lang}: one calculator`);
  assert(page.includes("calculator.js"), lang);
  const config = page.match(/data-calc='([^']*)'/)[1].replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
  const { start } = JSON.parse(config), D = JSON.parse(page.match(/const D = (\{.*\});/)[1]);
  // With the figures of the page, the calculator finds the result of the page.
  assert(Math.abs(gain(start, 0) - D.year1.gain) < 1, `${lang}: gain ${gain(start, 0)}`);
  assert.strictEqual(Math.round(payback(start) * 10) / 10, D.roi.payback_full, lang);
}
const v = { cost: 1000, production: 1000, share: 100, price: 0.1, sale: 0, rise: 0 };
assert.strictEqual(payback(v), 10);
assert.strictEqual(Math.round(net(v, 20)), 1000);
assert(payback({ ...v, rise: 5 }) < 10);
assert.strictEqual(payback({ ...v, price: 0.01 }), null);
assert.strictEqual(payback({ ...v, cost: 0 }), 0);
assert.strictEqual(payback({ ...v, production: 0 }), null);
console.log("solar page: en, fr, it, calculator ok");
