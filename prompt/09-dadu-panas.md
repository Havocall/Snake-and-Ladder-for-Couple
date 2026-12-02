# 07 · Dadu Panas

```
Tambahkan fitur "Dadu Panas" yang dipicu kotak HOT_DICE.

- Buat src/hotDice.js berisi tiga dadu, masing-masing 6 sisi, per level (0–3):
  * AKSI
    - manis: cium, peluk, belai, bisiki, tiup, pijat
    - hangat: cium, jilat, gigit lembut, tiup, pijat, belai dengan ujung jari
    - panas: jilat, gigit, hisap lembut, cium basah, belai dengan ujung jari, gesekkan bibir
    - liar: jilat, hisap, gigit, mainkan jari di, gesekkan tubuh ke, pilihan bebas
  * BAGIAN TUBUH
    - manis: pipi, kening, tangan, bahu, rambut, hidung
    - hangat: leher, telinga, bibir, punggung, paha, perut
    - panas: leher, dada, paha dalam, perut bawah, punggung bawah, pinggul
    - liar: dada, puting, paha dalam, area intim, bokong, bebas pilih
  * DURASI: 15, 30, 45, 60, 90, 120 detik
- rollHotDice(tier, limits) → { action, part, sec, text: "<Aksi> <bagian> {p} selama <n> detik" }.
  Isi dadu per langkah: 1–3 isi manis, 4–5 isi hangat, 6–7 isi panas, 8–10 isi liar. Buang sisi yang
  bertentangan dengan limits (mis. "area intim" jika sentuhan-kulit tidak dicentang).
- UI di dalam kartu: tiga dadu berlabel teks berputar bersamaan (dengan sound.hotDice()) (±1 detik, berhenti satu
  per satu dengan jeda 250ms), lalu hasilnya jadi kartu bertimer (prompt 10).
- Pemain boleh "Lempar Ulang" sekali per kotak.
- Test: hasil selalu dari daftar level yang benar dan sec termasuk daftar durasi.
```
