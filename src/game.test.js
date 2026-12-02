import test from 'node:test';
import assert from 'node:assert/strict';
import { move, targetStep, allowedStep, pickStep, collision, cellCenter, snakeCurve, bezierPoint, MAX_STEP } from './game.js';

const B = {
  snakes: { 17: 7, 62: 19 },
  ladders: { 4: 14 },
  dares: [2, 40],
  truthDare: [6],
  hotDice: [15],
};

test('jalan biasa tanpa event', () => assert.deepEqual(move(30, 1, B), { path: [31], landed: 31, final: 31, event: null }));
test('tangga', () => {
  const r = move(1, 3, B);
  assert.equal(r.final, 14);
  assert.equal(r.event, 'ladder');
});
test('ular', () => {
  const r = move(14, 3, B);
  assert.equal(r.final, 7);
  assert.equal(r.event, 'snake');
});
test('kotak tantangan & jujur/berani & dadu panas', () => {
  assert.equal(move(1, 1, B).event, 'dare');
  assert.equal(move(1, 5, B).event, 'truthdare');
  assert.equal(move(10, 5, B).event, 'hotdice');
});
test('pantul di 100', () => assert.deepEqual(move(97, 5, B).path, [98, 99, 100, 99, 98]));
test('tepat 100', () => assert.equal(move(97, 3, B).final, 100));

test('langkah sasaran: naik bertahap, tidak pernah turun, dibatasi level', () => {
  assert.equal(MAX_STEP[3], 10);
  for (let lv = 0; lv < 4; lv++)
    for (let n = 2; n <= 100; n++) {
      assert.ok(targetStep(n, lv) >= targetStep(n - 1, lv), `turun di kotak ${n}`);
      assert.ok(targetStep(n, lv) - targetStep(n - 1, lv) <= 1, `melompat di kotak ${n}`);
      assert.ok(targetStep(n, lv) <= MAX_STEP[lv]);
    }
  assert.equal(targetStep(100, 3), 10);
  assert.ok(targetStep(1, 3) <= 2);
});

test('langkah diizinkan tidak pernah melebihi peak + 1', () => {
  assert.equal(allowedStep(95, 3, 0), 1);
  assert.equal(allowedStep(95, 3, 5), 6);
  assert.equal(allowedStep(1, 3, 9), targetStep(1, 3));
  for (let n = 1; n <= 100; n++) for (let pk = 0; pk <= 10; pk++) assert.ok(allowedStep(n, 3, pk) <= pk + 1);
});

test('pickStep: tidak pernah di atas allowed dan minimal 1', () => {
  for (let a = 1; a <= 10; a++)
    for (let i = 0; i < 200; i++) {
      const s = pickStep(a);
      assert.ok(s <= a && s >= Math.max(1, a - 2), `${a} -> ${s}`);
    }
});

test('tabrakan pion', () => {
  assert.ok(collision([{ pos: 5 }, { pos: 5 }]));
  assert.ok(!collision([{ pos: 1 }, { pos: 1 }]));
  assert.ok(!collision([{ pos: 5 }, { pos: 6 }]));
});

test('koordinat papan', () => {
  assert.deepEqual(cellCenter(1), { x: 5, y: 95 });
  assert.deepEqual(cellCenter(11), { x: 95, y: 85 });
  assert.deepEqual(cellCenter(100), { x: 5, y: 5 });
});

test('kurva ular: ujung kurva = kepala dan ekor', () => {
  const c = snakeCurve(50, 20);
  assert.deepEqual(bezierPoint(c, 0), cellCenter(50));
  const end = bezierPoint(c, 1);
  assert.ok(Math.abs(end.x - cellCenter(20).x) < 1e-9 && Math.abs(end.y - cellCenter(20).y) < 1e-9);
});
