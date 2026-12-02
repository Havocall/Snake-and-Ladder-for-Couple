# Ular Tangga Cinta

Permainan ular tangga berbasis web untuk **pasangan dewasa (21+)**. Setiap kotak bisa memunculkan tantangan, hadiah, atau pertanyaan jujur yang intensitasnya naik bertahap seiring naiknya pion — dari pujian dan pelukan sampai keintiman, sesuai level dan batasan yang kalian sepakati.

*A web-based snakes & ladders game for adult couples (21+), available in Indonesian and English.*

> **Konten dewasa.** Aplikasi ini berisi konten seksual eksplisit untuk pasangan dewasa yang saling setuju. Jangan dimainkan oleh atau di depan anak di bawah umur. Gerbang 21+ di aplikasi hanyalah konfirmasi usia, bukan pengaman.

## Fitur

- **Papan acak tapi seimbang** — posisi ular, tangga, dan kotak spesial diacak dari kode papan 6 karakter, lalu diuji dengan simulasi agar lama permainan tetap wajar. Kode yang sama selalu menghasilkan papan yang sama.
- **Kurva intensitas 10 langkah** — kartu tidak pernah melompat lebih dari satu langkah di atas yang sudah dilakukan pasangan, termasuk saat naik tangga panjang.
- **4 level & daftar batasan** — Manis, Hangat, Panas, Liar. Aktivitas yang tidak dicentang tidak akan pernah muncul.
- **Persetujuan dulu** — kata aman selalu terlihat, tombol Jeda, dan kartu intens selalu bisa dilewati tanpa hukuman.
- **Ribuan kartu** — kartu tulisan tangan plus generator kalimat yang dikurasi, tanpa pengulangan dalam satu game.
- **Dua bahasa** — Indonesia dan Inggris, untuk antarmuka dan seluruh isi kartu.
- **Hidup & elegan** — dadu 3D, animasi naik tangga dan meluncur di ular, timer dengan hitung mundur bertahap, efek suara dan musik latar (Web Audio, tanpa file audio).
- **Tidak hilang saat refresh** — progres tersimpan otomatis di perangkat dan aplikasi tetap bisa dibuka saat internet putus (service worker).
- **Ramah aksesibilitas** — navigasi keyboard, label pembaca layar, kontras warna WCAG AA, dan menghormati pengaturan "kurangi gerakan".

## Teknologi

- [React 18](https://react.dev) + [Vite](https://vite.dev)
- JavaScript murni tanpa library tambahan (tanpa backend, tanpa database)
- Tes dengan `node:test` bawaan Node.js
- Deploy sebagai situs statis di [Vercel](https://vercel.com)

## Menjalankan secara lokal

Butuh **Node.js 20.19+ atau 22.12+**.

```bash
npm install
npm run dev      # server pengembangan di http://localhost:5173
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan (ada tombol "Skip (test)" di timer, hanya di mode ini) |
| `npm test` | Menjalankan semua tes: logika, papan, kurva intensitas, kartu, bahasa, tampilan |
| `npm run build` | Build produksi ke folder `dist/` |
| `npm run preview` | Mencoba hasil build secara lokal (termasuk mode offline) |

## Deploy ke Vercel

1. Push repo ini ke GitHub (disarankan **privat**).
2. Di Vercel: **Add New Project** → pilih repo → framework **Vite** (build `npm run build`, output `dist`). Tidak perlu environment variable.
3. `vercel.json` sudah berisi header keamanan (Content-Security-Policy, anti-iframe, `noindex`) dan aturan cache untuk service worker.
4. Jika ingin hanya orang tertentu yang bisa membuka, aktifkan **Deployment Protection** di pengaturan proyek Vercel.

## Struktur proyek

```
src/
  App.jsx, Game.jsx, Setup.jsx, Board.jsx …   komponen antarmuka
  game.js        aturan gerak & kurva intensitas (langkah, peak)
  boardGen.js    pembuat papan acak yang seimbang
  turn.js        kartu yang muncul saat pion berhenti (dipakai game & tes simulasi)
  cards.js       kartu tulisan tangan (Indonesia) + pemilih kartu
  cards.en.js    terjemahan Inggris kartu tulisan tangan
  generator.js   generator kartu per langkah (Indonesia & Inggris)
  i18n.js        teks antarmuka dua bahasa
  save.js        simpan otomatis di perangkat
  sound.js       efek suara & musik (Web Audio)
  *.test.js      tes
public/          service worker, manifest, ikon
prompt/          prompt per fitur untuk membangun ulang proyek dengan AI
```

## Mengubah isi kartu

- **Kartu tulisan tangan:** `src/cards.js`. Setiap kartu punya `step` (1–10) dan `tags` (aktivitas untuk batasan). Tambahkan terjemahannya di `src/cards.en.js`.
- **Kartu generator:** `src/generator.js` — aksi, cara, dan posisi per langkah, dengan padanan Inggris di array paralel.
- Jalankan `npm test` setelah mengubah. Tes akan gagal jika kartu ditaruh di langkah yang salah (misalnya oral sebelum langkah 8), terjemahan hilang, atau ada emoji.

## Privasi & keamanan

- Tidak ada server, akun, atau analitik. Semua data (progres, bahasa, pengaturan suara) hanya disimpan di `localStorage` perangkat yang dipakai.
- Tombol **Keluar** menghapus progres yang tersimpan. Perhatikan ini jika perangkat dipakai bersama.
- Data dari penyimpanan divalidasi sebelum dipakai; teks pemain dan kartu dirender lewat React (otomatis di-escape).

## Membangun ulang dari prompt

Folder [`prompt/`](prompt/README.md) berisi prompt per fitur, berurutan dari setup proyek sampai deploy. Bisa dipakai untuk membangun ulang atau mengembangkan game ini dengan bantuan AI.

## Lisensi

Kode dirilis di bawah [Lisensi MIT](LICENSE).
