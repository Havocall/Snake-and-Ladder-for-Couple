# 06 · Kartu Tantangan (dek tulisan tangan)

```
Buat src/cards.js untuk game ular tangga pasangan dewasa (21+, sudah konfirmasi usia dan setuju).
Dek ini adalah kartu tulisan tangan berkualitas tinggi; prompt 07 menambah ribuan kartu
hasil generator. Bahasa Indonesia, lugas tapi tidak vulgar berlebihan, selalu konsensual.

Format kartu: { label?, text, sec?, strip?, tags: [..] }
- label = 1–3 kata untuk kotak papan. text = instruksi ({p} = pasangan, {me} = pemain).
- sec = durasi detik, strip = jumlah pakaian yang dilepas.
- tags = aktivitas yang terlibat: 'ciuman', 'buka-pakaian', 'sentuhan-kulit', 'suhu', 'ikat',
  'petting', 'tangan', 'oral', 'penetrasi'. Kartu tanpa tag aktivitas sensitif boleh tags [].

Struktur: DECKS[jenis][langkah 1..10] (lihat tabel langkah di prompt 03),
jenis = dare, snake, ladder, truth, together, win.
Minimal 6 kartu per jenis per langkah (together/win minimal 3).
Setiap kartu mencantumkan `step` dan isinya HARUS sesuai deskripsi langkah itu:
mis. kartu langkah 6 hanya petting di atas pakaian dalam, belum kulit langsung.

Arah tiap langkah mengikuti tabel 10 langkah di prompt 03. Langkah 6–7 (petting) wajib
punya kartu yang cukup banyak dan bervariasi, karena ini jembatan antara sentuhan dan oral.

Contoh langkah 6–7:
- dare "Petting" · Saling gesekkan tubuh tanpa penetrasi selama 90 dtk · tags [petting]
- dare "Tangan Nakal" · Manjakan area intim {p} dengan tanganmu · 120 dtk · tags [tangan]
- dare "Oral" · Manjakan {p} dengan oral seks, {p} yang mengatur tempo · 90 dtk · tags [oral]
- snake "Diam & Terima" · {p} memanjakanmu dengan tangan, kamu tidak boleh bergerak · 120 dtk · tags [tangan]
- ladder "Hadiah Oral" · {p} memanjakanmu dengan oral seks · 120 dtk · tags [oral]
- truth · Bagaimana cara {p} memakai tangan yang paling kamu suka? · tags [tangan]

Contoh langkah 8–10:
- dare "Misionaris" · Bercinta dalam posisi misionaris sambil saling menatap · 180 dtk · tags [penetrasi]
- dare "Woman on Top" · Bercinta dengan yang di atas memegang kendali tempo · 180 dtk · tags [penetrasi]
- dare "Doggy Style" · Bercinta dalam posisi doggy style · 120 dtk · tags [penetrasi]
- together "69" · Saling memanjakan dengan oral dalam posisi 69 · 120 dtk · tags [oral]
- snake "Ganti Posisi" · {p} memilih posisi bercinta berikutnya, kamu menurut · 180 dtk · tags [penetrasi]
- win · Pemenang memilih posisi favorit dan memimpin sampai selesai · tags [penetrasi]

Kartu langkah 6–10 menampilkan catatan kecil: "Berhenti kapan saja jika ada yang tidak nyaman."

Fungsi:
- fill(text, me, partner) mengganti {p} dan {me}.
- allowed(card, limits) → true jika semua tag kartu ada di limits (tag kosong selalu boleh).
- Test: jumlah minimal per jenis & tingkat, label ≤ 3 kata, semua tag termasuk daftar tag resmi.
```
