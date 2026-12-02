import test from 'node:test';
import assert from 'node:assert/strict';
import { STRINGS, translate } from './i18n.js';
import { EN_TEXT, EN_LABEL } from './cards.en.js';
import { handDeck, cardText, cardLabel } from './cards.js';
import { generateCard } from './generator.js';
import { rollHotDice } from './hotDice.js';

const vars = (v) => (typeof v === 'string' ? [...v.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',') : '');

test('kunci bahasa Indonesia & Inggris sama persis, tidak ada yang kosong', () => {
  const id = Object.keys(STRINGS.id).sort(), en = Object.keys(STRINGS.en).sort();
  assert.deepEqual(en, id);
  for (const k of id) {
    const a = STRINGS.id[k], b = STRINGS.en[k];
    assert.equal(typeof a, typeof b, k);
    assert.ok(JSON.stringify(b).length > 2, `kosong: ${k}`);
    if (Array.isArray(a)) assert.equal(a.length, b.length, `panjang array ${k}`);
    if (a && typeof a === 'object' && !Array.isArray(a)) assert.deepEqual(Object.keys(b).sort(), Object.keys(a).sort(), k);
    assert.equal(vars(b), vars(a), `variabel berbeda di ${k}`);
  }
});

test('translate mengganti variabel dan jatuh ke bahasa Indonesia jika kunci hilang', () => {
  assert.equal(translate('en', 'game.square', { n: 12 }), 'Square 12');
  assert.equal(translate('id', 'game.square', { n: 12 }), 'Kotak 12');
  assert.equal(translate('en', 'kunci-tidak-ada'), 'kunci-tidak-ada');
});

test('setiap kartu tulisan tangan punya terjemahan Inggris; kartu tantangan punya label ≤ 3 kata', () => {
  for (const kind of ['dare', 'snake', 'ladder', 'truth', 'together', 'win'])
    for (let s = 1; s <= 10; s++)
      for (const c of handDeck(kind, s)) {
        assert.ok(EN_TEXT[c.text], `belum diterjemahkan: ${c.text}`);
        assert.equal((EN_TEXT[c.text].match(/\{p\}/g) || []).length > 0, c.text.includes('{p}'), `{p} hilang/lebih: ${c.text}`);
        if (kind === 'dare') {
          assert.ok(EN_LABEL[c.text], `label belum ada: ${c.text}`);
          assert.ok(EN_LABEL[c.text].split(' ').length <= 3);
        }
        assert.equal(cardText(c, 'en'), EN_TEXT[c.text]);
        assert.equal(cardText(c, 'id'), c.text);
      }
});

test('kartu generator berbahasa Inggris bersih di setiap langkah & jenis', () => {
  for (let s = 1; s <= 10; s++)
    for (const kind of ['dare', 'snake', 'ladder', 'together', 'truth'])
      for (let i = 0; i < 500; i++) {
        const c = generateCard(kind, s);
        const en = cardText(c, 'en');
        assert.ok(c.textEn, `tanpa textEn: ${c.text}`);
        assert.ok(!en.replaceAll('{p}', '').match(/[{}]/), en);
        assert.ok(!/ {2}|, ,| ,/.test(en), en);
        assert.equal(en[0], en[0].toUpperCase(), en);
        assert.ok(!/\b(selama|detik|dengan|untuk|sambil)\b/.test(en), `bocor bahasa Indonesia: ${en}`);
        if (c.label) assert.ok(cardLabel(c, 'en').split(' ').length <= 3, cardLabel(c, 'en'));
      }
});

test('bahasa tidak memengaruhi balance: langkah, tag, durasi sama untuk kedua bahasa', () => {
  for (let s = 1; s <= 10; s++) {
    const c = generateCard('dare', s);
    // satu objek kartu menyimpan kedua bahasa, jadi langkah/tag/durasi otomatis identik
    assert.ok(c.text && c.textEn);
    const secId = c.text.match(/(\d+) detik/)?.[1];
    const secEn = c.textEn.match(/(\d+) seconds/)?.[1];
    assert.equal(secEn, secId, `durasi berbeda: ${c.text} | ${c.textEn}`);
  }
});

test('Dadu Panas punya kalimat Inggris', () => {
  for (let lv = 0; lv < 4; lv++)
    for (let i = 0; i < 100; i++) {
      const r = rollHotDice(lv);
      assert.ok(r.textEn.includes(`for ${r.sec} seconds`) && r.textEn.includes('{p}'), r.textEn);
    }
});
