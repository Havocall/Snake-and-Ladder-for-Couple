import test from 'node:test';
import assert from 'node:assert/strict';
import { generateBoard, simulateTurns, isBalanced, validateRules, DEFAULT_BOARD } from './boardGen.js';
import { mulberry32, makeSeed } from './rng.js';

const codes = Array.from({ length: 200 }, () => makeSeed());

test('kode yang sama menghasilkan papan yang sama', () => {
  assert.deepEqual(generateBoard('K7PX2M'), generateBoard('K7PX2M'));
});

test('hampir semua kode menghasilkan papan valid (bukan cadangan)', () => {
  const fallback = codes.filter((c) => generateBoard(c).fallback).length;
  assert.ok(fallback <= codes.length * 0.02, `cadangan ${fallback}/${codes.length}`);
});

test('setiap papan non-cadangan lolos semua aturan penempatan', () => {
  for (const c of codes) {
    const b = generateBoard(c);
    if (b.fallback) continue;
    assert.equal(validateRules(b), null, `${c}: ${validateRules(b)}`);
    assert.equal(b.dares.length, 24);
    assert.equal(b.truthDare.length, 5);
    assert.equal(b.hotDice.length, 5);
  }
});

test('papan cadangan lolos semua aturan dan seimbang', () => {
  assert.equal(validateRules(DEFAULT_BOARD), null);
  const t = simulateTurns(DEFAULT_BOARD, mulberry32(42), 1000);
  assert.ok(isBalanced(t), `rata-rata ${(t.reduce((a, b) => a + b, 0) / t.length).toFixed(1)}`);
});

test('papan non-cadangan rata-rata berada di rentang seimbang (3000 simulasi)', () => {
  for (const c of codes.slice(0, 40)) {
    const b = generateBoard(c);
    if (b.fallback) continue;
    const t = simulateTurns(b, mulberry32(7), 3000);
    const mean = t.reduce((a, x) => a + x, 0) / t.length;
    assert.ok(mean >= 26 && mean <= 40, `${c} rata-rata ${mean.toFixed(1)}`);
  }
});

test('ringkasan 5 papan contoh (dibaca manusia)', () => {
  for (const c of ['K7PX2M', 'ABCD23', 'QWER45', 'ZX9K2M', 'MNPT78']) {
    const b = generateBoard(c);
    const up = Object.entries(b.ladders).reduce((n, [f, t]) => n + (t - f), 0);
    const down = Object.entries(b.snakes).reduce((n, [h, t]) => n + (h - t), 0);
    const mean = simulateTurns(b, mulberry32(3), 1000).reduce((a, x) => a + x, 0) / 1000;
    console.log(`${c}: cadangan=${b.fallback} rata-rata=${mean.toFixed(1)} naik/turun=${(up / down).toFixed(2)} tangga=${JSON.stringify(b.ladders)} ular=${JSON.stringify(b.snakes)}`);
  }
});
