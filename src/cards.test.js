import test from 'node:test';
import assert from 'node:assert/strict';
import { pickCard, dealBoard, fill, handDeck, LIMITS_BY_LEVEL, DEFAULT_LIMITS } from './cards.js';
import { generateBoard } from './boardGen.js';
import { ALL_TAGS } from './generator.js';

const KINDS = ['dare', 'snake', 'ladder', 'truth', 'together', 'win'];
const SEX = ['petting', 'tangan', 'oral', 'penetrasi'];

test('kartu tulisan tangan: tag sesuai langkahnya', () => {
  for (const kind of KINDS)
    for (let s = 1; s <= 10; s++)
      for (const c of handDeck(kind, s)) {
        assert.equal(c.step, s);
        const forbidden = s <= 5 ? SEX : s <= 7 ? ['oral', 'penetrasi'] : s === 8 ? ['penetrasi'] : [];
        for (const t of forbidden) assert.ok(!c.tags.includes(t), `langkah ${s} bertag ${t}: ${c.text}`);
        if (s >= 9 && kind !== 'win' && kind !== 'truth') assert.ok(c.tags.includes('penetrasi'), c.text);
      }
});

test('setiap jenis kartu tersedia minimal 6 variasi per langkah (tulisan tangan + generator)', () => {
  for (const kind of ['dare', 'snake', 'ladder', 'truth', 'together'])
    for (let s = 1; s <= 10; s++) {
      const used = new Set();
      for (let i = 0; i < 6; i++) {
        const c = pickCard(kind, s, ALL_TAGS, used);
        assert.equal(c.step, s, `${kind} langkah ${s} turun ke ${c.step}`);
      }
    }
});

test('pickCard tidak pernah naik di atas langkah yang diminta, juga saat batasan ketat', () => {
  const tight = ['ciuman'];
  for (const kind of KINDS)
    for (let s = 1; s <= 10; s++)
      for (let i = 0; i < 30; i++) {
        const c = pickCard(kind, s, tight, new Set());
        assert.ok(c.step <= s, `${kind}: ${c.step} > ${s}`);
        assert.ok((c.tags ?? []).every((t) => tight.includes(t)), c.text);
      }
});

test('dealBoard mengisi semua kotak tantangan tanpa duplikat, untuk setiap level', () => {
  const board = generateBoard('K7PX2M');
  for (let lv = 0; lv < 4; lv++) {
    const cards = dealBoard(board.dares, lv, ALL_TAGS);
    assert.deepEqual(Object.keys(cards).map(Number).sort((a, b) => a - b), [...board.dares].sort((a, b) => a - b));
    const texts = Object.values(cards).map((c) => c.text);
    assert.equal(new Set(texts).size, texts.length, `duplikat di level ${lv}`);
  }
});

test('pickCard tidak mengulang dalam satu game (40 kartu jujur)', () => {
  const used = new Set();
  const seen = new Set();
  for (let i = 0; i < 40; i++) seen.add(pickCard('truth', 3, ALL_TAGS, used).text);
  assert.equal(seen.size, 40);
});

test('fill mengganti {p} dan {me}', () => {
  assert.equal(fill('{me} cium {p}', 'Ani', 'Budi'), 'Ani cium Budi');
});

test('batasan per level dan default', () => {
  assert.deepEqual(LIMITS_BY_LEVEL[0], []);
  assert.ok(LIMITS_BY_LEVEL[1].includes('buka-pakaian'));
  assert.deepEqual(LIMITS_BY_LEVEL[3], ALL_TAGS);
  assert.ok(!DEFAULT_LIMITS.includes('ikat'));
});
