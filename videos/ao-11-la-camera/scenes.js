/* Ordinary Attacks, episode 11: the living-room camera.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Mirai, 2016 (≈60 factory credentials; Dyn outage, 21 Oct 2016, CISA TA16-288A);
 * Verkada, March 2021 (150,000+ customer cameras visible through a support account, FTC 2024).
 * The family is fictional (BREACH season 10).
 */
"use strict";

const STR = {
  en: {
    kScene: "SUNDAY, 9:14 PM", hScene: "Who else is looking?",
    app: "HomeCam", appSub: "notifications",
    n1: "New sign-in to your account", n1b: "Kraków, PL · Chrome on Windows", n2: "Living room · motion detected",
    live: "LIVE · LIVING ROOM", viewers: "2 viewers",
    kCases: "IT HAPPENED", hCases: "Factory passwords, and the maker's keys.",
    c1y: "2016, CAMERAS AND RECORDERS", c1n: "≈ 60", c1s: "factory passwords were enough to take over hundreds of thousands of devices, and knock big websites offline",
    c2y: "2021, A CAMERA MAKER", c2n: "150,000+", c2s: "customer cameras visible from a single support account",
    kMech: "THREE KEYS, AND A FOURTH", hMech: "A camera has more keys than you think.",
    keys: [["Factory password", "admin / admin"], ["Account password", "reused elsewhere?"], ["Shares", "old phone · babysitter · flatmate"]],
    cloud: "The maker's cloud", cloudS: "not yours to control",
    ctrl: "What you control: password + 2nd step · shares · where it points",
    gKick: "WHAT TO DO", gHead: "Know who has the keys.",
    g1: "Unique password, second step, updates on.", g2: "Once a year: who is the camera shared with?", g3: "Cameras on their own network. Never open to the internet.",
    aoTeam: "FOR THE FAMILY",
    take: "A camera is a window. Know who has the keys.",
    mission: "Season 10 · 3. The living-room camera",
  },
  fr: {
    kScene: "DIMANCHE, 21 H 14", hScene: "Qui d'autre regarde ?",
    app: "HomeCam", appSub: "notifications",
    n1: "Nouvelle connexion à votre compte", n1b: "Cracovie, PL · Chrome sous Windows", n2: "Salon · mouvement détecté",
    live: "EN DIRECT · SALON", viewers: "2 spectateurs",
    kCases: "C'EST ARRIVÉ", hCases: "Des mots de passe d'usine, et les clés du fabricant.",
    c1y: "2016, CAMÉRAS ET ENREGISTREURS", c1n: "≈ 60", c1s: "mots de passe d'usine ont suffi pour prendre des centaines de milliers d'appareils, et faire tomber de grands sites",
    c2y: "2021, UN FABRICANT DE CAMÉRAS", c2n: "150 000+", c2s: "caméras de clients visibles depuis un seul compte de support",
    kMech: "TROIS CLÉS, ET UNE QUATRIÈME", hMech: "Une caméra a plus de clés qu'on ne croit.",
    keys: [["Mot de passe d'usine", "admin / admin"], ["Mot de passe du compte", "réutilisé ailleurs ?"], ["Partages", "vieux téléphone · baby-sitter · coloc"]],
    cloud: "Le nuage du fabricant", cloudS: "pas entre vos mains",
    ctrl: "Ce que vous contrôlez : mot de passe + 2e étape · partages · où elle regarde",
    gKick: "CE QU'ON FAIT", gHead: "Savoir qui a les clés.",
    g1: "Mot de passe unique, deuxième étape, mises à jour.", g2: "Une fois par an : avec qui la caméra est partagée ?", g3: "Caméras sur leur propre réseau. Jamais ouvertes sur Internet.",
    aoTeam: "POUR LA FAMILLE",
    take: "Une caméra est une fenêtre. Sachez qui en a les clés.",
    mission: "Saison 10 · 3. La caméra du salon",
  },
  it: {
    kScene: "DOMENICA, 21:14", hScene: "Chi altro sta guardando?",
    app: "HomeCam", appSub: "notifiche",
    n1: "Nuovo accesso al tuo account", n1b: "Cracovia, PL · Chrome su Windows", n2: "Salotto · movimento rilevato",
    live: "IN DIRETTA · SALOTTO", viewers: "2 spettatori",
    kCases: "È SUCCESSO", hCases: "Password di fabbrica, e le chiavi del produttore.",
    c1y: "2016, TELECAMERE E REGISTRATORI", c1n: "≈ 60", c1s: "password di fabbrica sono bastate per prendere centinaia di migliaia di dispositivi, e far cadere grandi siti",
    c2y: "2021, UN PRODUTTORE DI TELECAMERE", c2n: "150.000+", c2s: "telecamere di clienti visibili da un solo account di assistenza",
    kMech: "TRE CHIAVI, E UNA QUARTA", hMech: "Una telecamera ha più chiavi di quanto pensi.",
    keys: [["Password di fabbrica", "admin / admin"], ["Password dell'account", "riutilizzata altrove?"], ["Condivisioni", "vecchio telefono · tata · coinquilino"]],
    cloud: "Il cloud del produttore", cloudS: "non lo controlli tu",
    ctrl: "Cosa controlli: password + 2° passaggio · condivisioni · dove guarda",
    gKick: "COSA FARE", gHead: "Sapere chi ha le chiavi.",
    g1: "Password unica, secondo passaggio, aggiornamenti attivi.", g2: "Una volta all'anno: con chi è condivisa la telecamera?", g3: "Telecamere su una rete separata. Mai aperte su Internet.",
    aoTeam: "PER LA FAMIGLIA",
    take: "Una telecamera è una finestra. Sappi chi ne ha le chiavi.",
    mission: "Season 10 · 3. The living-room camera",
  },
};

/* A tiny camera glyph. */
function camGlyph(x, y, s, col, k) {
  panel(x - s, y - s * 0.6, s * 1.5, s * 1.2, { r: s * 0.2, fill: C.panel2, stroke: col, lw: 2, alpha: k });
  dot(x - s * 0.25, y, s * 0.32, col, k);
  line([[x + s * 0.5, y - s * 0.3], [x + s, y - s * 0.55], [x + s, y + s * 0.55], [x + s * 0.5, y + s * 0.3]], col, 2, k);
}

/* 1. The notification, the live view, the second viewer. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  aoPhone(80, 170, t, [
    { s: S.n1 + " · " + S.n1b, a: a0 + 1, from: S.app, warn: true },
    { s: S.n2, a: a1 + 0.4, from: S.app },
  ], { title: S.app, sub: S.appSub, w: 340, h: 420, alpha: seg(t, a0, a0 + 0.5) });
  const kv = seg(t, a1, a1 + 0.7), X = 470, Y = 190, W = 720, H = 380;
  if (kv > 0) {
    panel(X, Y, W, H, { r: 14, fill: "#0B111C", stroke: C.line, lw: 1.5, alpha: kv });
    // the room: window, sofa, rug, toys
    panel(X + 70, Y + 60, 160, 120, { r: 6, fill: "#132036", stroke: C.line, lw: 1, alpha: kv });
    panel(X + 300, Y + 190, 300, 90, { r: 18, fill: "#1B2740", stroke: false, alpha: kv });
    panel(X + 290, Y + 160, 320, 50, { r: 18, fill: "#222F4C", stroke: false, alpha: kv });
    panel(X + 160, Y + 300, 420, 40, { r: 20, fill: "#16233A", stroke: false, alpha: kv });
    dot(X + 220, Y + 312, 12, C.warn, kv * 0.8);
    panel(X + 250, Y + 300, 26, 22, { r: 4, fill: C.accent2, stroke: false, alpha: kv * 0.8 });
    const blink = Math.floor(t * 1.5) % 2 === 0 ? 1 : 0.3;
    dot(X + 26, Y + 26, 6, C.accent, kv * blink);
    text(S.live, X + 42, Y + 31, { size: 13, weight: 700, font: MONO, color: C.ink, alpha: kv });
    const ke = seg(t, a2 - 0.4, a2 + 0.3);
    if (ke > 0) {
      panel(X + W - 190, Y + 14, 170, 32, { r: 16, fill: "#2A0E16", stroke: C.accent, lw: 1.5, alpha: ke });
      text("◉ " + S.viewers, X + W - 105, Y + 36, { size: 14, weight: 700, font: MONO, color: C.accent, align: "center", alpha: ke });
    }
  }
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent], [S.c2y, S.c2n, S.c2s, C.warn]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 8);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 330 + dy, { size: 64, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. The camera in the middle, its keys around it, the cloud behind. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 11);
  const cx = 640, cy = 340;
  const kc = seg(t, a0, a0 + 0.5);
  camGlyph(cx, cy, 44, C.accent2, kc);
  const starts = [a0 + 1.2, a1, a1 + 2.4];
  const pos = [[80, 200], [80, 400], [860, 200]];
  S.keys.forEach(([h, s], i) => {
    const k = seg(t, starts[i], starts[i] + 0.5), [x, y] = pos[i];
    line([[x < cx ? x + 340 : x, y + 45], [x < cx ? cx - 60 : cx + 60, cy]], C.warn, 1.5, k * 0.7);
    panel(x, y, 340, 90, { r: 12, fill: C.panel, stroke: C.warn, lw: 1.5, alpha: k });
    text(h, x + 22, y + 38, { size: 20, weight: 800, font: SORA, color: C.ink, alpha: k });
    text(s, x + 22, y + 66, { size: 15, font: INTER, color: C.soft, alpha: k });
  });
  const kd = seg(t, a2, a2 + 0.6);
  if (kd > 0) {
    panel(860, 400, 340, 90, { r: 12, fill: "#0B111C", stroke: C.faint, lw: 1.5, dash: [6, 6], alpha: kd });
    line([[860, 445], [cx + 60, cy]], C.faint, 1.5, kd * 0.7, [6, 6]);
    text(S.cloud, 882, 438, { size: 20, weight: 800, font: SORA, color: C.soft, alpha: kd });
    text(S.cloudS, 882, 466, { size: 14, font: MONO, color: C.faint, alpha: kd });
  }
  const kk = seg(t, a2 + 3, a2 + 3.6);
  if (kk > 0) {
    panel(80, 530, 1120, 54, { r: 12, fill: C.panel, stroke: C.good, lw: 1.5, alpha: kk });
    check(110, 557, 12, C.good, kk, kk);
    text(S.ctrl, 134, 563, { size: 17, weight: 700, font: INTER, color: C.ink, alpha: kk });
  }
}

aoCreate({
  episode: 11,
  title: { en: "Ordinary Attacks · 11: the living-room camera", fr: "Attaques ordinaires · 11 : la caméra du salon", it: "Attacchi ordinari · 11: la telecamera del salotto" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 11", fr: "ATTAQUES ORDINAIRES · ÉPISODE 11", it: "ATTACCHI ORDINARI · EPISODIO 11" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
