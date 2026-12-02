# 13 · Deploy ke Vercel

```
Bantu saya deploy proyek React + Vite statis ini ke Vercel:

1. Push proyek ke repo GitHub privat.
2. Di vercel.com → Add New Project → import repo. Framework preset: Vite
   (build: npm run build, output: dist). Tidak perlu environment variable.
3. Tambahkan vercel.json agar service worker selalu versi terbaru:
   { "headers": [ { "source": "/sw.js", "headers": [ { "key": "Cache-Control", "value": "no-cache" } ] } ] }
4. Deploy, buka URL, pastikan gerbang 21+ muncul, suara berbunyi setelah klik "Masuk",
   dan permainan berjalan. Uji offline: buka sekali, matikan internet, refresh — game harus
   tetap terbuka dan menawarkan "Lanjutkan permainan?".
5. Alternatif CLI: `npm i -g vercel`, `vercel`, `vercel --prod`.

Catatan: tanpa login, siapa pun yang tahu URL bisa membuka game. Jangan bagikan URL-nya
ke publik. Jika butuh pengaman, aktifkan Vercel Deployment Protection / Password Protection.
```
