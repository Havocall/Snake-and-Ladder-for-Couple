# 04 · Papan Permainan

```
Buat komponen src/Board.jsx dengan props { board, players, turn, boardDares, anim }.
Semua posisi ular, tangga, dan kotak spesial diambil dari `board` (hasil generateBoard),
bukan konstanta.

- Grid 10×10 rasio 1:1. Urutan render dari baris atas (91–100), zig-zag sesuai cellCenter.
- Warna dasar kotak mengikuti 5 tingkat intensitas (lihat prompt 12), selang-seling dua nuansa.
- Isi kotak:
  * Nomor kecil di pojok kiri atas.
  * Kotak tantangan: ikon SVG garis tipis + label pendek dari boardDares (≤ 3 kata),
    title berisi teks lengkap. Di layar < 520px hanya ikon.
  * Jujur/Berani: ikon tanda tanya. Dadu Panas: ikon dadu berapi. Kotak 100: mahkota.
  * Ikon memakai SVG inline sederhana (bukan emoji) agar terlihat elegan.
- Overlay <svg viewBox="0 0 100 100"> (pointer-events: none), gaya "perhiasan malam" —
  elegan dan sensual, bukan kartun:
  * Tangga = "tangga pita satin":
    - Dua rel berupa pita satin rose gold yang sedikit melengkung (quadratic bezier, lengkung
      ±1 unit berlawanan arah) dengan gradien kilap (rose gold → champagne → rose gold).
    - Anak tangga berupa untaian mutiara kecil (3 lingkaran r 0.35, gradien putih gading)
      tiap ±4 unit, bukan garis kaku.
    - Bayangan lembut (feDropShadow blur 0.4, opacity 0.35) dan glow tipis champagne.
  * Ular = "ular perhiasan":
    - Badan berbentuk S yang ramping dan meruncing: digambar sebagai bentuk TERISI (outline
      kiri + kanan dari kurva tengah), lebar 2.2 unit di leher mengecil ke 0.3 unit di ekor.
    - Palet terbatas & selaras tema (bukan pelangi): anggur #5a0f2c → rubi #8a1538,
      onyx #1a0a12 → rose gold, zamrud gelap #0f3d34 → champagne. Gradien sepanjang badan.
    - Pola sisik halus: pattern SVG belah ketupat dengan opacity 0.15, plus satu garis kilap
      tipis champagne di punggung.
    - Kepala berbentuk almond, mata setengah terpejam (garis lengkung, bukan bulatan kartun),
      lidah bercabang tipis berwarna crimson, permata kecil di dahi (lingkaran champagne).
    - Animasi diam yang halus: kilap bergerak pelan sepanjang badan (6 detik) dan lidah
      menjulur sesekali (tiap 5–8 detik acak). Hormati prefers-reduced-motion.
  * Ular & tangga sedikit transparan (opacity 0.9) agar label kotak tetap terbaca.
  * Setiap path tengah ular diberi id `snake-<kepala>` dan tangga `ladder-<kaki>` agar bisa
    diikuti animasi (prompt 13).
- Pion digambar oleh lapisan animasi (prompt 13); Board hanya menyediakan wadah posisi relatif.
- Aksesibilitas: papan role="img" dengan aria-label yang menyebut kode papan,
  tiap pion aria-label "<nama> di kotak <n>".
```
