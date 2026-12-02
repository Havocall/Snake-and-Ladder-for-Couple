// Logika murni: intensitas, gerak pion, dan geometri papan.
// 10 langkah intensitas (lihat prompt 03). Indeks 0 = langkah 1.
export const STEP_NAMES = [
  'Romantis', 'Kecupan', 'Menggoda', 'Membuka', 'Kulit ke Kulit',
  'Petting Ringan', 'Petting', 'Oral', 'Bercinta Pelan', 'Puncak',
];
export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
// Langkah tertinggi per level: manis, hangat, panas, liar
export const MAX_STEP = [2, 4, 5, 10];

// Sasaran dipasang 15 kotak di depan posisi pion. Pasangan harus menyelesaikan kartu untuk naik
// langkah (lihat allowedStep), sehingga yang benar-benar dialami tertinggal ±1,5 langkah dari sasaran.
// Dengan pergeseran ini petting pertama rata-rata muncul di kotak ±63 (diukur di curve.test.js).
export const TARGET_LEAD = 15;

// Langkah sasaran kotak n (1..MAX_STEP[level])
export function targetStep(n, level) {
  const pos = Math.min(99, n - 1 + TARGET_LEAD);
  return Math.min(MAX_STEP[level], 1 + Math.floor((pos / 100) * MAX_STEP[level]));
}

// Tidak pernah lebih dari satu langkah di atas langkah tertinggi yang sudah diselesaikan
export function allowedStep(n, level, peak) {
  return Math.max(1, Math.min(targetStep(n, level), peak + 1));
}

// 60% tepat di langkah yang diizinkan, 25% satu di bawah, 15% dua di bawah
export function pickStep(allowed, rng = Math.random) {
  const r = rng();
  return Math.max(1, r < 0.6 ? allowed : r < 0.85 ? allowed - 1 : allowed - 2);
}

export const stepLabel = (step, names = STEP_NAMES) => `${ROMAN[step - 1]} · ${names[step - 1]}`;

// Jalan sesuai dadu; kalau lewat 100, memantul mundur.
export function move(pos, roll, board) {
  const path = [];
  let p = pos, dir = 1;
  for (let i = 0; i < roll; i++) {
    if (p === 100) dir = -1;
    p += dir;
    path.push(p);
  }
  const final = board.snakes[p] ?? board.ladders[p] ?? p;
  const event =
    board.snakes[p] ? 'snake'
    : board.ladders[p] ? 'ladder'
    : board.dares.includes(p) ? 'dare'
    : board.truthDare.includes(p) ? 'truthdare'
    : board.hotDice.includes(p) ? 'hotdice'
    : null;
  return { path, landed: p, final, event };
}

// Dua pion di kotak yang sama (bukan kotak start) = tabrakan
export function collision(players) {
  return players[0].pos === players[1].pos && players[0].pos !== 1;
}

// Titik tengah kotak n dalam persen (papan zig-zag, kotak 1 di kiri bawah)
export function cellCenter(n) {
  const r = Math.floor((n - 1) / 10);
  const c0 = (n - 1) % 10;
  const c = r % 2 === 0 ? c0 : 9 - c0;
  return { x: c * 10 + 5, y: (9 - r) * 10 + 5 };
}

// Kurva ular (kubik bezier) dari kepala ke ekor, dipakai untuk gambar dan animasi meluncur
export function snakeCurve(from, to) {
  const h = cellCenter(from), t = cellCenter(to);
  const dx = t.x - h.x, dy = t.y - h.y, len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * 6, ny = (dx / len) * 6;
  return [
    h,
    { x: h.x + dx / 3 + nx, y: h.y + dy / 3 + ny },
    { x: h.x + (2 * dx) / 3 - nx, y: h.y + (2 * dy) / 3 - ny },
    t,
  ];
}

export function bezierPoint(c, s) {
  const u = 1 - s;
  const a = u * u * u, b = 3 * u * u * s, d = 3 * u * s * s, e = s * s * s;
  return {
    x: a * c[0].x + b * c[1].x + d * c[2].x + e * c[3].x,
    y: a * c[0].y + b * c[1].y + d * c[2].y + e * c[3].y,
  };
}
