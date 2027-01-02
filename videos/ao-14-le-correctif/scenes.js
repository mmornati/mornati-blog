/* Ordinary Attacks, episode 14: the patch that was never applied.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Equifax 2017 (patch 7 March, intrusion from mid-May, ≥145.5M people, GAO-18-559);
 * Log4Shell 2021 (CISA, June 2022: still exploited on unpatched servers, assume compromise).
 */
"use strict";

const STR = {
  en: {
    kScene: "MONDAY, DAY 1", hScene: "Patch available.",
    bullK: "SECURITY BULLETIN", bullT: "Critical flaw in the web framework", bullS: "Patch available · exploited soon",
    tickK: "TICKET #4127", tickT: "Apply framework patch", tickS: "To do · after the release",
    day: "day", logK: "customer-portal / access.log",
    log: "GET /dispute/upload?file=%{(#cmd…}  200", unknown: "unknown",
    kCases: "IT HAPPENED", hCases: "The patch existed.",
    c1y: "2017, A CREDIT BUREAU", c1n: "145 M", c1s: "people exposed. Patch out in March, attackers in through an unpatched portal in May",
    c2y: "2021, A LOGGING LIBRARY", c2n: "6 months", c2s: "later, attackers were still getting in through servers that hadn't been patched",
    kMech: "THE RACE", hMech: "The attackers read the bulletin too.",
    them: "ATTACKERS", you: "YOU",
    tSteps: ["read the bulletin", "build the exploit", "scan the internet"],
    ySteps: ["where is it?", "internet-facing first", "check what runs"],
    dep: "deploy bot", depS: "✓ succeeded", run: "curl /version", runS: "2.3.1 (old)",
    neq: "deployed ≠ running",
    aoTech: "FOR THE PLATFORM", gKick: "WHAT TO DO", gHead: "Know what you own.",
    g1: "Accept updates. Don't postpone the restart for weeks.", g2: "A list of what you own. Days, not months, for what faces the internet.", g3: "SBOM at every build. Exploited flaws first. Check the version after deploy.",
    take: "A patch only protects once it's running. Know what you own.",
    mission: "Side series: the Friday patch  ·  Case files 20 and 25",
  },
  fr: {
    kScene: "LUNDI, JOUR 1", hScene: "Correctif disponible.",
    bullK: "BULLETIN DE SÉCURITÉ", bullT: "Faille critique dans le framework web", bullS: "Correctif disponible · bientôt exploitée",
    tickK: "TICKET N°4127", tickT: "Appliquer le correctif", tickS: "À faire · après la mise en prod",
    day: "jour", logK: "portail-clients / access.log",
    log: "GET /dispute/upload?file=%{(#cmd…}  200", unknown: "inconnue",
    kCases: "C'EST ARRIVÉ", hCases: "Le correctif existait.",
    c1y: "2017, UNE AGENCE DE CRÉDIT", c1n: "145 M", c1s: "de personnes exposées. Correctif sorti en mars, attaquants entrés en mai par un portail pas corrigé",
    c2y: "2021, UNE BIBLIOTHÈQUE DE JOURNAUX", c2n: "6 mois", c2s: "plus tard, des attaquants entraient encore par des serveurs pas corrigés",
    kMech: "LA COURSE", hMech: "Les attaquants lisent aussi le bulletin.",
    them: "ATTAQUANTS", you: "VOUS",
    tSteps: ["lire le bulletin", "écrire l'attaque", "scanner Internet"],
    ySteps: ["où est-il ?", "d'abord l'exposé", "vérifier ce qui tourne"],
    dep: "robot de déploiement", depS: "✓ réussi", run: "curl /version", runS: "2.3.1 (ancienne)",
    neq: "déployé ≠ en service",
    aoTech: "POUR LA PLATEFORME", gKick: "CE QU'ON FAIT", gHead: "Savoir ce qu'on possède.",
    g1: "Accepter les mises à jour. Ne pas repousser le redémarrage.", g2: "La liste de ce qu'on possède. Des jours, pas des mois, pour ce qui est exposé.", g3: "SBOM à chaque build. Failles exploitées d'abord. Vérifier la version déployée.",
    take: "Un correctif ne protège qu'une fois en service. Sachez ce que vous possédez.",
    mission: "Hors-série : le correctif du vendredi  ·  Dossiers 20 et 25",
  },
  it: {
    kScene: "LUNEDÌ, GIORNO 1", hScene: "Patch disponibile.",
    bullK: "BOLLETTINO DI SICUREZZA", bullT: "Falla critica nel framework web", bullS: "Patch disponibile · presto sfruttata",
    tickK: "TICKET N. 4127", tickT: "Applicare la patch", tickS: "Da fare · dopo il rilascio",
    day: "giorno", logK: "portale-clienti / access.log",
    log: "GET /dispute/upload?file=%{(#cmd…}  200", unknown: "sconosciuta",
    kCases: "È SUCCESSO", hCases: "La patch esisteva.",
    c1y: "2017, UN'AGENZIA DI CREDITO", c1n: "145 M", c1s: "di persone esposte. Patch uscita a marzo, attaccanti entrati a maggio da un portale non aggiornato",
    c2y: "2021, UNA LIBRERIA DI LOG", c2n: "6 mesi", c2s: "dopo, degli attaccanti entravano ancora da server non aggiornati",
    kMech: "LA CORSA", hMech: "Anche gli attaccanti leggono il bollettino.",
    them: "ATTACCANTI", you: "TU",
    tSteps: ["leggono il bollettino", "scrivono l'attacco", "scandagliano Internet"],
    ySteps: ["dov'è?", "prima l'esposto", "controlla cosa gira"],
    dep: "robot di rilascio", depS: "✓ riuscito", run: "curl /version", runS: "2.3.1 (vecchia)",
    neq: "distribuito ≠ in funzione",
    aoTech: "PER LA PIATTAFORMA", gKick: "COSA FARE", gHead: "Sapere cosa si possiede.",
    g1: "Accetta gli aggiornamenti. Non rimandare il riavvio.", g2: "L'elenco di ciò che avete. Giorni, non mesi, per ciò che è esposto.", g3: "SBOM a ogni build. Prima le falle sfruttate. Controllare la versione.",
    take: "Una patch protegge solo quando è in funzione. Sappi cosa possiedi.",
    mission: "Side series: the Friday patch  ·  Case files 20 and 25",
  },
};

/* 1. The bulletin, the ticket that waits, the request on the portal. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  const kb = seg(t, a0, a0 + 0.6);
  panel(80, 180, 540, 150, { r: 14, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: kb });
  text(S.bullK, 104, 214, { size: 13, weight: 700, font: MONO, color: C.accent, spacing: "1.5px", alpha: kb });
  text(S.bullT, 104, 256, { size: 21, weight: 800, font: SORA, color: C.ink, alpha: kb });
  text(S.bullS, 104, 296, { size: 16, font: INTER, color: C.soft, alpha: kb });
  const kt = seg(t, a0 + 3, a0 + 3.6);
  panel(660, 180, 540, 150, { r: 14, fill: C.panel, stroke: C.line, lw: 1.5, alpha: kt });
  text(S.tickK, 684, 214, { size: 13, weight: 700, font: MONO, color: C.faint, alpha: kt });
  text(S.tickT, 684, 256, { size: 21, weight: 800, font: SORA, color: C.ink, alpha: kt });
  pill(S.tickS, 684, 296, { color: C.warn, stroke: C.warn, alpha: kt });
  // day counter
  const L1 = atEnd(cues, 1, a1 + 4) - a1;
  const dayN = t < a1 ? 1 : Math.min(62, 1 + Math.floor(61 * clamp((t - a1) / L1)));
  const kd = seg(t, a1, a1 + 0.4);
  text(S.day + " " + dayN, 640, 420, { size: 72, weight: 800, font: SORA, color: dayN > 30 ? C.warn : C.soft, align: "center", alpha: kd * (1 - seg(t, a2, a2 + 0.4)) });
  const kl = seg(t, a2, a2 + 0.6);
  if (kl > 0) {
    panel(80, 370, 1120, 130, { r: 12, fill: "#0B111C", stroke: C.accent, lw: 1.5, alpha: kl });
    text(S.logK, 104, 402, { size: 13, font: MONO, color: C.faint, alpha: kl });
    text(S.log, 104, 450, { size: 20, weight: 700, font: MONO, color: C.accent, alpha: kl });
    pill(S.unknown, 1040, 450, { color: C.accent, stroke: C.accent, alpha: seg(t, a2 + 1, a2 + 1.5) });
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
    text(num, x + 28, 330 + dy, { size: 64, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Two lanes racing; then deployed is not running. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 7), a2 = at(cues, 2, 12);
  const L0 = atEnd(cues, 0, a0 + 6) - a0, L1 = atEnd(cues, 1, a1 + 6) - a1;
  const lanes = [[S.them, S.tSteps, C.accent, 220, a0, L0], [S.you, S.ySteps, C.good, 340, a1, L1]];
  lanes.forEach(([lab, steps, col, y, a, L]) => {
    const kl = seg(t, a, a + 0.5);
    text(lab, 80, y + 6, { size: 14, weight: 700, font: MONO, color: col, spacing: "1.5px", alpha: kl });
    line([[250, y], [250 + 940 * outCubic(seg(t, a, a + L * 0.9)), y]], col, 2, kl * 0.6);
    steps.forEach((s, i) => {
      const k = seg(t, a + L * (0.15 + i * 0.28), a + L * (0.15 + i * 0.28) + 0.4), x = 330 + i * 320;
      dot(x, y, 9, col, k);
      text(s, x, y + 40, { size: 17, weight: 700, font: INTER, color: C.ink, align: "center", alpha: k });
    });
  });
  const k2 = seg(t, a2, a2 + 0.6);
  if (k2 > 0) {
    panel(80, 440, 420, 90, { r: 12, fill: C.panel, stroke: C.good, lw: 1.5, alpha: k2 });
    text(S.dep, 104, 474, { size: 14, font: MONO, color: C.faint, alpha: k2 });
    text(S.depS, 104, 510, { size: 22, weight: 800, font: SORA, color: C.good, alpha: k2 });
    const k3 = seg(t, a2 + 1.2, a2 + 1.8);
    panel(780, 440, 420, 90, { r: 12, fill: C.panel, stroke: C.accent, lw: 1.5, alpha: k3 });
    text(S.run, 804, 474, { size: 14, font: MONO, color: C.faint, alpha: k3 });
    text(S.runS, 804, 510, { size: 22, weight: 800, font: MONO, color: C.accent, alpha: k3 });
    text(S.neq, 640, 494, { size: 20, weight: 800, font: SORA, color: C.warn, align: "center", alpha: seg(t, a2 + 2, a2 + 2.6) });
  }
}

aoCreate({
  episode: 14,
  title: { en: "Ordinary Attacks · 14: the patch that was never applied", fr: "Attaques ordinaires · 14 : le correctif jamais appliqué", it: "Attacchi ordinari · 14: la patch mai applicata" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 14", fr: "ATTAQUES ORDINAIRES · ÉPISODE 14", it: "ATTACCHI ORDINARI · EPISODIO 14" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
