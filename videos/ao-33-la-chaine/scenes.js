/* Ordinary Attacks, episode 33: when the trusted tool is booby-trapped.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: xz Utils backdoor (CVE-2024-3094, March 2024);
 * tj-actions/changed-files tags moved (CVE-2025-30066, March 2025).
 */
"use strict";

const STR = {
  en: {
    kScene: "THE CHAIN", hScene: "Hundreds of pieces you didn't write.",
    you: "your code", pieces: ["library", "library of a library", "build tool", "update"], trap: "one trapped piece",
    kCases: "TWO STORIES", hCases: "The tool everyone trusted.",
    c1y: "2024 · A LINUX LIBRARY", c1n: "+0.5 s", c1s: "a back door added by a contributor trusted for two years, caught by a slow login",
    c2y: "2025 · A BUILD TOOL", c2n: "23,000+ projects", c2s: "changed overnight: it printed their secret keys into the logs",
    kMech: "THE LABEL", hMech: "A label can be moved. A fingerprint can't.",
    tag: "@v1", pin: "@3f9c2e1…", codeOk: "code you checked", codeBad: "trapped code", moved: "label moved overnight",
    gKick: "WHAT TO DO", gHead: "Know your pieces. Pin them.",
    g1: "Updates from the official store only. Remove apps and extensions you no longer use.", g2: "A list of what your software is made of: answer \"are we affected?\" in an hour.", g3: "Pin by fingerprint. Fewest secrets for build tools. Wait a few days for brand new releases.",
    take: "Trust the tools, but know which ones, and pin exactly which version.",
    mission: "Season 2: the build chain",
    aoTech: "FOR THE PLATFORM",
  },
  fr: {
    kScene: "LA CHAÎNE", hScene: "Des centaines de pièces écrites par d'autres.",
    you: "votre code", pieces: ["bibliothèque", "dépendance", "outil de fabrication", "mise à jour"], trap: "une pièce piégée",
    kCases: "DEUX HISTOIRES", hCases: "L'outil auquel tout le monde se fiait.",
    c1y: "2024 · UNE BIBLIOTHÈQUE LINUX", c1n: "+0,5 s", c1s: "une porte dérobée ajoutée par un contributeur de confiance depuis deux ans, repérée par une connexion lente",
    c2y: "2025 · UN OUTIL DE FABRICATION", c2n: "23 000+ projets", c2s: "modifié du jour au lendemain : il recopiait leurs clés secrètes dans les journaux",
    kMech: "L'ÉTIQUETTE", hMech: "Une étiquette se déplace. Une empreinte, non.",
    tag: "@v1", pin: "@3f9c2e1…", codeOk: "le code vérifié", codeBad: "le code piégé", moved: "étiquette déplacée dans la nuit",
    gKick: "CE QU'ON FAIT", gHead: "Connaître ses pièces. Les épingler.",
    g1: "Mises à jour depuis la boutique officielle seulement. Supprimer applis et extensions inutilisées.", g2: "La liste de ce dont vos logiciels sont faits : « sommes-nous touchés ? » en une heure.", g3: "Épingler par empreinte. Peu de secrets pour les outils de fabrication. Attendre quelques jours.",
    take: "Faites confiance aux outils, mais sachez lesquels, et épinglez exactement quelle version.",
    mission: "Saison 2 : la chaîne de fabrication",
    aoTech: "POUR LA PLATEFORME",
  },
  it: {
    kScene: "LA CATENA", hScene: "Centinaia di pezzi scritti da altri.",
    you: "il tuo codice", pieces: ["libreria", "dipendenza", "compilatore", "aggiornamento"], trap: "un pezzo intrappolato",
    kCases: "DUE STORIE", hCases: "Lo strumento di cui tutti si fidavano.",
    c1y: "2024 · UNA LIBRERIA LINUX", c1n: "+0,5 s", c1s: "una porta di servizio aggiunta da un collaboratore di fiducia da due anni, scoperta grazie a un accesso lento",
    c2y: "2025 · UNO STRUMENTO DI COMPILAZIONE", c2n: "23.000+ progetti", c2s: "modificato da un giorno all'altro: ricopiava le loro chiavi segrete nei log",
    kMech: "L'ETICHETTA", hMech: "Un'etichetta si sposta. Un'impronta no.",
    tag: "@v1", pin: "@3f9c2e1…", codeOk: "il codice verificato", codeBad: "il codice intrappolato", moved: "etichetta spostata di notte",
    gKick: "COSA FARE", gHead: "Conoscere i pezzi. Fissarli.",
    g1: "Aggiornamenti solo dallo store ufficiale. Togliere app ed estensioni che non usi.", g2: "La lista di cosa compone i vostri software: \"siamo coinvolti?\" in un'ora.", g3: "Fissare per impronta. Pochi segreti agli strumenti di compilazione. Aspettare qualche giorno.",
    take: "Fidati degli strumenti, ma sappi quali, e fissa esattamente quale versione.",
    mission: "Season 2: the build chain",
    aoTech: "PER LA PIATTAFORMA",
  },
};

/* 1. Your code on top of a tree of pieces; one piece turns red. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 6), a2 = at(cues, 2, 9);
  const k0 = seg(t, 0.6, 1.1);
  panel(80, 200, 300, 70, { r: 12, fill: C.panel2, stroke: C.accent2, lw: 2, alpha: k0 });
  text(S.you, 230, 243, { size: 20, weight: 800, font: SORA, color: C.accent2, align: "center", alpha: k0 });
  const r = rng(33);
  const boxes = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) boxes.push([460 + j * 250, 190 + i * 80, i, j, r()]);
  boxes.forEach(([x, y, i, j, v]) => {
    const k = seg(t, 1 + (i * 3 + j) * 0.25, 1.4 + (i * 3 + j) * 0.25);
    const bad = i === 2 && j === 1 && t > a2 + 0.6;
    const ok = t > a1 + 0.5 && !bad;
    panel(x, y, 230, 60, { r: 10, fill: bad ? "#1A0B10" : C.panel, stroke: bad ? C.accent : ok ? C.good : C.line, lw: bad ? 2.5 : 1.3, alpha: k });
    text(S.pieces[i], x + 14, y + 36, { size: 15, weight: 700, font: INTER, color: bad ? C.accent : C.soft, alpha: k });
    if (ok) text("✓", x + 206, y + 37, { size: 16, weight: 800, font: INTER, color: C.good, alpha: k * seg(t, a1 + 0.5, a1 + 1) });
  });
  line([[380, 235], [460, 235]], C.line, 2, k0);
  const kt = seg(t, a2 + 0.8, a2 + 1.3);
  text("⚠ " + S.trap, 710, 545, { size: 20, weight: 800, font: SORA, color: C.accent, align: "center", alpha: kt });
}

/* 2. Two stories. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 12);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 326 + dy, { size: 44, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. A tag pointer moves to trapped code; a pinned fingerprint stays. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  panel(620, 200, 560, 90, { r: 12, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: k0 });
  text("✓ " + S.codeOk, 650, 253, { size: 22, weight: 800, font: SORA, color: C.good, alpha: k0 });
  const kb = seg(t, a1 + 0.2, a1 + 0.7);
  panel(620, 360, 560, 90, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: kb });
  text("⚠ " + S.codeBad, 650, 413, { size: 22, weight: 800, font: SORA, color: C.accent, alpha: kb });
  const mv = outCubic(seg(t, a1 + 0.6, a1 + 1.8));
  const ty = 245 + mv * 160;
  panel(100, ty - 30, 200, 60, { r: 30, fill: C.panel2, stroke: C.warn, lw: 2, alpha: k0 });
  text(S.tag, 200, ty + 8, { size: 24, weight: 800, font: MONO, color: C.warn, align: "center", alpha: k0 });
  line([[300, ty], [620, ty]], mv > 0.5 ? C.accent : C.warn, 3, k0);
  text(S.moved, 650, 480, { size: 16, weight: 700, font: MONO, color: C.accent, alpha: seg(t, a1 + 1.8, a1 + 2.3) });
  const kp = seg(t, a2 + 0.3, a2 + 0.8);
  panel(80, 500, 360, 60, { r: 30, fill: C.panel2, stroke: C.good, lw: 2.5, alpha: kp });
  text("📌 " + S.pin, 260, 538, { size: 22, weight: 800, font: MONO, color: C.good, align: "center", alpha: kp });
  line([[440, 530], [600, 530], [600, 290]], C.good, 3, kp);
}

aoCreate({
  episode: 33,
  title: { en: "Ordinary Attacks · 33: when the trusted tool is booby-trapped", fr: "Attaques ordinaires · 33 : quand l'outil de confiance est piégé", it: "Attacchi ordinari · 33: quando lo strumento di fiducia è una trappola" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 33", fr: "ATTAQUES ORDINAIRES · ÉPISODE 33", it: "ATTACCHI ORDINARI · EPISODIO 33" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
