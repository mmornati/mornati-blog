/* Ordinary Attacks, episode 35: other people's scripts.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: British Airways 2018 (ICO fine £20 M, 2020); polyfill.io (June 2024,
 * 100,000+ sites per Sansec); hijacked browser extensions (Christmas 2024).
 */
"use strict";

const STR = {
  en: {
    kScene: "THE PAGE", hScene: "One page, dozens of guests.",
    url: "shop.example/payment", card: "card number", pay: "Pay",
    srcs: ["statistics", "chat", "advertising", "fonts", "tag manager", "A/B testing"], reads: "can read what you type",
    kCases: "TWO STORIES", hCases: "A few lines from somewhere else.",
    c1y: "2018 · AN AIRLINE", c1n: "£20 M", c1s: "fine, after a few added lines copied customers' cards for about two weeks",
    c2y: "2024 · A FREE SCRIPT", c2n: "100,000+ sites", c2s: "loaded it; it changed owner and started sending some visitors elsewhere",
    kMech: "BORROWED CODE", hMech: "Fetched again on every visit.",
    yours: "your site", theirs: "their server", every: "every visit", changed: "changed tonight, for everyone",
    ext: "browser extension", extUp: "update pushed overnight",
    gKick: "WHAT TO DO", gHead: "Invite only the guests you know.",
    g1: "Few browser extensions. Pay with a virtual card or your bank's app.", g2: "List the outside scripts on important pages. Remove the unused ones.", g3: "Host what you need. Lock it with a fingerprint. Limit what a page may load.",
    take: "Every script on your page is a guest with the keys. Invite only those you know.",
    mission: "Case file 34: the stowaway",
  },
  fr: {
    kScene: "LA PAGE", hScene: "Une page, des dizaines d'invités.",
    url: "boutique.exemple/paiement", card: "numéro de carte", pay: "Payer",
    srcs: ["statistiques", "discussion", "publicité", "polices", "gestionnaire de balises", "tests A/B"], reads: "peut lire ce que vous tapez",
    kCases: "DEUX HISTOIRES", hCases: "Quelques lignes venues d'ailleurs.",
    c1y: "2018 · UNE COMPAGNIE AÉRIENNE", c1n: "20 M£", c1s: "d'amende, après quelques lignes ajoutées qui ont copié les cartes des clients pendant environ deux semaines",
    c2y: "2024 · UN SCRIPT GRATUIT", c2n: "100 000+ sites", c2s: "le chargeaient ; il a changé de propriétaire et s'est mis à envoyer certains visiteurs ailleurs",
    kMech: "DU CODE EMPRUNTÉ", hMech: "Récupéré à chaque visite.",
    yours: "votre site", theirs: "leur serveur", every: "à chaque visite", changed: "modifié cette nuit, pour tous",
    ext: "extension de navigateur", extUp: "mise à jour poussée dans la nuit",
    gKick: "CE QU'ON FAIT", gHead: "N'inviter que ceux qu'on connaît.",
    g1: "Peu d'extensions. Payer avec une carte virtuelle ou l'appli de sa banque.", g2: "Lister les scripts extérieurs des pages importantes. Retirer les inutiles.", g3: "Héberger soi-même. Verrouiller par empreinte. Limiter ce qu'une page charge.",
    take: "Chaque script sur votre page est un invité qui a les clés. N'invitez que ceux que vous connaissez.",
    mission: "Dossier 34 : le passager clandestin",
  },
  it: {
    kScene: "LA PAGINA", hScene: "Una pagina, decine di ospiti.",
    url: "negozio.esempio/pagamento", card: "numero della carta", pay: "Paga",
    srcs: ["statistiche", "assistenza", "pubblicità", "caratteri", "tag manager", "test A/B"], reads: "può leggere quello che scrivi",
    kCases: "DUE STORIE", hCases: "Poche righe venute da fuori.",
    c1y: "2018 · UNA COMPAGNIA AEREA", c1n: "20 M£", c1s: "di multa, dopo poche righe aggiunte che hanno copiato le carte dei clienti per circa due settimane",
    c2y: "2024 · UNO SCRIPT GRATUITO", c2n: "100.000+ siti", c2s: "lo caricavano; ha cambiato proprietario e ha iniziato a mandare alcuni visitatori altrove",
    kMech: "CODICE IN PRESTITO", hMech: "Ripreso a ogni visita.",
    yours: "il tuo sito", theirs: "il loro server", every: "a ogni visita", changed: "cambiato stanotte, per tutti",
    ext: "estensione del browser", extUp: "aggiornamento spinto di notte",
    gKick: "COSA FARE", gHead: "Invitare solo chi conosci.",
    g1: "Poche estensioni. Pagare con una carta virtuale o l'app della banca.", g2: "Elencare gli script esterni delle pagine importanti. Togliere quelli inutili.", g3: "Ospitare in casa. Bloccare con un'impronta. Limitare cosa carica una pagina.",
    take: "Ogni script sulla tua pagina è un ospite con le chiavi. Invita solo quelli che conosci.",
    mission: "Case file 34: the stowaway",
  },
};

/* 1. A payment form; third-party scripts attach to it; one reads the field. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, 0.6, 1.1);
  panel(80, 190, 500, 340, { r: 14, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k0 });
  panel(80, 190, 500, 40, { r: 14, fill: C.panel2, alpha: k0 });
  text("🔒 " + S.url, 100, 216, { size: 14, weight: 600, font: MONO, color: C.soft, alpha: k0 });
  text(S.card, 110, 280, { size: 15, weight: 700, font: INTER, color: C.soft, alpha: k0 });
  panel(110, 295, 440, 52, { r: 10, fill: C.panel2, stroke: C.accent2, lw: 1.5, alpha: k0 });
  const typed = Math.min(16, Math.max(0, Math.floor((t - 1.5) * 4)));
  const digits = "4970 1234 5678 9012".replace(/ /g, "").slice(0, typed).replace(/(.{4})/g, "$1 ").trim();
  text(digits, 128, 330, { size: 20, weight: 700, font: MONO, color: C.ink, alpha: k0 });
  panel(110, 440, 200, 52, { r: 10, fill: C.accent2, alpha: k0 });
  text(S.pay, 210, 473, { size: 19, weight: 800, font: SORA, color: "#07090F", align: "center", alpha: k0 });
  S.srcs.forEach((s, i) => {
    const k = seg(t, a1 + 0.2 + i * 0.35, a1 + 0.6 + i * 0.35);
    const y = 200 + i * 56;
    const bad = i === 5 && t > a2 + 0.5;
    panel(700, y, 300, 44, { r: 10, fill: bad ? "#1A0B10" : C.panel2, stroke: bad ? C.accent : C.warn, lw: 1.5, alpha: k });
    text("</> " + s, 716, y + 28, { size: 15, weight: 700, font: MONO, color: bad ? C.accent : C.warn, alpha: k });
    line([[700, y + 22], [580, 320]], bad ? C.accent : C.line, bad ? 2.5 : 1, k * (bad ? 1 : 0.6));
  });
  text("⚠ " + S.reads, 700, 560, { size: 18, weight: 800, font: SORA, color: C.accent, alpha: seg(t, a2 + 0.8, a2 + 1.3) });
}

/* 2. Two stories. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.warn], [S.c2y, S.c2n, S.c2s, C.accent]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 10);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 326 + dy, { size: 46, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Your site fetches from their server on every visit; it changes; extensions too. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 10);
  const k0 = seg(t, a0 + 0.3, a0 + 0.8);
  const bad = t > a1 + 1;
  panel(80, 200, 300, 90, { r: 14, fill: C.panel2, stroke: C.accent2, lw: 2, alpha: k0 });
  text(S.yours, 230, 253, { size: 22, weight: 800, font: SORA, color: C.accent2, align: "center", alpha: k0 });
  panel(800, 200, 380, 90, { r: 14, fill: bad ? "#1A0B10" : C.panel2, stroke: bad ? C.accent : C.warn, lw: 2, alpha: k0 });
  text(S.theirs, 990, 253, { size: 22, weight: 800, font: SORA, color: bad ? C.accent : C.warn, align: "center", alpha: k0 });
  // packets flowing on every visit
  line([[380, 245], [800, 245]], C.line, 2, k0);
  for (let i = 0; i < 4; i++) {
    const p = ((t * 0.6 + i / 4) % 1);
    dot(800 - p * 420, 245, 6, bad ? C.accent : C.warn, k0 * seg(t, a0 + 1, a0 + 1.5));
  }
  text(S.every, 590, 228, { size: 15, weight: 700, font: MONO, color: C.faint, align: "center", alpha: k0 });
  text("⚠ " + S.changed, 990, 320, { size: 16, weight: 800, font: MONO, color: C.accent, align: "center", alpha: seg(t, a1 + 1, a1 + 1.5) });
  const ke = seg(t, a2 + 0.3, a2 + 0.8);
  panel(80, 400, 1100, 90, { r: 14, fill: C.panel, stroke: C.line, lw: 1.5, alpha: ke });
  text("🧩 " + S.ext, 110, 453, { size: 21, weight: 800, font: SORA, color: C.ink, alpha: ke });
  pill("⚠ " + S.extUp, 1150, 445, { size: 15, align: "right", color: C.accent, stroke: C.accent, alpha: seg(t, a2 + 1.5, a2 + 2) });
}

aoCreate({
  episode: 35,
  title: { en: "Ordinary Attacks · 35: other people's scripts", fr: "Attaques ordinaires · 35 : les scripts des autres", it: "Attacchi ordinari · 35: gli script degli altri" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 35", fr: "ATTAQUES ORDINAIRES · ÉPISODE 35", it: "ATTACCHI ORDINARI · EPISODIO 35" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
