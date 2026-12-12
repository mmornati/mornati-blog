/* Ordinary Attacks, episode 15: the backup that was empty.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Maersk 2017 (~150 synced domain controllers wiped, one in Ghana offline
 * thanks to a power cut; 4,000 servers, 45,000 PCs rebuilt in ten days);
 * GitLab 31 Jan 2017 (backups failed, six hours of data lost).
 */
"use strict";

const STR = {
  en: {
    kScene: "TUESDAY, 9:00", hScene: "There's a backup every night.",
    jobK: "nightly-backup", ok: "✓ done", bytes: "0 B",
    nights: ["Mon", "Sun", "Sat", "Fri", "Thu", "Wed"],
    weeks: "3 weeks of “✓ done”. Nothing saved.",
    kCases: "IT HAPPENED", hCases: "The copies died together.",
    c1y: "2017, A SHIPPING GIANT", c1n: "~150", c1s: "directory servers, synced together, all wiped at once", ghana: "1 survived: Ghana, offline because of a power cut",
    c2y: "2017, A SOFTWARE COMPANY", c2n: "6 hours", c2s: "of data lost: none of the backup methods worked when needed",
    kMech: "COPY OR BACKUP", hMech: "A copy that syncs is not a backup.",
    orig: "original", sync: "synced copy", enc: "encrypted",
    r3: "3 copies", r2: "2 media", r1: "1 out of reach",
    r1s: "offline or locked", restore: "restore test", restoreS: "a backup exists once restored",
    aoTech: "FOR THE PLATFORM", gKick: "WHAT TO DO", gHead: "Restore it once.",
    g1: "Cloud photos are a copy. Add a drive you unplug, and open a file from it.", g2: "One copy out of reach. A timed restore test every quarter.", g3: "Alert on size and age, not “success”. Separate backup credentials.",
    take: "A backup you've never restored is a hope, not a backup.",
    mission: "Side series: Black Tuesday  ·  Case file 32",
  },
  fr: {
    kScene: "MARDI, 9 H", hScene: "Il y a une sauvegarde chaque nuit.",
    jobK: "sauvegarde-nocturne", ok: "✓ terminé", bytes: "0 o",
    nights: ["lun", "dim", "sam", "ven", "jeu", "mer"],
    weeks: "3 semaines de « ✓ terminé ». Rien de copié.",
    kCases: "C'EST ARRIVÉ", hCases: "Les copies sont tombées ensemble.",
    c1y: "2017, UN GÉANT DU TRANSPORT MARITIME", c1n: "~150", c1s: "serveurs d'annuaire, synchronisés entre eux, tous effacés d'un coup", ghana: "1 a survécu : au Ghana, hors ligne à cause d'une coupure de courant",
    c2y: "2017, UN ÉDITEUR DE LOGICIELS", c2n: "6 heures", c2s: "de données perdues : aucune méthode de sauvegarde ne fonctionnait au moment voulu",
    kMech: "COPIE OU SAUVEGARDE", hMech: "Une copie synchronisée n'est pas une sauvegarde.",
    orig: "original", sync: "copie synchronisée", enc: "chiffré",
    r3: "3 copies", r2: "2 supports", r1: "1 hors d'atteinte",
    r1s: "débranchée ou verrouillée", restore: "test de restauration", restoreS: "une sauvegarde existe une fois restaurée",
    aoTech: "POUR LA PLATEFORME", gKick: "CE QU'ON FAIT", gHead: "La restaurer une fois.",
    g1: "Les photos dans le cloud sont une copie. Ajouter un disque débranché, et en rouvrir un fichier.", g2: "Une copie hors d'atteinte. Un test de restauration chronométré chaque trimestre.", g3: "Alerter sur taille et âge, pas sur « réussi ». Accès aux sauvegardes séparés.",
    take: "Une sauvegarde jamais restaurée est un espoir, pas une sauvegarde.",
    mission: "Hors-série : le Mardi noir  ·  Dossier 32",
  },
  it: {
    kScene: "MARTEDÌ, ORE 9", hScene: "C'è un backup ogni notte.",
    jobK: "backup-notturno", ok: "✓ completato", bytes: "0 B",
    nights: ["lun", "dom", "sab", "ven", "gio", "mer"],
    weeks: "3 settimane di “✓ completato”. Niente salvato.",
    kCases: "È SUCCESSO", hCases: "Le copie sono cadute insieme.",
    c1y: "2017, UN GIGANTE DEL TRASPORTO MARITTIMO", c1n: "~150", c1s: "server di directory, sincronizzati tra loro, cancellati tutti insieme", ghana: "1 è sopravvissuto: in Ghana, offline per un blackout",
    c2y: "2017, UN'AZIENDA DI SOFTWARE", c2n: "6 ore", c2s: "di dati persi: nessun metodo di backup funzionava quando serviva",
    kMech: "COPIA O BACKUP", hMech: "Una copia sincronizzata non è un backup.",
    orig: "originale", sync: "copia sincronizzata", enc: "cifrato",
    r3: "3 copie", r2: "2 supporti", r1: "1 fuori portata",
    r1s: "scollegata o bloccata", restore: "prova di ripristino", restoreS: "un backup esiste quando è ripristinato",
    aoTech: "PER LA PIATTAFORMA", gKick: "COSA FARE", gHead: "Ripristinarlo una volta.",
    g1: "Le foto nel cloud sono una copia. Aggiungi un disco da scollegare, e riaprine un file.", g2: "Una copia fuori portata. Una prova di ripristino cronometrata ogni trimestre.", g3: "Allarmi su dimensione ed età, non su “riuscito”. Accessi ai backup separati.",
    take: "Un backup mai ripristinato è una speranza, non un backup.",
    mission: "Side series: Black Tuesday  ·  Case file 32",
  },
};

/* 1. The nightly job: green ticks, zero bytes. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, a0 + 0.8, a0 + 1.4);
  panel(80, 180, 1120, 330, { r: 14, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k0 });
  text(S.jobK, 108, 216, { size: 14, weight: 700, font: MONO, color: C.faint, spacing: "1px", alpha: k0 });
  S.nights.forEach((n, i) => {
    const y = 262 + i * 42, k = seg(t, a0 + 1 + i * 0.25, a0 + 1.4 + i * 0.25);
    text(n, 108, y, { size: 18, weight: 600, font: MONO, color: C.soft, alpha: k });
    text(S.ok, 260, y, { size: 18, weight: 700, font: MONO, color: C.good, alpha: k });
    const kb = seg(t, a1 + 0.6 + i * 0.35, a1 + 1 + i * 0.35);
    text(S.bytes, 1170, y, { size: 18, weight: 800, font: MONO, color: C.accent, align: "right", alpha: kb });
    if (kb > 0) line([[560, y - 6], [560 + 480 * kb, y - 6]], C.accent, 1, 0.35 * kb, [4, 6]);
  });
  const kw = seg(t, a2, a2 + 0.6);
  text(S.weeks, 640, 568, { size: 26, weight: 800, font: SORA, color: C.warn, align: "center", alpha: kw });
}

/* 2. It happened: the domino of synced servers, one in Ghana survives. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 7), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0 + 0.2, a0 + 0.8);
  panel(80, 180, 680, 380, { r: 16, fill: C.panel, stroke: C.accent, lw: 1.5, alpha: k0 });
  text(S.c1y, 108, 220, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k0 });
  text(S.c1n, 108, 290, { size: 56, weight: 800, font: SORA, color: C.accent, alpha: k0 });
  para(S.c1s, 290, 262, 440, { size: 18, lh: 25, color: C.soft, alpha: k0 });
  // grid of servers; they fall in a wave
  const L0 = atEnd(cues, 0, a0 + 6) - a0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) {
    const i = r * 12 + c, x = 120 + c * 52, y = 340 + r * 50;
    const survivor = i === 29;
    const fall = survivor ? 0 : seg(t, a0 + L0 * 0.45 + i * 0.04, a0 + L0 * 0.45 + i * 0.04 + 0.3);
    const col = survivor && t > a1 ? C.good : fall > 0.5 ? C.bad : C.accent2;
    panel(x, y, 36, 34, { r: 5, fill: fall > 0.5 ? "#2A0D14" : C.panel2, stroke: col, lw: survivor && t > a1 ? 2.5 : 1.2, alpha: k0 });
  }
  const kg = seg(t, a1, a1 + 0.6);
  text(S.ghana, 108, 534, { size: 17, weight: 700, font: INTER, color: C.good, alpha: kg });
  const k2 = seg(t, a2, a2 + 0.6), dy = (1 - outCubic(k2)) * 14;
  panel(790, 180 + dy, 410, 380, { r: 16, fill: C.panel, stroke: C.warn, lw: 1.5, alpha: k2 });
  text(S.c2y, 818, 220 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k2 });
  text(S.c2n, 818, 300 + dy, { size: 56, weight: 800, font: SORA, color: C.warn, alpha: k2 });
  para(S.c2s, 818, 350 + dy, 360, { size: 19, lh: 27, color: C.soft, alpha: k2 });
}

/* 3. Synced copy follows the original; 3-2-1; restore test. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0, a0 + 0.5), kE = seg(t, a0 + 2.2, a0 + 2.8), kS = seg(t, a0 + 3.2, a0 + 3.8);
  const fade = 1 - 0.65 * seg(t, a1, a1 + 0.6);
  [[S.orig, 80, kE], [S.sync, 480, kS]].forEach(([lab, x, kx]) => {
    panel(x, 190, 300, 110, { r: 12, fill: kx > 0.5 ? "#2A0D14" : C.panel, stroke: kx > 0.5 ? C.accent : C.accent2, lw: 1.5, alpha: k0 * fade });
    text(lab, x + 24, 228, { size: 15, font: MONO, color: C.faint, alpha: k0 * fade });
    text(kx > 0.5 ? "🔒 " + S.enc : "▤ ▤ ▤", x + 24, 274, { size: 22, weight: 800, font: kx > 0.5 ? SORA : MONO, color: kx > 0.5 ? C.accent : C.soft, alpha: k0 * fade });
  });
  line([[390, 245], [470, 245]], C.soft, 2, k0 * fade);
  text("⇄", 430, 236, { size: 22, color: C.soft, align: "center", alpha: k0 * fade });
  // 3-2-1 blocks
  const items = [[S.r3, "", C.accent2], [S.r2, "", C.accent2], [S.r1, S.r1s, C.good]];
  items.forEach(([h, s, col], i) => {
    const k = seg(t, a1 + 0.6 + i * 1.1, a1 + 1.1 + i * 1.1), x = 80 + i * 290;
    panel(x, 340, 270, 120, { r: 12, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(h, x + 24, 392, { size: 26, weight: 800, font: SORA, color: col, alpha: k });
    if (s) text(s, x + 24, 430, { size: 16, font: INTER, color: C.soft, alpha: k });
  });
  const k2 = seg(t, a2, a2 + 0.6);
  panel(950, 340, 250, 120, { r: 12, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: k2 });
  text("↺ " + S.restore, 970, 388, { size: 18, weight: 800, font: SORA, color: C.good, alpha: k2 });
  para(S.restoreS, 970, 418, 215, { size: 14, lh: 19, color: C.soft, alpha: k2 });
}

aoCreate({
  episode: 15,
  title: { en: "Ordinary Attacks · 15: the backup that was empty", fr: "Attaques ordinaires · 15 : la sauvegarde qui était vide", it: "Attacchi ordinari · 15: il backup che era vuoto" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 15", fr: "ATTAQUES ORDINAIRES · ÉPISODE 15", it: "ATTACCHI ORDINARI · EPISODIO 15" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
