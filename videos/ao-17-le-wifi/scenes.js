/* Ordinary Attacks, episode 17: the station café Wi-Fi, seen honestly.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: HTTPS is the norm (Google Transparency Report); AFP 2024: man charged
 * over alleged fake free Wi-Fi at airports and on flights asking for email logins.
 */
"use strict";

const STR = {
  en: {
    kScene: "STATION CAFÉ, 20 MIN BEFORE THE TRAIN", hScene: "Two networks. One is a twin.",
    nets: [["Cafe-Guest", "open"], ["Cafe-Guest-5G", "open · strongest"]], wifiT: "Wi-Fi",
    portalT: "Welcome! Sign in to connect", portalE: "Email address", portalP: "Email password", portalB: "Connect",
    twin: "the café never created this network", never: "A Wi-Fi page never needs your email password.",
    kCases: "HONESTLY", hCases: "Names, not content.",
    c1y: "TODAY", c1n: "🔒 HTTPS", c1s: "almost every site is encrypted: a neighbour sees which sites, not what you read or type",
    c2y: "2024, AUSTRALIA", c2n: "fake Wi-Fi", c2s: "a man was charged over alleged twin networks in airports and on flights, asking for email logins",
    kMech: "WHAT LEAKS", hMech: "The padlock does its job.",
    seeK: "WHAT A NEIGHBOUR SEES", see1: "mail.example.com", see2: "news.example.org", see3: "bank.example.fr", hidden: "content: 🔒 encrypted",
    risk: "WHAT REALLY GOES WRONG", r1: "a twin network asking for a password", r2: "a folder shared with the whole room", r3: "auto-join of any familiar name",
    old: "“Never use public Wi-Fi”", nu: "Never type a password into a Wi-Fi page",
    aoTech: "IF YOU RUN THE WI-FI",
    gKick: "WHAT TO DO", gHead: "Ask for the exact name.",
    g1: "Ask staff for the network name. No password on a Wi-Fi page. Phone hotspot for sensitive things.", g2: "Sharing off on public networks. Company VPN for internal tools.", g3: "Guests isolated from each other. Watch for twins. Encrypted open Wi-Fi.",
    take: "Café Wi-Fi isn't the danger. A Wi-Fi page asking for your password is.",
    mission: "Side series: L'Escale  ·  Path: on the road",
  },
  fr: {
    kScene: "CAFÉ DE GARE, 20 MIN AVANT LE TRAIN", hScene: "Deux réseaux. L'un est un jumeau.",
    nets: [["Cafe-Invites", "ouvert"], ["Cafe-Invites-5G", "ouvert · meilleur signal"]], wifiT: "Wi-Fi",
    portalT: "Bienvenue ! Identifiez-vous", portalE: "Adresse e-mail", portalP: "Mot de passe de la messagerie", portalB: "Se connecter",
    twin: "le café n'a jamais créé ce réseau", never: "Une page de Wi-Fi n'a jamais besoin du mot de passe de votre messagerie.",
    kCases: "HONNÊTEMENT", hCases: "Des noms, pas le contenu.",
    c1y: "AUJOURD'HUI", c1n: "🔒 HTTPS", c1s: "presque tous les sites sont chiffrés : un voisin voit quels sites, pas ce que vous lisez ni tapez",
    c2y: "2024, AUSTRALIE", c2n: "faux Wi-Fi", c2s: "un homme inculpé pour de faux réseaux jumeaux présumés dans des aéroports et en vol, qui demandaient les identifiants de messagerie",
    kMech: "CE QUI FUIT", hMech: "Le cadenas fait son travail.",
    seeK: "CE QUE VOIT UN VOISIN", see1: "mail.example.com", see2: "news.example.org", see3: "banque.example.fr", hidden: "contenu : 🔒 chiffré",
    risk: "CE QUI TOURNE VRAIMENT MAL", r1: "un réseau jumeau qui demande un mot de passe", r2: "un dossier partagé avec toute la salle", r3: "la connexion auto à tout nom familier",
    old: "« Jamais de Wi-Fi public »", nu: "Jamais de mot de passe dans une page de Wi-Fi",
    aoTech: "SI VOUS GÉREZ LE WI-FI",
    gKick: "CE QU'ON FAIT", gHead: "Demander le nom exact.",
    g1: "Demander le nom du réseau. Aucun mot de passe sur une page de Wi-Fi. Partage de connexion pour le sensible.", g2: "Partage coupé sur les réseaux publics. VPN d'entreprise pour les outils internes.", g3: "Clients isolés entre eux. Surveiller les jumeaux. Wi-Fi ouvert chiffré.",
    take: "Le Wi-Fi du café n'est pas le danger. Une page de Wi-Fi qui demande votre mot de passe, si.",
    mission: "Hors-série : L'Escale  ·  Parcours : en déplacement",
  },
  it: {
    kScene: "BAR DELLA STAZIONE, 20 MIN PRIMA DEL TRENO", hScene: "Due reti. Una è una gemella.",
    nets: [["Bar-Ospiti", "aperta"], ["Bar-Ospiti-5G", "aperta · segnale migliore"]], wifiT: "Wi-Fi",
    portalT: "Benvenuto! Accedi per collegarti", portalE: "Indirizzo e-mail", portalP: "Password della posta", portalB: "Collegati",
    twin: "il bar non ha mai creato questa rete", never: "Una pagina di Wi-Fi non ha mai bisogno della password della tua posta.",
    kCases: "ONESTAMENTE", hCases: "Nomi, non contenuti.",
    c1y: "OGGI", c1n: "🔒 HTTPS", c1s: "quasi tutti i siti sono cifrati: un vicino vede quali siti, non cosa leggi o scrivi",
    c2y: "2024, AUSTRALIA", c2n: "finto Wi-Fi", c2s: "un uomo incriminato per presunte reti gemelle in aeroporti e in volo, che chiedevano le credenziali della posta",
    kMech: "COSA TRAPELA", hMech: "Il lucchetto fa il suo lavoro.",
    seeK: "COSA VEDE UN VICINO", see1: "mail.example.com", see2: "news.example.org", see3: "banca.example.it", hidden: "contenuto: 🔒 cifrato",
    risk: "COSA VA STORTO DAVVERO", r1: "una rete gemella che chiede una password", r2: "una cartella condivisa con tutta la sala", r3: "il collegamento automatico a nomi noti",
    old: "“Mai usare un Wi-Fi pubblico”", nu: "Mai una password in una pagina di Wi-Fi",
    aoTech: "SE GESTISCI IL WI-FI",
    gKick: "COSA FARE", gHead: "Chiedi il nome esatto.",
    g1: "Chiedi il nome della rete. Nessuna password in una pagina di Wi-Fi. Hotspot del telefono per le cose delicate.", g2: "Condivisione spenta sulle reti pubbliche. VPN aziendale per gli strumenti interni.", g3: "Ospiti isolati tra loro. Sorvegliare le gemelle. Wi-Fi aperto cifrato.",
    take: "Il Wi-Fi del bar non è il pericolo. Una pagina di Wi-Fi che chiede la tua password, sì.",
    mission: "Side series: L'Escale  ·  Path: on the road",
  },
};

/* 1. Network list, then the portal asking for the mailbox password. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  const kl = seg(t, a0 + 0.3, a0 + 0.9);
  panel(80, 180, 440, 260, { r: 14, fill: C.panel, stroke: C.line, lw: 1.5, alpha: kl });
  text(S.wifiT, 104, 216, { size: 15, weight: 700, font: MONO, color: C.faint, alpha: kl });
  S.nets.forEach(([n, s], i) => {
    const y = 250 + i * 86, k = seg(t, a0 + 1.2 + i * 1.2, a0 + 1.7 + i * 1.2);
    const pick = i === 1 && t > a1;
    panel(100, y, 400, 70, { r: 10, fill: pick ? "#1A0B10" : C.panel2, stroke: pick ? C.accent : C.line, lw: pick ? 2 : 1, alpha: k });
    text("📶  " + n, 120, y + 30, { size: 19, weight: 700, font: INTER, color: C.ink, alpha: k });
    text(s, 150, y + 54, { size: 14, font: INTER, color: C.soft, alpha: k });
  });
  const kp = seg(t, a1 + 0.4, a1 + 1);
  if (kp > 0) {
    panel(600, 180, 600, 330, { r: 14, fill: "#F2F4F8", stroke: C.line, lw: 1, alpha: kp });
    text(S.portalT, 630, 226, { size: 22, weight: 800, font: SORA, color: "#0B111C", alpha: kp });
    [[S.portalE, 270], [S.portalP, 350]].forEach(([l, y]) => {
      text(l, 630, y, { size: 14, weight: 600, font: INTER, color: "#3A4256", alpha: kp });
      panel(630, y + 10, 540, 44, { r: 8, fill: "#FFFFFF", stroke: "#B8BFCC", lw: 1, alpha: kp });
    });
    panel(630, 440, 180, 46, { r: 8, fill: "#2B6BE0", stroke: "#2B6BE0", lw: 1, alpha: kp });
    text(S.portalB, 720, 470, { size: 17, weight: 700, font: INTER, color: "#FFFFFF", align: "center", alpha: kp });
    const kw = seg(t, a2, a2 + 0.6);
    panel(596, 342, 608, 72, { r: 10, fill: "rgba(0,0,0,0)", stroke: C.accent, lw: 3, alpha: kw });
    pill(S.twin, 100, 470, { color: C.accent, stroke: C.accent, alpha: kw });
    text(S.never, 640, 572, { size: 22, weight: 800, font: SORA, color: C.warn, align: "center", alpha: seg(t, a2 + 2.5, a2 + 3.1) });
  }
}

/* 2. Honestly: good news, real risk. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.good], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 320 + dy, { size: 52, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 380 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. What a neighbour sees vs what really goes wrong; old advice vs new. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 12);
  const k0 = seg(t, a0, a0 + 0.5);
  panel(80, 180, 500, 250, { r: 14, fill: C.panel, stroke: C.good, lw: 1.5, alpha: k0 });
  text(S.seeK, 104, 216, { size: 14, weight: 700, font: MONO, color: C.good, spacing: "1.5px", alpha: k0 });
  [S.see1, S.see2, S.see3].forEach((s, i) => text(s, 104, 262 + i * 36, { size: 19, weight: 600, font: MONO, color: C.ink, alpha: seg(t, a0 + 0.6 + i * 0.4, a0 + 1 + i * 0.4) }));
  text(S.hidden, 104, 400, { size: 18, weight: 700, font: INTER, color: C.good, alpha: seg(t, a0 + 2, a0 + 2.5) });
  const k1 = seg(t, a1, a1 + 0.5);
  panel(620, 180, 580, 250, { r: 14, fill: "#1A0B10", stroke: C.accent, lw: 1.5, alpha: k1 });
  text(S.risk, 644, 216, { size: 14, weight: 700, font: MONO, color: C.accent, spacing: "1.5px", alpha: k1 });
  [S.r1, S.r2, S.r3].forEach((s, i) => {
    const k = seg(t, a1 + 1.2 + i * 2.2, a1 + 1.7 + i * 2.2);
    dot(652, 268 + i * 56, 6, C.accent, k);
    text(s, 672, 274 + i * 56, { size: 19, weight: 700, font: INTER, color: C.ink, alpha: k });
  });
  const k2 = seg(t, a2, a2 + 0.5), k3 = seg(t, a2 + 3, a2 + 3.5);
  const ow = measure(S.old, 22, 700, SORA);
  text(S.old, 640, 484, { size: 22, weight: 700, font: SORA, color: C.faint, align: "center", alpha: k2 });
  if (k3 > 0) line([[640 - ow / 2, 477], [640 - ow / 2 + ow * k3, 477]], C.accent, 3, k2);
  text(S.nu, 640, 532, { size: 24, weight: 800, font: SORA, color: C.good, align: "center", alpha: k3 });
}

aoCreate({
  episode: 17,
  title: { en: "Ordinary Attacks · 17: the station café Wi-Fi", fr: "Attaques ordinaires · 17 : le Wi-Fi du café de gare", it: "Attacchi ordinari · 17: il Wi-Fi del bar della stazione" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 17", fr: "ATTAQUES ORDINAIRES · ÉPISODE 17", it: "ATTACCHI ORDINARI · EPISODIO 17" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
