/* Ordinary Attacks, episode 2: what we paste into AI assistants.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Samsung, April–May 2023 (Bloomberg); ChatGPT discoverable shared chats, removed
 * 31 July 2025 (≈ 4,500 indexed conversations reported); Harmonic Security, Q2 2025
 * (22% of files uploaded to GenAI tools contained sensitive data).
 * The contract and its client are fictional.
 */
"use strict";

const STR = {
  en: {
    kScene: "FRIDAY, 5:40 PM", hScene: "“Summarise this contract for me.”",
    app: "AI assistant", appSub: "personal account · phone",
    doc: "SERVICE CONTRACT — CONFIDENTIAL", d1: "Client: Hôtels Alcyon SA", d2: "Annual fee: €1,240,000", d3: "Penalty clause: 18% if…", d4: "Signed by: M. Durand, CFO", more: "… 30 pages pasted",
    reply: "Here is a 5-point summary of the contract…",
    out: "now outside the company",
    kCases: "IT HAPPENED", hCases: "Pasted, then out of reach.",
    c1: "A chip maker", c1y: "2023", c1n: "ban", c1s: "on company devices, after code and meeting notes were pasted into a chatbot",
    c2: "Shared chats", c2y: "July 2025", c2n: "≈ 4,500", c2s: "conversations found in search engines, from one ticked box",
    c3: "One study", c3y: "Q2 2025", c3n: "22 %", c3s: "of files sent to AI tools contained sensitive data",
    kMech: "WHERE IT GOES", hMech: "Four places your text ends up.",
    company: "YOUR COMPANY", you: "you", pasted: "pasted text",
    p1: "An account the company doesn't control", p2: "Your history, for months", p3: "Maybe training, depending on settings", p4: "A share link or a stolen account",
    gKick: "WHAT TO DO", gHead: "Before you paste, think “outside”.",
    g1: "Take out names, amounts and secrets, or use the approved tool.", g2: "An approved tool for all, and a clear rule on what goes in.", g3: "Watch and filter what leaves for AI services.",
    take: "Pasting into an AI is sending outside.",
    mission: "Case file 17: what gets pasted  ·  Side series: Shadow AI",
  },
  fr: {
    kScene: "VENDREDI, 17 H 40", hScene: "« Résume-moi ce contrat. »",
    app: "Assistant IA", appSub: "compte personnel · téléphone",
    doc: "CONTRAT DE SERVICE — CONFIDENTIEL", d1: "Client : Hôtels Alcyon SA", d2: "Montant annuel : 1 240 000 €", d3: "Clause de pénalité : 18 % si…", d4: "Signé par : M. Durand, DAF", more: "… 30 pages collées",
    reply: "Voici un résumé du contrat en 5 points…",
    out: "désormais hors de l'entreprise",
    kCases: "C'EST ARRIVÉ", hCases: "Collé, puis hors d'atteinte.",
    c1: "Un fabricant de puces", c1y: "2023", c1n: "interdit", c1s: "sur les appareils de l'entreprise, après du code et des notes collés dans un chatbot",
    c2: "Les liens partagés", c2y: "juillet 2025", c2n: "≈ 4 500", c2s: "conversations trouvées dans les moteurs de recherche, à cause d'une case cochée",
    c3: "Une étude", c3y: "T2 2025", c3n: "22 %", c3s: "des fichiers envoyés aux IA contenaient des données sensibles",
    kMech: "OÙ ÇA VA", hMech: "Quatre endroits où finit votre texte.",
    company: "VOTRE ENTREPRISE", you: "vous", pasted: "texte collé",
    p1: "Un compte que l'entreprise ne contrôle pas", p2: "Votre historique, pendant des mois", p3: "Peut-être l'entraînement, selon les réglages", p4: "Un lien de partage ou un compte volé",
    gKick: "CE QU'ON FAIT", gHead: "Avant de coller, pensez « dehors ».",
    g1: "Retirez noms, montants et secrets, ou utilisez l'outil validé.", g2: "Un outil validé pour tous, et une règle claire sur ce qu'on y met.", g3: "Surveillez et filtrez ce qui part vers les IA.",
    take: "Coller dans une IA, c'est envoyer dehors.",
    mission: "Dossier 17 : ce qu'on colle  ·  Hors-série : IA fantôme",
  },
  it: {
    kScene: "VENERDÌ, 17:40", hScene: "“Riassumimi questo contratto.”",
    app: "Assistente IA", appSub: "account personale · telefono",
    doc: "CONTRATTO DI SERVIZIO — RISERVATO", d1: "Cliente: Hôtels Alcyon SA", d2: "Importo annuo: 1.240.000 €", d3: "Penale: 18% se…", d4: "Firmato da: M. Durand, CFO", more: "… 30 pagine incollate",
    reply: "Ecco un riassunto del contratto in 5 punti…",
    out: "ormai fuori dall'azienda",
    kCases: "È SUCCESSO", hCases: "Incollato, poi fuori portata.",
    c1: "Un produttore di chip", c1y: "2023", c1n: "vietato", c1s: "sui dispositivi aziendali, dopo codice e appunti incollati in un chatbot",
    c2: "Le chat condivise", c2y: "luglio 2025", c2n: "≈ 4.500", c2s: "conversazioni trovate nei motori di ricerca, per una casella spuntata",
    c3: "Uno studio", c3y: "T2 2025", c3n: "22%", c3s: "dei file inviati alle IA conteneva dati sensibili",
    kMech: "DOVE VA", hMech: "Quattro posti dove finisce il tuo testo.",
    company: "LA TUA AZIENDA", you: "tu", pasted: "testo incollato",
    p1: "Un account che l'azienda non controlla", p2: "La tua cronologia, per mesi", p3: "Forse l'addestramento, secondo le impostazioni", p4: "Un link condiviso o un account rubato",
    gKick: "COSA FARE", gHead: "Prima di incollare, pensa “fuori”.",
    g1: "Togli nomi, importi e segreti, o usa lo strumento approvato.", g2: "Uno strumento approvato per tutti, e una regola chiara.", g3: "Controlla e filtra quello che parte verso le IA.",
    take: "Incollare in un'IA è mandare fuori.",
    mission: "Case file 17: what gets pasted  ·  Side series: Shadow AI",
  },
};

/* 1. The scene: a confidential contract pasted into a personal AI app. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 4), a2 = at(cues, 2, 9);
  // the document
  const kd = seg(t, 0.6, 1.2);
  panel(80, 190, 500, 360, { r: 12, fill: "#E9EDF5", stroke: false, alpha: kd });
  text(S.doc, 104, 228, { size: 13, weight: 700, font: MONO, color: "#B0122B", alpha: kd });
  [S.d1, S.d2, S.d3, S.d4].forEach((s, i) => text(s, 104, 274 + i * 40, { size: 19, font: INTER, color: "#1B2233", alpha: kd }));
  for (let i = 0; i < 4; i++) panel(104, 440 + i * 22, 420 - (i % 2) * 90, 8, { r: 4, fill: "#C5CCD9", stroke: false, alpha: kd });
  // copied → into the app
  const kp = seg(t, a1 + 0.3, a1 + 1.6);
  if (kp > 0 && kp < 1) {
    const x = lerp(330, 860, inOut(kp)), y = lerp(370, 330, inOut(kp));
    panel(x - 70, y - 40, 140, 80, { r: 10, fill: "#E9EDF5", stroke: C.accent, lw: 2, alpha: 0.95 });
    text(S.pasted, x, y + 6, { size: 13, font: MONO, color: "#1B2233", align: "center" });
  }
  const ka = seg(t, a1, a1 + 0.5);
  aoPhone(740, 160, t, [
    { s: S.d1 + " · " + S.d2 + " · " + S.d3 + " " + S.more, a: a1 + 1.6, me: true },
    { s: S.reply, a: a2, from: S.app },
  ], { title: S.app, sub: S.appSub, alpha: ka, w: 400, h: 440 });
  // the boundary: the contract is now outside
  const kb = seg(t, a2 + 1.2, a2 + 1.8);
  line([[640, 180], [640, 590]], C.accent, 2, kb, [8, 8]);
  text(S.out, 660, 600, { size: 15, weight: 700, font: MONO, color: C.accent, alpha: kb });
}

/* 2. It happened: three cards. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1, S.c1y, S.c1n, S.c1s], [S.c2, S.c2y, S.c2n, S.c2s], [S.c3, S.c3y, S.c3n, S.c3s]];
  cards.forEach(([name, year, num, sub], i) => {
    const a = at(cues, i, 0.6 + i * 5);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 380, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 350, 350, { r: 16, fill: C.panel, stroke: C.accent, lw: 1.5, alpha: k });
    text(year, x + 24, 240 + dy, { size: 13, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    para(name, x + 24, 280 + dy, 300, { size: 24, lh: 30, weight: 800, font: SORA, color: C.ink, alpha: k });
    text(num, x + 24, 390 + dy, { size: 52, weight: 800, font: SORA, color: C.accent, alpha: k });
    para(sub, x + 24, 432 + dy, 300, { size: 16, lh: 22, color: C.soft, alpha: k });
  });
}

/* 3. Where it goes: the company boundary, the text leaving, four destinations. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6);
  // the company
  const kc = seg(t, a0, a0 + 0.5);
  panel(80, 200, 300, 360, { r: 18, fill: C.panel, stroke: C.accent2, lw: 2, alpha: kc });
  text(S.company, 230, 236, { size: 13, weight: 700, font: MONO, color: C.accent2, align: "center", spacing: "1.5px", alpha: kc });
  dot(230, 380, 34, C.panel2, kc); text(S.you, 230, 386, { size: 16, weight: 700, font: SORA, align: "center", alpha: kc });
  // four destinations
  const dests = [S.p1, S.p2, S.p3, S.p4];
  dests.forEach((s, i) => {
    const a = at(cues, i, 0.6 + i * 3.2);
    const k = seg(t, a + 0.3, a + 0.9);
    const y = 210 + i * 92;
    panel(620, y, 580, 72, { r: 14, fill: C.panel, stroke: i === 3 ? C.accent : C.line, lw: 1.5, alpha: k });
    text(String(i + 1), 648, y + 46, { size: 26, weight: 800, font: SORA, color: i === 3 ? C.accent : C.warn, alpha: k });
    text(s, 690, y + 44, { size: 20, weight: 600, font: SORA, color: C.ink, alpha: k });
    if (k > 0) {
      arrow(266, 380, 612, y + 36, seg(t, a, a + 0.6), C.faint, 0.8);
      packets(266, 380, 612, y + 36, t, { n: 2, period: 1.8, color: C.accent, alpha: k * 0.8 });
    }
  });
}

aoCreate({
  episode: 2,
  title: { en: "Ordinary Attacks · 2: what we paste into AI", fr: "Attaques ordinaires · 2 : ce qu'on colle dans l'IA", it: "Attacchi ordinari · 2: cosa incolliamo nell'IA" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 2", fr: "ATTAQUES ORDINAIRES · ÉPISODE 2", it: "ATTACCHI ORDINARI · EPISODIO 2" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
