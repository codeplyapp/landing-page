# PRD — Template Landing Page Portofolio

## 1. Ringkasan Produk

Template landing page portofolio **siap jual** berbasis Next.js + shadcn/ui. Dibeli oleh developer/desainer Indonesia, lalu mereka mengganti konten placeholder dengan data pribadi. Semua konten yang perlu diganti ditandai komentar `GANTI` agar mudah di-search (`Ctrl+F "GANTI"`). Tidak ada data asli — seluruhnya lorem ipsum dan nilai dummy.

## 2. Tujuan & Target Pembeli

| Item | Keterangan |
|---|---|
| Tujuan produk | Menjual template portofolio berkualitas desain premium |
| Target pembeli | Web developer / designer / freelancer Indonesia (dasar–menengah) |
| Kebutuhan pembeli | Tampil profesional cepat tanpa mulai dari nol |
| Nilai jual | Desain distinctive (hybrid ala-Apple), dark mode, 1-file config, dokumentasi Bahasa Indonesia |

## 3. Keputusan & Asumsi (dari sesi perencanaan)

1. **Konten**: 100% placeholder statis — lorem ipsum + nilai dummy jelas (`John Doe`, `email@example.com`, `Rp 1.000.000`).
2. **Marker kustomisasi**: komentar `GANTI:` di atas tiap field/JSX yang harus diganti customer.
3. **Stack**: Next.js (App Router, TypeScript) + Tailwind CSS v4 + shadcn/ui + komponen 21st.dev.
4. **Desain**: Hybrid — prinsip dari `docs/DESIGN.md` (photography-first, tile terang↔gelap, single accent blue, headline 600 tight tracking, body 17px, CTA pill) + sentuhan baru (Space Grotesk/Inter, motion scroll-reveal, marquee tech stack, filter proyek).
5. **Dark mode**: didukung penuh + toggle (fitur jualan).
6. **Bahasa antarmuka template**: placeholder lorem (universal). **Bahasa dokumentasi**: Indonesia.
7. **Placeholder gambar**: SVG netral dari komponen `PlaceholderImage` (tanpa file PNG) — ringan, jelas bukan konten asli.
8. **Lisensi**: hanya memakai komponen 21st.dev (kode disalin ke repo, dimiliki penuh) dan library MIT (motion, next-themes, lucide). Menghindari GSAP karena lisensi komersial.

## 4. Persyaratan Fungsional (9 Section)

| # | Section | Perilaku | Konten placeholder | Marker `GANTI` |
|---|---|---|---|---|
| 1 | Nav | Sticky, logo/nama kiri, anchor link kanan, toggle dark mode, CTA, hamburger di mobile | `John Doe`, link `#`, CTA "Hubungi Saya" | nama, link, label |
| 2 | Hero | Nama besar, role, tagline, 2 CTA, social links, stats row | `John Doe`, `Web Developer`, paragraf lorem, `#`, statistik dummy | semua field teks + link |
| 3 | Marquee | Strip tech stack berjalan (loop CSS) | `React`, `Next.js`, `TypeScript`, `Tailwind`, `Node.js`, `Figma` | daftar item |
| 4 | Proyek | Grid + filter kategori (Web App / Landing / Dashboard / E-commerce), kartu: screenshot, role, stack, link | `Project Name 01`, kategori, deskripsi lorem, stack dummy, `href: "#"` | seluruh data proyek |
| 5 | Tentang | Foto + bio + daftar tools | Avatar placeholder, 2–3 paragraf lorem, tools dummy | foto, bio, tools |
| 6 | Testimoni | Grid/carousel quote + avatar | 3–6 kartu: lorem + `Client A`, avatar placeholder | nama, quote, foto |
| 7 | Pricing | 3 kartu paket (Basic / Pro / Custom), CTA per paket | Harga `Rp 1.500.000` dst., fitur lorem | nama paket, harga, fitur, CTA |
| 8 | Kontak | Ajakan besar + form (nama, email, pesan) → mailto/link | Placeholder form, email `email@example.com`, socials `#` | email, socials, teks |
| 9 | Footer | Kolom link, copyright tahun otomatis | Link dummy `#` | link kolom, nama |

## 5. Persyaratan Non-Fungsional

- **Responsive**: 375 / 768 / 1024 / 1440px, tanpa horizontal scroll.
- **Aksesibilitas**: kontras ≥4.5:1, focus ring terlihat, navigasi keyboard penuh, label form, `aria` pada ikon, hormati `prefers-reduced-motion`.
- **Performa**: gambar lazy-load, CLS rendah, bundle ringan, font `display: swap`.
- **SEO**: metadata lengkap (title, description, OG image), robots/sitemap.
- **Dark mode**: konsisten, kontras terjaga di mode gelap.

## 6. Batasan (Out of Scope v1)

- Form kontak tanpa backend (mailto / placeholder; integrasi Formspree dll. di dokumentasi lanjutan).
- Tidak ada CMS/admin; kustomisasi via `config/site.ts`.
- Tanpa halaman case-study individual (hanya grid + link).
- Tanpa multi-bahasa toggle (konten placeholder).

## 7. Kriteria Penerimaan (Definition of Done sebelum dijual)

- [ ] Semua 9 section tampil benar di terang & gelap, semua breakpoint.
- [ ] Semua konten diganti placeholder; setiap item penggantian ditandai `GANTI`.
- [ ] Mengganti `config/site.ts` cukup untuk mengubah seluruh konten (tanpa edit komponen).
- [ ] Lint + typecheck lolos, tidak ada error konsol.
- [ ] Audit aksesibilitas & performa lolos (Lighthouse ≥90).
- [ ] README.md (Bahasa Indonesia) lengkap: panduan ganti konten, gambar, warna, dark mode, deploy Vercel, FAQ.
- [ ] Demo deploy Vercel berfungsi (opsional).

## 8. Roadmap Eksekusi

1. Scaffold Next.js + Tailwind v4 → init shadcn/ui
2. Token desain di `globals.css` (turunan DESIGN.md + hybrid)
3. `config/site.ts` berisi seluruh placeholder + anotasi `GANTI`
4. Build section: nav → hero → marquee → proyek → tentang → testimoni → pricing → kontak → footer
5. Install/adaptasi komponen 21st.dev (testimoni, pricing, marquee, bento)
6. Dark mode + animasi + responsive pass
7. Audit kualitas + tulis README
8. Verifikasi DoD (tabel §7)
