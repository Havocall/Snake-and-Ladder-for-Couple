// Generator tantangan per LANGKAH intensitas 1–10 (lihat prompt 03 & 07).
// Aksi dikurasi utuh, cara punya aturan kecocokan, durasi wajar per aksi.
export const ALL_TAGS = ['ciuman', 'buka-pakaian', 'sentuhan-kulit', 'suhu', 'ikat', 'petting', 'tangan', 'oral', 'penetrasi'];

// mode: mulut | tangan | tubuh | napas. part null = aksi tanpa bagian tubuh.
// suffix = keterangan setelah nama pasangan, mis. "dari luar pakaian dalam".
// actSuffix = keterangan untuk kalimat dari sudut pandang pasangan (hadiah/ular/pertanyaan).
const A = (cmd, act, part, mode, min, max, tags = [], short = cmd, suffix = '', actSuffix = suffix) =>
  ({ cmd, act, part, mode, min, max, tags, short, suffix, actSuffix });

const ACTIONS = {
  // 1 Romantis: pelukan, pegangan tangan, pijat ringan — tanpa tag
  1: [
    A('peluk', 'memeluk', null, 'tubuh', 20, 60),
    A('peluk erat', 'memeluk erat', null, 'tubuh', 20, 60, [], 'peluk'),
    A('peluk dari belakang', 'memeluk dari belakang', null, 'tubuh', 20, 60, [], 'peluk'),
    A('dekap', 'mendekap', null, 'tubuh', 30, 60),
    A('belai', 'membelai', 'rambut', 'tangan', 30, 90),
    A('belai', 'membelai', 'pipi', 'tangan', 30, 60),
    A('usap', 'mengusap', 'bahu', 'tangan', 30, 60),
    A('pijat', 'memijat', 'bahu', 'tangan', 60, 180),
    A('pijat', 'memijat', 'tangan', 'tangan', 60, 120),
    A('genggam', 'menggenggam', 'tangan', 'tangan', 60, 120),
    A('genggam erat', 'menggenggam erat', null, 'tangan', 30, 60, [], 'genggam'),
    A('rangkul', 'merangkul', 'bahu', 'tubuh', 30, 90),
    A('bisiki', 'membisiki', 'telinga', 'mulut', 20, 60),
    A('dansa pelan', 'berdansa pelan', null, 'tubuh', 60, 120, [], 'dansa'),
  ],
  // 2 Kecupan: ciuman pipi/kening/tangan
  2: [
    A('cium', 'mencium', 'pipi', 'mulut', 5, 20, ['ciuman']),
    A('cium', 'mencium', 'kening', 'mulut', 5, 20, ['ciuman']),
    A('cium', 'mencium', 'tangan', 'mulut', 5, 15, ['ciuman']),
    A('cium', 'mencium', 'hidung', 'mulut', 5, 15, ['ciuman']),
    A('kecup', 'mengecup', 'rambut', 'mulut', 5, 15, ['ciuman']),
    A('kecup', 'mengecup', 'bahu', 'mulut', 5, 20, ['ciuman']),
    A('kecup', 'mengecup', 'pipi', 'mulut', 5, 20, ['ciuman']),
    A('kecup', 'mengecup', 'kening', 'mulut', 5, 20, ['ciuman']),
    A('kecup', 'mengecup', 'tangan', 'mulut', 5, 15, ['ciuman']),
    A('tiup', 'meniup', 'telinga', 'napas', 10, 30),
    A('tiup', 'meniup', 'leher', 'napas', 10, 30),
    A('pijat', 'memijat', 'punggung', 'tangan', 60, 180),
    A('elus', 'mengelus', 'punggung', 'tangan', 60, 120),
  ],
  // 3 Menggoda: ciuman bibir & leher, sentuhan di atas pakaian
  3: [
    A('cium', 'mencium', 'bibir', 'mulut', 10, 30, ['ciuman']),
    A('cium', 'mencium', 'leher', 'mulut', 10, 45, ['ciuman']),
    A('kecup', 'mengecup', 'leher', 'mulut', 10, 30, ['ciuman']),
    A('gigit lembut', 'menggigit lembut', 'bibir', 'mulut', 5, 15, ['ciuman'], 'gigit'),
    A('gigit lembut', 'menggigit lembut', 'telinga', 'mulut', 5, 15, ['ciuman'], 'gigit'),
    A('belai', 'membelai', 'pinggang', 'tangan', 30, 90, ['sentuhan-kulit']),
    A('belai', 'membelai', 'paha', 'tangan', 30, 90, ['sentuhan-kulit'], 'belai', 'dari luar celana'),
    A('pangku', 'memangku', null, 'tubuh', 60, 120, ['sentuhan-kulit']),
    A('remas', 'meremas', 'pinggang', 'tangan', 20, 60, ['sentuhan-kulit']),
    A('tarik', 'menarik', 'pinggang', 'tubuh', 20, 40, ['sentuhan-kulit'], 'tarik', 'mendekat'),
    A('pijat', 'memijat', 'paha', 'tangan', 60, 120, ['sentuhan-kulit'], 'pijat', 'dari luar celana'),
    A('pijat', 'memijat', 'pinggul', 'tangan', 60, 120, ['sentuhan-kulit']),
    A('sentuh pelan', 'menyentuh pelan', 'bokong', 'tangan', 30, 60, ['sentuhan-kulit'], 'sentuh', 'dari luar celana'),
  ],
  // 4 Membuka: buka pakaian luar, pijat, lap dance, ciuman tubuh atas
  4: [
    A('lepas aksesori', 'melepas aksesorimu', null, 'tangan', 10, 30, ['buka-pakaian'], 'lepas'),
    A('buka kancing baju', 'membuka kancing bajumu', null, 'tangan', 10, 30, ['buka-pakaian'], 'buka kancing'),
    A('lepas kaus', 'melepas kausmu', null, 'tangan', 10, 30, ['buka-pakaian'], 'lepas kaus'),
    A('lepas celana', 'melepas celanamu', null, 'tangan', 15, 30, ['buka-pakaian'], 'lepas celana'),
    A('beri lap dance untuk', 'memberimu lap dance', null, 'tubuh', 60, 120, ['sentuhan-kulit'], 'lap dance'),
    A('pijat', 'memijat', 'punggung', 'tangan', 60, 180, ['sentuhan-kulit']),
    A('pijat', 'memijat', 'pinggul', 'tangan', 60, 120, ['sentuhan-kulit']),
    A('cium', 'mencium', 'dada', 'mulut', 20, 60, ['sentuhan-kulit']),
    A('cium', 'mencium', 'punggung', 'mulut', 10, 30, ['sentuhan-kulit']),
    A('cium', 'mencium', 'perut', 'mulut', 10, 30, ['sentuhan-kulit']),
    A('usap', 'mengusap', 'dada', 'tangan', 30, 60, ['sentuhan-kulit']),
    A('elus', 'mengelus', 'perut', 'tangan', 30, 90, ['sentuhan-kulit']),
    A('peluk dari belakang', 'memeluk dari belakang', null, 'tubuh', 30, 60, ['sentuhan-kulit'], 'peluk'),
  ],
  // 5 Kulit ke kulit: ciuman & sentuhan tubuh, es batu, ikat ringan
  5: [
    A('jilat', 'menjilat', 'leher', 'mulut', 10, 30, ['sentuhan-kulit']),
    A('jilat', 'menjilat', 'perut', 'mulut', 10, 30, ['sentuhan-kulit']),
    A('cium', 'mencium', 'pinggang', 'mulut', 10, 30, ['sentuhan-kulit']),
    A('cium', 'mencium', 'paha', 'mulut', 10, 30, ['sentuhan-kulit']),
    A('gigit lembut', 'menggigit lembut', 'bahu', 'mulut', 5, 20, ['sentuhan-kulit'], 'gigit'),
    A('gigit lembut', 'menggigit lembut', 'leher', 'mulut', 5, 20, ['sentuhan-kulit'], 'gigit'),
    A('remas', 'meremas', 'bokong', 'tangan', 20, 60, ['sentuhan-kulit']),
    A('belai', 'membelai', 'paha', 'tangan', 30, 90, ['sentuhan-kulit']),
    A('gesek', 'menggesek', 'pinggul', 'tubuh', 30, 60, ['sentuhan-kulit']),
    A('tempelkan es batu ke', 'menempelkan es batu ke', 'leher', 'tangan', 10, 30, ['suhu'], 'es batu'),
    A('tempelkan es batu ke', 'menempelkan es batu ke', 'perut', 'tangan', 10, 30, ['suhu'], 'es batu'),
    A('ikat', 'mengikat', 'tangan', 'tangan', 30, 60, ['ikat']),
    A('tutup mata', 'menutup matamu', null, 'tangan', 30, 60, ['ikat'], 'tutup mata', 'lalu goda dia', 'lalu menggodamu'),
  ],
  // 6 Petting ringan: di atas pakaian dalam
  6: [
    A('belai', 'membelai', 'area intim', 'tangan', 30, 90, ['petting'], 'belai', 'dari luar pakaian dalam'),
    A('tekan pelan', 'menekan pelan', 'area intim', 'tangan', 30, 60, ['petting'], 'tekan', 'dari luar pakaian dalam'),
    A('cium', 'mencium', 'dada', 'mulut', 20, 60, ['petting'], 'cium', 'dari luar pakaian dalam'),
    A('remas', 'meremas', 'paha dalam', 'tangan', 30, 90, ['petting']),
    A('belai dengan ujung jari', 'membelai dengan ujung jari', 'paha dalam', 'tangan', 30, 90, ['petting'], 'belai'),
    A('gesekkan tubuh ke', 'menggesekkan tubuh ke', 'pinggul', 'tubuh', 30, 90, ['petting'], 'gesek'),
    A('gesekkan pinggul ke', 'menggesekkan pinggul ke', 'paha', 'tubuh', 30, 90, ['petting'], 'gesek'),
    A('kecup', 'mengecup', 'paha dalam', 'mulut', 20, 60, ['petting']),
    A('gigit lembut', 'menggigit lembut', 'paha dalam', 'mulut', 10, 30, ['petting'], 'gigit'),
    A('remas', 'meremas', 'bokong', 'tangan', 20, 60, ['petting']),
    A('duduk di pangkuan', 'duduk di pangkuanmu', null, 'tubuh', 60, 120, ['petting'], 'pangku', 'sambil bergoyang pelan'),
    A('tiup', 'meniup', 'paha dalam', 'napas', 10, 30, ['petting']),
    A('jilat', 'menjilat', 'paha dalam', 'mulut', 20, 60, ['petting']),
  ],
  // 7 Petting: kulit langsung & tangan (handjob/fingering)
  7: [
    A('mainkan jari di', 'memainkan jari di', 'area intim', 'tangan', 60, 120, ['petting', 'tangan'], 'jari'),
    A('manjakan area intim', 'memanjakan area intimmu', null, 'tangan', 60, 120, ['petting', 'tangan'], 'tangan', 'dengan tangan'),
    A('usap', 'mengusap', 'area intim', 'tangan', 60, 90, ['petting', 'tangan']),
    A('tekan pelan', 'menekan pelan', 'area intim', 'tangan', 45, 90, ['petting', 'tangan'], 'tekan'),
    A('sentuh', 'menyentuh', 'area intim', 'tangan', 30, 60, ['petting', 'tangan']),
    A('belai', 'membelai', 'puting', 'tangan', 30, 60, ['petting']),
    A('kulum', 'mengulum', 'puting', 'mulut', 30, 90, ['petting']),
    A('jilat', 'menjilat', 'puting', 'mulut', 30, 60, ['petting']),
    A('hisap', 'menghisap', 'puting', 'mulut', 30, 60, ['petting']),
    A('cium', 'mencium', 'puting', 'mulut', 20, 40, ['petting']),
    A('gesekkan tubuh telanjang ke', 'menggesekkan tubuh telanjang ke', 'paha dalam', 'tubuh', 60, 90, ['petting', 'buka-pakaian'], 'gesek'),
    A('pijat', 'memijat', 'paha dalam', 'tangan', 60, 120, ['petting']),
  ],
  // 8 Oral
  8: [
    A('jilat', 'menjilat', 'area intim', 'mulut', 60, 120, ['oral']),
    A('jilat perlahan', 'menjilat perlahan', 'area intim', 'mulut', 60, 120, ['oral'], 'jilat'),
    A('hisap lembut', 'menghisap lembut', 'area intim', 'mulut', 60, 120, ['oral'], 'hisap'),
    A('kulum', 'mengulum', 'area intim', 'mulut', 60, 120, ['oral']),
    A('cium', 'mencium', 'area intim', 'mulut', 30, 60, ['oral']),
    A('cium basah', 'mencium basah', 'area intim', 'mulut', 30, 90, ['oral'], 'cium'),
    A('kecup', 'mengecup', 'area intim', 'mulut', 20, 60, ['oral']),
    A('tiup lalu jilat', 'meniup lalu menjilat', 'area intim', 'mulut', 30, 60, ['oral'], 'tiup'),
    A('beri oral seks untuk', 'memberimu oral seks', null, 'mulut', 90, 180, ['oral'], 'oral'),
    A('beri oral seks pelan untuk', 'memberimu oral seks pelan', null, 'mulut', 90, 180, ['oral'], 'oral pelan'),
    A('manjakan', 'memanjakanmu', null, 'mulut', 60, 120, ['oral'], 'lidah', 'dengan lidah'),
    A('manjakan', 'memanjakanmu', null, 'mulut', 60, 120, ['oral'], 'bibir', 'dengan bibir'),
  ],
};

// Cara melakukan. min = langkah minimal. Cara hanya suasana/aturan, bukan alat.
const GESEK = ['gesek', 'gesekkan tubuh ke', 'gesekkan pinggul ke', 'gesekkan tubuh telanjang ke'];
// actText = versi kalimat dari sudut pandang pasangan (hadiah/ular): "dia" → "kamu", "-nya" → "-mu".
const S = (text, min = 1, notModes = [], tags = [], notCmds = [], actText = text) =>
  ({ text, min, notModes, tags, notCmds, actText });
const LEMBUT = ['gigit lembut', 'hisap lembut'];
const STYLES = [
  S('pelan-pelan', 1, [], [], GESEK),
  S('dengan sangat lembut', 1, [], [], [...GESEK, ...LEMBUT]),
  S('sambil tersenyum'),
  S('dengan mata tertutup', 1, [], [], ['tutup mata']),
  S('sambil menatap matanya', 1, [], [], ['peluk dari belakang', 'tutup mata'], 'sambil menatap matamu'),
  S('sambil berbisik namanya', 1, ['mulut'], [], [], 'sambil berbisik namamu'),
  S('sebentar lalu berhenti', 3),
  S('tanpa suara sama sekali', 3),
  S('sambil berbisik sesuatu yang nakal', 3, ['mulut']),
  S('tanpa memakai tangan', 3, ['tangan']),
  S('makin lama makin cepat', 5),
  S('berhenti tiap 20 detik untuk menggoda', 5),
  S('dengan es batu', 5, [], ['suhu'], ['tempelkan es batu ke']),
  S('sambil dia tidak boleh bergerak', 5, [], [], [], 'sambil kamu tidak boleh bergerak'),
  S('sambil memegang pergelangan tangannya', 5, ['tangan'], ['ikat'], [], 'sambil memegang pergelangan tanganmu'),
  S('hingga dia memohon', 6, [], [], [], 'hingga kamu memohon'),
  S('sambil mengatur ritmemu', 6, [], [], [], 'sambil mengikuti ritmemu'),
  S('sambil telanjang', 7, [], ['buka-pakaian']),
];


// ---------- Padanan Inggris (urutan PARALEL dengan ACTIONS; tidak memengaruhi pemilihan acak) ----------
// [do: dari pelaku ke {p}, get: dari {p} ke kamu (setelah "may"/"will"), label papan]
const ACTIONS_EN = {
  1: [
    ['hug {p}', 'hug you', 'Hug'], ['hug {p} tightly', 'hug you tightly', 'Tight hug'],
    ['hug {p} from behind', 'hug you from behind', 'Back hug'], ['hold {p} close', 'hold you close', 'Hold close'],
    ["stroke {p}'s hair", 'stroke your hair', 'Stroke hair'], ["stroke {p}'s cheek", 'stroke your cheek', 'Stroke cheek'],
    ["rub {p}'s shoulders", 'rub your shoulders', 'Rub shoulders'], ["massage {p}'s shoulders", 'massage your shoulders', 'Shoulder massage'],
    ["massage {p}'s hands", 'massage your hands', 'Hand massage'], ["hold {p}'s hand", 'hold your hand', 'Hold hands'],
    ["hold {p}'s hands tightly", 'hold your hands tightly', 'Hold tight'],
    ["put your arm around {p}'s shoulders", 'put their arm around your shoulders', 'Arm around'],
    ["whisper into {p}'s ear", 'whisper into your ear', 'Whisper'], ['slow dance with {p}', 'slow dance with you', 'Slow dance'],
  ],
  2: [
    ["kiss {p}'s cheek", 'kiss your cheek', 'Kiss cheek'], ["kiss {p}'s forehead", 'kiss your forehead', 'Kiss forehead'],
    ["kiss {p}'s hand", 'kiss your hand', 'Kiss hand'], ["kiss {p}'s nose", 'kiss your nose', 'Kiss nose'],
    ["peck {p}'s hair", 'peck your hair', 'Peck hair'], ["peck {p}'s shoulder", 'peck your shoulder', 'Peck shoulder'],
    ["peck {p}'s cheek", 'peck your cheek', 'Peck cheek'], ["peck {p}'s forehead", 'peck your forehead', 'Peck forehead'],
    ["peck {p}'s hand", 'peck your hand', 'Peck hand'], ["blow softly on {p}'s ear", 'blow softly on your ear', 'Blow ear'],
    ["blow softly on {p}'s neck", 'blow softly on your neck', 'Blow neck'], ["massage {p}'s back", 'massage your back', 'Back massage'],
    ["caress {p}'s back", 'caress your back', 'Caress back'],
  ],
  3: [
    ["kiss {p}'s lips", 'kiss your lips', 'Kiss lips'], ["kiss {p}'s neck", 'kiss your neck', 'Kiss neck'],
    ["peck {p}'s neck", 'peck your neck', 'Peck neck'], ["gently bite {p}'s lip", 'gently bite your lip', 'Bite lip'],
    ["gently nibble {p}'s ear", 'gently nibble your ear', 'Nibble ear'], ["caress {p}'s waist", 'caress your waist', 'Caress waist'],
    ["stroke {p}'s thigh over their pants", 'stroke your thigh over your pants', 'Stroke thigh'],
    ['let {p} sit on your lap', 'let you sit on their lap', 'Lap sit'], ["squeeze {p}'s waist", 'squeeze your waist', 'Squeeze waist'],
    ['pull {p} close by the waist', 'pull you close by the waist', 'Pull close'],
    ["massage {p}'s thighs over their pants", 'massage your thighs over your pants', 'Thigh massage'],
    ["massage {p}'s hips", 'massage your hips', 'Hip massage'],
    ["gently touch {p}'s butt over their pants", 'gently touch your butt over your pants', 'Touch butt'],
  ],
  4: [
    ["take off one of {p}'s accessories", 'take off one of your accessories', 'Accessory off'],
    ["unbutton {p}'s shirt", 'unbutton your shirt', 'Unbutton'], ["take off {p}'s top", 'take off your top', 'Top off'],
    ["take off {p}'s pants", 'take off your pants', 'Pants off'], ['give {p} a lap dance', 'give you a lap dance', 'Lap dance'],
    ["massage {p}'s back", 'massage your back', 'Back massage'], ["massage {p}'s hips", 'massage your hips', 'Hip massage'],
    ["kiss {p}'s chest", 'kiss your chest', 'Kiss chest'], ["kiss {p}'s back", 'kiss your back', 'Kiss back'],
    ["kiss {p}'s stomach", 'kiss your stomach', 'Kiss stomach'], ["stroke {p}'s chest", 'stroke your chest', 'Stroke chest'],
    ["caress {p}'s stomach", 'caress your stomach', 'Caress stomach'], ['hug {p} from behind', 'hug you from behind', 'Back hug'],
  ],
  5: [
    ["lick {p}'s neck", 'lick your neck', 'Lick neck'], ["lick {p}'s stomach", 'lick your stomach', 'Lick stomach'],
    ["kiss {p}'s waist", 'kiss your waist', 'Kiss waist'], ["kiss {p}'s thigh", 'kiss your thigh', 'Kiss thigh'],
    ["gently bite {p}'s shoulder", 'gently bite your shoulder', 'Bite shoulder'], ["gently bite {p}'s neck", 'gently bite your neck', 'Bite neck'],
    ["squeeze {p}'s butt", 'squeeze your butt', 'Squeeze butt'], ["stroke {p}'s bare thigh", 'stroke your bare thigh', 'Stroke thigh'],
    ["grind against {p}'s hips", 'grind against your hips', 'Grind hips'],
    ["press an ice cube to {p}'s neck", 'press an ice cube to your neck', 'Ice neck'],
    ["press an ice cube to {p}'s stomach", 'press an ice cube to your stomach', 'Ice stomach'],
    ["tie {p}'s hands", 'tie your hands', 'Tie hands'], ['blindfold {p} and tease them', 'blindfold you and tease you', 'Blindfold'],
  ],
  6: [
    ["stroke {p}'s intimate area over their underwear", 'stroke your intimate area over your underwear', 'Stroke over'],
    ["gently press {p}'s intimate area over their underwear", 'gently press your intimate area over your underwear', 'Press over'],
    ["kiss {p}'s chest over their underwear", 'kiss your chest over your underwear', 'Kiss over'],
    ["squeeze {p}'s inner thigh", 'squeeze your inner thigh', 'Inner thigh'],
    ["trace {p}'s inner thigh with your fingertips", 'trace your inner thigh with their fingertips', 'Fingertips'],
    ["grind your body against {p}'s hips", 'grind their body against your hips', 'Grind'],
    ["grind your hips against {p}'s thigh", 'grind their hips against your thigh', 'Grind thigh'],
    ["peck {p}'s inner thigh", 'peck your inner thigh', 'Peck thigh'], ["gently bite {p}'s inner thigh", 'gently bite your inner thigh', 'Bite thigh'],
    ["squeeze {p}'s butt", 'squeeze your butt', 'Squeeze butt'],
    ["sit on {p}'s lap and sway slowly", 'sit on your lap and sway slowly', 'Lap sway'],
    ["blow softly on {p}'s inner thigh", 'blow softly on your inner thigh', 'Blow thigh'],
    ["lick {p}'s inner thigh", 'lick your inner thigh', 'Lick thigh'],
  ],
  7: [
    ["play your fingers over {p}'s intimate area", 'play their fingers over your intimate area', 'Fingers'],
    ["pleasure {p}'s intimate area with your hand", 'pleasure your intimate area with their hand', 'Hand'],
    ["rub {p}'s intimate area", 'rub your intimate area', 'Rub'], ["gently press {p}'s intimate area", 'gently press your intimate area', 'Press'],
    ["touch {p}'s intimate area", 'touch your intimate area', 'Touch'], ["stroke {p}'s nipples", 'stroke your nipples', 'Stroke nipples'],
    ["suck {p}'s nipple", 'suck your nipple', 'Suck nipple'], ["lick {p}'s nipples", 'lick your nipples', 'Lick nipples'],
    ["suck on {p}'s nipples", 'suck on your nipples', 'Suck nipples'], ["kiss {p}'s nipples", 'kiss your nipples', 'Kiss nipples'],
    ["grind your naked body against {p}'s inner thigh", 'grind their naked body against your inner thigh', 'Naked grind'],
    ["massage {p}'s inner thigh", 'massage your inner thigh', 'Thigh massage'],
  ],
  8: [
    ["lick {p}'s intimate area", 'lick your intimate area', 'Lick'],
    ["slowly lick {p}'s intimate area", 'slowly lick your intimate area', 'Slow lick'],
    ["gently suck {p}'s intimate area", 'gently suck your intimate area', 'Gentle suck'],
    ["take {p}'s intimate area into your mouth", 'take your intimate area into their mouth', 'Mouth'],
    ["kiss {p}'s intimate area", 'kiss your intimate area', 'Kiss'],
    ["kiss {p}'s intimate area deeply", 'kiss your intimate area deeply', 'Deep kiss'],
    ["peck {p}'s intimate area", 'peck your intimate area', 'Peck'],
    ["blow on, then lick {p}'s intimate area", 'blow on, then lick your intimate area', 'Blow and lick'],
    ['give {p} oral sex', 'give you oral sex', 'Oral'], ['give {p} slow oral sex', 'give you slow oral sex', 'Slow oral'],
    ['pleasure {p} with your tongue', 'pleasure you with their tongue', 'Tongue'],
    ['pleasure {p} with your lips', 'pleasure you with their lips', 'Lips'],
  ],
};
for (const step of Object.keys(ACTIONS)) {
  if (ACTIONS_EN[step].length !== ACTIONS[step].length) throw new Error(`terjemahan aksi langkah ${step} tidak lengkap`);
  ACTIONS[step].forEach((a, i) => { a.en = ACTIONS_EN[step][i]; });
}

// [versi pelaku, versi penerima]
const STYLE_EN = {
  'pelan-pelan': ['slowly', 'slowly'],
  'dengan sangat lembut': ['very gently', 'very gently'],
  'sambil tersenyum': ['while smiling', 'while smiling'],
  'dengan mata tertutup': ['with your eyes closed', 'with their eyes closed'],
  'sambil menatap matanya': ['while looking into their eyes', 'while looking into your eyes'],
  'sambil berbisik namanya': ['while whispering their name', 'while whispering your name'],
  'sebentar lalu berhenti': ['briefly, then stop', 'briefly, then stop'],
  'tanpa suara sama sekali': ['without making a sound', 'without making a sound'],
  'sambil berbisik sesuatu yang nakal': ['while whispering something naughty', 'while whispering something naughty'],
  'tanpa memakai tangan': ['without using your hands', 'without using their hands'],
  'makin lama makin cepat': ['faster and faster', 'faster and faster'],
  'berhenti tiap 20 detik untuk menggoda': ['pausing every 20 seconds to tease', 'pausing every 20 seconds to tease'],
  'dengan es batu': ['with an ice cube', 'with an ice cube'],
  'sambil dia tidak boleh bergerak': ["while they're not allowed to move", "while you're not allowed to move"],
  'sambil memegang pergelangan tangannya': ['while holding their wrists', 'while holding your wrists'],
  'hingga dia memohon': ['until they beg', 'until you beg'],
  'sambil mengatur ritmemu': ['at your own rhythm', 'following your rhythm'],
  'sambil telanjang': ['while naked', 'while naked'],
};
for (const st of STYLES) {
  if (!STYLE_EN[st.text]) throw new Error(`terjemahan cara "${st.text}" belum ada`);
  st.en = STYLE_EN[st.text];
}

// Langkah 9–10: bercinta
const POS9 = ['misionaris', 'sendok (spooning)', 'woman on top', 'lotus sambil berhadapan', 'menyamping berhadapan'];
const POS10 = [...POS9, 'doggy style', 'reverse cowgirl', 'di tepi ranjang', 'berdiri bersandar dinding', 'kaki di bahu'];
const POS_LABEL = {
  misionaris: 'Misionaris', 'sendok (spooning)': 'Spooning', 'woman on top': 'Woman on Top',
  'lotus sambil berhadapan': 'Lotus', 'menyamping berhadapan': 'Menyamping', 'doggy style': 'Doggy Style',
  'reverse cowgirl': 'Reverse Cowgirl', 'di tepi ranjang': 'Tepi Ranjang', 'berdiri bersandar dinding': 'Berdiri',
  'kaki di bahu': 'Kaki di Bahu',
};
const TEMPO9 = ['pelan dan dalam', 'sambil saling menatap', 'sambil berciuman', 'dengan tempo yang {p} atur'];
const TEMPO10 = [...TEMPO9, 'makin lama makin cepat', 'berhenti tiap 20 detik untuk menggoda', 'ganti posisi tiap 60 detik'];
const EXTRA = ['sambil berpegangan tangan', 'dengan lampu redup', 'sambil membisikkan namanya',
  'sambil tanganmu di pinggangnya', 'tanpa terburu-buru', 'sambil saling memeluk erat'];
const DUR = { 9: [120, 150, 180], 10: [180, 240, 300] };

const MOMEN = ['ciuman', 'kencan', 'pelukan', 'malam', 'momen berdua', 'pertemuan pertama', 'liburan'];
const SIFAT = ['berkesan', 'nekat', 'memalukan', 'panas', 'romantis', 'lucu', 'tak terlupakan'];


const POS_EN = {
  misionaris: 'in missionary position', 'sendok (spooning)': 'spooning', 'woman on top': 'with the woman on top',
  'lotus sambil berhadapan': 'in lotus, face to face', 'menyamping berhadapan': 'side by side, face to face',
  'doggy style': 'doggy style', 'reverse cowgirl': 'in reverse cowgirl', 'di tepi ranjang': 'at the edge of the bed',
  'berdiri bersandar dinding': 'standing against the wall', 'kaki di bahu': 'with legs on the shoulders',
};
const POS_LABEL_EN = {
  misionaris: 'Missionary', 'sendok (spooning)': 'Spooning', 'woman on top': 'Woman on Top',
  'lotus sambil berhadapan': 'Lotus', 'menyamping berhadapan': 'Side by Side', 'doggy style': 'Doggy Style',
  'reverse cowgirl': 'Reverse Cowgirl', 'di tepi ranjang': 'Bed Edge', 'berdiri bersandar dinding': 'Standing',
  'kaki di bahu': 'Legs Up',
};
const TEMPO_EN = {
  'pelan dan dalam': 'slow and deep', 'sambil saling menatap': 'gazing at each other', 'sambil berciuman': 'while kissing',
  'dengan tempo yang {p} atur': 'at the pace {p} sets', 'makin lama makin cepat': 'faster and faster',
  'berhenti tiap 20 detik untuk menggoda': 'pausing every 20 seconds to tease', 'ganti posisi tiap 60 detik': 'switching positions every 60 seconds',
};
const EXTRA_EN = {
  'sambil berpegangan tangan': 'holding hands', 'dengan lampu redup': 'with the lights dimmed',
  'sambil membisikkan namanya': 'whispering their name', 'sambil tanganmu di pinggangnya': 'with your hands on their waist',
  'tanpa terburu-buru': 'taking your time', 'sambil saling memeluk erat': 'holding each other tight',
};
const MOMEN_EN = { ciuman: 'kiss', kencan: 'date', pelukan: 'hug', malam: 'night', 'momen berdua': 'moment together', 'pertemuan pertama': 'first meeting', liburan: 'holiday' };
const SIFAT_EN = { berkesan: 'memorable', nekat: 'daring', memalukan: 'embarrassing', panas: 'steamy', romantis: 'romantic', lucu: 'funny', 'tak terlupakan': 'unforgettable' };
const eachOther = (s) => s.replaceAll("{p}'s", "each other's").replaceAll('{p}', 'each other');

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const pickFrom = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const stylesFor = (step, a) =>
  STYLES.filter((s) => s.min <= step && !s.notModes.includes(a.mode) && !s.notCmds.includes(a.cmd));
const partGroup = (part) => {
  if (!part) return null;
  if (['pipi', 'kening', 'hidung', 'bibir', 'telinga', 'rambut'].includes(part)) return 'wajah';
  if (['paha dalam', 'puting', 'area intim'].includes(part)) return 'intim';
  if (['pinggang', 'pinggul', 'paha', 'kaki', 'bokong'].includes(part)) return 'bawah';
  return 'atas';
};

function positional(kind, step, rng) {
  const list = step === 9 ? POS9 : POS10;
  const pos = pickFrom(list, rng);
  const tempo = pickFrom(step === 9 ? TEMPO9 : TEMPO10, rng);
  let extra = rng() < 0.5 ? pickFrom(EXTRA, rng) : null;
  // Hindari kombinasi yang bertentangan ("makin cepat" + "tanpa terburu-buru")
  if (extra === 'tanpa terburu-buru' && /cepat/.test(tempo)) extra = null;
  const sec = pickFrom(DUR[step], rng);
  const tags = ['penetrasi', ...(/berciuman/.test(tempo) ? ['ciuman'] : [])];
  const base = { kind, step, tags, generated: true, label: POS_LABEL[pos], labelEn: POS_LABEL_EN[pos],
    meta: { group: 'intim', min: DUR[step][0], max: DUR[step].at(-1) } };
  const posE = POS_EN[pos], tempoE = TEMPO_EN[tempo], extraE = extra ? EXTRA_EN[extra] : null;
  switch (kind) {
    case 'dare':
      return { ...base, sec, text: `Bercinta dalam posisi ${pos}, ${tempo}${extra ? `, ${extra}` : ''}, selama ${sec} detik`,
        textEn: `Make love ${posE}, ${tempoE}${extraE ? `, ${extraE}` : ''}, for ${sec} seconds` };
    case 'snake':
      return { ...base, sec, text: `{p} memilih tempo, kamu bercinta dalam posisi ${pos} selama ${sec} detik (dalam batas kata aman)`,
        textEn: `{p} sets the pace: make love ${posE} for ${sec} seconds without stopping (within your safe word)` };
    case 'ladder': {
      const other = pickFrom(list.filter((x) => x !== pos), rng);
      return { ...base, sec, text: `Hadiah untukmu: kamu memilih posisi ${pos} atau ${other}, {p} mengikuti selama ${sec} detik`,
        textEn: `Your reward: you choose ${posE} or ${POS_EN[other]}, and {p} follows for ${sec} seconds` };
    }
    case 'together':
      return { ...base, sec, text: `Bercinta bersama dalam posisi ${pos}, ${tempo}, selama ${sec} detik`,
        textEn: `Make love together ${posE}, ${tempoE}, for ${sec} seconds` };
    case 'truth':
      return {
        ...base,
        text: step === 9
          ? `Apa yang paling kamu suka saat bercinta dengan {p} dalam posisi ${pos}?`
          : `Posisi apa yang ingin kamu coba bersama {p} setelah ${pos}?`,
        textEn: step === 9
          ? `What do you love most about making love with {p} ${posE}?`
          : `What position would you like to try with {p} after ${POS_LABEL_EN[pos]}?`,
      };
    default:
      throw new Error(`generator tidak mendukung jenis ${kind}`);
  }
}

function build(kind, step, rng) {
  if (step >= 9) return positional(kind, step, rng);
  const list = ACTIONS[step];
  const pool = kind === 'together' ? list.filter((x) => x.mode !== 'napas' && x.part !== null) : list;
  const a = pickFrom(pool, rng);
  const styles = stylesFor(step, a).filter((x) => kind !== 'together' || x.text === x.actText);
  const style = rng() < 0.6 && styles.length ? pickFrom(styles, rng) : null;
  const sec = a.min + 5 * Math.floor(rng() * ((a.max - a.min) / 5 + 1));
  const part = a.part ? ` ${a.part}` : '';
  const partMu = a.part ? ` ${a.part}mu` : '';
  const suf = a.suffix ? ` ${a.suffix}` : '';
  const asuf = a.actSuffix ? ` ${a.actSuffix}` : '';
  const st = style ? ` ${style.text}` : '';
  const ast = style ? ` ${style.actText}` : '';
  const tags = [...new Set([...a.tags, ...(style?.tags ?? [])])];
  const [doE, getE, labelE] = a.en;
  const stE = style ? ` ${style.en[0]}` : '';
  const astE = style ? ` ${style.en[1]}` : '';
  const common = {
    kind, step, tags, generated: true, labelEn: labelE,
    label: `${cap(a.short)}${part}`.split(' ').slice(0, 3).join(' '),
    meta: { group: partGroup(a.part), min: a.min, max: a.max },
  };

  switch (kind) {
    case 'dare':
      return { ...common, sec, text: `${cap(a.cmd)}${part} {p}${suf}${st} selama ${sec} detik`,
        textEn: `${cap(doE)}${stE} for ${sec} seconds` };
    case 'snake':
      // Variasi "lepas pakaian" baru boleh mulai langkah 4 (Membuka)
      if (step >= 4 && rng() < 0.35)
        return { ...common, tags: [...new Set([...tags, 'buka-pakaian'])], sec, strip: 1,
          text: `Lepas 1 pakaianmu, lalu ${a.cmd}${part} {p}${suf}${st} selama ${sec} detik`,
          textEn: `Take off 1 piece of clothing, then ${doE}${stE} for ${sec} seconds` };
      return { ...common, sec, text: `{p} boleh ${a.act}${partMu}${asuf}${ast} selama ${sec} detik (dalam batas kata aman)`,
        textEn: `{p} may ${getE}${astE} for ${sec} seconds (within your safe word)` };
    case 'ladder':
      return { ...common, sec, text: `Hadiah untukmu: {p} ${a.act}${partMu}${asuf}${ast} selama ${sec} detik`,
        textEn: `Your reward: {p} will ${getE}${astE} for ${sec} seconds` };
    case 'together':
      return { ...common, sec, text: `Saling ${a.cmd}${part}${suf}${st} selama ${sec} detik`,
        textEn: `Together: ${eachOther(doE)}${stE} for ${sec} seconds` };
    case 'truth': {
      // Urutan pemanggilan rng sama seperti sebelumnya (momen lalu sifat) agar hasil tidak berubah
      if (rng() < 0.5) {
        const momen = pickFrom(MOMEN, rng), sifat = pickFrom(SIFAT, rng);
        return { ...common, text: `Ceritakan ${momen} paling ${sifat} bersama {p}.`,
          textEn: `Tell us about your most ${SIFAT_EN[sifat]} ${MOMEN_EN[momen]} with {p}.` };
      }
      return { ...common, text: `Apa yang kamu rasakan saat {p} ${a.act}${partMu}${asuf}?`,
        textEn: `How do you feel when {p} gets to ${getE}?` };
    }
    default:
      throw new Error(`generator tidak mendukung jenis ${kind}`);
  }
}

// Satu kartu di langkah `step` yang semua tagnya diizinkan limits; null jika tidak ada.
export function generateCard(kind, step, limits = ALL_TAGS, rng = Math.random) {
  for (let i = 0; i < 40; i++) {
    const c = build(kind, step, rng);
    if (c.tags.every((t) => limits.includes(t))) return c;
  }
  return null;
}

// Perkiraan jumlah kombinasi unik per jenis & langkah
export function countCombos(kind, step) {
  if (step >= 9) {
    const pos = (step === 9 ? POS9 : POS10).length;
    const tempo = (step === 9 ? TEMPO9 : TEMPO10).length;
    return kind === 'truth' ? pos : pos * tempo * (EXTRA.length + 1) * DUR[step].length;
  }
  const list = ACTIONS[step];
  if (kind === 'truth') return list.length + MOMEN.length * SIFAT.length;
  const mult = kind === 'snake' && step >= 4 ? 2 : 1;
  return list.reduce((n, a) => n + (stylesFor(step, a).length + 1) * ((a.max - a.min) / 5 + 1) * mult, 0);
}
