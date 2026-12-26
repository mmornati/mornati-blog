// The music of the game, from packages/engine/src/audio.ts in mmornati/odilon, without the sound effects.
const MIX = {
    titre: {
        basse: 0.7,
        harpe: 0.7,
        clarinette: 0.5
    },
    arret: {
        basse: 0.6,
        harpe: 0.45,
        clarinette: 0.6
    },
    porte: {
        basse: 0.7,
        harpe: 0.25,
        basson: 0.7,
        tambour: 0.6
    },
    place: {
        basse: 0.65,
        harpe: 0.4,
        clarinette: 0.45,
        basson: 0.4,
        tambour: 0.35
    },
    auberge: {
        basse: 0.45,
        harpe: 0.85
    },
    beffroi: {
        harpe: 0.4,
        clarinette: 0.4
    },
    fournil: {
        basse: 0.6,
        clarinette: 0.55,
        tambour: 0.2
    },
    poste: {
        harpe: 0.4,
        basson: 0.5
    },
    mairie: {
        basse: 0.6,
        basson: 0.7,
        tambour: 0.3
    },
    nuit: {
        harpe: 0.55,
        basson: 0.35
    },
    bal: {
        basse: 0.7,
        harpe: 0.8,
        clarinette: 0.6,
        basson: 0.3
    }
};
const LAYERS = [
    'basse',
    'harpe',
    'clarinette',
    'basson',
    'tambour'
];
const BEAT = 60 / 132;
const CHORDS = [
    [45, 61, 64, 69],
    [40, 59, 64, 68],
    [42, 57, 61, 66],
    [38, 57, 62, 66],
    [45, 61, 64, 69],
    [47, 59, 62, 66],
    [40, 56, 62, 64],
    [45, 57, 61, 64]
];
const CLARINET = [
    [0, 1, 76],
    [1, 0.5, 78],
    [1.5, 0.5, 76],
    [2, 1, 73],
    [3, 2, 71],
    [5, 0.5, 68],
    [5.5, 0.5, 71],
    [6, 1, 73],
    [7, 1, 69],
    [8, 0.5, 66],
    [8.5, 0.5, 68],
    [9, 2, 69],
    [12, 1, 76],
    [13, 0.5, 78],
    [13.5, 0.5, 80],
    [14, 1, 81],
    [15, 1.5, 78],
    [16.5, 0.5, 76],
    [17, 1, 74],
    [18, 1, 71],
    [19, 1, 74],
    [20, 1, 68],
    [21, 2, 69]
];
const BASSOON = [
    [0, 0.4, 57],
    [1, 0.4, 57],
    [2, 0.4, 61],
    [3, 1.4, 59],
    [5, 0.4, 56],
    [6, 0.4, 54],
    [7, 0.4, 57],
    [8, 0.4, 61],
    [9, 1.6, 62],
    [12, 0.4, 57],
    [13, 0.4, 61],
    [14, 0.4, 64],
    [15, 1.4, 62],
    [17, 0.4, 59],
    [18, 0.4, 56],
    [19, 0.4, 59],
    [20, 0.4, 52],
    [21, 1.4, 57]
];
const hz = (n)=>440 * 2 ** ((n - 69) / 12);
export class Sound {
    musicOn;
    fxOn;
    ctx = null;
    music;
    fx;
    layers = {};
    noise;
    next = 0;
    beat = 0;
    place = 'titre';
    constructor(musicOn, fxOn){
        this.musicOn = musicOn;
        this.fxOn = fxOn;
    }
    start() {
        if (this.ctx) {
            this.ctx.resume().catch(()=>{});
            return;
        }
        try {
            const c = this.ctx = new AudioContext();
            const out = c.createDynamicsCompressor();
            out.connect(c.destination);
            this.music = c.createGain();
            this.music.connect(out);
            this.fx = c.createGain();
            this.fx.connect(out);
            for (const l of LAYERS){
                this.layers[l] = c.createGain();
                this.layers[l].gain.value = 0;
                this.layers[l].connect(this.music);
            }
            this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
            const d = this.noise.getChannelData(0);
            for(let i = 0; i < d.length; i++)d[i] = Math.random() * 2 - 1;
            this.next = c.currentTime + 0.1;
            setInterval(()=>this.schedule(), 60);
            document.addEventListener('visibilitychange', ()=>(document.hidden ? c.suspend() : c.resume()).catch(()=>{}));
            this.apply();
            this.scene(this.place);
        } catch  {
            this.ctx = null;
        }
    }
    apply() {
        if (!this.ctx) return;
        this.music.gain.setTargetAtTime(this.musicOn ? 0.32 : 0, this.ctx.currentTime, 0.1);
        this.fx.gain.setTargetAtTime(this.fxOn ? 0.55 : 0, this.ctx.currentTime, 0.02);
    }
    scene(name) {
        this.place = name;
        if (!this.ctx) return;
        for (const l of LAYERS)this.layers[l].gain.setTargetAtTime(MIX[name]?.[l] ?? 0, this.ctx.currentTime, 0.7);
    }
    schedule() {
        const c = this.ctx;
        if (c.state !== 'running') return;
        if (this.next < c.currentTime - 0.5) this.next = c.currentTime + 0.05;
        while(this.next < c.currentTime + 0.25){
            const b = this.beat % 24;
            const chord = CHORDS[Math.floor(b / 3)];
            if (b % 3 === 0) {
                this.pluck(chord[0], this.next, 0.5, 0.9, this.layers.basse, 'triangle');
                this.hit(this.next, 90, 0.5, this.layers.tambour);
            } else {
                for (const [i, n] of chord.slice(1).entries())this.pluck(n, this.next + i * 0.022, 0.13, 0.7, this.layers.harpe, 'triangle');
                this.tap(this.next, 0.14, this.layers.tambour);
                if (b % 3 === 2) this.tap(this.next + BEAT / 2, 0.07, this.layers.tambour);
            }
            const loop = Math.floor(this.beat / 24);
            if (loop % 3 !== 2) {
                for (const [at, len, n] of CLARINET)if (Math.floor(at) === b) this.reed(n, this.next + (at - b) * BEAT, len * BEAT, 0.11, this.layers.clarinette, 1400, 'square');
            }
            for (const [at, len, n] of BASSOON)if (Math.floor(at) === b) this.reed(n, this.next + (at - b) * BEAT, len * BEAT, 0.16, this.layers.basson, 700, 'sawtooth');
            this.beat++;
            this.next += BEAT;
        }
    }
    osc(type, f, at, len, into, shape) {
        const c = this.ctx;
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type;
        o.frequency.value = f;
        g.gain.value = 0;
        shape(g.gain);
        o.connect(g).connect(into);
        o.start(at);
        o.stop(at + len + 0.05);
        return o;
    }
    pluck(n, at, vol, len, into, type = 'triangle', cents = 0) {
        this.osc(type, hz(n + cents / 100), at, len, into, (g)=>{
            g.setValueAtTime(0, at);
            g.linearRampToValueAtTime(vol, at + 0.006);
            g.exponentialRampToValueAtTime(0.0008, at + len);
        });
    }
    reed(n, at, len, vol, into, cut, type) {
        const f = this.ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = cut;
        f.connect(into);
        this.osc(type, hz(n), at, len, f, (g)=>{
            g.setValueAtTime(0, at);
            g.linearRampToValueAtTime(vol, at + 0.04);
            g.setValueAtTime(vol, at + Math.max(0.05, len - 0.08));
            g.linearRampToValueAtTime(0, at + len);
        });
    }
    hit(at, f, vol, into) {
        const o = this.osc('sine', f, at, 0.25, into, (g)=>{
            g.setValueAtTime(vol, at);
            g.exponentialRampToValueAtTime(0.001, at + 0.25);
        });
        o.frequency.setValueAtTime(f * 1.6, at);
        o.frequency.exponentialRampToValueAtTime(f * 0.6, at + 0.2);
    }
    tap(at, vol, into, cut = 3200, len = 0.07, sweep = cut) {
        const c = this.ctx;
        const s = c.createBufferSource();
        s.buffer = this.noise;
        const f = c.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.setValueAtTime(cut, at);
        f.frequency.exponentialRampToValueAtTime(sweep, at + len);
        const g = c.createGain();
        g.gain.setValueAtTime(vol, at);
        g.gain.exponentialRampToValueAtTime(0.001, at + len);
        s.connect(f).connect(g).connect(into);
        s.start(at, Math.random() * 0.5);
        s.stop(at + len + 0.02);
    }
}
