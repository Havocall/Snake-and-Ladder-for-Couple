import test from 'node:test';
import assert from 'node:assert/strict';
import * as sound from './sound.js';

test('semua efek aman dipanggil tanpa AudioContext', () => {
  const calls = [
    sound.click, sound.roll, () => sound.hop(3), () => sound.climb(900), () => sound.slide(1200), sound.diceLand,
    () => sound.card('dare'), () => sound.card('win'), sound.hotDice, sound.collision, sound.strip,
    sound.timerEnd, sound.win, sound.pause, () => sound.setZone(2),
    () => sound.duckMusic(true), () => sound.duckMusic(false), sound.startMusic, sound.stopMusic, sound.unlock,
  ];
  for (const fn of calls) assert.doesNotThrow(fn);
});

test('pengaturan default tersedia', () => {
  const s = sound.getSettings();
  assert.equal(typeof s.volume, 'number');
  assert.equal(s.music, false, 'musik latar harus mati secara default');
});

test('suara hitung mundur aman dan nada tik naik saat waktu menipis', () => {
  for (const fn of [sound.timerTickSoft, () => sound.timerTickUrgent(3), sound.timerHalf]) assert.doesNotThrow(fn);
  let prev = 0;
  for (let n = 5; n >= 1; n--) {
    const f = sound.urgentPitch(n);
    assert.ok(f > prev && f >= 600 && f <= 1400, `n=${n} f=${f}`);
    prev = f;
  }
});
