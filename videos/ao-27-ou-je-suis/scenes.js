/* Ordinary Attacks, episode 27: does someone know where I am? (unwanted trackers, stalkerware).
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Apple + Google cross-platform unwanted tracking alerts (May 2024);
 * Kaspersky State of Stalkerware 2023: 31,031 affected users of its products.
 * Safety first: no surveillance technique, only signs and a plan.
 */
"use strict";

const STR = {
  en: {
    kScene: "FOR WEEKS NOW", hScene: "He always knows where she is.",
    notifT: "Unknown tag found moving with you", notifS: "It has been near you for a while.", bag: "her bag", tag: "tag", phone: "her phone", what: "and here?",
    kCases: "IT'S NOT RARE", hCases: "Common enough to get its own alert.",
    c1y: "2024 · APPLE + GOOGLE", c1n: "one alert", c1s: "on iPhone and Android, for a tracker travelling with you",
    c2y: "2023 · ONE SECURITY VENDOR", c2n: "31,031", c2s: "users with a spying app found on their phone. The real number is likely far higher",
    kMech: "THREE WAYS", hMech: "Safety first, then the clean-up.",
    ways: [["A tag", "in your things"], ["An app", "on your phone"], ["A shared account", "still sharing your location"]],
    warn: "Removing it can warn the person who put it there",
    steps: ["Talk to someone", "Make a plan", "Then clean up"],
    gKick: "WHAT TO DO", gHead: "Never ignore the alert.",
    g1: "Never ignore a tracker alert. Check who sees your location and which devices use your accounts.", g2: "Know the helpline numbers. Listen without judging a colleague who feels watched.", g3: "Make sharing visible: who sees the location, which devices are connected.",
    take: "If you feel watched, you're not imagining it alone. Safety first, then the clean-up.",
    mission: "Side series: The Tag",
  },
  fr: {
    kScene: "DEPUIS DES SEMAINES", hScene: "Il sait toujours où elle est.",
    notifT: "Balise inconnue détectée avec vous", notifS: "Elle se trouve près de vous depuis un moment.", bag: "son sac", tag: "balise", phone: "son téléphone", what: "et ici ?",
    kCases: "CE N'EST PAS RARE", hCases: "Assez courant pour avoir son alerte.",
    c1y: "2024 · APPLE + GOOGLE", c1n: "une alerte", c1s: "sur iPhone et Android, pour une balise qui voyage avec vous",
    c2y: "2023 · UN SEUL ÉDITEUR", c2n: "31 031", c2s: "utilisateurs avec une appli espionne trouvée sur leur téléphone. Le vrai chiffre est sans doute bien plus haut",
    kMech: "TROIS CHEMINS", hMech: "La sécurité d'abord, le ménage ensuite.",
    ways: [["Une balise", "dans vos affaires"], ["Une appli", "sur votre téléphone"], ["Un compte partagé", "qui partage encore la position"]],
    warn: "Le retirer peut prévenir la personne qui l'a mis",
    steps: ["Parler à quelqu'un", "Faire un plan", "Puis le ménage"],
    gKick: "CE QU'ON FAIT", gHead: "Ne jamais ignorer l'alerte.",
    g1: "N'ignorez jamais une alerte de balise. Vérifiez qui voit votre position et quels appareils utilisent vos comptes.", g2: "Connaître les numéros d'aide. Écouter sans juger un collègue qui se sent surveillé.", g3: "Rendre le partage visible : qui voit la position, quels appareils sont connectés.",
    take: "Si vous vous sentez surveillée, vous n'êtes pas seule à l'imaginer. La sécurité d'abord, le ménage ensuite.",
    mission: "Hors-série : La Pastille",
  },
  it: {
    kScene: "DA SETTIMANE", hScene: "Lui sa sempre dov'è.",
    notifT: "Localizzatore sconosciuto con te", notifS: "È vicino a te da un po' di tempo.", bag: "la sua borsa", tag: "tag", phone: "il suo telefono", what: "e qui?",
    kCases: "NON È RARO", hCases: "Abbastanza comune da avere un avviso.",
    c1y: "2024 · APPLE + GOOGLE", c1n: "un avviso", c1s: "su iPhone e Android, per un localizzatore che viaggia con te",
    c2y: "2023 · UNA SOLA AZIENDA", c2n: "31.031", c2s: "utenti con un'app spia trovata sul telefono. Il numero vero è probabilmente molto più alto",
    kMech: "TRE STRADE", hMech: "Prima la sicurezza, poi la pulizia.",
    ways: [["Un localizzatore", "nelle tue cose"], ["Un'app", "sul telefono"], ["Un account condiviso", "che condivide ancora la posizione"]],
    warn: "Toglierlo può avvisare chi l'ha messo",
    steps: ["Parlare con qualcuno", "Fare un piano", "Poi la pulizia"],
    gKick: "COSA FARE", gHead: "Mai ignorare l'avviso.",
    g1: "Mai ignorare un avviso di localizzatore. Controlla chi vede la posizione e quali dispositivi usano i tuoi account.", g2: "Conoscere i numeri di aiuto. Ascoltare senza giudicare un collega che si sente controllato.", g3: "Rendere visibile la condivisione: chi vede la posizione, quali dispositivi sono collegati.",
    take: "Se ti senti controllata, non è solo un'impressione. Prima la sicurezza, poi la pulizia.",
    mission: "Side series: The Tag",
  },
};

/* 1. Notification, bag with a tag, phone with a question mark. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const kn = seg(t, a1 + 0.4, a1 + 0.9), dy = (1 - outCubic(kn)) * -20;
  panel(80, 190 + dy, 620, 96, { r: 18, fill: C.panel2, stroke: C.warn, lw: 2, alpha: kn });
  dot(124, 238 + dy, 14, C.warn, kn);
  text(S.notifT, 156, 230 + dy, { size: 21, weight: 800, font: SORA, color: C.ink, alpha: kn });
  text(S.notifS, 156, 262 + dy, { size: 16, color: C.soft, alpha: kn });
  const kb = seg(t, 0.8, 1.4);
  panel(120, 340, 300, 190, { r: 30, fill: "#3A2E24", stroke: "#6B5541", lw: 2, alpha: kb });
  line([[190, 340], [210, 300], [330, 300], [350, 340]], "#6B5541", 6, kb);
  text(S.bag, 270, 560, { size: 16, weight: 700, font: MONO, color: C.faint, align: "center", alpha: kb });
  const kt = seg(t, a2, a2 + 0.5), pulse = 0.5 + 0.5 * Math.sin(t * 5);
  dot(350, 490, 14 + 6 * pulse * kt, C.warn, 0.25 * kt);
  dot(350, 490, 10, C.warn, kt);
  text(S.tag, 350, 470, { size: 14, weight: 700, font: MONO, color: C.warn, align: "center", alpha: kt });
  const kp = seg(t, 0.8, 1.4);
  panel(820, 320, 180, 240, { r: 24, fill: "#0B111C", stroke: C.line, lw: 2, alpha: kp });
  text(S.phone, 910, 590, { size: 16, weight: 700, font: MONO, color: C.faint, align: "center", alpha: kp });
  const kq = seg(t, a2 + 2, a2 + 2.6);
  text("?", 910, 470, { size: 90, weight: 800, font: SORA, color: C.accent, align: "center", alpha: kq });
  text(S.what, 1050, 450, { size: 20, weight: 700, font: SORA, color: C.accent, alpha: kq });
}

/* 2. It's not rare. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 9);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 326 + dy, { size: 50, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Three ways; the warning; the order: talk, plan, clean up. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 10);
  S.ways.forEach(([h, s], i) => {
    const k = seg(t, a0 + 0.6 + i * 1.4, a0 + 1.1 + i * 1.4);
    const x = 80 + i * 380;
    panel(x, 190, 360, 120, { r: 14, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k });
    text(h, x + 24, 236, { size: 24, weight: 800, font: SORA, color: C.ink, alpha: k });
    para(s, x + 24, 270, 320, { size: 17, lh: 22, color: C.soft, alpha: k });
  });
  const kw = seg(t, a1 + 1.2, a1 + 1.7);
  panel(80, 340, 1120, 70, { r: 14, fill: "#1E1A0B", stroke: C.warn, lw: 2, alpha: kw });
  text("⚠ " + S.warn, 108, 384, { size: 22, weight: 800, font: SORA, color: C.warn, alpha: kw });
  S.steps.forEach((s, i) => {
    const k = seg(t, a2 + 1.5 + i * 1, a2 + 2 + i * 1);
    const x = 80 + i * 380;
    panel(x, 440, 360, 76, { r: 14, fill: "#0E1F17", stroke: C.good, lw: 2, alpha: k });
    text((i + 1) + ". " + s, x + 24, 486, { size: 22, weight: 800, font: SORA, color: C.good, alpha: k });
    if (i < 2) text("→", x + 370, 488, { size: 22, weight: 800, font: INTER, color: C.faint, align: "center", alpha: k });
  });
}

aoCreate({
  episode: 27,
  title: { en: "Ordinary Attacks · 27: does someone know where I am?", fr: "Attaques ordinaires · 27 : quelqu'un sait-il où je suis ?", it: "Attacchi ordinari · 27: qualcuno sa dove sono?" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 27", fr: "ATTAQUES ORDINAIRES · ÉPISODE 27", it: "ATTACCHI ORDINARI · EPISODIO 27" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
