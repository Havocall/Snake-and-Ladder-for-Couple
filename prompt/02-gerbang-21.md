# 02 · Gerbang 21+ (pengganti login)

```
Game ini tidak memakai login. Sebagai gantinya buat layar pembuka src/AgeGate.jsx:

- Kartu kaca di tengah layar, logo monogram SVG berdenyut halus, judul "Ular Tangga Cinta",
  subjudul "Permainan khusus pasangan dewasa (21+)".
- Checkbox wajib "Saya dan pasangan berusia 21 tahun ke atas".
- Tombol "Masuk" (nonaktif sampai checkbox dicentang). Klik tombol ini juga menjadi
  interaksi pertama yang membuka kunci audio (lihat prompt 08).
- Simpan konfirmasi di localStorage (key "utc-age-ok") supaya tidak ditanya tiap kali.
  Bungkus baca/tulis localStorage dengan try/catch; jika gagal, tampilkan gerbang lagi.
- App.jsx: tampilkan AgeGate jika belum konfirmasi, lalu Setup, lalu Game.
  Header berisi judul, tombol suara (prompt 08), dan tombol "Keluar" yang menghapus
  konfirmasi dan kembali ke gerbang.
- Ini bukan pengaman: siapa pun yang punya URL bisa masuk. Cantumkan sebagai komentar
  `shortcut:` di AgeGate.jsx.
```
