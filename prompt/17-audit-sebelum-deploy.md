# 17 · Audit Sebelum Deploy

```
Sebelum deploy ke Vercel, jalankan audit menyeluruh dan perbaiki temuan penting.
Laporkan hasilnya per bagian dengan bukti (output perintah/angka), bukan klaim.

1. Balance permainan
   - npm test (semua tes harus lulus), termasuk simulasi kurva intensitas & papan.
   - Simulasi 1.000 game di setiap level (Manis, Hangat, Panas, Liar) dengan 80% kartu
     diselesaikan: rata-rata lemparan per game, % game yang mencapai langkah tertinggi level,
     tidak ada lompatan > 1 langkah, urutan petting → oral → bercinta terjaga.
   - Simulasi dengan batasan ketat (mis. tanpa oral/penetrasi): kartu terlarang tidak pernah
     muncul, game tetap bisa selesai.

2. Kebersihan kode
   - Cari kode mati: ekspor yang tidak dipakai, fungsi suara/CSS yang tidak dirujuk, file lama.
   - Tidak ada console.log tersisa, tidak ada TODO tanpa penjelasan.
   - Hapus yang mati; jangan ubah perilaku.

3. Keamanan & privasi
   - npm audit (dependensi).
   - Tidak ada dangerouslySetInnerHTML, eval, new Function, atau rahasia di kode/repo.
   - Nama pemain & teks kartu hanya dirender lewat React (otomatis di-escape).
   - Data localStorage divalidasi sebelum dipakai (save, pengaturan suara, bahasa).
   - vercel.json: header keamanan — Content-Security-Policy (script 'self'; style 'self'
     'unsafe-inline' + Google Fonts; font Google Fonts; img 'self' data:; connect 'self';
     worker 'self'; frame-ancestors 'none'), X-Content-Type-Options nosniff,
     Referrer-Policy no-referrer, Permissions-Policy (kamera/mikrofon/lokasi mati),
     X-Robots-Tag noindex, Cache-Control no-cache untuk /sw.js.
   - Pastikan build produksi tidak memuat tombol "Skip (test)".

4. UI/UX & aksesibilitas
   - Render setiap layar di kedua bahasa (SSR) tanpa error; tidak ada teks Indonesia yang
     bocor di mode Inggris (kecuali nama pemain & kata aman).
   - Semua tombol punya nama yang bisa dibaca pembaca layar (teks atau aria-label).
   - Rasio kontras warna teks utama terhadap latar ≥ 4,5:1 (WCAG AA); perbaiki yang kurang.
   - Tidak ada emoji alay (tes yang sudah ada).

5. Performa & build
   - Ukuran bundle JS/CSS (gzip), waktu build.
   - Service worker & manifest ada di dist/, aset yang dirujuk index.html ikut di-cache.

Akhiri dengan daftar: apa yang diperbaiki, apa yang belum dicek (mis. uji di HP sungguhan),
dan risiko yang perlu diketahui sebelum deploy.
```
