// Efek suara & musik latar disintesis dengan Web Audio API (tanpa file audio).
// Semua fungsi publik aman dipanggil di lingkungan tanpa audio dan tidak pernah melempar error.
const KEY = 'utc-sound';
const DEFAULTS = { muted: false, volume: 0.7, music: true };

// Data dari localStorage divalidasi: nilai aneh diganti default
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || '{}');
    return {
      muted: typeof d.muted === 'boolean' ? d.muted : DEFAULTS.muted,
      volume: Number.isFinite(d.volume) ? Math.min(1, Math.max(0, d.volume)) : DEFAULTS.volume,
      music: typeof d.music === 'boolean' ? d.music : DEFAULTS.music,
    };
  } catch {
    return { ...DEFAULTS };
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // penyimpanan diblokir, pengaturan hanya berlaku sesi ini
  }
}

let settings = load();
let ctx = null, master = null, sfx = null, mus = null, noiseBuf = null;
let padNodes = null, beatTimer = null, bpm = 60, ducked = false;

const safe = (fn) => (...args) => {
  try {
    return fn(...args);
  } catch {
    // audio opsional, abaikan
  }
};

function musicTarget() {
  if (!settings.music) return 0;
  return ducked ? 0.12 : 0.35;
}
function applyVolume() {
  if (!master) return;
  master.gain.value = settings.muted ? 0 : settings.volume;
  mus.gain.setTargetAtTime(musicTarget(), ctx.currentTime, 0.3);
}

function ensure() {
  if (ctx) return ctx;
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    master = ctx.createGain();
    master.connect(ctx.destination);
    sfx = ctx.createGain();
    sfx.connect(master);
    mus = ctx.createGain();
    mus.connect(master);
    applyVolume();
    if (typeof document !== 'undefined')
      document.addEventListener('visibilitychange', () => {
        if (!ctx) return;
        if (document.hidden) ctx.suspend?.();
        else if (!settings.muted) ctx.resume?.();
      });
  } catch {
    ctx = null;
  }
  return ctx;
}

function tone(freq, { dur = 0.2, type = 'sine', when = 0, gain = 0.3, to, bus } = {}) {
  const c = ensure();
  if (!c) return;
  const out = bus ?? sfx;
  const t = c.currentTime + when;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(dur, { when = 0, gain = 0.2, filter = 'bandpass', freq = 1000, q = 1 } = {}) {
  const c = ensure();
  if (!c) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = c.currentTime + when;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f);
  f.connect(g);
  g.connect(sfx);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.05);
}

// ---------- Efek suara ----------
export const click = safe(() => tone(900, { dur: 0.05, type: 'triangle', gain: 0.15 }));

export const roll = safe(() => {
  for (let i = 0; i < 7; i++)
    noise(0.05, { when: i * 0.09, gain: 0.25 * (1 - i / 8), filter: 'highpass', freq: 1500 });
});

const CARD_TONE = { dare: 660, truth: 520, truthdare: 520, hotdice: 440, together: 780, snake: 300, ladder: 880 };
export const card = safe((kind) => {
  if (kind === 'win') return win();
  const b = CARD_TONE[kind] ?? 600;
  tone(b, { dur: 0.15, type: 'square', gain: 0.12 });
  tone(b * 1.5, { when: 0.08, dur: 0.2, type: 'triangle', gain: 0.15 });
});

export const hotDice = safe(() => {
  for (let i = 0; i < 12; i++)
    tone(300 + (i % 2 ? 200 : 0) + i * 40, { when: i * 0.08, dur: 0.07, type: 'triangle', gain: 0.12 });
});

export const collision = safe(() => {
  tone(200, { to: 600, dur: 0.2, gain: 0.3 });
  tone(1200, { when: 0.2, dur: 0.3, type: 'triangle', gain: 0.2 });
});

export const strip = safe(() => noise(0.5, { filter: 'bandpass', freq: 800, q: 2, gain: 0.25 }));

export const timerEnd = safe(() => {
  tone(1319, { dur: 0.8, gain: 0.3 });
  tone(988, { when: 0.15, dur: 0.9, gain: 0.25 });
  navigator?.vibrate?.(300);
});

export const win = safe(() => {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, { when: i * 0.12, dur: 0.4, type: 'triangle', gain: 0.25 }));
  for (let i = 0; i < 10; i++) tone(2000 + Math.random() * 2000, { when: 0.6 + i * 0.05, dur: 0.1, gain: 0.08 });
});

export const pause = safe(() => tone(523, { to: 262, dur: 0.6, gain: 0.2 }));

// ---------- Musik latar ----------
const ZONE_BPM = [60, 85, 110];
const ZONE_FILTER = [600, 1000, 1600];

const beatOnce = safe(() => {
  tone(60, { dur: 0.12, gain: 0.5, bus: mus });
  tone(50, { when: 0.25, dur: 0.12, gain: 0.4, bus: mus });
});

function scheduleBeat() {
  clearInterval(beatTimer);
  beatTimer = setInterval(beatOnce, 60000 / bpm);
}

export const startMusic = safe(() => {
  const c = ensure();
  if (!c || padNodes || !settings.music) return;
  c.resume?.();
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = ZONE_FILTER[0];
  const g = c.createGain();
  g.gain.value = 0.06;
  const oscs = [220, 277.18, 329.63].map((f, i) => {
    const o = c.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.detune.value = (i - 1) * 6;
    o.connect(filter);
    o.start();
    return o;
  });
  filter.connect(g);
  g.connect(mus);
  padNodes = { oscs, filter };
  scheduleBeat();
  beatOnce();
});

export const stopMusic = safe(() => {
  clearInterval(beatTimer);
  beatTimer = null;
  if (padNodes) {
    padNodes.oscs.forEach((o) => safe(() => o.stop())());
    padNodes = null;
  }
});

// Zona 1 → 3: detak makin cepat dan filter makin terbuka
export const setZone = safe((z) => {
  const next = ZONE_BPM[z - 1] ?? 60;
  if (padNodes) padNodes.filter.frequency.setTargetAtTime(ZONE_FILTER[z - 1] ?? 600, ctx.currentTime, 1);
  if (next !== bpm) {
    bpm = next;
    if (padNodes) scheduleBeat();
  }
});

// Musik mengecil saat timer berjalan atau jeda
export const duckMusic = safe((on) => {
  ducked = on;
  applyVolume();
});

export const unlock = safe(() => {
  ensure()?.resume?.();
  if (settings.music) startMusic();
});

export function getSettings() {
  return { ...settings };
}

export const setSettings = safe((patch) => {
  settings = { ...settings, ...patch };
  save();
  applyVolume();
  if (settings.music) startMusic();
  else stopMusic();
});

// ---------- Efek animasi ----------
export const climb = safe((durMs = 900) => {
  const d = durMs / 1000;
  [392, 440, 494, 523, 587, 659].forEach((f, i) => tone(f, { when: (i * d) / 6, dur: 0.18, type: 'triangle', gain: 0.12 }));
  tone(1319, { when: d, dur: 0.3, type: 'sine', gain: 0.15 });
});

export const slide = safe((durMs = 1200) => {
  noise(durMs / 1000, { filter: 'highpass', freq: 2500, gain: 0.08 });
  tone(640, { dur: durMs / 1000, to: 180, type: 'sawtooth', gain: 0.07 });
});

export const hop = safe((i = 0) => tone(420 + (i % 6) * 40, { dur: 0.06, type: 'sine', gain: 0.18 }));

export const diceLand = safe(() => tone(150, { dur: 0.12, type: 'triangle', gain: 0.35 }));


// ---------- Hitung mundur timer (prompt 10) ----------
// Nada makin tinggi saat sisa detik n turun: 5 → 660 Hz … 1 → 1320 Hz
export const urgentPitch = (n) => Math.min(1400, Math.max(600, 660 * 2 ** ((5 - n) / 4)));

export const timerTickSoft = safe(() => tone(440, { dur: 0.05, type: 'triangle', gain: 0.08 }));

export const timerTickUrgent = safe((n = 5) => {
  const f = urgentPitch(n);
  tone(f, { dur: 0.07, type: 'square', gain: 0.14 });
  tone(f * 2, { when: 0.01, dur: 0.04, gain: 0.05 });
});

export const timerHalf = safe(() => tone(880, { dur: 0.5, type: 'sine', gain: 0.12 }));
