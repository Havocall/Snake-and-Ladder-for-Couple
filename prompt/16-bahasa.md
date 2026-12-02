# 16 · Pilihan Bahasa: Indonesia & Inggris

```
Tambahkan pilihan bahasa Indonesia (id) dan Inggris (en) untuk SELURUH aplikasi:
antarmuka DAN isi kartu. Logika permainan (langkah, peak, tag, papan) tidak boleh berubah —
bahasa hanya mengubah teks yang ditampilkan.

## Infrastruktur — src/i18n.js
- STRINGS = { id: {...}, en: {...} } berisi semua teks UI (kunci datar, nilai string dengan
  variabel {nama}, atau array untuk daftar seperti nama langkah, nama tahap setup).
- LangProvider + useLang() → { lang, setLang, t }. t(key, vars) mengganti {var}; jika kunci
  hilang di 'en', pakai 'id' (tidak pernah tampil kosong).
- Bahasa awal: localStorage "utc-lang" (try/catch); jika belum ada, dari navigator.language
  (diawali "id" → id, selain itu en). Set <html lang> sesuai bahasa.
- Tombol pilihan bahasa "ID | EN" (segmented, aria-pressed) di header DAN di gerbang 21+.

## Isi kartu
- Kartu tulisan tangan: src/cards.en.js berisi terjemahan setiap kartu (kunci = teks Indonesia)
  dan label papan Inggris untuk kartu tantangan. Teks Indonesia tetap jadi kunci untuk
  mencegah pengulangan kartu, jadi ganti bahasa di tengah game aman.
- Generator: setiap aksi, cara, posisi, tempo, momen/sifat punya padanan Inggris dalam
  array PARALEL dengan urutan sama (tidak mengubah daftar Indonesia → keseimbangan tetap).
  Kartu hasil generator membawa text (id) DAN textEn, label DAN labelEn.
  Template Inggris:
  * dare     : "{Do}{ style} for {sec} seconds" — mis. "Kiss {p}'s neck slowly for 30 seconds"
  * snake    : "{p} may {get}{ style} for {sec} seconds (within your safe word)"
               atau "Take off 1 piece of clothing, then {do}{ style} for {sec} seconds"
  * ladder   : "Your reward: {p} will {get}{ style} for {sec} seconds"
  * together : "Together: {do dengan {p} → each other}{ style} for {sec} seconds"
  * truth    : "Tell us about your most {adj} {moment} with {p}." /
               "How do you feel when {p} gets to {get}?"
  * langkah 9–10: "Make love {position}, {tempo}, for {sec} seconds" dan variasinya.
  Cara (style) punya versi pelaku ("while looking into their eyes") dan versi penerima
  ("while looking into your eyes"), sama seperti versi Indonesia.
- Dadu Panas: isi dadu & kalimat versi Inggris paralel.
- Fungsi cardText(card, lang) dan cardLabel(card, lang) untuk menampilkan.
- Simpanan game menyimpan kedua bahasa; ganti bahasa setelah melanjutkan tetap bekerja.

## Test (node:test)
- Setiap kunci di STRINGS.id ada di STRINGS.en dan sebaliknya, tidak ada nilai kosong,
  variabel {x} di kedua bahasa sama.
- Setiap kartu tulisan tangan punya terjemahan Inggris; setiap kartu tantangan punya label
  Inggris ≤ 3 kata.
- Array Inggris generator & dadu panas sama panjang dengan versi Indonesia.
- 500 kartu Inggris per langkah × jenis: tanpa sisa "{" selain {p}, tanpa spasi ganda, huruf
  pertama kapital.
- Langkah, tag, dan durasi kartu identik antara id dan en (bahasa tidak memengaruhi balance).
```
