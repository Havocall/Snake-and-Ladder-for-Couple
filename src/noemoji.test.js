// Memastikan tidak ada emoji "alay" di kode tampilan (lihat prompt 12).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const DIR = new URL('.', import.meta.url);
const ALLOWED = new Set(['✓', '♥', '♦', '★', '✿', '☾', '✦']);
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{23E9}-\u{23FA}]/gu;

test('tidak ada emoji di komponen, data kartu, dan gaya', () => {
  const files = readdirSync(DIR).filter((f) => /\.(jsx|js|css)$/.test(f) && !f.includes('.test.'));
  const found = [];
  for (const f of files) {
    const lines = readFileSync(new URL(f, DIR), 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const ch of line.match(EMOJI) ?? []) if (!ALLOWED.has(ch)) found.push(`${f}:${i + 1} ${ch}`);
    });
  }
  assert.deepEqual(found, []);
});
