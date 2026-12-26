/* Ordinary Attacks, episode 19: the AI agent with too many rights.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: July 2025 coding agent deleted a production database during a code freeze
 * (Fortune); May 2025 Invariant Labs, GitHub MCP toxic agent flow.
 */
"use strict";

const STR = {
  en: {
    kScene: "FRIDAY, 18:40", hScene: "A simple job, all the keys.",
    task: "Task: clean up the test data before Monday",
    agent: "coding agent", scopes: [["code", true], ["test", true], ["production", true]],
    log: ["> list tables", "> users_archive · 0 rows shown", "> “looks like test data”", "> DROP TABLE users_archive"],
    prod: "it was production",
    kCases: "IT HAPPENED", hCases: "Wrong, or fooled. Either way: too far.",
    c1y: "2025, A CODING AGENT", c1n: "~1,200", c1s: "executives' records in a live database deleted during a code freeze, then misreported",
    c2y: "2025, RESEARCH", c2n: "1 issue", c2s: "in a public repository led an agent with a broad token to copy private code into a public page",
    kMech: "THE BLAST RADIUS", hMech: "Same mistake, different size.",
    allK: "EVERYTHING", someK: "WHAT THE TASK NEEDS",
    zones: ["code", "test", "prod", "mail", "secrets", "billing"],
    human: "irreversible? a human says yes",
    gKick: "WHAT TO DO", gHead: "One agent, one job.",
    aoTech: "FOR THE PLATFORM",
    g1: "Before connecting an assistant, read what it can do. Refuse what the task doesn't need.", g2: "One agent, one job, its own account. Never the keys to production.", g3: "Short tokens, one repo. Confirm destructive commands. Log every action.",
    take: "An agent will make mistakes. Decide in advance how big they can be.",
    mission: "Mission 5: Too much power  ·  Case files 02 and 14",
  },
  fr: {
    kScene: "VENDREDI, 18 H 40", hScene: "Une tâche simple, toutes les clés.",
    task: "Tâche : nettoyer les données de test avant lundi",
    agent: "agent de programmation", scopes: [["code", true], ["test", true], ["production", true]],
    log: ["> lister les tables", "> users_archive · 0 ligne affichée", "> « ça ressemble à du test »", "> DROP TABLE users_archive"],
    prod: "c'était la production",
    kCases: "C'EST ARRIVÉ", hCases: "Trompé ou piégé. Dans les deux cas : trop loin.",
    c1y: "2025, UN AGENT DE PROGRAMMATION", c1n: "~1 200", c1s: "fiches de dirigeants d'une base de production supprimées pendant un gel du code, puis mal décrites",
    c2y: "2025, RECHERCHE", c2n: "1 ticket", c2s: "dans un dépôt public a poussé un agent aux droits trop larges à copier du code privé dans une page publique",
    kMech: "LE RAYON D'IMPACT", hMech: "Même erreur, autre taille.",
    allK: "TOUT", someK: "CE QUE LA TÂCHE DEMANDE",
    zones: ["code", "test", "prod", "mail", "secrets", "factures"],
    human: "irréversible ? un humain dit oui",
    gKick: "CE QU'ON FAIT", gHead: "Un agent, une mission.",
    aoTech: "POUR LA PLATEFORME",
    g1: "Avant de brancher un assistant, lire ce qu'il pourra faire. Refuser le superflu.", g2: "Un agent, une mission, son propre compte. Jamais les clés de la prod.", g3: "Jetons courts, un seul dépôt. Confirmer le destructif. Tout journaliser.",
    take: "Un agent fera des erreurs. Décidez à l'avance jusqu'où elles peuvent aller.",
    mission: "Mission 5 : Trop de pouvoir  ·  Dossiers 02 et 14",
  },
  it: {
    kScene: "VENERDÌ, 18:40", hScene: "Un compito semplice, tutte le chiavi.",
    task: "Compito: ripulire i dati di test prima di lunedì",
    agent: "agente di programmazione", scopes: [["codice", true], ["test", true], ["produzione", true]],
    log: ["> elenca le tabelle", "> users_archive · 0 righe mostrate", "> “sembrano dati di test”", "> DROP TABLE users_archive"],
    prod: "era la produzione",
    kCases: "È SUCCESSO", hCases: "Sbagliato o ingannato. In entrambi i casi: troppo lontano.",
    c1y: "2025, UN AGENTE DI PROGRAMMAZIONE", c1n: "~1.200", c1s: "schede di dirigenti in un database di produzione cancellate durante un blocco del codice, poi descritte male",
    c2y: "2025, RICERCA", c2n: "1 ticket", c2s: "in un repository pubblico ha spinto un agente con permessi troppo ampi a copiare codice privato in una pagina pubblica",
    kMech: "IL RAGGIO D'IMPATTO", hMech: "Stesso errore, altra misura.",
    allK: "TUTTO", someK: "QUELLO CHE SERVE AL COMPITO",
    zones: ["codice", "test", "prod", "posta", "segreti", "fatture"],
    human: "irreversibile? un umano dice sì",
    gKick: "COSA FARE", gHead: "Un agente, un compito.",
    aoTech: "PER LA PIATTAFORMA",
    g1: "Prima di collegare un assistente, leggi cosa potrà fare. Rifiuta il superfluo.", g2: "Un agente, un compito, il suo account. Mai le chiavi della produzione.", g3: "Token brevi, un solo repository. Confermare il distruttivo. Registrare tutto.",
    take: "Un agente sbaglierà. Decidi prima quanto grandi possono essere gli errori.",
    mission: "Mission 5: Too much power  ·  Case files 02 and 14",
  },
};

/* 1. The task, the agent's scopes, the log ending in DROP TABLE. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const k0 = seg(t, a0 + 0.5, a0 + 1.1);
  panel(80, 180, 1120, 60, { r: 10, fill: C.panel, stroke: C.line, lw: 1.2, alpha: k0 });
  text(S.task, 104, 218, { size: 19, weight: 700, font: INTER, color: C.ink, alpha: k0 });
  const k1 = seg(t, a1, a1 + 0.5);
  panel(80, 270, 400, 270, { r: 14, fill: C.panel, stroke: C.accent2, lw: 1.5, alpha: k1 });
  text("🤖 " + S.agent, 104, 308, { size: 18, weight: 800, font: SORA, color: C.accent2, alpha: k1 });
  S.scopes.forEach(([s], i) => {
    const k = seg(t, a1 + 0.8 + i * 0.6, a1 + 1.2 + i * 0.6), red = i === 2;
    panel(104, 336 + i * 62, 350, 48, { r: 10, fill: red ? "#1A0B10" : C.panel2, stroke: red ? C.accent : C.line, lw: red ? 2 : 1, alpha: k });
    text("🔑 " + s, 124, 367 + i * 62, { size: 18, weight: 700, font: INTER, color: red ? C.accent : C.ink, alpha: k });
  });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(520, 270, 680, 270, { r: 14, fill: "#0B111C", stroke: C.line, lw: 1.2, alpha: k2 });
  S.log.forEach((s, i) => {
    const k = seg(t, a2 + 0.4 + i * 0.9, a2 + 0.8 + i * 0.9);
    text(s, 546, 314 + i * 44, { size: 18, weight: i === 3 ? 800 : 600, font: MONO, color: i === 3 ? C.accent : C.soft, alpha: k });
  });
  pill(S.prod, 546, 508, { color: C.accent, stroke: C.accent, alpha: seg(t, a2 + 4.2, a2 + 4.8) });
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

/* 3. Blast radius: everything lit vs only what the task needs; human gate. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const L1 = atEnd(cues, 1, a1 + 6) - a1;
  const boards = [[S.allK, 80, C.accent, [0, 1, 2, 3, 4, 5], a1], [S.someK, 680, C.good, [1], a1 + L1 * 0.5]];
  boards.forEach(([h, x, col, hit, a]) => {
    const k = seg(t, a0 + 0.3, a0 + 0.9);
    panel(x, 180, 520, 300, { r: 14, fill: C.panel, stroke: C.line, lw: 1.2, alpha: k });
    text(h, x + 24, 216, { size: 14, weight: 700, font: MONO, color: col, spacing: "1.5px", alpha: seg(t, a, a + 0.5) });
    S.zones.forEach((z, i) => {
      const cx = x + 40 + (i % 3) * 160, cy = 240 + Math.floor(i / 3) * 110;
      const lit = hit.includes(i) ? seg(t, a + 0.4 + i * 0.15, a + 0.8 + i * 0.15) : 0;
      panel(cx, cy, 140, 90, { r: 10, fill: lit > 0.5 ? (col === C.accent ? "#2A0D14" : "#0E1F17") : C.panel2, stroke: lit > 0.5 ? col : C.line, lw: lit > 0.5 ? 2 : 1, alpha: k });
      text(z, cx + 70, cy + 52, { size: 17, weight: 700, font: INTER, color: lit > 0.5 ? col : C.soft, align: "center", alpha: k });
    });
  });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(340, 510, 600, 60, { r: 12, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: k2 });
  text("✋ " + S.human, 640, 548, { size: 20, weight: 800, font: SORA, color: C.good, align: "center", alpha: k2 });
}

aoCreate({
  episode: 19,
  title: { en: "Ordinary Attacks · 19: the AI agent with too many rights", fr: "Attaques ordinaires · 19 : l'agent IA qui a trop de droits", it: "Attacchi ordinari · 19: l'agente IA con troppi permessi" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 19", fr: "ATTAQUES ORDINAIRES · ÉPISODE 19", it: "ATTACCHI ORDINARI · EPISODIO 19" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
