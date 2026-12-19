/* Ordinary Attacks, episode 34: the new colleague who doesn't exist.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: KnowBe4 fake IT worker (July 2024); FBI PSA I-012325 (January 2025).
 */
"use strict";

const STR = {
  en: {
    kScene: "THE HIRE", hScene: "A perfect remote candidate.",
    steps: ["CV", "video interview", "references", "laptop shipped"], ok: "✓", addr: "address changed at the last minute",
    ghost: "nobody behind the face",
    kCases: "TWO STORIES", hCases: "Hired, then found out.",
    c1y: "2024 · A SECURITY COMPANY", c1n: "minutes", c1s: "after the laptop was switched on, it tried to load malicious software. Its tools stopped it.",
    c2y: "2025 · FBI WARNING", c2n: "ransom", c2s: "fake remote employees, once found out, demanded payment for stolen data and code",
    kMech: "THE GAPS", hMech: "Checks done from a distance.",
    checks: ["identity document", "video call", "phone call"], fakes: ["borrowed identity", "retouched photo", "stand-in"],
    signs: ["camera always off", "delivery address elsewhere", "remote access tools on day one"],
    gKick: "WHAT TO DO", gHead: "Kindly, but properly.",
    g1: "A colleague who never shows their face and asks for access they don't need? Tell your manager.", g2: "Check identity properly. Ship the laptop only to the verified address.", g3: "Minimum access at first. No remote access tools. Alerts on unexpected locations.",
    take: "Hiring is also a door. Check who's behind it, kindly but properly.",
    mission: "Case file 44: the first day",
  },
  fr: {
    kScene: "L'EMBAUCHE", hScene: "Un candidat parfait, à distance.",
    steps: ["CV", "entretien vidéo", "références", "portable envoyé"], ok: "✓", addr: "adresse changée au dernier moment",
    ghost: "personne derrière le visage",
    kCases: "DEUX HISTOIRES", hCases: "Embauché, puis démasqué.",
    c1y: "2024 · UNE ENTREPRISE DE SÉCURITÉ", c1n: "minutes", c1s: "après l'allumage, le portable a tenté de charger un logiciel malveillant. Ses outils l'ont arrêté.",
    c2y: "2025 · ALERTE DU FBI", c2n: "rançon", c2s: "de faux employés à distance, une fois démasqués, exigeaient un paiement pour les données et le code volés",
    kMech: "LES FAILLES", hMech: "Des vérifications faites de loin.",
    checks: ["pièce d'identité", "appel vidéo", "appel téléphonique"], fakes: ["identité empruntée", "photo retouchée", "remplaçant"],
    signs: ["caméra toujours coupée", "livraison à une autre adresse", "prise de main dès le 1er jour"],
    gKick: "CE QU'ON FAIT", gHead: "Aimablement, mais vraiment.",
    g1: "Un collègue qui ne montre jamais son visage et demande des accès inutiles ? Parlez-en à votre responsable.", g2: "Vérifier vraiment l'identité. N'envoyer le portable qu'à l'adresse vérifiée.", g3: "Accès minimum au début. Pas d'outils de prise de main. Alertes sur les connexions inattendues.",
    take: "Embaucher, c'est aussi ouvrir une porte. Vérifiez qui est derrière, aimablement mais vraiment.",
    mission: "Dossier 44 : le premier jour",
  },
  it: {
    kScene: "L'ASSUNZIONE", hScene: "Un candidato perfetto, da remoto.",
    steps: ["curriculum", "colloquio video", "referenze", "portatile spedito"], ok: "✓", addr: "indirizzo cambiato all'ultimo momento",
    ghost: "nessuno dietro il volto",
    kCases: "DUE STORIE", hCases: "Assunto, poi scoperto.",
    c1y: "2024 · UN'AZIENDA DI SICUREZZA", c1n: "minuti", c1s: "dopo l'accensione, il portatile ha tentato di caricare un software malevolo. I suoi strumenti l'hanno fermato.",
    c2y: "2025 · ALLERTA DELL'FBI", c2n: "riscatto", c2s: "falsi dipendenti da remoto, una volta scoperti, chiedevano un pagamento per i dati e il codice rubati",
    kMech: "LE FALLE", hMech: "Verifiche fatte da lontano.",
    checks: ["documento d'identità", "videochiamata", "telefonata"], fakes: ["identità presa in prestito", "foto ritoccata", "sostituto"],
    signs: ["telecamera sempre spenta", "consegna a un altro indirizzo", "controllo remoto dal 1° giorno"],
    gKick: "COSA FARE", gHead: "Con gentilezza, ma davvero.",
    g1: "Un collega che non mostra mai il volto e chiede accessi inutili? Parlane con il tuo responsabile.", g2: "Verificare davvero l'identità. Spedire il portatile solo all'indirizzo verificato.", g3: "Accessi minimi all'inizio. Niente controllo remoto. Allarmi sulle connessioni inattese.",
    take: "Assumere è anche aprire una porta. Verifica chi c'è dietro, con gentilezza ma davvero.",
    mission: "Case file 44: the first day",
  },
};

/* 1. Hiring steps tick green; the profile card turns out empty. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, 0.6, 1.1);
  // profile card
  panel(80, 200, 340, 330, { r: 16, fill: C.panel, stroke: t > a2 + 0.5 ? C.accent : C.line, lw: 2, alpha: k0 });
  const kg = seg(t, a2 + 0.5, a2 + 1.5);
  dot(250, 300, 56, C.accent2, k0 * (1 - kg));
  dot(250, 300, 56, C.panel2, k0 * kg);
  text("?", 250, 318, { size: 54, weight: 800, font: SORA, color: C.accent, align: "center", alpha: kg });
  panel(150, 380, 200, 14, { r: 7, fill: C.line, alpha: k0 * (1 - kg * 0.6) });
  panel(170, 408, 160, 12, { r: 6, fill: C.line, alpha: k0 * (1 - kg * 0.6) });
  text(S.ghost, 250, 480, { size: 18, weight: 800, font: SORA, color: C.accent, align: "center", alpha: kg });
  // steps
  S.steps.forEach((s, i) => {
    const k = seg(t, 1 + i * 0.9, 1.5 + i * 0.9);
    const y = 210 + i * 80;
    const last = i === 3;
    const col = last && t > a1 + 0.5 ? C.warn : C.good;
    panel(500, y, 420, 60, { r: 12, fill: C.panel2, stroke: col, lw: 1.5, alpha: k });
    text(s, 524, y + 38, { size: 19, weight: 700, font: INTER, color: C.ink, alpha: k });
    text(S.ok, 890, y + 38, { size: 20, weight: 800, font: INTER, color: C.good, align: "center", alpha: k });
  });
  text("⚠ " + S.addr, 500, 545, { size: 17, weight: 700, font: MONO, color: C.warn, alpha: seg(t, a1 + 0.8, a1 + 1.3) });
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
    text(num, x + 28, 326 + dy, { size: 46, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Three remote checks, each with its fake; then the tell-tale signs. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  S.checks.forEach((c, i) => {
    const x = 80 + i * 380;
    const k = seg(t, a0 + 0.4 + i * 0.5, a0 + 0.9 + i * 0.5);
    panel(x, 190, 350, 64, { r: 12, fill: C.panel2, stroke: C.accent2, lw: 1.5, alpha: k });
    text(c, x + 175, 230, { size: 19, weight: 800, font: SORA, color: C.accent2, align: "center", alpha: k });
    const kf = seg(t, a1 + 0.4 + i * 0.7, a1 + 0.9 + i * 0.7);
    text("↓", x + 175, 290, { size: 24, weight: 800, font: INTER, color: C.faint, align: "center", alpha: kf });
    panel(x, 310, 350, 56, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 1.5, alpha: kf });
    text(S.fakes[i], x + 175, 345, { size: 18, weight: 700, font: INTER, color: C.accent, align: "center", alpha: kf });
  });
  S.signs.forEach((s, i) => {
    const k = seg(t, a2 + 0.5 + i * 0.8, a2 + 1 + i * 0.8);
    pill("⚠ " + s, 80 + i * 380, 420, { size: 15, color: C.warn, stroke: C.warn, alpha: k });
  });
}

aoCreate({
  episode: 34,
  title: { en: "Ordinary Attacks · 34: the new colleague who doesn't exist", fr: "Attaques ordinaires · 34 : le nouveau collègue qui n'existe pas", it: "Attacchi ordinari · 34: il nuovo collega che non esiste" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 34", fr: "ATTAQUES ORDINAIRES · ÉPISODE 34", it: "ATTACCHI ORDINARI · EPISODIO 34" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
