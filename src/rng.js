// RNG ber-seed agar satu kode papan selalu menghasilkan papan yang sama.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tanpa O, 0, I, 1 supaya mudah dibaca
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function makeSeed() {
  let s = '';
  for (let i = 0; i < 6; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return s;
}

export function seedFromCode(code) {
  let h = 2166136261;
  for (const ch of String(code).toUpperCase()) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const isValidCode = (c) => typeof c === 'string' && /^[A-Z2-9]{6}$/.test(c.trim().toUpperCase());
