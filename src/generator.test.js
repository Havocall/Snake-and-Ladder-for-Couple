import test from 'node:test';
import assert from 'node:assert/strict';
import { generateCard, countCombos, ALL_TAGS } from './generator.js';

const KINDS = ['dare', 'snake', 'ladder', 'together', 'truth'];
const FORBIDDEN = ['peluk leher', 'dengan ujung hidung', 'berbisik sambil menjilat'];
const FORBIDDEN_RE = [/kecup[^.]*120 detik/i, /lembut[^.]*lembut/i];
const SEX = ['petting', 'tangan', 'oral', 'penetrasi'];

test('kombinasi dare minimal 150 per langkah', () => {
  for (let s = 1; s <= 10; s++) assert.ok(countCombos('dare', s) >= 150, `langkah ${s}: ${countCombos('dare', s)}`);
});

test('kalimat bersih: tanpa placeholder sisa, spasi ganda, huruf pertama kapital', () => {
  for (let s = 1; s <= 10; s++)
    for (const kind of KINDS)
      for (let i = 0; i < 500; i++) {
        const c = generateCard(kind, s);
        assert.ok(c, `null: ${kind} langkah ${s}`);
        assert.equal(c.step, s);
        assert.ok(!c.text.replaceAll('{p}', '').match(/[{}]/), c.text);
        assert.ok(!/ {2}|, ,| ,/.test(c.text), c.text);
        assert.equal(c.text[0], c.text[0].toUpperCase(), c.text);
        if (c.label) assert.ok(c.label.split(' ').length <= 3, c.label);
      }
});

test('durasi sesuai rentang aksinya dan kelipatan 5 detik', () => {
  for (let s = 1; s <= 10; s++)
    for (let i = 0; i < 500; i++) {
      const c = generateCard('dare', s);
      assert.equal(c.sec % 5, 0, c.text);
      assert.ok(c.sec >= c.meta.min && c.sec <= c.meta.max, `${c.sec} di luar ${c.meta.min}-${c.meta.max}: ${c.text}`);
    }
});

test('tidak ada frasa terlarang', () => {
  for (let s = 1; s <= 10; s++)
    for (const kind of KINDS)
      for (let i = 0; i < 300; i++) {
        const c = generateCard(kind, s);
        for (const f of FORBIDDEN) assert.ok(!c.text.toLowerCase().includes(f), c.text);
        for (const re of FORBIDDEN_RE) assert.ok(!re.test(c.text), c.text);
      }
});

test('isi sesuai langkah: 1–5 tanpa tag seksual, 6–7 tanpa oral/penetrasi, 8 tanpa penetrasi, 9–10 bercinta', () => {
  for (let s = 1; s <= 10; s++)
    for (const kind of KINDS)
      for (let i = 0; i < 400; i++) {
        const c = generateCard(kind, s);
        const forbidden = s <= 5 ? SEX : s <= 7 ? ['oral', 'penetrasi'] : s === 8 ? ['penetrasi'] : [];
        for (const t of forbidden) assert.ok(!c.tags.includes(t), `langkah ${s} bertag ${t}: ${c.text}`);
        if (s === 6 || s === 7) assert.ok(c.tags.includes('petting') || kind === 'truth', `langkah ${s} tanpa petting: ${c.text}`);
        if (s === 8) assert.ok(c.tags.includes('oral') || kind === 'truth', `langkah 8 tanpa oral: ${c.text}`);
        if (s >= 9) assert.ok(c.tags.includes('penetrasi'), c.text);
      }
});

test('langkah 1–2 hanya bagian wajah/atas', () => {
  for (let s = 1; s <= 2; s++)
    for (const kind of KINDS)
      for (let i = 0; i < 300; i++) {
        const c = generateCard(kind, s);
        assert.ok(c.meta.group === null || ['wajah', 'atas'].includes(c.meta.group), c.text);
      }
});

test('batasan: tanpa oral, langkah 8 tidak menghasilkan kartu bertag oral', () => {
  const limits = ALL_TAGS.filter((t) => t !== 'oral');
  for (const kind of KINDS)
    for (let i = 0; i < 300; i++) {
      const c = generateCard(kind, 8, limits);
      if (c) assert.ok(!c.tags.includes('oral'), c.text);
    }
});
