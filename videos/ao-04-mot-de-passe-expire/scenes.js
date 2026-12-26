/* Ordinary Attacks, episode 4: the "your password has expired" text.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: 0ktapus campaign, summer 2022 (Group-IB: 9,931 credentials, 130+ organisations);
 * Twilio (163 customers); Cloudflare (76 employees texted, 3 entered credentials, no account
 * opened thanks to security keys). "Semaphore" is fictional.
 */
"use strict";

const STR = {
  en: {
    kScene: "FRIDAY, 4:30 PM", hScene: "A text from IT.",
    phoneTitle: "SEMAPHORE IT", phoneSub: "text message",
    sms: "SEMAPHORE IT: your password has expired. Sign in again before 5 pm to keep your access: semaphore-sso.example/login",
    page: "Semaphore · Sign in", user: "Username", pw: "Password", code: "Code received by text", btn: "Sign in", thanks: "Thank you. You can close this page.",
    kCases: "IT HAPPENED", hCases: "Summer 2022, one text, many companies.",
    c1y: "130+ companies", c1n: "≈ 10,000", c1s: "logins stolen, most of them with their code",
    c2y: "a communications company", c2n: "163", c2s: "customers whose data the attackers reached",
    c3y: "a network company", c3n: "3 → 0", c3s: "employees typed their password. Accounts opened: none",
    kMech: "THE RELAY", hMech: "What you type is replayed at once.",
    you: "You", fake: "Fake page", real: "Real page", attacker: "Attacker",
    l1: "password", l2: "code 482 913", l3: "session opened",
    key: "Security key", keyS: "answers the real site only",
    gKick: "WHAT TO DO", gHead: "A link in a text is never the way in.",
    g1: "Never sign in from a link in a text. Open the app.", g2: "Typed something? Tell IT now. Minutes count.", g3: "Security keys or passkeys first for the widest accounts.",
    take: "A code you can read can be read for someone else.",
    mission: "Case file 38: Your password has expired",
  },
  fr: {
    kScene: "VENDREDI, 16 H 30", hScene: "Un SMS du service informatique.",
    phoneTitle: "SEMAPHORE IT", phoneSub: "SMS",
    sms: "SEMAPHORE IT : votre mot de passe a expiré. Reconnectez-vous avant 17 h pour garder votre accès : semaphore-sso.example/login",
    page: "Semaphore · Connexion", user: "Identifiant", pw: "Mot de passe", code: "Code reçu par SMS", btn: "Se connecter", thanks: "Merci. Vous pouvez fermer cette page.",
    kCases: "C'EST ARRIVÉ", hCases: "Été 2022, un SMS, beaucoup d'entreprises.",
    c1y: "130+ entreprises", c1n: "≈ 10 000", c1s: "identifiants volés, la plupart avec leur code",
    c2y: "une entreprise de communication", c2n: "163", c2s: "clients dont les données ont été atteintes",
    c3y: "une entreprise de réseau", c3n: "3 → 0", c3s: "employés ont tapé leur mot de passe. Comptes ouverts : aucun",
    kMech: "LE RELAIS", hMech: "Ce que vous tapez est rejoué aussitôt.",
    you: "Vous", fake: "Fausse page", real: "Vraie page", attacker: "Attaquant",
    l1: "mot de passe", l2: "code 482 913", l3: "session ouverte",
    key: "Clé de sécurité", keyS: "ne répond qu'au vrai site",
    gKick: "CE QU'ON FAIT", gHead: "Un lien dans un SMS n'est jamais la porte d'entrée.",
    g1: "Jamais de connexion depuis un lien reçu par SMS. Ouvrez l'appli.", g2: "Vous avez tapé ? Prévenez l'informatique. Les minutes comptent.", g3: "Clés de sécurité ou passkeys d'abord pour les comptes les plus larges.",
    take: "Un code qu'on peut lire peut être lu pour quelqu'un d'autre.",
    mission: "Dossier 38 : votre mot de passe a expiré",
  },
  it: {
    kScene: "VENERDÌ, 16:30", hScene: "Un SMS dall'IT.",
    phoneTitle: "SEMAPHORE IT", phoneSub: "SMS",
    sms: "SEMAPHORE IT: la tua password è scaduta. Accedi di nuovo entro le 17 per mantenere l'accesso: semaphore-sso.example/login",
    page: "Semaphore · Accesso", user: "Utente", pw: "Password", code: "Codice ricevuto via SMS", btn: "Accedi", thanks: "Grazie. Puoi chiudere questa pagina.",
    kCases: "È SUCCESSO", hCases: "Estate 2022, un SMS, tante aziende.",
    c1y: "130+ aziende", c1n: "≈ 10.000", c1s: "credenziali rubate, quasi tutte con il codice",
    c2y: "un'azienda di comunicazioni", c2n: "163", c2s: "clienti i cui dati sono stati raggiunti",
    c3y: "un'azienda di rete", c3n: "3 → 0", c3s: "dipendenti hanno scritto la password. Account aperti: nessuno",
    kMech: "IL RELÈ", hMech: "Quello che scrivi viene rigiocato subito.",
    you: "Tu", fake: "Pagina falsa", real: "Pagina vera", attacker: "Attaccante",
    l1: "password", l2: "codice 482 913", l3: "sessione aperta",
    key: "Chiave di sicurezza", keyS: "risponde solo al sito vero",
    gKick: "COSA FARE", gHead: "Un link in un SMS non è mai la porta d'ingresso.",
    g1: "Mai accedere da un link ricevuto per SMS. Apri l'app.", g2: "Hai scritto qualcosa? Avvisa l'IT. I minuti contano.", g3: "Chiavi di sicurezza o passkey prima agli account più ampi.",
    take: "Un codice che si può leggere si può leggere per qualcun altro.",
    mission: "Case file 38: Your password has expired",
  },
};

/* A login form, filled progressively. */
function form(x, y, t, a, k) {
  panel(x, y, 420, 380, { r: 16, fill: C.panel, stroke: C.line, lw: 1.5, alpha: k });
  text(S.page, x + 28, y + 50, { size: 20, weight: 700, font: SORA, color: C.ink, alpha: k });
  text("semaphore-sso.example/login", x + 28, y + 76, { size: 12, font: MONO, color: C.accent, alpha: k });
  const fields = [[S.user, "j.martin"], [S.pw, "••••••••••"], [S.code, "482 913"]];
  fields.forEach(([label, val], i) => {
    const fy = y + 106 + i * 72;
    text(label, x + 28, fy, { size: 12, font: INTER, color: C.faint, alpha: k });
    panel(x + 28, fy + 10, 364, 40, { r: 8, fill: C.panel2, stroke: C.line, lw: 1, alpha: k });
    const kk = seg(t, a + i * 0.9, a + i * 0.9 + 0.6);
    const shown = val.slice(0, Math.round(val.length * kk));
    text(shown, x + 42, fy + 37, { size: 16, font: MONO, color: C.ink, alpha: k });
  });
  panel(x + 28, y + 320, 364, 40, { r: 8, fill: C.accent2, stroke: false, alpha: k });
  text(S.btn, x + 210, y + 346, { size: 15, weight: 700, font: INTER, color: "#07090F", align: "center", alpha: k });
}

/* 1. The text, then the page. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 11);
  aoPhone(120, 190, t, [{ s: S.sms, a: a0 + 0.8, from: "SEMAPHORE IT", warn: true }], { title: S.phoneTitle, sub: S.phoneSub, h: 430, alpha: seg(t, a0, a0 + 0.5) });
  const kf = seg(t, a1, a1 + 0.5);
  if (kf > 0) form(560, 190, t, a1 + 1.2, kf);
  const kt = seg(t, a2, a2 + 0.5);
  if (kt > 0) {
    panel(560, 190, 420, 380, { r: 16, fill: C.panel, stroke: C.good, lw: 1.5, alpha: kt });
    check(770, 330, 30, C.good, kt, kt);
    text(S.thanks, 770, 420, { size: 17, font: INTER, color: C.ink, align: "center", alpha: kt });
  }
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent], [S.c2y, S.c2n, S.c2s, C.accent], [S.c3y, S.c3n, S.c3s, C.accent2]];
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

/* 3. The relay: you → fake page → attacker → real page; then the key that breaks the chain. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 5), a2 = at(cues, 2, 9);
  const k0 = seg(t, a0, a0 + 0.6);
  const boxes = [[80, S.you, C.accent2], [370, S.fake, C.accent], [660, S.attacker, C.accent], [950, S.real, C.good]];
  boxes.forEach(([x, label, col], i) => {
    const k = seg(t, a0 + i * 0.4, a0 + i * 0.4 + 0.5);
    panel(x, 240, 250, 90, { r: 14, fill: C.panel, stroke: col, lw: 2, alpha: k });
    text(label, x + 125, 293, { size: 22, weight: 700, font: SORA, color: col, align: "center", alpha: k });
    if (i < 3) arrow(x + 254, 285, x + 286, 285, seg(t, a0 + 1.4 + i * 0.3, a0 + 2 + i * 0.3), C.faint, k);
  });
  // what travels along the chain
  const items = [[S.l1, a0 + 2.6], [S.l2, a1 + 0.6], [S.l3, a1 + 3]];
  items.forEach(([s, a], i) => {
    const k = seg(t, a, a + 0.5);
    const p = seg(t, a, a + 2.2);
    const x = 140 + p * 600;
    const c = i === 2 ? C.good : C.accent;
    pill(s, x, 380 + i * 50, { color: c, stroke: c, alpha: k });
  });
  // the key: a red cross on the fake page link and a direct link you → real page
  const kk = seg(t, a2, a2 + 0.6);
  if (kk > 0) {
    cross(352, 285, 18, C.accent, kk, kk);
    line([[205, 330], [205, 560], [1075, 560], [1075, 334]], C.good, 2.5, kk);
    panel(470, 528, 340, 64, { r: 12, fill: C.panel2, stroke: C.good, lw: 2, alpha: kk });
    text(S.key, 640, 556, { size: 18, weight: 700, font: SORA, color: C.good, align: "center", alpha: kk });
    text(S.keyS, 640, 578, { size: 13, font: INTER, color: C.soft, align: "center", alpha: kk });
  }
}

aoCreate({
  episode: 4,
  title: { en: "Ordinary Attacks · 4: your password has expired", fr: "Attaques ordinaires · 4 : votre mot de passe a expiré", it: "Attacchi ordinari · 4: la tua password è scaduta" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 4", fr: "ATTAQUES ORDINAIRES · ÉPISODE 4", it: "ATTACCHI ORDINARI · EPISODIO 4" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
