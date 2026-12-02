
// Kartu: { label?, text, sec?, strip?, step, tags }
// label = teks pendek di papan, text = instruksi ({p} = pasangan, {me} = pemain),
// sec = durasi detik, strip = jumlah pakaian yang dilepas,
// step = langkah intensitas 1–10 (lihat STEP_NAMES di game.js), tags = aktivitas untuk batasan.
// Langkah & tag setiap kartu ditetapkan manual, bukan ditebak dari kata kunci.

// Nama & deskripsi level ada di i18n.js (levelNames, levelDescs)
export const LEVELS = [
  { id: 'manis', dots: 1 },
  { id: 'hangat', dots: 2 },
  { id: 'panas', dots: 3 },
  { id: 'liar', dots: 4 },
];


const LEGACY = {
  // Tantangan di papan dan pilihan Berani
  dare: [
    [
      { label: 'Peluk Erat', text: 'Peluk {p} erat-erat selama 30 detik', sec: 30, step: 1, tags: [] },
      { label: 'Cium Kening', text: 'Cium kening {p} dengan lembut', step: 2, tags: ['ciuman'] },
      { label: 'Pijat Bahu', text: 'Pijat bahu {p} selama 1 menit', sec: 60, step: 1, tags: [] },
      { label: 'Tatap Mata', text: 'Tatap mata {p} 30 detik tanpa tertawa', sec: 30, step: 1, tags: [] },
      { label: 'Gombalan', text: 'Gombali {p} dengan rayuan paling receh yang kamu tahu', step: 1, tags: [] },
      { label: 'Lagu Cinta', text: 'Nyanyikan satu bait lagu cinta untuk {p}', step: 1, tags: [] },
      { label: 'Genggam Tangan', text: 'Genggam tangan {p} sambil bercerita tentang hari pertama kalian bertemu', sec: 60, step: 1, tags: [] },
      { label: 'Peluk Belakang', text: 'Peluk {p} dari belakang sambil berbisik aku sayang kamu', sec: 20, step: 1, tags: [] },
      { label: 'Cium Pipi', text: 'Cium kedua pipi {p} bergantian', step: 2, tags: ['ciuman'] },
      { label: 'Usap Rambut', text: 'Usap rambut {p} pelan-pelan selama 40 detik', sec: 40, step: 1, tags: [] },
      { label: 'Suap Manis', text: 'Suapi {p} sesuatu yang manis dengan mata tertutup', step: 1, tags: [] },
      { label: 'Pijat Tangan', text: 'Pijat telapak tangan {p} selama 1 menit', sec: 60, step: 1, tags: [] },
      { label: 'Surat Tangan', text: 'Tulis satu kalimat cinta di telapak tangan {p}, dia harus menebaknya', step: 1, tags: [] },
      { label: 'Dansa Pelan', text: 'Berdansa pelan dengan {p} tanpa musik selama 1 menit', sec: 60, step: 1, tags: [] },
      { label: 'Bisik Manis', text: 'Bisikkan hal paling manis tentang {p} di telinganya', step: 1, tags: [] },
      { label: 'Tiga Ciuman', text: 'Berikan {p} tiga ciuman kecil di tiga tempat berbeda', step: 2, tags: ['ciuman'] },
      { label: 'Pelukan Panjang', text: 'Peluk {p} sampai hitungan 20 tanpa melepas', step: 1, tags: [] },
      { label: 'Jalan Gandengan', text: 'Jalan mengelilingi ruangan sambil bergandengan dengan mata tertutup, {p} yang menuntun', sec: 60, step: 1, tags: [] },
      { label: 'Cium Dahi', text: 'Cium dahi {p} lalu sebutkan satu hal yang kamu syukuri', step: 2, tags: ['ciuman'] },
      { label: 'Pijat Kaki', text: 'Pijat kaki {p} selama 1 menit', sec: 60, step: 1, tags: [] },
      { label: 'Teguk Bersama', text: 'Minum satu teguk dari gelas {p} sambil menatap matanya', step: 1, tags: [] },
      { label: 'Kedip Manja', text: 'Berikan {p} lima kedipan genit berturut-turut', step: 1, tags: [] },
      { label: 'Sentuh Pipi', text: 'Sentuh pipi {p} dengan punggung jari selama 30 detik', sec: 30, step: 1, tags: [] },
      { label: 'Pujian Tulus', text: 'Berikan {p} pujian tulus tentang tiga hal yang kamu suka darinya', step: 1, tags: [] },
    ],
    [
      { label: 'Hot Kiss', text: 'Cium bibir {p} dengan penuh gairah', sec: 30, step: 3, tags: ['ciuman'] },
      { label: 'Cium Leher', text: 'Ciumi leher dan belakang telinga {p}', sec: 45, step: 3, tags: ['ciuman'] },
      { label: 'Goyang Pendek', text: 'Goyang pinggul menggoda di depan {p} selama 30 detik', sec: 30, step: 3, tags: [] },
      { label: 'Bisik Nakal', text: 'Bisikkan fantasi singkat ke telinga {p} tanpa menyebut nama', step: 3, tags: [] },
      { label: 'Gigit Manja', text: 'Gigit lembut bahu {p}', sec: 10, step: 3, tags: ['sentuhan-kulit'] },
      { label: 'Pijat Punggung', text: 'Pijat punggung {p} selama 2 menit, kamu boleh turun sedikit ke pinggang', sec: 120, step: 3, tags: ['sentuhan-kulit'] },
      { label: 'Tatap Tajam', text: 'Tatap {p} tanpa berkedip 30 detik sambil tersenyum nakal', sec: 30, step: 3, tags: [] },
      { label: 'Pangku', text: 'Duduk di pangkuan {p} menghadapnya sampai giliranmu berikutnya', step: 3, tags: ['sentuhan-kulit'] },
      { label: 'Tangan Nakal', text: 'Belai paha {p} dari luar celana selama 30 detik', sec: 30, step: 3, tags: ['sentuhan-kulit'] },
      { label: 'Ciuman Terhenti', text: 'Cium {p} lalu berhenti tepat sebelum bibir bertemu, ulangi 3 kali', step: 3, tags: ['ciuman'] },
      { label: 'Bisik Kotor Ringan', text: 'Ceritakan satu hal yang ingin kamu lakukan ke {p} malam ini', step: 3, tags: [] },
      { label: 'Peluk Rapat', text: 'Peluk {p} rapat sampai dadamu menempel selama 30 detik', sec: 30, step: 3, tags: ['sentuhan-kulit'] },
      { label: 'Lipat Kaus', text: 'Pasangkan kaus {p} lalu lepas satu aksesorimu', step: 4, tags: ['buka-pakaian'] },
      { label: 'Cium Punggung', text: 'Buka sedikit baju {p} di punggung lalu cium kulitnya', step: 4, tags: ['buka-pakaian', 'ciuman'] },
      { label: 'Jilat Jari', text: 'Hisap ujung jari telunjuk {p} selama 20 detik', sec: 20, step: 3, tags: [] },
      { label: 'Remas Bahu', text: 'Pijat bahu {p} sambil menciumi lehernya selama 1 menit', sec: 60, step: 3, tags: ['ciuman'] },
      { label: 'Tiup Telinga', text: 'Tiup telinga {p} perlahan sampai dia geli', step: 3, tags: [] },
      { label: 'Dekat Sekali', text: 'Berdiri sangat dekat dengan {p} tanpa menyentuh selama 30 detik', sec: 30, step: 3, tags: [] },
      { label: 'Gigit Bibir', text: 'Gigit lembut bibir bawah {p} sebentar', step: 3, tags: ['ciuman'] },
      { label: 'Tarian Lembut', text: 'Berdansa sensual dengan {p} selama 45 detik', sec: 45, step: 3, tags: [] },
      { label: 'Pijat Paha', text: 'Pijat paha {p} dari luar celana selama 1 menit', sec: 60, step: 3, tags: ['sentuhan-kulit'] },
      { label: 'Tarik Dasi', text: 'Tarik kerah atau dasi {p} lalu cium lehernya', step: 3, tags: ['ciuman'] },
      { label: 'Hitung Ciuman', text: 'Cium {p} 5 kali di tempat yang berbeda, {p} yang menghitung', step: 3, tags: ['ciuman'] },
      { label: 'Teguk Manis', text: 'Minum dari gelas {p} lalu segera cium bibirnya', step: 3, tags: ['ciuman'] },
    ],
    [
      { label: 'Lap Dance', text: 'Berikan {p} lap dance menggoda', sec: 60, step: 4, tags: ['sentuhan-kulit'] },
      { label: 'Jejak Ciuman', text: 'Ciumi tubuh {p} dari leher turun sampai pusar', sec: 60, step: 5, tags: ['ciuman', 'sentuhan-kulit'] },
      { label: 'Gigit Paha', text: 'Gigit lembut paha dalam {p}', sec: 30, step: 6, tags: ['petting'] },
      { label: 'Buka Kancing', text: 'Buka satu kancing baju {p} dengan mulutmu', step: 4, tags: ['buka-pakaian'] },
      { label: 'Menari Pangku', text: 'Menari di pangkuan {p} dengan pinggul menggoda', sec: 60, step: 4, tags: ['sentuhan-kulit'] },
      { label: 'Cium Basah', text: 'Cium {p} basah dan panjang selama 30 detik', sec: 30, step: 3, tags: ['ciuman'] },
      { label: 'Remas Pinggang', text: 'Remas pinggang {p} sambil mencium lehernya', sec: 30, step: 4, tags: ['sentuhan-kulit', 'ciuman'] },
      { label: 'Bisik Fantasi', text: 'Bisikkan fantasi paling panasmu tentang {p} sambil memeluknya', step: 4, tags: [] },
      { label: 'Tatapan Lapar', text: 'Tatap {p} seolah ingin memakannya, 30 detik tanpa suara', sec: 30, step: 3, tags: [] },
      { label: 'Usap Paha', text: 'Usap perlahan paha {p} dari lutut sampai pinggul selama 30 detik', sec: 30, step: 4, tags: ['sentuhan-kulit'] },
      { label: 'Jilat Leher', text: 'Jilat perlahan leher {p} dari bawah telinga sampai bahu', sec: 20, step: 5, tags: ['sentuhan-kulit'] },
      { label: 'Tarik Mendekat', text: 'Tarik {p} mendekat ke pinggangmu dan tahan 20 detik', sec: 20, step: 3, tags: ['sentuhan-kulit'] },
      { label: 'Dada Terbuka', text: 'Lepas kaos atasmu dan biarkan {p} menyentuh dadamu selama 30 detik', sec: 30, strip: 1, step: 5, tags: ['buka-pakaian', 'sentuhan-kulit'] },
      { label: 'Pijat Panas', text: 'Pijat punggung {p} dengan minyak hangat selama 2 menit', sec: 120, step: 5, tags: ['sentuhan-kulit'] },
      { label: 'Gesek Pelan', text: 'Gesekkan tubuhmu pelan ke tubuh {p} sambil berdiri', sec: 30, step: 5, tags: ['sentuhan-kulit'] },
      { label: 'Goda Telinga', text: 'Gigit lembut telinga {p} lalu bisikkan perintah pendek', step: 3, tags: ['ciuman'] },
      { label: 'Cium Bertahap', text: 'Mulai dari dahi, cium {p} turun perlahan sampai bibir', sec: 60, step: 3, tags: ['ciuman'] },
      { label: 'Ikat Tangan', text: 'Ikat tangan {p} dengan syal lalu goda dia 1 menit', sec: 60, step: 5, tags: ['ikat'] },
      { label: 'Pilih Gerakan', text: 'Biarkan {p} memilih satu gerakan yang harus kamu lakukan sekarang', step: 4, tags: [] },
      { label: 'Jilat Paha', text: 'Jilat ringan paha {p} dari lutut ke atas', sec: 20, step: 5, tags: ['sentuhan-kulit'] },
      { label: 'Striptis Kecil', text: 'Lepas satu pakaian luarmu perlahan di depan {p}', strip: 1, step: 4, tags: ['buka-pakaian'] },
      { label: 'Mata Tertutup', text: 'Tutup matamu, {p} menyentuh bagian tubuhmu sesukanya', sec: 60, step: 5, tags: ['sentuhan-kulit'] },
      { label: 'Gigit Bahu', text: 'Gigit lembut bahu {p} sambil meremas pinggangnya', sec: 15, step: 4, tags: ['sentuhan-kulit'] },
      { label: 'Rayuan Berani', text: 'Rayu {p} dengan kalimat paling berani yang kamu punya sampai dia tertawa', step: 3, tags: [] },
    ],
    [
      { label: 'Jari Nakal', text: 'Mainkan jarimu di area intim {p} dengan lembut', sec: 120, step: 7, tags: ['petting', 'tangan'] },
      { label: 'Bibir Nakal', text: 'Manjakan area paling sensitif {p} dengan bibirmu', sec: 60, step: 8, tags: ['oral'] },
      { label: 'Polos Perlahan', text: 'Buka semua pakaian {p} perlahan dengan tanganmu sendiri', step: 7, tags: ['buka-pakaian'] },
      { label: 'Tari Telanjang', text: 'Menari telanjang di depan {p} selama 60 detik', sec: 60, strip: 2, step: 7, tags: ['buka-pakaian'] },
      { label: 'Sentuh Dalam', text: 'Sentuh paha dalam {p} sampai dia meminta berhenti atau lanjut', sec: 90, step: 6, tags: ['petting'] },
      { label: 'Gigit Dada', text: 'Gigit lembut dada {p} lalu hisap pelan', sec: 30, step: 6, tags: ['petting'] },
      { label: 'Pijat Intim', text: 'Pijat area intim {p} dari luar pakaian dalam selama 1 menit', sec: 60, step: 6, tags: ['petting'] },
      { label: 'Cium Pusar', text: 'Cium pusar {p} lalu turun perlahan sampai pinggul', sec: 45, step: 5, tags: ['ciuman', 'sentuhan-kulit'] },
      { label: 'Goyang Bebas', text: 'Goyang pinggul di pangkuan {p} tanpa pakaian bawah', sec: 60, strip: 1, step: 7, tags: ['petting', 'buka-pakaian'] },
      { label: 'Hisap Jari', text: 'Hisap dua jari {p} sambil menatap matanya', sec: 30, step: 5, tags: [] },
      { label: 'Remas Bokong', text: 'Remas bokong {p} sambil mencium lehernya selama 1 menit', sec: 60, step: 5, tags: ['sentuhan-kulit', 'ciuman'] },
      { label: 'Sentuh Tubuh', text: 'Sentuh seluruh tubuh {p} dengan kedua tangan tanpa menyentuh area intimnya', sec: 90, step: 5, tags: ['sentuhan-kulit'] },
      { label: 'Puting Nakal', text: 'Gigit dan cium puting {p} dari luar pakaian', sec: 30, step: 6, tags: ['petting'] },
      { label: 'Mata Ditutup', text: 'Tutup mata {p}, kamu bebas menyentuh tubuhnya selama 2 menit', sec: 120, step: 6, tags: ['petting'] },
      { label: 'Tekan Pelan', text: 'Tekan pelan area intim {p} dengan telapak tangan dari luar celana', sec: 45, step: 6, tags: ['petting'] },
      { label: 'Berbalik', text: 'Biarkan {p} menggoda tubuhmu dengan posisi yang dia pilih', sec: 60, step: 6, tags: ['petting'] },
      { label: 'Pakaian Dalam', text: 'Lepas pakaian dalammu dan berikan ke {p}', step: 7, tags: ['buka-pakaian'] },
      { label: 'Kulum Jari', text: 'Masukkan jari {p} ke mulutmu dan hisap sampai dia menggeliat', sec: 30, step: 5, tags: [] },
      { label: 'Dari Belakang', text: 'Peluk {p} dari belakang dengan tangan di bawah pakaiannya selama 60 detik', sec: 60, step: 6, tags: ['petting'] },
      { label: 'Cium Intim', text: 'Cium area intim {p} dari luar pakaian dalam', sec: 30, step: 7, tags: ['petting'] },
      { label: 'Gerakan Bebas', text: 'Lakukan gerakan apa pun pada {p} selama 60 detik, dengan batas kata aman', sec: 60, step: 6, tags: ['petting'] },
      { label: 'Tatap Telanjang', text: 'Tatap {p} sambil melepas semua pakaianmu perlahan', strip: 2, step: 7, tags: ['buka-pakaian'] },
      { label: 'Remas Paha', text: 'Remas paha dalam {p} sambil membisikkan apa yang akan kamu lakukan', sec: 45, step: 6, tags: ['petting'] },
      { label: 'Goda Lama', text: 'Goda {p} dengan sentuhan ringan di seluruh tubuh selama 2 menit', sec: 120, step: 5, tags: ['sentuhan-kulit'] },
    ],
  ],

  // Ular: tantangan berat untuk yang digigit
  snake: [
    [
      { text: 'Cium pipi {p} tiga kali', step: 2, tags: ['ciuman'] },
      { text: 'Berikan gombalan terburuk yang bisa kamu buat dan {p} yang menilainya', step: 1, tags: [] },
      { text: 'Pijat tangan {p} selama 1 menit', sec: 60, step: 1, tags: [] },
      { text: 'Peluk {p} selama 20 detik', sec: 20, step: 1, tags: [] },
      { text: 'Nyanyikan lagu favorit {p} dengan suara paling merdu', sec: 30, step: 1, tags: [] },
      { text: 'Cium tangan {p} sambil menatap matanya', step: 2, tags: ['ciuman'] },
      { text: 'Menari konyol untuk {p} selama 30 detik', sec: 30, step: 1, tags: [] },
      { text: 'Bacakan satu kenangan manis kalian berdua untuk {p}', step: 1, tags: [] },
    ],
    [
      { text: 'Lepaskan satu pakaianmu, {p} yang pilih', strip: 1, step: 4, tags: ['buka-pakaian'] },
      { text: 'Cium leher {p} selama 45 detik', sec: 45, step: 3, tags: ['ciuman'] },
      { text: 'Duduk di samping {p} dengan jarak satu jengkal dan rayu dia', sec: 60, step: 3, tags: [] },
      { text: 'Pijat bahu {p} selama 2 menit', sec: 120, step: 3, tags: [] },
      { text: 'Tatap {p} sambil mengedip 10 kali', step: 3, tags: [] },
      { text: 'Tiup leher {p} lalu bisikkan satu permintaan', step: 3, tags: [] },
      { text: 'Lepaskan kaus kakimu dan biarkan {p} memijat kakimu', sec: 60, strip: 1, step: 4, tags: ['buka-pakaian'] },
      { text: 'Bisikkan ke {p} satu hal yang ingin kamu lakukan malam ini', sec: 30, step: 3, tags: [] },
    ],
    [
      { text: 'Buka semua pakaian luarmu di depan {p}', strip: 2, step: 4, tags: ['buka-pakaian'] },
      { text: 'Tutup matamu, {p} bebas menyentuh tubuhmu', sec: 90, step: 5, tags: ['sentuhan-kulit'] },
      { text: 'Biarkan {p} mengikat tanganmu dengan syal selama 1 menit', sec: 60, step: 5, tags: ['ikat'] },
      { text: 'Cium dada {p} dari luar pakaian selama 30 detik', sec: 30, step: 4, tags: ['sentuhan-kulit'] },
      { text: 'Lap dance untuk {p} selama 90 detik', sec: 90, strip: 1, step: 4, tags: ['buka-pakaian', 'sentuhan-kulit'] },
      { text: '{p} memegang kendali selama 2 menit, kamu menurut', sec: 120, step: 5, tags: [] },
      { text: 'Lepas kaosmu dan biarkan {p} mencium dadamu', sec: 30, strip: 1, step: 5, tags: ['buka-pakaian', 'sentuhan-kulit'] },
      { text: 'Bisikkan fantasi ke {p} sambil tanganmu di pinggangnya', sec: 45, step: 4, tags: ['sentuhan-kulit'] },
    ],
    [
      { text: '{p} mengikat tanganmu dengan syal sampai giliranmu berikutnya, selama itu {p} bebas menggodamu', step: 6, tags: ['ikat', 'petting'] },
      { text: 'Lakukan striptis untuk {p} sampai tersisa pakaian dalam', sec: 90, strip: 2, step: 6, tags: ['buka-pakaian'] },
      { text: 'Lepas semua pakaianmu, lalu {p} memilih di mana kamu harus berbaring', strip: 2, step: 7, tags: ['buka-pakaian'] },
      { text: '{p} boleh menyentuh area mana pun di tubuhmu selama 2 menit', sec: 120, step: 7, tags: ['petting'] },
      { text: 'Tatap {p} sambil membuka satu kancing demi satu sampai tersisa pakaian dalam', sec: 45, strip: 1, step: 6, tags: ['buka-pakaian'] },
      { text: '{p} memanjakan area intimmu dengan jari atau bibir, kamu yang pilih', sec: 120, step: 8, tags: ['petting', 'tangan', 'oral'] },
      { text: 'Layani {p} dengan pijat seluruh tubuh tanpa pakaian selama 3 menit', sec: 180, strip: 1, step: 7, tags: ['buka-pakaian', 'sentuhan-kulit'] },
      { text: '{p} memberimu 60 detik sentuhan bebas, dan kamu tidak boleh bersuara', sec: 60, step: 6, tags: ['petting'] },
    ],
  ],

  // Tangga: hadiah dari pasangan
  ladder: [
    [
      { text: '{p} memijat kepalamu', sec: 60, step: 1, tags: [] },
      { text: '{p} memujimu tiga kali dengan tulus', step: 1, tags: [] },
      { text: '{p} membuatkanmu minuman favoritmu', step: 1, tags: [] },
      { text: '{p} mencium pipi kanan dan kirimu', step: 2, tags: ['ciuman'] },
      { text: '{p} menggenggam tanganmu sampai giliran berikutnya', step: 1, tags: [] },
      { text: '{p} menuruti satu permintaan kecilmu', step: 1, tags: [] },
    ],
    [
      { text: '{p} memijat punggungmu selama 2 menit', sec: 120, step: 3, tags: ['sentuhan-kulit'] },
      { text: '{p} menciummu di bibir selama 10 detik', sec: 10, step: 3, tags: ['ciuman'] },
      { text: '{p} membisikkan sesuatu yang menggoda di telingamu', step: 3, tags: [] },
      { text: '{p} memelukmu dari belakang sambil mencium bahumu', step: 3, tags: ['ciuman'] },
      { text: 'Kamu boleh memilih satu aksesori {p} untuk dilepas', step: 4, tags: ['buka-pakaian'] },
      { text: '{p} menyuapimu camilan dengan cara paling romantis', step: 3, tags: [] },
    ],
    [
      { text: '{p} melepas satu helai pakaiannya sendiri, dan kamu yang memilih', step: 4, tags: ['buka-pakaian'] },
      { text: '{p} menciummu di tiga tempat pilihanmu', step: 4, tags: ['ciuman'] },
      { text: '{p} memberimu pijatan sensual selama 3 menit', sec: 180, step: 5, tags: ['sentuhan-kulit'] },
      { text: '{p} menuruti satu permintaanmu malam ini (dalam batas kata aman)', step: 4, tags: [] },
      { text: '{p} menari menggoda khusus untukmu selama 30 detik', sec: 30, step: 4, tags: [] },
      { text: '{p} menciummu perlahan dari tangan sampai leher', step: 3, tags: ['ciuman'] },
    ],
    [
      { text: '{p} melepas satu helai pakaiannya sambil menatapmu', step: 4, tags: ['buka-pakaian'] },
      { text: '{p} membiarkanmu menyentuhnya bebas selama 2 menit', sec: 120, step: 7, tags: ['petting'] },
      { text: '{p} memijat area intimmu dengan minyak selama 2 menit', sec: 120, step: 7, tags: ['petting', 'tangan'] },
      { text: '{p} menciummu di tempat yang kamu tunjuk, tiga kali (dalam batas kata aman)', step: 6, tags: ['ciuman', 'petting'] },
      { text: '{p} menggigit lembut bagian tubuhmu pilihanmu sampai kamu minta berhenti', step: 5, tags: ['sentuhan-kulit'] },
      { text: '{p} menari telanjang untukmu selama 60 detik', sec: 60, step: 7, tags: ['buka-pakaian'] },
    ],
  ],

  // Jujur: pertanyaan
  truth: [
    [
      { text: 'Kapan pertama kali kamu sadar jatuh cinta pada {p}?', step: 1, tags: [] },
      { text: 'Kencan dengan {p} yang paling berkesan itu kapan?', step: 1, tags: [] },
      { text: 'Kebiasaan kecil {p} apa yang diam-diam kamu sukai?', step: 1, tags: [] },
      { text: 'Lagu apa yang selalu mengingatkanmu pada {p}?', step: 1, tags: [] },
      { text: 'Apa hal pertama yang kamu perhatikan dari {p}?', step: 1, tags: [] },
      { text: 'Kalau besok bisa liburan berdua dengan {p}, ke mana?', step: 1, tags: [] },
      { text: 'Apa yang paling kamu rindukan dari {p} saat kalian berjauhan?', step: 1, tags: [] },
      { text: 'Hal kecil apa dari {p} yang selalu bikin kamu tersenyum?', step: 1, tags: [] },
    ],
    [
      { text: 'Bagian tubuh {p} mana yang paling kamu sukai?', step: 3, tags: [] },
      { text: 'Pakaian {p} apa yang paling membuatmu tergoda?', step: 3, tags: [] },
      { text: 'Di mana tempat paling nekat kamu ingin mencium {p}?', step: 3, tags: [] },
      { text: 'Apa yang dilakukan {p} yang langsung membuatmu panas?', step: 3, tags: [] },
      { text: 'Ceritakan mimpi paling romantismu tentang {p}.', step: 3, tags: [] },
      { text: 'Ciuman kalian yang paling berkesan itu kapan dan di mana?', step: 3, tags: [] },
      { text: 'Apa yang harus {p} lakukan supaya kamu langsung ingin memeluknya?', step: 3, tags: [] },
      { text: 'Kapan terakhir kali kamu menggoda {p} tanpa dia sadar?', step: 3, tags: [] },
    ],
    [
      { text: 'Posisi favoritmu bersama {p} dan kenapa?', step: 9, tags: ['penetrasi'] },
      { text: 'Fantasi apa yang belum pernah kamu ceritakan ke {p}?', step: 5, tags: [] },
      { text: 'Hal baru apa yang ingin kamu coba bersama {p}?', step: 5, tags: [] },
      { text: 'Di mana tempat paling tak terduga yang ingin kamu coba untuk bermesraan?', step: 5, tags: [] },
      { text: 'Apa yang paling membuatmu bergairah dari {p}?', step: 5, tags: [] },
      { text: 'Sentuhan seperti apa dari {p} yang paling kamu suka?', step: 5, tags: [] },
      { text: 'Kapan terakhir kali kamu hampir tidak bisa menahan diri di depan {p}?', step: 5, tags: [] },
      { text: 'Bagian tubuh {p} mana yang paling ingin kamu cium malam ini?', step: 5, tags: [] },
    ],
    [
      { text: 'Fantasi paling liar yang belum pernah kamu akui ke {p}?', step: 7, tags: [] },
      { text: 'Di mana sentuhan {p} paling cepat membuatmu bergairah?', step: 6, tags: [] },
      { text: 'Hal paling nakal yang pernah kamu bayangkan saat bersama {p}?', step: 7, tags: [] },
      { text: 'Apa satu hal yang ingin kamu minta {p} lakukan tanpa kamu harus menjelaskan?', step: 7, tags: [] },
      { text: 'Pakaian apa yang paling ingin kamu lihat {p} lepas?', step: 5, tags: [] },
      { text: 'Kalau tanpa batas, kamu ingin {p} memperlakukanmu seperti apa?', step: 8, tags: [] },
      { text: 'Bagian tubuhmu mana yang ingin kamu tunjukkan ke {p} lebih lama?', step: 6, tags: [] },
      { text: 'Pernahkah kamu membayangkan {p} di tempat yang tidak biasa? Di mana?', step: 7, tags: [] },
    ],
  ],

  // Tabrakan: dilakukan berdua
  together: [
    [
      { label: 'Tatapan Dalam', text: 'Saling tatap 30 detik tanpa tertawa', sec: 30, step: 1, tags: [] },
      { label: 'Pelukan Bersama', text: 'Peluk satu sama lain selama 1 menit', sec: 60, step: 1, tags: [] },
      { label: 'Dansa Berbisik', text: 'Berdansa berdua sambil saling berbisik', sec: 60, step: 1, tags: [] },
      { label: 'Tos Ciuman', text: 'Cium pipi satu sama lain bergantian 3 kali', step: 2, tags: ['ciuman'] },
    ],
    [
      { label: 'Hot Kiss Berdua', text: 'Berciuman panjang tanpa boleh pakai tangan', sec: 60, step: 3, tags: ['ciuman'] },
      { label: 'Lipat Bareng', text: 'Lepas satu aksesori masing-masing', strip: 1, step: 4, tags: ['buka-pakaian'] },
      { label: 'Tarik Pelan', text: 'Saling tarik ke pelukan dan tahan 30 detik', sec: 30, step: 3, tags: [] },
      { label: 'Bisik Berbalas', text: 'Saling membisikkan satu fantasi', sec: 60, step: 3, tags: [] },
    ],
    [
      { label: 'Gigit Bergantian', text: 'Saling menggigit lembut bahu satu sama lain', sec: 30, step: 4, tags: ['sentuhan-kulit'] },
      { label: 'Lepas Bergantian', text: 'Saling melepas satu helai pakaian', strip: 1, step: 4, tags: ['buka-pakaian'] },
      { label: 'Ciuman Leher', text: 'Cium leher satu sama lain selama 60 detik', sec: 60, step: 3, tags: ['ciuman'] },
      { label: 'Gesek Berdua', text: 'Berdiri berhadapan dan saling menggesek pelan selama 30 detik', sec: 30, step: 5, tags: ['sentuhan-kulit'] },
    ],
    [
      { label: 'Tanpa Tangan', text: 'Berciuman dan saling menggoda tanpa menyentuh dengan tangan', sec: 120, step: 5, tags: ['ciuman'] },
      { label: 'Telanjang Bersama', text: 'Saling melepas semua pakaian dalam 60 detik', sec: 60, strip: 2, step: 7, tags: ['buka-pakaian'] },
      { label: 'Sentuh Berdua', text: 'Saling menyentuh area intim satu sama lain, yang lebih dulu menyerah kalah', sec: 120, step: 7, tags: ['petting', 'tangan'] },
      { label: 'Ranjang Berdua', text: 'Berbaring berdua, {p} memilih posisi dan kamu menurut selama 2 menit', sec: 120, step: 9, tags: ['penetrasi'] },
    ],
  ],

  // Menang: hadiah untuk pemenang dari yang kalah ({p} = yang kalah)
  win: [
    [
      { text: '{p} mentraktirmu di kencan berikutnya.', step: 1, tags: [] },
      { text: '{p} menulis surat cinta singkat untukmu sekarang juga.', step: 1, tags: [] },
      { text: '{p} memberimu pelukan dan ciuman selama 1 menit penuh.', sec: 60, step: 2, tags: ['ciuman'] },
      { text: '{p} memasakkan makan malam romantis untukmu.', step: 1, tags: [] },
    ],
    [
      { text: '{p} memberimu pijatan seluruh badan selama 10 menit.', sec: 600, step: 4, tags: ['sentuhan-kulit'] },
      { text: '{p} menjadi pelayan pribadimu selama 30 menit.', step: 3, tags: [] },
      { text: 'Kamu memilih cara {p} menciummu selama 1 menit.', sec: 60, step: 3, tags: ['ciuman'] },
      { text: '{p} memanjakanmu dengan sentuhan lembut di tempat yang kamu tunjuk.', sec: 60, step: 5, tags: ['sentuhan-kulit'] },
    ],
    [
      { text: '{p} menuruti 3 permintaanmu malam ini (dalam batas kata aman).', step: 5, tags: [] },
      { text: 'Kamu yang memimpin sisa malam ini, dan {p} menurut.', step: 6, tags: [] },
      { text: '{p} mewujudkan satu fantasi pilihanmu yang sudah kalian sepakati berdua.', step: 7, tags: [] },
      { text: '{p} menciummu dari ujung kaki sampai leher, kamu yang mengatur ritmenya.', sec: 120, step: 5, tags: ['ciuman', 'sentuhan-kulit'] },
    ],
    [
      { text: '{p} melepas semua pakaiannya dan berada di bawah kendalimu selama 5 menit.', sec: 300, step: 7, tags: ['buka-pakaian'] },
      { text: 'Kamu memilih posisi, dan {p} mengikutinya sampai tengah malam (dalam batas kata aman).', step: 10, tags: ['penetrasi'] },
      { text: '{p} membiarkanmu menyentuhnya bebas selama 3 menit.', sec: 180, step: 7, tags: ['petting'] },
      { text: 'Malam ini kamu yang memimpin: {p} menurut tanpa protes (dalam batas kata aman).', step: 8, tags: [] },
    ],
  ],
};

export const fill = (text, me, partner) => text.replaceAll('{p}', partner).replaceAll('{me}', me);

import { generateCard, ALL_TAGS } from './generator.js';
import { EN_TEXT, EN_LABEL } from './cards.en.js';
import { targetStep, pickStep } from './game.js';

export { ALL_TAGS };
// Batasan yang ditampilkan per level (indeks 0–3), sesuai langkah tertinggi tiap level
export const LIMITS_BY_LEVEL = [
  [],
  ['ciuman', 'sentuhan-kulit', 'buka-pakaian'],
  ['ciuman', 'buka-pakaian', 'sentuhan-kulit', 'suhu', 'ikat'],
  ALL_TAGS,
];
export const DEFAULT_LIMITS = ALL_TAGS.filter((t) => t !== 'ikat');

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Tambahan tulisan tangan untuk langkah 6–8 (TIER4) dan 9–10 (TIER5)
const TIER4 = {
  dare: [
    { label: 'Petting', text: 'Saling gesekkan tubuh tanpa penetrasi selama 90 detik', sec: 90, step: 6, tags: ['petting'] },
    { label: 'Tangan Nakal', text: 'Manjakan area intim {p} dengan tanganmu sampai dia menggeliat', sec: 120, step: 7, tags: ['petting', 'tangan'] },
    { label: 'Oral', text: 'Manjakan {p} dengan oral seks, {p} yang mengatur tempo', sec: 90, step: 8, tags: ['oral'] },
    { label: 'Tangan Berdua', text: 'Saling memanjakan dengan tangan, yang lebih dulu menyerah kalah', sec: 120, step: 7, tags: ['petting', 'tangan'] },
    { label: 'Oral Lambat', text: 'Oral seks pelan untuk {p} selama 2 menit, berhenti setiap 20 detik untuk menggoda', sec: 120, step: 8, tags: ['oral'] },
    { label: 'Sentuh Intim', text: 'Sentuh area intim {p} dari luar pakaian selama 60 detik', sec: 60, step: 6, tags: ['petting'] },
  ],
  snake: [
    { text: 'Diam dan terima: {p} memanjakanmu dengan tangan, kamu tidak boleh bergerak selama 120 detik', sec: 120, step: 7, tags: ['petting', 'tangan'] },
    { text: '{p} memberimu oral seks selama 90 detik, kamu tidak boleh bersuara', sec: 90, step: 8, tags: ['oral'] },
    { text: 'Tahan sentuhan {p} di area intim selama 90 detik tanpa menghentikannya', sec: 90, step: 7, tags: ['petting'] },
  ],
  ladder: [
    { text: 'Hadiah oral: {p} memanjakanmu dengan oral seks selama 120 detik', sec: 120, step: 8, tags: ['oral'] },
    { text: '{p} memanjakanmu dengan tangan di area intim selama 120 detik', sec: 120, step: 7, tags: ['petting', 'tangan'] },
  ],
  truth: [
    { text: 'Bagaimana cara {p} memakai tangannya yang paling kamu suka?', step: 7, tags: ['tangan'] },
    { text: 'Bagian tubuh {p} mana yang paling enak kamu manjakan dengan mulut?', step: 8, tags: ['oral'] },
    { text: 'Kapan kamu paling suka {p} menyentuhmu lebih dulu?', step: 6, tags: ['petting'] },
  ],
  together: [
    { label: '69', text: 'Saling memanjakan dengan oral dalam posisi 69 selama 2 menit', sec: 120, step: 8, tags: ['oral'] },
    { label: 'Bersama', text: 'Saling gesekkan tubuh tanpa penetrasi, sambil berciuman, selama 90 detik', sec: 90, step: 6, tags: ['petting', 'ciuman'] },
  ],
};
const TIER5 = {
  dare: [
    { label: 'Misionaris', text: 'Bercinta dalam posisi misionaris sambil saling menatap selama 3 menit', sec: 180, step: 9, tags: ['penetrasi'] },
    { label: 'Woman on Top', text: 'Bercinta dengan yang di atas memegang kendali tempo selama 3 menit', sec: 180, step: 9, tags: ['penetrasi'] },
    { label: 'Doggy Style', text: 'Bercinta dalam posisi doggy style selama 2 menit', sec: 120, step: 10, tags: ['penetrasi'] },
    { label: 'Spooning', text: 'Bercinta dalam posisi sendok (spooning) pelan selama 3 menit', sec: 180, step: 9, tags: ['penetrasi'] },
    { label: 'Lotus', text: 'Bercinta dalam posisi lotus sambil berciuman selama 3 menit', sec: 180, step: 9, tags: ['penetrasi', 'ciuman'] },
    { label: 'Tepi Ranjang', text: 'Bercinta dengan {p} di tepi ranjang, kaki di bahumu, selama 2 menit', sec: 120, step: 10, tags: ['penetrasi'] },
    { label: 'Berdiri', text: 'Bercinta sambil berdiri bersandar dinding selama 2 menit', sec: 120, step: 10, tags: ['penetrasi'] },
    { label: 'Reverse', text: 'Bercinta dalam posisi reverse cowgirl selama 2 menit', sec: 120, step: 10, tags: ['penetrasi'] },
  ],
  snake: [
    { text: '{p} memilih posisi berikutnya, kamu menurut selama 3 menit (dalam batas kata aman)', sec: 180, step: 10, tags: ['penetrasi'] },
    { text: 'Bercinta tanpa berhenti selama 2 menit, {p} yang memegang tempo (dalam batas kata aman)', sec: 120, step: 10, tags: ['penetrasi'] },
    { text: 'Bercinta pelan selama 3 menit, berhenti setiap 20 detik untuk saling menatap', sec: 180, step: 9, tags: ['penetrasi'] },
  ],
  ladder: [
    { text: 'Kamu memilih posisi bercinta, {p} mengikuti selama 3 menit', sec: 180, step: 9, tags: ['penetrasi'] },
    { text: '{p} memimpin tempo bercinta selama 2 menit sesuai maumu', sec: 120, step: 10, tags: ['penetrasi'] },
  ],
  truth: [
    { text: 'Posisi bercinta apa yang belum pernah kalian coba tapi ingin kamu coba bersama {p}?', step: 9, tags: ['penetrasi'] },
    { text: 'Kapan terakhir kali kamu ingin {p} memimpin di ranjang?', step: 9, tags: ['penetrasi'] },
  ],
  together: [
    { label: 'Bercinta Berdua', text: 'Bercinta pelan dengan saling menatap selama 3 menit', sec: 180, step: 9, tags: ['penetrasi'] },
  ],
};

// Dek tulisan tangan per jenis & langkah: HAND[kind][step]
const HAND = {};
for (const kind of Object.keys(LEGACY)) {
  HAND[kind] = {};
  for (const c of [...LEGACY[kind].flat(), ...(TIER4[kind] ?? []), ...(TIER5[kind] ?? [])])
    (HAND[kind][c.step] ??= []).push(c);
}
export const handDeck = (kind, step) => HAND[kind]?.[step] ?? [];

const GENERATED = ['dare', 'snake', 'ladder', 'truth', 'together'];
const HAND_CHANCE = 0.3;
const allowed = (c, limits) => (c.tags ?? []).every((t) => limits.includes(t));

// Ambil kartu di langkah `step`: 30% tulisan tangan, 70% generator, tanpa pengulangan dalam satu game.
// Jika batasan membuat langkah ini kosong, turun satu langkah (tidak pernah naik).
export function pickCard(kind, step, limits = ALL_TAGS, used = new Set()) {
  for (let s = step; s >= 1; s--) {
    const hand = handDeck(kind, s).filter((c) => allowed(c, limits));
    const canGen = GENERATED.includes(kind);
    if (!hand.length && !canGen) continue;
    for (let i = 0; i < 20; i++) {
      let c = null;
      if (hand.length && (!canGen || Math.random() < HAND_CHANCE)) c = { ...pick(hand), kind };
      else c = generateCard(kind, s, limits) ?? (hand.length ? { ...pick(hand), kind } : null);
      if (!c) break;
      if (!used.has(c.text)) {
        used.add(c.text);
        return c;
      }
    }
  }
  return { kind, step: 1, text: '{p} memelukmu erat selama 30 detik', textEn: '{p} hugs you tightly for 30 seconds', sec: 30, tags: [] };
}

// Teks & label kartu sesuai bahasa. Teks Indonesia tetap kunci (untuk anti-pengulangan & simpanan).
export const cardText = (c, lang) => (lang === 'en' ? c.textEn ?? EN_TEXT[c.text] ?? c.text : c.text);
export const cardLabel = (c, lang) => (lang === 'en' ? c.labelEn ?? EN_LABEL[c.text] ?? c.label : c.label);

// Isi kotak tantangan papan sesuai langkah sasaran tiap kotak.
// Saat dimainkan, kartu yang melebihi langkah yang diizinkan akan diganti (lihat turn.js).
export function dealBoard(cells, level, limits = ALL_TAGS) {
  const used = new Set();
  const board = {};
  for (const cell of cells) board[cell] = pickCard('dare', pickStep(targetStep(cell, level)), limits, used);
  return board;
}
