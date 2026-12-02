# 12 · Desain Elegan "Velvet Night"

```
Rombak src/styles.css menjadi desain mewah dan tenang, bukan ramai.

Fondasi:
- Token CSS di :root: warna, radius, bayangan, durasi animasi, spasi (skala 4/8/12/16/24/32).
- Palet: latar plum gelap #14070f dengan vinyet radial lembut; permukaan #1f0c18;
  aksen rose gold #e8a598, champagne #f3d9b1, crimson #c2185b; teks #fbefe9, teks redup #c9a9b4.
- Tipografi Google Fonts: "Playfair Display" (judul, italic untuk aksen) + "Inter" (isi).
- Panel: kaca gelap (blur 16px), garis tipis emas 1px (rgba champagne 0.25), radius 20px,
  bayangan berlapis lembut.
- Tombol utama: gradasi rose gold → crimson, teks gelap/terang kontras AA, highlight tipis
  di atas, hover naik 1px; tombol sekunder outline champagne; tombol ikon bulat 40px.
- Ikon: SVG inline garis tipis (stroke 1.5) seragam, satu komponen src/Icon.jsx
  (<Icon name="..."/>, aria-hidden, ukuran mengikuti font).
- Penamaan kelas WAJIB terpisah agar tidak bentrok:
  * SVG ikon memakai kelas `ico` (hanya mengatur warna, ukuran, perataan — tanpa padding).
  * Tombol bulat berisi ikon saja memakai kelas `icon-btn` (40×40 px, padding 0, ikon 1.15em
    di tengah). Jangan pernah memakai satu nama kelas untuk tombol dan ikon sekaligus:
    padding tombol akan ikut mengenai SVG dan membuat ikonnya hilang.
- Setiap tombol ikon wajib punya aria-label DAN title (tooltip saat disorot) dengan teks yang
  sama dari kamus bahasa, mis. "Aturan main", "Bisukan suara", "Musik latar".
- Test: tidak ada selektor CSS yang memakai kelas `.icon`; aturan `.ico` tidak mengatur padding;
  setiap elemen `icon-btn` di JSX berisi <Icon> dan punya aria-label + title. Kontrol suara di header juga
  memakai ikon SVG (speaker, speaker-coret, not balok) + slider volume ramping rose gold.

Kebijakan emoji — layar harus terasa mewah, bukan alay:
- TIDAK ADA emoji di tombol, judul, badge, legenda, toast, maupun nama langkah.
- Yang boleh tetap: simbol tipografi pion (♥ ♦ ★ ✿ ☾ ✦) dan tanda centang (✓).
- Penggantian:
  | Sekarang | Ganti dengan |
  |---|---|
  | logo 💘 | monogram SVG dua hati bertaut, garis rose gold |
  | level 🍬 🔥 🌶️ 🔞 | teks saja + 1–4 titik intensitas (●○○○) |
  | nama langkah (🌸 💋 😏 👕 🔥 🌶️ 💦 ❤️‍🔥 🌋) | teks saja + angka romawi I–X |
  | ikon kartu 🔥 🐍 🪜 💬 ❓ 🎲 💥 🏆 | SVG: api, ular, tangga, gelembung bicara, tanda tanya, dadu, dua lingkaran beririsan, mahkota |
  | 👕 × 3 | SVG gantungan baju + angka |
  | 🔊 🔇 🎵 | SVG speaker / speaker-coret / not balok |
  | 🛑 Stop, ☕ Jeda | teks "Jeda" + ikon pause SVG |
  | 💖 hujan hati | kelopak mawar SVG (warna rose gold & anggur) |
  | Tombol berakhiran emoji (Masuk 💋, Mulai 🎲, Kabur 🙈, Lewati 🙏, Main Lagi 🔁, …) | teks saja; ikon SVG kecil di kiri bila perlu |
  | "Sudah polos, wajib dilakukan 😈" | "Pakaian habis — tantangan ini wajib" |
  | "Siapa yang main malam ini? 😏" | "Siapa yang bermain malam ini?" |
  | ikon api 🔥 di kotak papan (layar HP) | titik kecil champagne |
- Test: memindai src/*.jsx, src/game.js, src/cards.js dan memastikan tidak ada karakter emoji
  (U+1F300–U+1FAFF dan U+2600–U+27BF, kecuali ✓ dan simbol pion).

Papan:
- Bingkai papan seperti kotak beludru: border emas 2px, inset shadow, radius 16px.
- Warna kotak per tingkat (bawah ke atas): blush #5b2a3e → rose #6b2346 → wine #5a1530 →
  merlot #4a0f26 → noir rubi #3a0a1d, selang-seling ±4% kecerahan.
- Nomor kotak champagne 60% opacity, font Inter 600 kecil.
- Kotak spesial diberi titik cahaya lembut (radial gradient) di tengah.

Komponen:
- Pion: lingkaran 3D (radial gradient warna pemain + kilap), simbol di tengah, bayangan
  jatuh, cincin emas berdenyut untuk giliran aktif.
- Kartu tantangan: proporsi kartu tarot (2:3), border emas ganda, sudut ornamen SVG,
  ikon besar di atas, judul Playfair, badge tingkat berbentuk pil.
- Banner giliran & tingkat: pita tipis di atas papan, muncul-hilang halus.
- Toast kecil untuk event (mis. "+1 pakaian dilepas").

Layout responsif (PC, tablet, HP — potret & lanskap):
- Gunakan satuan `dvh` (fallback `vh`) agar tinggi tidak tertutup bilah browser HP, dan
  `env(safe-area-inset-*)` + meta viewport `viewport-fit=cover` untuk HP berponi.
- Tidak boleh ada scroll horizontal di ukuran apa pun (uji 360 px).
- PC & laptop (lebar > 1024 px): papan kiri sebesar mungkin — min(880px, tinggi layar − 96px,
  lebar layar − 356px) — + panel kanan 300px yang menempel (sticky).
- Tablet & HP potret (≤ 1024 px):
  * Papan selebar layar (maks 880px) di atas.
  * Panel dibagi dua: `panel-main` (dua pemain, giliran, dadu) menjadi BILAH AKSI TETAP di
    bawah layar — [pemain 1] [dadu] [pemain 2] — supaya dadu selalu terjangkau jempol tanpa
    scroll; `panel-extra` (langkah, aturan, kode papan, Jeda, Ulang, Ganti Pemain) mengalir
    di bawah papan. Beri ruang bawah sebesar tinggi bilah + safe area.
  * Dadu 72px, tombol minimal 44px (ukuran sentuh).
- HP lanskap (tinggi ≤ 560 px): dua kolom — papan setinggi layar di kiri, panel bergulir di
  kanan (bilah aksi tidak tetap).
- Header di HP: teks judul disembunyikan (logo saja), tombol ikon 36px, slider volume
  disembunyikan; tidak boleh terpotong di 360 px.
- Modal (kartu, aturan, jeda) di HP: lebar penuh dengan margin 12px, tinggi maks
  `100dvh − 24px`, isi bisa di-scroll; tombol aksi kartu ditumpuk selebar kartu.
- Setup wizard di HP: satu kolom, tombol navigasi selebar layar.
- Uji visual: halaman pratinjau khusus pengembangan `preview.html?screen=…&lang=…`
  (gate, setup, game, card, rules, pause) yang TIDAK ikut build produksi, lalu screenshot di
  360×740, 390×844, 844×390, 768×1024, 1366×768, 1920×1080.

- Fokus keyboard terlihat (outline champagne 2px), kontras teks minimal WCAG AA,
  semua animasi dihormati oleh prefers-reduced-motion.
```
