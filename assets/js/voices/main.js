// The listening page of the post on voices and music: one scene of the game, several voices, several waltzes.
// Text: data/voices.yaml, given by layouts/partials/notebook/voices.html. Nothing is downloaded before a click, except the still picture.
import { mumble } from "./mumble.js";
import { Sound } from "./music.js";

const BASE = "/voice-test/";
const LOOP = (6 * 24 * 60) / 132; // six turns of the tune at 132 beats a minute: where the recorded waltzes are cut
const HEAD = { h: 24, o: 39, m: 59, p: 69, b: 76, n: 50 }; // where each head is, in % of the width

document.querySelectorAll("[data-voices]").forEach((root) => {
  const cfg = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const $ = (s) => root.querySelector(s);
  const stage = $("[data-stage]"), bubble = $("[data-bubble]"), start = $("[data-start]"), stop = $("[data-stop]"), status = $("[data-status]");
  const images = { rest: stage.querySelector("img") }, recorded = {}, tunes = {};
  const music = new Sound(false, false);
  let ctx, out, run = 0, node = null, mode = "1", tune = "0", bed = null, asked = 0, shown = "rest";

  // The mouths, open and closed: only fetched when the scene is played.
  function draw() {
    for (const who of "obmhp") for (const open of [0, 1]) {
      const id = who + open;
      if (images[id]) continue;
      const img = images[id] = new Image();
      img.alt = ""; img.hidden = true; img.src = `${BASE}frames/${id}.webp`;
      images.rest.after(img);
    }
  }
  function show(id) {
    if (shown === id || !images[id]) return;
    images[id].hidden = false;
    if (shown !== "rest") images[shown].hidden = true;
    shown = id;
  }
  function wake() {
    if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0.8; out.connect(ctx.destination); }
    ctx.resume();
  }
  async function load(cache, name) {
    if (!cache[name]) {
      const r = await fetch(`${BASE}audio/${name}.mp3`);
      if (!r.ok) throw new Error(r.status);
      cache[name] = await ctx.decodeAudioData(await r.arrayBuffer());
    }
    return cache[name];
  }
  function halt() {
    run++;
    try { node?.stop(); } catch {}
    node = null;
    setMusic(false);
    bubble.hidden = true; show("rest"); start.hidden = false; stop.disabled = true;
    root.querySelectorAll("[data-solo].is-on").forEach((e) => e.classList.remove("is-on"));
  }
  const failed = () => { halt(); status.textContent = cfg.text.error; };

  async function setMusic(on) {
    const me = ++asked;
    try { bed?.stop(); } catch {}
    bed = null;
    music.musicOn = on && tune === "0"; music.apply();
    if (!on || tune === "0") return;
    const buffer = await load(tunes, "waltz-" + tune);
    if (me !== asked) return;
    const g = ctx.createGain(); g.gain.value = 0.28; g.connect(ctx.destination); // measured: same level as the music of the game
    bed = ctx.createBufferSource(); bed.buffer = buffer; bed.loop = true; bed.loopStart = 0.1; bed.loopEnd = 0.1 + LOOP; bed.connect(g); bed.start(0, 0.1);
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Plays one line and moves the mouth: on the syllables for a mumble, on the loudness for a recording.
  async function voice(who, text, file, me, animate) {
    if (who === "n") return wait(3200);
    let buffer, beats = null;
    if (file) buffer = await load(recorded, file);
    else {
      const m = mumble(text, who, { speed: +$("[data-speed]").value });
      buffer = ctx.createBuffer(1, m.samples.length, m.rate); buffer.copyToChannel(m.samples, 0); beats = m.beats;
    }
    if (me !== run) return;
    const src = node = ctx.createBufferSource(), level = ctx.createGain(); src.buffer = buffer;
    level.gain.value = file ? 1 : 0.55; // measured: the mumbles come out 5 dB louder than the recordings
    src.connect(level); level.connect(out);
    const from = ctx.currentTime + 0.02, data = buffer.getChannelData(0);
    src.start(from);
    await new Promise((done) => {
      const end = setTimeout(done, (buffer.duration + 0.05) * 1000); // a hidden tab draws no frame, the scene goes on
      const tick = () => {
        if (me !== run) { clearTimeout(end); return done(); }
        const t = ctx.currentTime - from;
        if (t > buffer.duration) return;
        if (animate) {
          let open;
          if (beats) open = beats.some(([a, b]) => t >= a && t < b);
          else {
            let e = 0;
            const i = Math.max(0, Math.floor(t * buffer.sampleRate));
            for (let k = i; k < i + 800 && k < data.length; k++) e += data[k] ** 2;
            open = e / 800 > 0.004 && (t * 9) % 1 < 0.6;
          }
          show(who + (open ? 1 : 0));
        }
        requestAnimationFrame(tick);
      };
      tick();
    });
  }
  function say(line) {
    bubble.hidden = false;
    bubble.classList.toggle("is-narration", line.who === "n");
    $("[data-name]").textContent = cfg.names[line.who];
    $("[data-line]").textContent = line.text;
    const fr = $("[data-french]");
    fr.textContent = line.fr === line.text ? "" : line.fr;
    const left = Math.max(2, Math.min(40, HEAD[line.who] - 29));
    bubble.style.setProperty("--left", left + "%");
    bubble.style.setProperty("--tail", Math.max(6, Math.min(90, ((HEAD[line.who] - left) / 58) * 100 - 2)) + "%");
  }

  start.onclick = async () => {
    halt(); wake(); draw();
    const me = run;
    status.textContent = ""; start.hidden = true; stop.disabled = false; stop.focus({ preventScroll: true });
    music.start(); music.scene("bal");
    try {
      if ($("[data-under]").checked) setMusic(true).catch(() => {});
      let n = 0;
      for (const line of cfg.scene) {
        const file = line.who === "n" ? null : `${mode}-${String(++n).padStart(2, "0")}`;
        show("rest"); say(line);
        await voice(line.who, line.text, mode === "mumble" ? null : file, me, true);
        if (me !== run) return;
        show("rest"); await wait(420);
        if (me !== run) return;
      }
      halt(); start.focus({ preventScroll: true });
    } catch { if (me === run) failed(); }
  };
  stop.onclick = () => { halt(); start.focus({ preventScroll: true }); };
  $("[data-under]").onchange = (e) => { if (!start.hidden) return; setMusic(e.target.checked).catch(() => {}); };

  const press = (all, one) => all.forEach((b) => b.setAttribute("aria-pressed", b === one));
  const modes = root.querySelectorAll("[data-mode]"), waltzes = root.querySelectorAll("[data-tune]");
  modes.forEach((b) => { b.onclick = () => { halt(); mode = b.dataset.mode; press(modes, b); }; });
  waltzes.forEach((b) => {
    b.onclick = () => {
      halt(); wake(); status.textContent = "";
      tune = b.dataset.tune; press(waltzes, b);
      music.start(); music.scene("bal"); stop.disabled = false;
      setMusic(true).catch(failed);
    };
  });
  root.querySelectorAll("[data-solo]").forEach((b) => {
    b.onclick = async () => {
      halt(); wake();
      const me = run;
      stop.disabled = false; b.classList.add("is-on");
      await voice(b.dataset.solo, b.dataset.text, null, me, false);
      if (me === run) halt();
    };
  });
  root.hidden = false;
});
