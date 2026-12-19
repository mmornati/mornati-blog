/* Ordinary Attacks, episode 16: the face of the CEO.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Arup 2024 (15 transfers, HK$200M ≈ US$25M, deepfaked video call);
 * Italy 2025 (cloned voice of the Defence Minister, about €1M paid, later frozen).
 */
"use strict";

const STR = {
  en: {
    kScene: "VIDEO CALL", hScene: "Familiar faces, familiar voices.",
    msgT: "CEO", msg1: "Confidential deal. Join the call now: meet.link/x7", msg2: "Not a word to anyone until it's signed.",
    tiles: [["CEO", "A"], ["Finance director", "F"], ["Lawyer", "L"], ["You", "Y"]],
    fake: "FAKE", req: "15 transfers · today · confidential",
    kCases: "IT HAPPENED", hCases: "The face was fake. The money was real.",
    c1y: "2024, AN ENGINEERING FIRM", c1n: "$25 M", c1s: "15 transfers after a video call where every executive was a deepfake",
    c2y: "2025, ITALY", c2n: "€1 M", c2s: "paid by one business leader to the cloned voice of a minister (later frozen by police)",
    kMech: "THEIR CHANNEL, YOURS", hMech: "Seeing is no longer proof.",
    theirs: "THEIR CHANNEL", yours: "YOUR CHANNEL",
    t1: "their message", t2: "their link", t3: "their number",
    y1: "hang up", y2: "call back a number you have", y3: "a second person approves",
    gKick: "WHAT TO DO", gHead: "Hang up, call back.",
    g1: "A family safe word. Panic call for money? Hang up and call back.", g2: "No transfer on a call alone. Callback on a known number, two signatures.", g3: "Second approver in the tool. Delay on new payees. No “urgent” bypass.",
    take: "Seeing is no longer proof. Hang up, call back on a number you already have.",
    mission: "Case file 23: the director's face",
  },
  fr: {
    kScene: "VISIOCONFÉRENCE", hScene: "Des visages connus, des voix connues.",
    msgT: "Directrice générale", msg1: "Opération confidentielle. Rejoignez la visio : meet.link/x7", msg2: "Pas un mot à personne avant la signature.",
    tiles: [["Directrice générale", "A"], ["Directeur financier", "F"], ["Avocat", "L"], ["Vous", "V"]],
    fake: "FAUX", req: "15 virements · aujourd'hui · confidentiel",
    kCases: "C'EST ARRIVÉ", hCases: "Le visage était faux. L'argent, vrai.",
    c1y: "2024, UN CABINET D'INGÉNIERIE", c1n: "25 M$", c1s: "15 virements après une visio où tous les dirigeants étaient des deepfakes",
    c2y: "2025, ITALIE", c2n: "1 M€", c2s: "payé par un chef d'entreprise à la voix clonée d'un ministre (gelé ensuite par la police)",
    kMech: "LEUR CANAL, LE VÔTRE", hMech: "Voir n'est plus une preuve.",
    theirs: "LEUR CANAL", yours: "VOTRE CANAL",
    t1: "leur message", t2: "leur lien", t3: "leur numéro",
    y1: "raccrocher", y2: "rappeler un numéro connu", y3: "une 2e personne valide",
    gKick: "CE QU'ON FAIT", gHead: "Raccrocher, rappeler.",
    g1: "Un mot de passe familial. Appel paniqué pour de l'argent ? Raccrocher, rappeler.", g2: "Aucun virement sur un appel. Contre-appel sur un numéro connu, deux signatures.", g3: "2e validateur dans l'outil. Délai sur les nouveaux bénéficiaires. Pas d'exception « urgent ».",
    take: "Voir n'est plus une preuve. Raccrochez, rappelez un numéro que vous avez déjà.",
    mission: "Dossier 23 : le visage de la directrice",
  },
  it: {
    kScene: "VIDEOCHIAMATA", hScene: "Volti noti, voci note.",
    msgT: "Direttrice generale", msg1: "Operazione riservata. Entra nella chiamata: meet.link/x7", msg2: "Non una parola con nessuno prima della firma.",
    tiles: [["Direttrice generale", "A"], ["Direttore finanziario", "F"], ["Avvocato", "L"], ["Tu", "T"]],
    fake: "FALSO", req: "15 bonifici · oggi · riservato",
    kCases: "È SUCCESSO", hCases: "Il volto era falso. I soldi, veri.",
    c1y: "2024, UNA SOCIETÀ DI INGEGNERIA", c1n: "25 M$", c1s: "15 bonifici dopo una videochiamata in cui tutti i dirigenti erano deepfake",
    c2y: "2025, ITALIA", c2n: "1 M€", c2s: "pagato da un imprenditore alla voce clonata di un ministro (poi bloccato dalla polizia)",
    kMech: "IL LORO CANALE, IL TUO", hMech: "Vedere non è più una prova.",
    theirs: "IL LORO CANALE", yours: "IL TUO CANALE",
    t1: "il loro messaggio", t2: "il loro link", t3: "il loro numero",
    y1: "riattacca", y2: "richiama un numero noto", y3: "una 2ª persona approva",
    gKick: "COSA FARE", gHead: "Riattacca, richiama.",
    g1: "Una parola d'ordine di famiglia. Chiamata di panico per soldi? Riattacca e richiama.", g2: "Nessun bonifico solo su una chiamata. Richiamata a un numero noto, due firme.", g3: "Secondo approvatore nello strumento. Ritardo sui nuovi beneficiari. Niente eccezioni “urgente”.",
    take: "Vedere non è più una prova. Riattacca, richiama un numero che hai già.",
    mission: "Case file 23: the director's face",
  },
};

function face(x, y, w, h, name, init, k, fakeK, isYou) {
  panel(x, y, w, h, { r: 12, fill: isYou ? C.panel : "#121A2A", stroke: fakeK > 0.5 ? C.accent : C.line, lw: fakeK > 0.5 ? 2 : 1.2, alpha: k });
  const cx = x + w / 2, cy = y + h / 2 - 14;
  dot(cx, cy, 34, isYou ? C.panel2 : "#26324A", k);
  text(init, cx, cy + 12, { size: 30, weight: 800, font: SORA, color: isYou ? C.soft : C.accent2, align: "center", alpha: k });
  text(name, x + 14, y + h - 16, { size: 15, weight: 600, font: INTER, color: C.ink, alpha: k });
  if (fakeK > 0) pill(S.fake, x + w - 72, y + 26, { color: C.accent, stroke: C.accent, alpha: fakeK });
}

/* 1. The message, then the video call, then the stamp FAKE. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const kp = seg(t, a0, a0 + 0.6) * (1 - seg(t, a1, a1 + 0.5));
  if (kp > 0) aoPhone(430, 170, t, [
    { s: S.msg1, a: a0 + 0.6 },
    { s: S.msg2, a: a0 + 2.2 },
  ], { title: S.msgT, w: 420, h: 380, alpha: kp });
  const kc = seg(t, a1, a1 + 0.6);
  if (kc > 0) {
    S.tiles.forEach(([n, i], j) => {
      const x = 80 + (j % 2) * 380, y = 175 + Math.floor(j / 2) * 190;
      face(x, y, 360, 175, n, i, kc, j < 3 ? seg(t, a2 + 1.6 + j * 0.4, a2 + 2 + j * 0.4) : 0, j === 3);
    });
    const kr = seg(t, a2, a2 + 0.6);
    panel(870, 175, 330, 365, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 1.5, alpha: kr });
    para(S.req, 894, 230, 285, { size: 24, lh: 34, weight: 800, font: SORA, color: C.accent, alpha: kr });
  }
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent], [S.c2y, S.c2n, S.c2s, C.warn]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 330 + dy, { size: 64, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Their channel vs yours. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  // a face built from pixels
  const kf = seg(t, a0, a0 + 0.6) * (1 - 0.7 * seg(t, a1, a1 + 0.5));
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const on = seg(t, a0 + 0.4 + (r * 8 + c) * 0.03, a0 + 0.7 + (r * 8 + c) * 0.03);
    const dx = c - 3.5, dy = r - 3.8, inside = dx * dx / 12 + dy * dy / 16 < 1;
    if (inside) panel(560 + c * 20, 190 + r * 20, 17, 17, { r: 3, fill: (r === 3 && (c === 2 || c === 5)) || (r === 6 && c > 2 && c < 5) ? C.accent2 : "#26324A", stroke: "#26324A", lw: 0.5, alpha: kf * on });
  }
  const cols = [[S.theirs, [S.t1, S.t2, S.t3], C.accent, 80, a1], [S.yours, [S.y1, S.y2, S.y3], C.good, 680, a2]];
  cols.forEach(([h, items, col, x, a]) => {
    const k = seg(t, a, a + 0.5);
    text(h, x, 400, { size: 15, weight: 700, font: MONO, color: col, spacing: "1.5px", alpha: k });
    items.forEach((s, i) => {
      const ki = seg(t, a + 0.6 + i * 0.9, a + 1.1 + i * 0.9);
      panel(x, 420 + i * 56, 520, 46, { r: 10, fill: C.panel, stroke: col, lw: 1.2, alpha: ki });
      text(s, x + 20, 450 + i * 56, { size: 18, weight: 700, font: INTER, color: C.ink, alpha: ki });
    });
  });
}

aoCreate({
  episode: 16,
  title: { en: "Ordinary Attacks · 16: the face of the CEO", fr: "Attaques ordinaires · 16 : le visage de la directrice", it: "Attacchi ordinari · 16: il volto della direttrice" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 16", fr: "ATTAQUES ORDINAIRES · ÉPISODE 16", it: "ATTACCHI ORDINARI · EPISODIO 16" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
