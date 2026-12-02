# 11 · Dadu, Giliran, Kartu, dan Taruhan Pakaian

```
Buat src/Game.jsx, props { setup, onExit }, yang menyatukan generateBoard (prompt 03),
Board, lapisan animasi (prompt 13), pickCard/dealBoard (prompt 07), Dadu Panas, Timer, dan sound.

State: board (generateBoard(setup.boardCode)), boardDares, players (pos 1, clothes),
turn, busy, card queue, bonus, level, used (Set), peak (langkah tertinggi yang sudah
diselesaikan pasangan, mulai 0).

Alur lempar dadu:
1. Abaikan jika busy, kartu terbuka, atau jeda.
2. Animasi dadu 3D (prompt 13) → angka final.
3. Pion melompat kotak demi kotak (await animasi tiap lompatan).
4. Ular → animasi meluncur mengikuti badan ular. Tangga → animasi memanjat. Await selesai.
5. Banner langkah muncul singkat jika pemain masuk langkah baru ("VI · Petting Ringan").
6. Kartu sesuai event. Langkah kartu = pickStep(allowedStep(kotak, level, peak)), limits setup:
   (Ular memakai kotak kepala, tangga memakai kotak puncak — keduanya tetap dibatasi peak + 1.)
   - dare      → boardDares[kotak]. Jika langkah kartu papan > allowed, ganti dengan kartu
                 langkah allowed dan tampilkan catatan "Pemanasan dulu ya, kartu disesuaikan".
   - truthdare → pilih "Jujur" (truth) atau "Berani" (dare langkah allowed, tanpa +1).
   - hotdice   → Dadu Panas (langkah allowed).
   - snake / ladder → pickCard di langkah tersebut.
   - Tabrakan → kartu together dulu.
7. Mencapai 100 → kartu menang + animasi kemenangan.
8. Angka 6 = main sekali lagi.

Peak:
- Setelah "Selesai ✓", peak = max(peak, langkah kartu). Kabur/Lewati tidak mengubah peak.
- "Turunkan Level" di layar jeda juga menurunkan peak ke MAX_STEP level baru bila lebih tinggi.

Kartu (modal, animasi flip):
- Judul per jenis, badge langkah ("Petting · 7/10"), ikon SVG.
- Kartu bertag oral/tangan/petting/penetrasi menampilkan catatan
  "Berhenti kapan saja jika ada yang tidak nyaman."
- Kartu dengan `sec` menampilkan Timer; "Selesai ✓" aktif setelah timer habis.
- `strip` mengurangi pakaian (together: keduanya).

Taruhan pakaian:
- "Kabur (lepas 1 pakaian)" di dare, snake, truth, hotdice. Pakaian 0 → "Pakaian habis —
  tantangan ini wajib" — KECUALI kartu langkah 6–10: tombol "Lewati" selalu tersedia tanpa
  hukuman, karena aktivitas seksual tidak boleh dipaksa oleh aturan game.
- Kabur menghanguskan bonus angka 6. Ladder & together tidak bisa dikaburi.

Simpan otomatis (prompt 15):
- Setelah hasil lemparan dihitung (SEBELUM animasi) dan setelah setiap kartu ditutup,
  panggil saveGame(state). Refresh di tengah animasi tidak membuat lemparan bisa diulang.

Kemenangan:
- "Main Lagi (papan sama)", "Papan Baru" (kode baru), "Ganti Pemain".

Panel (bersih, tanpa legenda panjang):
- Dua kartu pemain (pion berwarna, nama, kotak, pakaian dengan ikon SVG).
- Tombol ikon "Aturan" membuka popup aturan main (prompt 14); legenda dihapus dari panel.
- Langkah saat ini (dan peak) + level, kode papan (bisa disalin), kata aman, tombol Stop
  (Lanjut / Turunkan Level / Akhiri), Ulang, Ganti Pemain.
```
