/* Ordinary Attacks, episode 24: "it works" is not "it's safe" (vibe coding).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Moltbook (Wiz, Feb 2026); McHire / hiring chatbot portal (June-July 2025).
 */
"use strict";

const STR = {
  en: {
    kScene: "A WEEKEND PROJECT", hScene: "Sign-up, login, payments. It works.",
    app: "Club bookings", rows: ["Sign up", "Log in", "Book a court", "Pay"], works: "it works",
    dev: "BROWSER TOOLS · PAGE SOURCE", keyL: "db_key = \"public-…-key\"", query: "GET /members  (nobody logged in)", res: "200 OK · 412 members · bookings · messages",
    kCases: "IT HAPPENED", hCases: "Built fast, opened wide.",
    c1y: "2026 · AN AI-BUILT SOCIAL NETWORK", c1n: "~1.5 M", c1s: "access keys readable by anyone: the database's rules were never switched on",
    c2y: "2025 · A HIRING CHATBOT'S PORTAL", c2n: "123456", c2s: "a test admin account still open, then each application was just a number",
    kMech: "TWO TESTS", hMech: "Only one of them gets run.",
    t1: "DOES IT WORK?", t1w: "you · logged in", t1a: "do what you planned", t1r: "✓ yes",
    t2: "IS IT SAFE?", t2w: "someone else · or nobody", t2a: "ask for what isn't theirs", t2r: "✗ it answers",
    note: "The assistant aces test 1. Nobody runs test 2.",
    gKick: "WHAT TO DO", gHead: "Run the stranger's test.",
    g1: "Before going live: a second account tries to see the first one's data. Then nobody logged in.", g2: "Someone else reviews before real people sign up. Test accounts gone before launch.", g3: "Server-side checks on every request. No secrets in the page. Scan every release.",
    take: "It works is your test. It's safe is a stranger's test. Run both.",
    mission: "Season 12: the prototype · Case file 43",
  },
  fr: {
    kScene: "UN PROJET DE WEEK-END", hScene: "Inscription, connexion, paiements. Ça marche.",
    app: "Réservations du club", rows: ["S'inscrire", "Se connecter", "Réserver un terrain", "Payer"], works: "ça marche",
    dev: "OUTILS DU NAVIGATEUR · SOURCE", keyL: "db_key = \"public-…-key\"", query: "GET /membres  (personne de connecté)", res: "200 OK · 412 membres · réservations · messages",
    kCases: "C'EST ARRIVÉ", hCases: "Construit vite, ouvert en grand.",
    c1y: "2026 · UN RÉSEAU SOCIAL FAIT AVEC L'IA", c1n: "~1,5 M", c1s: "clés d'accès lisibles par n'importe qui : les règles de la base n'avaient jamais été activées",
    c2y: "2025 · LE PORTAIL D'UN CHATBOT DE RECRUTEMENT", c2n: "123456", c2s: "un compte admin de test encore ouvert, puis chaque candidature n'était qu'un numéro",
    kMech: "DEUX TESTS", hMech: "On n'en fait qu'un.",
    t1: "ÇA MARCHE ?", t1w: "vous · connecté", t1a: "faire ce qui était prévu", t1r: "✓ oui",
    t2: "C'EST SÛR ?", t2w: "quelqu'un d'autre · ou personne", t2a: "demander ce qui n'est pas à lui", t2r: "✗ ça répond",
    note: "L'assistant réussit le test 1. Personne ne fait le test 2.",
    gKick: "CE QU'ON FAIT", gHead: "Faire le test de l'inconnu.",
    g1: "Avant la mise en ligne : un 2e compte essaie de voir les données du 1er. Puis sans connexion.", g2: "Quelqu'un d'autre relit avant les vraies inscriptions. Comptes de test supprimés avant le lancement.", g3: "Droits vérifiés côté serveur à chaque requête. Aucun secret dans la page. Scan à chaque version.",
    take: "Ça marche, c'est votre test. C'est sûr, c'est le test d'un inconnu. Faites les deux.",
    mission: "Saison 12 : le prototype · Dossier 43",
  },
  it: {
    kScene: "UN PROGETTO DEL WEEKEND", hScene: "Iscrizione, accesso, pagamenti. Funziona.",
    app: "Prenotazioni del circolo", rows: ["Iscriviti", "Accedi", "Prenota un campo", "Paga"], works: "funziona",
    dev: "STRUMENTI DEL BROWSER · SORGENTE", keyL: "db_key = \"public-…-key\"", query: "GET /soci  (nessuno collegato)", res: "200 OK · 412 soci · prenotazioni · messaggi",
    kCases: "È SUCCESSO", hCases: "Costruito in fretta, aperto a tutti.",
    c1y: "2026 · UN SOCIAL FATTO CON L'IA", c1n: "~1,5 M", c1s: "chiavi d'accesso leggibili da chiunque: le regole del database non erano mai state attivate",
    c2y: "2025 · IL PORTALE DI UN CHATBOT DI ASSUNZIONI", c2n: "123456", c2s: "un account admin di prova ancora aperto, poi ogni candidatura era solo un numero",
    kMech: "DUE TEST", hMech: "Se ne fa solo uno.",
    t1: "FUNZIONA?", t1w: "tu · collegato", t1a: "fare quello che era previsto", t1r: "✓ sì",
    t2: "È SICURO?", t2w: "qualcun altro · o nessuno", t2a: "chiedere ciò che non è suo", t2r: "✗ risponde",
    note: "L'assistente supera il test 1. Nessuno fa il test 2.",
    gKick: "COSA FARE", gHead: "Fai il test dello sconosciuto.",
    g1: "Prima di andare online: un 2° account prova a vedere i dati del 1°. Poi senza accesso.", g2: "Qualcun altro rilegge prima delle iscrizioni vere. Account di prova tolti prima del lancio.", g3: "Permessi controllati sul server a ogni richiesta. Niente segreti nella pagina. Scansione a ogni rilascio.",
    take: "Funziona è il tuo test. È sicuro è il test di uno sconosciuto. Falli tutti e due.",
    mission: "Season 12: the prototype · Case file 43",
  },
};

/* 1. The app works; devtools show a key; the database answers anyone. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  panel(80, 180, 420, 340, { r: 14, fill: "#F2F4F8", stroke: C.line, lw: 1, alpha: k0 });
  text(S.app, 104, 222, { size: 20, weight: 800, font: SORA, color: "#0B111C", alpha: k0 });
  S.rows.forEach((s, i) => {
    const k = seg(t, a0 + 1 + i * 0.6, a0 + 1.4 + i * 0.6);
    panel(104, 246 + i * 58, 372, 44, { r: 8, fill: "#FFFFFF", stroke: "#C9CFDB", lw: 1, alpha: k * k0 });
    text(s, 120, 274 + i * 58, { size: 17, weight: 600, font: INTER, color: "#0B111C", alpha: k * k0 });
    text("✓", 456, 275 + i * 58, { size: 19, weight: 800, font: INTER, color: "#1B8A4B", align: "center", alpha: k * k0 });
  });
  pill(S.works, 104, 498, { color: C.good, stroke: C.good, alpha: seg(t, a0 + 3.8, a0 + 4.2) });
  const k1 = seg(t, a1 + 0.6, a1 + 1.1);
  panel(540, 180, 660, 340, { r: 14, fill: "#0B111C", stroke: C.line, lw: 1.2, alpha: k1 });
  text(S.dev, 564, 214, { size: 13, weight: 700, font: MONO, color: C.faint, spacing: "1px", alpha: k1 });
  const kk = seg(t, a1 + 2.2, a1 + 2.7);
  panel(560, 236, 620, 46, { r: 8, fill: "#1E1A0B", stroke: C.warn, lw: 1.5, alpha: kk });
  text(S.keyL, 576, 266, { size: 17, weight: 700, font: MONO, color: C.warn, alpha: kk });
  const k2 = seg(t, a2, a2 + 0.5), k3 = seg(t, a2 + 1.3, a2 + 1.8);
  text("> " + S.query, 564, 330, { size: 17, weight: 700, font: MONO, color: C.soft, alpha: k2 });
  panel(560, 352, 620, 60, { r: 8, fill: "#1A0B10", stroke: C.accent, lw: 1.5, alpha: k3 });
  text(S.res, 576, 389, { size: 17, weight: 700, font: MONO, color: C.accent, alpha: k3 });
  for (let i = 0; i < 3; i++) {
    const kr = seg(t, a2 + 2 + i * 0.4, a2 + 2.3 + i * 0.4);
    panel(560, 428 + i * 28, 620 - i * 90, 18, { r: 4, fill: C.panel2, stroke: C.panel2, lw: 1, alpha: kr });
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
    text(num, x + 28, 330 + dy, { size: 60, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Two test cards side by side. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const cards = [[S.t1, S.t1w, S.t1a, S.t1r, C.good, a0], [S.t2, S.t2w, S.t2a, S.t2r, C.accent, a1]];
  cards.forEach(([h, w, a, r, col, st], i) => {
    const k = seg(t, st + 0.2, st + 0.7), kr = seg(t, st + 2, st + 2.5);
    const x = 80 + i * 570;
    panel(x, 190, 550, 260, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(h, x + 28, 236, { size: 24, weight: 800, font: SORA, color: col, alpha: k });
    text(w, x + 28, 290, { size: 19, weight: 700, font: MONO, color: C.ink, alpha: k });
    text(a, x + 28, 330, { size: 19, weight: 500, font: INTER, color: C.soft, alpha: k });
    text(r, x + 28, 410, { size: 30, weight: 800, font: SORA, color: col, alpha: kr });
  });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(80, 480, 1120, 64, { r: 12, fill: "#1E1A0B", stroke: C.warn, lw: 1.5, alpha: k2 });
  text(S.note, 640, 521, { size: 22, weight: 800, font: SORA, color: C.warn, align: "center", alpha: k2 });
}

aoCreate({
  episode: 24,
  title: { en: "Ordinary Attacks · 24: “it works” is not “it's safe”", fr: "Attaques ordinaires · 24 : « ça marche » n'est pas « c'est sûr »", it: "Attacchi ordinari · 24: “funziona” non è “è sicuro”" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 24", fr: "ATTAQUES ORDINAIRES · ÉPISODE 24", it: "ATTACCHI ORDINARI · EPISODIO 24" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
