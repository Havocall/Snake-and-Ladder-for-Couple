// Dadu Panas: tiga dadu (aksi, bagian tubuh, durasi). Indeks level 0–3 (tingkat 4–5 memakai 3).
export const DICE = {
  action: [
    ['cium', 'peluk', 'belai', 'bisiki', 'tiup', 'pijat'],
    ['cium', 'jilat', 'gigit lembut', 'tiup', 'pijat', 'belai dengan ujung jari'],
    ['jilat', 'gigit', 'hisap lembut', 'cium basah', 'belai dengan ujung jari', 'gesekkan bibir ke'],
    ['jilat', 'hisap', 'gigit', 'mainkan jari di', 'gesekkan tubuh ke', 'lakukan apa saja pada'],
  ],
  part: [
    ['pipi', 'kening', 'tangan', 'bahu', 'rambut', 'hidung'],
    ['leher', 'telinga', 'bibir', 'punggung', 'paha', 'perut'],
    ['leher', 'dada', 'paha dalam', 'perut bawah', 'punggung bawah', 'pinggul'],
    ['dada', 'puting', 'paha dalam', 'area intim', 'bokong', 'bagian pilihanmu'],
  ],
  sec: [15, 30, 45, 60, 90, 120],
};

// Padanan Inggris paralel ({x} = bagian tubuh)
export const DICE_EN = {
  action: [
    ["kiss {p}'s {x}", "cuddle {p}'s {x}", "caress {p}'s {x}", "whisper near {p}'s {x}", "blow softly on {p}'s {x}", "massage {p}'s {x}"],
    ["kiss {p}'s {x}", "lick {p}'s {x}", "gently bite {p}'s {x}", "blow softly on {p}'s {x}", "massage {p}'s {x}", "trace {p}'s {x} with your fingertips"],
    ["lick {p}'s {x}", "bite {p}'s {x}", "gently suck {p}'s {x}", "kiss {p}'s {x} deeply", "trace {p}'s {x} with your fingertips", "brush your lips over {p}'s {x}"],
    ["lick {p}'s {x}", "suck {p}'s {x}", "bite {p}'s {x}", "play your fingers over {p}'s {x}", "grind against {p}'s {x}", "do anything you like to {p}'s {x}"],
  ],
  part: [
    ['cheek', 'forehead', 'hand', 'shoulder', 'hair', 'nose'],
    ['neck', 'ear', 'lips', 'back', 'thigh', 'stomach'],
    ['neck', 'chest', 'inner thigh', 'lower belly', 'lower back', 'hips'],
    ['chest', 'nipples', 'inner thigh', 'intimate area', 'butt', 'favorite spot'],
  ],
};
const faceEn = (tpl) => tpl.split(' {p}')[0];

const INTIM_PARTS = ['paha dalam', 'puting', 'area intim', 'bokong'];
const INTIM_ACTIONS = ['mainkan jari di', 'gesekkan tubuh ke', 'gesekkan bibir ke', 'hisap', 'jilat'];

export const diceFaces = (level, lang = 'id') => lang === 'en'
  ? [DICE_EN.action[level].map(faceEn), DICE_EN.part[level], DICE.sec.map(String)]
  : [DICE.action[level], DICE.part[level], DICE.sec.map(String)];

const pick = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// limits tanpa 'petting' → sisi dadu intim dibuang (bila masih ada sisa pilihan)
export function rollHotDice(level, limits = null, rnd = Math.random) {
  let actions = DICE.action[level], parts = DICE.part[level];
  if (limits && !limits.includes('petting')) {
    actions = actions.filter((a) => !INTIM_ACTIONS.includes(a)).length ? actions.filter((a) => !INTIM_ACTIONS.includes(a)) : actions;
    parts = parts.filter((p) => !INTIM_PARTS.includes(p)).length ? parts.filter((p) => !INTIM_PARTS.includes(p)) : parts;
  }
  const action = pick(actions, rnd);
  const part = pick(parts, rnd);
  const sec = pick(DICE.sec, rnd);
  const ai = DICE.action[level].indexOf(action), pi = DICE.part[level].indexOf(part);
  const actionEn = DICE_EN.action[level][ai], partEn = DICE_EN.part[level][pi];
  return {
    action, part, sec,
    text: `${cap(action)} ${part} {p} selama ${sec} detik`,
    actionEn: faceEn(actionEn), partEn,
    textEn: `${cap(actionEn.replace('{x}', partEn))} for ${sec} seconds`,
  };
}
