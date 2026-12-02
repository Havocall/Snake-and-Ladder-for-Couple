import test from 'node:test';
import assert from 'node:assert/strict';
import { saveGame, loadGame, clearSave, isValidSave, timeAgo } from './save.js';

const sample = () => ({
  setup: {
    players: [{ name: 'Ani', color: '#c2185b', symbol: '♥', clothes: 4 }, { name: 'Budi', color: '#2a9d8f', symbol: '★', clothes: 4 }],
    level: 3, limits: ['ciuman', 'petting'], safeWord: 'Pisang', boardCode: 'K7PX2M',
  },
  boardCode: 'K7PX2M', level: 3, turn: 1, peak: 6, bonus: false, dice: 4,
  players: [{ name: 'Ani', color: '#c2185b', symbol: '♥', clothes: 3, pos: 57 }, { name: 'Budi', color: '#2a9d8f', symbol: '★', clothes: 4, pos: 49 }],
  dares: { 12: { kind: 'dare', text: 'Cium pipi {p}', step: 2, tags: ['ciuman'] } },
  used: ['Cium pipi {p}'],
  queue: [{ id: 3, kind: 'snake', text: '{p} boleh mencium lehermu', step: 6, tags: ['petting'] }],
});

test('tanpa localStorage (Node) semua fungsi tidak melempar error', () => {
  assert.equal(saveGame(sample()), false);
  assert.equal(loadGame(), null);
  assert.doesNotThrow(() => clearSave());
});

test('simpan lalu muat menghasilkan state yang sama', () => {
  const store = new Map();
  globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
  try {
    assert.equal(saveGame(sample()), true);
    const d = loadGame();
    const { version, savedAt, ...rest } = d;
    assert.equal(version, 1);
    assert.equal(typeof savedAt, 'number');
    assert.deepEqual(rest, JSON.parse(JSON.stringify(sample())));
    clearSave();
    assert.equal(loadGame(), null);
  } finally {
    delete globalThis.localStorage;
  }
});

test('data rusak, versi lain, atau angka di luar rentang ditolak dan dibuang', () => {
  const store = new Map();
  globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
  try {
    store.set('utc-save-v1', '{rusak');
    assert.equal(loadGame(), null);
    assert.equal(store.has('utc-save-v1'), false, 'data rusak harus dihapus');
    const base = { version: 1, savedAt: Date.now(), ...sample() };
    assert.ok(isValidSave(base));
    assert.ok(!isValidSave({ ...base, version: 2 }));
    assert.ok(!isValidSave({ ...base, peak: 11 }));
    assert.ok(!isValidSave({ ...base, players: [{ pos: 0, clothes: 1 }, { pos: 5, clothes: 1 }] }));
    assert.ok(!isValidSave({ ...base, turn: 2 }));
  } finally {
    delete globalThis.localStorage;
  }
});

test('teks waktu simpan', () => {
  const now = 10_000_000;
  assert.equal(timeAgo(now, now), 'baru saja');
  assert.equal(timeAgo(now - 12 * 60000, now), '12 menit lalu');
  assert.equal(timeAgo(now - 3 * 3600000, now), '3 jam lalu');
  assert.equal(timeAgo(now - 30 * 3600000, now), 'dari kemarin');
});
