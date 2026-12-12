/* Ordinary Attacks, episode 3: who is connected to your home router.
 * Uses ../engine/engine.js and ../ao-commun/ao.js.
 * Facts: Raptor Train botnet, disrupted September 2024 (DOJ: more than 200,000 consumer
 * devices); FBI PSA I-050725-PSA, May 2025 (end-of-life routers rented out as proxies).
 * The family and the "ESP-7C41" plug come from BREACH season 10 (fictional).
 */
"use strict";

const DEVICES = ["phone", "phone", "phone", "laptop", "laptop", "tablet", "tv", "console", "speaker", "printer", "camera", "bulb", "plug"];

const STR = {
  en: {
    kScene: "SUNDAY EVENING", hScene: "Twelve devices. The router sees thirteen.",
    names: { phone: "Phone", laptop: "Laptop", tablet: "Tablet", tv: "TV", console: "Console", speaker: "Speaker", printer: "Printer", camera: "Camera", bulb: "Bulb", plug: "ESP-7C41" },
    known: "known", unknown: "? unknown",
    kCases: "IT HAPPENED", hCases: "Hijacked homes, working internet.",
    c1y: "September 2024", c1n: "200,000+", c1s: "home devices hijacked and used to hide attacks, shut down by the FBI",
    c2y: "May 2025", c2n: "old routers", c2s: "rented out to criminals, who hide behind the owners' address",
    c3y: "both cases", c3n: "0", c3s: "visible sign for the owners. The internet still worked.",
    kMech: "THE FRONT DOOR", hMech: "Four ways it stays open.",
    house: "HOME", net: "INTERNET",
    d1: "Admin password from the guide", d2: "Doors opened automatically (UPnP)", d3: "Short Wi-Fi code (WPS)", d4: "No updates for years",
    aoTeam: "FOR THE HOUSEHOLD",
    gKick: "WHAT TO DO", gHead: "Ten minutes, once.",
    g1: "New admin password, WPS and UPnP off, updates on.", g2: "Smart devices on the guest network. Check the list each season.", g3: "Replace routers that no longer get updates.",
    take: "You can only protect what you know you have.",
    mission: "Season 10 · 1. The inventory  ·  2. The router",
  },
  fr: {
    kScene: "DIMANCHE SOIR", hScene: "Douze appareils. La box en voit treize.",
    names: { phone: "Téléphone", laptop: "Ordinateur", tablet: "Tablette", tv: "Télé", console: "Console", speaker: "Enceinte", printer: "Imprimante", camera: "Caméra", bulb: "Ampoule", plug: "ESP-7C41" },
    known: "connu", unknown: "? inconnu",
    kCases: "C'EST ARRIVÉ", hCases: "Des maisons détournées, Internet qui marche.",
    c1y: "septembre 2024", c1n: "200 000+", c1s: "appareils domestiques détournés pour cacher des attaques, démantelés par le FBI",
    c2y: "mai 2025", c2n: "vieux routeurs", c2s: "loués à des criminels qui se cachent derrière l'adresse des propriétaires",
    c3y: "dans les deux cas", c3n: "0", c3s: "signe visible pour les propriétaires. Internet marchait toujours.",
    kMech: "LA PORTE D'ENTRÉE", hMech: "Quatre façons de la laisser ouverte.",
    house: "MAISON", net: "INTERNET",
    d1: "Mot de passe admin de la notice", d2: "Portes ouvertes toutes seules (UPnP)", d3: "Code Wi-Fi court (WPS)", d4: "Aucune mise à jour depuis des années",
    aoTeam: "POUR LA FAMILLE",
    gKick: "CE QU'ON FAIT", gHead: "Dix minutes, une fois.",
    g1: "Nouveau mot de passe admin, WPS et UPnP coupés, mises à jour activées.", g2: "Objets connectés sur le réseau invités. La liste, chaque saison.", g3: "Remplacez les routeurs qui ne sont plus mis à jour.",
    take: "On ne protège que ce qu'on sait avoir.",
    mission: "Saison 10 · 1. L'inventaire  ·  2. La box",
  },
  it: {
    kScene: "DOMENICA SERA", hScene: "Dodici dispositivi. Il router ne vede tredici.",
    names: { phone: "Telefono", laptop: "Portatile", tablet: "Tablet", tv: "TV", console: "Console", speaker: "Altoparlante", printer: "Stampante", camera: "Telecamera", bulb: "Lampadina", plug: "ESP-7C41" },
    known: "noto", unknown: "? sconosciuto",
    kCases: "È SUCCESSO", hCases: "Case dirottate, Internet che funziona.",
    c1y: "settembre 2024", c1n: "200.000+", c1s: "dispositivi domestici dirottati per nascondere attacchi, smantellati dall'FBI",
    c2y: "maggio 2025", c2n: "vecchi router", c2s: "affittati a criminali che si nascondono dietro l'indirizzo dei proprietari",
    c3y: "in entrambi i casi", c3n: "0", c3s: "segni visibili per i proprietari. Internet funzionava ancora.",
    kMech: "LA PORTA D'INGRESSO", hMech: "Quattro modi di lasciarla aperta.",
    house: "CASA", net: "INTERNET",
    d1: "Password admin del manuale", d2: "Porte aperte da sole (UPnP)", d3: "Codice Wi-Fi corto (WPS)", d4: "Nessun aggiornamento da anni",
    aoTeam: "PER LA FAMIGLIA",
    gKick: "COSA FARE", gHead: "Dieci minuti, una volta.",
    g1: "Nuova password admin, WPS e UPnP spenti, aggiornamenti accesi.", g2: "Oggetti connessi sulla rete ospiti. La lista, ogni stagione.", g3: "Sostituisci i router che non ricevono più aggiornamenti.",
    take: "Si protegge solo quello che si sa di avere.",
    mission: "Season 10 · 1. The inventory  ·  2. The router",
  },
};

/* 1. Counting: twelve known devices, then the thirteenth. */
function sScene(t, d, cues) {
  aoHead(S.kScene, S.hScene, t);
  const a0 = at(cues, 0, 0.6), a1 = at(cues, 1, 6), a2 = at(cues, 2, 8);
  DEVICES.forEach((dev, i) => {
    const last = i === 12;
    const a = last ? a1 + 0.2 : a0 + 0.8 + i * 0.35;
    const k = seg(t, a, a + 0.4);
    const col = i % 5, row = Math.floor(i / 5);
    const x = 80 + col * 226, y = 200 + row * 112;
    panel(x, y + (1 - outCubic(k)) * 10, 206, 92, { r: 14, fill: C.panel, stroke: last ? C.accent : C.line, lw: last ? 2 : 1, alpha: k });
    text(S.names[dev], x + 20, y + 42, { size: 20, weight: 700, font: last ? MONO : SORA, color: last ? C.accent : C.ink, alpha: k });
    text(last ? S.unknown : S.known, x + 20, y + 70, { size: 13, font: INTER, color: last ? C.accent : C.faint, alpha: k });
    if (!last) check(x + 182, y + 26, 14, C.good, seg(t, a + 0.2, a + 0.6), k);
  });
  // the counter
  const n = Math.min(12, Math.floor(clamp((t - a0 - 0.8) / 0.35 + 1, 0, 12)));
  const shown = t >= a1 + 0.2 ? 13 : n;
  text(String(shown), 1180, 580, { size: 80, weight: 800, font: SORA, color: shown === 13 ? C.accent : C.ink, align: "right", alpha: seg(t, a0 + 0.8, a0 + 1.2) });
  highlight(80 + 2 * 226, 200 + 2 * 112, 206, 92, seg(t, a2, a2 + 0.8), C.accent);
}

/* 2. It happened. */
function sCases(t, d, cues) {
  aoHead(S.kCases, S.hCases, t);
  const cards = [[S.c1y, S.c1n, S.c1s], [S.c2y, S.c2n, S.c2s], [S.c3y, S.c3n, S.c3s]];
  cards.forEach(([year, num, sub], i) => {
    const a = at(cues, i, 0.6 + i * 5);
    const k = seg(t, a + 0.2, a + 0.8);
    const x = 80 + i * 380, dy = (1 - outCubic(k)) * 14;
    panel(x, 200 + dy, 350, 330, { r: 16, fill: C.panel, stroke: i === 2 ? C.accent2 : C.accent, lw: 1.5, alpha: k });
    text(year, x + 24, 240 + dy, { size: 13, weight: 600, font: MONO, color: C.faint, spacing: "1px", alpha: k });
    text(num, x + 24, 320 + dy, { size: num.length > 9 ? 40 : 56, weight: 800, font: SORA, color: i === 2 ? C.accent2 : C.accent, alpha: k });
    para(sub, x + 24, 370 + dy, 300, { size: 18, lh: 25, color: C.soft, alpha: k });
  });
}

/* 3. The front door: a house, a door to the internet, four ways it stays open. */
function sMechanism(t, d, cues) {
  aoHead(S.kMech, S.hMech, t);
  const a0 = at(cues, 0, 0.6);
  const k0 = seg(t, a0, a0 + 0.6);
  // house outline
  line([[100, 330], [250, 220], [400, 330], [400, 560], [100, 560], [100, 330]], C.accent2, 2.5, k0);
  text(S.house, 250, 450, { size: 16, weight: 700, font: MONO, color: C.accent2, align: "center", spacing: "2px", alpha: k0 });
  // the router = the door on the right wall
  panel(384, 440, 32, 80, { r: 4, fill: C.panel2, stroke: C.warn, lw: 2, alpha: k0 });
  // internet cloud on the far right
  text(S.net, 1120, 600, { size: 14, weight: 700, font: MONO, color: C.faint, align: "center", spacing: "2px", alpha: k0 });
  packets(420, 480, 1100, 480, t, { n: 4, period: 2.2, color: C.faint, alpha: k0 * 0.6 });
  // four reasons
  const items = [[S.d1, 1], [S.d2, 2], [S.d3, 2], [S.d4, 3]];
  items.forEach(([s, ci], i) => {
    const a = at(cues, ci, 3 + ci * 3) + (i === 2 ? 2.5 : 0);
    const k = seg(t, a, a + 0.5);
    const y = 220 + i * 84;
    panel(500, y + (1 - outCubic(k)) * 10, 560, 64, { r: 12, fill: C.panel, stroke: C.accent, lw: 1.5, alpha: k });
    text(s, 528, y + 40 + (1 - outCubic(k)) * 10, { size: 20, weight: 600, font: SORA, color: C.ink, alpha: k });
    line([[420, 470], [500, y + 32]], C.accent, 1.5, k * 0.6, [4, 5]);
  });
}

aoCreate({
  episode: 3,
  title: { en: "Ordinary Attacks · 3: who is on your router?", fr: "Attaques ordinaires · 3 : qui est sur votre box ?", it: "Attacchi ordinari · 3: chi c'è sul tuo router?" },
  kicker: { en: "ORDINARY ATTACKS · EPISODE 3", fr: "ATTAQUES ORDINAIRES · ÉPISODE 3", it: "ATTACCHI ORDINARI · EPISODIO 3" },
  langs: ["en", "fr", "it"],
  strings: STR,
  poster: "scene",
  scenes: { scene: sScene, cases: sCases, mechanism: sMechanism, gestures: aoGestures(), outro: aoOutro() },
});
