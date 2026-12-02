# 08 · Efek Suara & Musik Latar

```
Buat src/sound.js: semua suara disintesis dengan Web Audio API (oscillator, noise buffer,
gain envelope). Tidak ada file audio dan tidak ada library tambahan.

Mesin audio:
- Satu AudioContext bersama, dibuat malas (lazy) dan di-resume pada interaksi pertama
  pengguna (aturan autoplay browser). Sediakan unlock() yang dipanggil tombol "Masuk".
- Master gain → dua bus: sfx dan music.
- Semua fungsi aman dipanggil di lingkungan tanpa audio (SSR/test/browser lama):
  bungkus try/catch, tidak pernah melempar error.
- Pengaturan disimpan di localStorage (key "utc-sound"): { muted, volume (0–1), music (bool) },
  baca/tulis dengan try/catch.

Efek suara (sfx), masing-masing ≤ 1,5 detik:
- click()     : tik lembut untuk tombol.
- roll()      : gemeretak dadu (burst noise pendek berulang 6–8×, makin pelan).
- step()      : "tuk" kayu pendek tiap pion maju satu kotak, nada naik sedikit per langkah.
- ladder()    : arpeggio naik ceria (4–5 nada).
- snake()     : desis (noise high-pass) + nada meluncur turun.
- card(kind)  : bunyi kartu dibalik; variasi nada per jenis (dare/truth/hotdice/together).
- hotDice()   : putaran cepat seperti roda (nada naik-turun) selama dadu berputar.
- collision() : "boing" + dua nada bertabrakan.
- strip()     : "whoosh" (noise sweep) saat pakaian dilepas atau kabur.
- tick()      : detak halus untuk 5 detik terakhir timer.
- timerEnd()  : "ding" lonceng dua nada + navigator.vibrate?.(300).
- win()       : fanfare singkat + kilau (nada tinggi acak).
- pause()     : nada turun lembut saat tombol Stop.

Musik latar (opsional, MATI secara default — dinyalakan lewat tombol musik):
- Ambient lembut, bukan bunyi kasar: pad gelombang SINUS (bukan sawtooth) dengan masuk
  perlahan (attack ±2 detik) + arpeggio pelan seperti kotak musik, lewat filter low-pass
  hangat dan sedikit gema (delay 0,38 dtk, feedback 0,28). Tanpa detak jantung.
- Progresi akor berulang Cmaj7 → Am7 → Fmaj7 → G6, 8 detik per akor; pad antar akor
  saling menyambung agar tidak terputus.
- Volume musik jauh di bawah efek suara (bus musik ±0,35, tiap nada 0,025–0,05).
- setZone(1|2|3): hanya membuat suara sedikit lebih terang (filter 1100 → 1400 → 1800 Hz),
  transisi halus 2 detik. Tempo tidak berubah.
- Musik otomatis mengecil (duck) saat kartu dengan timer berjalan dan saat jeda.
- startMusic() / stopMusic(); saat dihentikan, nada yang terjadwal dibiarkan memudar.
  Berhenti saat tab disembunyikan (visibilitychange).

UI:
- Komponen src/SoundToggle.jsx di header: tombol `icon-btn` berisi ikon SVG speaker/speaker-coret
  (mute semua, tooltip "Bisukan suara"/"Nyalakan suara"), tombol `icon-btn` berisi ikon not balok (musik
  on/off), slider volume. Semua punya aria-label, slider pakai <input type="range">.
- Hormati pengaturan mute sejak awal; jangan bunyikan apa pun sebelum interaksi pertama.

Test (node:test): mengimpor sound.js dan memanggil semua fungsi di Node (tanpa
AudioContext) tidak melempar error.
```

Tambahan untuk animasi (prompt 13):
- climb(durMs)  : nada naik bertahap sepanjang durasi panjat tangga + kilau di akhir.
- slide(durMs)  : desis + nada meluncur turun sepanjang durasi luncur ular.
- hop(i)        : pengganti step(), "tuk" lembut dengan nada naik per lompatan.
- diceLand()    : "tok" mantap saat dadu 3D berhenti.
- cardFlip()    : suara kertas tebal saat kartu terbalik.

Tambahan untuk timer (prompt 10):
- timerTickSoft()     : tik kayu pelan nada rendah (±440 Hz, 50 ms) untuk fase "menipis".
- timerTickUrgent(n)  : tik tajam dengan nada naik saat sisa detik n turun
                        (urgentPitch(n) = 660 × 2^((5 − n) / 4), dibatasi 600–1400 Hz),
                        lebih keras dari tik lembut, untuk fase "kritis".
- timerHalf()         : "ding" lembut satu kali saat timer melewati setengah waktu.
- Fungsi urgentPitch diekspor agar bisa diuji.
