// Fase hitung mundur timer (lihat prompt 10). Murni, tanpa React, agar mudah diuji.
export function timerThresholds(total) {
  return { menipis: Math.min(10, Math.ceil(0.3 * total)), kritis: total <= 10 ? 3 : 5 };
}

// 'santai' | 'menipis' | 'kritis' | 'habis'
export function timerPhase(left, total) {
  if (left <= 0) return 'habis';
  const { menipis, kritis } = timerThresholds(total);
  if (left <= kritis) return 'kritis';
  if (left <= menipis) return 'menipis';
  return 'santai';
}
