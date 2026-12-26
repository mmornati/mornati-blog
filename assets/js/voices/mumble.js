/**
 * Marmonnements : une petite voix synthétique par personnage, calculée dans le navigateur.
 * Les voyelles suivent le texte, les consonnes viennent du goût de chacun : on reconnaît le débit
 * et l'humeur de la phrase, jamais les mots.
 */
const RATE = 32000;

// Résonances de la bouche (Hz) pour chaque voyelle ; la quatrième valeur marque les voyelles nasales.
const VOWELS = {
  a: [740, 1350, 2500, 0], E: [560, 1800, 2550, 0], e: [390, 2100, 2700, 0], x: [480, 1450, 2450, 0], i: [290, 2250, 3000, 0],
  o: [440, 900, 2500, 0], u: [320, 800, 2300, 0], y: [300, 1800, 2250, 0], A: [640, 1050, 2500, 1], O: [460, 800, 2500, 1], I: [590, 1550, 2500, 1],
};
// Consonnes : durée (s), voix, souffle, hauteur du souffle, puis bouche.
const CONSONANTS = {
  p: [0.055, 0, 0.35, 900], t: [0.055, 0, 0.45, 3800], k: [0.06, 0, 0.4, 1900],
  b: [0.05, 0.3, 0.05, 700, 250, 900], d: [0.045, 0.3, 0.08, 3200, 260, 1700], g: [0.05, 0.3, 0.08, 1700, 260, 2000],
  f: [0.075, 0, 0.16, 5200], s: [0.08, 0, 0.3, 6200], S: [0.085, 0, 0.32, 2900],
  v: [0.055, 0.35, 0.08, 4500, 280, 1100], z: [0.06, 0.35, 0.16, 5800, 280, 1700], j: [0.065, 0.35, 0.18, 2700, 280, 1900],
  m: [0.065, 0.5, 0, 0, 250, 1050], n: [0.06, 0.5, 0, 0, 260, 1500], l: [0.05, 0.6, 0, 0, 340, 1300], r: [0.055, 0.45, 0.14, 1300, 480, 1150],
  w: [0.045, 0.7, 0, 0, 320, 750],
};

/**
 * pitch : hauteur de base (Hz) ; range : ampleur de la mélodie ; mouth : taille de la bouche (plus grand = plus petit gabarit) ;
 * speed : débit ; breath : souffle ; shake : chevrotement [vitesse, ampleur] ; jitter : irrégularité ; crack : risque que la voix saute ;
 * nasal, dark (0 à 1) ; drawl : fins de mots traînantes ; says : ses consonnes préférées.
 */
export const CAST = {
  o: { pitch: 128, range: 0.75, mouth: 1.0, speed: 1.0, breath: 0.04, shake: [5, 0.004], jitter: 0.006, nasal: 0.55, dark: 0.35, drawl: 1.0, says: 'mpdvntb' },
  b: { pitch: 196, range: 1.25, mouth: 1.12, speed: 1.02, breath: 0.1, shake: [6.8, 0.035], jitter: 0.03, crack: 0.1, nasal: 0.25, dark: 0.1, drawl: 1.25, says: 'grbrdkv' },
  m: { pitch: 88, range: 1.5, mouth: 0.86, speed: 0.84, breath: 0.03, shake: [4.6, 0.014], jitter: 0.004, nasal: 0.1, dark: 0.5, drawl: 1.7, says: 'bmbrpvl' },
  h: { pitch: 222, range: 1.3, mouth: 1.16, speed: 1.12, breath: 0.07, shake: [5.4, 0.01], jitter: 0.006, nasal: 0.05, dark: 0.2, drawl: 1.15, says: 'lmntpbl' },
  p: { pitch: 146, range: 1.7, mouth: 1.05, speed: 1.36, breath: 0.12, shake: [8.5, 0.018], jitter: 0.014, crack: 0.16, nasal: 0.45, dark: 0.0, drawl: 0.9, says: 'tfpskzt' },
  l: { pitch: 192, range: 0.8, mouth: 1.1, speed: 0.86, breath: 0.22, shake: [4.2, 0.008], jitter: 0.004, nasal: 0.1, dark: 0.4, drawl: 1.35, says: 'nlmsvjl' },
  g: { pitch: 74, range: 0.5, mouth: 0.82, speed: 0.8, breath: 0.09, shake: [3, 0.006], jitter: 0.045, nasal: 0.3, dark: 0.7, drawl: 1.2, says: 'grgkmzr' },
  e: { pitch: 236, range: 1.4, mouth: 1.08, speed: 1.05, breath: 0.09, shake: [6, 0.022], jitter: 0.02, crack: 0.07, nasal: 0.8, dark: 0.0, drawl: 1.5, says: 'dnkjrbv' },
  q: { pitch: 262, range: 0.65, mouth: 1.14, speed: 1.2, breath: 0.05, shake: [5, 0.004], jitter: 0.003, nasal: 0.6, dark: 0.0, drawl: 0.85, tube: true, says: 'tksptdk' },
  c: { pitch: 300, range: 0.6, mouth: 1.05, speed: 0.4, breath: 0.15, shake: [10.5, 0.09], jitter: 0.02, nasal: 0.9, dark: 0.0, drawl: 1.9, says: 'bm' },
};

function dice(text) {
  let s = [...text].reduce((n, c) => (n * 31 + c.codePointAt(0)) >>> 0, 7) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

const SOUNDS = [
  [/^(eau|au|ô)/, 'o'], [/^(ouï|oui)/, 'ui'], [/^o[iî]/, 'wa'], [/^o[uùû]/, 'u'], [/^(ien)(?![nmaeiou])/, 'iI'],
  [/^(ain|ein|in|im|un|yn)(?![nmaeiouéèêyh])/, 'I'], [/^(an|am|en|em)(?![nmaeiouéèêyh])/, 'A'], [/^(on|om)(?![nmaeiouéèêyh])/, 'O'],
  [/^(ai|ei|è|ê|ë)/, 'E'], [/^(œu|eu|œ)/, 'x'], [/^(é|er$|ez$|et$)/, 'e'], [/^e(?=[^aeiouy]{2})/, 'E'],
  [/^[aàâ]/, 'a'], [/^[iîïy]/, 'i'], [/^o/, 'o'], [/^[uùûü]/, 'y'], [/^e(?=.)/, 'x'],
];
/** Les syllabes d'un mot, réduites à leurs voyelles : « beffroi » donne E puis wa. */
function vowels(word) {
  const out = [];
  let w = word.toLowerCase().replace(/qu/g, 'k').replace(/gu(?=[eéi])/g, 'g');
  while (w) {
    const hit = SOUNDS.find(([r]) => r.test(w));
    if (hit) { const found = hit[1]; if (found[0] === 'w') out.push('wa'); else out.push(...found); w = w.slice(w.match(hit[0])[0].length); } else w = w.slice(1);
  }
  return out.length ? out : ['x'];
}

/** La phrase devient une suite de syllabes et de silences, avec leur mélodie. */
function score(text, who, rnd) {
  const units = [];
  for (const [, body, end = '.'] of text.matchAll(/([^.!?…,;:«»]+)([.!?…,;:]+)?/g)) {
    const words = body.match(/[\p{L}]+/gu);
    if (!words) continue;
    const sign = end[0];
    const syllables = words.flatMap((w) => { const v = vowels(w); return v.map((s, i) => ({ v: s, last: i === v.length - 1 && w.length > 3, seed: w.charCodeAt(i % w.length) })); });
    const n = syllables.length;
    const lift = sign === '!' ? 3 : sign === '?' ? 0.5 : 0;
    syllables.forEach((s, i) => {
      const x = n > 1 ? i / (n - 1) : 1;
      let tone = lift + 2.2 - 3.2 * x + (rnd() - 0.5) * 2.4 + (s.last ? 1.6 : 0);
      if (i === n - 1) tone += sign === '?' ? 7.5 : sign === ',' || sign === ';' || sign === ':' ? 3.6 : sign === '!' ? -1 : -4;
      units.push({ v: s.v, c: who.says[(s.seed + i) % who.says.length], bare: i > 0 && rnd() < 0.12, tone: tone * who.range, len: (s.last ? who.drawl * 1.15 : 1) * (i === n - 1 ? 1.45 : 1), loud: sign === '!' ? 1.2 : 1 });
    });
    units.push({ rest: ',;:'.includes(sign) ? 0.13 : sign === '…' || end.length > 1 ? 0.42 : 0.27 });
  }
  if (units.at(-1)?.rest) units.pop();
  return units;
}

/** Une résonance à deux pôles. */
const reso = () => ({ a: 0, b: 0, c: 0, y1: 0, y2: 0 });
function tune(r, f, bw) { r.c = -Math.exp((-2 * Math.PI * bw) / RATE); r.b = 2 * Math.exp((-Math.PI * bw) / RATE) * Math.cos((2 * Math.PI * Math.min(f, RATE * 0.46)) / RATE); r.a = 1 - r.b - r.c; }
function ring(r, x) { const y = r.a * x + r.b * r.y1 + r.c * r.y2; r.y2 = r.y1; r.y1 = y; return y; }

/** Calcule la réplique : le son, et l'instant de chaque syllabe pour animer la bouche. */
export function mumble(text, id, { speed = 1 } = {}) {
  const who = CAST[id];
  if (!who) return null;
  const rnd = dice(id + text);
  const pace = 1 / (who.speed * speed);
  // Les cibles successives : [début, voix, souffle, hauteur du souffle, f1, f2, f3, nasal, demi-tons]
  const marks = [];
  const beats = [];
  let t = 0.03;
  for (const u of score(text, who, rnd)) {
    if (u.rest) { marks.push({ t, voice: 0, hiss: 0 }); t += u.rest * Math.sqrt(pace); continue; }
    const glide = u.v === 'wa';
    const f = VOWELS[glide ? 'a' : u.v];
    if (!u.bare) {
      const [d, voice, hiss, at, f1, f2] = CONSONANTS[u.c];
      if (!voice && 'ptk'.includes(u.c)) { marks.push({ t, voice: 0, hiss: 0, tone: u.tone, f }); marks.push({ t: t + d * 0.65 * pace, voice: 0, hiss, at, tone: u.tone, f }); }
      else marks.push({ t, voice, hiss, at, tone: u.tone, f: f1 ? [f1, f2, 2400, 'mn'.includes(u.c) ? 1 : 0] : f });
      t += d * pace;
    }
    if (glide) { marks.push({ t, voice: 0.7, hiss: 0, tone: u.tone, f: [320, 750, 2300, 0] }); t += 0.045 * pace; }
    const len = 0.088 * u.len * pace;
    const crack = who.crack && rnd() < who.crack ? 7 : 0;
    beats.push([t, t + len]);
    marks.push({ t, voice: u.loud, hiss: 0, tone: u.tone + crack, f });
    t += len;
  }
  marks.push({ t, voice: 0, hiss: 0 });
  const total = Math.ceil((t + (who.tube ? 0.4 : 0.16)) * RATE);
  const out = new Float32Array(total);

  const R = [reso(), reso(), reso(), reso()];
  const N = reso(), H = reso();
  let k = -1, now = { voice: 0, hiss: 0, at: 1500, tone: 0, f: VOWELS.x };
  let voice = 0, hiss = 0, tone = marks.find((m) => m.f)?.tone ?? 0, at = 1500, f1 = 480, f2 = 1450, f3 = 2450, nas = 0;
  let phase = 0, wobble = 0, tilt = 0, prev = 0, low = 0, body = 0;
  const near = (ms) => 1 - Math.exp(-1 / ((ms / 1000) * RATE));
  const quick = near(5), mid = near(13), slow = near(28);
  for (let i = 0; i < total; i++) {
    const s = i / RATE;
    while (k + 1 < marks.length && marks[k + 1].t <= s) now = { ...now, ...marks[++k] };
    voice += (now.voice - voice) * quick * (now.voice < voice ? 0.55 : 1);
    hiss += (now.hiss - hiss) * quick;
    tone += (now.tone - tone) * slow;
    f1 += (now.f[0] - f1) * mid; f2 += (now.f[1] - f2) * mid; f3 += (now.f[2] - f3) * mid;
    nas += (Math.max(now.f[3], who.nasal * 0.6) - nas) * mid;
    if (now.at) at = now.at;
    if (i % 32 === 0) {
      const m = who.mouth;
      tune(R[0], f1 * m, 80 + nas * 70); tune(R[1], f2 * m, 100 + nas * 40); tune(R[2], f3 * m, 160); tune(R[3], 3500 * m, 260);
      tune(N, 270 * m, 90); tune(H, at * m, 350 + at * 0.18);
    }
    const noise = rnd() * 2 - 1;
    const hz = who.pitch * 2 ** (tone / 12) * (1 + Math.sin(2 * Math.PI * who.shake[0] * s) * who.shake[1] + wobble);
    phase += hz / RATE;
    if (phase >= 1) { phase -= 1; wobble = (rnd() - 0.5) * 2 * who.jitter; }
    // Une impulsion de cordes vocales : ouverture douce, fermeture sèche (c'est elle qui donne le mordant).
    const q = Math.min(1, phase / 0.6);
    const g = 6.75 * q * q * (1 - q);
    const edge = (g - prev) * (RATE / hz) * 0.11; prev = g;
    const air = noise * who.breath * (0.35 + g);
    let x = (edge + air) * voice * (1 + Math.sin(2 * Math.PI * who.shake[0] * s) * who.shake[1] * 6);
    tilt += (x - tilt) * (1 - who.dark * 0.72); x = tilt;
    let y = x;
    for (const r of R) y = ring(r, y);
    y += ring(N, x) * nas * 0.35 + ring(H, noise * hiss) * 1.6;
    low += (y - low) * 0.012; // enlève le grondement
    body += (y - body) * 0.17; // et relève les aigus, pour les petits haut-parleurs
    out[i] = y - low + (y - body) * 1.4;
  }
  if (who.tube) { // dans un tube pneumatique : voix mince et métallique, avec un retour
    const a = reso(), d = Math.round(0.021 * RATE);
    tune(a, 1500, 700);
    for (let i = 0; i < total; i++) out[i] = ring(a, out[i]) + (i >= d ? out[i - d] * 0.55 : 0);
  }
  // Même volume ressenti pour tout le monde, sans jamais saturer.
  let sum = 0, count = 0;
  for (const v of out) if (Math.abs(v) > 1e-3) { sum += v * v; count++; }
  const gain = 0.16 / Math.sqrt(sum / (count || 1));
  for (let i = 0; i < total; i++) out[i] = Math.tanh(out[i] * gain * 1.3) * 0.95;
  return { samples: out, rate: RATE, beats, length: total / RATE };
}
