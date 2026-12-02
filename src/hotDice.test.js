import test from 'node:test';
import assert from 'node:assert/strict';
import { DICE, rollHotDice } from './hotDice.js';

test('hasil dadu selalu dari isi level yang benar', () => {
  for (let lv = 0; lv < 4; lv++) {
    for (let i = 0; i < 50; i++) {
      const r = rollHotDice(lv);
      assert.ok(DICE.action[lv].includes(r.action));
      assert.ok(DICE.part[lv].includes(r.part));
      assert.ok(DICE.sec.includes(r.sec));
      assert.ok(r.text.includes(`selama ${r.sec} detik`));
    }
  }
});

test('setiap dadu punya 6 sisi', () => {
  for (let lv = 0; lv < 4; lv++) {
    assert.equal(DICE.action[lv].length, 6);
    assert.equal(DICE.part[lv].length, 6);
  }
  assert.equal(DICE.sec.length, 6);
});
