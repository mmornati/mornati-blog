/* Ordinary Attacks, episode 9: Monday, 6:12 am, the ransomware.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Colonial Pipeline, May 2021 (legacy VPN account, single password, no MFA; ≈$4.4M paid,
 * ≈$2.3M recovered by the DOJ); ANSSI / CERT-FR: 218 incidents at French local authorities in
 * 2024 (≈18 a month). The town hall is fictional (BREACH season 4).
 */
"use strict";

const STR = {
  en: {
    kScene: "MONDAY, 6:12 AM", hScene: "None of the folders open.",
    folders: ["Planning", "Canteen", "Registry", "HR", "Finance", "Schools"],
    noteK: "README.txt", noteT: "Your files are encrypted.", noteS: "€80,000 within 72 hours.",
    run: "still running:", cut: "Do we cut everything?",
    kCases: "IT HAPPENED", hCases: "From a pipeline to a town hall.",
    c1y: "FUEL PIPELINE, USA, 2021", c1n: "1 password", c1s: "on an old remote access, no second step. The pipeline stopped for days",
    c2y: "SAME CASE", c2n: "$4.4 M", c2s: "ransom paid. Investigators recovered about $2.3 M",
    c3y: "FRANCE, 2024", c3n: "218", c3s: "cyber incidents at local authorities, about 18 a month",
    kMech: "THE WEEKS BEFORE", hMech: "Encryption is the last step.",
    steps: [["WEEK −4", "forgotten access"], ["WEEK −3", "quiet exploring"], ["WEEK −1", "goes for backups"], ["SUN, 2 AM", "encryption"], ["MON, 6:12", "the note"]],
    b1: "A backup out of reach", b1s: "offline or immutable, tested",
    b2: "A plan written before", b2s: "on paper: who decides, who calls whom",
    gKick: "WHAT TO DO", gHead: "Unplug, don't switch off, call.",
    g1: "A note asks for money? Unplug the cable. Don't switch off. Call IT.", g2: "A backup out of reach. A crisis plan on paper.", g3: "Close old remote access. Second step everywhere.",
    take: "Ransomware is the last step. Everything before it can be seen.",
    mission: "Season 4: the town hall  ·  Case file 39: five in the morning",
  },
  fr: {
    kScene: "LUNDI, 6 H 12", hScene: "Aucun dossier ne s'ouvre.",
    folders: ["Urbanisme", "Cantine", "État civil", "RH", "Finances", "Écoles"],
    noteK: "LISEZ-MOI.txt", noteT: "Vos fichiers sont chiffrés.", noteS: "80 000 € sous 72 heures.",
    run: "tourne encore :", cut: "Est-ce qu'on coupe tout ?",
    kCases: "C'EST ARRIVÉ", hCases: "D'un oléoduc à une mairie.",
    c1y: "OLÉODUC, ÉTATS-UNIS, 2021", c1n: "1 mot de passe", c1s: "sur un vieil accès à distance, sans deuxième étape. L'oléoduc arrêté plusieurs jours",
    c2y: "MÊME AFFAIRE", c2n: "4,4 M$", c2s: "de rançon payée. Les enquêteurs ont récupéré environ 2,3 M$",
    c3y: "FRANCE, 2024", c3n: "218", c3s: "incidents cyber dans des collectivités, environ 18 par mois",
    kMech: "LES SEMAINES D'AVANT", hMech: "Le chiffrement est la dernière étape.",
    steps: [["SEMAINE −4", "accès oublié"], ["SEMAINE −3", "exploration discrète"], ["SEMAINE −1", "vise les sauvegardes"], ["DIM., 2 H", "chiffrement"], ["LUN., 6 H 12", "la note"]],
    b1: "Une sauvegarde hors d'atteinte", b1s: "déconnectée ou immuable, testée",
    b2: "Un plan écrit avant", b2s: "sur papier : qui décide, qui appelle qui",
    gKick: "CE QU'ON FAIT", gHead: "Débrancher, ne pas éteindre, appeler.",
    g1: "Une note demande de l'argent ? Câble débranché. On n'éteint pas. On appelle.", g2: "Une sauvegarde hors d'atteinte. Un plan de crise sur papier.", g3: "Fermer les vieux accès. Deuxième étape partout.",
    take: "Le rançongiciel est la dernière étape. Tout ce qui vient avant peut se voir.",
    mission: "Saison 4 : la mairie  ·  Dossier 39 : cinq heures du matin",
  },
  it: {
    kScene: "LUNEDÌ, 6:12", hScene: "Nessuna cartella si apre.",
    folders: ["Urbanistica", "Mensa", "Anagrafe", "Personale", "Finanze", "Scuole"],
    noteK: "LEGGIMI.txt", noteT: "I tuoi file sono cifrati.", noteS: "80.000 € entro 72 ore.",
    run: "gira ancora:", cut: "Stacchiamo tutto?",
    kCases: "È SUCCESSO", hCases: "Da un oleodotto a un municipio.",
    c1y: "OLEODOTTO, USA, 2021", c1n: "1 password", c1s: "su un vecchio accesso remoto, senza secondo passaggio. L'oleodotto fermo per giorni",
    c2y: "STESSO CASO", c2n: "4,4 M$", c2s: "di riscatto pagato. Gli investigatori ne hanno recuperati circa 2,3 M",
    c3y: "FRANCIA, 2024", c3n: "218", c3s: "incidenti cyber negli enti locali, circa 18 al mese",
    kMech: "LE SETTIMANE PRIMA", hMech: "La cifratura è l'ultimo passo.",
    steps: [["SETTIMANA −4", "accesso dimenticato"], ["SETTIMANA −3", "esplora in silenzio"], ["SETTIMANA −1", "punta ai backup"], ["DOM, 2:00", "cifratura"], ["LUN, 6:12", "il messaggio"]],
    b1: "Un backup fuori portata", b1s: "scollegato o immutabile, provato",
    b2: "Un piano scritto prima", b2s: "su carta: chi decide, chi chiama chi",
    gKick: "COSA FARE", gHead: "Staccare, non spegnere, chiamare.",
    g1: "Un messaggio chiede soldi? Stacca il cavo. Non spegnere. Chiama.", g2: "Un backup fuori portata. Un piano di crisi su carta.", g3: "Chiudere i vecchi accessi. Secondo passaggio ovunque.",
    take: "Il ransomware è l'ultimo passo. Tutto quello che viene prima si può vedere.",
    mission: "Season 4: the town hall  ·  Case file 39: five in the morning",
  },
};

/* 1. Locked folders, the note, something still running, the question. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const L = atEnd(cues, 0, a0 + 6) - a0;
  S.folders.forEach((f, i) => {
    const x = 80 + (i % 3) * 190, y = 190 + Math.floor(i / 3) * 100;
    const k = seg(t, a0 + 0.2 + i * 0.12, a0 + 0.6 + i * 0.12);
    const kl = seg(t, a0 + L * 0.6 + i * 0.25, a0 + L * 0.6 + i * 0.25 + 0.3);
    panel(x, y, 170, 80, { r: 12, fill: C.panel, stroke: kl > 0.5 ? C.accent : C.line, lw: 1.5, alpha: k });
    text(f, x + 18, y + 36, { size: 17, weight: 700, font: SORA, color: C.ink, alpha: k });
    text(kl > 0.5 ? ".locked" : "", x + 18, y + 62, { size: 13, font: MONO, color: C.accent, alpha: kl });
  });
  const kn = seg(t, a1, a1 + 0.6);
  if (kn > 0) {
    panel(680, 190, 520, 180, { r: 14, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: kn });
    text(S.noteK, 704, 222, { size: 13, weight: 700, font: MONO, color: C.accent, alpha: kn });
    text(S.noteT, 704, 274, { size: 26, weight: 800, font: SORA, color: C.ink, alpha: kn });
    text(S.noteS, 704, 322, { size: 22, weight: 700, font: SORA, color: C.accent, alpha: kn });
  }
  const kr = seg(t, a1 + 3, a1 + 3.5);
  if (kr > 0) {
    const pct = Math.min(99, Math.floor(34 + (t - a1 - 3) * 3));
    const blink = Math.floor(t * 2) % 2 === 0 ? 1 : 0.4;
    text(S.run, 80, 430, { size: 15, font: MONO, color: C.faint, alpha: kr });
    text("crypt.exe  \\\\nas01\\backups  " + pct + "%", 80 + measure(S.run, 15, 400, MONO) + 14, 430, { size: 15, weight: 700, font: MONO, color: C.accent, alpha: kr * blink });
  }
  const kq = seg(t, a2, a2 + 0.6);
  text(S.cut, 80, 510, { size: 34, weight: 800, font: SORA, color: C.warn, alpha: kq });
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
    text(num, x + 24, 316 + dy, { size: num.length > 8 ? 40 : 56, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 24, 370 + dy, 300, { size: 18, lh: 25, color: C.soft, alpha: k });
  });
}

/* 3. The timeline of the weeks before, then what decides Monday. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 7), a2 = at(cues, 2, 11);
  const L = atEnd(cues, 0, a0 + 7) - a0;
  const starts = [a0 + L * 0.3, a0 + L * 0.55, a0 + L * 0.8, a1 + 0.3, a1 + 1.6];
  const kl = seg(t, a0, a0 + 0.8);
  line([[100, 280], [100 + 1080 * outCubic(kl), 280]], C.line, 2, kl);
  S.steps.forEach(([when, what], i) => {
    const x = 130 + i * 255;
    const k = seg(t, starts[i], starts[i] + 0.5);
    const col = i >= 3 ? C.accent : C.warn;
    dot(x, 280, 10, col, k);
    text(when, x, 246, { size: 12, weight: 700, font: MONO, color: C.faint, align: "center", alpha: k });
    text(what, x, 320, { size: 17, weight: 700, font: SORA, color: i >= 3 ? C.accent : C.ink, align: "center", alpha: k });
  });
  const k2 = seg(t, a2, a2 + 0.6);
  if (k2 > 0) {
    [[S.b1, S.b1s], [S.b2, S.b2s]].forEach(([h, s], i) => {
      const k = seg(t, a2 + i * 1.6, a2 + i * 1.6 + 0.6);
      const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
      panel(x, 400 + dy, 550, 150, { r: 14, fill: C.panel, stroke: C.good, lw: 1.5, alpha: k });
      check(x + 40, 462 + dy, 16, C.good, k, k);
      text(h, x + 76, 470 + dy, { size: 24, weight: 800, font: SORA, color: C.ink, alpha: k });
      text(s, x + 76, 508 + dy, { size: 16, font: INTER, color: C.soft, alpha: k });
    });
  }
}

aoCreate({
  episode: 9,
  title: { en: "Ordinary Attacks · 9: Monday, 6:12 am, the ransomware", fr: "Attaques ordinaires · 9 : lundi, 6 h 12, le rançongiciel", it: "Attacchi ordinari · 9: lunedì, 6:12, il ransomware" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 9", fr: "ATTAQUES ORDINAIRES · ÉPISODE 9", it: "ATTACCHI ORDINARI · EPISODIO 9" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
