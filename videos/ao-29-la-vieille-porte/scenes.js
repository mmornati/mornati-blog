/* Ordinary Attacks, episode 29: the old door nobody closed (forgotten API, guessable link).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: First American 2019 (~885 M documents, KrebsOnSecurity; SEC 2021);
 * Optus 2022 (ACMA alleges > 9.5 M customers, forgotten API domain; contested).
 */
"use strict";

const STR = {
  en: {
    kScene: "A LINK IN YOUR INBOX", hScene: "Change one digit.",
    url: "docs.example/file?id=", mine: "Your file", other: "Someone else's file", rows: ["Name", "Address", "Bank details"],
    noHack: "no password · no hacking", open: "a door nobody locked",
    kCases: "REAL DOORS", hCases: "Big companies, simple doors.",
    c1y: "2019 · US TITLE INSURER", c1n: "~885 M", c1s: "documents, each one number away from the next",
    c2y: "2022 · AUSTRALIAN OPERATOR", c2n: "9.5 M+", c2s: "customers' data, through a forgotten interface (alleged by the regulator)",
    kMech: "TWO DOORS", hMech: "Who is asking?",
    d1: "A guessable link", d1s: "shows the file without checking whose it is", d2: "An old entrance", d2s: "test address, old interface, nobody watching",
    check: "for every request: is this person allowed?",
    gKick: "WHAT TO DO", gHead: "Check every door, every time.",
    g1: "Someone else's data? Don't explore. Stop, take note, report it to the company.", g2: "A list of every exposed address and interface, with an owner. Close what nobody uses.", g3: "Check rights on every request, unguessable identifiers, test the old doors too.",
    take: "A door nobody watches is still a door. Check who's asking, every time, at every door.",
    mission: "Case file 10: one number away",
  },
  fr: {
    kScene: "UN LIEN DANS VOS MAILS", hScene: "Changer un chiffre.",
    url: "docs.exemple/dossier?id=", mine: "Votre dossier", other: "Le dossier de quelqu'un d'autre", rows: ["Nom", "Adresse", "Coordonnées bancaires"],
    noHack: "pas de mot de passe · pas de piratage", open: "une porte que personne n'a fermée",
    kCases: "DE VRAIES PORTES", hCases: "De grandes entreprises, des portes simples.",
    c1y: "2019 · ASSUREUR IMMOBILIER (É.-U.)", c1n: "~885 M", c1s: "de documents, chacun à un numéro du suivant",
    c2y: "2022 · OPÉRATEUR AUSTRALIEN", c2n: "9,5 M+", c2s: "de clients exposés, via une interface oubliée (selon le régulateur)",
    kMech: "DEUX PORTES", hMech: "Qui demande ?",
    d1: "Un lien qui se devine", d1s: "montre le dossier sans vérifier à qui il est", d2: "Une vieille entrée", d2s: "adresse de test, ancienne interface, personne ne regarde",
    check: "à chaque demande : cette personne a-t-elle le droit ?",
    gKick: "CE QU'ON FAIT", gHead: "Vérifier chaque porte, à chaque fois.",
    g1: "Les données de quelqu'un d'autre ? N'explorez pas. Arrêtez, notez, signalez-le à l'entreprise.", g2: "La liste des adresses et interfaces exposées, avec un responsable. Fermer ce qui ne sert plus.", g3: "Droits vérifiés à chaque demande, identifiants indevinables, tester aussi les vieilles portes.",
    take: "Une porte que personne ne surveille reste une porte. Vérifiez qui demande, à chaque fois, à chaque porte.",
    mission: "Dossier 10 : à un numéro près",
  },
  it: {
    kScene: "UN LINK NELLA POSTA", hScene: "Cambiare una cifra.",
    url: "docs.esempio/pratica?id=", mine: "La tua pratica", other: "La pratica di qualcun altro", rows: ["Nome", "Indirizzo", "Dati bancari"],
    noHack: "nessuna password · nessun attacco", open: "una porta che nessuno ha chiuso",
    kCases: "PORTE VERE", hCases: "Grandi aziende, porte semplici.",
    c1y: "2019 · ASSICURATORE IMMOBILIARE (USA)", c1n: "~885 M", c1s: "di documenti, ognuno a un numero dal successivo",
    c2y: "2022 · OPERATORE AUSTRALIANO", c2n: "9,5 M+", c2s: "di clienti esposti, tramite un'interfaccia dimenticata (secondo il regolatore)",
    kMech: "DUE PORTE", hMech: "Chi sta chiedendo?",
    d1: "Un link che si indovina", d1s: "mostra la pratica senza controllare di chi è", d2: "Un vecchio ingresso", d2s: "indirizzo di prova, vecchia interfaccia, nessuno guarda",
    check: "a ogni richiesta: questa persona ne ha il diritto?",
    gKick: "COSA FARE", gHead: "Controllare ogni porta, ogni volta.",
    g1: "Dati di qualcun altro? Non esplorare. Fermati, prendi nota, segnalalo all'azienda.", g2: "L'elenco di indirizzi e interfacce esposti, con un responsabile. Chiudere ciò che non serve.", g3: "Permessi controllati a ogni richiesta, identificativi non indovinabili, testare le vecchie porte.",
    take: "Una porta che nessuno controlla resta una porta. Controlla chi chiede, ogni volta, a ogni porta.",
    mission: "Case file 10: one number away",
  },
};

/* 1. Address bar, one digit changes, someone else's file opens. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 4.5), a2 = at(cues, 2, 9);
  const k0 = seg(t, 0.8, 1.3);
  panel(80, 180, 1120, 64, { r: 12, fill: C.panel2, stroke: C.line, lw: 1.5, alpha: k0 });
  const flip = t > a1 + 1.2;
  const base = S.url + "10481", last = flip ? "8" : "7";
  text("🔒 " + base, 104, 222, { size: 22, weight: 600, font: MONO, color: C.soft, alpha: k0 });
  const wx = 104 + measure("🔒 " + base, 22, 600, MONO);
  const kd = seg(t, a1 + 1.2, a1 + 1.6);
  if (flip) panel(wx - 3, 194, measure("8", 22, 600, MONO) + 6, 38, { r: 6, fill: "#3A0F1A", stroke: C.accent, lw: 2, alpha: kd });
  text(last, wx, 222, { size: 22, weight: 800, font: MONO, color: flip ? C.accent : C.soft, alpha: k0 });
  const kc = seg(t, 1.4, 1.9), ko = seg(t, a1 + 1.8, a1 + 2.3);
  const title = flip ? S.other : S.mine, col = flip ? C.accent : C.good;
  panel(80, 270, 620, 280, { r: 16, fill: C.panel, stroke: col, lw: 2, alpha: kc });
  text(title, 110, 316, { size: 24, weight: 800, font: SORA, color: col, alpha: flip ? ko : kc });
  S.rows.forEach((r, i) => {
    text(r, 110, 372 + i * 56, { size: 17, weight: 600, font: INTER, color: C.faint, alpha: kc });
    panel(330, 352 + i * 56, 340, 28, { r: 6, fill: flip ? "#3A1520" : "#18263A", stroke: C.line, lw: 1, alpha: kc });
  });
  const k2 = seg(t, a2 + 0.3, a2 + 0.8), k3 = seg(t, a2 + 2.5, a2 + 3);
  pill(S.noHack, 760, 300, { color: C.warn, stroke: C.warn, alpha: k2 });
  panel(760, 360, 440, 90, { r: 14, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: k3 });
  para(S.open, 786, 398, 390, { size: 22, lh: 28, weight: 800, font: SORA, color: C.accent, alpha: k3 });
}

/* 2. Real doors. */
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

function door(x, y, open, col, a) {
  panel(x, y, 120, 190, { r: 6, fill: "#0B111C", stroke: col, lw: 3, alpha: a });
  const w = 120 * (1 - 0.55 * open);
  panel(x, y, w, 190, { r: 6, fill: "#2A3346", stroke: col, lw: 2, alpha: a });
  dot(x + w - 18, y + 100, 6, col, a);
}

/* 3. Two doors, then the same check over both. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5.5), a2 = at(cues, 2, 10);
  const k1 = seg(t, a0 + 0.3, a0 + 0.8), k2 = seg(t, a1 + 0.3, a1 + 0.8);
  const shut = seg(t, a2 + 2, a2 + 3);
  door(100, 190, (0.5 + 0.5 * seg(t, a0 + 1, a0 + 2)) * (1 - shut), C.accent, k1);
  text(S.d1, 250, 240, { size: 24, weight: 800, font: SORA, color: C.ink, alpha: k1 });
  para(S.d1s, 250, 276, 330, { size: 18, lh: 24, color: C.soft, alpha: k1 });
  door(660, 190, (0.5 + 0.5 * seg(t, a1 + 1, a1 + 2)) * (1 - shut), C.warn, k2);
  text(S.d2, 810, 240, { size: 24, weight: 800, font: SORA, color: C.ink, alpha: k2 });
  para(S.d2s, 810, 276, 360, { size: 18, lh: 24, color: C.soft, alpha: k2 });
  const kc = seg(t, a2 + 1, a2 + 1.5);
  panel(80, 420, 1120, 76, { r: 14, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: kc });
  text("✓ " + S.check, 110, 468, { size: 24, weight: 800, font: SORA, color: C.good, alpha: kc });
}

aoCreate({
  episode: 29,
  title: { en: "Ordinary Attacks · 29: the old door nobody closed", fr: "Attaques ordinaires · 29 : la vieille porte que personne n'a fermée", it: "Attacchi ordinari · 29: la vecchia porta che nessuno ha chiuso" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 29", fr: "ATTAQUES ORDINAIRES · ÉPISODE 29", it: "ATTACCHI ORDINARI · EPISODIO 29" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
