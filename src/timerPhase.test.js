import test from 'node:test';
import assert from 'node:assert/strict';
import { timerPhase } from './timerPhase.js';

test('fase timer 60 detik', () => {
  assert.equal(timerPhase(60, 60), 'santai');
  assert.equal(timerPhase(11, 60), 'santai');
  assert.equal(timerPhase(10, 60), 'menipis');
  assert.equal(timerPhase(6, 60), 'menipis');
  assert.equal(timerPhase(5, 60), 'kritis');
  assert.equal(timerPhase(1, 60), 'kritis');
  assert.equal(timerPhase(0, 60), 'habis');
});

test('fase timer pendek 10 detik: langsung santai lalu kritis', () => {
  assert.equal(timerPhase(10, 10), 'santai');
  assert.equal(timerPhase(4, 10), 'santai');
  assert.equal(timerPhase(3, 10), 'kritis');
  assert.equal(timerPhase(0, 10), 'habis');
});

test('fase tidak pernah mundur saat waktu berkurang', () => {
  const order = ['santai', 'menipis', 'kritis', 'habis'];
  for (const total of [5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 300]) {
    let prev = 0;
    for (let left = total; left >= 0; left--) {
      const i = order.indexOf(timerPhase(left, total));
      assert.ok(i >= prev, `total ${total}, sisa ${left}`);
      prev = i;
    }
  }
});
