/* Ordinary Attacks, episode 28: the API key and the bill (LLMjacking).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Sysdig TRT named LLMjacking (May 2024); worst-case estimates
 * > $46,000/day, > $100,000/day with newer models (Sept 2024). Estimates.
 */
"use strict";

function grp(v, sep) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, sep); }

const STR = {
  en: {
    kScene: "MONDAY, 9:04 A.M.", hScene: "The bill of a little prototype.",
    usual: "usually €20 / month", now: "this month", key: "key found in: old-prototype/config", used: "used day and night, from elsewhere",
    kCases: "IT HAS A NAME", hCases: "Your key, someone else's AI.",
    c1y: "2024 · RESEARCHERS NAME IT", c1n: "LLMjacking", c1s: "stolen cloud keys used to run paid AI models, and the access resold",
    c2y: "WORST-CASE ESTIMATE", c2n: "$46,000+ / day", c2s: "and over $100,000 a day with newer models (researchers' estimate)",
    kMech: "A TAP WITH NO LIMIT", hMech: "How much can it spend?",
    keyL: "API key", tapL: "AI model", payL: "your bill",
    leaks: ["in code", "in screenshots", "in old projects"], bots: "robots search for them all day",
    gauge: "spent before anyone notices", cap: "budget cap", alert: "alert",
    gKick: "WHAT TO DO", gHead: "A budget on every tap.",
    g1: "Never paste a key into code, a chat or a screenshot. Delete the keys of dead projects.", g2: "A budget and an alert on every cloud account, even small test ones.", g3: "Keys in a vault, short-lived, one model only, spending caps, secret scanning.",
    take: "A key with no limit is an open tap. Give every key a budget, and an end date.",
    mission: "Case file 11: the open tap",
    aoTech: "FOR THE PLATFORM",
    money: (v) => "€" + grp(v, ","),
  },
  fr: {
    kScene: "LUNDI, 9 H 04", hScene: "La facture d'un petit prototype.",
    usual: "d'habitude 20 € / mois", now: "ce mois-ci", key: "clé trouvée dans : vieux-prototype/config", used: "utilisée jour et nuit, d'ailleurs",
    kCases: "ÇA A UN NOM", hCases: "Votre clé, l'IA de quelqu'un d'autre.",
    c1y: "2024 · DES CHERCHEURS LE NOMMENT", c1n: "LLMjacking", c1s: "des clés cloud volées pour faire tourner des modèles d'IA payants, et l'accès revendu",
    c2y: "ESTIMATION, PIRE DES CAS", c2n: "46 000 $+ / jour", c2s: "et plus de 100 000 $ par jour avec des modèles récents (estimation des chercheurs)",
    kMech: "UN ROBINET SANS LIMITE", hMech: "Combien peut-elle dépenser ?",
    keyL: "clé d'API", tapL: "modèle d'IA", payL: "votre facture",
    leaks: ["dans le code", "dans des captures", "dans de vieux projets"], bots: "des robots les cherchent toute la journée",
    gauge: "dépensé avant que quelqu'un s'en aperçoive", cap: "plafond", alert: "alerte",
    gKick: "CE QU'ON FAIT", gHead: "Un budget sur chaque robinet.",
    g1: "Jamais de clé dans du code, une discussion ou une capture. Supprimer les clés des projets morts.", g2: "Un budget et une alerte sur chaque compte cloud, même les petits comptes de test.", g3: "Clés dans un coffre, de courte durée, un seul modèle, plafonds, détection de secrets.",
    take: "Une clé sans limite, c'est un robinet ouvert. Donnez à chaque clé un budget, et une date de fin.",
    mission: "Dossier 11 : le robinet ouvert",
    aoTech: "POUR LA PLATEFORME",
    money: (v) => grp(v, " ") + " €",
  },
  it: {
    kScene: "LUNEDÌ, 9:04", hScene: "La bolletta di un piccolo prototipo.",
    usual: "di solito 20 € / mese", now: "questo mese", key: "chiave trovata in: vecchio-prototipo/config", used: "usata giorno e notte, da altrove",
    kCases: "HA UN NOME", hCases: "La tua chiave, l'IA di qualcun altro.",
    c1y: "2024 · DEI RICERCATORI LO CHIAMANO", c1n: "LLMjacking", c1s: "chiavi cloud rubate per far girare modelli di IA a pagamento, e l'accesso rivenduto",
    c2y: "STIMA, CASO PEGGIORE", c2n: "46.000 $+ / giorno", c2s: "e oltre 100.000 $ al giorno con i modelli più recenti (stima dei ricercatori)",
    kMech: "UN RUBINETTO SENZA LIMITI", hMech: "Quanto può spendere?",
    keyL: "chiave API", tapL: "modello di IA", payL: "la tua bolletta",
    leaks: ["nel codice", "negli screenshot", "nei vecchi progetti"], bots: "dei robot le cercano tutto il giorno",
    gauge: "speso prima che qualcuno se ne accorga", cap: "tetto", alert: "avviso",
    gKick: "COSA FARE", gHead: "Un budget su ogni rubinetto.",
    g1: "Mai una chiave nel codice, in chat o in uno screenshot. Cancellare le chiavi dei progetti morti.", g2: "Un budget e un avviso su ogni account cloud, anche i piccoli account di prova.", g3: "Chiavi in cassaforte, di breve durata, un solo modello, tetti di spesa, ricerca dei segreti.",
    take: "Una chiave senza limiti è un rubinetto aperto. Dai a ogni chiave un budget, e una scadenza.",
    mission: "Case file 11: the open tap",
    aoTech: "PER LA PIATTAFORMA",
    money: (v) => grp(v, ".") + " €",
  },
};

/* 1. Daily cost bars: flat, then a climb; the forgotten key. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, 0.8, 1.4);
  panel(80, 180, 700, 380, { r: 16, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k0 });
  line([[110, 520], [760, 520]], C.line, 1.5, k0);
  const n = 30, bw = 17;
  for (let i = 0; i < n; i++) {
    const spike = i >= 18;
    const grow = spike ? seg(t, a1 + (i - 18) * 0.18, a1 + 0.4 + (i - 18) * 0.18) : seg(t, 1 + i * 0.03, 1.4 + i * 0.03);
    const h = spike ? (40 + (i - 18) * 24) * grow : 8 * grow;
    if (grow > 0) panel(116 + i * 21.5, 520 - h, bw, h, { r: 2, fill: spike ? C.accent : C.good, stroke: spike ? C.accent : C.good, lw: 0.1, alpha: k0 });
  }
  text(S.usual, 110, 222, { size: 18, weight: 700, font: MONO, color: C.good, alpha: k0 });
  const kn = seg(t, a1 + 0.5, a1 + 1);
  const val = Math.round(4860 * outCubic(seg(t, a1 + 0.5, a1 + 3.5)));
  text(S.now, 840, 230, { size: 18, weight: 700, font: MONO, color: C.faint, alpha: kn });
  text(S.money(val), 840, 300, { size: 60, weight: 800, font: SORA, color: C.accent, alpha: kn });
  const kk = seg(t, a2 + 1.5, a2 + 2);
  panel(820, 360, 380, 70, { r: 12, fill: C.panel2, stroke: C.warn, lw: 2, alpha: kk });
  text("🔑", 842, 405, { size: 26, alpha: kk });
  para(S.key, 884, 388, 300, { size: 15, lh: 20, weight: 700, font: MONO, color: C.warn, alpha: kk });
  const ku = seg(t, a2 + 3, a2 + 3.5);
  panel(820, 450, 380, 64, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: ku });
  para(S.used, 842, 476, 340, { size: 17, lh: 22, weight: 800, font: SORA, color: C.accent, alpha: ku });
}

/* 2. It has a name. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 326 + dy, { size: 44, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Key → model → bill; where keys leak; the spending gauge with a cap. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const boxes = [[S.keyL, C.warn], [S.tapL, C.accent2], [S.payL, C.accent]];
  boxes.forEach(([s, col], i) => {
    const k = seg(t, a0 + 0.3 + i * 0.6, a0 + 0.8 + i * 0.6);
    const x = 80 + i * 300;
    panel(x, 180, 240, 70, { r: 12, fill: C.panel, stroke: col, lw: 2, alpha: k });
    text(s, x + 120, 224, { size: 20, weight: 800, font: SORA, color: col, align: "center", alpha: k });
    if (i < 2) text("→", x + 270, 226, { size: 26, weight: 800, font: INTER, color: C.faint, align: "center", alpha: k });
  });
  S.leaks.forEach((s, i) => {
    const k = seg(t, a1 + 0.5 + i * 0.6, a1 + 1 + i * 0.6);
    pill(s, 80 + i * 250, 300, { color: C.warn, stroke: C.warn, alpha: k });
  });
  const kb = seg(t, a1 + 3.5, a1 + 4);
  text("🤖 " + S.bots, 80, 370, { size: 19, weight: 700, font: INTER, color: C.soft, alpha: kb });
  const kg = seg(t, a2 + 0.5, a2 + 1);
  panel(80, 410, 1120, 50, { r: 10, fill: C.panel2, stroke: C.line, lw: 1.5, alpha: kg });
  const fill = outCubic(seg(t, a2 + 1, a2 + 4));
  const capOn = seg(t, a2 + 4.5, a2 + 5);
  const w = 1116 * fill * (1 - 0.8 * capOn);
  panel(82, 412, Math.max(2, w), 46, { r: 9, fill: capOn > 0.5 ? C.good : C.accent, stroke: capOn > 0.5 ? C.good : C.accent, lw: 0.1, alpha: kg * 0.85 });
  text(S.gauge, 80, 496, { size: 17, weight: 700, font: MONO, color: C.faint, alpha: kg });
  line([[310, 400], [310, 470]], C.good, 3, capOn);
  text(S.cap + " · " + S.alert, 322, 396, { size: 16, weight: 800, font: MONO, color: C.good, alpha: capOn });
}

aoCreate({
  episode: 28,
  title: { en: "Ordinary Attacks · 28: the API key and the bill", fr: "Attaques ordinaires · 28 : la clé d'API et la facture", it: "Attacchi ordinari · 28: la chiave API e la bolletta" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 28", fr: "ATTAQUES ORDINAIRES · ÉPISODE 28", it: "ATTACCHI ORDINARI · EPISODIO 28" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
