# 07 · Generator Tantangan yang Masuk Akal

```
Buat src/generator.js yang merakit tantangan bervariasi TAPI selalu masuk akal.
Prinsip: kualitas di atas kuantitas. Jangan menggabungkan kata kerja × bagian tubuh × cara
secara bebas, karena hasilnya bisa aneh (contoh buruk: "memeluk leher dengan ujung hidung",
"kecup kening selama 120 detik", "bisikkan sesuatu sambil menjilat telinga").

## 1. AKSI dikurasi utuh (bukan kata kerja + bagian bebas)
ACTIONS[step 1..10] = daftar objek (lihat tabel langkah di prompt 03):
{ cmd, act, part, mode, min, max, tags }
- cmd  = bentuk perintah lengkap, mis. "cium leher", "pijat bahu", "peluk dari belakang".
- act  = bentuk aktif untuk kalimat hadiah, mis. "mencium leher", "memijat bahu".
- part = bagian tubuh yang dipakai untuk bentuk kepemilikan ("leher" → "lehermu"),
         boleh null untuk aksi tanpa bagian (mis. "peluk dari belakang").
- mode = alat yang dipakai: 'mulut' | 'tangan' | 'tubuh' | 'napas' | 'mata'.
- min/max = durasi wajar dalam detik untuk aksi ini
            (kecup 5–20, cium 10–45, peluk 20–60, pijat 60–180, petting 60–180,
             oral 60–180, bercinta 120–300).
- tags = tag batasan (lihat prompt 06).
Minimal 12 aksi per langkah. Setiap pasangan kata kerja + bagian tubuh dipilih manual.
Aksi harus sesuai langkahnya: langkah 6 petting di atas pakaian dalam (gesek, tekan,
remas paha dalam), langkah 7 petting kulit & tangan, langkah 8 oral. Langkah 9–10 memakai
template posisi bercinta, BUKAN aksi petting/oral yang diberi durasi panjang.

## 2. CARA (style) dengan aturan kecocokan
STYLES = daftar objek { text, tiers, notModes, notActs, tags }.
- Cara hanya menjelaskan SUASANA atau ATURAN, bukan alat
  (alat sudah ada di aksi). Kategori:
  * tempo: "pelan-pelan", "sangat lambat", "makin lama makin cepat"
  * kondisi: "dengan mata tertutup", "sambil dia tidak boleh bergerak",
             "sambil tangannya di belakang punggung" (tingkat 3+)
  * tambahan: "sambil berbisik namanya", "sambil menatap matanya", "dengan es batu" (tingkat 3+)
- notModes mencegah bentrok, mis. "sambil berbisik namanya" tidak boleh untuk mode 'mulut',
  "tanpa memakai tangan" tidak boleh untuk mode 'tangan', "sambil menatap matanya"
  tidak boleh untuk aksi dari belakang.
- Cara bersifat opsional: 40% kartu tanpa cara sama sekali agar kalimat tetap natural.

## 3. Template kalimat per jenis kartu
- dare:     "{Cmd} {p}{, cara} selama {sec} detik"
            → "Cium leher Y pelan-pelan selama 30 detik"
- snake:    "{p} boleh {act}{mu}{, cara} selama {sec} detik, kamu tidak boleh menolak
             (dalam batas kata aman)"
            atau "Lepas 1 pakaianmu, lalu {cmd} {p} selama {sec} detik" (strip 1, tag buka-pakaian)
- ladder:   "Hadiah untukmu: {p} {act}{mu}{, cara} selama {sec} detik"
- together: hanya aksi bermode 'tubuh' atau yang bisa saling dilakukan,
            "Saling {cmd} {cara} selama {sec} detik"
- truth:    daftar pertanyaan kurasi per tingkat (minimal 30 per tingkat) + template
            "Ceritakan {momen} paling {sifat} bersama {p}." Tidak memakai aksi acak.
- Langkah 9: posisi dasar (misionaris, spooning, woman on top, lotus) dengan tempo pelan,
  durasi 120–180. Langkah 10: semua posisi + tempo intens + "ganti posisi tiap 60 detik",
  durasi 180–300.
- {mu} ditambahkan ke `part` ("leher" → "lehermu"); jika part null, kalimat tanpa kepemilikan.
- Durasi diambil dari min–max aksi, dibulatkan ke kelipatan 5 detik.

## 4. Target jumlah
- dare: minimal 150 kalimat unik per langkah; total semua jenis & langkah minimal 3.000.
- Kartu tidak berulang dalam satu game (tetap seperti sebelumnya).

## 5. Test kualitas (node:test)
- Untuk setiap tingkat, enumerasi semua pasangan aksi × cara yang mungkin: tidak ada yang
  melanggar notModes/notActs.
- 1.000 kartu acak per tingkat: tidak ada sisa "{", tidak ada spasi atau koma ganda,
  huruf pertama kapital, durasi dalam rentang aksinya dan kelipatan 5.
- Daftar frasa terlarang (FORBIDDEN) tidak pernah muncul, minimal berisi:
  "peluk leher", "dengan ujung hidung", "berbisik sambil menjilat", "kecup selama 120".
- Langkah 1–5 tidak pernah bertag petting/tangan/oral/penetrasi; langkah 6–7 tidak pernah
  bertag oral/penetrasi; langkah 8 tidak pernah bertag penetrasi.
- Cetak 5 contoh acak per langkah ke output test (console.log) untuk dibaca manusia.
```
