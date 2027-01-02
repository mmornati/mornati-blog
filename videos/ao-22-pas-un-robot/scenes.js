/* Ordinary Attacks, episode 22: "I'm not a robot... now paste this" (ClickFix).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Microsoft Threat Intelligence, "Think before you ClickFix" (Aug 2025).
 * No real command is ever shown.
 */
"use strict";

const STR = {
  en: {
    kScene: "TICKETS · 2 SEATS", hScene: "Just a robot check.",
    site: "concert-tickets.example", robot: "I'm not a robot", step: "To finish the check:",
    keys: [["⊞ Win", "R"], ["Ctrl", "V"], ["Enter"]], clip: "CLIPBOARD (copied silently)", hidden: "a command that downloads and runs a program", thief: "password thief installed, by you",
    kCases: "IT HAPPENS", hCases: "The trick spread fast.",
    c1y: "2024 · MICROSOFT", c1n: "first seen", c1s: "in emails with fake error pages asking to paste a “fix”",
    c2y: "SINCE THEN", c2n: "fake checks", c2s: "on real, hacked websites, to steal passwords and take control of computers",
    kMech: "YOUR HANDS", hMech: "The site can't. So it asks you.",
    m: ["the page", "your clipboard", "the run window", "a program"], mSub: ["button copies", "you paste", "it runs", "it steals"],
    rule: "No real check ever asks you to paste something into your computer.",
    gKick: "WHAT TO DO", gHead: "Keys + paste = close the page.",
    g1: "A page asks you to press keys and paste something? Close it.", g2: "Say the rule out loud. Make reporting a strange page easy, no shame.", g3: "Restrict the run box and scripts for everyday accounts. Watch what starts after a paste.",
    take: "A website that asks you to paste a command is not checking you. It's using you.",
    mission: "Side series: The Clipboard",
  },
  fr: {
    kScene: "BILLETTERIE · 2 PLACES", hScene: "Juste une vérification anti-robot.",
    site: "billets-concert.example", robot: "Je ne suis pas un robot", step: "Pour terminer la vérification :",
    keys: [["⊞ Win", "R"], ["Ctrl", "V"], ["Entrée"]], clip: "PRESSE-PAPIERS (copié en silence)", hidden: "une commande qui télécharge et lance un programme", thief: "voleur de mots de passe installé, par vous",
    kCases: "ÇA ARRIVE", hCases: "La ruse s'est vite répandue.",
    c1y: "2024 · MICROSOFT", c1n: "repérée", c1s: "dans des e-mails avec de fausses pages d'erreur qui demandent de coller une « réparation »",
    c2y: "DEPUIS", c2n: "faux contrôles", c2s: "sur de vrais sites piratés, pour voler des mots de passe et prendre la main sur des ordinateurs",
    kMech: "VOS MAINS", hMech: "Le site ne peut pas. Alors il vous demande.",
    m: ["la page", "le presse-papiers", "la fenêtre Exécuter", "un programme"], mSub: ["le bouton copie", "vous collez", "elle exécute", "il vole"],
    rule: "Aucune vraie vérification ne vous demande de coller quelque chose dans votre ordinateur.",
    gKick: "CE QU'ON FAIT", gHead: "Touches + coller = on ferme la page.",
    g1: "Une page demande d'appuyer sur des touches et de coller ? Fermez-la.", g2: "Dire la règle à voix haute. Signaler une page bizarre facilement, sans honte.", g3: "Limiter Exécuter et les scripts pour les comptes courants. Surveiller ce qui démarre après un collage.",
    take: "Un site qui vous demande de coller une commande ne vous vérifie pas. Il se sert de vous.",
    mission: "Hors-série : Le Presse-papiers",
  },
  it: {
    kScene: "BIGLIETTI · 2 POSTI", hScene: "Solo una verifica anti-robot.",
    site: "biglietti-concerto.example", robot: "Non sono un robot", step: "Per finire la verifica:",
    keys: [["⊞ Win", "R"], ["Ctrl", "V"], ["Invio"]], clip: "APPUNTI (copiato in silenzio)", hidden: "un comando che scarica e avvia un programma", thief: "ladro di password installato, da te",
    kCases: "SUCCEDE", hCases: "Il trucco si è diffuso in fretta.",
    c1y: "2024 · MICROSOFT", c1n: "individuato", c1s: "in e-mail con finte pagine di errore che chiedono di incollare una “correzione”",
    c2y: "DA ALLORA", c2n: "finti controlli", c2s: "su veri siti violati, per rubare password e prendere il controllo dei computer",
    kMech: "LE TUE MANI", hMech: "Il sito non può. Allora chiede a te.",
    m: ["la pagina", "gli appunti", "la finestra Esegui", "un programma"], mSub: ["il pulsante copia", "tu incolli", "lei esegue", "lui ruba"],
    rule: "Nessuna verifica vera ti chiede di incollare qualcosa nel tuo computer.",
    gKick: "COSA FARE", gHead: "Tasti + incolla = chiudi la pagina.",
    g1: "Una pagina chiede di premere tasti e incollare? Chiudila.", g2: "Dire la regola ad alta voce. Segnalare una pagina strana facilmente, senza vergogna.", g3: "Limitare Esegui e gli script per gli account normali. Controllare cosa parte dopo un incolla.",
    take: "Un sito che ti chiede di incollare un comando non ti sta verificando. Ti sta usando.",
    mission: "Side series: The Clipboard",
  },
};

function keycap(s, x, y, a) {
  const w = Math.max(64, measure(s, 20, 700, MONO) + 28);
  panel(x, y, w, 54, { r: 8, fill: "#E9EDF5", stroke: "#9AA3B5", lw: 2, alpha: a });
  text(s, x + w / 2, y + 35, { size: 20, weight: 700, font: MONO, color: "#0B111C", align: "center", alpha: a });
  return w;
}

/* 1. Captcha, keys, clipboard. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  panel(80, 180, 540, 330, { r: 14, fill: "#F2F4F8", stroke: C.line, lw: 1, alpha: k0 });
  text(S.site, 104, 214, { size: 14, weight: 600, font: MONO, color: "#6A7386", alpha: k0 });
  const tick = t > a0 + 2.5;
  panel(104, 240, 472, 76, { r: 8, fill: "#FFFFFF", stroke: "#C9CFDB", lw: 1.5, alpha: k0 });
  panel(124, 262, 32, 32, { r: 4, fill: tick ? "#2B6BE0" : "#FFFFFF", stroke: "#6A7386", lw: 2, alpha: k0 });
  if (tick) text("✓", 140, 287, { size: 22, weight: 800, font: INTER, color: "#FFFFFF", align: "center", alpha: k0 });
  text(S.robot, 172, 286, { size: 20, weight: 600, font: INTER, color: "#0B111C", alpha: k0 });
  const k1 = seg(t, a1, a1 + 0.5);
  text(S.step, 104, 360, { size: 18, weight: 700, font: INTER, color: "#0B111C", alpha: k1 });
  let x = 104;
  S.keys.forEach((grp, i) => {
    const kg = seg(t, a1 + 0.8 + i * 0.9, a1 + 1.2 + i * 0.9);
    grp.forEach((s, j) => {
      x += keycap(s, x, 390, kg) + 6;
      if (j < grp.length - 1) { text("+", x + 3, 425, { size: 20, weight: 700, font: INTER, color: "#6A7386", alpha: kg }); x += 20; }
    });
    x += 12;
  });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(640, 180, 560, 160, { r: 12, fill: "#0B111C", stroke: C.warn, lw: 1.5, alpha: k2 });
  text(S.clip, 664, 216, { size: 13, weight: 700, font: MONO, color: C.faint, spacing: "1px", alpha: k2 });
  para("▮▮▮▮▮▮ ▮▮▮▮ ▮▮▮▮▮▮▮▮ ▮▮▮", 664, 260, 510, { size: 18, lh: 24, font: MONO, color: C.warn, alpha: k2 });
  para(S.hidden, 664, 300, 510, { size: 16, lh: 22, color: C.soft, alpha: k2 });
  const k3 = seg(t, a2 + 2.5, a2 + 3);
  panel(640, 370, 560, 80, { r: 12, fill: "#1A0B10", stroke: C.accent, lw: 2, alpha: k3 });
  para(S.thief, 664, 404, 520, { size: 20, lh: 26, weight: 800, font: SORA, color: C.accent, alpha: k3 });
}

/* 2. It happens. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 320 + dy, { size: 46, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 380 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Chain page → clipboard → run → program; the rule. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const w = 250, gap = 40;
  S.m.forEach((s, i) => {
    const k = seg(t, (i === 0 ? a0 : a1) + 0.3 + i * 0.8, (i === 0 ? a0 : a1) + 0.8 + i * 0.8);
    const x = 80 + i * (w + gap), col = i === 3 ? C.accent : C.accent2;
    panel(x, 230, w, 120, { r: 14, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(s, x + w / 2, 280, { size: 20, weight: 800, font: SORA, color: C.ink, align: "center", alpha: k });
    text(S.mSub[i], x + w / 2, 318, { size: 15, weight: 600, font: MONO, color: i === 3 ? C.accent : C.soft, align: "center", alpha: k });
    if (i < 3) text("→", x + w + gap / 2, 300, { size: 26, weight: 800, font: INTER, color: C.faint, align: "center", alpha: k });
  });
  const k2 = seg(t, a2, a2 + 0.5);
  panel(80, 420, 1120, 90, { r: 14, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: k2 });
  para(S.rule, 110, 458, 1060, { size: 24, lh: 30, weight: 800, font: SORA, color: C.good, alpha: k2 });
}

aoCreate({
  episode: 22,
  title: { en: "Ordinary Attacks · 22: “I'm not a robot… now paste this”", fr: "Attaques ordinaires · 22 : « Je ne suis pas un robot… collez ceci »", it: "Attacchi ordinari · 22: “Non sono un robot… incolla questo”" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 22", fr: "ATTAQUES ORDINAIRES · ÉPISODE 22", it: "ATTACCHI ORDINARI · EPISODIO 22" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
