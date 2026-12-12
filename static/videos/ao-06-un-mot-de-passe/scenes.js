/* Ordinary Attacks, episode 6: one password, a thousand doors (credential stuffing).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: 23andMe 2023 (≈14,000 accounts opened with reused credentials; ≈5.5M + 1.4M profiles
 * seen through DNA Relatives); Ring 2019 (camera accounts opened with credentials from other
 * services; two-step verification mandatory from 18 Feb 2020). Sites and addresses are fictional.
 */
"use strict";

const STR = {
  en: {
    kScene: "MONDAY, 8:12 AM", hScene: "A site you had forgotten.",
    mailK: "EMAIL · OLD FORUM", mailT: "Our user database has leaked.", mailS: "Please change your password.",
    keyK: "YOUR KEY", keyU: "you@mail.example",
    doors: ["Old forum", "Email", "Shopping", "Camera", "Streaming", "Bank"],
    opened: "opened",
    kCases: "IT HAPPENED", hCases: "No server broken into.",
    c1y: "DNA TESTING, 2023", c1n: "≈ 14,000", c1s: "accounts opened with passwords leaked elsewhere",
    c2y: "SAME SERVICE", c2n: "≈ 7 M", c2s: "people whose information those accounts could see, through relatives",
    c3y: "HOME CAMERAS, 2019", c3n: "2FA", c3s: "made mandatory by the maker, after strangers spoke through cameras",
    kMech: "THE LIST", hMech: "One pair, hundreds of sites.",
    listK: "LEAKED LIST", bot: "Program", botS: "one try per address",
    sites: [["shop.example", "same password", 1], ["mail.example", "unique password", 0], ["camera.example", "second step", 0], ["games.example", "same password", 1]],
    open: "opened", stop: "stopped",
    gKick: "WHAT TO DO", gHead: "One key per door.",
    aoTeam: "FOR THE FAMILY",
    g1: "A password manager. A different password per site.", g2: "Second step on, starting with email.", g3: "Refuse leaked passwords. Watch spread-out failures.",
    take: "Your password is only as safe as the weakest site you gave it to.",
    mission: "Case file 21: twelve hundred cousins  ·  33: the voice in the living room",
  },
  fr: {
    kScene: "LUNDI, 8 H 12", hScene: "Un site que vous aviez oublié.",
    mailK: "E-MAIL · VIEUX FORUM", mailT: "Notre base d'utilisateurs a fuité.", mailS: "Merci de changer votre mot de passe.",
    keyK: "VOTRE CLÉ", keyU: "vous@mail.example",
    doors: ["Vieux forum", "Messagerie", "Achats", "Caméra", "Streaming", "Banque"],
    opened: "ouvert",
    kCases: "C'EST ARRIVÉ", hCases: "Aucun serveur forcé.",
    c1y: "TESTS ADN, 2023", c1n: "≈ 14 000", c1s: "comptes ouverts avec des mots de passe fuités ailleurs",
    c2y: "MÊME SERVICE", c2n: "≈ 7 M", c2s: "personnes dont ces comptes voyaient des informations, via les cousins",
    c3y: "CAMÉRAS, 2019", c3n: "2FA", c3s: "rendue obligatoire par le fabricant, après des inconnus dans les caméras",
    kMech: "LA LISTE", hMech: "Une paire, des centaines de sites.",
    listK: "LISTE FUITÉE", bot: "Programme", botS: "un essai par adresse",
    sites: [["shop.example", "même mot de passe", 1], ["mail.example", "mot de passe unique", 0], ["camera.example", "deuxième étape", 0], ["games.example", "même mot de passe", 1]],
    open: "ouvert", stop: "bloqué",
    gKick: "CE QU'ON FAIT", gHead: "Une clé par porte.",
    aoTeam: "POUR LA FAMILLE",
    g1: "Un gestionnaire de mots de passe. Un mot de passe par site.", g2: "Deuxième étape activée, la messagerie d'abord.", g3: "Refuser les mots de passe fuités. Voir les échecs dispersés.",
    take: "Votre mot de passe ne vaut pas mieux que le site le plus faible à qui vous l'avez donné.",
    mission: "Dossier 21 : mille deux cents cousins  ·  33 : la voix dans le salon",
  },
  it: {
    kScene: "LUNEDÌ, 8:12", hScene: "Un sito che avevi dimenticato.",
    mailK: "EMAIL · VECCHIO FORUM", mailT: "Il nostro database utenti è stato rubato.", mailS: "Cambia la tua password.",
    keyK: "LA TUA CHIAVE", keyU: "tu@mail.example",
    doors: ["Vecchio forum", "Posta", "Acquisti", "Telecamera", "Streaming", "Banca"],
    opened: "aperto",
    kCases: "È SUCCESSO", hCases: "Nessun server forzato.",
    c1y: "TEST DEL DNA, 2023", c1n: "≈ 14.000", c1s: "account aperti con password rubate altrove",
    c2y: "STESSO SERVIZIO", c2n: "≈ 7 M", c2s: "persone di cui quegli account vedevano informazioni, tramite i parenti",
    c3y: "TELECAMERE, 2019", c3n: "2FA", c3s: "resa obbligatoria dal produttore, dopo sconosciuti nelle telecamere",
    kMech: "LA LISTA", hMech: "Una coppia, centinaia di siti.",
    listK: "LISTA RUBATA", bot: "Programma", botS: "un tentativo per indirizzo",
    sites: [["shop.example", "stessa password", 1], ["mail.example", "password unica", 0], ["camera.example", "secondo passaggio", 0], ["games.example", "stessa password", 1]],
    open: "aperto", stop: "bloccato",
    gKick: "COSA FARE", gHead: "Una chiave per porta.",
    aoTeam: "PER LA FAMIGLIA",
    g1: "Un gestore di password. Una password per sito.", g2: "Secondo passaggio attivo, prima la posta.", g3: "Rifiuta le password rubate. Guarda i fallimenti sparsi.",
    take: "La tua password vale quanto il sito più debole a cui l'hai data.",
    mission: "Case file 21: twelve hundred cousins  ·  33: the voice in the living room",
  },
};

/* 1. The leak notice, your key, and the doors it opens. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 11);
  const km = seg(t, a0 + 0.3, a0 + 0.9);
  panel(80, 190, 520, 120, { r: 14, fill: C.panel, stroke: C.accent, lw: 1.5, alpha: km });
  text(S.mailK, 104, 222, { size: 12, weight: 700, font: MONO, color: C.accent, spacing: "1.5px", alpha: km });
  text(S.mailT, 104, 260, { size: 20, weight: 700, font: SORA, color: C.ink, alpha: km });
  text(S.mailS, 104, 290, { size: 15, font: INTER, color: C.soft, alpha: km });
  const kk = seg(t, a1, a1 + 0.6);
  panel(80, 350, 520, 120, { r: 14, fill: C.panel2, stroke: C.warn, lw: 2, alpha: kk });
  text(S.keyK, 104, 382, { size: 12, weight: 700, font: MONO, color: C.warn, spacing: "1.5px", alpha: kk });
  text(S.keyU, 104, 418, { size: 17, font: MONO, color: C.soft, alpha: kk });
  text("Soleil2016!", 104, 450, { size: 22, weight: 700, font: MONO, color: C.ink, alpha: kk });
  S.doors.forEach((name, i) => {
    const x = 690, y = 186 + i * 64;
    const kd = seg(t, a0 + 0.6 + i * 0.15, a0 + 1.1 + i * 0.15);
    const kl = seg(t, a1 + 1 + i * 0.35, a1 + 1.6 + i * 0.35);
    const ko = i === 0 ? km : seg(t, a2 + 0.3 + i * 0.4, a2 + 0.8 + i * 0.4);
    if (kl > 0 && i > 0) line([[600, 410], [645, 410], [645, y + 26], [x, y + 26]], C.warn, 1.5, kl * 0.7, [4, 5]);
    panel(x, y, 510, 52, { r: 12, fill: C.panel, stroke: ko > 0.5 ? C.accent : C.line, lw: ko > 0.5 ? 2 : 1.5, alpha: kd });
    text(name, x + 20, y + 33, { size: 19, weight: 700, font: SORA, color: C.ink, alpha: kd });
    if (ko > 0) text(S.opened, x + 490, y + 33, { size: 13, weight: 700, font: MONO, color: C.accent, align: "right", alpha: ko });
  });
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent], [S.c2y, S.c2n, S.c2s, C.accent], [S.c3y, S.c3n, S.c3s, C.good]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 5);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 380, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 350, 330, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 24, 240 + dy, { size: 13, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 24, 320 + dy, { size: 56, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 24, 370 + dy, 300, { size: 18, lh: 25, color: C.soft, alpha: k });
  });
}

/* 3. The leaked list, the program, and the sites where it fails or opens. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const kl = seg(t, a0, a0 + 0.6);
  panel(80, 190, 380, 360, { r: 14, fill: C.panel, stroke: C.accent, lw: 1.5, alpha: kl });
  text(S.listK, 104, 222, { size: 12, weight: 700, font: MONO, color: C.accent, spacing: "1.5px", alpha: kl });
  const rows = ["a.martin@mail.example", "j.dupont@mail.example", S.keyU, "s.rossi@mail.example", "k.okafor@mail.example", "l.chen@mail.example", "m.garcia@mail.example"];
  rows.forEach((r, i) => {
    const k = seg(t, a0 + 0.4 + i * 0.25, a0 + 0.8 + i * 0.25);
    const hl = r === S.keyU;
    text(r, 104, 262 + i * 40, { size: 14, font: MONO, color: hl ? C.warn : C.soft, alpha: k });
    text(":••••••", 104 + measure(r, 14, 400, MONO), 262 + i * 40, { size: 14, font: MONO, color: C.faint, alpha: k });
  });
  const kb = seg(t, a1, a1 + 0.6);
  panel(510, 310, 220, 110, { r: 14, fill: C.panel2, stroke: C.warn, lw: 2, alpha: kb });
  text(S.bot, 620, 356, { size: 20, weight: 700, font: SORA, color: C.ink, align: "center", alpha: kb });
  text(S.botS, 620, 386, { size: 13, font: INTER, color: C.soft, align: "center", alpha: kb });
  arrow(464, 365, 506, 365, kb, C.faint, kb);
  S.sites.forEach(([site, why, ok], i) => {
    const y = 200 + i * 88;
    const k = seg(t, a1 + 0.6 + i * 0.3, a1 + 1.1 + i * 0.3);
    const kr = seg(t, a2 + 0.3 + i * 0.5, a2 + 0.8 + i * 0.5);
    line([[734, 365], [770, 365], [770, y + 36], [800, y + 36]], C.faint, 1.2, k * 0.6, [3, 4]);
    const col = kr > 0.5 ? (ok ? C.accent : C.good) : C.line;
    panel(800, y, 400, 72, { r: 12, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(site, 822, y + 30, { size: 16, weight: 700, font: MONO, color: C.ink, alpha: k });
    text(why, 822, y + 56, { size: 14, font: INTER, color: C.soft, alpha: kr });
    if (kr > 0) {
      if (ok) text(S.open, 1180, y + 44, { size: 15, weight: 700, font: MONO, color: C.accent, align: "right", alpha: kr });
      else { check(1160, y + 36, 12, C.good, kr, kr); text(S.stop, 1140, y + 42, { size: 15, weight: 700, font: MONO, color: C.good, align: "right", alpha: kr }); }
    }
  });
}

aoCreate({
  episode: 6,
  title: { en: "Ordinary Attacks · 6: one password, a thousand doors", fr: "Attaques ordinaires · 6 : un mot de passe, mille portes", it: "Attacchi ordinari · 6: una password, mille porte" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 6", fr: "ATTAQUES ORDINAIRES · ÉPISODE 6", it: "ATTACCHI ORDINARI · EPISODIO 6" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
