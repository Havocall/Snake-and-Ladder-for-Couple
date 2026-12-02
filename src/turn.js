// Menentukan kartu yang muncul saat pion berhenti. Dipakai Game.jsx dan tes simulasi,
// sehingga aturan kurva intensitas yang diuji sama persis dengan yang dimainkan.
import { allowedStep, pickStep, targetStep, MAX_STEP } from './game.js';
import { pickCard, ALL_TAGS } from './cards.js';

// r = hasil move(); ctx = { level, peak, limits, used, dares, rng? }
export function cardsForLanding(r, { collided, won }, ctx) {
  const { level, peak, limits, used, dares, rng = Math.random } = ctx;
  const deal = (kind, step) => pickCard(kind, step, limits, used);
  const allowedAt = (n) => allowedStep(n, level, peak);
  // Tertinggal dari sasaran papan → kartu tepat di batas agar cepat mengejar (tetap maks peak + 1).
  // Tidak tertinggal → campuran natural lewat pickStep.
  const stepAt = (n) => {
    const a = allowedAt(n);
    return targetStep(n, level) > a ? a : pickStep(a, rng);
  };
  if (won) return [deal('win', Math.min(MAX_STEP[level], peak + 1))];

  const out = [];
  const a = allowedAt(r.final);
  if (collided) out.push(deal('together', stepAt(r.final)));
  switch (r.event) {
    case 'dare': {
      const printed = dares[r.final];
      // Kartu papan terlalu tinggi untuk pemanasan saat ini → diganti versi yang diizinkan
      out.push(printed.step > a ? { ...deal('dare', stepAt(r.final)), adjusted: true } : { ...printed });
      break;
    }
    case 'truthdare':
      out.push({ kind: 'truthdare', allowed: a, step: a });
      break;
    case 'hotdice':
      out.push({ kind: 'hotdice', step: stepAt(r.final) });
      break;
    case 'snake':
      out.push(deal('snake', stepAt(r.landed)));
      break;
    case 'ladder':
      out.push(deal('ladder', stepAt(r.final)));
      break;
    default:
      break;
  }
  return out;
}

// Pilihan Jujur/Berani: Berani tepat di langkah yang diizinkan, tidak +1
export function chooseTruthDare(type, allowed, ctx) {
  const { limits, used, rng = Math.random } = ctx;
  return type === 'truth' ? pickCard('truth', pickStep(allowed, rng), limits, used) : pickCard('dare', allowed, limits, used);
}

// Aktivitas inti tiap langkah. Peak hanya boleh mencapai langkah ini lewat kartu yang benar-benar
// berisi aktivitas tersebut, supaya urutan petting → oral → bercinta tidak bisa dilewati.
const CORE = { 6: 'petting', 7: 'petting', 8: 'oral', 9: 'penetrasi', 10: 'penetrasi' };

// Peak hanya naik saat kartu diselesaikan (bukan dilewati/dikaburi)
export function nextPeak(peak, card, mode, limits = ALL_TAGS) {
  if (mode !== 'done' || !card.step) return peak;
  const core = CORE[card.step];
  const representative = !core || !limits.includes(core) || (card.kind !== 'truth' && (card.tags ?? []).includes(core));
  return Math.max(peak, representative ? card.step : card.step - 1);
}

// Dadu panas: isi dadu per langkah (1–3 manis, 4–5 hangat, 6–7 panas, 8–10 liar)
export const hotDiceIndex = (step) => (step <= 3 ? 0 : step <= 5 ? 1 : step <= 7 ? 2 : 3);
