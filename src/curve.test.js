// Simulasi game penuh level Liar untuk membuktikan kurva intensitas naik bertahap.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generateBoard } from './boardGen.js';
import { move, collision } from './game.js';
import { dealBoard, ALL_TAGS } from './cards.js';
import { cardsForLanding, chooseTruthDare, nextPeak } from './turn.js';
import { mulberry32 } from './rng.js';

const LEVEL = 3;
const has = (c, tag) => (c.tags ?? []).includes(tag);

function playGame(board, rng, doneRate = 0.8) {
  const dares = dealBoard(board.dares, LEVEL, ALL_TAGS);
  const used = new Set();
  const pos = [1, 1];
  let peak = 0, turn = 0;
  const log = []; // { cell, step, peakBefore, card }
  for (let t = 0; t < 600; t++) {
    const r = move(pos[turn], 1 + Math.floor(rng() * 6), board);
    pos[turn] = r.final;
    const won = r.final === 100;
    const collided = !won && collision([{ pos: pos[0] }, { pos: pos[1] }]);
    const ctx = { level: LEVEL, peak, limits: ALL_TAGS, used, dares, rng };
    for (let card of cardsForLanding(r, { collided, won }, ctx)) {
      if (card.kind === 'truthdare') card = chooseTruthDare(rng() < 0.5 ? 'truth' : 'dare', card.allowed, ctx);
      log.push({ cell: r.final, step: card.step, peakBefore: peak, card });
      const mode = card.kind === 'win' || rng() < doneRate ? 'done' : 'skip';
      peak = nextPeak(peak, card, mode, ALL_TAGS);
      ctx.peak = peak;
    }
    if (won) break;
    turn = 1 - turn;
  }
  return log;
}

// Papan tetap (bukan acak) supaya hasil tes stabil dan bisa diulang
const CODES = ['K7PX2M', 'ABCD23', 'QWER45', 'ZX9K2M', 'MNPT78', 'HJKL56', 'RSTU34', 'VWXY89', 'BCDF67', 'GHJK25',
  'LMNP48', 'QRST93', 'UVWX72', 'YZAB56', 'CDEF84', 'FGHJ37', 'KLMN65', 'PQRS29', 'TUVW58', 'XYZA46'];
const boards = CODES.map((c) => generateBoard(c));
const games = Array.from({ length: 500 }, (_, i) => playGame(boards[i % boards.length], mulberry32(i + 1)));

test('tidak ada kartu yang melompat lebih dari satu langkah di atas peak', () => {
  for (const log of games)
    for (const e of log) assert.ok(e.step <= e.peakBefore + 1, `langkah ${e.step} saat peak ${e.peakBefore}: ${e.card.text}`);
});

test('urutan terjaga: petting sebelum oral, oral sebelum bercinta (≥ 95% game)', () => {
  let ok = 0, counted = 0;
  for (const log of games) {
    const first = (tag) => log.findIndex((e) => has(e.card, tag));
    const p = first('petting'), o = first('oral'), x = first('penetrasi');
    if (x === -1 && o === -1) continue;
    counted++;
    const pettingBeforeOral = o === -1 || (p !== -1 && p < o);
    const oralBeforeSex = x === -1 || (o !== -1 && o < x);
    if (pettingBeforeOral && oralBeforeSex) ok++;
  }
  assert.ok(counted > 100, `terlalu sedikit game mencapai oral/bercinta: ${counted}`);
  assert.ok(ok / counted >= 0.95, `urutan benar ${ok}/${counted}`);
});

test('petting pertama muncul di tengah papan (rata-rata kotak 45–65)', () => {
  const cells = games.map((log) => log.find((e) => has(e.card, 'petting'))?.cell).filter(Boolean);
  const mean = cells.reduce((a, b) => a + b, 0) / cells.length;
  console.log(`petting pertama: rata-rata kotak ${mean.toFixed(1)} (${cells.length} game)`);
  assert.ok(mean >= 45 && mean <= 65, `rata-rata kotak petting pertama ${mean.toFixed(1)}`);
});

test('histogram langkah rata-rata per 10 kotak (dibaca manusia)', () => {
  const bands = Array.from({ length: 10 }, () => []);
  for (const log of games) for (const e of log) if (e.card.kind !== 'win') bands[Math.min(9, Math.floor((e.cell - 1) / 10))].push(e.step);
  const rows = bands.map((b, i) => {
    const avg = b.reduce((a, x) => a + x, 0) / (b.length || 1);
    return `kotak ${String(i * 10 + 1).padStart(2)}–${(i + 1) * 10}: langkah rata-rata ${avg.toFixed(1)}  ${'█'.repeat(Math.round(avg * 2))}`;
  });
  console.log(rows.join('\n'));
  // Kurva harus naik (tidak turun lebih dari 0.5 antar pita karena ular)
  const avgs = bands.map((b) => b.reduce((a, x) => a + x, 0) / (b.length || 1));
  for (let i = 1; i < avgs.length; i++) assert.ok(avgs[i] >= avgs[i - 1] - 0.5, `kurva turun di pita ${i + 1}`);
});
