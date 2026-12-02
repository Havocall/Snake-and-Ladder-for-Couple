// Simpan otomatis progres permainan di perangkat ini (lihat prompt 15).
const KEY = 'utc-save-v1';
const VERSION = 1;

const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

// Validasi bentuk data; data rusak atau versi lain dianggap tidak ada
export function isValidSave(d) {
  if (!d || d.version !== VERSION || typeof d.savedAt !== 'number') return false;
  const { setup } = d;
  if (!setup || !Array.isArray(setup.players) || setup.players.length !== 2) return false;
  if (!setup.players.every((p) => typeof p.name === 'string' && p.name.length > 0)) return false;
  if (!int(setup.level, 0, 3) || !Array.isArray(setup.limits) || typeof setup.safeWord !== 'string') return false;
  if (typeof d.boardCode !== 'string' || !int(d.level, 0, 3) || !int(d.turn, 0, 1) || !int(d.peak, 0, 10)) return false;
  if (!Array.isArray(d.players) || d.players.length !== 2) return false;
  if (!d.players.every((p) => int(p.pos, 1, 100) && int(p.clothes, 0, 8))) return false;
  if (!d.dares || typeof d.dares !== 'object' || !Array.isArray(d.used) || !Array.isArray(d.queue)) return false;
  if (typeof d.bonus !== 'boolean' || !int(d.dice, 1, 6)) return false;
  return true;
}

export function saveGame(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, savedAt: Date.now(), ...state }));
    return true;
  } catch {
    return false; // penyimpanan diblokir (mode privat): game tetap jalan tanpa simpan
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // tidak ada yang perlu dihapus
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (isValidSave(d)) return d;
  } catch {
    // JSON rusak: dibuang di bawah
  }
  clearSave();
  return null;
}

// "baru saja", "12 menit lalu", "3 jam lalu", "dari kemarin" (atau versi Inggris)
const AGO = {
  id: { now: 'baru saja', m: (n) => `${n} menit lalu`, h: (n) => `${n} jam lalu`, old: 'dari kemarin' },
  en: { now: 'just now', m: (n) => `${n} min ago`, h: (n) => `${n} h ago`, old: 'from yesterday' },
};
export function timeAgo(t, now = Date.now(), lang = 'id') {
  const L = AGO[lang] ?? AGO.id;
  const m = Math.floor((now - t) / 60000);
  if (m < 1) return L.now;
  if (m < 60) return L.m(m);
  const h = Math.floor(m / 60);
  if (h < 24) return L.h(h);
  return L.old;
}
