# 🛒 Materi Jualan — Portofolio Landing Page Template

Dokumen ini milik **penjual** (Anda) — **tidak** termasuk dalam paket ZIP yang dijual.
Gunakan copy di bawah ini untuk listing produk di Lynk.id.

---

## 1. Data produk (untuk dibuat di Lynk.id)

| Field | Isi |
| --- | --- |
| **Nama produk** | Template Landing Page Portofolio (Next.js) |
| **Kategori** | Digital / Template Website |
| **Harga** | Rp 149.000 *(sesuaikan dengan `config/sales.ts`)* |
| **Tipe pengiriman** | File digital — upload ZIP `dist/portofolio-landing-page-*.zip` |
| **Link produk** | `https://lynk.id/username` *(ganti di `config/sales.ts` → `buyUrl`)* |

---

## 2. Deskripsi singkat (untuk kartu produk / bio)

> Template landing page portofolio ala-Apple: cepat, elegan, dark mode otomatis,
> dan semua konten diatur dari SATU file config. Ganti teks, foto, dan tautan
> tanpa perlu paham coding. Siap pakai, hasil langsung terlihat premium.

---

## 3. Deskripsi panjang (untuk halaman produk)

Template landing page portofolio berbasis **Next.js + TypeScript + Tailwind CSS + shadcn/ui**, dirancang dengan prinsip desain ala-Apple (photography-first, tile terang-gelap sebagai pemisah, aksen biru tunggal, tipografi Space Grotesk + Inter). Bukan template generik — hasil akhirnya terlihat seperti website studio/agensi profesional.

**Mengapa memilih template ini?**
- Semua konten (teks, gambar, tautan, harga) diatur dari **satu file config** (`config/site.ts`). Cari kata "GANTI", isi nilainya, selesai — tanpa menyentuh kode komponen.
- **Dark mode otomatis** dua tema lengkap, mengikuti preferensi perangkat pengunjung.
- **10+ section siap pakai**: hero, logo cloud, proyek (dengan filter), tentang, testimoni, FAQ, pricing, kontak, footer newsletter, dan navigasi animasi.
- **Ringan & cepat**: server components, font self-hosted (tanpa request eksternal), motion halus (motion/react — lisensi MIT, bebas komersial).
- **SEO-friendly**: metadata otomatis, `sitemap.xml` + `robots.txt`, dan gambar Open Graph otomatis.
- **Responsif penuh**: mobile-first dari 320px, navigasi rapi di semua ukuran layar.

**Apa yang Anda dapatkan:**
- Kode sumber lengkap (ZIP) — Next.js 16 + TypeScript + Tailwind v4 + shadcn/ui
- Panduan README langkah demi langkah (jalankan lokal → ganti konten → deploy)
- Petunjuk deploy gratis: **Vercel / Netlify / Cloudflare Pages**
- Lisensi pribadi untuk 1 website

**Contoh hasil demo:** *(ganti dengan URL demo live Anda)*
`https://example.com`

---

## 4. Poin jual singkat (untuk bio Instagram / postingan)

- Landing page portofolio premium ala-Apple ⚡
- Ganti semua konten dari 1 file config — tanpa coding 💻
- Dark mode otomatis 🌙
- 10+ section siap pakai, responsive 📱
- SEO-friendly + cepat 🚀
- Dapatkan di Lynk.id 👉 link

---

## 5. FAQ pembeli (bisa disalin ke kolom deskripsi)

**Apakah saya perlu bisa coding?**
Tidak. Semua konten diatur dari satu file config. README menjelaskan cara menggantinya.

**Framework apa yang dipakai?**
Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui.

**File dikirim bagaimana?**
Otomatis oleh Lynk.id setelah pembayaran (file ZIP).

**Bisakah dipakai untuk banyak website?**
Lisensi standar = 1 website. Untuk kebutuhan lain, tulis pesan saat checkout.

---

## 6. Checklist sebelum upload ke Lynk.id

- [ ] Isi semua nilai `// GANTI` di `config/site.ts` *(tetap placeholder? biarkan — pembeli yang mengisi)*
- [ ] Deploy demo live (Vercel/Netlify) dan isi `demoUrl` di `config/sales.ts`
- [ ] Ganti `buyUrl` di `config/sales.ts` dengan link produk Lynk.id Anda
- [ ] Buat screenshot halaman demo untuk foto produk di Lynk.id
- [ ] Jalankan `npm run build` lalu `scripts/make-zip.ps1` untuk membuat paket ZIP
- [ ] Deploy website Anda (termasuk halaman `/template`) agar bisa ditunjukkan sebagai demo
- [ ] Upload ZIP ke produk Lynk.id

---

## 7. Cara membuat paket ZIP (siap upload)

```powershell
npm run build                 # pastikan build sukses
.\scripts\make-zip.ps1        # hasil: dist/portofolio-landing-page-<versi>.zip
```

ZIP otomatis **membuang**: `.git`, `node_modules`, `.next`, `.agents`, `AGENTS.md`,
`CLAUDE.md`, `SALES.md`, halaman jualan (`app/template/`), `config/sales.ts`, dan `scripts/`.
Pembeli hanya menerima template yang bersih.
