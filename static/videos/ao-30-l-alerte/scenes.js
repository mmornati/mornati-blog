/* Ordinary Attacks, episode 30: the alert nobody read.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Target 2013, alerts escalated then not acted on (Bloomberg
 * Businessweek, Senate Commerce staff report, March 2014); ~40 M cards.
 */
"use strict";

const STR = {
  en: {
    kScene: "TUESDAY, 10:47 P.M.", hScene: "Hundreds of alerts, like every night.",
    feed: "SECURITY ALERTS", noise: ["port scan · low", "login failed · low", "policy · info", "certificate · low", "dns · info", "agent offline · low"],
    red: "malware · CRITICAL", fwd: "seen · forwarded", nobody: "action: nobody", later: "3 weeks later: millions of cards gone",
    kCases: "IT HAPPENED", hCases: "The tool rang. Several times.",
    c1y: "2013 · US RETAILER", c1n: "alerts ✓", c1s: "raised by a brand-new detection tool, escalated, then left without action",
    c2y: "THE RESULT", c2n: "~40 M cards", c2s: "stolen at the checkouts in a few weeks",
    kMech: "DROWNED IN NOISE", hMech: "A good alert has a name.",
    many: "every alert “urgent”", drown: "the real one drowns", owner: "no owner → everyone waits",
    good: "a good alert", goodRows: ["rare", "clear", "an owner", "a first action"],
    gKick: "WHAT TO DO", gHead: "Fewer alerts, each with a name.",
    g1: "Don't just forward a warning. Ask who acts, and by when.", g2: "Fewer, better alerts. Each with an owner, a deadline, a written first step.", g3: "Cut the noise, automate the first response to critical alerts, test the delivery.",
    take: "An alert nobody acts on is just noise. Fewer alerts, each with a name and a first action.",
    mission: "Case file 36: the refrigeration contractor",
    aoTech: "FOR THE PLATFORM",
  },
  fr: {
    kScene: "MARDI, 22 H 47", hScene: "Des centaines d'alertes, comme chaque soir.",
    feed: "ALERTES DE SÉCURITÉ", noise: ["scan de ports · faible", "connexion ratée · faible", "politique · info", "certificat · faible", "dns · info", "agent hors ligne · faible"],
    red: "malware · CRITIQUE", fwd: "vue · transmise", nobody: "action : personne", later: "3 semaines plus tard : des millions de cartes envolées",
    kCases: "C'EST ARRIVÉ", hCases: "L'outil a sonné. Plusieurs fois.",
    c1y: "2013 · DISTRIBUTEUR AMÉRICAIN", c1n: "alertes ✓", c1s: "levées par un tout nouvel outil de détection, transmises, puis laissées sans suite",
    c2y: "LE RÉSULTAT", c2n: "~40 M de cartes", c2s: "volées aux caisses en quelques semaines",
    kMech: "NOYÉE DANS LE BRUIT", hMech: "Une bonne alerte a un nom.",
    many: "toutes les alertes « urgentes »", drown: "la vraie se noie", owner: "pas de responsable → tout le monde attend",
    good: "une bonne alerte", goodRows: ["rare", "claire", "un responsable", "une première action"],
    gKick: "CE QU'ON FAIT", gHead: "Moins d'alertes, chacune avec un nom.",
    g1: "Ne pas juste transmettre une alerte. Demander qui agit, et pour quand.", g2: "Moins d'alertes, de meilleures. Un responsable, un délai, une première étape écrite.", g3: "Couper le bruit, automatiser la première réponse aux alertes critiques, tester l'acheminement.",
    take: "Une alerte sur laquelle personne n'agit, c'est du bruit. Moins d'alertes, chacune avec un nom et une première action.",
    mission: "Dossier 36 : le frigoriste",
    aoTech: "POUR LA PLATEFORME",
  },
  it: {
    kScene: "MARTEDÌ, 22:47", hScene: "Centinaia di allarmi, come ogni sera.",
    feed: "ALLARMI DI SICUREZZA", noise: ["scansione porte · basso", "login fallito · basso", "policy · info", "certificato · basso", "dns · info", "agente offline · basso"],
    red: "malware · CRITICO", fwd: "visto · inoltrato", nobody: "azione: nessuno", later: "3 settimane dopo: milioni di carte sparite",
    kCases: "È SUCCESSO", hCases: "Lo strumento ha suonato. Più volte.",
    c1y: "2013 · CATENA AMERICANA", c1n: "allarmi ✓", c1s: "lanciati da un nuovo strumento di rilevamento, inoltrati, poi lasciati senza seguito",
    c2y: "IL RISULTATO", c2n: "~40 M di carte", c2s: "rubate alle casse in poche settimane",
    kMech: "ANNEGATO NEL RUMORE", hMech: "Un buon allarme ha un nome.",
    many: "ogni allarme «urgente»", drown: "quello vero annega", owner: "nessun responsabile → tutti aspettano",
    good: "un buon allarme", goodRows: ["raro", "chiaro", "un responsabile", "una prima azione"],
    gKick: "COSA FARE", gHead: "Meno allarmi, ognuno con un nome.",
    g1: "Non limitarti a inoltrare un avviso. Chiedi chi agisce, ed entro quando.", g2: "Meno allarmi, migliori. Un responsabile, una scadenza, un primo passo scritto.", g3: "Tagliare il rumore, automatizzare la prima risposta ai critici, testare la consegna.",
    take: "Un allarme su cui nessuno agisce è solo rumore. Meno allarmi, ognuno con un nome e una prima azione.",
    mission: "Case file 36: the refrigeration contractor",
    aoTech: "PER LA PIATTAFORMA",
  },
};

/* 1. Scrolling alert feed; one red line; forwarded; nobody acts. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 9.5);
  const k0 = seg(t, 0.6, 1.1);
  panel(80, 180, 700, 390, { r: 14, fill: "#0B111C", stroke: C.line, lw: 1.5, alpha: k0 });
  text(S.feed, 104, 214, { size: 14, weight: 700, font: MONO, color: C.faint, spacing: "1px", alpha: k0 });
  const rowH = 36, scroll = Math.min(t, a1 + 0.5) * 22;
  const redIdx = 9;
  for (let i = 0; i < 16; i++) {
    const y = 236 + i * rowH - (scroll % rowH) - Math.floor(scroll / rowH) * 0 ;
    const n = i + Math.floor(scroll / rowH);
    if (y < 228 || y > 540) continue;
    const isRed = n === redIdx + 3 && t > a1;
    const s = isRed ? S.red : S.noise[n % S.noise.length];
    const hh = String(22).padStart(2, "0") + ":" + String(Math.min(59, 2 + n * 3)).padStart(2, "0");
    if (isRed) panel(96, y - 4, 668, 30, { r: 6, fill: "#3A0F1A", stroke: C.accent, lw: 1.5, alpha: k0 });
    text(hh + "  " + s, 110, y + 17, { size: 16, weight: isRed ? 800 : 500, font: MONO, color: isRed ? C.accent : C.soft, alpha: k0 * (isRed ? 1 : 0.7) });
  }
  const kf = seg(t, a1 + 2.5, a1 + 3), kn = seg(t, a2 + 0.3, a2 + 0.8), kl = seg(t, a2 + 2, a2 + 2.5);
  pill("✓ " + S.fwd, 820, 220, { color: C.soft, stroke: C.line, alpha: kf });
  panel(820, 280, 380, 70, { r: 12, fill: "#1E1A0B", stroke: C.warn, lw: 2, alpha: kn });
  text(S.nobody, 846, 324, { size: 22, weight: 800, font: SORA, color: C.warn, alpha: kn });
  panel(820, 380, 380, 100, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: kl });
  para(S.later, 846, 418, 330, { size: 20, lh: 26, weight: 800, font: SORA, color: C.accent, alpha: kl });
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 326 + dy, { size: 46, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. A wall of red badges; the real one drowns; a good alert card. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10.5);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  text(S.many, 80, 206, { size: 17, weight: 700, font: MONO, color: C.faint, alpha: k0 });
  const r = rng(30);
  for (let i = 0; i < 60; i++) {
    const x = 80 + (i % 12) * 52, y = 226 + Math.floor(i / 12) * 34;
    const ki = seg(t, a0 + 0.4 + i * 0.03, a0 + 0.6 + i * 0.03);
    const real = i === 31;
    panel(x, y, 44, 24, { r: 5, fill: real ? C.accent : "#5A2230", stroke: real ? "#FFFFFF" : "#5A2230", lw: real ? 2 : 0.1, alpha: ki * (real ? 1 : 0.55 + 0.3 * r()) });
  }
  const kd = seg(t, a0 + 3, a0 + 3.5);
  text("↑ " + S.drown, 80 + 7 * 52, 430, { size: 17, weight: 800, font: INTER, color: C.accent, alpha: kd });
  const ko = seg(t, a1 + 1, a1 + 1.5);
  text(S.owner, 80, 490, { size: 20, weight: 800, font: SORA, color: C.warn, alpha: ko });
  const kg = seg(t, a2 + 0.3, a2 + 0.8);
  panel(800, 190, 400, 300, { r: 16, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: kg });
  text(S.good, 828, 232, { size: 22, weight: 800, font: SORA, color: C.good, alpha: kg });
  S.goodRows.forEach((s, i) => {
    const k = seg(t, a2 + 0.8 + i * 0.6, a2 + 1.2 + i * 0.6);
    text("✓ " + s, 828, 290 + i * 46, { size: 21, weight: 700, font: INTER, color: C.ink, alpha: k });
  });
}

aoCreate({
  episode: 30,
  title: { en: "Ordinary Attacks · 30: the alert nobody read", fr: "Attaques ordinaires · 30 : l'alerte que personne n'a lue", it: "Attacchi ordinari · 30: l'allarme che nessuno ha letto" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 30", fr: "ATTAQUES ORDINAIRES · ÉPISODE 30", it: "ATTACCHI ORDINARI · EPISODIO 30" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
