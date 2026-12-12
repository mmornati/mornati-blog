/* Ordinary Attacks, episode 31: the door held out of politeness (tailgating, USB drops).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Tischer et al., IEEE S&P 2016 (297 drives, 45-98 % connected);
 * FBI warning on mailed USB devices (January 2022). No copying technique.
 */
"use strict";

const STR = {
  en: {
    kScene: "8:50 A.M., THE MAIN ENTRANCE", hScene: "Two small kindnesses.",
    door: "BADGE ONLY", you: "you", them: "arms full of boxes", held: "door held ✓",
    stick: "SALARIES · CONFIDENTIAL", park: "in the car park", oldest: "two of the oldest ways in",
    kCases: "IT WORKS", hCases: "Curiosity and kindness, measured.",
    c1y: "2016 · UNIVERSITY STUDY", c1n: "45–98 %", c1s: "of about 300 dropped USB sticks were picked up and plugged in",
    c2y: "2022 · FBI WARNING", c2n: "by post", c2s: "USB sticks mailed to companies, disguised as gifts or official letters",
    kMech: "KINDNESS", hMech: "Let the badge do the checking.",
    behind: "behind the door", things: ["desks", "screens", "network plugs"],
    kbd: "a “stick” that says: I'm a keyboard", types: "and types by itself",
    rule: "not suspicion of people: the badge and IT check",
    gKick: "WHAT TO DO", gHead: "Stay kind, let the badge check.",
    g1: "Kindly let everyone badge in. Never plug in a found stick: hand it to IT.", g2: "A clear, friendly rule everyone knows. A reception desk for visitors.", g3: "Deactivate lost badges at once. Block unknown USB devices. Alert on new keyboards.",
    take: "Stay kind. Let the badge do the checking, and give found sticks to IT.",
    mission: "Side series: The Badge",
  },
  fr: {
    kScene: "8 H 50, L'ENTRÉE PRINCIPALE", hScene: "Deux petites gentillesses.",
    door: "BADGE OBLIGATOIRE", you: "vous", them: "les bras chargés", held: "porte tenue ✓",
    stick: "SALAIRES · CONFIDENTIEL", park: "sur le parking", oldest: "deux des plus vieilles façons d'entrer",
    kCases: "ÇA MARCHE", hCases: "La curiosité et la gentillesse, mesurées.",
    c1y: "2016 · ÉTUDE UNIVERSITAIRE", c1n: "45–98 %", c1s: "d'environ 300 clés USB semées ont été ramassées et branchées",
    c2y: "2022 · ALERTE DU FBI", c2n: "par la poste", c2s: "des clés USB envoyées à des entreprises, déguisées en cadeaux ou en courriers officiels",
    kMech: "LA GENTILLESSE", hMech: "Laisser le badge vérifier.",
    behind: "derrière la porte", things: ["des bureaux", "des écrans", "des prises réseau"],
    kbd: "une « clé » qui dit : je suis un clavier", types: "et qui tape toute seule",
    rule: "pas se méfier des gens : le badge et l'informatique vérifient",
    gKick: "CE QU'ON FAIT", gHead: "Rester aimable, laisser le badge vérifier.",
    g1: "Laisser chacun passer son badge. Ne jamais brancher une clé trouvée : la remettre à l'informatique.", g2: "Une règle claire et bienveillante, connue de tous. Un accueil pour les visiteurs.", g3: "Désactiver tout de suite les badges perdus. Bloquer l'USB inconnu. Alerter sur les nouveaux claviers.",
    take: "Restez aimable. Laissez le badge vérifier, et donnez les clés trouvées au service informatique.",
    mission: "Hors-série : Le Badge",
  },
  it: {
    kScene: "8:50, L'INGRESSO PRINCIPALE", hScene: "Due piccole gentilezze.",
    door: "SOLO CON BADGE", you: "tu", them: "braccia piene", held: "porta tenuta ✓",
    stick: "STIPENDI · RISERVATO", park: "nel parcheggio", oldest: "due dei modi più vecchi per entrare",
    kCases: "FUNZIONA", hCases: "Curiosità e gentilezza, misurate.",
    c1y: "2016 · STUDIO UNIVERSITARIO", c1n: "45–98 %", c1s: "di circa 300 chiavette USB lasciate in giro sono state raccolte e collegate",
    c2y: "2022 · AVVISO DELL'FBI", c2n: "per posta", c2s: "chiavette USB spedite alle aziende, travestite da regali o lettere ufficiali",
    kMech: "LA GENTILEZZA", hMech: "Lascia che controlli il badge.",
    behind: "dietro la porta", things: ["scrivanie", "schermi", "prese di rete"],
    kbd: "una «chiavetta» che dice: sono una tastiera", types: "e scrive da sola",
    rule: "non diffidare delle persone: controllano il badge e l'informatica",
    gKick: "COSA FARE", gHead: "Restare gentili, far controllare il badge.",
    g1: "Lasciare che ognuno passi il badge. Mai collegare una chiavetta trovata: darla all'informatica.", g2: "Una regola chiara e cordiale, nota a tutti. Un'accoglienza per i visitatori.", g3: "Disattivare subito i badge persi. Bloccare le USB sconosciute. Segnalare le nuove tastiere.",
    take: "Resta gentile. Lascia che controlli il badge, e dai le chiavette trovate al reparto informatico.",
    mission: "Side series: The Badge",
  },
};

function person(x, y, col, a) {
  dot(x, y, 18, col, a);
  panel(x - 24, y + 24, 48, 70, { r: 18, fill: col, stroke: col, lw: 0.1, alpha: a });
}

/* 1. Badge door held open; a USB stick in the car park. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  const k0 = seg(t, 0.6, 1.1);
  panel(260, 190, 160, 300, { r: 6, fill: "#0B111C", stroke: C.line, lw: 3, alpha: k0 });
  const open = seg(t, 2.5, 3.5);
  panel(260, 190, 160 * (1 - 0.6 * open), 300, { r: 6, fill: "#2A3346", stroke: C.line, lw: 2, alpha: k0 });
  text(S.door, 340, 180, { size: 14, weight: 800, font: MONO, color: C.faint, align: "center", alpha: k0 });
  panel(440, 300, 26, 40, { r: 4, fill: C.panel2, stroke: C.accent2, lw: 2, alpha: k0 });
  person(170, 330, C.accent2, k0);
  text(S.you, 170, 450, { size: 15, weight: 700, font: MONO, color: C.accent2, align: "center", alpha: k0 });
  const kt = seg(t, 1, 1.6);
  person(540, 330, "#8A93A6", kt);
  panel(500, 360, 80, 50, { r: 4, fill: "#8A6A44", stroke: "#6B5541", lw: 1.5, alpha: kt });
  text(S.them, 540, 450, { size: 15, weight: 700, font: MONO, color: C.faint, align: "center", alpha: kt });
  const kh = seg(t, 3.5, 4);
  pill(S.held, 270, 520, { color: C.good, stroke: C.good, alpha: kh });
  const ks = seg(t, a1 + 0.3, a1 + 0.8);
  panel(720, 230, 480, 200, { r: 14, fill: "#1A1F2A", stroke: C.line, lw: 1.5, alpha: ks });
  text(S.park, 744, 266, { size: 15, weight: 700, font: MONO, color: C.faint, alpha: ks });
  panel(830, 320, 210, 56, { r: 8, fill: "#C9CFDB", stroke: "#8A93A6", lw: 1.5, alpha: ks });
  panel(1040, 334, 34, 28, { r: 3, fill: "#8A93A6", stroke: "#8A93A6", lw: 0.1, alpha: ks });
  text(S.stick, 935, 354, { size: 11, weight: 800, font: MONO, color: "#0B111C", align: "center", alpha: ks });
  const ko = seg(t, a2 + 1, a2 + 1.5);
  panel(720, 460, 480, 64, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: ko });
  text(S.oldest, 744, 500, { size: 21, weight: 800, font: SORA, color: C.accent, alpha: ko });
}

/* 2. It works. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 326 + dy, { size: 50, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. What's behind the door; a stick that claims to be a keyboard; the rule. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 11);
  const kb = seg(t, a1 + 0.2, a1 + 0.7);
  text(S.behind, 80, 210, { size: 16, weight: 700, font: MONO, color: C.faint, alpha: kb });
  S.things.forEach((s, i) => {
    const k = seg(t, a1 + 0.5 + i * 0.5, a1 + 0.9 + i * 0.5);
    panel(80 + i * 200, 230, 180, 60, { r: 10, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k });
    text(s, 170 + i * 200, 267, { size: 18, weight: 700, font: INTER, color: C.ink, align: "center", alpha: k });
  });
  const kk = seg(t, a1 + 3, a1 + 3.5);
  panel(700, 210, 500, 110, { r: 14, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: kk });
  text(S.kbd, 724, 254, { size: 19, weight: 800, font: SORA, color: C.accent, alpha: kk });
  const typed = "▍" + "a".repeat(Math.max(0, Math.floor((t - a1 - 4) * 8)) % 12).replace(/a/g, "•");
  text(S.types + "  " + typed, 724, 296, { size: 16, weight: 700, font: MONO, color: C.soft, alpha: kk });
  const kr = seg(t, a2 + 1, a2 + 1.5);
  panel(80, 380, 1120, 80, { r: 14, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: kr });
  text("✓ " + S.rule, 110, 430, { size: 23, weight: 800, font: SORA, color: C.good, alpha: kr });
}

aoCreate({
  episode: 31,
  title: { en: "Ordinary Attacks · 31: the door held out of politeness", fr: "Attaques ordinaires · 31 : la porte qu'on tient par politesse", it: "Attacchi ordinari · 31: la porta che si tiene per gentilezza" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 31", fr: "ATTAQUES ORDINAIRES · ÉPISODE 31", it: "ATTACCHI ORDINARI · EPISODIO 31" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
