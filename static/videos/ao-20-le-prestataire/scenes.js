/* Ordinary Attacks, episode 20: your weakest link is at your supplier.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Target 2013 (HVAC contractor credentials, ~40M cards, Krebs);
 * Salesloft Drift 2025 (integration OAuth tokens stolen at vendor, CRM exports, GTIG).
 */
"use strict";

const STR = {
  en: {
    kScene: "A CONNECTOR, TWO YEARS OLD", hScene: "One click on “Allow”.",
    consentT: "ChatWidget wants to access", consent: ["Read and export all records", "Access support tickets", "Offline access (no expiry)"], allow: "Allow",
    vendor: "AT THE VENDOR", stolen: "access key stolen", yours: "YOUR SIDE", valid: "key valid · no alarm",
    exportL: "02:14 export tickets · 48,210", found: "ticket #8812: “here's the admin password: …”",
    kCases: "IT HAPPENED", hCases: "The door was the supplier's.",
    c1y: "2013, A RETAIL CHAIN", c1n: "~40 M", c1s: "cards stolen. The way in: the login of a refrigeration contractor",
    c2y: "2025, A CHAT TOOL'S VENDOR", c2n: "many", c2s: "companies' customer databases opened at once with keys stolen from one integration",
    kMech: "THEIR KEYS", hMech: "A stolen key works just as well.",
    you: "YOU", sups: ["refrigeration", "chat widget", "payroll", "IT support"],
    q1: "opens what?", q2: "until when?", q3: "who'd notice at night?", fewer: "fewer doors per key",
    gKick: "WHAT TO DO", gHead: "Know who holds your keys.",
    g1: "Never paste a password or a key into a ticket or a chat, even with support.", g2: "A list of suppliers and connected apps. Minimum rights. An end date.", g3: "Alert on unusual exports. Rotate integration tokens. Remove unused ones.",
    take: "Your security includes every key you've handed out. Know who holds them.",
    mission: "Case files 36, 41 and 13",
  },
  fr: {
    kScene: "UN CONNECTEUR, DEUX ANS", hScene: "Un clic sur « Autoriser ».",
    consentT: "ChatWidget veut accéder à", consent: ["Lire et exporter toutes les fiches", "Accéder aux tickets du support", "Accès hors ligne (sans expiration)"], allow: "Autoriser",
    vendor: "CHEZ L'ÉDITEUR", stolen: "clé d'accès volée", yours: "CHEZ VOUS", valid: "clé valide · aucune alarme",
    exportL: "02:14 export tickets · 48 210", found: "ticket n°8812 : « voici le mot de passe admin : … »",
    kCases: "C'EST ARRIVÉ", hCases: "La porte était celle du prestataire.",
    c1y: "2013, UNE CHAÎNE DE MAGASINS", c1n: "~40 M", c1s: "cartes volées. L'entrée : l'accès d'un prestataire de réfrigération",
    c2y: "2025, L'ÉDITEUR D'UN OUTIL DE CHAT", c2n: "en série", c2s: "les bases clients de nombreuses entreprises ouvertes d'un coup avec des clés volées sur une seule intégration",
    kMech: "LEURS CLÉS", hMech: "Une clé volée marche aussi bien.",
    you: "VOUS", sups: ["frigoriste", "module de chat", "paie", "infogérance"],
    q1: "ouvre quoi ?", q2: "jusqu'à quand ?", q3: "qui verrait, la nuit ?", fewer: "moins de portes par clé",
    gKick: "CE QU'ON FAIT", gHead: "Savoir qui a vos clés.",
    g1: "Jamais de mot de passe ni de clé dans un ticket ou un chat, même avec le support.", g2: "La liste des prestataires et applis branchés. Droits minimaux. Une date de fin.", g3: "Alerter sur les exports inhabituels. Renouveler les jetons. Supprimer les inutiles.",
    take: "Votre sécurité inclut chaque clé que vous avez confiée. Sachez qui les détient.",
    mission: "Dossiers 36, 41 et 13",
  },
  it: {
    kScene: "UN CONNETTORE, DUE ANNI FA", hScene: "Un clic su “Consenti”.",
    consentT: "ChatWidget vuole accedere a", consent: ["Leggere ed esportare tutte le schede", "Accedere ai ticket dell'assistenza", "Accesso offline (senza scadenza)"], allow: "Consenti",
    vendor: "DAL FORNITORE", stolen: "chiave d'accesso rubata", yours: "DA VOI", valid: "chiave valida · nessun allarme",
    exportL: "02:14 export ticket · 48.210", found: "ticket n. 8812: “ecco la password admin: …”",
    kCases: "È SUCCESSO", hCases: "La porta era quella del fornitore.",
    c1y: "2013, UNA CATENA DI NEGOZI", c1n: "~40 M", c1s: "carte rubate. L'ingresso: l'accesso di un fornitore di refrigerazione",
    c2y: "2025, IL FORNITORE DI UNA CHAT", c2n: "in serie", c2s: "database clienti di molte aziende aperti in un colpo con chiavi rubate su una sola integrazione",
    kMech: "LE LORO CHIAVI", hMech: "Una chiave rubata funziona uguale.",
    you: "TU", sups: ["frigorista", "widget di chat", "paghe", "assistenza IT"],
    q1: "apre cosa?", q2: "fino a quando?", q3: "chi se ne accorge di notte?", fewer: "meno porte per chiave",
    gKick: "COSA FARE", gHead: "Sapere chi ha le tue chiavi.",
    g1: "Mai una password o una chiave in un ticket o in chat, nemmeno con l'assistenza.", g2: "Elenco dei fornitori e delle app collegate. Permessi minimi. Una data di fine.", g3: "Allarmi sugli export insoliti. Rinnovare i token. Togliere quelli inutili.",
    take: "La tua sicurezza include ogni chiave che hai consegnato. Sappi chi le tiene.",
    mission: "Case files 36, 41 and 13",
  },
};

/* 1. Consent screen; theft at the vendor; night export. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const kc = seg(t, a0 + 0.5, a0 + 1.1) * (1 - 0.6 * seg(t, a1, a1 + 0.5));
  panel(80, 180, 460, 300, { r: 14, fill: "#F2F4F8", stroke: C.line, lw: 1, alpha: kc });
  text(S.consentT, 104, 220, { size: 18, weight: 800, font: SORA, color: "#0B111C", alpha: kc });
  S.consent.forEach((s, i) => text("☑ " + s, 104, 266 + i * 40, { size: 16, weight: 600, font: INTER, color: i === 2 ? "#C2183A" : "#3A4256", alpha: kc }));
  panel(104, 410, 150, 44, { r: 8, fill: "#2B6BE0", stroke: "#2B6BE0", lw: 1, alpha: kc });
  text(S.allow, 179, 439, { size: 17, weight: 700, font: INTER, color: "#FFFFFF", align: "center", alpha: kc });
  const k1 = seg(t, a1, a1 + 0.5);
  panel(580, 180, 300, 130, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 1.5, alpha: k1 });
  text(S.vendor, 600, 214, { size: 13, weight: 700, font: MONO, color: C.faint, spacing: "1px", alpha: k1 });
  text("🔑 " + S.stolen, 600, 264, { size: 19, weight: 800, font: SORA, color: C.accent, alpha: k1 });
  const k1b = seg(t, a1 + 2, a1 + 2.5);
  panel(900, 180, 300, 130, { r: 12, fill: C.panel, stroke: C.line, lw: 1.2, alpha: k1b });
  text(S.yours, 920, 214, { size: 13, weight: 700, font: MONO, color: C.faint, spacing: "1px", alpha: k1b });
  text(S.valid, 920, 264, { size: 17, weight: 700, font: INTER, color: C.good, alpha: k1b });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(580, 340, 620, 140, { r: 12, fill: "#0B111C", stroke: C.accent, lw: 1.5, alpha: k2 });
  text(S.exportL, 604, 380, { size: 18, weight: 700, font: MONO, color: C.accent, alpha: k2 });
  para(S.found, 604, 420, 570, { size: 16, lh: 22, font: MONO, color: C.warn, alpha: seg(t, a2 + 2.5, a2 + 3) });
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
    text(num, x + 28, 330 + dy, { size: 60, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Hub: you in the middle, suppliers around with keys; three questions. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0, a0 + 0.5);
  const cx = 360, cy = 380;
  const pos = [[cx - 240, cy - 150], [cx + 240, cy - 150], [cx - 240, cy + 150], [cx + 240, cy + 150]];
  S.sups.forEach((s, i) => {
    const k = seg(t, a0 + 0.8 + i * 0.5, a0 + 1.3 + i * 0.5), [x, y] = pos[i], robbed = i === 1 && t > a0 + 4;
    line([[cx, cy], [x, y]], robbed ? C.accent : C.line, robbed ? 3 : 1.5, k);
  });
  dot(cx, cy, 58, C.panel2, k0);
  text(S.you, cx, cy + 8, { size: 22, weight: 800, font: SORA, color: C.ink, align: "center", alpha: k0 });
  S.sups.forEach((s, i) => {
    const k = seg(t, a0 + 0.8 + i * 0.5, a0 + 1.3 + i * 0.5), [x, y] = pos[i];
    const robbed = i === 1 && t > a0 + 4;
    panel(x - 105, y - 30, 210, 60, { r: 12, fill: robbed ? "#1A0B10" : C.panel, stroke: robbed ? C.accent : C.accent2, lw: 1.5, alpha: k });
    text("🔑 " + s, x, y + 7, { size: 17, weight: 700, font: INTER, color: robbed ? C.accent : C.ink, align: "center", alpha: k });
  });
  [S.q1, S.q2, S.q3].forEach((q, i) => {
    const k = seg(t, a1 + 0.6 + i * 1.3, a1 + 1.1 + i * 1.3);
    panel(820, 220 + i * 84, 380, 66, { r: 12, fill: C.panel, stroke: C.warn, lw: 1.5, alpha: k });
    text(q, 844, 261 + i * 84, { size: 21, weight: 800, font: SORA, color: C.warn, alpha: k });
  });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(820, 480, 380, 66, { r: 12, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: k2 });
  text(S.fewer, 844, 521, { size: 19, weight: 800, font: SORA, color: C.good, alpha: k2 });
}

aoCreate({
  episode: 20,
  title: { en: "Ordinary Attacks · 20: your weakest link is at your supplier", fr: "Attaques ordinaires · 20 : votre maillon faible est chez votre prestataire", it: "Attacchi ordinari · 20: il tuo anello debole è dal fornitore" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 20", fr: "ATTAQUES ORDINAIRES · ÉPISODE 20", it: "ATTACCHI ORDINARI · EPISODIO 20" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
