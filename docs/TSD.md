# TSD — Technical Specification Document

## Template Landing Page Portofolio

## 1. Stack & Versi

| Layer | Teknologi | Catatan |
|---|---|---|
| Framework | Next.js 15+ (App Router, TypeScript) | `create-next-app@latest` |
| Styling | Tailwind CSS v4 | token via CSS variables di `globals.css` |
| UI primitives | shadcn/ui | `npx shadcn@latest init` → `components.json`, alias `@/*`, `cn()` |
| Komponen template | 21st.dev | install via `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>"` |
| Ikon | lucide-react | via shadcn |
| Dark mode | next-themes | `ThemeProvider` + `ThemeToggle` |
| Motion | `motion` (MIT) | scroll-reveal, entrance stagger; fallback CSS; hormati reduced-motion. **Tanpa GSAP** (lisensi komersial) |
| Font | Space Grotesk (display) + Inter (body) | via `next/font/google`, `display: swap` |

## 2. Struktur Folder

```
landing-page/
├── app/
│   ├── layout.tsx            # fonts, ThemeProvider, metadata
│   ├── page.tsx              # merangkai <Nav/> … <Footer/>
│   └── globals.css           # Tailwind v4 + token desain
├── components/
│   ├── ui/                   # primitif shadcn (button, card, badge, …)
│   ├── sections/
│   │   ├── nav.tsx
│   │   ├── hero.tsx
│   │   ├── marquee.tsx
│   │   ├── projects.tsx
│   │   ├── about.tsx
│   │   ├── testimonials.tsx
│   │   ├── pricing.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   └── placeholder-image.tsx # SVG netral bertanda "GANTI: Image"
├── config/
│   └── site.ts               # ⭐ satu-satunya sumber data (semua `GANTI`)
├── lib/
│   └── utils.ts              # cn() hasil shadcn
└── public/                   # og-image (opsional)
```

## 3. Design Token (globals.css, turunan DESIGN.md)

```css
@import "tailwindcss";
@custom-variant dark (&:is(.dark *));

:root {
  --background: #ffffff;        /* canvas */
  --parchment: #f5f5f7;         /* section terang kedua */
  --foreground: #1d1d1f;        /* ink */
  --muted: #7a7a7a;
  --primary: #0066cc;           /* accent terang (Action Blue) */
  --primary-dark: #2997ff;      /* accent gelap */
  --tile-dark-1: #272729;
  --tile-dark-2: #2a2a2c;
  --tile-dark-3: #252527;
  --border: #e0e0e0;
  --radius-pill: 9999px;
}
.dark {
  --background: #0a0a0b;
  --parchment: #121214;
  --foreground: #ffffff;
  --primary: #2997ff;
}
```

**Aturan desain** (dari DESIGN.md): tile full-bleed tanpa rounding, alternasi warna sebagai pemisah; satu-satunya shadow di bawah imagery (`rgba(0,0,0,.22) 3px 5px 30px`); headline 600 + negative tracking; body 17px/1.47; CTA pill; tekan `scale(0.95)`; tanpa gradient dekoratif.

## 4. Skema `config/site.ts` (type-safe, anotasi `GANTI`)

```ts
/** ⭐ SELURUH KONTEN TEMPLATE BERADA DI FILE INI.
 *  Cari kata "GANTI" (Ctrl+F) untuk menemukan semua yang harus
 *  diganti customer dengan data mereka sendiri. */
export const site = {
  name: "John Doe",        // GANTI: nama pemilik
  role: "Web Developer",   // GANTI: peran utama
  heroTagline: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  email: "email@example.com",  // GANTI: email kontak
  socials: [ { label: "GitHub", href: "#" }, { label: "LinkedIn", href: "#" } ], // GANTI
  stats: [ { value: "10+", label: "Proyek" } ], // GANTI
  skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Figma"], // GANTI
  projects: [
    { title: "Project Name 01", category: "Web App", description: "Lorem ipsum…",
      stack: ["Next.js", "Tailwind"], href: "#" }, // GANTI semua field
  ],
  about: { paragraphs: ["Lorem ipsum…"], tools: ["VS Code", "Figma"] }, // GANTI
  testimonials: [ { quote: "Lorem ipsum…", name: "Client A", role: "Founder", avatar: null } ], // GANTI
  pricing: [
    { name: "Basic", price: "Rp 1.500.000", features: ["Lorem ipsum"], cta: "Pilih Paket" }, // GANTI
    { name: "Pro", price: "Rp 3.000.000", featured: true, features: ["Lorem ipsum"], cta: "Pilih Paket" },
    { name: "Custom", price: "Hubungi Saya", features: ["Lorem ipsum"], cta: "Diskusi" },
  ],
} as const;
```

Aturan: komponen **tidak boleh** berisi teks hardcoded selain teks struktural (label ikon, aria). Semua data dari `config/site.ts`.

## 5. Konvensi Marker `GANTI`

- Bentuk: `// GANTI: penjelasan singkat` (TS) dan `{/* GANTI: … */}` (JSX).
- Ditempatkan tepat di atas item yang diganti; konsisten; bisa di-search.
- README berisi tabel "daftar semua `GANTI`" sebagai lampiran.

## 6. Integrasi 21st.dev

1. Cari komponen: `npx @21st-dev/cli search "<query>"` (mis. "testimonial carousel", "pricing table", "marquee", "bento grid").
2. Install: `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>"` — kode disalin ke `components/` + deps otomatis.
3. Setiap komponen 21st.dev **diadaptasi**: token mengikuti `globals.css` (bukan token milik komponen), teks dummy diganti lorem + marker `GANTI`, data diambil dari `config/site.ts`.
4. Hanya komponen tanpa lisensi membatasi komersial; verifikasi sebelum dipakai.

## 7. Animasi (motion)

- **Entrance**: stagger reveal per section via `motion` `whileInView` (IntersectionObserver internal), durasi 300–400ms.
- **Marquee**: loop CSS `@keyframes`, `will-change: transform`, jeda saat `prefers-reduced-motion`.
- **Hover**: 150–300ms, `transform: scale(0.95)` saat tekan (prinsip DESIGN.md).
- Semua animasi di-nonaktifkan saat `prefers-reduced-motion: reduce`.

## 8. Dark Mode

- `next-themes` provider di `layout.tsx` (attribute `class`, default `system`).
- Token di `globals.css` (blok `.dark`), tidak ada hardcode hex di komponen.
- `ThemeToggle` di nav (ikon sun/moon lucide + `aria-label`).

## 9. SEO

- `metadata` ekspor di `layout.tsx`: title/template, description, OG (gambar di `public/og.png`), `metadataBase`.
- Robots + sitemap via App Router (`app/sitemap.ts`, `app/robots.ts`).
- `lang="id"` default; placeholder lorem tetap.

## 10. Checklist Teknis (QA sebelum rilis)

- [ ] `npm run lint` & `tsc --noEmit` lolos.
- [ ] Tidak ada hex/hardcode di komponen (hanya token) — dicek via grep.
- [ ] Semua `GANTI` terdeteksi: `rg "GANTI" -n config components` (setiap field ada marker).
- [ ] Responsive 375–1440, dark/light, no horizontal scroll.
- [ ] Lighthouse ≥90 (Accessibility, Performance, SEO, Best Practices).
- [ ] `motion` nonaktif saat reduced-motion; focus ring terlihat; label form tersedia.
