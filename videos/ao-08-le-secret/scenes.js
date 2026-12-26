/* Ordinary Attacks, episode 8: the secret forgotten in the history.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: GitGuardian State of Secrets Sprawl 2026 (28.6M new secrets in public GitHub commits in
 * 2025) and 2025 (70% of 2022 secrets still valid in 2024); Toyota T-Connect (key public on
 * GitHub Dec 2017 → Sept 2022, 296,019 addresses reachable). The repository is fictional.
 */
"use strict";

const STR = {
  en: {
    kScene: "FRIDAY, 6:42 PM", hScene: "Just to test.",
    c1: "add config (temp)", c2: "fix deploy", c3: "remove config file",
    deleted: "file deleted", mon: "Mon", fri: "Fri", pub: "PUBLIC",
    still: "still valid",
    kCases: "IT HAPPENED", hCases: "Keys left in plain sight.",
    k1y: "PUBLIC GITHUB, 2025", k1n: "28.6 M", k1s: "new secrets found in public commits in one year",
    k2y: "TWO YEARS LATER", k2n: "70%", k2s: "of the secrets leaked in 2022 still worked in 2024",
    k3y: "CAR MAKER, 2017 → 2022", k3n: "5 years", k3s: "a key in a public repository, 296,019 customer addresses reachable",
    kMech: "DELETED IS NOT REVOKED", hMech: "Git keeps every version.",
    hist: "HISTORY", vers: ["v1", "v2 · key added", "v3", "v4 · file deleted"],
    copies: ["clone", "fork", "mirror"], bots: "Scanning robots", botsS: "read every public push",
    order: "THE ORDER", s1: "Revoke the key", s2: "Clean the history", s3: "Keep keys out of code",
    aoTech: "FOR THE PLATFORM",
    gKick: "WHAT TO DO", gHead: "Revoke first, clean after.",
    g1: "A leaked key is revoked, not just deleted.", g2: "One place for secrets. A scanner before push.", g3: "Short-lived credentials. Every key has an owner.",
    take: "Deleted is not revoked.",
    mission: "Mission 1: Footprint  ·  Season 6 · 2. The pipeline's token",
  },
  fr: {
    kScene: "VENDREDI, 18 H 42", hScene: "Juste pour tester.",
    c1: "ajout config (temporaire)", c2: "correction déploiement", c3: "suppression fichier config",
    deleted: "fichier supprimé", mon: "lun.", fri: "ven.", pub: "PUBLIC",
    still: "toujours valide",
    kCases: "C'EST ARRIVÉ", hCases: "Des clés en pleine vue.",
    k1y: "GITHUB PUBLIC, 2025", k1n: "28,6 M", k1s: "nouveaux secrets trouvés dans des commits publics en un an",
    k2y: "DEUX ANS APRÈS", k2n: "70 %", k2s: "des secrets fuités en 2022 marchaient encore en 2024",
    k3y: "CONSTRUCTEUR AUTO, 2017 → 2022", k3n: "5 ans", k3s: "une clé dans un dépôt public, 296 019 adresses de clients accessibles",
    kMech: "SUPPRIMÉ N'EST PAS RÉVOQUÉ", hMech: "Git garde toutes les versions.",
    hist: "HISTORIQUE", vers: ["v1", "v2 · clé ajoutée", "v3", "v4 · fichier supprimé"],
    copies: ["clone", "fork", "miroir"], bots: "Robots de recherche", botsS: "lisent chaque envoi public",
    order: "L'ORDRE", s1: "Révoquer la clé", s2: "Nettoyer l'historique", s3: "Garder les clés hors du code",
    aoTech: "POUR LA PLATEFORME",
    gKick: "CE QU'ON FAIT", gHead: "D'abord révoquer, ensuite nettoyer.",
    g1: "Une clé fuitée se révoque, pas seulement supprimée.", g2: "Un seul coffre à secrets. Un scanner avant l'envoi.", g3: "Accès courte durée. Chaque clé a un responsable.",
    take: "Supprimé n'est pas révoqué.",
    mission: "Mission 1 : Empreinte  ·  Saison 6 · 2. Le jeton du pipeline",
  },
  it: {
    kScene: "VENERDÌ, 18:42", hScene: "Solo per provare.",
    c1: "aggiunta config (temporanea)", c2: "fix deploy", c3: "rimosso file config",
    deleted: "file cancellato", mon: "lun", fri: "ven", pub: "PUBBLICO",
    still: "ancora valida",
    kCases: "È SUCCESSO", hCases: "Chiavi in bella vista.",
    k1y: "GITHUB PUBBLICO, 2025", k1n: "28,6 M", k1s: "nuovi segreti trovati in commit pubblici in un anno",
    k2y: "DUE ANNI DOPO", k2n: "70%", k2s: "dei segreti usciti nel 2022 funzionava ancora nel 2024",
    k3y: "CASA AUTO, 2017 → 2022", k3n: "5 anni", k3s: "una chiave in un repository pubblico, 296.019 indirizzi di clienti raggiungibili",
    kMech: "CANCELLATO NON È REVOCATO", hMech: "Git tiene ogni versione.",
    hist: "CRONOLOGIA", vers: ["v1", "v2 · chiave aggiunta", "v3", "v4 · file cancellato"],
    copies: ["clone", "fork", "mirror"], bots: "Robot di ricerca", botsS: "leggono ogni push pubblico",
    order: "L'ORDINE", s1: "Revocare la chiave", s2: "Pulire la cronologia", s3: "Chiavi fuori dal codice",
    aoTech: "PER LA PIATTAFORMA",
    gKick: "COSA FARE", gHead: "Prima revocare, poi pulire.",
    g1: "Una chiave uscita si revoca, non si cancella e basta.", g2: "Un solo posto per i segreti. Uno scanner prima del push.", g3: "Credenziali brevi. Ogni chiave ha un responsabile.",
    take: "Cancellato non è revocato.",
    mission: "Mission 1: Footprint  ·  Season 6 · 2. The pipeline's token",
  },
};

/* 1. git log, then git show on the old commit. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const L = atEnd(cues, 0, a0 + 6) - a0;
  const kp = seg(t, a0, a0 + 0.5);
  panel(80, 190, 600, 250, { r: 14, fill: "#0A0E18", stroke: C.line, lw: 1.5, alpha: kp });
  text("$ git log --oneline", 104, 226, { size: 16, font: MONO, color: C.accent2, alpha: kp });
  const rows = [["e41b2c0", S.mon + " 09:10", S.c3, a0 + L * 0.75], ["9d03aa7", S.fri + " 19:02", S.c2, a0 + L * 0.4], ["a3f9c12", S.fri + " 18:42", S.c1, a0 + L * 0.1]];
  rows.forEach(([h, when, msg, a], i) => {
    const k = seg(t, a, a + 0.4);
    const y = 272 + i * 44;
    const hl = i === 2 && t > a1;
    text(h, 104, y, { size: 15, font: MONO, color: hl ? C.accent : C.warn, alpha: k });
    text(when, 190, y, { size: 15, font: MONO, color: C.faint, alpha: k });
    text(msg, 300, y, { size: 15, font: MONO, color: C.ink, alpha: k });
  });
  const kd = seg(t, a0 + L * 0.8, a0 + L * 0.8 + 0.4);
  pill(S.deleted, 104, 410, { color: C.good, stroke: C.good, alpha: kd });
  const k1 = seg(t, a1, a1 + 0.5);
  pill(S.pub, 560, 404, { color: C.accent, stroke: C.accent, alpha: k1 });
  if (k1 > 0) {
    const ks = seg(t, a1 + 1.2, a1 + 1.8);
    panel(720, 190, 480, 250, { r: 14, fill: "#0A0E18", stroke: C.accent, lw: 1.5, alpha: ks });
    text("$ git show a3f9c12", 744, 226, { size: 16, font: MONO, color: C.accent2, alpha: ks });
    text("+++ b/config/.env", 744, 272, { size: 15, font: MONO, color: C.faint, alpha: ks });
    text("+ API_URL=https://api.example", 744, 312, { size: 15, font: MONO, color: C.soft, alpha: ks });
    const kk = seg(t, a1 + 2.2, a1 + 2.7);
    panel(736, 334, 448, 34, { r: 6, fill: "rgba(255,61,90,0.15)", stroke: false, alpha: kk });
    text("+ API_KEY=sk_live_4f9a…7c21", 744, 357, { size: 15, weight: 700, font: MONO, color: C.accent, alpha: ks });
  }
  const k2 = seg(t, a2, a2 + 0.5);
  if (k2 > 0) {
    text("$ curl -H \"Key: sk_live_4f9a…\" api.example", 744, 480, { size: 14, font: MONO, color: C.soft, alpha: k2 });
    text("200 OK", 744, 512, { size: 18, weight: 700, font: MONO, color: C.accent, alpha: seg(t, a2 + 0.8, a2 + 1.2) });
    pill(S.still, 836, 505, { color: C.accent, stroke: C.accent, alpha: seg(t, a2 + 1, a2 + 1.4) });
  }
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.k1y, S.k1n, S.k1s, C.accent], [S.k2y, S.k2n, S.k2s, C.accent], [S.k3y, S.k3n, S.k3s, C.warn]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 5);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 380, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 350, 330, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 24, 240 + dy, { size: 13, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 24, 320 + dy, { size: 56, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 24, 370 + dy, 300, { size: 18, lh: 25, color: C.soft, alpha: k });
  });
}

/* A small key mark, red. */
function keyMark(x, y, k) {
  ring(x, y, 7, C.accent, 2.5, k);
  line([[x + 7, y], [x + 22, y], [x + 22, y + 6]], C.accent, 2.5, k);
  line([[x + 16, y], [x + 16, y + 5]], C.accent, 2.5, k);
}

/* 3. The history keeps the key; copies keep it; robots read; the order. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  const kh = seg(t, a0, a0 + 0.5);
  text(S.hist, 100, 200, { size: 12, weight: 700, font: MONO, color: C.faint, spacing: "1.5px", alpha: kh });
  const xs = [130, 300, 470, 640];
  xs.forEach((x, i) => {
    const k = seg(t, a0 + 0.3 + i * 0.4, a0 + 0.7 + i * 0.4);
    if (i > 0) line([[xs[i - 1] + 14, 250], [x - 14, 250]], C.line, 2, k);
    dot(x, 250, 12, i === 1 ? C.accent : C.soft, k);
    text(S.vers[i], x, 290, { size: 13, font: MONO, color: i === 1 ? C.accent : C.faint, align: "center", alpha: k });
    if (i >= 1 && i <= 2) keyMark(x - 10, 222, k);
  });
  // copies
  S.copies.forEach((c, i) => {
    const k = seg(t, a0 + 3 + i * 0.4, a0 + 3.5 + i * 0.4);
    const x = 100 + i * 200;
    panel(x, 330, 170, 60, { r: 10, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k });
    text(c, x + 20, 366, { size: 16, weight: 600, font: MONO, color: C.ink, alpha: k });
    keyMark(x + 128, 360, k);
  });
  // robots
  const kb = seg(t, a1, a1 + 0.6);
  panel(780, 200, 420, 190, { r: 14, fill: C.panel, stroke: C.accent, lw: 1.5, alpha: kb });
  text(S.bots, 806, 250, { size: 22, weight: 700, font: SORA, color: C.ink, alpha: kb });
  text(S.botsS, 806, 282, { size: 15, font: INTER, color: C.soft, alpha: kb });
  for (let i = 0; i < 3; i++) {
    const kr = seg(t, a1 + 0.8 + i * 0.4, a1 + 1.2 + i * 0.4);
    const x = 820 + i * 120;
    panel(x, 310, 90, 56, { r: 10, fill: C.panel2, stroke: C.line, lw: 1, alpha: kr });
    dot(x + 30, 338, 5, C.accent, kr);
    dot(x + 60, 338, 5, C.accent, kr);
  }
  arrow(776, 236, 724, 236, kb, C.accent, kb);
  // the order
  const k2 = seg(t, a2, a2 + 0.6);
  if (k2 > 0) {
    panel(80, 420, 1120, 150, { r: 14, fill: C.panel, stroke: C.good, lw: 1.5, alpha: k2 });
    text(S.order, 104, 452, { size: 12, weight: 700, font: MONO, color: C.good, spacing: "1.5px", alpha: k2 });
    [S.s1, S.s2, S.s3].forEach((s, i) => {
      const k = seg(t, a2 + 0.6 + i * 1.2, a2 + 1.1 + i * 1.2);
      const x = 110 + i * 370;
      text(String(i + 1), x, 520, { size: 40, weight: 800, font: SORA, color: C.good, alpha: k });
      text(s, x + 40, 514, { size: 20, weight: 700, font: SORA, color: C.ink, alpha: k });
      if (i < 2) arrow(x + 320, 506, x + 350, 506, k, C.faint, k);
    });
  }
}

aoCreate({
  episode: 8,
  title: { en: "Ordinary Attacks · 8: the secret forgotten in the history", fr: "Attaques ordinaires · 8 : le secret oublié dans l'historique", it: "Attacchi ordinari · 8: il segreto dimenticato nella cronologia" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 8", fr: "ATTAQUES ORDINAIRES · ÉPISODE 8", it: "ATTACCHI ORDINARI · EPISODIO 8" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
