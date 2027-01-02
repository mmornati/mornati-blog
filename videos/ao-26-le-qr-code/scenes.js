/* Ordinary Attacks, episode 26: the QR code on the parking meter (quishing).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: town alerts 2024-2025 (Nice, Marseille, Monaco, Geneva, Luxembourg);
 * Monaco: no legitimate QR code on its 86 meters; FTC consumer alert.
 */
"use strict";

const STR = {
  en: {
    kScene: "8:52 A.M., A SIDE STREET", hScene: "Scan to pay. No app needed.",
    meter: "PAY HERE", sticker: "SCAN TO PAY", form: "Parking payment", fields: ["Plate", "Duration", "Card number"], pay: "Pay €2", paid: "✓ paid",
    real: "real meter: unpaid", card: "your card: someone else's now",
    kCases: "IT HAPPENS", hCases: "Stickers cost nothing.",
    c1y: "2024–2025 · FROM NICE TO GENEVA", c1n: "fake stickers", c1s: "found on parking meters in many towns, leading to fake payment pages",
    c2y: "MONACO", c2n: "0 / 86", c2s: "meters with a real QR code. Any code you see there is fake",
    kMech: "A LINK YOU CAN'T READ", hMech: "Read it before you trust it.",
    qrL: "what you see", urlL: "what it says", fake: "pay-parking-town.example/pay", real2: "official app or the machine",
    gKick: "WHAT TO DO", gHead: "Touch the code. Read the address.",
    g1: "A sticker on top is a warning. Pay with the official app, or at the machine.", g2: "Print the address in plain text next to your QR codes. Check them regularly.", g3: "Keep every printed domain for years. Scan images in emails for hidden links.",
    take: "A QR code is a link you can't read. Read it on your phone before you trust it.",
    mission: "Side series: The Sticker",
  },
  fr: {
    kScene: "8 H 52, UNE PETITE RUE", hScene: "Scannez pour payer. Sans appli.",
    meter: "PAYEZ ICI", sticker: "SCANNEZ POUR PAYER", form: "Paiement du stationnement", fields: ["Plaque", "Durée", "Numéro de carte"], pay: "Payer 2 €", paid: "✓ payé",
    real: "vrai horodateur : pas payé", card: "votre carte : à quelqu'un d'autre",
    kCases: "ÇA ARRIVE", hCases: "Un autocollant ne coûte rien.",
    c1y: "2024–2025 · DE NICE À GENÈVE", c1n: "faux autocollants", c1s: "trouvés sur les horodateurs de nombreuses villes, vers de fausses pages de paiement",
    c2y: "MONACO", c2n: "0 / 86", c2s: "horodateurs avec un vrai QR code. Tout code vu là-bas est faux",
    kMech: "UN LIEN ILLISIBLE", hMech: "Lisez-le avant de lui faire confiance.",
    qrL: "ce que vous voyez", urlL: "ce qu'il dit", fake: "payer-stationnement-ville.example/pay", real2: "appli officielle ou la machine",
    gKick: "CE QU'ON FAIT", gHead: "Toucher le code. Lire l'adresse.",
    g1: "Un autocollant par-dessus, c'est une alerte. Payez avec l'appli officielle, ou à la machine.", g2: "L'adresse en clair à côté de vos QR codes. Les vérifier régulièrement.", g3: "Garder des années chaque domaine imprimé. Analyser les images des mails.",
    take: "Un QR code, c'est un lien qu'on ne peut pas lire. Lisez-le sur votre téléphone avant de lui faire confiance.",
    mission: "Hors-série : L'Étiquette",
  },
  it: {
    kScene: "8:52, UNA VIA LATERALE", hScene: "Inquadra per pagare. Senza app.",
    meter: "PAGA QUI", sticker: "INQUADRA PER PAGARE", form: "Pagamento sosta", fields: ["Targa", "Durata", "Numero di carta"], pay: "Paga 2 €", paid: "✓ pagato",
    real: "vero parchimetro: non pagato", card: "la tua carta: di qualcun altro",
    kCases: "SUCCEDE", hCases: "Un adesivo non costa niente.",
    c1y: "2024–2025 · DA NIZZA A GINEVRA", c1n: "adesivi falsi", c1s: "trovati sui parchimetri di molte città, verso finte pagine di pagamento",
    c2y: "MONACO", c2n: "0 / 86", c2s: "parchimetri con un vero QR code. Qualsiasi codice lì è falso",
    kMech: "UN LINK ILLEGGIBILE", hMech: "Leggilo prima di fidarti.",
    qrL: "quello che vedi", urlL: "quello che dice", fake: "paga-sosta-citta.example/pay", real2: "app ufficiale o la macchina",
    gKick: "COSA FARE", gHead: "Tocca il codice. Leggi l'indirizzo.",
    g1: "Un adesivo sopra è un allarme. Paga con l'app ufficiale, o alla macchina.", g2: "L'indirizzo in chiaro accanto ai vostri QR code. Controllarli spesso.", g3: "Tenere per anni ogni dominio stampato. Analizzare le immagini nelle mail.",
    take: "Un QR code è un link che non puoi leggere. Leggilo sul telefono prima di fidarti.",
    mission: "Side series: The Sticker",
  },
};

function qr(x, y, size, seed, a) {
  const n = 17, cell = size / n;
  panel(x - 6, y - 6, size + 12, size + 12, { r: 4, fill: "#FFFFFF", stroke: "#FFFFFF", lw: 1, alpha: a });
  let h = seed >>> 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    h = (h * 1103515245 + 12345) >>> 0;
    const finder = (r < 5 && c < 5) || (r < 5 && c > n - 6) || (r > n - 6 && c < 5);
    let on = (h >>> 16) % 2 === 0;
    if (finder) { const rr = r < 5 ? r : r - (n - 5), cc = c < 5 ? c : c - (n - 5); on = rr === 0 || rr === 4 || cc === 0 || cc === 4 || (rr === 2 && cc === 2); }
    if (on) panel(x + c * cell, y + r * cell, cell, cell, { r: 0, fill: "#0B111C", stroke: "#0B111C", lw: 0.1, alpha: a });
  }
}

/* 1. Meter with sticker; phone form; result. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  panel(100, 190, 240, 340, { r: 18, fill: "#2A3346", stroke: C.line, lw: 1.5, alpha: k0 });
  text(S.meter, 220, 226, { size: 16, weight: 800, font: MONO, color: C.soft, align: "center", alpha: k0 });
  panel(130, 244, 180, 60, { r: 6, fill: "#0E1F17", stroke: C.line, lw: 1, alpha: k0 });
  text("00:00", 220, 284, { size: 26, weight: 700, font: MONO, color: C.good, align: "center", alpha: k0 });
  const ks = seg(t, a0 + 1.5, a0 + 2);
  panel(140, 320, 160, 196, { r: 6, fill: "#F5D547", stroke: "#C9A820", lw: 1.5, alpha: ks });
  text(S.sticker, 220, 346, { size: 12, weight: 800, font: MONO, color: "#0B111C", align: "center", alpha: ks });
  qr(170, 362, 100, 7, ks);
  const k1 = seg(t, a1, a1 + 0.5);
  panel(420, 180, 300, 360, { r: 26, fill: "#0B111C", stroke: C.line, lw: 2, alpha: k1 });
  panel(436, 210, 268, 310, { r: 10, fill: "#F2F4F8", stroke: "#F2F4F8", lw: 1, alpha: k1 });
  text(S.form, 452, 244, { size: 17, weight: 800, font: SORA, color: "#0B111C", alpha: k1 });
  S.fields.forEach((f, i) => {
    const kf = seg(t, a1 + 0.6 + i * 0.6, a1 + 1 + i * 0.6);
    text(f, 452, 278 + i * 58, { size: 13, weight: 600, font: INTER, color: "#6A7386", alpha: kf });
    panel(452, 286 + i * 58, 236, 30, { r: 6, fill: "#FFFFFF", stroke: i === 2 ? "#C2183A" : "#C9CFDB", lw: 1.5, alpha: kf });
  });
  const kp = seg(t, a1 + 2.8, a1 + 3.2), paid = t > a1 + 3.8;
  panel(452, 466, 236, 40, { r: 8, fill: paid ? "#1B8A4B" : "#2B6BE0", stroke: "#2B6BE0", lw: 1, alpha: kp });
  text(paid ? S.paid : S.pay, 570, 492, { size: 17, weight: 800, font: INTER, color: "#FFFFFF", align: "center", alpha: kp });
  const k2 = seg(t, a2 + 1.5, a2 + 2), k3 = seg(t, a2 + 3.5, a2 + 4);
  panel(770, 240, 430, 80, { r: 12, fill: "#1E1A0B", stroke: C.warn, lw: 2, alpha: k2 });
  text(S.real, 794, 290, { size: 20, weight: 800, font: SORA, color: C.warn, alpha: k2 });
  panel(770, 350, 430, 80, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: k3 });
  para(S.card, 794, 386, 390, { size: 20, lh: 24, weight: 800, font: SORA, color: C.accent, alpha: k3 });
}

/* 2. It happens. */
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

/* 3. QR → hidden URL; sticker over the real one; read the address. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  text(S.qrL, 210, 210, { size: 15, weight: 700, font: MONO, color: C.faint, align: "center", alpha: k0 });
  qr(130, 236, 160, 3, k0);
  const k1 = seg(t, a1 + 0.5, a1 + 1);
  panel(150, 300, 150, 150, { r: 6, fill: "#F5D547", stroke: "#C9A820", lw: 2, alpha: k1 });
  qr(170, 320, 110, 7, k1);
  const ku = seg(t, a0 + 2, a0 + 2.5);
  text("→", 400, 330, { size: 40, weight: 800, font: INTER, color: C.faint, align: "center", alpha: ku });
  text(S.urlL, 470, 210, { size: 15, weight: 700, font: MONO, color: C.faint, alpha: ku });
  panel(460, 280, 740, 70, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: ku });
  text(S.fake, 484, 324, { size: 20, weight: 700, font: MONO, color: C.accent, alpha: ku });
  const k2 = seg(t, a2 + 1, a2 + 1.5);
  panel(460, 380, 740, 70, { r: 12, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: k2 });
  text("✓ " + S.real2, 484, 424, { size: 20, weight: 800, font: SORA, color: C.good, alpha: k2 });
}

aoCreate({
  episode: 26,
  title: { en: "Ordinary Attacks · 26: the QR code on the parking meter", fr: "Attaques ordinaires · 26 : le QR code sur l'horodateur", it: "Attacchi ordinari · 26: il QR code sul parchimetro" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 26", fr: "ATTAQUES ORDINAIRES · ÉPISODE 26", it: "ATTACCHI ORDINARI · EPISODIO 26" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
