// The rules of the load-shedding game, checked on the script and the data that ship. Run after a build: node scripts/ci/shedding_test.js [public]
const fs = require("fs"), path = require("path"), assert = require("assert");
const root = process.argv[2] || "public", dir = path.join(root, "js");
const file = fs.readdirSync(dir).filter((f) => f.startsWith("shedding.")).map((f) => path.join(dir, f))
  .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
const { house } = require(path.resolve(file));
const page = fs.readFileSync(path.join(root, "load-shedding/index.html"), "utf8");
const cfg = JSON.parse(page.match(/data-shedding[\s\S]*?<script type="?application\/json"?>([\s\S]*?)<\/script>/)[1]);
const run = (h, n) => { const seen = []; for (let i = 0; i < n; i++) { const e = h.step(); if (e) seen.push(`${h.t}:${e.type}${e.id ? ":" + e.id : ""}`); } return seen; };
const start = (ids, auto = true) => { const h = house(cfg); h.setAuto(auto); ids.forEach(h.toggle); return h; };

// A quiet house: nothing happens.
assert.deepStrictEqual(run(start(["heatpump"]), 100), []);
// The evening: two readings, one load at a time, in order, and no trip.
let h = start(cfg.evening);
assert.deepStrictEqual(run(h, 60), ["2:cut:heater1", "4:cut:heater2", "6:cut:ev"]);
// The oven and the dryer stop: the last one cut comes back first, after ten quiet readings, and only if there is room.
h.toggle("oven"); h.toggle("dryer");
assert.deepStrictEqual(run(h, 40), ["70:back:ev", "80:back:heater2"]); // 14.8 kVA: the garage heater has no room and waits
// Without the shedder, the meter opens after eight readings above 18 kVA.
h = start(cfg.evening, false);
assert.deepStrictEqual(run(h, 20), ["8:dark"]);
assert.strictEqual(h.power(), 0);
// The human switches a cut load back on: it is left alone, and with nothing left to cut a human is told.
h = start(cfg.loads.map((l) => l.id));
assert.deepStrictEqual(run(h, 7), ["2:cut:heater1", "4:cut:heater2", "6:cut:ev"]);
assert.strictEqual(h.toggle("heater1").type, "mine");
assert.deepStrictEqual(run(h, 10), ["9:none", "15:dark"]);
// One reading above the threshold is not enough.
h = start(cfg.evening);
h.step();
h.toggle("ev");
assert.deepStrictEqual(run(h, 5), []);
console.log("shedding: rules ok");
