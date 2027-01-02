/* Ordinary Attacks, episode 36: after the leak, who to tell and how fast.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: GDPR art. 33/34; MOVEit 2023 (Emsisoft tally); CNIL fine on Free and
 * Free Mobile, €42 M (January 2026).
 */
"use strict";

const STR = {
  en: {
    kScene: "FRIDAY, 6 P.M.", hScene: "Who do we tell, and by when?",
    leak: "customer data has left", qs: ["who?", "what?", "by when?"],
    kCases: "TWO STORIES", hCases: "Telling late, telling badly.",
    c1y: "2023 · A FILE TRANSFER PRODUCT", c1n: "~2,700 orgs", c1s: "hit; many learned about it from a supplier, weeks later (independent tally, with overlaps)",
    c2y: "2026 · TWO TELECOM OPERATORS", c2n: "€42 M", c2s: "fine in France; among the failings, the emails sent to customers didn't say enough",
    kMech: "THE CLOCK", hMech: "72 hours, then plain words.",
    h0: "found", h72: "72 h", auth: "data protection authority", ppl: "people affected (high risk): without delay",
    msg: ["what happened", "what it means for you", "what you can do now"],
    gKick: "WHAT TO DO", gHead: "Write the plan before you need it.",
    g1: "Got such a message? Change that password. Expect fake messages that use the leak.", g2: "Who decides, who writes, who to call: decided in advance, with templates.", g3: "Logs that tell what left. Know where personal data lives. Keep less.",
    take: "After a leak, speed and clarity protect people. Write the plan before you need it.",
    mission: "Case file 27: the extra page",
  },
  fr: {
    kScene: "VENDREDI, 18 H", hScene: "Qui prévenir, et en combien de temps ?",
    leak: "des données clients sont sorties", qs: ["qui ?", "quoi ?", "quand ?"],
    kCases: "DEUX HISTOIRES", hCases: "Prévenir tard, prévenir mal.",
    c1y: "2023 · UN LOGICIEL DE TRANSFERT", c1n: "~2 700 orgas", c1s: "touchées ; beaucoup l'ont appris par un fournisseur, des semaines plus tard (décompte indépendant, avec doublons)",
    c2y: "2026 · DEUX OPÉRATEURS TÉLÉCOMS", c2n: "42 M€", c2s: "d'amende en France ; parmi les manquements, les mails aux clients n'en disaient pas assez",
    kMech: "L'HORLOGE", hMech: "72 heures, puis des mots simples.",
    h0: "découverte", h72: "72 h", auth: "autorité (la CNIL en France)", ppl: "personnes touchées (risque élevé) : sans tarder",
    msg: ["ce qui s'est passé", "ce que ça change pour vous", "ce que vous pouvez faire"],
    gKick: "CE QU'ON FAIT", gHead: "Écrire le plan avant d'en avoir besoin.",
    g1: "Reçu un tel message ? Changez ce mot de passe. Méfiez-vous des faux messages qui s'appuient sur la fuite.", g2: "Qui décide, qui écrit, qui appeler : décidé à l'avance, avec des modèles.", g3: "Des journaux qui disent ce qui est sorti. Savoir où sont les données. En garder moins.",
    take: "Après une fuite, la rapidité et la clarté protègent les gens. Écrivez le plan avant d'en avoir besoin.",
    mission: "Dossier 27 : la page de trop",
  },
  it: {
    kScene: "VENERDÌ, ORE 18", hScene: "Chi avvisare, ed entro quando?",
    leak: "dati dei clienti sono usciti", qs: ["chi?", "cosa?", "quando?"],
    kCases: "DUE STORIE", hCases: "Avvisare tardi, avvisare male.",
    c1y: "2023 · UN SOFTWARE DI TRASFERIMENTO", c1n: "~2.700 org.", c1s: "colpite; molte l'hanno saputo da un fornitore, settimane dopo (conteggio indipendente, con doppioni)",
    c2y: "2026 · DUE OPERATORI TELEFONICI", c2n: "42 M€", c2s: "di multa in Francia; tra le mancanze, le mail ai clienti non dicevano abbastanza",
    kMech: "L'OROLOGIO", hMech: "72 ore, poi parole semplici.",
    h0: "scoperta", h72: "72 h", auth: "autorità (il Garante in Italia)", ppl: "persone coinvolte (rischio alto): senza ritardo",
    msg: ["cosa è successo", "cosa cambia per te", "cosa puoi fare adesso"],
    gKick: "COSA FARE", gHead: "Scrivere il piano prima che serva.",
    g1: "Ricevuto un messaggio così? Cambia quella password. Diffida dei falsi messaggi che sfruttano la fuga.", g2: "Chi decide, chi scrive, chi chiamare: deciso prima, con modelli pronti.", g3: "Log che dicono cosa è uscito. Sapere dove stanno i dati. Conservarne meno.",
    take: "Dopo una fuga di dati, rapidità e chiarezza proteggono le persone. Scrivi il piano prima che serva.",
    mission: "Case file 27: the extra page",
  },
};

/* 1. An alert card, then three questions, then a clock starts. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, 0.6, 1.1);
  panel(80, 200, 520, 110, { r: 14, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: k0 });
  text("⚠ " + S.leak, 110, 265, { size: 24, weight: 800, font: SORA, color: C.accent, alpha: k0 });
  S.qs.forEach((q, i) => {
    const k = seg(t, a1 + 0.3 + i * 0.6, a1 + 0.8 + i * 0.6);
    pill(q, 80 + i * 180, 380, { size: 22, weight: 800, font: SORA, color: C.warn, stroke: C.warn, padX: 22, h: 52, alpha: k });
  });
  // clock
  const kc = seg(t, a2, a2 + 0.5);
  const cx = 950, cy = 330, r = 120;
  dot(cx, cy, r, C.panel2, kc);
  ring(cx, cy, r, C.line, 4, kc);
  const el = Math.max(0, t - a2);
  const ang = -Math.PI / 2 + el * 0.9;
  line([[cx, cy], [cx + Math.cos(ang) * (r - 20), cy + Math.sin(ang) * (r - 20)]], C.accent, 5, kc);
  dot(cx, cy, 8, C.accent, kc);
  text("00:" + String(Math.min(59, Math.floor(el * 7))).padStart(2, "0") + " / 72:00", cx, cy + r + 50, { size: 22, weight: 800, font: MONO, color: C.accent, align: "center", alpha: kc });
}

/* 2. Two stories. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 10);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 326 + dy, { size: 44, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. A 72-hour timeline to the authority, people notified, a 3-part message. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  const p = outCubic(seg(t, a0 + 0.6, a0 + 3));
  line([[100, 240], [1180, 240]], C.line, 4, k0);
  line([[100, 240], [100 + p * 1000, 240]], C.warn, 6, k0);
  dot(100, 240, 10, C.accent2, k0);
  text(S.h0, 100, 210, { size: 16, weight: 700, font: MONO, color: C.accent2, alpha: k0 });
  dot(1100, 240, 12, C.warn, seg(t, a0 + 3, a0 + 3.4));
  text(S.h72, 1100, 210, { size: 18, weight: 800, font: MONO, color: C.warn, align: "center", alpha: seg(t, a0 + 3, a0 + 3.4) });
  text(S.auth, 1100, 285, { size: 17, weight: 700, font: INTER, color: C.ink, align: "right", alpha: seg(t, a0 + 3.2, a0 + 3.7) });
  const kp = seg(t, a1 + 0.3, a1 + 0.8);
  text("→ " + S.ppl, 100, 330, { size: 19, weight: 800, font: SORA, color: C.good, alpha: kp });
  S.msg.forEach((m, i) => {
    const k = seg(t, a2 + 0.8 + i * 0.9, a2 + 1.3 + i * 0.9);
    const x = 80 + i * 380;
    panel(x, 390, 350, 90, { r: 14, fill: C.panel2, stroke: C.good, lw: 1.5, alpha: k });
    text(String(i + 1), x + 24, 446, { size: 30, weight: 800, font: SORA, color: C.good, alpha: k });
    text(m, x + 62, 443, { size: 18, weight: 700, font: INTER, color: C.ink, alpha: k });
  });
}

aoCreate({
  episode: 36,
  title: { en: "Ordinary Attacks · 36: after the leak, who to tell and how fast", fr: "Attaques ordinaires · 36 : après la fuite, qui prévenir et en combien de temps", it: "Attacchi ordinari · 36: dopo la fuga di dati, chi avvisare e in quanto tempo" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 36", fr: "ATTAQUES ORDINAIRES · ÉPISODE 36", it: "ATTACCHI ORDINARI · EPISODIO 36" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
