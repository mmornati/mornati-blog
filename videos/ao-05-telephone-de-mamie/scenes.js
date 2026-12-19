/* Ordinary Attacks, episode 5: grandma's phone.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: ACCC/Scamwatch (Aug 2022): 1,150+ Australians, AU$2.6M lost to "Hi Mum" texts in the
 * first seven months of 2022; Cifas (May 2025): unauthorised SIM swaps ×11 in the UK in 2024
 * (289 → nearly 3,000); FTC (March 2023): a short clip posted online is enough to clone a voice.
 * Odile, ColisPlus and Nordtel are fictional (BREACH season 10).
 */
"use strict";

const STR = {
  en: {
    kScene: "SUNDAY, 3 PM", hScene: "Five texts in three days.",
    phoneTitle: "Messages", phoneSub: "Odile's phone",
    m1: "Your parcel could not be delivered (€1.99 fee). Reschedule within 24 h: colisplus-track.example",
    m2: "Hi grandma it's Léa, I broke my phone, this is my new number. Can you help? I have a €480 bill to pay today. Don't tell mum",
    m3: "Nordtel: your request for a new SIM card is registered. Activation within 24 h.",
    callK: "SHE CALLED", callT: "Élise, her daughter", callS: "number from her address book",
    paid: "Paid: €0",
    kCases: "IT HAPPENED", hCases: "Real numbers, real families.",
    c1y: "AUSTRALIA, JAN–JUL 2022", c1n: "1,150+", c1s: "people fell for a \"new number\" text from a child. A$2.6 million lost",
    c2y: "UNITED KINGDOM, 2024", c2n: "× 11", c2s: "SIM swaps nobody asked for: from 289 to nearly 3,000",
    c3y: "UNITED STATES, 2023", c3n: "1 clip", c3s: "a short clip posted online is enough to copy a voice",
    kMech: "WHAT PROVES NOTHING", hMech: "Every bubble looks the same.",
    seen: "WHAT YOU SEE", proves: "WHAT IT PROVES",
    r1: "\"ColisPlus\" as sender", r2: "a link with a carrier's name", r3: "her granddaughter's voice",
    nothing: "nothing",
    p1: "free text, anyone types it", p2: "any site can carry any name", p3: "copied from a few seconds of video",
    pathK: "CHECK", pathBad: "number in the message", pathGood: "number in her address book",
    simK: "THE REAL ONE", simT: "New SIM card requested", simS: "her calls, her texts, her bank codes",
    gKick: "WHAT TO DO", gHead: "Check through a path they didn't choose.",
    aoTeam: "FOR THE FAMILY",
    g1: "Money or a code by text? Call back the number you know.", g2: "Agree on a code word. Out loud, never in writing.", g3: "Lock SIM swaps at the operator. Drop text codes.",
    take: "A name, a link, a voice: none of them proves who is writing.",
    mission: "Season 10 · 5. The parcel and the voice",
  },
  fr: {
    kScene: "DIMANCHE, 15 H", hScene: "Cinq SMS en trois jours.",
    phoneTitle: "Messages", phoneSub: "téléphone d'Odile",
    m1: "Votre colis n'a pas pu être livré (frais de 1,99 €). Reprogrammez sous 24 h : colisplus-suivi.example",
    m2: "Coucou mamie c'est Léa, j'ai cassé mon téléphone, c'est mon nouveau numéro. Tu peux m'aider ? J'ai une facture de 480 € à payer aujourd'hui. Ne dis rien à maman",
    m3: "Nordtel : votre demande de nouvelle carte SIM est enregistrée. Activation sous 24 h.",
    callK: "ELLE A APPELÉ", callT: "Élise, sa fille", callS: "numéro de son carnet",
    paid: "Payé : 0 €",
    kCases: "C'EST ARRIVÉ", hCases: "De vrais chiffres, de vraies familles.",
    c1y: "AUSTRALIE, JANV.–JUIL. 2022", c1n: "1 150+", c1s: "personnes piégées par un « nouveau numéro » d'un enfant. 2,6 M$ perdus",
    c2y: "ROYAUME-UNI, 2024", c2n: "× 11", c2s: "changements de SIM non demandés : de 289 à près de 3 000",
    c3y: "ÉTATS-UNIS, 2023", c3n: "1 extrait", c3s: "un court extrait publié en ligne suffit à copier une voix",
    kMech: "CE QUI NE PROUVE RIEN", hMech: "Toutes les bulles se ressemblent.",
    seen: "CE QU'ON VOIT", proves: "CE QUE ÇA PROUVE",
    r1: "« ColisPlus » comme expéditeur", r2: "un lien au nom d'un transporteur", r3: "la voix de sa petite-fille",
    nothing: "rien",
    p1: "texte libre, n'importe qui le tape", p2: "un site porte le nom qu'il veut", p3: "copiée sur quelques secondes de vidéo",
    pathK: "VÉRIFIER", pathBad: "numéro du message", pathGood: "numéro de son carnet",
    simK: "LE VRAI", simT: "Nouvelle carte SIM demandée", simS: "ses appels, ses SMS, ses codes de banque",
    gKick: "CE QU'ON FAIT", gHead: "Vérifier par un chemin qu'ils n'ont pas choisi.",
    aoTeam: "POUR LA FAMILLE",
    g1: "De l'argent ou un code par SMS ? Rappelez le numéro connu.", g2: "Un mot de code en famille. À voix haute, jamais écrit.", g3: "Verrou SIM chez l'opérateur. Adieu les codes par SMS.",
    take: "Un nom, un lien, une voix : rien de tout ça ne prouve qui écrit.",
    mission: "Saison 10 · 5. Le colis et la voix",
  },
  it: {
    kScene: "DOMENICA, 15:00", hScene: "Cinque SMS in tre giorni.",
    phoneTitle: "Messaggi", phoneSub: "telefono di Odile",
    m1: "Il tuo pacco non è stato consegnato (spese 1,99 €). Riprogramma entro 24 h: colisplus-track.example",
    m2: "Ciao nonna sono Léa, ho rotto il telefono, questo è il mio nuovo numero. Mi aiuti? Devo pagare una fattura di 480 € oggi. Non dirlo alla mamma",
    m3: "Nordtel: la tua richiesta di una nuova SIM è registrata. Attivazione entro 24 h.",
    callK: "HA CHIAMATO", callT: "Élise, sua figlia", callS: "numero della sua rubrica",
    paid: "Pagato: 0 €",
    kCases: "È SUCCESSO", hCases: "Numeri veri, famiglie vere.",
    c1y: "AUSTRALIA, GEN–LUG 2022", c1n: "1.150+", c1s: "persone cadute nel \"numero nuovo\" di un figlio. 2,6 milioni A$ persi",
    c2y: "REGNO UNITO, 2024", c2n: "× 11", c2s: "cambi di SIM non richiesti: da 289 a quasi 3.000",
    c3y: "STATI UNITI, 2023", c3n: "1 clip", c3s: "basta un breve estratto online per copiare una voce",
    kMech: "COSA NON PROVA NIENTE", hMech: "Tutte le bolle si somigliano.",
    seen: "COSA VEDI", proves: "COSA PROVA",
    r1: "\"ColisPlus\" come mittente", r2: "un link col nome di un corriere", r3: "la voce della nipote",
    nothing: "niente",
    p1: "testo libero, chiunque lo scrive", p2: "un sito porta il nome che vuole", p3: "copiata da pochi secondi di video",
    pathK: "VERIFICA", pathBad: "numero del messaggio", pathGood: "numero della sua rubrica",
    simK: "QUELLO VERO", simT: "Nuova SIM richiesta", simS: "chiamate, SMS, codici della banca",
    gKick: "COSA FARE", gHead: "Verifica da una strada che non hanno scelto.",
    aoTeam: "PER LA FAMIGLIA",
    g1: "Soldi o un codice via SMS? Richiama il numero che conosci.", g2: "Una parola d'ordine in famiglia. A voce, mai scritta.", g3: "Blocco SIM dall'operatore. Via i codici via SMS.",
    take: "Un nome, un link, una voce: niente di tutto questo prova chi scrive.",
    mission: "Season 10 · 5. The parcel and the voice",
  },
};

/* 1. The phone and its texts; then the call she made instead. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 12);
  const L = atEnd(cues, 1, a1 + 8) - a1;
  aoPhone(110, 180, t, [
    { s: S.m1, a: a1 + 0.2, from: "ColisPlus", warn: true },
    { s: S.m2, a: a1 + L * 0.28, from: "+33 6 39 98 41 07", warn: true },
    { s: S.m3, a: a1 + L * 0.72, from: "Nordtel" },
  ], { title: S.phoneTitle, sub: S.phoneSub, w: 380, h: 520, alpha: seg(t, a0, a0 + 0.5) });
  const kc = seg(t, a2, a2 + 0.6);
  if (kc > 0) {
    const dy = (1 - outCubic(kc)) * 14;
    panel(600, 260 + dy, 560, 170, { r: 16, fill: C.panel, stroke: C.good, lw: 2, alpha: kc });
    text(S.callK, 630, 300 + dy, { size: 13, weight: 700, font: MONO, color: C.good, spacing: "1.5px", alpha: kc });
    text(S.callT, 630, 350 + dy, { size: 30, weight: 800, font: SORA, color: C.ink, alpha: kc });
    text(S.callS, 630, 390 + dy, { size: 16, font: INTER, color: C.soft, alpha: kc });
    check(1110, 340 + dy, 26, C.good, kc, kc);
    const kp = seg(t, a2 + 0.8, a2 + 1.3);
    pill(S.paid, 600, 470, { color: C.good, stroke: C.good, alpha: kp });
  }
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent], [S.c2y, S.c2n, S.c2s, C.accent], [S.c3y, S.c3n, S.c3s, C.warn]];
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

/* 3. What you see vs what it proves; the path that works; the real message. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  const L = atEnd(cues, 0, a0 + 7) - a0;
  const kh = seg(t, a0, a0 + 0.5);
  text(S.seen, 80, 196, { size: 12, weight: 700, font: MONO, color: C.faint, spacing: "1.5px", alpha: kh });
  text(S.proves, 640, 196, { size: 12, weight: 700, font: MONO, color: C.faint, spacing: "1.5px", alpha: kh });
  [[S.r1, S.p1], [S.r2, S.p2], [S.r3, S.p3]].forEach(([r, p], i) => {
    const a = a0 + L * (0.25 + i * 0.22);
    const k = seg(t, a, a + 0.5), kp = seg(t, a + 0.5, a + 1);
    const y = 212 + i * 62;
    panel(80, y, 500, 48, { r: 10, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k });
    text(r, 100, y + 31, { size: 18, weight: 600, font: INTER, color: C.ink, alpha: k });
    arrow(588, y + 24, 628, y + 24, kp, C.faint, kp);
    cross(656, y + 24, 12, C.accent, kp, kp);
    text(S.nothing, 680, y + 30, { size: 18, weight: 700, font: SORA, color: C.accent, alpha: kp });
    text(p, 680 + measure(S.nothing, 18, 700, SORA) + 14, y + 30, { size: 15, font: INTER, color: C.soft, alpha: kp });
  });
  // the path that works
  const k1 = seg(t, a1, a1 + 0.6);
  if (k1 > 0) {
    panel(80, 420, 540, 160, { r: 14, fill: C.panel, stroke: C.good, lw: 1.5, alpha: k1 });
    text(S.pathK, 104, 452, { size: 12, weight: 700, font: MONO, color: C.good, spacing: "1.5px", alpha: k1 });
    cross(116, 492, 11, C.accent, k1, k1);
    text(S.pathBad, 142, 499, { size: 19, font: INTER, color: C.soft, alpha: k1 });
    const k1b = seg(t, a1 + 0.8, a1 + 1.3);
    check(116, 544, 13, C.good, k1b, k1b);
    text(S.pathGood, 142, 551, { size: 19, weight: 700, font: INTER, color: C.ink, alpha: k1b });
  }
  // the one real message
  const k2 = seg(t, a2, a2 + 0.6);
  if (k2 > 0) {
    panel(660, 420, 540, 160, { r: 14, fill: C.panel, stroke: C.warn, lw: 1.5, alpha: k2 });
    text(S.simK, 684, 452, { size: 12, weight: 700, font: MONO, color: C.warn, spacing: "1.5px", alpha: k2 });
    text(S.simT, 684, 496, { size: 22, weight: 700, font: SORA, color: C.ink, alpha: k2 });
    const k2b = seg(t, a2 + 2, a2 + 2.6);
    text("→ " + S.simS, 684, 540, { size: 17, font: INTER, color: C.warn, alpha: k2b });
  }
}

aoCreate({
  episode: 5,
  title: { en: "Ordinary Attacks · 5: grandma's phone", fr: "Attaques ordinaires · 5 : le téléphone de mamie", it: "Attacchi ordinari · 5: il telefono della nonna" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 5", fr: "ATTAQUES ORDINAIRES · ÉPISODE 5", it: "ATTACCHI ORDINARI · EPISODIO 5" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
