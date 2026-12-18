# Harfia Machinery — Astro

Website perusahaan PT Harfia Construction Machinery. Migrasi dari versi Sites/Vinext ke Astro dengan React, mempertahankan konten, komponen, desain, dan aset versi sumber. Branch `astro-migration` dibuat terpisah dari `main` untuk peninjauan sebelum deploy.

## Pengembangan dan build

Prasyarat: Node.js >= 22.23.4 dan pnpm 11.25.0 (versi package manager ditetapkan di `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
pnpm test:build
pnpm preview
```

`dev` dan `build` otomatis memulihkan video X50 asli dari enam potongan Git yang diverifikasi dengan checksum. Video hasil pemulihan tidak perlu dikomit. `test:build` mengecek enam halaman utama, redirect lama, tautan dan aset lokal, serta kesamaan byte seluruh aset publik dengan hasil build.

## Struktur

- `src/pages/` — halaman HTML statis: beranda, produk, suku cadang, servis, sustainability, human capital.
- `src/layouts/HarfiaPage.astro` — metadata, bahasa Indonesia, dan stylesheet bersama.
- `src/components/HarfiaApp.tsx` — React island yang menghidupkan interaksi dan mengoordinasikan audio.
- `app/` — konten, desain, data produk, komponen katalog, video, dan formulir asli.
- `public/` — aset lokal, termasuk foto, jingle, font, dan media inspeksi X50.
- `source-assets/` — bagian video inspeksi X50 untuk pemulihan berkas asli.

Rute lama `/pengadaan` dialihkan ke `/produk`; tautan dan query seperti `/produk?x50=putar` dipertahankan. Jingle berupaya mulai otomatis di beranda sesuai kebijakan browser dan dijeda saat video diputar. Browser yang memblokir autoplay tetap dapat memakai tombol putar.

## Persiapan hosting VPS (belum dideploy)

`pnpm build` menghasilkan situs statis lengkap dalam `dist/`. Arahkan document root Nginx ke **isi** direktori tersebut, dengan rute direktori `index.html` dan 404 untuk path yang tidak ditemukan (misalnya `try_files $uri $uri/ =404;`). Pastikan `/pengadaan` dialihkan ke `/produk` dan server mengirim MIME type yang tepat untuk media, font, JS serta CSS. Aktifkan HTTPS dan uji seluruh alur di staging sebelum pengalihan domain.

Tidak diperlukan proses Node.js yang berjalan terus-menerus untuk menyajikan website ini. Deployment, DNS, SSL, dan GitHub Actions deployment belum dikonfigurasi pada tahap migrasi ini. Versi Sites dan branch `main` tetap utuh.

**Batasan:** website saat ini tidak memiliki backend CRM, autentikasi pelanggan/karyawan, database ticketing, atau pembayaran. Formulir servis, penawaran, dan keranjang menyediakan alur konsultasi melalui WhatsApp; Shopee, INAPROC, dan YouTube merupakan tautan atau embed eksternal. Integrasi server, keamanan data, dan akun harus dibangun serta diuji terpisah sebelum digunakan untuk transaksi atau data pelanggan yang nyata.
