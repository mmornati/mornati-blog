// The calendar of Quadretto, checked on the script that ships. Run after a build: node scripts/ci/quadretto_test.js [public]
const fs = require("fs"), path = require("path"), assert = require("assert");
const dir = path.join(process.argv[2] || "public", "js");
const file = fs.readdirSync(dir).filter((f) => f.startsWith("quadretto-day")).map((f) => path.join(dir, f))
  .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
global.window = {};
const { pick, easter } = require(path.resolve(file)), calendar = window.nbQuadretto;
const on = (day, hour = 12) => {
  const [y, m, d] = day.split("-").map(Number);
  return pick(calendar, new Date(y, m - 1, d, hour)).map((x) => x.id).join(" ");
};

const expected = {
  "2026-12-23": "", "2026-12-24": "christmas", "2026-12-26": "christmas", "2026-12-27": "", "2026-12-30": "samoa",
  "2027-01-01": "junkanoo", "2027-01-02": "klopse", "2027-01-05": "befana", "2027-01-06": "befana", "2027-01-07": "",
  "2027-01-12": "yennayer", "2027-01-14": "sankranti", "2027-01-15": "sankranti", "2027-01-23": "tubishvat",
  "2027-01-24": "alasitas", "2027-01-25": "robot", "2027-01-30": "kitchen-gods", "2027-02-02": "candlemas",
  "2027-02-06": "lunar-new-year", "2027-02-07": "carnival", "2027-02-09": "carnival", "2027-02-10": "",
  "2027-02-18": "volta", "2027-02-20": "pingxi", "2027-03-01": "martisor",
  "2027-03-07": "", "2027-03-08": "nyepi", "2027-03-09": "eid", "2027-03-10": "eid", "2027-03-11": "", "2027-03-14": "piday",
  "2027-03-17": "patrick", "2027-03-20": "", "2027-03-21": "nowruz", "2027-03-22": "holi", "2027-03-25": "dante",
  "2027-03-31": "backup", "2027-04-01": "april", "2027-04-12": "", "2027-04-13": "songkran", "2027-04-15": "songkran",
  "2027-04-16": "", "2027-04-19": "sechselauten", "2027-04-23": "sant-jordi", "2027-04-30": "vappu", "2027-05-01": "muguet", "2027-05-25": "towel", "2027-06-21": "music",
  "2027-07-22": "birthday", "2027-07-30": "sysadmin", "2027-07-23": "", "2028-07-28": "sysadmin", "2027-08-15": "ferragosto", "2026-09-05": "braderie", "2026-09-06": "braderie", "2027-09-04": "braderie", "2027-09-06": "",
  "2027-09-13": "day256", "2027-10-12": "ada", "2027-10-31": "halloween", "2027-11-11": "", "2027-11-18": "beaujolais", "2028-11-16": "beaujolais", "2027-11-30": "security", "2027-12-13": "lucia",
  "2028-01-19": "kitchen-gods", "2028-01-23": "", "2028-01-26": "lunar-new-year", "2028-01-30": "", "2028-02-09": "pingxi",
  "2028-02-12": "tubishvat", "2028-02-26": "eid", "2028-02-27": "eid carnival",
  "2028-02-28": "carnival", "2028-03-08": "", "2028-03-11": "holi", "2028-03-20": "nowruz", "2028-03-21": "",
  "2028-03-26": "nyepi", "2028-04-19": "", "2028-04-24": "sechselauten", "2028-09-12": "day256", "2028-09-13": "",
};
for (const [day, ids] of Object.entries(expected)) assert.strictEqual(on(day), ids, `${day}: "${on(day)}" instead of "${ids}"`);
assert.strictEqual(on("2027-03-03", 2), "night");
assert.strictEqual(on("2027-03-03", 6), "");
assert.strictEqual(on("2026-12-24", 2), "christmas"); // a feast keeps its costume at night
assert.deepStrictEqual([2024, 2025, 2026, 2027, 2028, 2030].map((y) => new Date(easter(y)).toISOString().slice(5, 10)),
  ["03-31", "04-20", "04-05", "03-28", "04-16", "04-21"]);

// Two feasts on one day, on a made-up calendar: the shortest wins, equals take turns by year, ranges may cross New Year.
const sample = [
  { id: "long", when: { dates: ["2027-12-24/2028-01-01"] } }, { id: "b", when: { days: ["12-30", "12-30"] } },
  { id: "a", when: { days: ["12-30", "12-30"] } }, { id: "leap", when: { days: ["02-29", "02-29"] } },
];
const ids = (y, m, d) => pick(sample, new Date(y, m - 1, d, 12)).map((x) => x.id).join(" ");
assert.strictEqual(ids(2027, 12, 30), "b a long");
assert.strictEqual(ids(2028, 12, 30), "a b");
assert.strictEqual(ids(2028, 1, 1), "long");
assert.strictEqual(ids(2028, 1, 2), "");
assert.strictEqual(ids(2028, 2, 29), "leap");
assert.strictEqual(ids(2027, 3, 1), "");
console.log(`quadretto: ${Object.keys(expected).length} dates, collisions and ranges ok`);
