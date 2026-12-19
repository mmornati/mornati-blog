/* Ordinary Attacks, episode 0: the series manifesto.
 * Uses ../engine/engine.js and ../ao-commun/ao.js (series theme, aoGestures, aoOutro).
 * Figures: Verizon DBIR 2026 (human element in 62% of breaches); M&S, April 2025
 * (about £300 million, help desk impersonation).
 */
"use strict";

const STR = {
  en: {
    kFilm: "WHAT FILMS SHOW", hFilm: "The film hacker…", real: "…and real life",
    call: "A phone call", callSub: "“Hi, it's IT. I need your code.”",
    sms: "A text message", smsSub: "“Your parcel is waiting: €1.99”",
    key: "A forgotten key", keySub: "left in an old commit",
    kNum: "THE NUMBERS", hNum: "People are the way in.",
    n1: "of breaches involve a person: a click, a call, a mistake", n1src: "Verizon DBIR 2026",
    n2: "lost by a UK retailer after a call to its help desk", n2src: "Marks & Spencer, April 2025",
    kSeries: "THE SERIES", hSeries: "One real situation per episode.",
    arcs: ["People, the way in", "Passwords & accounts", "At home", "AI at work", "Company systems", "The day it happens"],
    every: "every two days · 38 episodes · EN / FR / IT",
    kFormat: "EACH EPISODE", hFormat: "Same structure, every time.",
    steps: ["The scene", "What really happened", "How it works", "Why it works", "The signs"],
    gKick: "WHAT TO DO", gHead: "Three levels, three gestures max.",
    g1: "What you can do tonight, at home.", g2: "What to ask of your team or company.", g3: "The rule or setting that closes the door.",
    take: "Most attacks are ordinary. Most defence is too.",
    mission: "Every episode links to its mission",
  },
  fr: {
    kFilm: "CE QUE MONTRENT LES FILMS", hFilm: "Le pirate de cinéma…", real: "…et la vraie vie",
    call: "Un appel", callSub: "« Bonjour, ici le support. Il me faut votre code. »",
    sms: "Un SMS", smsSub: "« Votre colis vous attend : 1,99 € »",
    key: "Une clé oubliée", keySub: "dans un vieux commit",
    kNum: "LES CHIFFRES", hNum: "L'humain est la porte d'entrée.",
    n1: "des fuites impliquent une personne : un clic, un appel, une erreur", n1src: "Verizon DBIR 2026",
    n2: "perdus par une enseigne britannique après un appel à son support", n2src: "Marks & Spencer, avril 2025",
    kSeries: "LA SÉRIE", hSeries: "Une situation réelle par épisode.",
    arcs: ["L'humain, porte d'entrée", "Mots de passe et comptes", "À la maison", "L'IA au bureau", "Les systèmes de l'entreprise", "Le jour où ça arrive"],
    every: "tous les deux jours · 38 épisodes · FR / EN / IT",
    kFormat: "CHAQUE ÉPISODE", hFormat: "La même structure, à chaque fois.",
    steps: ["La scène", "Ce qui s'est passé", "Le mécanisme", "Pourquoi ça marche", "Les signaux"],
    gKick: "CE QU'ON FAIT", gHead: "Trois niveaux, trois gestes maximum.",
    g1: "Ce que vous pouvez faire ce soir, chez vous.", g2: "Ce qu'il faut demander à votre équipe.", g3: "La règle ou le réglage qui ferme la porte.",
    take: "La plupart des attaques sont ordinaires. La plupart des défenses aussi.",
    mission: "Chaque épisode renvoie à sa mission",
  },
  it: {
    kFilm: "QUELLO CHE MOSTRANO I FILM", hFilm: "L'hacker dei film…", real: "…e la vita vera",
    call: "Una telefonata", callSub: "“Ciao, sono l'IT. Mi serve il tuo codice.”",
    sms: "Un SMS", smsSub: "“Il tuo pacco ti aspetta: 1,99 €”",
    key: "Una chiave dimenticata", keySub: "in un vecchio commit",
    kNum: "I NUMERI", hNum: "Le persone sono la porta d'ingresso.",
    n1: "delle violazioni coinvolge una persona: un clic, una chiamata, un errore", n1src: "Verizon DBIR 2026",
    n2: "persi da una catena britannica dopo una chiamata all'help desk", n2src: "Marks & Spencer, aprile 2025",
    kSeries: "LA SERIE", hSeries: "Una situazione reale per episodio.",
    arcs: ["Le persone, la porta", "Password e account", "A casa", "L'IA al lavoro", "I sistemi dell'azienda", "Il giorno in cui succede"],
    every: "ogni due giorni · 38 episodi · IT / EN / FR",
    kFormat: "OGNI EPISODIO", hFormat: "La stessa struttura, ogni volta.",
    steps: ["La scena", "Cosa è successo", "Come funziona", "Perché funziona", "I segnali"],
    gKick: "COSA FARE", gHead: "Tre livelli, al massimo tre gesti.",
    g1: "Quello che puoi fare stasera, a casa.", g2: "Quello da chiedere al tuo team.", g3: "La regola o l'impostazione che chiude la porta.",
    take: "La maggior parte degli attacchi è ordinaria. Anche delle difese.",
    mission: "Ogni episodio rimanda alla sua missione",
  },
};

/* 1. The film hacker vs real life. */
function sFilm(t, d, cues) {
  aoHead(S.kFilm, S.hFilm, t);
  const a1 = at(cues, 1, 5);
  // the "film" screen: green text raining, then crossed out
  const fx = 80, fy = 190, fw = 460, fh = 380;
  panel(fx, fy, fw, fh, { r: 12, fill: "#020604", stroke: "#123", lw: 1.5 });
  ctx.save(); rr(fx, fy, fw, fh, 12); ctx.clip();
  const R = rng(7);
  for (let c = 0; c < 22; c++) {
    const speed = 60 + R() * 120, off = R() * 400;
    for (let r = 0; r < 14; r++) {
      const y = fy + ((off + t * speed + r * 26) % (fh + 40)) - 20;
      const ch = "01ABCDEF#$%&"[Math.floor((R() * 12 + t * 3 + r) % 12)];
      text(ch, fx + 14 + c * 20, y, { size: 16, font: MONO, color: "#2BE36B", alpha: 0.25 + 0.6 * ((r % 5) / 5) });
    }
  }
  ctx.restore();
  const kx = seg(t, a1 - 0.2, a1 + 0.6);
  if (kx > 0) {
    ctx.save(); ctx.globalAlpha = kx * 0.55; ctx.fillStyle = C.bg; rr(fx, fy, fw, fh, 12); ctx.fill(); ctx.restore();
    cross(fx + fw / 2, fy + fh / 2, 70, C.accent, kx);
  }
  // real life: three ordinary things
  text(S.real, 620, 220, { size: 24, weight: 700, font: SORA, color: C.accent2, alpha: seg(t, a1, a1 + 0.5) });
  [[S.call, S.callSub], [S.sms, S.smsSub], [S.key, S.keySub]].forEach(([h, s], i) => {
    const k = seg(t, a1 + 0.5 + i * 0.9, a1 + 1.1 + i * 0.9);
    aoCard(620, 250 + i * 110, 580, 96, h, null, { alpha: k, titleSize: 22 });
    text(s, 640, 250 + i * 110 + 76, { size: 16, font: INTER, color: C.soft, alpha: k });
  });
}

/* 2. The numbers. */
function sNumbers(t, d, cues) {
  aoHead(S.kNum, S.hNum, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5);
  const k1 = seg(t, a0 + 0.4, a0 + 2.6);
  panel(80, 200, 540, 330, { r: 16, fill: C.panel, stroke: C.line, alpha: seg(t, a0, a0 + 0.5) });
  aoNumber(62, 120, 330, k1, null, { size: 120, suffix: " %" });
  para(S.n1, 120, 390, 460, { size: 20, lh: 28, color: C.ink, alpha: seg(t, a0 + 1, a0 + 1.6) });
  text(S.n1src, 120, 500, { size: 13, font: MONO, color: C.faint, alpha: seg(t, a0 + 1, a0 + 1.6) });
  const k2 = seg(t, a1 + 0.3, a1 + 2.6);
  panel(660, 200, 540, 330, { r: 16, fill: C.panel, stroke: k2 > 0.3 ? C.accent : C.line, alpha: seg(t, a1, a1 + 0.5) });
  aoNumber(300, 700, 330, k2, null, { size: 110, prefix: "£", suffix: "M" });
  para(S.n2, 700, 390, 460, { size: 20, lh: 28, color: C.ink, alpha: seg(t, a1 + 1, a1 + 1.6) });
  text(S.n2src, 700, 500, { size: 13, font: MONO, color: C.faint, alpha: seg(t, a1 + 1, a1 + 1.6) });
}

/* 3. The series: six arcs. */
function sSeries(t, d, cues) {
  aoHead(S.kSeries, S.hSeries, t);
  const a1 = at(cues, 1, 4.5);
  const cols = [C.accent, C.warn, C.good, C.accent2, "#A78BFA", "#FF8A5B"];
  S.arcs.forEach((name, i) => {
    const k = seg(t, a1 + i * 0.6, a1 + 0.5 + i * 0.6);
    const x = 80 + (i % 3) * 380, y = 200 + Math.floor(i / 3) * 170;
    panel(x, y + (1 - outCubic(k)) * 12, 350, 140, { r: 16, fill: C.panel, stroke: cols[i], lw: 1.5, alpha: 0.15 + 0.85 * k });
    text(String(i + 1), x + 24, y + 56 + (1 - outCubic(k)) * 12, { size: 40, weight: 800, font: SORA, color: cols[i], alpha: k });
    para(name, x + 24, y + 98 + (1 - outCubic(k)) * 12, 300, { size: 21, lh: 26, weight: 700, font: SORA, color: C.ink, alpha: k });
  });
  text(S.every, 640, 580, { size: 16, font: MONO, color: C.soft, align: "center", alpha: seg(t, at(cues, 0, 0.6) + 1.2, at(cues, 0, 0.6) + 1.8) });
}

/* 4. The structure of an episode: five steps, revealed with the voice. */
function sFormat(t, d, cues) {
  aoHead(S.kFormat, S.hFormat, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 4), a2 = at(cues, 2, 9);
  const when = [a0 + 0.3, a1 + 0.2, a1 + 1.4, a1 + 2.8, a2 + 0.2];
  const x0 = 120, x1 = 1160, y = 360;
  const kLine = seg(t, a0 + 0.2, a2 + 0.8);
  line([[x0, y], [x1, y]], C.line, 3, 0.8);
  line(partial([[x0, y], [x1, y]], kLine), C.accent, 3, 0.9);
  S.steps.forEach((s, i) => {
    const x = x0 + i * (x1 - x0) / 4;
    const k = seg(t, when[i], when[i] + 0.5);
    dot(x, y, 14 * outBack(k), i === 0 ? C.accent : C.accent2, k);
    text(String(i + 1), x, y + 5, { size: 14, weight: 800, font: SORA, color: C.bg, align: "center", alpha: k });
    const lines = wrap(s, 200, 22, 700, SORA);
    lines.forEach((l, j) => text(l, x, (i % 2 ? y + 70 : y - 60 - (lines.length - 1) * 28) + j * 28, { size: 22, weight: 700, font: SORA, color: C.ink, align: "center", alpha: k }));
  });
}

aoCreate({
  episode: 0,
  title: { en: "Ordinary Attacks · Episode 0", fr: "Attaques ordinaires · Épisode 0", it: "Attacchi ordinari · Episodio 0" },
  kicker: { en: "ORDINARY ATTACKS", fr: "ATTAQUES ORDINAIRES", it: "ATTACCHI ORDINARI" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "film",
  scenes: { film: sFilm, numbers: sNumbers, series: sSeries, format: sFormat, gestures: aoGestures(), outro: aoOutro() },
});
