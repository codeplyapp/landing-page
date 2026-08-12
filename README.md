# Portofolio Landing Page — Next.js Template

Template landing page portofolio untuk developer/desainer, siap dijual atau dipakai sendiri. Dibangun dengan **Next.js 16** (App Router), **Tailwind CSS v4**, dan **shadcn/ui**, dengan sistem desain hybrid ala-Apple (photography-first, tile terang ↔ gelap, single accent blue, CTA pill, body 17px).

## Fitur

- 10 section siap pakai: navigasi, hero + showcase proyek, logo klien (grid/marquee), proyek (dengan filter kategori), tentang, testimoni, FAQ, pricing, kontak, footer.
- **Dark mode** (terang/gelap/sistem) via `next-themes`.
- Animasi *scroll-reveal* (`motion/react`) yang menghormati `prefers-reduced-motion`.
- **Number ticker** animasi untuk statistik hero.
- SEO: metadata, Open Graph (gambar otomatis dari `config/site.ts`), `sitemap.xml`, `robots.txt`.
- 100% responsif (mobile → desktop), font Space Grotesk (display) + Inter (body).

## Mulai

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Mengganti konten (WAJIB dibaca)

**Semua teks, tautan, gambar, dan data hidup di satu file: `config/site.ts`.** Anda tidak perlu menyentuh file di `components/` untuk mengganti konten.

1. Buka `config/site.ts`.
2. Tekan **Ctrl+F** dan cari kata **`GANTI`** — setiap nilai yang perlu Anda ganti sudah ditandai dengan komentar `/** GANTI: … */`.
3. Ganti nilainya satu per satu dengan data Anda sendiri.

### Gambar

- Tempatkan file gambar di folder `public/images/` (buat folder ini jika belum ada).
- Isi path-nya di `config/site.ts`, misalnya `/images/proyek-01.png`.
- Jika dikosongkan (`""`), akan tampil placeholder otomatis bertanda "GANTI".

### Form kontak

Form memakai **mailto** (membuka aplikasi email pembeli). Untuk form sungguhan (Formspree, Resend, dsb.), ubah `handleSubmit` di `components/sections/contact.tsx`.

## Mengganti desain (warna, font, radius)

- Semua **token desain** (warna light/dark, radius) ada di `app/globals.css` — blok `:root` dan `.dark`. Ubah di sana, bukan di komponen.
- Font display/body diatur di `app/layout.tsx`.
- Spesifikasi desain lengkap: `docs/DESIGN.md`; kebutuhan produk & teknis: `docs/PRD.md` & `docs/TSD.md`.

## Dark mode

- Toggle di kanan atas navigasi (`components/theme-toggle.tsx`).
- Default mengikuti sistem (`defaultTheme="system"` di `app/layout.tsx`). Ubah ke `"light"` atau `"dark"` untuk mode tetap.
- Tema gelap memakai token sendiri di blok `.dark` `app/globals.css` — jangan hardcode hex baru, tapi definisikan tokennya dulu.

## Daftar semua marker GANTI

Setiap konten yang harus diganti customer ditandai komentar `GANTI` di sumbernya. Cara paling cepat menemukannya:

```bash
rg "GANTI" config components
```

Rangkuman bagian penting di `config/site.ts`:

| Bagian | Kunci | Isi yang diganti |
|---|---|---|
| Identitas & nav | `name`, `role`, `siteUrl`, `navLinks`, `navCtaLabel` | nama, peran, domain, menu |
| Hero | `heroBadge`, `heroTagline`, `heroPrimaryCta*`, `heroSecondaryCta*`, `heroImage*`, `stats` | badge, tagline, CTA, gambar, statistik |
| Logo klien | `logoCloud` | daftar nama klien |
| Proyek | `projects`, `projectCategories` | data & filter proyek |
| Tentang | `about` | bio, tools, foto, CV |
| Testimoni | `testimonials` | quote, nama, avatar |
| Pricing | `pricing`, `featuredBadge` | paket, harga, fitur |
| FAQ | `faqs`, `sections.faq` | pertanyaan & jawaban |
| Kontak | `contact`, `sections.contact` | email, telepon, lokasi, teks |
| Sosial | `socials` | ikon & URL profil |
| Footer | `newsletter`, `copyrightNote`, `sections` | placeholder, tombol, catatan, copyright |
| SEO | metadata di `app/layout.tsx` + `site.siteUrl` | judul, deskripsi, domain |

## Deploy

Template ini 100% statis — bisa dideploy ke mana saja:

- **Vercel:** `vercel` (atau impor repo di vercel.com). Ganti `site.siteUrl` di `config/site.ts` dengan domain asli Anda agar `sitemap.xml` & metadata benar.
- **Netlify / Cloudflare Pages:** build command `npm run build`, output dir `.next`.

## FAQ

**Apakah perlu paham kode untuk mengganti konten?** Tidak. Semua konten di `config/site.ts` — cukup cari `GANTI` (Ctrl+F) dan ganti nilainya.

**Bagaimana menambahkan proyek baru?** Tambahkan satu objek ke array `projects` di `config/site.ts`, lalu masukkan kategorinya ke `projectCategories` agar muncul di filter.

**Bagaimana mengganti foto saya?** Letakkan file di `public/images/`, lalu isi path-nya (mis. `/images/foto-saya.png`) di field `image`/`avatar` yang bersangkutan di `config/site.ts`. Biarkan `""` untuk memakai placeholder bertanda "GANTI".

**Form kontak tidak mengirim?** Memang begitu — form memakai `mailto:` (membuka aplikasi email). Untuk form sungguhan (Formspree, Resend, dll.), ubah `handleSubmit` di `components/sections/contact.tsx`.

**Newsletter di footer tidak bekerja?** Sama seperti form kontak, ini form demo. Sambungkan ke service newsletter (Mailchimp, Buttondown, dll.) di `handleSubscribe` pada `components/sections/footer.tsx`.

**Bagaimana mengubah warna utama (blue)?** Ganti nilai `--primary` (dan `--primary-foreground`) di blok `:root` dan `.dark` pada `app/globals.css`.

**Kenapa animasi tidak jalan di perangkat saya?** Template menghormati `prefers-reduced-motion` — jika pengaturan sistem meminta pengurangan gerak, animasi otomatis dinonaktifkan.

## Verifikasi sebelum dijual/dipakai

```bash
npm run lint      # ESLint
npm run typecheck # TypeScript (tsc --noEmit)
npm run build     # Production build
```

## Struktur folder

```
app/                 routing, layout, metadata, OG image, halaman
config/site.ts       ⭐ satu-satunya sumber konten (cari "GANTI")
components/sections/ 10 section halaman
components/ui/       primitif shadcn/ui (+ number-ticker)
components/          pendukung: theme-toggle, motion-reveal, social-icon, placeholder-image
docs/                PRD, TSD, DESIGN (spesifikasi produk/teknis/desain)
```

## Lisensi

Template ini milik Anda setelah pembelian — bebas dimodifikasi untuk proyek klien. Tidak boleh dijual ulang sebagai template.
