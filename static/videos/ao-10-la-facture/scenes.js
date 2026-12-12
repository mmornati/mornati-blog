/* Ordinary Attacks, episode 10: the invoice with the new bank details.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Facebook and Google, 2013-2015, ≈$122M wired to a look-alike of a real supplier;
 * FBI IC3 2024: business email compromise, $2.77B lost, 21,442 complaints.
 * The supplier and its domain are fictional.
 */
"use strict";

const REAL = "fournitures-arnaud.fr", FAKE = "fournitures-amaud.fr";

const STR = {
  en: {
    kScene: "MONDAY, 9:47 AM", hScene: "Same logo, same signature.",
    from: "From", subj: "Invoice F-2611 · new bank details",
    body1: "Hello, our bank has changed.", body2: "Please use these new details:",
    old: "Old IBAN", neu: "New IBAN", amount: "€18,400", normal: "Everything looks normal.",
    kCases: "IT HAPPENED", hCases: "From tech giants to small firms.",
    c1y: "2013–2015, TWO TECH GIANTS", c1n: "$100 M+", c1s: "paid to a fake copy of one of their real suppliers",
    c2y: "FBI, 2024", c2n: "$2.7 B", c2s: "lost to this kind of fraud in one year, over 21,000 complaints",
    kMech: "ONE LETTER", hMech: "Authenticated does not mean ours.",
    realL: "real", fakeL: "registered last week",
    checks: "Email checks", ownDom: "for their own domain",
    hacked: "or: the supplier's real mailbox, hacked",
    call: "Call back", callS: "on the number you already had", callN: "never the one in the email",
    gKick: "WHAT TO DO", gHead: "Call back on a number you already had.",
    g1: "New bank details by email? Call back on the number you already have.", g2: "No change of details without a callback. Two people approve.", g3: "Strict DMARC on your domain. Flag look-alikes and new senders.",
    take: "New bank details are confirmed by phone, on a number you already had.",
    mission: "Side series: the look-alike domain  ·  1. The invoice that changes bank",
  },
  fr: {
    kScene: "LUNDI, 9 H 47", hScene: "Même logo, même signature.",
    from: "De", subj: "Facture F-2611 · nouvelles coordonnées",
    body1: "Bonjour, notre banque a changé.", body2: "Merci d'utiliser ce nouvel IBAN :",
    old: "Ancien IBAN", neu: "Nouvel IBAN", amount: "18 400 €", normal: "Tout a l'air normal.",
    kCases: "C'EST ARRIVÉ", hCases: "Des géants de la tech aux petites entreprises.",
    c1y: "2013–2015, DEUX GÉANTS DE LA TECH", c1n: "100 M$+", c1s: "versés à une fausse copie d'un de leurs vrais fournisseurs",
    c2y: "FBI, 2024", c2n: "2,7 Md$", c2s: "perdus à cause de cette fraude en un an, plus de 21 000 plaintes",
    kMech: "UNE LETTRE", hMech: "Authentifié ne veut pas dire à nous.",
    realL: "le vrai", fakeL: "acheté récemment",
    checks: "Vérifications e-mail", ownDom: "pour leur propre domaine",
    hacked: "ou : la vraie messagerie du fournisseur, piratée",
    call: "Rappeler", callS: "au numéro que vous aviez déjà", callN: "jamais celui de l'e-mail",
    gKick: "CE QU'ON FAIT", gHead: "Rappeler, sur un numéro qu'on avait déjà.",
    g1: "Nouvel IBAN par e-mail ? On rappelle au numéro qu'on a déjà.", g2: "Aucun changement sans rappel. Deux personnes valident.", g3: "DMARC strict sur votre domaine. Signaler sosies et nouveaux expéditeurs.",
    take: "Un nouvel IBAN se confirme par téléphone, sur un numéro que vous aviez déjà.",
    mission: "Hors-série : le domaine sosie  ·  1. La facture qui change de banque",
  },
  it: {
    kScene: "LUNEDÌ, 9:47", hScene: "Stesso logo, stessa firma.",
    from: "Da", subj: "Fattura F-2611 · nuove coordinate",
    body1: "Buongiorno, la nostra banca è cambiata.", body2: "Usate questo nuovo IBAN:",
    old: "Vecchio IBAN", neu: "Nuovo IBAN", amount: "18.400 €", normal: "Sembra tutto normale.",
    kCases: "È SUCCESSO", hCases: "Dai giganti della tecnologia alle piccole aziende.",
    c1y: "2013–2015, DUE GIGANTI TECH", c1n: "100 M$+", c1s: "pagati a una copia falsa di un loro vero fornitore",
    c2y: "FBI, 2024", c2n: "2,7 Mld$", c2s: "persi per questa frode in un anno, più di 21.000 denunce",
    kMech: "UNA LETTERA", hMech: "Autenticato non vuol dire nostro.",
    realL: "quello vero", fakeL: "registrato da poco",
    checks: "Controlli email", ownDom: "per il loro dominio",
    hacked: "oppure: la vera casella del fornitore, violata",
    call: "Richiamare", callS: "al numero che avevi già", callN: "mai quello della mail",
    gKick: "COSA FARE", gHead: "Richiamare, a un numero che avevi già.",
    g1: "Nuovo IBAN per mail? Richiama al numero che hai già.", g2: "Nessun cambio senza chiamata. Due persone approvano.", g3: "DMARC rigoroso sul tuo dominio. Segnala sosia e mittenti nuovi.",
    take: "Un nuovo IBAN si conferma al telefono, a un numero che avevi già.",
    mission: "Side series: the look-alike domain  ·  1. The invoice that changes bank",
  },
};

/* 1. The email: same look, new IBAN, the amount. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const k = seg(t, a0, a0 + 0.7), dy = (1 - outCubic(k)) * 16;
  panel(80, 180 + dy, 720, 380, { r: 16, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k });
  text(S.from, 110, 222 + dy, { size: 14, font: MONO, color: C.faint, alpha: k });
  text("compta@" + FAKE, 170, 222 + dy, { size: 15, weight: 700, font: MONO, color: C.ink, alpha: k });
  text(S.subj, 110, 262 + dy, { size: 21, weight: 800, font: SORA, color: C.ink, alpha: k });
  line([[110, 284 + dy], [770, 284 + dy]], C.line, 1, k);
  const kb = seg(t, a1, a1 + 0.6);
  text(S.body1, 110, 322, { size: 18, font: INTER, color: C.soft, alpha: kb });
  text(S.body2, 110, 352, { size: 18, font: INTER, color: C.soft, alpha: kb });
  const ko = seg(t, a1 + 1.2, a1 + 1.7), kn = seg(t, a1 + 2.2, a1 + 2.8);
  text(S.old, 110, 400, { size: 13, font: MONO, color: C.faint, alpha: ko });
  text("FR76 3000 4021 •••• 0187", 260, 400, { size: 16, font: MONO, color: C.faint, alpha: ko });
  line([[256, 395], [256 + 260 * seg(t, a1 + 1.9, a1 + 2.3), 395]], C.faint, 1.5, ko);
  text(S.neu, 110, 440, { size: 13, weight: 700, font: MONO, color: C.accent, alpha: kn });
  text("LT21 3250 0193 •••• 4410", 260, 440, { size: 16, weight: 700, font: MONO, color: C.accent, alpha: kn });
  const ka = seg(t, a2, a2 + 0.6);
  text(S.amount, 110, 516, { size: 40, weight: 800, font: SORA, color: C.ink, alpha: ka });
  const kz = seg(t, a2 + 1.4, a2 + 2);
  text(S.normal, 850, 380, { size: 30, weight: 800, font: SORA, color: C.warn, alpha: kz });
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent], [S.c2y, S.c2n, S.c2s, C.warn]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 7);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 300, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 330 + dy, { size: 64, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. One letter; the checks pass; call back. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0, a0 + 0.6);
  const rows = [[REAL, S.realL, C.good, "rn"], [FAKE, S.fakeL, C.accent, "m"]];
  rows.forEach(([dom, lab, col, hi], i) => {
    const k = seg(t, a0 + i * 0.8, a0 + i * 0.8 + 0.6), y = 200 + i * 70;
    panel(80, y, 560, 56, { r: 10, fill: C.panel, stroke: i ? C.accent : C.line, lw: 1.5, alpha: k });
    const pre = dom.slice(0, dom.lastIndexOf(hi));
    const x0 = 104, px = measure(pre, 22, 700, MONO);
    const kh = seg(t, a0 + 2.4, a0 + 3);
    if (kh > 0) panel(x0 + px - 3, y + 12, measure(hi, 22, 700, MONO) + 6, 32, { r: 6, fill: col, alpha: kh * 0.28 });
    text(dom, x0, y + 36, { size: 22, weight: 700, font: MONO, color: C.ink, alpha: k });
    text(lab, 620, y + 36, { size: 14, font: MONO, color: col, align: "right", alpha: k * seg(t, a0 + 3, a0 + 3.6) });
  });
  const k1 = seg(t, a1, a1 + 0.6);
  if (k1 > 0) {
    panel(680, 200, 520, 126, { r: 12, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k1 });
    text(S.checks, 704, 232, { size: 13, weight: 700, font: MONO, color: C.faint, alpha: k1 });
    ["SPF", "DKIM", "DMARC"].forEach((c, i) => {
      const k = seg(t, a1 + 0.4 + i * 0.35, a1 + 0.8 + i * 0.35);
      check(716 + i * 150, 270, 12, C.good, k, k);
      text(c, 736 + i * 150, 277, { size: 18, weight: 700, font: MONO, color: C.ink, alpha: k });
    });
    text(S.ownDom, 704, 310, { size: 15, font: INTER, color: C.accent, alpha: seg(t, a1 + 2, a1 + 2.6) });
  }
  const k2 = seg(t, a2, a2 + 0.6);
  text(S.hacked, 80, 380, { size: 17, font: INTER, color: C.soft, alpha: k2 });
  const k3 = seg(t, a2 + 2.5, a2 + 3.1), dy = (1 - outCubic(k3)) * 14;
  if (k3 > 0) {
    panel(80, 420 + dy, 1120, 120, { r: 14, fill: C.panel, stroke: C.good, lw: 2, alpha: k3 });
    check(126, 480 + dy, 18, C.good, k3, k3);
    text(S.call, 166, 474 + dy, { size: 30, weight: 800, font: SORA, color: C.ink, alpha: k3 });
    text(S.callS, 166, 510 + dy, { size: 18, font: INTER, color: C.good, alpha: k3 });
    text(S.callN, 1170, 490 + dy, { size: 16, font: MONO, color: C.accent, align: "right", alpha: k3 });
  }
}

aoCreate({
  episode: 10,
  title: { en: "Ordinary Attacks · 10: the invoice with the new bank details", fr: "Attaques ordinaires · 10 : la facture avec le nouvel IBAN", it: "Attacchi ordinari · 10: la fattura con il nuovo IBAN" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 10", fr: "ATTAQUES ORDINAIRES · ÉPISODE 10", it: "ATTACCHI ORDINARI · EPISODIO 10" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
