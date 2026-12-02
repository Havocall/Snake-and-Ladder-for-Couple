# Prompt Ular Tangga Cinta 21+

Kumpulan prompt untuk membangun ulang game ini dari nol dengan AI (Claude, dll).
Jalankan **berurutan**: tiap prompt mengandalkan hasil prompt sebelumnya.

| No | File | Fitur |
|----|------|-------|
| 1 | `01-setup-proyek.md` | Proyek React + Vite statis, siap Vercel (tanpa backend) |
| 2 | `02-gerbang-21.md` | Layar konfirmasi usia 21+ |
| 3 | `03-logika-permainan.md` | Papan acak seimbang + kurva intensitas 10 langkah yang naik bertahap |
| 4 | `04-papan.md` | Papan 10×10 dinamis, tangga pita satin & ular perhiasan |
| 5 | `05-setup-pemain.md` | Nama, pion, 4 level, daftar batasan aktivitas, pakaian, kata aman, kode papan |
| 6 | `06-kartu-tantangan.md` | Dek tulisan tangan per tingkat + tag aktivitas |
| 7 | `07-generator-tantangan.md` | Generator tantangan yang masuk akal: aksi dikurasi, aturan kecocokan, durasi wajar |
| 8 | `08-audio.md` | Efek suara & musik latar (Web Audio, tanpa file) |
| 9 | `09-dadu-panas.md` | Dadu Panas: aksi × bagian tubuh × durasi |
| 10 | `10-timer.md` | Timer hitung mundur |
| 11 | `11-dadu-dan-giliran.md` | Alur giliran, kartu, taruhan pakaian, kemenangan |
| 12 | `12-tampilan.md` | Desain elegan "Velvet Night", tanpa emoji alay |
| 13 | `13-animasi.md` | Dadu 3D, pion melompat, naik tangga, meluncur di ular, kartu terbalik |
| 14 | `14-aturan-main.md` | Popup aturan main (panel tetap bersih) |
| 15 | `15-simpan-dan-offline.md` | Simpan otomatis, lanjutkan setelah refresh, bisa dibuka offline |
| 16 | `16-bahasa.md` | Pilihan bahasa Indonesia & Inggris (UI dan isi kartu) |
| 17 | `17-audit-sebelum-deploy.md` | Audit balance, kode, keamanan, UI/UX sebelum deploy |
| 18 | `18-deploy-vercel.md` | Deploy sebagai situs statis |

Tips: tempel satu prompt, cek hasilnya jalan (`npm run dev`), baru lanjut ke berikutnya.

## Prinsip permainan
- **Papan selalu baru tapi adil.** Posisi ular, tangga, dan kotak spesial diacak tiap game,
  lalu diuji dengan simulasi supaya lama permainan tetap wajar.
- **Kurva intensitas bertahap.** 10 langkah dari romantis sampai puncak. Di level Liar
  tiap 10 kotak naik satu langkah: petting di kotak 51–70, oral 71–80, bercinta 81–100.
- **Tidak ada lompatan.** Kartu maksimal satu langkah di atas langkah tertinggi yang sudah
  diselesaikan, jadi naik tangga panjang atau melewati kartu tidak membuat intensitas melonjak.
- **Ribuan tantangan.** Kartu tidak berulang dalam satu game.
- **Persetujuan dulu.** Pasangan memilih aktivitas yang boleh muncul (daftar batasan),
  kata aman selalu terlihat, dan tombol Stop selalu tersedia.
- **Hidup & elegan.** Animasi dadu 3D, naik tangga, turun ular, plus efek suara. Ikon SVG
  tipis, tanpa emoji.
- **Tidak hilang saat refresh.** Progres tersimpan otomatis di perangkat dan aplikasi tetap
  bisa dibuka saat internet putus.
