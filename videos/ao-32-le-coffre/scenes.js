/* Ordinary Attacks, episode 32: how a site should keep your password.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Irish DPC fine on Meta, €91 M (Sept 2024, plaintext passwords);
 * LastPass vault backups stolen (Dec 2022).
 */
"use strict";

const STR = {
  en: {
    kScene: "ONE DAY, A COPY LEAVES", hScene: "It all depends on one column.",
    table: "users (copy)", cols: ["email", "password"], leaves: "backup · old export · log file",
    modes: [["plain text", "read in 1 second"], ["fast fingerprint", "cracked in hours"], ["slow, salted fingerprint", "years"]],
    kCases: "TWO STORIES", hCases: "What the copy contained.",
    c1y: "2024 · A SOCIAL NETWORK", c1n: "€91 M", c1s: "fine in Europe, for passwords kept in plain text on internal systems",
    c2y: "2022 · A PASSWORD MANAGER", c2n: "vaults copied", c2s: "customer vault backups stolen; protection then rested on each master password",
    kMech: "A FINGERPRINT", hMech: "Slow on purpose, with salt.",
    machine: "fingerprint", salt: "+ salt", same: "same password, different fingerprints",
    you: "you: 0.2 s at login", them: "billions of guesses: years",
    gKick: "WHAT TO DO", gHead: "Keep the fingerprint, never the password.",
    g1: "One password per site, in a manager, with a long master passphrase and a second factor.", g2: "Ask suppliers how they store passwords. Plain text or fast fingerprint: no.", g3: "Slow, salted algorithm. No passwords in logs. Backups encrypted, keys kept apart.",
    take: "One day the copy will leave. Make sure it only holds slow, salted fingerprints.",
    mission: "Side series: the Vault",
    aoTech: "FOR THE PLATFORM",
  },
  fr: {
    kScene: "UN JOUR, UNE COPIE SORT", hScene: "Tout dépend d'une colonne.",
    table: "utilisateurs (copie)", cols: ["e-mail", "mot de passe"], leaves: "sauvegarde · vieil export · journal",
    modes: [["en clair", "lu en 1 seconde"], ["empreinte rapide", "cassée en quelques heures"], ["empreinte lente et salée", "des années"]],
    kCases: "DEUX HISTOIRES", hCases: "Ce que contenait la copie.",
    c1y: "2024 · UN RÉSEAU SOCIAL", c1n: "91 M€", c1s: "d'amende en Europe, pour des mots de passe gardés en clair sur des systèmes internes",
    c2y: "2022 · UN GESTIONNAIRE DE MOTS DE PASSE", c2n: "coffres copiés", c2s: "sauvegardes des coffres clients volées ; la protection reposait alors sur chaque mot de passe maître",
    kMech: "UNE EMPREINTE", hMech: "Lente exprès, avec du sel.",
    machine: "empreinte", salt: "+ sel", same: "même mot de passe, empreintes différentes",
    you: "vous : 0,2 s à la connexion", them: "des milliards d'essais : des années",
    gKick: "CE QU'ON FAIT", gHead: "Garder l'empreinte, jamais le mot de passe.",
    g1: "Un mot de passe par site, dans un gestionnaire, avec une longue phrase maître et un deuxième facteur.", g2: "Demander aux fournisseurs comment ils stockent. En clair ou empreinte rapide : non.", g3: "Algorithme lent et salé. Aucun mot de passe dans les journaux. Sauvegardes chiffrées, clés à part.",
    take: "Un jour, la copie sortira. Faites qu'elle ne contienne que des empreintes lentes et salées.",
    mission: "Hors-série : le Coffre",
    aoTech: "POUR LA PLATEFORME",
  },
  it: {
    kScene: "UN GIORNO, ESCE UNA COPIA", hScene: "Tutto dipende da una colonna.",
    table: "utenti (copia)", cols: ["email", "password"], leaves: "backup · vecchio export · log",
    modes: [["in chiaro", "letta in 1 secondo"], ["impronta veloce", "violata in poche ore"], ["impronta lenta e salata", "anni"]],
    kCases: "DUE STORIE", hCases: "Cosa conteneva la copia.",
    c1y: "2024 · UN SOCIAL NETWORK", c1n: "91 M€", c1s: "di multa in Europa, per password conservate in chiaro su sistemi interni",
    c2y: "2022 · UN GESTORE DI PASSWORD", c2n: "casseforti copiate", c2s: "backup delle casseforti dei clienti rubati; la protezione dipendeva da ogni password principale",
    kMech: "UN'IMPRONTA", hMech: "Lenta apposta, con il sale.",
    machine: "impronta", salt: "+ sale", same: "stessa password, impronte diverse",
    you: "tu: 0,2 s al login", them: "miliardi di tentativi: anni",
    gKick: "COSA FARE", gHead: "Conservare l'impronta, mai la password.",
    g1: "Una password per sito, in un gestore, con una lunga frase principale e un secondo fattore.", g2: "Chiedere ai fornitori come conservano. In chiaro o impronta veloce: no.", g3: "Algoritmo lento e salato. Nessuna password nei log. Backup cifrati, chiavi a parte.",
    take: "Un giorno la copia uscirà. Fai in modo che contenga solo impronte lente e salate.",
    mission: "Side series: the Vault",
    aoTech: "PER LA PIATTAFORMA",
  },
};

const ROWS = ["ana@…", "ben@…", "chloe@…"];
const VALS = [
  ["Soleil2024!", "Marmotte88", "Soleil2024!"],
  ["5f4dcc3b5aa7…", "e10adc3949ba…", "5f4dcc3b5aa7…"],
  ["$argon2id$9f…", "$argon2id$c2…", "$argon2id$71…"],
];
const MCOL = () => [C.accent, C.warn, C.good];

/* 1. A copied table leaves; the password column cycles through three storages. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, 0.6, 1.1), dx = 60 * outCubic(seg(t, 2, 3.5));
  const x = 80 + dx;
  panel(x, 190, 560, 230, { r: 12, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k0 });
  text(S.table, x + 20, 222, { size: 15, weight: 700, font: MONO, color: C.faint, alpha: k0 });
  text(S.cols[0], x + 20, 258, { size: 15, weight: 700, font: MONO, color: C.soft, alpha: k0 });
  text(S.cols[1], x + 220, 258, { size: 15, weight: 700, font: MONO, color: C.soft, alpha: k0 });
  const kh = seg(t, a1 + 0.5, a1 + 1);
  panel(x + 206, 238, 340, 170, { r: 8, fill: "rgba(0,0,0,0)", stroke: C.accent2, lw: 2, alpha: kh });
  const mode = t < a2 + 1.4 ? 0 : t < a2 + 2.6 ? 1 : 2;
  const col = MCOL()[mode];
  ROWS.forEach((r, i) => {
    text(r, x + 20, 300 + i * 40, { size: 17, weight: 600, font: MONO, color: C.ink, alpha: k0 });
    text(VALS[mode][i], x + 220, 300 + i * 40, { size: 17, weight: 700, font: MONO, color: col, alpha: k0 });
  });
  text("→ " + S.leaves, x, 450, { size: 16, weight: 700, font: MONO, color: C.faint, alpha: seg(t, 2, 2.5) });
  S.modes.forEach(([m, v], i) => {
    const k = seg(t, a2 + 0.2 + i * 1.2, a2 + 0.6 + i * 1.2);
    const c = MCOL()[i];
    panel(760, 200 + i * 100, 440, 80, { r: 12, fill: C.panel2, stroke: c, lw: i === mode ? 2.5 : 1.2, alpha: k });
    text(m, 784, 234 + i * 100, { size: 19, weight: 800, font: SORA, color: c, alpha: k });
    text(v, 784, 262 + i * 100, { size: 16, weight: 600, font: INTER, color: C.soft, alpha: k });
  });
}

/* 2. Two stories. */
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

/* 3. Password → fingerprint; salt makes twins different; slow for attackers. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5.5), a2 = at(cues, 2, 9.5);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  [0, 1].forEach((i) => {
    const y = 210 + i * 80;
    const ks = seg(t, a1 + 0.5, a1 + 1);
    text("Soleil2024!", 80, y + 30, { size: 20, weight: 700, font: MONO, color: C.ink, alpha: k0 });
    text("→", 260, y + 30, { size: 22, weight: 800, font: INTER, color: C.faint, alpha: k0 });
    panel(300, y, 170, 46, { r: 10, fill: C.panel2, stroke: C.accent2, lw: 2, alpha: k0 });
    text(S.machine, 385, y + 29, { size: 16, weight: 800, font: SORA, color: C.accent2, align: "center", alpha: k0 });
    text(S.salt, 490, y + 29, { size: 16, weight: 800, font: MONO, color: C.warn, alpha: ks });
    const h = ks > 0.5 ? VALS[2][i * 2] : VALS[1][0];
    text("→ " + h, 570, y + 30, { size: 20, weight: 700, font: MONO, color: ks > 0.5 ? C.good : C.warn, alpha: k0 });
  });
  const kd = seg(t, a1 + 1.5, a1 + 2);
  text("✓ " + S.same, 80, 380, { size: 19, weight: 800, font: SORA, color: C.good, alpha: kd });
  const kt = seg(t, a2 + 0.5, a2 + 1);
  panel(80, 420, 540, 70, { r: 12, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: kt });
  text(S.you, 104, 463, { size: 20, weight: 800, font: SORA, color: C.good, alpha: kt });
  const ka = seg(t, a2 + 2, a2 + 2.5);
  panel(660, 420, 540, 70, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: ka });
  text(S.them, 684, 463, { size: 20, weight: 800, font: SORA, color: C.accent, alpha: ka });
}

aoCreate({
  episode: 32,
  title: { en: "Ordinary Attacks · 32: how a site should keep your password", fr: "Attaques ordinaires · 32 : comment un site devrait garder votre mot de passe", it: "Attacchi ordinari · 32: come un sito dovrebbe custodire la tua password" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 32", fr: "ATTAQUES ORDINAIRES · ÉPISODE 32", it: "ATTACCHI ORDINARI · EPISODIO 32" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
