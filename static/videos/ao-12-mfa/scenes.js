/* Ordinary Attacks, episode 12: two-factor is not magic.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Uber, September 2022 (push requests, then a WhatsApp message posing as IT);
 * Storm-2372 (Microsoft, February 2025): fake meeting invitations carrying a device code.
 */
"use strict";

const STR = {
  en: {
    kScene: "1:03 AM", hScene: "Approve this sign-in?",
    phoneT: "Sign-in request", phoneS: "you didn't start it",
    req: "Approve sign-in?", deny: "No", ok: "Yes",
    msgFrom: "IT Support", msg: "Hi, IT support here. There's a bug. Just approve it and it'll stop.",
    count: "requests refused",
    kCases: "IT HAPPENED", hCases: "Inside, with the second factor.",
    c1y: "2022, RIDE-HAILING COMPANY", c1n: "1 tap", c1s: "after a burst of requests and a message from \"IT support\". The attacker was inside",
    c2y: "2025, FAKE MEETING INVITATIONS", c2n: "1 code", c2s: "typed on the real sign-in page opened the account to the attacker, second factor included",
    kMech: "WHAT IT PROVES", hMech: "That you were there. Not what you approved.",
    tiers: [["Code by text · Yes button", "can be given away: tiredness, trust", "accent"], ["Number to match", "better: you must see the screen", "warn"], ["Passkey · security key", "only answers the real site", "good"]],
    gKick: "WHAT TO DO", gHead: "Approve only what you started.",
    g1: "A request you didn't start? Refuse and report. Never type a code someone sent you.", g2: "Real IT never asks you to approve. Say it. One simple way to report.", g3: "Passkeys or number matching. Alert on bursts. Block unused flows.",
    take: "Approve only what you started. Never type a code someone sent you.",
    mission: "Case file 04: the \"Approve\" button  ·  Case file 45: the meeting's code",
  },
  fr: {
    kScene: "1 H 03", hScene: "Approuver cette connexion ?",
    phoneT: "Demande de connexion", phoneS: "vous ne l'avez pas lancée",
    req: "Approuver la connexion ?", deny: "Non", ok: "Oui",
    msgFrom: "Support informatique", msg: "Bonjour, ici le support. Il y a un bug. Approuvez et ça s'arrêtera.",
    count: "demandes refusées",
    kCases: "C'EST ARRIVÉ", hCases: "Dedans, avec le deuxième facteur.",
    c1y: "2022, SERVICE DE VTC", c1n: "1 clic", c1s: "après une rafale de demandes et un message du «\u00a0support\u00a0». L'attaquant était dedans",
    c2y: "2025, FAUSSES INVITATIONS", c2n: "1 code", c2s: "tapé sur la vraie page de connexion a ouvert le compte à l'attaquant, deuxième facteur compris",
    kMech: "CE QU'IL PROUVE", hMech: "Que vous étiez là. Pas ce que vous approuviez.",
    tiers: [["Code par SMS · bouton Oui", "peut être donné : fatigue, confiance", "accent"], ["Nombre à recopier", "mieux : il faut voir l'écran", "warn"], ["Clé d'accès · clé de sécurité", "ne répond qu'au vrai site", "good"]],
    gKick: "CE QU'ON FAIT", gHead: "N'approuver que ce qu'on a lancé.",
    g1: "Une demande pas lancée par vous ? Refuser, signaler. Jamais de code reçu.", g2: "Le vrai support ne demande jamais d'approuver. Le dire. Un moyen simple de signaler.", g3: "Clés d'accès ou nombres à recopier. Alerte sur les rafales. Bloquer les flux inutiles.",
    take: "N'approuvez que ce que vous avez lancé. Ne tapez jamais un code qu'on vous a envoyé.",
    mission: "Dossier 04 : le bouton «\u00a0Approuver\u00a0»  ·  Dossier 45 : le code de la réunion",
  },
  it: {
    kScene: "1:03", hScene: "Approvare questo accesso?",
    phoneT: "Richiesta di accesso", phoneS: "non l'hai avviata tu",
    req: "Approvare l'accesso?", deny: "No", ok: "Sì",
    msgFrom: "Assistenza IT", msg: "Ciao, è l'assistenza. C'è un problema. Approva e smetterà.",
    count: "richieste rifiutate",
    kCases: "È SUCCESSO", hCases: "Dentro, con il secondo fattore.",
    c1y: "2022, AZIENDA DI TRASPORTO", c1n: "1 tocco", c1s: "dopo una raffica di richieste e un messaggio dell'\"assistenza\". L'attaccante era dentro",
    c2y: "2025, FALSI INVITI", c2n: "1 codice", c2s: "digitato sulla vera pagina di accesso ha aperto l'account all'attaccante, secondo fattore compreso",
    kMech: "COSA DIMOSTRA", hMech: "Che c'eri. Non cosa approvavi.",
    tiers: [["Codice SMS · pulsante Sì", "si può cedere: stanchezza, fiducia", "accent"], ["Numero da ricopiare", "meglio: devi vedere lo schermo", "warn"], ["Passkey · chiave di sicurezza", "risponde solo al sito vero", "good"]],
    gKick: "COSA FARE", gHead: "Approva solo quello che hai avviato.",
    g1: "Una richiesta che non hai avviato? Rifiuta e segnala. Mai digitare un codice ricevuto.", g2: "La vera assistenza non chiede mai di approvare. Ditelo. Un modo semplice per segnalare.", g3: "Passkey o numeri da ricopiare. Allarme sulle raffiche. Bloccare i flussi inutili.",
    take: "Approva solo quello che hai avviato tu. Non digitare mai un codice che qualcuno ti ha mandato.",
    mission: "Case file 04: the \"Approve\" button  ·  Case file 45: the meeting's code",
  },
};

/* 1. The burst of requests, the counter, then "IT support". */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 9);
  const kp = seg(t, a0, a0 + 0.5);
  const X = 80, Y = 170, W = 360, H = 420;
  panel(X, Y, W, H, { r: 34, fill: "#0A0E18", stroke: C.line, lw: 2, alpha: kp });
  panel(X + 12, Y + 14, W - 24, H - 28, { r: 24, fill: C.panel, stroke: false, alpha: kp });
  text(S.phoneT, X + W / 2, Y + 66, { size: 15, weight: 700, font: INTER, color: C.ink, align: "center", alpha: kp });
  text(S.phoneS, X + W / 2, Y + 86, { size: 12, font: MONO, color: C.faint, align: "center", alpha: kp });
  // the request card, pulsing with each new request
  const L1 = atEnd(cues, 1, a1 + 3) - a1;
  const n = t < a0 + 2 ? 0 : t < a1 ? 1 : Math.min(15, 1 + Math.floor((t - a1) / Math.max(0.2, L1 / 14)));
  const kr = seg(t, a0 + 1.2, a0 + 1.6);
  const pulse = n > 1 && t < a1 + L1 ? 1 + 0.03 * Math.max(0, 1 - ((t - a1) % (L1 / 14)) * 4) : 1;
  if (kr > 0) {
    const cw = 290 * pulse, cx = X + (W - cw) / 2;
    panel(cx, Y + 120, cw, 130, { r: 16, fill: C.panel2, stroke: C.accent, lw: 1.5, alpha: kr });
    text(S.req, X + W / 2, Y + 162, { size: 19, weight: 800, font: SORA, color: C.ink, align: "center", alpha: kr });
    panel(cx + 20, Y + 190, cw / 2 - 30, 42, { r: 10, fill: "#2A0E16", stroke: C.accent, lw: 1.2, alpha: kr });
    text(S.deny, cx + 20 + (cw / 2 - 30) / 2, Y + 217, { size: 16, weight: 700, font: INTER, color: C.accent, align: "center", alpha: kr });
    panel(cx + cw / 2 + 10, Y + 190, cw / 2 - 30, 42, { r: 10, fill: "#0E2A1E", stroke: C.good, lw: 1.2, alpha: kr });
    text(S.ok, cx + cw / 2 + 10 + (cw / 2 - 30) / 2, Y + 217, { size: 16, weight: 700, font: INTER, color: C.good, align: "center", alpha: kr });
  }
  const km = seg(t, a2, a2 + 0.5);
  if (km > 0) {
    const lines = wrap(S.msg, 270, 14, 400, INTER), bh = lines.length * 20 + 22;
    text(S.msgFrom, X + 38, Y + 290, { size: 11, font: MONO, color: C.faint, alpha: km });
    panel(X + 34, Y + 298, 296, bh, { r: 14, fill: "#123B47", stroke: C.warn, lw: 1.5, alpha: km });
    lines.forEach((l, i) => text(l, X + 48, Y + 324 + i * 20, { size: 14, font: INTER, color: C.ink, alpha: km }));
  }
  const kc = seg(t, a1, a1 + 0.4);
  if (kc > 0) {
    text(String(n), 760, 380, { size: 160, weight: 800, font: SORA, color: C.accent, align: "center", alpha: kc });
    text(S.count, 760, 430, { size: 20, font: MONO, color: C.soft, align: "center", alpha: kc });
  }
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s, C.accent], [S.c2y, S.c2n, S.c2s, C.warn]];
  cards.forEach(([year, num, sub, col], i) => {
    const a = at(cues, i, 0.6 + i * 7);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 570, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 550, 320, { r: 16, fill: C.panel, stroke: col, lw: 1.5, alpha: k });
    text(year, x + 28, 244 + dy, { size: 14, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 28, 330 + dy, { size: 64, weight: 800, font: SORA, color: col, alpha: k });
    para(sub, x + 28, 390 + dy, 490, { size: 20, lh: 28, color: C.soft, alpha: k });
  });
}

/* 3. Three kinds of second factor, from the one you can give away to the one you can't. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a1 = at(cues, 1, 5), a2 = at(cues, 2, 11);
  const L1 = atEnd(cues, 1, a1 + 6) - a1;
  const starts = [a1 + 0.2, a1 + L1 * 0.7, a2 + 0.2];
  S.tiers.forEach(([h, s, c], i) => {
    const k = seg(t, starts[i], starts[i] + 0.6), y = 200 + i * 125, dx = (1 - outCubic(k)) * 20;
    const col = C[c];
    panel(80 + dx, y, 1120, 105, { r: 14, fill: C.panel, stroke: col, lw: i === 2 ? 2.5 : 1.5, alpha: k });
    panel(80 + dx, y, 10, 105, { r: 4, fill: col, stroke: false, alpha: k });
    text(h, 120 + dx, y + 48, { size: 26, weight: 800, font: SORA, color: C.ink, alpha: k });
    text(s, 120 + dx, y + 82, { size: 17, font: INTER, color: col, alpha: k });
    if (i === 2) check(1150 + dx, y + 52, 22, C.good, k, k);
    else text(i === 0 ? "✕" : "~", 1150 + dx, y + 64, { size: 34, weight: 800, font: SORA, color: col, align: "center", alpha: k });
  });
}

aoCreate({
  episode: 12,
  title: { en: "Ordinary Attacks · 12: two-factor is not magic", fr: "Attaques ordinaires · 12 : la double authentification n'est pas magique", it: "Attacchi ordinari · 12: l'autenticazione a due fattori non è magia" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 12", fr: "ATTAQUES ORDINAIRES · ÉPISODE 12", it: "ATTACCHI ORDINARI · EPISODIO 12" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "mechanism",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
