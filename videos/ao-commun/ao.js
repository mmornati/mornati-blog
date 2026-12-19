/* Shared pieces of the "Ordinary Attacks" / "Attaques ordinaires" / "Attacchi ordinari"
 * video series. Load it after ../engine/engine.js and before the episode's timing.js:
 *
 *   <script src="../engine/engine.js"></script>
 *   <script src="../ao-commun/ao.js"></script>
 *   <script src="timing.js"></script>
 *   <script src="scenes.js"></script>
 *
 * It gives every episode the same identity (BREACH palette: night, red line for the
 * attack, cyan cursor for the defence), the series strings, a background, a few
 * reusable drawings (phone with messages, cards) and the two closing scenes:
 * aoGestures() (three things to do) and aoOutro() (takeaway + where to play it).
 * Episodes call aoCreate({...}) instead of VIDEO.create({...}).
 * Pure functions of t only: no Math.random, no Date.
 */
"use strict";

const AO_THEME = {
  bg: "#07090F", bg2: "#0D1220", panel: "#111827", panel2: "#18223A", line: "#26324A",
  ink: "#EEF2F9", soft: "#AEB9D0", faint: "#6B7A99",
  accent: "#FF3D5A", accent2: "#2DE2FF", good: "#3DDC97", warn: "#FFB547", bad: "#FF3D5A",
  deep: "#1A0F18", term: "#05070C", termInk: "#D8E1F0",
};

const AO_STR = {
  en: {
    aoSeries: "ORDINARY ATTACKS", aoEp: "EPISODE",
    aoYou: "FOR YOU", aoTeam: "FOR YOUR TEAM", aoTech: "IF YOU'RE TECHNICAL",
    aoTake: "TAKEAWAY", aoPlay: "Live it from the inside in BREACH",
    aoUrl: "blog.mornati.net  ·  breach-game.github.io",
  },
  fr: {
    aoSeries: "ATTAQUES ORDINAIRES", aoEp: "ÉPISODE",
    aoYou: "POUR VOUS", aoTeam: "POUR VOTRE ÉQUIPE", aoTech: "SI VOUS ÊTES TECH",
    aoTake: "À RETENIR", aoPlay: "Le vivre de l'intérieur dans BREACH",
    aoUrl: "blog.mornati.net  ·  breach-game.github.io",
  },
  it: {
    aoSeries: "ATTACCHI ORDINARI", aoEp: "EPISODIO",
    aoYou: "PER TE", aoTeam: "PER IL TUO TEAM", aoTech: "SE SEI TECNICO",
    aoTake: "DA RICORDARE", aoPlay: "Vivilo dall'interno in BREACH",
    aoUrl: "blog.mornati.net  ·  breach-game.github.io",
  },
};

/* Night background, faint grid, and the red line / cyan cursor signature top right. */
function aoBackground(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, C.bg2); g.addColorStop(1, C.bg);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = C.line; ctx.globalAlpha = 0.14; ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
  // signature: series name, a red slash and a blinking cyan cursor
  const label = (window.S && S.aoSeries) || "";
  const ep = window.AO_EP != null ? ` · ${String(window.AO_EP).padStart(2, "0")}` : "";
  const s = label + ep;
  text(s, W - 80 - 44, 50, { size: 12, weight: 600, font: MONO, color: C.faint, align: "right", spacing: "2px" });
  line([[W - 80 - 34, 55], [W - 80 - 22, 39]], C.accent, 2, 0.9);
  const blink = Math.floor(t * 1.6) % 2 === 0 ? 1 : 0.25;
  ctx.save(); ctx.globalAlpha = blink; ctx.fillStyle = C.accent2; ctx.fillRect(W - 80 - 10, 39, 9, 14); ctx.restore();
}

/* A phone (x, y = top-left, 260×500) showing messages.
 * msgs = [{s: "text", a: appear time, me: bool, from: "sender label"}]. */
function aoPhone(x, y, t, msgs, o = {}) {
  const w = o.w ?? 260, h = o.h ?? 500, k = o.alpha ?? 1;
  panel(x, y, w, h, { r: 34, fill: "#0A0E18", stroke: C.line, lw: 2, alpha: k });
  panel(x + 12, y + 14, w - 24, h - 28, { r: 24, fill: C.panel, stroke: false, alpha: k });
  panel(x + w / 2 - 36, y + 22, 72, 14, { r: 7, fill: "#0A0E18", stroke: false, alpha: k });
  if (o.title) text(o.title, x + w / 2, y + 66, { size: 14, weight: 700, font: INTER, color: C.ink, align: "center", alpha: k });
  if (o.sub) text(o.sub, x + w / 2, y + 84, { size: 11, font: MONO, color: C.faint, align: "center", alpha: k });
  let yy = y + 108;
  const maxW = w - 70;
  msgs.forEach(m => {
    const kk = seg(t, m.a ?? 0, (m.a ?? 0) + 0.35);
    if (kk <= 0) return;
    const lines = wrap(m.s, maxW, 13, 400, INTER);
    const bw = Math.min(maxW, Math.max(...lines.map(l => measure(l, 13, 400, INTER)))) + 24, bh = lines.length * 18 + 16;
    const bx = m.me ? x + w - 24 - bw : x + 24;
    const dy = (1 - outCubic(kk)) * 10;
    panel(bx, yy + dy, bw, bh, { r: 14, fill: m.me ? "#123B47" : C.panel2, stroke: m.warn ? C.accent : false, lw: 1.5, alpha: k * kk });
    lines.forEach((l, i) => text(l, bx + 12, yy + dy + 22 + i * 18, { size: 13, font: INTER, color: C.ink, alpha: k * kk }));
    if (m.from) text(m.from, bx + 4, yy - 6, { size: 10, font: MONO, color: C.faint, alpha: k * kk });
    yy += bh + (m.from ? 26 : 12);
  });
}

/* Card with a title and a wrapped body. */
function aoCard(x, y, w, h, title, body, o = {}) {
  const k = o.alpha ?? 1;
  if (k <= 0) return;
  const dy = (1 - outCubic(clamp(k))) * 14;
  panel(x, y + dy, w, h, { r: 14, fill: C.panel, stroke: o.color ?? C.line, lw: 1.5, alpha: k });
  if (o.label) text(o.label, x + 22, y + dy + 32, { size: 12, weight: 600, font: MONO, color: o.color ?? C.accent, spacing: "1.5px", alpha: k });
  const ty = o.label ? 64 : 40;
  text(title, x + 22, y + dy + ty, { size: o.titleSize ?? 22, weight: 700, font: SORA, color: C.ink, alpha: k });
  if (body) para(body, x + 22, y + dy + ty + 30, w - 44, { size: o.size ?? 16, lh: (o.size ?? 16) * 1.4, color: C.soft, alpha: k });
}

/* Big number rolling up, with a caption under it. */
function aoNumber(value, x, y, k, caption, o = {}) {
  const v = value * outCubic(clamp(k));
  const s = (o.prefix ?? "") + (o.decimals ? v.toFixed(o.decimals) : Math.round(v).toLocaleString(LANG)) + (o.suffix ?? "");
  text(s, x, y, { size: o.size ?? 72, weight: 800, font: SORA, color: o.color ?? C.accent, align: o.align ?? "left", alpha: clamp(k * 3) });
  if (caption) para(caption, o.align === "center" ? x - (o.capW ?? 300) / 2 : x, y + 34, o.capW ?? 300, { size: 15, lh: 21, color: C.soft, alpha: clamp(k * 3) });
}

/* Title block used at the top of a scene: kicker + headline, both following the voice. */
function aoHead(kick, title, t, o = {}) {
  kicker(kick, seg(t, 0.05, 0.5));
  headline(title, seg(t, 0.15, 0.8), o.y ?? 132, o.size ?? 40);
}

/* Scene factory: the three things to do. Sentence 0 introduces, sentences 1–3 reveal
 * the cards in order. S.g1 / S.g2 / S.g3 are the card texts, S.gHead the headline. */
function aoGestures() {
  return function (t, d, cues) {
    aoHead(S.gKick || "", S.gHead, t);
    const cols = [[S.aoYou, S.g1, C.accent2], [S.aoTeam, S.g2, C.good], [S.aoTech, S.g3, C.warn]];
    cols.forEach(([lab, body, col], i) => {
      const a = at(cues, i + 1, 2 + i * 3);
      const k = seg(t, a - 0.1, a + 0.5);
      const x = 80 + i * 380;
      panel(x, 210, 350, 260, { r: 16, fill: C.panel, stroke: k > 0.5 ? col : C.line, lw: 1.5, alpha: 0.35 + 0.65 * k });
      text(lab, x + 24, 250, { size: 13, weight: 700, font: MONO, color: col, spacing: "1.5px", alpha: 0.35 + 0.65 * k });
      text(String(i + 1), x + 326, 258, { size: 40, weight: 800, font: SORA, color: col, align: "right", alpha: 0.2 + 0.4 * k });
      para(body, x + 24, 306, 300, { size: 23, lh: 30, color: C.ink, alpha: k, weight: 600, font: SORA });
    });
  };
}

/* Scene factory: takeaway + where to live it in BREACH + URL. */
function aoOutro() {
  return function (t, d, cues) {
    kicker(S.aoTake, seg(t, 0.05, 0.5));
    const k1 = seg(t, 0.2, 0.9);
    para(S.take, 80, 170, 1000, { size: 40, lh: 52, weight: 800, font: SORA, color: C.ink, alpha: k1 });
    const a = at(cues, 1, 4);
    const k2 = seg(t, a, a + 0.6);
    panel(80, 400, 1120, 120, { r: 16, fill: C.panel, stroke: C.accent2, lw: 1.5, alpha: k2 });
    text(S.aoPlay, 110, 446, { size: 14, weight: 700, font: MONO, color: C.accent2, spacing: "1px", alpha: k2 });
    text(S.mission, 110, 488, { size: 24, weight: 700, font: SORA, color: C.ink, alpha: k2 });
    text(S.aoUrl, 640, 600, { size: 16, font: MONO, color: C.faint, align: "center", alpha: seg(t, a + 0.6, a + 1.2) });
  };
}

/* VIDEO.create with the series theme, background and strings merged in. */
function aoCreate(def) {
  window.AO_EP = def.episode;
  const strings = {};
  Object.keys(AO_STR).forEach(l => { strings[l] = Object.assign({}, AO_STR[l], (def.strings || {})[l]); });
  VIDEO.create(Object.assign({}, def, {
    theme: Object.assign({}, AO_THEME, def.theme || {}),
    background: def.background || aoBackground,
    strings,
  }));
}
