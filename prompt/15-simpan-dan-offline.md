# 15 · Simpan Otomatis & Tetap Jalan Saat Internet Jelek

```
Masalah: refresh (misalnya karena internet putus) membuat permainan mulai dari awal.
Solusi dua lapis: (A) simpan progres di perangkat, (B) aplikasi bisa dibuka tanpa internet.

## A. Simpan otomatis — src/save.js
- Kunci localStorage "utc-save-v1". Semua akses dibungkus try/catch; jika penyimpanan
  diblokir (mode privat), game tetap jalan tanpa simpan dan tampilkan toast kecil sekali saja.
- Data yang disimpan (JSON):
  { version: 1, savedAt, setup, boardCode, level, players (pos, clothes), turn, peak, bonus,
    dares (kartu yang tercetak di papan), used (array teks kartu), queue (kartu yang sedang
    terbuka, termasuk hasil Dadu Panas), dice }
- Kapan disimpan:
  * segera setelah hasil lemparan dihitung, SEBELUM animasi (posisi akhir + kartu yang akan
    muncul), supaya refresh tidak bisa dipakai untuk mengulang lemparan;
  * setiap kartu ditutup, setiap ganti giliran, saat level diturunkan.
- Tidak disimpan: posisi animasi, sisa waktu timer (timer kembali ke "Mulai"), status audio.
- saveGame(state), loadGame() → state | null, clearSave().
- loadGame memvalidasi: version cocok, bentuk data lengkap, angka dalam rentang (pos 1–100,
  peak 0–10, level 0–3). Data rusak/beda versi → dibuang (clearSave) tanpa error.
- Dihapus saat: menang lalu "Main Lagi"/"Papan Baru", "Ganti Pemain", "Keluar", "Mulai baru".

## Layar lanjutkan
- Saat aplikasi dibuka dan ada simpanan valid: layar "Lanjutkan permainan?" berisi nama kedua
  pemain, posisi masing-masing, langkah tertinggi, dan kapan terakhir disimpan
  ("12 menit lalu"). Tombol "Lanjutkan" dan "Mulai baru".
- Simpanan lebih dari 24 jam tetap ditawarkan, dengan catatan "dari kemarin".
- Gerbang 21+ tetap muncul lebih dulu jika konfirmasinya belum tersimpan.

## B. Bisa dibuka tanpa internet — service worker
- public/sw.js ditulis manual (tanpa library):
  * install: cache "/" dan "/index.html".
  * fetch GET same-origin: aset ber-hash (/assets/*) cache-first; navigasi (HTML)
    network-first dengan fallback ke cache, timeout 3 detik.
  * Google Fonts: stale-while-revalidate; jika gagal, font cadangan Georgia & system-ui.
  * activate: hapus cache versi lama (nama cache memuat versi build).
- Daftarkan di src/main.jsx hanya saat production (import.meta.env.PROD) dan jika
  'serviceWorker' in navigator.
- Versi baru aktif pada kunjungan berikutnya (tanpa skipWaiting) agar permainan yang sedang
  berlangsung tidak terganggu.
- Indikator kecil di header saat offline: titik abu + teks "Offline — permainan tetap jalan"
  (event online/offline). Tanpa emoji.
- public/manifest.webmanifest (nama, warna tema #14070f, ikon SVG) agar bisa
  "Tambahkan ke Layar Utama" di HP.

## Privasi
- Simpanan hanya ada di perangkat ini (tidak dikirim ke server). Berisi nama dan kartu yang
  sudah muncul. Tombol "Keluar" menghapusnya — sebutkan ini di popup aturan.

## Test (node:test)
- saveGame → loadGame menghasilkan state yang sama (roundtrip).
- Data rusak, JSON tidak valid, version berbeda, atau angka di luar rentang → loadGame null.
- Tanpa localStorage (lingkungan Node) semua fungsi tidak melempar error.
```
