/* Ordinary Attacks, episode 1: the fake call to the IT help desk.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: M&S, April 2025 (about £300 million); Co-op, 2025 (6.5 million members' data copied);
 * MGM Resorts, September 2023 (about $100 million); CISA AA23-320A (help desk resets).
 * "Julie" is fictional.
 */
"use strict";

const STR = {
  en: {
    kScene: "MONDAY, 8:50", hScene: "The help desk phone rings.",
    caller: "Julie · Accounting", callerSub: "incoming call · unknown number",
    m1: "Hi, it's Julie from accounting. I got a new phone and I can't log in.",
    m2: "The closing is at ten and my manager is waiting…",
    m3: "Could you just reset my password and my code? Please?",
    ticket: "TICKET #4127", tAsk: "Reset password", tMfa: "Move second factor to new phone", tDone: "Done in 4 minutes",
    kCases: "IT HAPPENED", hCases: "Except it wasn't Julie.",
    c1: "Marks & Spencer", c1y: "April 2025", c1n: "≈ £300M", c1s: "cost of the attack that followed",
    c2: "Co-op", c2y: "2025", c2n: "6.5M", c2s: "members' data copied",
    c3: "A casino group", c3y: "September 2023", c3n: "≈ $100M", c3s: "impact on results",
    kMech: "HOW IT WORKS", hMech: "Four steps, no exploit.",
    s1: "A public profile", s1b: "name, job, manager",
    s2: "One call", s2b: "urgency + a good reason",
    s3: "The reset", s3b: "new code → attacker's phone",
    s4: "Logged in as Julie", s4b: "with all her rights",
    gKick: "WHAT TO DO", gHead: "A reset is a privileged act.",
    g1: "Never give a code by phone. Hang up, call back.", g2: "Every reset: a call back to the number on file.", g3: "A second factor that can't be read out loud.",
    take: "A voice on the phone is not an identity.",
    mission: "Mission 2: The talkative intern  ·  Case file 03: The phone call",
  },
  fr: {
    kScene: "LUNDI, 8 H 50", hScene: "Le téléphone du support sonne.",
    caller: "Julie · Compta", callerSub: "appel entrant · numéro inconnu",
    m1: "Bonjour, c'est Julie de la compta. J'ai un nouveau téléphone et je ne peux plus me connecter.",
    m2: "La clôture est à dix heures et ma responsable attend…",
    m3: "Vous pouvez juste réinitialiser mon mot de passe et mon code ? S'il vous plaît ?",
    ticket: "TICKET N° 4127", tAsk: "Réinitialiser le mot de passe", tMfa: "Second facteur sur le nouveau téléphone", tDone: "Fait en 4 minutes",
    kCases: "C'EST ARRIVÉ", hCases: "Sauf que ce n'était pas Julie.",
    c1: "Marks & Spencer", c1y: "avril 2025", c1n: "≈ 300 M£", c1s: "coût de l'attaque qui a suivi",
    c2: "Co-op", c2y: "2025", c2n: "6,5 M", c2s: "membres dont les données ont été copiées",
    c3: "Un groupe de casinos", c3y: "septembre 2023", c3n: "≈ 100 M$", c3s: "d'impact sur les résultats",
    kMech: "LE MÉCANISME", hMech: "Quatre étapes, aucune faille.",
    s1: "Un profil public", s1b: "nom, poste, responsable",
    s2: "Un appel", s2b: "urgence + bonne raison",
    s3: "La réinitialisation", s3b: "nouveau code → tél. de l'attaquant",
    s4: "Connecté en tant que Julie", s4b: "avec tous ses droits",
    gKick: "CE QU'ON FAIT", gHead: "Une réinitialisation, c'est un acte sensible.",
    g1: "Jamais de code au téléphone. Raccrochez, rappelez.", g2: "Chaque réinitialisation : rappel au numéro connu.", g3: "Un second facteur qui ne se dicte pas.",
    take: "Une voix au téléphone, ce n'est pas une identité.",
    mission: "Mission 2 : Le stagiaire bavard  ·  Dossier 03 : le coup de fil",
  },
  it: {
    kScene: "LUNEDÌ, 8:50", hScene: "Squilla il telefono dell'help desk.",
    caller: "Giulia · Contabilità", callerSub: "chiamata in arrivo · numero sconosciuto",
    m1: "Ciao, sono Giulia della contabilità. Ho un telefono nuovo e non riesco ad accedere.",
    m2: "La chiusura è alle dieci e la mia responsabile aspetta…",
    m3: "Puoi solo resettarmi la password e il codice? Per favore?",
    ticket: "TICKET N. 4127", tAsk: "Reset della password", tMfa: "Secondo fattore sul nuovo telefono", tDone: "Fatto in 4 minuti",
    kCases: "È SUCCESSO", hCases: "Solo che non era Giulia.",
    c1: "Marks & Spencer", c1y: "aprile 2025", c1n: "≈ 300 M£", c1s: "costo dell'attacco che è seguito",
    c2: "Co-op", c2y: "2025", c2n: "6,5 M", c2s: "soci con i dati copiati",
    c3: "Un gruppo di casinò", c3y: "settembre 2023", c3n: "≈ 100 M$", c3s: "di impatto sui risultati",
    kMech: "COME FUNZIONA", hMech: "Quattro passi, nessuna falla.",
    s1: "Un profilo pubblico", s1b: "nome, ruolo, responsabile",
    s2: "Una chiamata", s2b: "urgenza + una buona ragione",
    s3: "Il reset", s3b: "nuovo codice → tel. dell'attaccante",
    s4: "Dentro come Giulia", s4b: "con tutti i suoi permessi",
    gKick: "COSA FARE", gHead: "Un reset è un atto delicato.",
    g1: "Mai un codice al telefono. Riattacca, richiama.", g2: "Ogni reset: richiamata al numero registrato.", g3: "Un secondo fattore che non si può dettare.",
    take: "Una voce al telefono non è un'identità.",
    mission: "Mission 2: The talkative intern  ·  Case file 03: The phone call",
  },
};

/* 1. The call: the caller's words on the right, the ticket being done on the left. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 3.5), a2 = at(cues, 2, 8);
  // incoming call card with ringing rings
  const ring = seg(t, a0, a0 + 0.4);
  panel(80, 190, 520, 110, { r: 16, fill: C.panel, stroke: C.line, alpha: ring });
  for (let i = 0; i < 3; i++) {
    const p = ((t * 0.9 + i / 3) % 1);
    ring_(150, 245, 22 + p * 26, C.good, ring * (1 - p) * (t < a1 + 0.5 ? 1 : 0.2));
  }
  dot(150, 245, 22, C.good, ring);
  text("☎", 150, 253, { size: 22, color: C.bg, align: "center", alpha: ring });
  text(S.caller, 196, 238, { size: 24, weight: 700, font: SORA, alpha: ring });
  text(S.callerSub, 196, 266, { size: 13, font: MONO, color: C.faint, alpha: ring });
  // the ticket
  const tk = seg(t, a2, a2 + 0.5);
  panel(80, 330, 520, 230, { r: 16, fill: C.panel, stroke: tk > 0.5 ? C.warn : C.line, alpha: tk });
  text(S.ticket, 104, 368, { size: 13, weight: 700, font: MONO, color: C.warn, spacing: "1.5px", alpha: tk });
  [S.tAsk, S.tMfa].forEach((s, i) => {
    const kc = seg(t, a2 + 1.2 + i * 1.0, a2 + 1.8 + i * 1.0);
    panel(104, 392 + i * 52, 26, 26, { r: 6, fill: C.bg, stroke: C.line, alpha: tk });
    check(117, 405 + i * 52, 18, C.good, kc, tk);
    text(s, 146, 412 + i * 52, { size: 18, font: INTER, color: C.ink, alpha: tk });
  });
  text(S.tDone, 104, 530, { size: 15, font: MONO, color: C.good, alpha: seg(t, a2 + 3.2, a2 + 3.7) });
  // what is said
  const bubbles = [[S.m1, a1], [S.m2, a1 + 2.6], [S.m3, a2]];
  let y = 200;
  bubbles.forEach(([s, a]) => {
    const k = seg(t, a, a + 0.4);
    if (k <= 0) return;
    const lines = wrap(s, 470, 19, 400, INTER);
    const h = lines.length * 27 + 26;
    panel(660, y + (1 - outCubic(k)) * 10, 540, h, { r: 16, fill: C.panel2, stroke: false, alpha: k });
    lines.forEach((l, j) => text(l, 686, y + 36 + j * 27 + (1 - outCubic(k)) * 10, { size: 19, font: INTER, color: C.ink, alpha: k }));
    y += h + 16;
  });
}
function ring_(x, y, r, c, a) { if (a > 0) ring(x, y, r, c, 2, a); }

/* 2. It happened: three real cases. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const a1 = at(cues, 1, 2.5), a2 = at(cues, 2, 9);
  const cards = [[S.c1, S.c1y, S.c1n, S.c1s, a1 + 0.3], [S.c2, S.c2y, S.c2n, S.c2s, a1 + 1.6], [S.c3, S.c3y, S.c3n, S.c3s, a2 + 0.2]];
  cards.forEach(([name, year, num, sub, a], i) => {
    const k = seg(t, a, a + 0.6);
    const x = 80 + i * 380, dy = (1 - outCubic(k)) * 14;
    panel(x, 210 + dy, 350, 310, { r: 16, fill: C.panel, stroke: i === 2 ? C.line : C.accent, lw: 1.5, alpha: k });
    text(year, x + 24, 250 + dy, { size: 13, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    para(name, x + 24, 290 + dy, 300, { size: 26, lh: 32, weight: 800, font: SORA, color: C.ink, alpha: k });
    text(num, x + 24, 410 + dy, { size: 56, weight: 800, font: SORA, color: C.accent, alpha: k });
    para(sub, x + 24, 450 + dy, 300, { size: 17, lh: 23, color: C.soft, alpha: k });
  });
}

/* 3. The mechanism: four steps in a chain, one per sentence. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const steps = [[S.s1, S.s1b, C.faint], [S.s2, S.s2b, C.warn], [S.s3, S.s3b, C.accent], [S.s4, S.s4b, C.accent]];
  const y = 300, w = 255, gap = 33;
  steps.forEach(([h, b, col], i) => {
    const a = at(cues, i, 0.6 + i * 3);
    const k = seg(t, a, a + 0.5);
    const x = 80 + i * (w + gap);
    panel(x, y + (1 - outCubic(k)) * 12, w, 180, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: 0.12 + 0.88 * k });
    text(String(i + 1), x + 22, y + 46, { size: 30, weight: 800, font: SORA, color: col, alpha: k });
    para(h, x + 22, y + 92, w - 44, { size: 21, lh: 26, weight: 700, font: SORA, color: C.ink, alpha: k });
    para(b, x + 22, y + 148, w - 44, { size: 14, lh: 19, font: MONO, color: C.soft, alpha: k });
    if (i < 3) arrow(x + w + 4, y + 90, x + w + gap - 4, y + 90, seg(t, a + 0.4, a + 0.8), C.faint);
  });
  const a3 = at(cues, 3, 10);
  highlight(80 + 3 * (w + gap), y, w, 180, seg(t, a3 + 0.6, a3 + 1.3), C.accent);
}

aoCreate({
  episode: 1,
  title: { en: "Ordinary Attacks · 1: the fake IT call", fr: "Attaques ordinaires · 1 : le faux technicien", it: "Attacchi ordinari · 1: il falso tecnico" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 1", fr: "ATTAQUES ORDINAIRES · ÉPISODE 1", it: "ATTACCHI ORDINARI · EPISODIO 1" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
