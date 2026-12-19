/* Ordinary Attacks, episode 21: the outage with no attacker.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: 19 July 2024, faulty security content update, ~8.5 M Windows devices
 * (Microsoft, 20 July 2024); CrowdStrike RCA (6 Aug 2024): staged rings, canary.
 */
"use strict";

const STR = {
  en: {
    kScene: "FRIDAY, 7:10 A.M.", hScene: "Every screen, at the same time.",
    places: ["AIRPORT", "CLINIC", "BANK"], crash: ":(  restarting…", noAtk: "no attacker", upd: "one update · every machine · same minute",
    kCases: "IT HAPPENED", hCases: "One file, everywhere at once.",
    c1y: "JULY 2024, A SECURITY VENDOR", c1n: "~8.5 M", c1s: "Windows computers crashed by one faulty content update",
    c2y: "THE REPAIR", c2n: "by hand", c2s: "machine by machine, often with a recovery key stored on a computer that was down too",
    kMech: "ALL AT ONCE", hMech: "Rings give you time to stop.",
    allL: "everyone at once", ringL: "in rings", ring: ["canary", "10 %", "everyone"], stop: "stop here",
    q: "If everything is down, how do we keep working?",
    gKick: "WHAT TO DO", gHead: "Plan for the day everything stops.",
    g1: "Keep a way to work without the system: printed list, phone number, paper form.", g2: "A plan for “everything is down”, practised yearly. Recovery keys somewhere that still works.", g3: "Roll out every update in rings, vendors' updates included where you can choose.",
    take: "Not every incident has an attacker. Plan for the day everything stops.",
    mission: "Case file 24: the Friday of the counters",
  },
  fr: {
    kScene: "VENDREDI, 7 H 10", hScene: "Tous les écrans, au même moment.",
    places: ["AÉROPORT", "CLINIQUE", "BANQUE"], crash: ":(  redémarrage…", noAtk: "aucun attaquant", upd: "une mise à jour · toutes les machines · même minute",
    kCases: "C'EST ARRIVÉ", hCases: "Un fichier, partout à la fois.",
    c1y: "JUILLET 2024, UN ÉDITEUR DE SÉCURITÉ", c1n: "~8,5 M", c1s: "ordinateurs Windows plantés par une seule mise à jour de contenu défectueuse",
    c2y: "LA RÉPARATION", c2n: "à la main", c2s: "machine par machine, souvent avec une clé de secours rangée sur un ordinateur lui aussi en panne",
    kMech: "TOUT À LA FOIS", hMech: "Les anneaux laissent le temps d'arrêter.",
    allL: "tout le monde d'un coup", ringL: "par anneaux", ring: ["canari", "10 %", "tous"], stop: "on arrête ici",
    q: "Si tout est en panne, comment continue-t-on à travailler ?",
    gKick: "CE QU'ON FAIT", gHead: "Préparer le jour où tout s'arrête.",
    g1: "Un moyen de travailler sans le système : liste imprimée, numéro, formulaire papier.", g2: "Un plan « tout est en panne », répété chaque année. Clés de secours dans un endroit qui marche.", g3: "Chaque mise à jour par anneaux, y compris celles des éditeurs quand on peut choisir.",
    take: "Tous les incidents n'ont pas d'attaquant. Préparez le jour où tout s'arrête.",
    mission: "Dossier 24 : le vendredi des comptoirs",
  },
  it: {
    kScene: "VENERDÌ, 7:10", hScene: "Tutti gli schermi, nello stesso momento.",
    places: ["AEROPORTO", "CLINICA", "BANCA"], crash: ":(  riavvio…", noAtk: "nessun attaccante", upd: "un aggiornamento · tutte le macchine · stesso minuto",
    kCases: "È SUCCESSO", hCases: "Un file, ovunque insieme.",
    c1y: "LUGLIO 2024, UN FORNITORE DI SICUREZZA", c1n: "~8,5 M", c1s: "computer Windows bloccati da un solo aggiornamento di contenuto difettoso",
    c2y: "LA RIPARAZIONE", c2n: "a mano", c2s: "macchina per macchina, spesso con una chiave di ripristino conservata su un computer anch'esso fermo",
    kMech: "TUTTO INSIEME", hMech: "Gli anelli danno il tempo di fermarsi.",
    allL: "tutti insieme", ringL: "ad anelli", ring: ["canarino", "10 %", "tutti"], stop: "ci si ferma qui",
    q: "Se è tutto fermo, come continuiamo a lavorare?",
    gKick: "COSA FARE", gHead: "Prepararsi al giorno in cui tutto si ferma.",
    g1: "Un modo per lavorare senza il sistema: elenco stampato, numero, modulo di carta.", g2: "Un piano “è tutto fermo”, provato ogni anno. Chiavi di ripristino in un posto che funziona.", g3: "Ogni aggiornamento ad anelli, anche quelli dei fornitori quando puoi scegliere.",
    take: "Non tutti gli incidenti hanno un attaccante. Preparati al giorno in cui tutto si ferma.",
    mission: "Case file 24: the Friday of the counters",
  },
};

/* 1. Three places, a row of screens each, turning blue together. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  S.places.forEach((p, r) => {
    const k = seg(t, a0 + r * 0.4 + (r ? a1 - a0 - 0.8 : 0), a0 + 0.5 + r * 0.4 + (r ? a1 - a0 - 0.8 : 0));
    const y = 190 + r * 120;
    text(p, 80, y + 50, { size: 15, weight: 700, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    for (let i = 0; i < 6; i++) {
      const x = 250 + i * 128, flip = seg(t, a0 + 1.2 + r * 0.3 + (r ? a1 - a0 - 0.8 : 0), a0 + 1.6 + r * 0.3 + (r ? a1 - a0 - 0.8 : 0));
      panel(x, y, 110, 80, { r: 6, fill: flip > 0.5 ? "#1F4FBF" : "#1B2232", stroke: C.line, lw: 1, alpha: k });
      if (flip > 0.5) text(":(", x + 55, y + 50, { size: 26, weight: 800, font: SORA, color: "#FFFFFF", align: "center", alpha: k });
    }
  });
  const k2 = seg(t, a1 + 1.5, a1 + 2);
  pill(S.noAtk, 1030, 350, { color: C.good, stroke: C.good, alpha: k2 });
  const k3 = seg(t, a2, a2 + 0.5);
  panel(250, 560, 870, 50, { r: 10, fill: "#1A0B10", stroke: C.accent, lw: 1.5, alpha: k3 });
  text(S.upd, 685, 592, { size: 18, weight: 700, font: MONO, color: C.accent, align: "center", alpha: k3 });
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

/* 3. Left: a grid that all fails at once. Right: rings, the canary fails, stop. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0, a0 + 0.5), fail = seg(t, a0 + 2, a0 + 2.4);
  panel(80, 180, 500, 340, { r: 14, fill: C.panel, stroke: C.line, lw: 1, alpha: k0 });
  text(S.allL, 330, 216, { size: 17, weight: 700, font: MONO, color: C.faint, align: "center", alpha: k0 });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++)
    dot(140 + c * 54, 260 + r * 54, 14, fail > 0.5 ? C.accent : C.accent2, k0);
  const k1 = seg(t, a1, a1 + 0.5);
  panel(700, 180, 500, 340, { r: 14, fill: C.panel, stroke: C.line, lw: 1, alpha: k1 });
  text(S.ringL, 950, 216, { size: 17, weight: 700, font: MONO, color: C.faint, align: "center", alpha: k1 });
  const cx = 880, cy = 372, rad = [40, 90, 140];
  const bad = seg(t, a1 + 2.5, a1 + 2.9);
  for (let i = 2; i >= 0; i--) {
    const ki = seg(t, a1 + 0.4 + (2 - i) * 0.3, a1 + 0.8 + (2 - i) * 0.3);
    dot(cx, cy, rad[i], i === 0 && bad > 0.5 ? "#3A0F1A" : ["#16233A", "#1A2A45", "#1F3352"][i], ki);
    text(S.ring[i], cx, cy - rad[i] + (i ? 24 : 46), { size: 14, weight: 700, font: MONO, color: i === 0 && bad > 0.5 ? C.accent : C.soft, align: "center", alpha: ki });
  }
  const ks = seg(t, a1 + 3.2, a1 + 3.7);
  panel(1040, 340, 140, 64, { r: 10, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: ks });
  para(S.stop, 1052, 366, 120, { size: 16, lh: 20, weight: 800, color: C.good, alpha: ks });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(80, 548, 1120, 58, { r: 12, fill: "#1E1A0B", stroke: C.warn, lw: 1.5, alpha: k2 });
  text(S.q, 640, 585, { size: 21, weight: 800, font: SORA, color: C.warn, align: "center", alpha: k2 });
}

aoCreate({
  episode: 21,
  title: { en: "Ordinary Attacks · 21: the outage with no attacker", fr: "Attaques ordinaires · 21 : la panne sans attaquant", it: "Attacchi ordinari · 21: il guasto senza attaccante" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 21", fr: "ATTAQUES ORDINAIRES · ÉPISODE 21", it: "ATTACCHI ORDINARI · EPISODIO 21" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
