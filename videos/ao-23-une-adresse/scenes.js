/* Ordinary Attacks, episode 23: one address per site.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Cultura Sept 2024 (~1.5 M customers), FFT Jan 2026 (~1.2 M licensees).
 */
"use strict";

const STR = {
  en: {
    kScene: "AN EMAIL, THIS MORNING", hScene: "Look at the “To” line.",
    from: "From: Tennis Federation <licence@fft-renew.example>", to: "To:", toAddr: "tennis.k3@alias.example", subj: "Your licence expires: renew now (€3)",
    body: "Dear member of TC Les Pins, …", v1: "not them", v2: "their file leaked",
    kCases: "IT HAPPENED", hCases: "The phishing comes months later.",
    c1y: "2024 · A FRENCH RETAILER", c1n: "~1.5 M", c1s: "customers' names, emails, phones and addresses stolen",
    c2y: "2026 · FRENCH TENNIS FEDERATION", c2n: "~1.2 M", c2s: "members' contact details. Months later, targeted phishing emails",
    kMech: "ONE PER SITE", hMech: "The leak tells you its name.",
    sites: ["shop", "tennis", "bank", "travel"], inbox: "your usual inbox", off: "switched off",
    gKick: "WHAT TO DO", gHead: "Check the “To” line.",
    g1: "Use an alias service from your next sign-up. Check which address an email was sent to.", g2: "Never ask for a payment by email after a leak. Tell customers quickly what got out.", g3: "One address per supplier and tool. Strict email authentication for your domain.",
    take: "One address per site: the leak tells you its name, and you close it in one click.",
    mission: "Season 10 · 6. The family's accounts",
  },
  fr: {
    kScene: "UN MAIL, CE MATIN", hScene: "Regardez la ligne « À ».",
    from: "De : Fédération de tennis <licence@fft-renouvellement.example>", to: "À :", toAddr: "tennis.k3@alias.example", subj: "Votre licence expire : renouvelez (3 €)",
    body: "Cher licencié du TC Les Pins, …", v1: "ce n'est pas eux", v2: "leur fichier a fuité",
    kCases: "C'EST ARRIVÉ", hCases: "Le hameçonnage arrive des mois après.",
    c1y: "2024 · UNE ENSEIGNE FRANÇAISE", c1n: "~1,5 M", c1s: "clients : noms, e-mails, téléphones et adresses volés",
    c2y: "2026 · FÉDÉRATION FRANÇAISE DE TENNIS", c2n: "~1,2 M", c2s: "licenciés. Des mois plus tard, des mails piégés ciblés",
    kMech: "UNE PAR SITE", hMech: "La fuite vous dit son nom.",
    sites: ["boutique", "tennis", "banque", "voyage"], inbox: "votre boîte habituelle", off: "coupé",
    gKick: "CE QU'ON FAIT", gHead: "Regarder la ligne « À ».",
    g1: "Un service d'alias dès la prochaine inscription. Regarder à quelle adresse le mail est arrivé.", g2: "Jamais de paiement demandé par mail après une fuite. Dire vite aux clients ce qui est sorti.", g3: "Une adresse par fournisseur et par outil. Authentification stricte des mails du domaine.",
    take: "Une adresse par site : la fuite vous dit son nom, et vous la fermez d'un clic.",
    mission: "Saison 10 · 6. Les comptes de la famille",
  },
  it: {
    kScene: "UNA MAIL, STAMATTINA", hScene: "Guarda la riga “A”.",
    from: "Da: Federazione tennis <licenza@fft-rinnovo.example>", to: "A:", toAddr: "tennis.k3@alias.example", subj: "Il tesseramento scade: rinnova (3 €)",
    body: "Gentile socio del TC Les Pins, …", v1: "non sono loro", v2: "il loro archivio è uscito",
    kCases: "È SUCCESSO", hCases: "Il phishing arriva mesi dopo.",
    c1y: "2024 · UNA CATENA FRANCESE", c1n: "~1,5 M", c1s: "clienti: nomi, e-mail, telefoni e indirizzi rubati",
    c2y: "2026 · FEDERAZIONE FRANCESE DI TENNIS", c2n: "~1,2 M", c2s: "tesserati. Mesi dopo, mail truffa mirate",
    kMech: "UNO PER SITO", hMech: "La fuga ti dice il suo nome.",
    sites: ["negozio", "tennis", "banca", "viaggi"], inbox: "la tua casella solita", off: "spento",
    gKick: "COSA FARE", gHead: "Guarda la riga “A”.",
    g1: "Un servizio di alias dalla prossima iscrizione. Guarda a quale indirizzo è arrivata la mail.", g2: "Mai chiedere pagamenti per mail dopo una fuga. Dire subito ai clienti cosa è uscito.", g3: "Un indirizzo per fornitore e strumento. Autenticazione rigorosa delle mail del dominio.",
    take: "Un indirizzo per sito: la fuga ti dice il suo nome, e la chiudi con un clic.",
    mission: "Season 10 · 6. The family's accounts",
  },
};

/* 1. The email, the To line circled, two verdicts. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  panel(80, 180, 760, 330, { r: 14, fill: "#F2F4F8", stroke: C.line, lw: 1, alpha: k0 });
  text(S.from, 104, 218, { size: 16, weight: 600, font: INTER, color: "#3A4256", alpha: k0 });
  text(S.to, 104, 252, { size: 16, weight: 600, font: INTER, color: "#3A4256", alpha: k0 });
  const tx = 104 + measure(S.to, 16, 600, INTER) + 10;
  text(S.toAddr, tx, 252, { size: 16, weight: 700, font: MONO, color: "#0B111C", alpha: k0 });
  text(S.subj, 104, 300, { size: 22, weight: 800, font: SORA, color: "#0B111C", alpha: k0 });
  text(S.body, 104, 350, { size: 17, weight: 500, font: INTER, color: "#3A4256", alpha: k0 });
  panel(104, 400, 220, 48, { r: 8, fill: "#2B6BE0", stroke: "#2B6BE0", lw: 1, alpha: k0 * 0.9 });
  text("3 €", 214, 431, { size: 18, weight: 800, font: INTER, color: "#FFFFFF", align: "center", alpha: k0 * 0.9 });
  const k1 = seg(t, a1 + 0.8, a1 + 1.3);
  const w = measure(S.toAddr, 16, 700, MONO) + 20;
  panel(tx - 10, 230, w, 32, { r: 16, fill: "rgba(0,0,0,0)", stroke: C.warn, lw: 3, alpha: k1 });
  const k2 = seg(t, a2 + 0.4, a2 + 0.9), k3 = seg(t, a2 + 2, a2 + 2.5);
  panel(880, 220, 320, 80, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: k2 });
  text("✗ " + S.v1, 904, 270, { size: 22, weight: 800, font: SORA, color: C.accent, alpha: k2 });
  panel(880, 330, 320, 80, { r: 12, fill: "#1E1A0B", stroke: C.warn, lw: 2, alpha: k3 });
  para("! " + S.v2, 904, 366, 290, { size: 20, lh: 24, weight: 800, font: SORA, color: C.warn, alpha: k3 });
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 330 + dy, { size: 60, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Sites → aliases → one inbox; the tennis alias leaks and is switched off. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const leak = t > a1 + 0.8, off = t > a2 + 0.8;
  const ix = 960, iy = 360;
  S.sites.forEach((s, i) => {
    const k = seg(t, a0 + 0.5 + i * 0.5, a0 + 1 + i * 0.5), y = 200 + i * 86;
    const bad = i === 1 && leak, dead = i === 1 && off;
    panel(80, y, 200, 60, { r: 10, fill: C.panel, stroke: C.line, lw: 1, alpha: k });
    text(s, 180, y + 38, { size: 19, weight: 700, font: INTER, color: C.ink, align: "center", alpha: k });
    const col = dead ? C.faint : bad ? C.accent : C.accent2;
    panel(320, y, 330, 60, { r: 10, fill: bad && !dead ? "#1A0B10" : C.panel2, stroke: col, lw: 1.5, alpha: k });
    text(s.replace(/[^a-z]/gi, "").toLowerCase().slice(0, 8) + ".k3@alias", 338, y + 38, { size: 17, weight: 700, font: MONO, color: col, alpha: k });
    line([[650, y + 30], [ix - 120, iy]], dead ? C.line : col, dead ? 1 : 2, k * (dead ? 0.3 : 1), dead ? [6, 6] : undefined);
    if (dead) pill(S.off, 668, y + 18, { color: C.good, stroke: C.good, alpha: seg(t, a2 + 0.8, a2 + 1.2) });
  });
  const kb = seg(t, a0 + 2.5, a0 + 3);
  panel(ix - 120, iy - 50, 300, 100, { r: 14, fill: C.panel, stroke: C.good, lw: 2, alpha: kb });
  text(S.inbox, ix + 30, iy + 8, { size: 18, weight: 800, font: SORA, color: C.ink, align: "center", alpha: kb });
}

aoCreate({
  episode: 23,
  title: { en: "Ordinary Attacks · 23: one address per site", fr: "Attaques ordinaires · 23 : une adresse par site", it: "Attacchi ordinari · 23: un indirizzo per ogni sito" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 23", fr: "ATTAQUES ORDINAIRES · ÉPISODE 23", it: "ATTACCHI ORDINARI · EPISODIO 23" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
