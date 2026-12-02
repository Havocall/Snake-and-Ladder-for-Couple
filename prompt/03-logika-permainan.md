# 03 · Logika Permainan & Papan Acak Seimbang

```
Buat logika murni (tanpa React) di src/game.js dan src/boardGen.js.

## 1. RNG ber-seed (src/rng.js)
- mulberry32(seed) → fungsi 0..1.
- makeSeed() → kode 6 karakter huruf/angka (tanpa O/0/I/1 agar mudah dibaca), mis. "K7PX2M".
- seedFromCode(code) → angka 32-bit (hash string).
Kode yang sama harus selalu menghasilkan papan yang sama.

## 2. generateBoard(code) di src/boardGen.js → board
board = { code, snakes: {kepala: ekor}, ladders: {kaki: puncak},
          dares: [..], truthDare: [..], hotDice: [..] }

Tujuan: acak tapi PROPORSIONAL — tersebar rata di seluruh papan, panjang bervariasi,
tidak saling tumpuk, dan total naik ≈ total turun.

Bentuk:
- Setiap ular/tangga harus melewati minimal 1 baris (tidak boleh horizontal dalam satu baris)
  dan bergeser maksimal 4 kolom (tidak terlalu miring).
- Variasi panjang (diukur dalam baris yang dilewati):
  * Tangga: 3 pendek (1–2 baris), 3 sedang (3–4 baris), 2 panjang (5–6 baris).
  * Ular:   3 pendek, 3 sedang, 2 panjang. Tidak ada yang lebih dari 6 baris.

Sebaran:
- Papan dibagi 5 pita (baris 1–2, 3–4, 5–6, 7–8, 9–10).
- Tiap pita berisi 1–4 ujung awal (kaki tangga atau kepala ular), maksimal 4 per pita.
  (Catatan kalibrasi: 16 ujung awal dalam 5 pita tidak muat jika maksimal 2 per pita.)
- Tangga: kaki di pita 1–4 (tidak di pita 5). Ular: kepala di pita 2–5 (tidak di pita 1),
  minimal 1 kepala ular di baris 10 (kotak 91–99).
- Jarak antar ujung mana pun minimal 2 kotak (tidak berdempetan).

Tidak bertumpuk:
- Garis tangga tidak boleh berpotongan dengan tangga lain.
- Ular didekati sebagai garis lurus kepala→ekor: total perpotongan ular–tangga dan
  ular–ular maksimal 2 di seluruh papan.
- Semua ujung unik, tidak di kotak 1 atau 100, tidak ada rantai ular→tangga.

Keseimbangan:
- Rasio total naik tangga ÷ total turun ular antara 0,85 dan 1,2.
- Monte Carlo (1.000 simulasi satu pion, aturan pantul): rata-rata 28–38 lemparan,
  persentil-90 ≤ 65, peluang selesai ≤ 12 lemparan ≤ 12%.
  (Catatan kalibrasi: 8 tangga membuat peluang selesai cepat sekitar 10% secara wajar,
  jadi batas 6% tidak realistis. Batas dinaikkan ke 12% dan p90 ke 65.)
- Gagal → generate ulang (maks 200 kali, sekitar 1 dari 5 papan yang lolos aturan
  juga lolos keseimbangan), lalu fallback ke DEFAULT_BOARD yang juga memenuhi semua aturan.

Kotak spesial:
- 24 tantangan: 8 di kotak 2–33, 8 di 34–66, 8 di 67–99.
- 5 Jujur/Berani dan 5 Dadu Panas, minimal 1 per pita kecuali pita 1.
- Tidak di ujung ular/tangga, tidak 3 kotak spesial berurutan.

Test (node:test): 200 kode acak lolos semua aturan di atas, tingkat fallback ≤ 2%,
DEFAULT_BOARD lolos aturan, kode sama → papan identik. Cetak statistik (rata-rata lemparan,
rasio naik/turun) untuk 5 papan contoh.

## 3. src/game.js — kurva intensitas 10 langkah
- move(pos, roll, board) → { path, landed, final, event }
  * Pantul di 100 (97 + 5 → 98, 99, 100, 99, 98).
  * event = 'snake' | 'ladder' | 'dare' | 'truthdare' | 'hotdice' | null, dari data board.

Intensitas memakai 10 LANGKAH (bukan 5 tingkat kasar) supaya naiknya bertahap:
| Langkah | Nama | Isi | Tag utama |
|--------|------|-----|-----------|
| 1 | Romantis | pujian, pelukan, pegangan tangan | – |
| 2 | Kecupan | ciuman pipi/kening/tangan | ciuman |
| 3 | Menggoda | ciuman bibir & leher, sentuhan di atas pakaian | ciuman, sentuhan-kulit |
| 4 | Membuka | buka pakaian luar, pijat, lap dance | buka-pakaian |
| 5 | Kulit ke Kulit | ciuman & sentuhan tubuh, es batu, ikat ringan | sentuhan-kulit, suhu, ikat |
| 6 | Petting Ringan | petting di atas pakaian dalam | petting |
| 7 | Petting | petting kulit, tangan (handjob/fingering) | petting, tangan |
| 8 | Oral | oral seks, 69 | oral |
| 9 | Bercinta Pelan | posisi dasar pelan: misionaris, spooning, woman on top | penetrasi |
| 10 | Puncak | variasi & intens: doggy, berdiri, reverse, tepi ranjang, ganti posisi | penetrasi |

- MAX_STEP per level: Manis 2, Hangat 4, Panas 5, Liar 10.
- targetStep(n, level): langkah sasaran kotak n, naik merata dari 1 ke MAX_STEP, dipasang
  TARGET_LEAD = 15 kotak di depan posisi pion:
  1 + floor(min(99, n − 1 + 15) / 100 × MAX_STEP[level]).
  Alasan: pasangan harus menyelesaikan kartu untuk naik langkah, jadi yang dialami tertinggal
  ±1,5 langkah dari sasaran. Pergeseran ini membuat pengalaman nyata mendekati tabel.
- allowedStep(n, level, peak) = min(targetStep(n, level), peak + 1).
  `peak` = langkah tertinggi yang SUDAH DISELESAIKAN pasangan (tombol Selesai). Kartu yang
  dilewati/dikaburi tidak menaikkan peak. Jadi tidak pernah ada lompatan lebih dari satu
  langkah, termasuk saat pion naik tangga panjang (mis. 6 → 47 tetap mulai dari langkah 2).
- pickStep(allowed, rng): campuran agar terasa natural — 60% langkah `allowed`,
  25% langkah allowed − 1, 15% langkah allowed − 2 (minimal 1). Tidak pernah di atas allowed.
- Mengejar: jika targetStep > allowed (pasangan tertinggal), kartu diberikan TEPAT di allowed,
  tanpa campuran, supaya cepat mengejar tanpa melompat.
- Peak langkah 6–10 hanya bisa dicapai lewat kartu yang benar-benar berisi aktivitas inti
  langkah itu (6–7 petting, 8 oral, 9–10 penetrasi) dan bukan pertanyaan jujur. Kartu lain di
  langkah itu hanya menaikkan peak ke langkah − 1. Pengecualian: jika aktivitas inti tidak
  dicentang di batasan, aturan ini tidak berlaku. Tanpa aturan ini, oral bisa muncul sebelum
  pasangan pernah melakukan petting.
- Logika pemilihan kartu saat pion berhenti ada di satu modul (src/turn.js) yang dipakai
  game DAN tes simulasi, supaya yang diuji sama dengan yang dimainkan.
- stepLabel(step) untuk badge, tanpa emoji, mis. "VII · Petting".
- collision(players), cellCenter(n) seperti sebelumnya.

## 4. Test (node:test)
- 300 kode acak: semua aturan penempatan terpenuhi dan simulasi lolos kriteria (atau DEFAULT_BOARD).
- Kode yang sama → papan identik; kode berbeda → papan berbeda (umumnya).
- move: pantul, ular, tangga, tiap jenis event, dengan papan buatan tangan.
- targetStep: Liar kotak 10→1, 11→2, 55→6, 75→8, 95→10; Manis ≤ 2; Panas ≤ 5.
- allowedStep tidak pernah > peak + 1.
- Simulasi 500 game Liar penuh (2 pion, 80% kartu diselesaikan, 20% dilewati):
  * tidak ada kartu dengan langkah > peak + 1,
  * kartu petting pertama rata-rata muncul di kotak 45–65 (hasil terukur: ±62–65),
  * di ≥ 95% game, petting muncul sebelum oral, dan oral sebelum bercinta,
  * cetak histogram langkah kartu per 10 kotak untuk dibaca manusia,
  * pakai kode papan tetap agar hasil stabil.
  Hasil terukur (level Liar): kotak 1–10 ±2,4 · 41–50 ±5,6 · 51–60 ±6,1 · 71–80 ±7,0 ·
  91–100 ±8,6. Bagian atas tertinggal ±1,5 langkah dari tabel karena aturan "tidak melompat";
  ±70% game mencapai bercinta sebelum ada yang menang.
- cellCenter(1), (11), (100).
```
