/* Ordinary Attacks, episode 37 (finale): defend your own house.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * A recap: no new case, the habits that came back across the series.
 */
"use strict";

const STR = {
  en: {
    kScene: "36 STORIES", hScene: "No genius. Ordinary tricks.",
    word: "ordinary attacks → ordinary defence",
    kCases: "WHAT CAME BACK", hCases: "Two habits, again and again.",
    c1y: "ONE GESTURE", c1n: "hang up, call back", c1s: "on a number you already know. It would have stopped the fake IT call, the fake CEO, the fake bank.",
    c2y: "SMALL DAMAGE", c2n: "own password + 2FA + backup", c2s: "where each account had its own password, a second factor, and a copy somewhere else.",
    kMech: "YOUR HOUSE", hMech: "Room by room.",
    rooms: [["🔑", "accounts", "manager + second factor"], ["📱", "devices", "updates on"], ["💬", "messages", "urgency = warning"], ["👪", "family", "a code word"], ["📦", "memories", "a backup out of reach"]],
    gKick: "THIS WEEKEND", gHead: "Three things, no more.",
    g1: "Turn on the second factor on your email: the key to all the others.", g2: "A family code word. Show the oldest and the youngest: hang up, call back.", g3: "Ask at work: if our data left tomorrow, who would decide?",
    aoYou: "FOR YOU", aoTeam: "FOR YOUR FAMILY", aoTech: "AT WORK",
    take: "Security is not a product. It's a few habits, shared. Thank you for following the series.",
    mission: "Season 9: Silence, the finale",
  },
  fr: {
    kScene: "36 HISTOIRES", hScene: "Aucun génie. Des ruses ordinaires.",
    word: "attaques ordinaires → défense ordinaire",
    kCases: "CE QUI REVENAIT", hCases: "Deux habitudes, encore et encore.",
    c1y: "UN SEUL GESTE", c1n: "raccrocher, rappeler", c1s: "sur un numéro qu'on connaît déjà. Il aurait arrêté le faux informaticien, la fausse directrice, la fausse banque.",
    c2y: "DES DÉGÂTS LIMITÉS", c2n: "mot de passe + 2FA + sauvegarde", c2s: "là où chaque compte avait son propre mot de passe, un deuxième facteur, et une copie ailleurs.",
    kMech: "VOTRE MAISON", hMech: "Pièce par pièce.",
    rooms: [["🔑", "comptes", "gestionnaire + 2e facteur"], ["📱", "appareils", "mises à jour activées"], ["💬", "messages", "urgence = alarme"], ["👪", "famille", "un mot de code"], ["📦", "souvenirs", "une sauvegarde hors d'atteinte"]],
    gKick: "CE WEEK-END", gHead: "Trois choses, pas plus.",
    g1: "Activer le deuxième facteur sur sa messagerie : la clé de toutes les autres.", g2: "Un mot de code en famille. Montrer aux plus âgés et aux plus jeunes : raccrocher, rappeler.", g3: "Demander au travail : si nos données sortaient demain, qui déciderait ?",
    aoYou: "POUR VOUS", aoTeam: "POUR VOTRE FAMILLE", aoTech: "AU TRAVAIL",
    take: "La sécurité n'est pas un produit. C'est quelques habitudes, partagées. Merci d'avoir suivi la série.",
    mission: "Saison 9 : Silence, la finale",
  },
  it: {
    kScene: "36 STORIE", hScene: "Nessun genio. Trucchi ordinari.",
    word: "attacchi ordinari → difesa ordinaria",
    kCases: "COSA TORNAVA", hCases: "Due abitudini, ancora e ancora.",
    c1y: "UN SOLO GESTO", c1n: "riattacca, richiama", c1s: "un numero che già conosci. Avrebbe fermato il falso tecnico, la falsa direttrice, la falsa banca.",
    c2y: "DANNI PICCOLI", c2n: "password + 2FA + backup", c2s: "dove ogni account aveva la sua password, un secondo fattore, e una copia altrove.",
    kMech: "LA TUA CASA", hMech: "Stanza per stanza.",
    rooms: [["🔑", "account", "gestore + 2° fattore"], ["📱", "dispositivi", "aggiornamenti attivi"], ["💬", "messaggi", "urgenza = allarme"], ["👪", "famiglia", "una parola d'ordine"], ["📦", "ricordi", "un backup irraggiungibile"]],
    gKick: "QUESTO FINE SETTIMANA", gHead: "Tre cose, non di più.",
    g1: "Attivare il secondo fattore sull'email: la chiave di tutte le altre.", g2: "Una parola d'ordine in famiglia. Mostrare ad anziani e giovani: riattacca, richiama.", g3: "Chiedere al lavoro: se domani uscissero i nostri dati, chi deciderebbe?",
    aoYou: "PER TE", aoTeam: "PER LA TUA FAMIGLIA", aoTech: "AL LAVORO",
    take: "La sicurezza non è un prodotto. Sono poche abitudini, condivise. Grazie per aver seguito la serie.",
    mission: "Season 9: Silence, the finale",
  },
};

/* 1. 36 episode tiles light up; then the closing idea. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 6), a2 = at(cues, 2, 9);
  for (let i = 0; i < 36; i++) {
    const c = i % 12, r = Math.floor(i / 12);
    const x = 80 + c * 94, y = 200 + r * 78;
    const k = seg(t, 0.6 + i * 0.12, 1 + i * 0.12);
    const calm = t > a2 + 0.5;
    panel(x, y, 82, 62, { r: 10, fill: calm ? "#0E1F17" : C.panel2, stroke: calm ? C.good : C.line, lw: 1.3, alpha: k });
    text(String(i + 1).padStart(2, "0"), x + 41, y + 40, { size: 20, weight: 800, font: MONO, color: calm ? C.good : C.soft, align: "center", alpha: k });
  }
  const kw = seg(t, a1 + 0.5, a1 + 1);
  text(S.word, 640, 500, { size: 26, weight: 800, font: SORA, color: t > a2 + 0.5 ? C.good : C.ink, align: "center", alpha: kw });
}

/* 2. Two habit cards. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent2], [S.c2y, S.c2n, S.c2s, C.good]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 8);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    para(num, x + 28, 300 + dy, 490, { size: 32, lh: 38, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 400 + dy, 490, { size: 19, lh: 27, color: C.soft, alpha: k });
  });
}

/* 3. A house with five rooms that light up as they are named. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 4), a2 = at(cues, 2, 11);
  const k0 = seg(t, a0 + 0.2, a0 + 0.8);
  // roof
  line([[80, 250], [640, 170], [1200, 250]], C.accent2, 3, k0);
  const starts = [a1 + 0.2, a1 + 3, a1 + 5.5, a2 + 0.2, a2 + 3];
  S.rooms.forEach(([ic, name, how], i) => {
    const x = 80 + i * 228, y = 270;
    const lit = seg(t, starts[i], starts[i] + 0.6);
    panel(x, y, 208, 250, { r: 12, fill: lit > 0.5 ? "#0E1F17" : C.panel, stroke: lit > 0.5 ? C.good : C.line, lw: 1.5, alpha: k0 });
    text(ic, x + 104, y + 70, { size: 40, weight: 400, font: INTER, align: "center", alpha: k0 * (0.35 + 0.65 * lit) });
    text(name, x + 104, y + 130, { size: 20, weight: 800, font: SORA, color: lit > 0.5 ? C.good : C.soft, align: "center", alpha: k0 });
    para(how, x + 18, y + 170, 172, { size: 16, lh: 22, color: C.ink, alpha: lit });
  });
}

aoCreate({
  episode: 37,
  title: { en: "Ordinary Attacks · 37: defend your own house", fr: "Attaques ordinaires · 37 : défendre sa propre maison", it: "Attacchi ordinari · 37: difendere la propria casa" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 37", fr: "ATTAQUES ORDINAIRES · ÉPISODE 37", it: "ATTACCHI ORDINARI · EPISODIO 37" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
