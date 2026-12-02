// Papan acak yang proporsional, dibuat dari kode 6 karakter (lihat prompt 03).
import { mulberry32, seedFromCode } from './rng.js';
import { cellCenter } from './game.js';

const rowOf = (n) => Math.floor((n - 1) / 10);
const bandOf = (n) => Math.floor(rowOf(n) / 2); // 5 pita: baris 1–2, 3–4, ..., 9–10

// Panjang dalam baris: 3 pendek (1–2), 3 sedang (3–4), 2 panjang (5–6)
const LENGTHS = [[1, 2], [1, 2], [1, 2], [3, 4], [3, 4], [3, 4], [5, 6], [5, 6]];

const ccw = (a, b, c) => (c.y - a.y) * (b.x - a.x) > (b.y - a.y) * (c.x - a.x);
const crosses = (p1, p2, p3, p4) => ccw(p1, p3, p4) !== ccw(p2, p3, p4) && ccw(p1, p2, p3) !== ccw(p1, p2, p4);
const seg = (a, b) => [cellCenter(a), cellCenter(b)];
const segCross = (s1, s2) => crosses(s1[0], s1[1], s2[0], s2[1]);

// Bentuk papan yang sudah jadi, kembalikan null jika gagal aturan
function build(rng) {
  const int = (a, b) => a + Math.floor(rng() * (b - a + 1));
  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const endpoints = new Set([1, 100]);
  const nearTaken = (n) => [...endpoints].some((e) => Math.abs(e - n) < 2);
  const rowStarts = Array(10).fill(0);
  const bandStarts = Array(5).fill(0);
  const ladders = {}, snakes = {};
  const ladderSegs = [], snakeSegs = [];
  let crossTotal = 0; // persilangan ular–ular & ular–tangga, maks 2

  const plan = [...LENGTHS.map((r) => ({ kind: 'L', r })), ...LENGTHS.map((r) => ({ kind: 'S', r }))];
  shuffle(plan);
  for (const item of plan) {
    let placed = false;
    for (let t = 0; t < 4000 && !placed; t++) {
      const len = int(item.r[0], item.r[1]);
      const c = int(0, 9);
      const c2 = c + int(-4, 4);
      if (c2 < 0 || c2 > 9) continue;
      if (item.kind === 'L') {
        const row = int(0, 7); // kaki tangga di pita 1–4 (baris 0–7)
        const top = (row + len) * 10 + 1 + c2;
        const foot = row * 10 + 1 + c;
        if (row + len > 9 || top > 98 || foot < 2) continue;
        if (nearTaken(foot) || nearTaken(top) || rowStarts[rowOf(foot)] >= 2 || bandStarts[bandOf(foot)] >= 4) continue;
        if (Math.abs(cellCenter(top).x - cellCenter(foot).x) > 40) continue;
        const s = seg(foot, top);
        if (ladderSegs.some((x) => segCross(x, s))) continue;
        const newC = snakeSegs.filter((x) => segCross(x, s)).length;
        if (crossTotal + newC > 2) continue;
        crossTotal += newC;
        ladders[foot] = top;
        ladderSegs.push(s);
        endpoints.add(foot).add(top);
        rowStarts[rowOf(foot)]++;
        bandStarts[bandOf(foot)]++;
        placed = true;
      } else {
        const row = int(2, 9); // kepala ular di pita 2–5 (baris 2–9)
        const tail = (row - len) * 10 + 1 + c2;
        const head = row * 10 + 1 + c;
        if (row - len < 0 || tail < 2 || head > 99) continue;
        if (nearTaken(head) || nearTaken(tail) || rowStarts[rowOf(head)] >= 2 || bandStarts[bandOf(head)] >= 4) continue;
        if (Math.abs(cellCenter(tail).x - cellCenter(head).x) > 40) continue;
        const s = seg(head, tail);
        const newC = [...snakeSegs, ...ladderSegs].filter((x) => segCross(x, s)).length;
        if (crossTotal + newC > 2) continue;
        crossTotal += newC;
        snakes[head] = tail;
        snakeSegs.push(s);
        endpoints.add(head).add(tail);
        rowStarts[rowOf(head)]++;
        bandStarts[bandOf(head)]++;
        placed = true;
      }
    }
    if (!placed) return null;
  }

  // Kotak spesial: tidak di ujung ular/tangga, tidak 3 berurutan
  const special = new Set();
  const canPlace = (n) =>
    n >= 2 && n <= 99 && !endpoints.has(n) && !special.has(n) &&
    !(special.has(n - 1) && special.has(n - 2)) &&
    !(special.has(n - 1) && special.has(n + 1)) &&
    !(special.has(n + 1) && special.has(n + 2));
  const zones = [[2, 33], [34, 66], [67, 99]];
  const pickIn = (counts) => {
    const out = [];
    let ok = true;
    zones.forEach(([lo, hi], i) => {
      let c = 0;
      for (let t = 0; c < counts[i] && t < 4000; t++) {
        const n = int(lo, hi);
        if (canPlace(n)) {
          special.add(n);
          out.push(n);
          c++;
        }
      }
      if (c < counts[i]) ok = false;
    });
    return ok ? out.sort((a, b) => a - b) : null;
  };
  const dares = pickIn([8, 8, 8]);
  const truthDare = dares && pickIn([2, 2, 1]);
  const hotDice = truthDare && pickIn([1, 2, 2]);
  if (!hotDice) return null;

  return { snakes, ladders, dares, truthDare, hotDice, fallback: false };
}

// Aturan papan (dipakai generator dan tes)
export function validateRules(b) {
  const L = Object.entries(b.ladders).map(([f, t]) => [+f, t]);
  const S = Object.entries(b.snakes).map(([h, t]) => [+h, t]);
  if (L.length !== 8 || S.length !== 8) return 'jumlah tangga/ular harus 8';
  const ends = [...L.flat(), ...S.flat()];
  if (new Set(ends).size !== ends.length) return 'ujung tidak unik';
  if (ends.some((e) => e === 1 || e === 100)) return 'ujung di kotak 1 atau 100';
  for (let i = 0; i < ends.length; i++)
    for (let j = i + 1; j < ends.length; j++) if (Math.abs(ends[i] - ends[j]) < 2) return 'ujung berdempetan';
  const rows = (x, y) => Math.abs(rowOf(x) - rowOf(y));
  for (const [f, t] of L) {
    if (t <= f) return 'tangga harus naik';
    if (rows(f, t) < 1 || rows(f, t) > 6) return 'panjang tangga di luar 1–6 baris';
    if (Math.abs(cellCenter(t).x - cellCenter(f).x) > 40) return 'tangga terlalu miring';
    if (bandOf(f) > 3) return 'kaki tangga di pita 5';
  }
  for (const [h, t] of S) {
    if (t >= h) return 'ular harus turun';
    if (rows(h, t) < 1 || rows(h, t) > 6) return 'panjang ular di luar 1–6 baris';
    if (Math.abs(cellCenter(t).x - cellCenter(h).x) > 40) return 'ular terlalu miring';
    if (h < 15) return 'kepala ular di kotak 2–14';
  }
  const starts = [...L.map(([f]) => f), ...S.map(([h]) => h)];
  for (let band = 0; band < 5; band++) {
    const k = starts.filter((s) => bandOf(s) === band).length;
    if (k < 1 || k > 4) return `pita ${band + 1} berisi ${k} ujung awal (harus 1–4)`;
  }
  if (!S.some(([h]) => h >= 90 && h <= 99)) return 'tidak ada ular di kotak 90–99';
  const crossCount = [...L, ...S].length;
  const segs = (arr) => arr.map(([a, b]) => seg(a, b));
  const ls = segs(L), ss = segs(S);
  if (ls.some((x, i) => ls.some((y, j) => j > i && segCross(x, y)))) return 'tangga saling bersilangan';
  let sc = 0;
  for (let i = 0; i < ss.length; i++) {
    for (let j = i + 1; j < ss.length; j++) if (segCross(ss[i], ss[j])) sc++;
    for (const l of ls) if (segCross(ss[i], l)) sc++;
  }
  if (sc > 2) return `ular bersilangan ${sc} kali (maks 2)`;
  const up = L.reduce((n, [f, t]) => n + (t - f), 0);
  const down = S.reduce((n, [h, t]) => n + (h - t), 0);
  const ratio = up / down;
  if (ratio < 0.85 || ratio > 1.2) return `rasio naik/turun ${ratio.toFixed(2)} di luar 0,85–1,2`;
  return null;
}

// Simulasi lemparan satu pion sampai 100 (aturan pantul, tanpa bonus 6)
export function simulateTurns(board, rng, n = 1000) {
  const results = [];
  for (let i = 0; i < n; i++) {
    let pos = 1, turns = 0;
    while (pos < 100 && turns < 500) {
      turns++;
      const roll = 1 + Math.floor(rng() * 6);
      let p = pos, dir = 1;
      for (let k = 0; k < roll; k++) {
        if (p === 100) dir = -1;
        p += dir;
      }
      pos = board.snakes[p] ?? board.ladders[p] ?? p;
    }
    results.push(turns);
  }
  return results;
}

export function isBalanced(turns) {
  const s = [...turns].sort((a, b) => a - b);
  const mean = s.reduce((a, b) => a + b, 0) / s.length;
  const p90 = s[Math.floor(0.9 * s.length)];
  const fast = s.filter((x) => x <= 12).length / s.length;
  return mean >= 28 && mean <= 38 && p90 <= 65 && fast <= 0.12;
}

// Dipakai hanya jika semua percobaan gagal. Papan ini sudah lolos validateRules.
export const DEFAULT_BOARD = {
  snakes: { 23: 3, 41: 25, 60: 20, 66: 55, 70: 10, 73: 15, 83: 45, 94: 64 },
  ladders: { 6: 47, 13: 33, 29: 68, 31: 91, 36: 97, 43: 81, 57: 78, 76: 86 },
  dares: [11, 16, 18, 22, 27, 28, 30, 32, 37, 44, 46, 48, 49, 54, 61, 63, 67, 74, 79, 80, 88, 89, 93, 95],
  truthDare: [2, 14, 40, 53, 98],
  hotDice: [9, 39, 59, 75, 82],
  fallback: true,
};

export function generateBoard(code) {
  const base = String(code).trim().toUpperCase();
  for (let attempt = 0; attempt < 200; attempt++) {
    const rng = mulberry32((seedFromCode(base) + attempt * 7919) >>> 0);
    const b = build(rng);
    if (b && !validateRules(b) && isBalanced(simulateTurns(b, rng, 1000))) return { ...b, code: base };
  }
  return { ...DEFAULT_BOARD, code: base };
}
