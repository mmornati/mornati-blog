/* Ordinary Attacks, episode 25: the open cupboard in the cloud.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Capital One 2019 (statement, July 2019); OCC civil money penalty, Aug 2020.
 */
"use strict";

const STR = {
  en: {
    kScene: "A BANK, IN THE CLOUD", hScene: "The filter had a key.",
    net: "internet", waf: "FILTER", wafSub: "stops bad requests", ask: "“fetch this internal address”", key: "the filter's key (role)",
    shelves: "STORAGE", files: "hundreds of folders · customer files",
    kCases: "IT HAPPENED", hCases: "A configuration, not a break-in.",
    c1y: "2019 · A LARGE US BANK", c1n: "~106 M", c1s: "people's data: about 100 million in the US, 6 million in Canada",
    c2y: "2020 · THE REGULATOR", c2n: "$80 M", c2s: "fine for moving to the cloud without assessing the risks well enough",
    kMech: "TWO QUESTIONS", hMech: "Who can reach it? What does its key open?",
    q1: "Who can reach the service?", q2: "If its key is borrowed, what does it open?",
    wide: "today: every shelf", narrow: "should be: its own settings",
    aoTech: "FOR THE PLATFORM",
    gKick: "WHAT TO DO", gHead: "One key, one shelf.",
    g1: "Never open storage to the internet, even for a minute, even for one file.", g2: "A list of every storage space and role, with an owner, reviewed every quarter.", g3: "One narrow role per service. Public access blocked by default. Alert on “list everything”.",
    take: "In the cloud, every key will be borrowed one day. Make sure it only opens one shelf.",
    mission: "Season 6: head in the cloud · Case file 05",
  },
  fr: {
    kScene: "UNE BANQUE, DANS LE CLOUD", hScene: "Le filtre avait une clé.",
    net: "internet", waf: "FILTRE", wafSub: "arrête les mauvaises requêtes", ask: "« va chercher cette adresse interne »", key: "la clé du filtre (rôle)",
    shelves: "STOCKAGE", files: "des centaines de dossiers clients",
    kCases: "C'EST ARRIVÉ", hCases: "Une configuration, pas une effraction.",
    c1y: "2019 · UNE GRANDE BANQUE AMÉRICAINE", c1n: "~106 M", c1s: "personnes concernées : environ 100 millions aux États-Unis, 6 millions au Canada",
    c2y: "2020 · LE RÉGULATEUR", c2n: "80 M$", c2s: "d'amende pour être passée au cloud sans évaluer assez les risques",
    kMech: "DEUX QUESTIONS", hMech: "Qui peut le joindre ? Qu'ouvre sa clé ?",
    q1: "Qui peut joindre le service ?", q2: "Si sa clé est empruntée, qu'ouvre-t-elle ?",
    wide: "aujourd'hui : toutes les étagères", narrow: "devrait : ses propres réglages",
    aoTech: "POUR LA PLATEFORME",
    gKick: "CE QU'ON FAIT", gHead: "Une clé, une étagère.",
    g1: "Jamais de stockage ouvert à internet, même une minute, même pour un fichier.", g2: "La liste des espaces de stockage et des rôles, avec un responsable, revue chaque trimestre.", g3: "Un rôle étroit par service. Accès public bloqué par défaut. Alerte sur « tout lister ».",
    take: "Dans le cloud, chaque clé sera empruntée un jour. Faites qu'elle n'ouvre qu'une étagère.",
    mission: "Saison 6 : la tête dans le nuage · Dossier 05",
  },
  it: {
    kScene: "UNA BANCA, NEL CLOUD", hScene: "Il filtro aveva una chiave.",
    net: "internet", waf: "FILTRO", wafSub: "ferma le richieste cattive", ask: "“vai a prendere questo indirizzo interno”", key: "la chiave del filtro (ruolo)",
    shelves: "ARCHIVIO", files: "centinaia di cartelle di clienti",
    kCases: "È SUCCESSO", hCases: "Una configurazione, non un'effrazione.",
    c1y: "2019 · UNA GRANDE BANCA AMERICANA", c1n: "~106 M", c1s: "persone coinvolte: circa 100 milioni negli Stati Uniti, 6 milioni in Canada",
    c2y: "2020 · IL REGOLATORE", c2n: "80 M$", c2s: "di multa per essere passata al cloud senza valutare abbastanza i rischi",
    kMech: "DUE DOMANDE", hMech: "Chi lo raggiunge? Cosa apre la sua chiave?",
    q1: "Chi può raggiungere il servizio?", q2: "Se la sua chiave viene presa in prestito, cosa apre?",
    wide: "oggi: tutti gli scaffali", narrow: "dovrebbe: le sue impostazioni",
    aoTech: "PER LA PIATTAFORMA",
    gKick: "COSA FARE", gHead: "Una chiave, uno scaffale.",
    g1: "Mai un archivio aperto a internet, nemmeno un minuto, nemmeno per un file.", g2: "Elenco di archivi e ruoli, con un responsabile, rivisto ogni trimestre.", g3: "Un ruolo stretto per servizio. Accesso pubblico bloccato di default. Allarme su “elenca tutto”.",
    take: "Nel cloud, ogni chiave un giorno verrà presa in prestito. Fai in modo che apra un solo scaffale.",
    mission: "Season 6: head in the cloud · Case file 05",
  },
};

function shelfGrid(x, y, lit, a) {
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const on = lit(r, c);
    panel(x + c * 64, y + r * 48, 54, 38, { r: 6, fill: on ? "#3A0F1A" : C.panel2, stroke: on ? C.accent : C.line, lw: 1.2, alpha: a });
  }
}

/* 1. Internet → filter (with key) → storage; every shelf lights up. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  text(S.net, 150, 330, { size: 18, weight: 700, font: MONO, color: C.faint, align: "center", alpha: k0 });
  line([[200, 324], [320, 324]], C.line, 2, k0);
  panel(320, 250, 250, 150, { r: 14, fill: C.panel, stroke: C.accent2, lw: 1.5, alpha: k0 });
  text(S.waf, 445, 300, { size: 22, weight: 800, font: SORA, color: C.ink, align: "center", alpha: k0 });
  text(S.wafSub, 445, 334, { size: 15, weight: 500, font: INTER, color: C.soft, align: "center", alpha: k0 });
  const kk = seg(t, a0 + 3, a0 + 3.5);
  text("🔑", 445, 378, { size: 24, weight: 400, font: INTER, color: C.warn, align: "center", alpha: kk });
  const k1 = seg(t, a1 + 0.3, a1 + 0.8);
  para(S.ask, 80, 430, 470, { size: 17, lh: 22, font: MONO, color: C.warn, alpha: k1 });
  const k1b = seg(t, a1 + 2.5, a1 + 3);
  pill(S.key, 330, 214, { color: C.warn, stroke: C.warn, alpha: k1b });
  const k2 = seg(t, a2, a2 + 0.5);
  line([[570, 324], [700, 324]], C.accent, 3, k2);
  text(S.shelves, 860, 214, { size: 14, weight: 700, font: MONO, color: C.faint, spacing: "1px", align: "center", alpha: k0 });
  const lit = seg(t, a2 + 0.6, a2 + 3) * 20;
  shelfGrid(712, 236, (r, c) => r * 5 + c < lit, k0);
  text(S.files, 860, 460, { size: 17, weight: 700, font: MONO, color: C.accent, align: "center", alpha: seg(t, a2 + 3, a2 + 3.5) });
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

/* 3. Two questions; wide key vs one shelf. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 9);
  const k0 = seg(t, a0 + 0.5, a0 + 1), k1 = seg(t, a1, a1 + 0.5);
  panel(80, 190, 500, 70, { r: 12, fill: C.panel, stroke: C.accent2, lw: 1.5, alpha: k0 });
  text("1 · " + S.q1, 104, 233, { size: 19, weight: 800, font: SORA, color: C.ink, alpha: k0 });
  panel(80, 280, 500, 92, { r: 12, fill: C.panel, stroke: C.warn, lw: 1.5, alpha: k1 });
  para("2 · " + S.q2, 104, 316, 450, { size: 19, lh: 26, weight: 800, font: SORA, color: C.warn, alpha: k1 });
  const kw = seg(t, a1 + 1.5, a1 + 2);
  const narrow = seg(t, a2 + 1, a2 + 1.6);
  text(S.wide, 900, 214, { size: 16, weight: 700, font: MONO, color: C.accent, align: "center", alpha: kw * (1 - narrow) });
  shelfGrid(740, 236, (r, c) => narrow < 0.5 || (r === 0 && c === 0), kw);
  const kn = seg(t, a2 + 1.6, a2 + 2.1);
  panel(80, 400, 500, 70, { r: 12, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: kn });
  text("✓ " + S.narrow, 104, 443, { size: 19, weight: 800, font: SORA, color: C.good, alpha: kn });
}

aoCreate({
  episode: 25,
  title: { en: "Ordinary Attacks · 25: the open cupboard in the cloud", fr: "Attaques ordinaires · 25 : le placard ouvert dans le cloud", it: "Attacchi ordinari · 25: l'armadio aperto nel cloud" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 25", fr: "ATTAQUES ORDINAIRES · ÉPISODE 25", it: "ATTACCHI ORDINARI · EPISODIO 25" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
