/* Ordinary Attacks, episode 18: the password stolen four years ago (infostealers).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Snowflake customers 2024 (Mandiant UNC5537: ~165 orgs, credentials from
 * infostealer infections back to 2020, no MFA); Verizon DBIR 2025 (46% of infected
 * systems with corporate logins were non-managed).
 */
"use strict";

const STR = {
  en: {
    kScene: "2022, A FAMILY COMPUTER", hScene: "It works. Nobody notices.",
    file: "PhotoEditor_Pro_FULL_free.exe", installed: "✓ installed",
    loot: "stealer · copying…", items: ["browser passwords · 87", "cookies · 1,204", "work: vpn.company.example"], sent: "→ sent",
    years: ["2022", "2023", "2024", "2025", "2026"], login: "login · vpn.company.example · password ✓", works: "still works",
    kCases: "IT HAPPENED", hCases: "Old passwords, new breaches.",
    c1y: "2024, A CLOUD DATA PLATFORM", c1n: "~165", c1s: "customers hit. Passwords from old infections, some from 2020, on accounts with no second step",
    c2y: "2025, BREACH REPORT", c2n: "46%", c2s: "of infected computers holding work logins were not company devices",
    kMech: "THE STEALER", hMech: "It doesn't break anything. It takes.",
    takeK: "WHAT THE BROWSER KEEPS", t1: "passwords", t2: "cookies", t3: "open sessions",
    market: "sold · resold · waits", locks: "THREE LOCKS",
    l1: "second step everywhere", l2: "devices you control", l3: "change after an infection",
    gKick: "WHAT TO DO", gHead: "Make the old password useless.",
    g1: "No cracked software. A password manager, not the browser. Second step everywhere.", g2: "Work accounts on work devices only. Second step on every service, old ones too.", g3: "Watch leak feeds for your domains. Rotate what's found. Expire sessions.",
    take: "A stolen password doesn't expire on its own. A second step makes it useless.",
    mission: "Case file 22: the living-room password",
  },
  fr: {
    kScene: "2022, L'ORDINATEUR FAMILIAL", hScene: "Ça marche. Personne ne remarque.",
    file: "RetouchePhoto_Pro_COMPLET_gratuit.exe", installed: "✓ installé",
    loot: "voleur · copie…", items: ["mots de passe du navigateur · 87", "cookies · 1 204", "travail : vpn.entreprise.example"], sent: "→ envoyé",
    years: ["2022", "2023", "2024", "2025", "2026"], login: "connexion · vpn.entreprise.example · mot de passe ✓", works: "marche toujours",
    kCases: "C'EST ARRIVÉ", hCases: "Vieux mots de passe, fuites neuves.",
    c1y: "2024, UNE PLATEFORME DE DONNÉES EN LIGNE", c1n: "~165", c1s: "clients touchés. Mots de passe issus de vieilles infections, certaines de 2020, sur des comptes sans seconde étape",
    c2y: "2025, RAPPORT SUR LES FUITES", c2n: "46 %", c2s: "des ordinateurs infectés contenant des accès pro n'étaient pas des appareils de l'entreprise",
    kMech: "LE VOLEUR", hMech: "Il ne casse rien. Il prend.",
    takeK: "CE QUE GARDE LE NAVIGATEUR", t1: "mots de passe", t2: "cookies", t3: "sessions ouvertes",
    market: "vendu · revendu · attend", locks: "TROIS VERROUS",
    l1: "seconde étape partout", l2: "des appareils maîtrisés", l3: "changer après une infection",
    gKick: "CE QU'ON FAIT", gHead: "Rendre le vieux mot de passe inutile.",
    g1: "Pas de logiciel piraté. Un gestionnaire, pas le navigateur. Seconde étape partout.", g2: "Comptes pro sur appareils pro. Seconde étape sur chaque service, même les vieux.", g3: "Surveiller les flux de fuites. Changer ce qu'on trouve. Expirer les sessions.",
    take: "Un mot de passe volé n'expire pas tout seul. Une seconde étape le rend inutile.",
    mission: "Dossier 22 : le mot de passe du salon",
  },
  it: {
    kScene: "2022, IL COMPUTER DI FAMIGLIA", hScene: "Funziona. Nessuno nota niente.",
    file: "FotoEditor_Pro_COMPLETO_gratis.exe", installed: "✓ installato",
    loot: "ladro · copia…", items: ["password del browser · 87", "cookie · 1.204", "lavoro: vpn.azienda.example"], sent: "→ inviato",
    years: ["2022", "2023", "2024", "2025", "2026"], login: "accesso · vpn.azienda.example · password ✓", works: "funziona ancora",
    kCases: "È SUCCESSO", hCases: "Password vecchie, violazioni nuove.",
    c1y: "2024, UNA PIATTAFORMA DI DATI ONLINE", c1n: "~165", c1s: "clienti colpiti. Password da vecchie infezioni, alcune del 2020, su account senza secondo passaggio",
    c2y: "2025, RAPPORTO SULLE VIOLAZIONI", c2n: "46%", c2s: "dei computer infetti con accessi di lavoro non erano dispositivi aziendali",
    kMech: "IL LADRO", hMech: "Non rompe niente. Prende.",
    takeK: "COSA CONSERVA IL BROWSER", t1: "password", t2: "cookie", t3: "sessioni aperte",
    market: "venduto · rivenduto · aspetta", locks: "TRE SERRATURE",
    l1: "secondo passaggio ovunque", l2: "dispositivi che controlli", l3: "cambiare dopo un'infezione",
    gKick: "COSA FARE", gHead: "Rendere inutile la vecchia password.",
    g1: "Niente software craccato. Un gestore di password, non il browser. Secondo passaggio ovunque.", g2: "Account di lavoro solo su dispositivi di lavoro. Secondo passaggio su ogni servizio.", g3: "Sorvegliare i flussi di fughe. Cambiare ciò che si trova. Far scadere le sessioni.",
    take: "Una password rubata non scade da sola. Un secondo passaggio la rende inutile.",
    mission: "Case file 22: the living-room password",
  },
};

/* 1. Install, silent copy, then a timeline to today's login. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0 + 0.6, a0 + 1.2);
  panel(80, 180, 520, 110, { r: 12, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k0 });
  text(S.file, 104, 222, { size: 17, weight: 700, font: MONO, color: C.ink, alpha: k0 });
  text(S.installed, 104, 262, { size: 18, weight: 700, font: INTER, color: C.good, alpha: seg(t, a0 + 2.2, a0 + 2.7) });
  const k1 = seg(t, a1, a1 + 0.5);
  panel(640, 180, 560, 200, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 1.5, dash: [6, 6], alpha: k1 });
  text(S.loot, 664, 214, { size: 14, weight: 700, font: MONO, color: C.accent, alpha: k1 });
  S.items.forEach((s, i) => {
    const k = seg(t, a1 + 0.8 + i * 0.8, a1 + 1.2 + i * 0.8);
    text(s, 664, 254 + i * 34, { size: 17, weight: i === 2 ? 800 : 600, font: MONO, color: i === 2 ? C.warn : C.soft, alpha: k });
  });
  text(S.sent, 1176, 360, { size: 16, weight: 700, font: MONO, color: C.accent, align: "right", alpha: seg(t, a1 + 3.6, a1 + 4) });
  const k2 = seg(t, a2, a2 + 0.5);
  if (k2 > 0) {
    const L2 = atEnd(cues, 2, a2 + 4) - a2;
    const p = outCubic(seg(t, a2, a2 + L2 * 0.6));
    line([[100, 450], [100 + 1080 * p, 450]], C.soft, 2, k2);
    S.years.forEach((y, i) => {
      const x = 100 + i * 270, k = p * 1080 >= i * 270 ? 1 : 0;
      dot(x, 450, 7, i === 0 ? C.accent : C.soft, k * k2);
      text(y, x, 484, { size: 16, weight: 700, font: MONO, color: C.soft, align: "center", alpha: k * k2 });
    });
    const k3 = seg(t, a2 + L2 * 0.65, a2 + L2 * 0.65 + 0.5);
    panel(560, 512, 640, 60, { r: 10, fill: C.panel, stroke: C.accent, lw: 2, alpha: k3 });
    text(S.login, 580, 548, { size: 16, weight: 700, font: MONO, color: C.ink, alpha: k3 });
    pill(S.works, 100, 546, { color: C.accent, stroke: C.accent, alpha: k3 });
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

/* 3. What it takes, the market, three locks. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  const k0 = seg(t, a0, a0 + 0.5);
  panel(80, 180, 360, 230, { r: 14, fill: C.panel, stroke: C.accent2, lw: 1.5, alpha: k0 });
  text(S.takeK, 104, 216, { size: 13, weight: 700, font: MONO, color: C.accent2, spacing: "1px", alpha: k0 });
  [S.t1, S.t2, S.t3].forEach((s, i) => {
    const k = seg(t, a0 + 1.2 + i * 0.6, a0 + 1.6 + i * 0.6);
    text("▸ " + s, 104, 266 + i * 44, { size: 21, weight: 700, font: INTER, color: C.ink, alpha: k });
  });
  const k1 = seg(t, a1, a1 + 0.5);
  line([[450, 295], [560, 295]], C.accent, 2, k1);
  panel(570, 240, 260, 110, { r: 14, fill: "#1A0B10", stroke: C.accent, lw: 1.5, dash: [6, 6], alpha: k1 });
  para(S.market, 594, 286, 220, { size: 19, lh: 26, weight: 800, font: SORA, color: C.accent, alpha: k1 });
  const k2 = seg(t, a2, a2 + 0.5);
  text(S.locks, 880, 216, { size: 14, weight: 700, font: MONO, color: C.good, spacing: "1.5px", alpha: k2 });
  [S.l1, S.l2, S.l3].forEach((s, i) => {
    const k = seg(t, a2 + 0.8 + i * 1.4, a2 + 1.3 + i * 1.4);
    panel(880, 236 + i * 72, 320, 60, { r: 10, fill: "#0E1F17", stroke: C.good, lw: 1.5, alpha: k });
    text("🔒 " + s, 900, 273 + i * 72, { size: 17, weight: 700, font: INTER, color: C.ink, alpha: k });
  });
}

aoCreate({
  episode: 18,
  title: { en: "Ordinary Attacks · 18: the password stolen four years ago", fr: "Attaques ordinaires · 18 : le mot de passe volé il y a quatre ans", it: "Attacchi ordinari · 18: la password rubata quattro anni fa" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 18", fr: "ATTAQUES ORDINAIRES · ÉPISODE 18", it: "ATTACCHI ORDINARI · EPISODIO 18" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
