// Pengaman tampilan: ikon tidak boleh hilang karena kelas CSS bentrok (lihat prompt 12).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const DIR = new URL('.', import.meta.url);
const css = readFileSync(new URL('styles.css', DIR), 'utf8');
const jsxFiles = readdirSync(DIR).filter((f) => f.endsWith('.jsx'));

test('tidak ada selektor CSS dengan kelas ambigu .icon', () => {
  assert.deepEqual(css.match(/\.icon(?![\w-])/g) ?? [], []);
});

test('aturan yang menyasar ikon SVG (.ico) tidak mengatur padding', () => {
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    for (const sel of selectors.split(',')) {
      const target = sel.trim().split(/\s+/).pop(); // elemen yang benar-benar dikenai aturan
      if (/\.ico(?![\w-])/.test(target)) assert.ok(!/padding/.test(body), `padding pada ${sel.trim()}`);
    }
  }
});

test('setiap tombol icon-btn berisi <Icon> dan punya aria-label + title', () => {
  let count = 0;
  for (const f of jsxFiles) {
    const src = readFileSync(new URL(f, DIR), 'utf8');
    for (const part of src.split('<button').slice(1)) {
      const button = part.slice(0, part.indexOf('</button>'));
      if (!button.includes('icon-btn')) continue;
      count++;
      assert.match(button, /aria-label=/, `${f}: icon-btn tanpa aria-label`);
      assert.match(button, /\btitle=/, `${f}: icon-btn tanpa title`);
      assert.match(button, /<Icon\b/, `${f}: icon-btn tanpa ikon`);
    }
  }
  assert.ok(count >= 5, `hanya ${count} tombol icon-btn ditemukan`);
});
