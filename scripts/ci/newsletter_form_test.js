// The newsletter form and its anti-bot puzzle, checked after a build: node scripts/ci/newsletter_form_test.js [public]
const fs = require("fs"), path = require("path"), assert = require("assert"), { createHash, webcrypto } = require("crypto");
const root = process.argv[2] || "public";
const { solve } = require("../../assets/js/newsletter.js");
for (const dir of ["", "fr", "it"]) {
  const page = fs.readFileSync(path.join(root, dir, "index.html"), "utf8");
  assert.strictEqual(page.match(/id="?newsletter[" >]/g)?.length, 1, `${dir}: one form`);
  assert.match(page, /data-challenge="?https:\/\/[^" >]+\/api\/public\/captcha\/altcha/, dir);
  assert.match(page, /name="?altcha/, dir);
  assert.match(page, /js\/newsletter\.min\.[0-9a-f]+\.js/, dir);
}
const puzzle = (n) => ({ salt: "abc?expires=1&", maxNumber: 1200, challenge: createHash("sha256").update("abc?expires=1&" + n).digest("hex") });
(async () => {
  for (const n of [0, 499, 500, 1200]) assert.strictEqual(await solve(puzzle(n), webcrypto.subtle), n);
  assert.strictEqual(await solve(puzzle(1201), webcrypto.subtle), null);
  console.log("newsletter form: en, fr, it, puzzle ok");
})().catch((e) => { console.error(e); process.exit(1); });
