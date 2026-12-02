# 14 · Popup Aturan Main

```
Agar layar permainan bersih, pindahkan semua penjelasan aturan dari panel ke popup.

Tombol:
- Tombol ikon bulat "Aturan" (ikon buku/tanda tanya SVG, aria-label "Aturan main") di header
  dan di panel game. Tersedia juga di layar setup.
- Buka otomatis SEKALI saat pertama kali main di perangkat ini
  (localStorage "utc-rules-seen", dibungkus try/catch).

Komponen src/RulesModal.jsx (props { open, onClose, level, limits, safeWord }):
- Modal elegan bergaya kartu tarot lebar, bisa di-scroll, judul Playfair "Aturan Main".
- Tab atau akordeon (satu terbuka sekaligus):
  1. Cara main — lempar dadu, angka 6 main lagi, pantul di 100, yang pertama sampai 100 menang.
  2. Kotak di papan — daftar ikon SVG + arti: tantangan, tangga (hadiah), ular (tantangan),
     jujur/berani, dadu panas, tabrakan (berdua).
  3. Langkah intensitas — tabel 10 langkah (angka romawi + nama). Langkah di atas batas level
     ditampilkan redup dengan keterangan "tidak aktif di level ini"; aktivitas yang tidak
     dicentang di batasan ditandai "dilewati sesuai batasan kalian".
     Jelaskan singkat: kartu tidak pernah melompat lebih dari satu langkah di atas yang sudah
     kalian lakukan.
  4. Kabur & lewati — langkah I–V: kabur = lepas 1 pakaian; pakaian habis = wajib.
     Langkah VI–X: selalu boleh dilewati tanpa hukuman.
  5. Kata aman & Jeda — tampilkan kata aman pasangan ini dengan jelas, dan arti tombol Jeda.
- Aksesibilitas: role="dialog", aria-modal, fokus terkunci di dalam modal, Esc menutup,
  fokus kembali ke tombol pembuka, klik latar menutup.
- Tanpa emoji (lihat prompt 12).
- Membuka popup TIDAK menjeda timer yang sedang berjalan kecuali pengguna menekan Jeda.
```
