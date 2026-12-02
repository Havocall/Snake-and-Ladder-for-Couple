// Efek suara & musik latar disintesis dengan Web Audio API (tanpa file audio).
// Semua fungsi publik aman dipanggil di lingkungan tanpa audio dan tidak pernah melempar error.
const KEY = 'utc-sound';
// Musik latar mati secara default; pemain menyalakannya lewat tombol musik
const DEFAULTS = { muted: false, volume: 0.7, music: false };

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
let musicNodes = null, musicTimer = null, chordIndex = 0, ducked = false;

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

// ---------- Musik latar: ambient lembut ----------
// Pad gelombang sinus + arpeggio pelan seperti kotak musik, sedikit gema, tanpa detak.
// Progresi Cmaj7 → Am7 → Fmaj7 → G6, 8 detik per akor.
const CHORDS = [
  [261.63, 329.63, 392.0, 493.88],
  [220.0, 261.63, 329.63, 392.0],
  [174.61, 220.0, 261.63, 329.63],
  [196.0, 246.94, 293.66, 329.63],
];
const BAR_SECONDS = 8;
const ZONE_FILTER = [1100, 1400, 1800]; // makin naik papan, makin terang sedikit
const ARPEGGIO = [0, 2, 1, 3, 2, 1];

// Rantai musik: low-pass hangat → bus musik, plus gema (delay + feedback)
function musicChain(c) {
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = ZONE_FILTER[0];
  filter.Q.value = 0.4;
  const delay = c.createDelay(1);
  delay.delayTime.value = 0.38;
  const feedback = c.createGain();
  feedback.gain.value = 0.28;
  const wet = c.createGain();
  wet.gain.value = 0.35;
  filter.connect(mus);
  filter.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(mus);
  return { filter, wet };
}

function note(c, out, freq, when, dur, gain, type, attack) {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(gain, when + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g);
  g.connect(out);
  o.start(when);
  o.stop(when + dur + 0.05);
}

const playBar = safe(() => {
  if (!ctx || !musicNodes) return;
  const t = ctx.currentTime + 0.05;
  const chord = CHORDS[chordIndex++ % CHORDS.length];
  const out = musicNodes.filter;
  // Pad: akar & kuint satu oktaf di bawah, masuk perlahan dan saling menyambung antar akor
  for (const f of [chord[0] / 2, chord[2] / 2]) note(ctx, out, f, t, BAR_SECONDS + 1.5, 0.05, 'sine', 2.2);
  note(ctx, out, chord[1], t, BAR_SECONDS + 1.5, 0.025, 'triangle', 2.5);
  // Arpeggio pelan satu oktaf di atas
  ARPEGGIO.forEach((k, i) => note(ctx, out, chord[k] * 2, t + 0.6 + i * 1.2, 1.6, 0.035, 'sine', 0.01));
});

export const startMusic = safe(() => {
  const c = ensure();
  if (!c || musicNodes || !settings.music) return;
  c.resume?.();
  musicNodes = musicChain(c);
  playBar();
  musicTimer = setInterval(playBar, BAR_SECONDS * 1000);
});

export const stopMusic = safe(() => {
  clearInterval(musicTimer);
  musicTimer = null;
  if (!musicNodes) return;
  const nodes = musicNodes;
  musicNodes = null;
  // Nada yang sudah terjadwal dibiarkan memudar, lalu rantainya dilepas
  setTimeout(safe(() => {
    nodes.filter.disconnect();
    nodes.wet.disconnect();
  }), 3000);
});

// Zona 1 → 3: warna musik sedikit lebih terang di bagian atas papan
export const setZone = safe((z) => {
  if (musicNodes) musicNodes.filter.frequency.setTargetAtTime(ZONE_FILTER[z - 1] ?? ZONE_FILTER[0], ctx.currentTime, 2);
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
