/* Scenes of "The review desk" (see ../engine/engine.js and the canvas-video skill).
 *
 * Each scene is fn(t, d, cues): t = local time in seconds, d = scene duration,
 * cues = the spoken sentences [{s, e, text}] from timing.js. Animations hook onto
 * at(cues, i) so they follow the voice in every language.
 * Facts: scripts/review/ and .claude/skills/blog-review/ in the blog repository, and the
 * real review round of the "PC doing too much" post (French, 12 Dec 2026, 16:39-16:56).
 * Colours: the review desk's own palette (scripts/review/ui.html).
 */
"use strict";

const STR = {
  en: {
    kNotes: "WHERE A POST STARTS", hNotes: "Notes first. Then hours with an agent.",
    nTitle: "notes.md", n1: "PC hits 300 addresses, alert says scan", n2: "research this: what does T1046 mean?", n3: "find data: cost of one analysis", n4: "check: is it really a scan?", n5: "run a test: replay it with more context",
    langs: "three languages",
    kPr: "THE FIRST LOOP", hPr: "A pull request for every remark.",
    prTitle: "Add post: a PC doing too much (EN/FR/IT)", prCmt: "2nd paragraph after the table: the word “probably”…", big: "a section to rewrite", small: "one word",
    kDesk: "THE REVIEW DESK", hDesk: "The post, like a sheet of paper.",
    desk: "Review desk", hand: "Hand it to Claude", margin: "margin", note: "Note on the whole post",
    kEdit: "CORRECT IT IN PLACE", hEdit: "Double-click, type, save.",
    eBefore: "The device is one of the kids' PCs.", eAfter: "The device is one of the kids' PCs. Not exactly a hacker's den.", eWhy: "a touch of tone", save: "Save", toast: "Corrected in the file",
    kMargin: "OR LEAVE A NOTE", hMargin: "On a paragraph, on words, on the post.",
    m1t: "Note", m1: "Say how long each one took, here.", m2t: "Note · on words", m2q: "about 8 US cents", m2: "Check it on the console, I opened it for you.", m3: "Intro too long?",
    kHand: "HAND IT TO CLAUDE", hHand: "One command, one pass.",
    copied: "copied", read: "read every note", apply: "apply them all", carry: "carry into the other languages", answer: "answer each one",
    kBack: "THE ANSWERS COME BACK", hBack: "Stamped, or a question.",
    claude: "Claude", r1: "Console checked: totals per day only. “About 8 to 9 cents”, with the caveat.", r2: "Kept your sentence. Carried into FR and IT.", ask: "Claude asks", q: "31 to 38 seconds depending on the step: write “about thirty”, or the range?", done: "done",
    kReal: "A REAL ROUND · 12 DECEMBER", hReal: "Four notes, a quarter of an hour.",
    w1: "“pair-à-pair”: wouldn't we say peer-to-peer?", w2: "same here: peer-to-peer?", w3: "I think it's the cabling: move the cable?", w4: "check the cost on the console", words: "words", check: "go and check",
    wrong: "not the cabling", found: "the gap was my own rule",
    kOutro: "THE SHAPE OF IT", o1: "I point.", o2: "It does the work.", o3: "It tells me, and I can see it.",
    url: "mornati.net  ·  make review  ·  /blog-review", corr: "Your correction", postTitle: "A PC doing too much", notePost: "Note · whole post",
  },
  fr: {
    kNotes: "D'OÙ PART UN ARTICLE", hNotes: "D'abord des notes. Puis des heures avec un agent.",
    nTitle: "notes.md", n1: "un PC touche 300 adresses, l'alerte dit scan", n2: "fais une recherche : que veut dire T1046 ?", n3: "trouve des données : coût d'une analyse", n4: "vérifie : est-ce vraiment un scan ?", n5: "fais un test : rejoue-la avec plus de contexte",
    langs: "trois langues",
    kPr: "LA PREMIÈRE BOUCLE", hPr: "Une pull request pour chaque remarque.",
    prTitle: "Ajout : un PC qui en fait trop (EN/FR/IT)", prCmt: "2e paragraphe après le tableau : le mot « probablement »…", big: "une section à réécrire", small: "un seul mot",
    kDesk: "LE BUREAU DE RELECTURE", hDesk: "L'article, comme une feuille de papier.",
    desk: "Review desk", hand: "Hand it to Claude", margin: "marge", note: "Note sur tout l'article",
    kEdit: "CORRIGER SUR PLACE", hEdit: "Double-clic, on tape, on enregistre.",
    eBefore: "L'appareil, c'est le PC d'un des enfants.", eAfter: "L'appareil, c'est le PC d'un des enfants. Pas vraiment un repaire de hackers.", eWhy: "un peu de ton", save: "Enregistrer", toast: "Corrigé dans le fichier",
    kMargin: "OU LAISSER UNE NOTE", hMargin: "Sur un paragraphe, des mots, l'article.",
    m1t: "Note", m1: "Dis combien de temps chacune a pris, ici.", m2t: "Note · sur des mots", m2q: "environ 8 centimes", m2: "Vérifie sur la console, je te l'ai ouverte.", m3: "Intro trop longue ?",
    kHand: "PASSER LA MAIN À CLAUDE", hHand: "Une commande, une passe.",
    copied: "copiée", read: "lire chaque note", apply: "tout appliquer", carry: "reporter dans les autres langues", answer: "répondre à chacune",
    kBack: "LES RÉPONSES REVIENNENT", hBack: "Tamponnées, ou une question.",
    claude: "Claude", r1: "Console vérifiée : totaux par jour seulement. « Environ 8 à 9 centimes », avec la précision.", r2: "Phrase gardée. Reportée en EN et IT.", ask: "Claude demande", q: "31 à 38 secondes selon le cran : « une trentaine », ou l'intervalle ?", done: "fait",
    kReal: "UNE VRAIE RELECTURE · 12 DÉCEMBRE", hReal: "Quatre notes, un quart d'heure.",
    w1: "« pair-à-pair » : on ne dirait pas peer-to-peer ?", w2: "ici aussi : peer-to-peer ?", w3: "je pense que c'est le câble : le déplacer ?", w4: "vérifie le coût sur la console", words: "les mots", check: "va vérifier",
    wrong: "pas le câblage", found: "le « trou » était ma propre règle",
    kOutro: "LA FORME", o1: "Je pointe.", o2: "Il fait le travail.", o3: "Il me le dit, et je le vois.",
    url: "mornati.net  ·  make review  ·  /blog-review", corr: "Ta correction", postTitle: "Un PC qui en fait trop", notePost: "Note · tout l'article",
  },
  it: {
    kNotes: "DA DOVE NASCE UN ARTICOLO", hNotes: "Prima gli appunti. Poi ore con un agente.",
    nTitle: "appunti.md", n1: "un PC contatta 300 indirizzi, l'alert dice scan", n2: "fai una ricerca: cosa vuol dire T1046?", n3: "trova dei dati: costo di un'analisi", n4: "verifica: è davvero uno scan?", n5: "fai un test: rilancialo con più contesto",
    langs: "tre lingue",
    kPr: "IL PRIMO GIRO", hPr: "Una pull request per ogni osservazione.",
    prTitle: "Articolo: un PC che esagera (EN/FR/IT)", prCmt: "2° paragrafo dopo la tabella: la parola “probabilmente”…", big: "una sezione da riscrivere", small: "una parola",
    kDesk: "LA SCRIVANIA DI REVISIONE", hDesk: "L'articolo, come un foglio di carta.",
    desk: "Review desk", hand: "Hand it to Claude", margin: "margine", note: "Nota su tutto l'articolo",
    kEdit: "CORREGGERE SUL POSTO", hEdit: "Doppio clic, scrivo, salvo.",
    eBefore: "Il dispositivo è il PC di uno dei ragazzi.", eAfter: "Il dispositivo è il PC di uno dei ragazzi. Non proprio un covo di hacker.", eWhy: "un po' di tono", save: "Salva", toast: "Corretto nel file",
    kMargin: "OPPURE UNA NOTA", hMargin: "Su un paragrafo, su parole, sull'articolo.",
    m1t: "Nota", m1: "Di' quanto ci ha messo ognuna, qui.", m2t: "Nota · su parole", m2q: "circa 8 centesimi", m2: "Verificalo sulla console, te l'ho aperta.", m3: "Intro troppo lunga?",
    kHand: "PASSARLO A CLAUDE", hHand: "Un comando, un passaggio.",
    copied: "copiato", read: "leggere ogni nota", apply: "applicarle tutte", carry: "riportarle nelle altre lingue", answer: "rispondere a ognuna",
    kBack: "LE RISPOSTE TORNANO", hBack: "Timbrate, o una domanda.",
    claude: "Claude", r1: "Console verificata: solo totali giornalieri. “Circa 8-9 centesimi”, con la precisazione.", r2: "Frase tenuta. Riportata in EN e FR.", ask: "Claude chiede", q: "Da 31 a 38 secondi secondo il passo: “una trentina” o l'intervallo?", done: "fatto",
    kReal: "UNA REVISIONE VERA · 12 DICEMBRE", hReal: "Quattro note, un quarto d'ora.",
    w1: "“pair-à-pair”: non si dice peer-to-peer?", w2: "anche qui: peer-to-peer?", w3: "secondo me è il cavo: lo sposto?", w4: "verifica il costo sulla console", words: "le parole", check: "vai a verificare",
    wrong: "non il cablaggio", found: "il “buco” era una mia regola",
    kOutro: "LA FORMA", o1: "Io indico.", o2: "Lui fa il lavoro.", o3: "Me lo dice, e lo vedo.",
    url: "mornati.net  ·  make review  ·  /blog-review", corr: "La tua correzione", postTitle: "Un PC che esagera", notePost: "Nota · tutto l'articolo",
  },
};

/* ------------------------------------------------------------------ palette */
const P = {
  ink: "#15171c", pencil: "#4c5260", paper: "#ffffff", grid: "#dce7f3", rule: "#d3dbe6", desk: "#f6f9fc",
  blue: "#2b46d6", yellow: "#ffe14a", wash: "rgba(255, 225, 74, .45)", mint: "#7fe3cf", mintInk: "#0f7a63",
  pink: "#ff9fc4", pinkInk: "#b4245f", code: "#eef1f5",
};

function deskBg() {
  ctx.fillStyle = P.desk; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = P.grid; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 32) { ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke(); }
  ctx.restore();
}

/* ------------------------------------------------------------------ helpers */
/* Grey bars standing for lines of text; deterministic widths. */
function bars(x, y, w, n, o = {}) {
  const R = rng(o.seed ?? 7), lh = o.lh ?? 18, a = o.alpha ?? 1;
  for (let i = 0; i < n; i++) {
    const ww = i === n - 1 ? w * (0.35 + R() * 0.3) : w * (0.82 + R() * 0.18);
    panel(x, y + i * lh, ww, 7, { r: 3.5, fill: o.color ?? "#cfd6e0", stroke: false, alpha: a });
  }
  return n * lh;
}

/* The paper sheet of a post: a framed white page. */
function sheet(x, y, w, h, a = 1) {
  panel(x + 5, y + 6, w, h, { r: 6, fill: "rgba(21,23,28,.10)", stroke: false, alpha: a });
  panel(x, y, w, h, { r: 6, fill: P.paper, stroke: P.ink, lw: 2, alpha: a });
}

/* The desk's top bar, small. */
function topbar(y, a = 1, press = 0) {
  panel(0, y, W, 46, { r: 0, fill: "#ffffff", stroke: false, alpha: a });
  line([[0, y + 46], [W, y + 46]], P.ink, 2, a);
  text("✎ " + S.desk, 40, y + 30, { size: 20, weight: 800, font: SORA, color: P.ink, alpha: a });
  panel(180 + 4, y + 34, 120, 5, { r: 2, fill: P.yellow, stroke: false, alpha: a });
  pill("EN", 830, y + 23, { size: 12, fill: "#ffffff", stroke: P.ink, color: P.ink, align: "center", alpha: a, font: MONO });
  text("FR   IT", 880, y + 28, { size: 12, font: MONO, color: P.pencil, alpha: a });
  const s = 1 - 0.06 * Math.sin(Math.PI * clamp(press));
  ctx.save(); ctx.translate(1110, y + 23); ctx.scale(s, s); ctx.translate(-1110, -(y + 23));
  panel(1010, y + 7, 200, 32, { r: 4, fill: P.yellow, stroke: P.ink, lw: 2, alpha: a });
  text(S.hand + "  →", 1110, y + 28, { size: 15, weight: 800, font: SORA, color: P.ink, align: "center", alpha: a });
  ctx.restore();
}

/* A sticky note. kind: note | done | ask | edit */
function sticky(x, y, w, h, kind, title, body, a = 1, o = {}) {
  if (a <= 0) return;
  const fill = kind === "ask" ? P.pink : kind === "edit" ? "#ffffff" : kind === "done" ? "#ffffff" : P.yellow;
  const stroke = kind === "edit" ? P.blue : kind === "done" ? P.rule : false;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2); ctx.rotate((o.tilt ?? 0) * Math.PI / 180); ctx.translate(-(x + w / 2), -(y + h / 2));
  panel(x, y, w, h, { r: 3, fill, stroke, lw: 2, alpha: a, shadow: true });
  text(title, x + 14, y + 24, { size: 13, weight: 800, font: SORA, color: P.ink, alpha: a });
  let yy = y + 34;
  if (o.quote) {
    line([[x + 14, yy], [x + 14, yy + 18]], P.ink, 2, a);
    text(o.quote, x + 22, yy + 14, { size: 13, color: P.pencil, alpha: a, font: INTER });
    yy += 26;
  }
  para(body, x + 14, yy + 12, w - 28, { size: 14, lh: 18, color: P.ink, alpha: a, k: o.k ?? 1 });
  ctx.restore();
}

function reply(x, y, w, s, a, o = {}) {
  if (a <= 0) return 0;
  const lines = wrap(s, w - 24, 13);
  const h = 30 + lines.length * 17;
  panel(x, y, w, h, { r: 6, fill: o.ask ? "#ffe0ec" : "#d6f6ee", stroke: false, alpha: a });
  text(o.title ?? S.claude, x + 12, y + 18, { size: 12, weight: 800, font: SORA, color: o.ask ? P.pinkInk : P.mintInk, alpha: a });
  para(s, x + 12, y + 36, w - 24, { size: 13, lh: 17, color: P.ink, alpha: a });
  return h;
}

function stamp(s, x, y, k) {
  if (k <= 0) return;
  const sc = 1.6 - 0.6 * outBack(k);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-8 * Math.PI / 180); ctx.scale(sc, sc);
  ctx.globalAlpha *= clamp(k * 2);
  panel(-36, -16, 72, 30, { r: 4, fill: "rgba(255,255,255,.85)", stroke: P.mintInk, lw: 2 });
  text(s, 0, 6, { size: 15, weight: 800, font: SORA, color: P.mintInk, align: "center" });
  ctx.restore();
}

function doc(x, y, w, h, label, a = 1, o = {}) {
  if (a <= 0) return;
  panel(x, y, w, h, { r: 8, fill: "#ffffff", stroke: o.ring ?? P.rule, lw: o.ring ? 2.5 : 1.5, alpha: a, shadow: true });
  text(label, x + 14, y + 26, { size: 15, weight: 800, font: MONO, color: o.ring ?? P.ink, alpha: a });
  bars(x + 14, y + 42, w - 28, Math.floor((h - 52) / 16), { lh: 16, alpha: a, seed: hash(label) });
}

/* A text paragraph on the sheet, with optional yellow wash on a word range. */
function sheetText(s, x, y, w, o = {}) {
  return para(s, x, y, w, Object.assign({ size: 17, lh: 25, color: P.ink, font: INTER }, o));
}

/* ------------------------------------------------------------------- scenes */
function sNotes(t, d, cues) {
  kicker(S.kNotes, seg(t, 0.1, 0.6));
  headline(S.hNotes, seg(t, 0.2, 0.9), 140, 42);
  const a1 = at(cues, 1, 3), a2 = at(cues, 2, 6.5);
  const kn = seg(t, 0.4, 1);
  sheet(90, 190, 560, 380, kn);
  text(S.nTitle, 114, 224, { size: 15, weight: 700, font: MONO, color: P.pencil, alpha: kn });
  const rows = [S.n1, S.n2, S.n3, S.n4, S.n5];
  rows.forEach((r, i) => {
    const y = 270 + i * 56, isAsk = i > 0;
    const kw = isAsk ? seg(t, a1 + (i - 1) * 0.55, a1 + (i - 1) * 0.55 + 0.4) : 0;
    if (kw > 0) panel(108, y - 22, 524 * outCubic(kw), 34, { r: 4, fill: P.wash, stroke: false });
    text((isAsk ? "→ " : "- ") + r, 118, y, { size: 16, font: MONO, color: P.ink, alpha: seg(t, 0.6 + i * 0.25, 1 + i * 0.25) });
  });
  // the post in three languages
  const ka = seg(t, a2, a2 + 0.5);
  arrow(670, 380, 770, 380, ka, P.ink);
  ["EN", "FR", "IT"].forEach((l, i) => {
    const k = outBack(seg(t, a2 + 0.3 + i * 0.25, a2 + 0.8 + i * 0.25));
    doc(800 + i * 40, 230 + i * 50, 300, 250, "index." + l.toLowerCase() + ".md", clamp(k));
  });
  text(S.langs, 1030, 620, { size: 22, weight: 800, font: SORA, align: "center", color: P.blue, alpha: seg(t, a2 + 1, a2 + 1.4) });
}

function sPr(t, d, cues) {
  kicker(S.kPr, seg(t, 0.1, 0.6));
  headline(S.hPr, seg(t, 0.2, 0.9), 140, 42);
  const a1 = at(cues, 1, 2.5), a2 = at(cues, 2, 5);
  const kp = seg(t, 0.3, 0.9);
  panel(90, 190, 700, 400, { r: 10, fill: "#ffffff", stroke: P.rule, lw: 1.5, alpha: kp, shadow: true });
  pill("Open", 112, 220, { size: 13, fill: "#1f9d63", stroke: false, color: "#ffffff", alpha: kp });
  text(S.prTitle, 182, 226, { size: 16, weight: 700, color: P.ink, alpha: kp });
  // a diff
  for (let i = 0; i < 7; i++) {
    const y = 258 + i * 26, c = i === 2 || i === 3 ? "#e6ffec" : i === 5 ? "#ffebe9" : "#ffffff";
    panel(110, y, 660, 24, { r: 0, fill: c, stroke: false, alpha: kp });
    text(i === 2 || i === 3 ? "+" : i === 5 ? "−" : " ", 120, y + 17, { size: 14, font: MONO, color: P.pencil, alpha: kp });
    bars(140, y + 9, 560, 1, { seed: 30 + i, alpha: kp });
  }
  // the comment, describing a place in words
  const kc = seg(t, a1, a1 + 0.5);
  panel(150, 450, 600, 110, { r: 10, fill: "#f6f8fa", stroke: P.rule, lw: 1.5, alpha: kc });
  dot(180, 480, 14, P.ink, kc);
  para(S.prCmt, 210, 482, 520, { size: 16, lh: 22, color: P.ink, alpha: kc, k: seg(t, a1, a1 + 1.6) });
  // big change ok, one word too heavy
  const kb = seg(t, a2, a2 + 0.5), ks = seg(t, a2 + 0.6, a2 + 1.1);
  panel(840, 240, 340, 110, { r: 12, fill: "#ffffff", stroke: "#1f9d63", lw: 2, alpha: kb });
  check(890, 295, 34, "#1f9d63", kb);
  para(S.big, 930, 290, 230, { size: 20, lh: 24, weight: 700, color: P.ink, alpha: kb });
  panel(840, 380, 340, 110, { r: 12, fill: "#ffffff", stroke: "#d6455d", lw: 2, alpha: ks });
  cross(890, 435, 34, "#d6455d", ks);
  para(S.small, 930, 440, 230, { size: 20, lh: 24, weight: 700, color: P.ink, alpha: ks });
}

/* the sheet + margin layout shared by the desk scenes */
const SX = 140, SY = 150, SW = 640, SH = 470, MX = 830, MW = 330;
function deskFrame(a = 1, press = 0) {
  sheet(SX, SY, SW, SH, a);
  topbar(80, a, press);
}

function sheetBody(a, o = {}) {
  text(S.postTitle, SX + 40, SY + 54, { size: 30, weight: 800, font: SORA, color: P.ink, alpha: a });
  bars(SX + 40, SY + 84, SW - 80, 3, { seed: 3, lh: 18, alpha: a });
  // paragraph 1
  bars(SX + 40, SY + 160, SW - 80, 3, { seed: 11, lh: 20, color: "#b9c2ce", alpha: a });
  // paragraph 2: the sentence we correct
  if (!o.hideP2) sheetText(o.p2 ?? S.eBefore, SX + 40, SY + 250, SW - 80, { alpha: a });
  // paragraph 3 with words to note
  const y3 = SY + 316;
  if (o.wash) panel(SX + 36, y3 - 14, 230 * o.wash, 26, { r: 3, fill: o.washColor ?? P.wash, stroke: false });
  bars(SX + 40, y3, SW - 80, 4, { seed: 21, lh: 20, color: "#b9c2ce", alpha: a });
  bars(SX + 40, y3 + 100, SW - 80, 3, { seed: 27, lh: 20, color: "#b9c2ce", alpha: a });
}

function sDesk(t, d, cues) {
  const a1 = at(cues, 1, 2.5);
  const k = seg(t, 0.2, 0.9);
  deskFrame(k);
  sheetBody(k);
  // margin, labelled
  const km = seg(t, a1 + 0.8, a1 + 1.3);
  panel(MX, SY, MW, SH, { r: 6, fill: "rgba(255,255,255,.35)", stroke: P.rule, lw: 1.5, alpha: km });
  text(S.margin, MX + MW / 2, SY + SH / 2, { size: 26, weight: 800, font: SORA, align: "center", color: P.pencil, alpha: km });
  panel(MX + 20, SY + 18, MW - 40, 36, { r: 6, fill: "transparent", stroke: P.rule, lw: 1.5, alpha: km });
  text("▤ " + S.note, MX + MW / 2, SY + 42, { size: 14, color: P.pencil, align: "center", alpha: km });
  // the command
  const kc = seg(t, a1, a1 + 0.5);
  panel(360, 640, 560, 46, { r: 8, fill: "#181b21", stroke: false, alpha: kc });
  text("$ make review   →  http://127.0.0.1:8791", 384, 670, { size: 17, font: MONO, color: "#edf1f6", alpha: kc });
  kicker(S.kDesk, seg(t, 0.1, 0.6), 80, 50);
}

function sEdit(t, d, cues) {
  kicker(S.kEdit, seg(t, 0.1, 0.6), 80, 50);
  const a1 = at(cues, 1, 3);
  deskFrame(1);
  const ke = seg(t, 0.8, 1.2) * (1 - seg(t, at(cues, 1, 3), at(cues, 1, 3) + 0.3));
  sheetBody(1, { hideP2: t > 0.8 });
  if (ke > 0) {
    // the editor
    panel(SX + 30, SY + 222, SW - 60, 70, { r: 6, fill: "#ffffff", stroke: P.blue, lw: 2.5, alpha: ke });
    const typedK = seg(t, 1.2, Math.max(2.6, a1 - 0.6));
    const s = S.eBefore + typed(S.eAfter.slice(S.eBefore.length), typedK);
    para(s, SX + 44, SY + 250, SW - 100, { size: 15, lh: 21, font: MONO, color: P.ink, alpha: ke });
    const ks = seg(t, a1 - 0.4, a1);
    panel(SX + 30, SY + 300, 300, 34, { r: 4, fill: "#fff8d6", stroke: P.ink, lw: 1.5, alpha: ke });
    text(S.eWhy, SX + 44, SY + 322, { size: 14, color: P.pencil, alpha: ke });
    panel(SX + SW - 160, SY + 300, 130, 34, { r: 4, fill: P.yellow, stroke: P.ink, lw: 2, alpha: ke });
    text("✓ " + S.save, SX + SW - 95, SY + 322, { size: 15, weight: 800, font: SORA, align: "center", alpha: ke });
    if (ks > 0 && t < a1) highlight(SX + SW - 166, SY + 294, 142, 46, ks, P.ink);
  }
  // after save: the correction card in the margin, the file, the toast
  const kd = seg(t, a1, a1 + 0.5);
  if (kd > 0) {
    sheetText(S.eAfter, SX + 40, SY + 250, SW - 80, { alpha: kd });
    const h = 150;
    panel(MX, SY + 200, MW, h, { r: 4, fill: "#ffffff", stroke: P.blue, lw: 2, alpha: kd, shadow: true });
    text("✎ " + S.corr, MX + 14, SY + 226, { size: 13, weight: 800, font: SORA, alpha: kd });
    para(S.eAfter, MX + 14, SY + 252, MW - 28, { size: 13, lh: 18, color: P.blue, alpha: kd });
    para(S.eWhy, MX + 14, SY + 320, MW - 28, { size: 13, lh: 18, color: P.pencil, alpha: kd });
    const kt = seg(t, a1 + 0.2, a1 + 0.6) * (1 - seg(t, d - 0.8, d - 0.4));
    panel(500, 650, 280, 40, { r: 6, fill: P.ink, stroke: false, alpha: kt });
    text(S.toast, 640, 676, { size: 16, weight: 700, color: "#ffffff", align: "center", alpha: kt });
    const kf = seg(t, a1 + 0.5, a1 + 1.1);
    doc(MX + 60, SY + 380, 220, 76, "index.md", kf, { ring: P.blue });
  }
}

function sMargin(t, d, cues) {
  kicker(S.kMargin, seg(t, 0.1, 0.6), 80, 50);
  const a1 = at(cues, 1, 4);
  deskFrame(1);
  const kw = seg(t, 1.2, 1.7);
  sheetBody(1, { p2: S.eAfter, wash: kw });
  const tilt = [-0.6, 0.7, -0.3];
  // whole-post note at the top of the margin
  const k3 = seg(t, 2.2, 2.7);
  sticky(MX, SY, MW, 70, "note", S.notePost, S.m3, k3, { tilt: tilt[2] });
  // note on paragraph 2
  const k1 = seg(t, 0.5, 1);
  sticky(MX, SY + 90 + 30 * (1 - k1), MW, 90, "note", S.m1t, S.m1, k1, { tilt: tilt[0] });
  // note on selected words
  const k2 = seg(t, 1.6, 2.1);
  sticky(MX, SY + 200 + 30 * (1 - k2), MW, 140, "note", S.m2t, S.m2, k2, { tilt: tilt[1], quote: S.m2q });
  // leader lines when they "stick" next to their paragraph
  const kl = seg(t, a1, a1 + 0.6);
  line(partial([[SX + SW + 4, SY + 255], [MX - 6, SY + 135]], kl), P.ink, 1.5, 0.6, [4, 4]);
  line(partial([[SX + 270, SY + 316], [MX - 6, SY + 270]], kl), P.ink, 1.5, 0.6, [4, 4]);
}

function sHand(t, d, cues) {
  kicker(S.kHand, seg(t, 0.1, 0.6), 80, 50);
  const a1 = at(cues, 1, 3), a2 = at(cues, 2, 6);
  const press = seg(t, 0.4, 0.8);
  deskFrame(1 - 0.6 * seg(t, a1 - 0.6, a1), press);
  sheetBody(1 - 0.6 * seg(t, a1 - 0.6, a1), { p2: S.eAfter, wash: 1 });
  // the popover with the command
  const kp = seg(t, 0.8, 1.3);
  panel(760, 140, 460, 150, { r: 10, fill: "#ffffff", stroke: P.ink, lw: 2, alpha: kp, shadow: true });
  text(S.hand, 784, 176, { size: 20, weight: 800, font: SORA, alpha: kp });
  panel(784, 196, 412, 64, { r: 6, fill: P.code, stroke: false, alpha: kp });
  text("/blog-review content/en/posts/", 800, 222, { size: 14, font: MONO, alpha: kp });
  text("  a-pc-doing-too-much…/index.md", 800, 244, { size: 14, font: MONO, alpha: kp });
  pill("✓ " + S.copied, 1120, 176, { size: 12, fill: "#d6f6ee", stroke: false, color: P.mintInk, align: "center", alpha: kp * seg(t, 1.4, 1.8) });
  // Claude Code terminal running the pass
  const kt = seg(t, a1 - 0.5, a1 - 0.1);
  if (kt > 0) {
    panel(120, 200, 620, 380, { r: 12, fill: "#181b21", stroke: false, alpha: kt, shadow: true });
    text("Claude Code", 144, 232, { size: 14, weight: 700, font: MONO, color: "#8a92a0", alpha: kt });
    text("> /blog-review content/en/posts/…/index.md", 144, 270, { size: 15, font: MONO, color: "#edf1f6", alpha: kt });
    const steps = [S.read, S.apply, S.carry, S.answer];
    steps.forEach((s, i) => {
      const a = i < 2 ? a1 + 0.6 + i * 0.9 : a2 + (i - 2) * 1.0, k = seg(t, a, a + 0.4);
      text("· " + s, 160, 320 + i * 44, { size: 18, font: MONO, color: "#edf1f6", alpha: k });
      check(700, 314 + i * 44, 18, "#7fe3cf", seg(t, a + 0.5, a + 0.9));
    });
  }
  // three files updated
  ["en", "fr", "it"].forEach((l, i) => {
    const k = outBack(seg(t, a2 + 0.2 + i * 0.3, a2 + 0.7 + i * 0.3));
    doc(800, 330 + i * 92, 360, 78, "index." + l + ".md", clamp(k), { ring: P.blue });
    pill("±", 1130, 352 + i * 92, { size: 13, fill: P.yellow, stroke: false, color: P.ink, align: "center", alpha: clamp(k) });
  });
}

function sBack(t, d, cues) {
  kicker(S.kBack, seg(t, 0.1, 0.6), 80, 50);
  const a1 = at(cues, 1, 3), a2 = at(cues, 2, 6);
  deskFrame(1);
  sheetBody(1, { p2: S.eAfter, wash: 1, washColor: seg(t, a2, a2 + 0.3) > 0 ? "rgba(255,159,196,.55)" : P.wash });
  // done card 1: the console check
  const k1 = seg(t, 0.4, 0.9);
  panel(MX, SY - 10, MW, 200, { r: 3, fill: "#ffffff", stroke: P.rule, lw: 1.5, alpha: k1, shadow: true });
  text("Note · " + S.m2q, MX + 14, SY + 14, { size: 13, weight: 800, font: SORA, alpha: k1 });
  para(S.m2, MX + 14, SY + 38, MW - 28, { size: 13, lh: 17, color: P.pencil, alpha: k1 });
  reply(MX + 12, SY + 66, MW - 24, S.r1, seg(t, a1 - 0.2, a1 + 0.3));
  stamp(S.done, MX + MW - 50, SY + 170, seg(t, a1 + 0.4, a1 + 0.9));
  // done card 2: the correction
  const k2 = seg(t, 0.6, 1.1);
  panel(MX, SY + 205, MW, 120, { r: 3, fill: "#ffffff", stroke: P.blue, lw: 1.5, alpha: k2, shadow: true });
  text("✎ " + S.corr, MX + 14, SY + 229, { size: 13, weight: 800, font: SORA, alpha: k2 });
  reply(MX + 12, SY + 245, MW - 24, S.r2, seg(t, a1 + 0.6, a1 + 1.1));
  stamp(S.done, MX + MW - 50, SY + 306, seg(t, a1 + 1.2, a1 + 1.7));
  // the question
  const kq = seg(t, a2, a2 + 0.5);
  if (kq > 0) {
    panel(MX, SY + 340 + 20 * (1 - kq), MW, 190, { r: 3, fill: P.pink, stroke: false, alpha: kq, shadow: true });
    text("▤ " + S.ask, MX + 14, SY + 366, { size: 13, weight: 800, font: SORA, alpha: kq });
    reply(MX + 12, SY + 378, MW - 24, S.q, kq, { ask: true, title: S.claude });
    panel(MX + 12, SY + 470, MW - 24, 30, { r: 4, fill: "#ffffff", stroke: false, alpha: kq });
  }
}

function sReal(t, d, cues) {
  kicker(S.kReal, seg(t, 0.1, 0.6));
  headline(S.hReal, seg(t, 0.2, 0.9), 140, 42);
  const a1 = at(cues, 1, 3), a2 = at(cues, 2, 6);
  // timeline 16:39 -> 16:56
  const kl = seg(t, 0.4, 1.4);
  line(partial([[120, 230], [1160, 230]], kl), P.ink, 3, 1);
  text("16:39", 120, 212, { size: 15, font: MONO, color: P.pencil, alpha: seg(t, 0.4, 0.7) });
  text("16:56", 1160, 212, { size: 15, font: MONO, color: P.pencil, align: "right", alpha: seg(t, 1.2, 1.5) });
  const notes = [[S.w1, "w"], [S.w2, "w"], [S.w3, "c"], [S.w4, "c"]];
  notes.forEach(([s, kind], i) => {
    const x = 120 + i * 265, k = outBack(seg(t, 0.6 + i * 0.35, 1.1 + i * 0.35));
    dot(x + 120, 230, 7, P.ink, clamp(k));
    const isCheck = kind === "c", hi = isCheck ? seg(t, a1, a1 + 0.5) : 0;
    ctx.save(); ctx.globalAlpha *= clamp(k);
    panel(x, 262, 240, 130, { r: 3, fill: hi > 0 ? P.yellow : "#fff6b8", stroke: hi > 0 ? P.ink : false, lw: 2, shadow: true });
    para(s, x + 14, 292, 212, { size: 15, lh: 20, color: P.ink });
    ctx.restore();
  });
  // labels: words vs go and check
  const kw = seg(t, a1, a1 + 0.5);
  line([[130, 410], [600, 410]], P.pencil, 2, kw);
  text(S.words, 365, 438, { size: 18, weight: 700, font: SORA, align: "center", color: P.pencil, alpha: kw });
  line([[660, 410], [1145, 410]], P.ink, 3, kw);
  text(S.check, 902, 438, { size: 22, weight: 800, font: SORA, align: "center", color: P.ink, alpha: kw });
  // the wrong guess, and the real cause
  const kg = seg(t, a2, a2 + 0.5), kf = seg(t, a2 + 0.9, a2 + 1.4);
  panel(250, 490, 330, 70, { r: 8, fill: "#ffffff", stroke: "#d6455d", lw: 2, alpha: kg });
  cross(290, 525, 26, "#d6455d", kg);
  text(S.wrong, 320, 532, { size: 20, weight: 700, color: P.ink, alpha: kg });
  arrow(595, 525, 680, 525, kf, P.ink);
  panel(700, 490, 420, 70, { r: 8, fill: "#d6f6ee", stroke: P.mintInk, lw: 2, alpha: kf });
  check(740, 525, 26, P.mintInk, kf);
  text(S.found, 770, 532, { size: 20, weight: 800, color: P.ink, alpha: kf });
}

function sOutro(t, d, cues) {
  kicker(S.kOutro, seg(t, 0.1, 0.6));
  [S.o1, S.o2, S.o3].forEach((s, i) => {
    const a = at(cues, i, 0.5 + i * 1.4), k = seg(t, a, a + 0.5);
    const col = i === 0 ? P.ink : i === 1 ? P.blue : P.mintInk;
    if (i === 0) panel(118, 214, measure(s, 56, 800, SORA) + 24, 52, { r: 4, fill: P.wash, stroke: false, alpha: k });
    text(s, 130, 256 + i * 110, { size: 56, weight: 800, font: SORA, alpha: k, color: col });
  });
  stamp(S.done, 1060, 480, seg(t, at(cues, 2, 3) + 0.6, at(cues, 2, 3) + 1.1));
  text(S.url, 640, 620, { size: 16, font: MONO, color: P.pencil, align: "center", alpha: seg(t, at(cues, 2, 3) + 0.8, at(cues, 2, 3) + 1.3) });
}

VIDEO.create({
  title: { en: "The review desk", fr: "Le bureau de relecture", it: "La scrivania di revisione" },
  kicker: { en: "mornati.net · how a post gets reviewed", fr: "mornati.net · comment un article est relu", it: "mornati.net · come viene rivisto un articolo" },
  langs: ["en", "fr", "it"],
  theme: {
    bg: "#ffffff", bg2: P.desk, panel: "#ffffff", panel2: P.code, line: P.rule,
    ink: P.ink, soft: P.pencil, faint: "#8a92a0", accent: P.blue, accent2: "#7c5cff",
    good: "#1f9d63", warn: "#d98a00", bad: "#d6455d", deep: "#e9edff", term: "#181b21", termInk: "#edf1f6",
  },
  background: deskBg,
  strings: STR,
  poster: "back",
  scenes: { notes: sNotes, pr: sPr, desk: sDesk, edit: sEdit, margin: sMargin, hand: sHand, back: sBack, real: sReal, outro: sOutro },
});
