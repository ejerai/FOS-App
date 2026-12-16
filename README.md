# FOS Landing Page (Vite + TypeScript)

Landing page FOS: kompres dan konversi gambar, PDF, Word, Excel, dan video dari menu melingkar Alt + klik di Windows.

## Menjalankan
```bash
npm install
npm run dev        # development: http://localhost:5173
npm run build      # cek tipe (tsc) + build produksi ke dist/
npm run preview    # lihat hasil build: http://localhost:4173
```
Hasil build (`dist/`) adalah situs statis; unggah ke hosting apa pun (Netlify, Vercel, GitHub Pages, dll.).
Catatan: `dist/index.html` memakai ES module, jadi buka lewat server (`npm run preview`), bukan klik dua kali.

## Struktur proyek
```
fos-landing/
├─ index.html                 Titik masuk HTML (kosong; isi dirender dari TypeScript)
├─ public/                    Aset statis (favicon, ikon PWA, manifest, demo/)
│  └─ demo/                   TARUH demo.mp4 dan demo-poster.jpg di sini
└─ src/
   ├─ main.ts                 Titik masuk: impor font + CSS, jalankan aplikasi
   ├─ app.ts                  Merakit semua bagian halaman dan memasang perilakunya
   ├─ config/site.ts          Pengaturan: tautan unduh, tautan legal, path video, tahun
   ├─ types/index.ts          Tipe data bersama
   ├─ data/                   Konten terpisah dari tampilan (fitur, FAQ, format, langkah, persona)
   ├─ lib/                    Utilitas: html (template), dom, motion (hitung angka, format ukuran)
   ├─ ui/                     Primitif UI: button, icons (sprite SVG + helper ikon)
   ├─ components/
   │  ├─ sections/            Satu file per bagian: loader, nav, hero, explorer, marquee, features,
   │  │                       demo-video, info (langkah + persona), formats, faq, footer, reveal
   │  └─ features/            visuals.ts (mini UI tiap kartu) dan demos.ts (animasi saat hover)
   └─ styles/                 tokens, base, ui, loader, nav, hero, explorer, sections, features, footer
```

## Yang perlu kamu ganti
1. **Tautan unduh**: `src/config/site.ts` -> `downloadUrl` (mis. `/download/FOS-Setup.exe`).
2. **Video demo**: taruh `public/demo/demo.mp4` (dan `demo-poster.jpg`). Placeholder hilang otomatis.
3. **Jawaban FAQ**: `src/data/faq.ts` (tentang keamanan data, versi Windows, harga; sesuaikan dengan fakta FOS).
4. **Tautan footer**: `src/components/sections/footer.ts` (Dokumentasi, GitHub, X masih `#`).
5. **Angka contoh** (mis. 4,2 MB -> 780 KB) di `src/components/features/visuals.ts` dan `explorer.ts` hanyalah ilustrasi.

## Cara kerja singkat
- **Loader**: hanya animasi logo; setelah selesai, logo meluncur ke navigasi (Web Animations API),
  latar memudar, lalu konten masuk bertahap. Lewati dengan `?noloader`. Hormati `prefers-reduced-motion`.
- **Tombol unduh di header**: tersembunyi di atas, langsung naik dari bawah begitu pengguna mulai scroll.
- **Hover**: setiap elemen punya transisi sendiri; saat satu elemen di-hover, elemen sejenis lainnya meredup
  (`:has()`). Kartu fitur memutar demo sesuai fiturnya; di layar sentuh demo diputar saat kartu terlihat.
- **Mockup hero**: File Explorer Windows 11 (kanvas 1024x620 yang diskalakan), loop 9 detik.
- **Font**: Plus Jakarta Sans (variabel) + Instrument Serif, di-bundle lewat `@fontsource` (tanpa CDN).
  Di perangkat Apple, teks isi memakai SF Pro; logo teks FOS selalu memakai Plus Jakarta Sans.
