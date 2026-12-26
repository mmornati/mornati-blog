// The listening page of the post on synthetic voices: every line has its recordings, every text its three languages,
// and every character mumbles a sound that can be played. Reads the sources, as the post may still be scheduled.
const fs = require("fs"), path = require("path"), assert = require("assert");
const root = path.join(__dirname, "../.."), read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const yaml = read("data/voices.yaml");
const [scene, solo] = yaml.split(/^solo:$/m).map((part) => part.split("\n").filter((l) => /^ {2}- \{ who:/.test(l)));
assert(scene.length && solo.length, "scene and solo lines are read");
for (const l of [...scene, ...solo]) for (const lang of ["fr", "en", "it"]) assert(new RegExp(` ${lang}: "[^"]+"`).test(l), `${lang} is missing: ${l}`);

const spoken = scene.filter((l) => !/who: n,/.test(l)).length;
const has = (f) => assert(fs.statSync(path.join(root, "static/voice-test", f)).size > 1000, f);
for (const take of [1, 2, 3]) for (let n = 1; n <= spoken; n++) has(`audio/${take}-${String(n).padStart(2, "0")}.mp3`);
for (const n of [1, 2]) has(`audio/waltz-${n}.mp3`);
for (const f of ["repos", ..."obmhp".split("").flatMap((w) => [w + 0, w + 1])]) has(`frames/${f}.webp`);

const blocks = yaml.split(/^text:$/m)[1].split(/^ {2}(?:en|fr|it):$/m).slice(1).map((b) => [...b.matchAll(/^ {4}(\w+):/gm)].map((m) => m[1]).join());
assert(blocks.length === 3 && blocks.every((b) => b === blocks[0]), "the three languages have the same keys");
const titles = [...yaml.matchAll(/^ {4}title: (.*)$/gm)].map((m) => m[1]);
assert(titles.length === 3 && titles.every((t) => t.includes("elevenlabs.io")), "elevenlabs.io stays in the title");

import("data:text/javascript;base64," + Buffer.from(read("assets/js/voices/mumble.js")).toString("base64")).then(({ mumble }) => {
  for (const l of solo) {
    const who = l.match(/who: (\w)/)[1], m = mumble(l.match(/ fr: "([^"]+)"/)[1], who, { speed: 1 });
    let peak = 0;
    for (const s of m.samples) { assert(Number.isFinite(s), `${who}: not a number`); peak = Math.max(peak, Math.abs(s)); }
    assert(peak > 0.05 && peak <= 1 && m.beats.length, `${who}: silent or too loud (${peak})`);
  }
  console.log(`voices: ${spoken} lines in 3 takes, ${solo.length} mumbles, 3 languages`);
}).catch((e) => { console.error(e); process.exit(1); });
