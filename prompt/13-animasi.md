# 13 · Animasi Dadu, Pion, Tangga, Ular, dan Kartu

```
Buat animasi tanpa library tambahan (CSS 3D + Web Animations API + requestAnimationFrame).
Setiap animasi mengembalikan Promise yang resolve saat selesai, supaya Game bisa `await`.
Jika prefers-reduced-motion aktif, semua animasi langsung ke posisi akhir (durasi 0).

1. Dadu 3D (src/Dice3D.jsx)
- Kubus CSS 3D 6 sisi dengan titik (pips) asli, sudut membulat, warna gading + titik crimson.
- roll(value): kubus berguling 900ms (beberapa putaran acak rotateX/rotateY dengan
  easing cubic-bezier(.2,.8,.2,1)), lalu mendarat tepat menghadap angka `value` dengan
  pantulan kecil. Bayangan di bawah mengecil-membesar mengikuti ketinggian.
- sound.roll() saat mulai, sound.diceLand() saat mendarat.

2. Lapisan pion (src/Tokens.jsx), absolut di atas papan
- hop(from, to): lompatan parabola 220ms antar kotak (naik ~40% tinggi kotak), squash &
  stretch halus saat mendarat, sound.hop(i).
- Dua pion di kotak yang sama bergeser rapi (kiri/kanan) tanpa menumpuk.

3. Naik tangga — climb(ladderFrom, ladderTo)
- Pion bergerak lurus di sepanjang tangga 700–1100ms (sesuai panjang) dengan pantulan kecil
  tiap anak tangga, jejak cahaya emas, dan percikan kilau di puncak.
- Tangga yang dipakai bercahaya (filter drop-shadow emas) selama animasi.
- sound.climb(durasi).

4. Turun ular — slide(snakeHead)
- Pion mengikuti path SVG ular `snake-<kepala>` memakai getTotalLength/getPointAtLength
  per frame (rAF), 900–1400ms sesuai panjang, sedikit berputar mengikuti arah kurva.
- Badan ular berdenyut (stroke-dashoffset bergerak), kepala membuka mulut, papan bergetar
  halus 150ms saat pion tertangkap.
- Koordinat SVG (viewBox 0–100) diubah ke persen posisi pion.
- sound.slide(durasi).

5. Kartu
- Kartu muncul dari tumpukan di sudut panel: terbang ke tengah lalu flip 3D 600ms
  (rotateY 180°, backface-visibility hidden, punggung kartu bermotif ornamen emas).
- sound.cardFlip().

6. Efek lain
- Tabrakan: kedua pion memantul + semburan hati kecil.
- Masuk tingkat baru: warna latar berganti halus 1,2s + banner tingkat.
- Menang: confetti hati & kelopak di <canvas> 2,5s, pion pemenang membesar dengan mahkota.

Test: fungsi murni pendukung (mis. faceRotation(value) → sudut akhir yang benar untuk 1–6,
lerp posisi tangga, konversi koordinat SVG → persen) diuji dengan node:test.
```
