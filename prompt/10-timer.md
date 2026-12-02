# 10 · Timer Tantangan

```
Buat komponen src/Timer.jsx, props { seconds, onDone }, untuk kartu yang punya `sec`.

## Ikon
- Tambahkan ikon "timer" (stopwatch garis tipis) ke src/Icon.jsx — gaya sama dengan ikon lain,
  tanpa emoji.
- Tombol awal: [ikon timer] "Mulai · 30 dtk".
- Saat berjalan: ikon timer kecil di atas angka, di dalam cincin.

## Hitung mundur yang berubah sesuai sisa waktu
Buat fungsi murni timerPhase(left, total) di src/timerPhase.js:
- batasMenipis = min(10, ceil(0,3 × total)), batasKritis = total ≤ 10 ? 3 : 5.
- 'santai'  : left > batasMenipis
- 'menipis' : batasKritis < left ≤ batasMenipis
- 'kritis'  : 0 < left ≤ batasKritis
- 'habis'   : left = 0
Untuk timer pendek (mis. 10 detik) fase santai bisa sangat singkat — itu wajar.

Tampilan per fase (transisi warna halus 400ms):
| Fase | Cincin | Angka | Efek |
|---|---|---|---|
| santai | champagne, tebal 8 | Playfair, ukuran normal, tenang | tidak ada |
| menipis | rose gold, tebal 9 | sedikit membesar (1.1×) | cincin "bernapas" pelan (opacity 0,7–1, 2 dtk) |
| kritis | crimson, tebal 10 | besar (1.3×), berdenyut tiap detik tepat saat angka berganti | glow merah tipis di tepi kartu, angka bergetar halus |
| habis | emas penuh lalu memudar | teks "Waktu habis" | kilau sekali di kartu |
- Saat masuk fase baru, label kecil di bawah angka berganti: "" → "Sebentar lagi" → "Hampir habis".
- Hormati prefers-reduced-motion: tanpa denyut/getar, hanya perubahan warna.

## Suara hitung mundur (Web Audio, lihat prompt 08)
- santai   : sunyi, hanya satu "ding" lembut saat melewati setengah waktu (jika total ≥ 30 dtk).
- menipis  : timerTickSoft() tiap detik — tik kayu pelan, nada rendah, volume kecil.
- kritis   : timerTickUrgent(n) tiap detik dengan nada makin tinggi (n = sisa detik,
             mis. 5 → 660 Hz … 1 → 1320 Hz), lebih keras dan tajam, ditambah getar
             navigator.vibrate?.(40) di HP.
- habis    : timerEnd() — lonceng dua nada + getar 300ms (sudah ada).
- Tiap tik dibunyikan tepat SEKALI per detik (catat detik terakhir yang dibunyikan),
  tidak berbunyi saat dijeda, dan mengikuti pengaturan mute/volume.
- Musik latar mengecil selama timer berjalan (sound.duckMusic) seperti sebelumnya.

## Tetap seperti sebelumnya
- Tombol Jeda/Lanjut; sisa waktu dihitung dari Date.now() agar akurat walau tab tidak aktif.
- Tombol "Skip (test)" hanya muncul di `npm run dev`, hilang di build produksi.
- Aksesibilitas: aria-live hanya mengumumkan saat ganti fase ("Sisa 10 detik", "5 detik lagi")
  dan saat habis, bukan setiap detik.

## Test (node:test)
- timerPhase untuk total 60: left 60 → santai, 10 → menipis, 6 → menipis, 5 → kritis, 1 → kritis,
  0 → habis.
- timerPhase untuk total 10: batasMenipis = min(10, ceil(3)) = 3 dan batasKritis = 3, jadi tidak
  ada fase menipis; left 4 → santai, 3 → kritis, 0 → habis.
- urgentPitch(n) naik saat n turun (5 → 1), selalu di rentang 600–1400 Hz.
- Semua fungsi suara baru aman dipanggil di Node tanpa AudioContext.
```
