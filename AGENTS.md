<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — panduan repo

Proyek: **template landing page portofolio yang dijual** (Next.js 16 App Router + Tailwind v4 + shadcn/ui). Bukan repo git — tidak ada remote.

## Sumber keputusan
- `docs/PRD.md` = kebutuhan produk; `docs/TSD.md` = spesifikasi teknis. Ikuti saat membangun.
- `docs/DESIGN.md` = sistem desain hybrid ala-Apple (photography-first, tile terang↔gelap sebagai pemisah, single accent blue, CTA pill, headline 600 + tight tracking, body 17px). Hormati saat mengubah UI.

## Aturan konten (sifat produk)
- Produk adalah template yang dijual → **semua konten wajib placeholder statis**: lorem ipsum + nilai dummy jelas. Dilarang memakai data asli/nyata.
- Setiap item yang harus diganti customer diberi marker `// GANTI:` (TS) atau `{/* GANTI: … */}` (JSX), konsisten dan bisa di-search (`Ctrl+F "GANTI"`).
- Semua konten editable hidup di `config/site.ts` (satu-satunya sumber data). Komponen dilarang hardcode teks konten — hanya teks struktural (label ikon, `aria-label`, label form) yang boleh.

## Stack & konvensi
- Next.js 16 (Turbopack default; `next lint` sudah dihapus → `npm run lint` memanggil ESLint langsung). Request APIs (`params`, `searchParams`, `cookies`) hanya async.
- shadcn/ui gaya `radix-nova` (`components.json`); primitif di `components/ui/`.
- Motion: pakai `motion/react` (MIT). **Dilarang GSAP** — lisensi komersial.
- Dark mode via `next-themes`; font Inter (body) + Space Grotesk (display) via `next/font/google`.
- Token desain di `app/globals.css` (CSS variables, blok `:root` + `.dark`). Dilarang hardcode hex di komponen — wajib pakai token (`bg-primary`, `bg-parchment`, `text-muted-foreground`, dll).
- `lucide-react` v1 sudah menghapus ikon brand (Github/Linkedin dll) → pakai `components/social-icon.tsx` (SVG inline).
- Font body 17px via `html { font-size: 17px }` — jangan ubah tanpa alasan (prinsip DESIGN.md).

## Verifikasi
- `npm run lint` → `npm run typecheck` (`tsc --noEmit`) → `npm run build`.
- Cek kelengkapan marker: grep `GANTI` di `config/` + `components/`.
- Riset desain: `python "D:\CODEPLY\APP\landing-page\.agents\skills\ui-ux-pro-max\scripts\search.py" "<query>" --design-system`.

## Environment
- Windows / PowerShell 5.1; panggil Python dengan `python`.
- `npx create-next-app` menolak folder berisi `AGENTS.md`/`.agents` — pindahkan dulu bila perlu.
- Skill proyek: `frontend-design` (arah desain) dan `ui-ux-pro-max` (database rekomendasi UI).
