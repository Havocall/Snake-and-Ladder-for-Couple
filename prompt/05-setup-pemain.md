# 05 · Setup Pemain

```
Buat src/Setup.jsx, layar setelah gerbang 21+ dan sebelum main, props { onStart }.
Tampilkan sebagai wizard 3 langkah yang rapi (indikator langkah di atas):

Langkah 1 · Pemain
- Dua kartu pemain: input nama (maks 14 karakter), pilihan warna pion (6 warna elegan)
  dan simbol pion (♥ ♦ ★ ✿ ☾ ✦).
- "Pakaian yang dipakai" per pemain: stepper − / + (1–8, default 4).

Langkah 2 · Level & Batasan
- 4 level: Manis, Hangat, Panas, Liar (dari LEVELS di cards.js) — teks + titik intensitas, tanpa emoji,
  tampil sebagai kartu dengan deskripsi dan "tingkat tertinggi" yang dicapai.
- Daftar batasan (checkbox), muncul sesuai level:
  * Panas: ciuman, buka pakaian, sentuhan kulit, es batu/suhu, ikat ringan.
  * Liar: semua di atas + petting, tangan (handjob/fingering), oral, bercinta (penetrasi).
  Default semua dicentang kecuali "ikat ringan". Kartu dengan tag yang tidak dicentang
  tidak akan pernah muncul.
- Catatan kecil di bawah daftar Liar: "Sepakati penggunaan kondom & pelumas sebelum mulai."

Langkah 3 · Aturan Main
- Input "Kata aman" (default "Pisang") dengan keterangan bisa dipakai kapan saja.
- Kode papan: tampilkan kode acak baru (makeSeed) dengan tombol ikon SVG "Acak lagi"
  dan input untuk memasukkan kode lama (mengulang papan favorit).
- Checkbox wajib: "Kami berdua setuju dengan level & batasan ini dan akan menghormati kata aman."
- Tombol "Mulai Main" nonaktif sampai nama, kata aman, dan checkbox terisi.

onStart({ players: [{name, color, symbol, clothes}], level, limits: [tag...], safeWord, boardCode }).
```
