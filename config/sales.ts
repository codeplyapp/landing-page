/* ============================================================================
 * 💰 KONTEN HALAMAN JUALAN (halaman /template)
 *
 * Halaman ini adalah halaman marketing untuk MENJUAL template ini, bukan
 * bagian dari template yang dijual. Saat membuat paket ZIP untuk pembeli,
 * folder app/template/ dan file config/sales.ts di-exclude (lihat
 * scripts/make-zip.ps1).
 *
 * Semua teks di bawah adalah materi jualan Anda — silakan ubah sesuai brand.
 * Cari "GANTI" (Ctrl+F) lalu isi dengan data Anda sendiri.
 * ========================================================================== */

export const sales = {
  /* --------------------------- IDENTITAS PRODUK --------------------------- */

  /** GANTI: nama produk template */
  productName: "Portofolio Landing Page",
  /** GANTI: singkatan / inisial untuk logo bulat di pojok atas */
  productMark: "PL",
  /** GANTI: URL produk di Lynk.id (buka lynk.id → buat produk → salin link) */
  buyUrl: "https://lynk.id/username",
  /** GANTI: URL demo live template (hasil deploy) */
  demoUrl: "https://example.com",

  /** GANTI: harga jual di Lynk.id (pastikan sama dengan harga di Lynk.id) */
  price: "Rp 149.000",
  /** GANTI: harga coret pembanding (opsional, isi dengan "" untuk menghilangkan) */
  compareAt: "Rp 299.000",

  /* --------------------------- HERO ---------------------------------------- */

  hero: {
    /** GANTI: label kecil di atas headline */
    eyebrow: "Template Landing Page Portofolio",
    /** GANTI: headline utama */
    title: "Portofolio profesional, siap pakai dalam satu template",
    /** GANTI: paragraf tagline */
    tagline:
      "Template Next.js ala-Apple: fotografi-first, tile terang-gelap, aksen biru tunggal, dan motion halus. Ganti konten dari satu file config — tanpa menyentuh komponen.",
    /** GANTI: label tombol utama (beli) */
    primaryCta: "Beli via Lynk.id",
    /** GANTI: label tombol sekunder (demo) */
    secondaryCta: "Lihat Demo",
  },

  /* --------------------------- STATISTIK ----------------------------------- */

  /** GANTI: statistik singkat produk */
  stats: [
    { value: "10+", label: "Section siap pakai" },
    { value: "2", label: "Mode terang & gelap" },
    { value: "1", label: "File config semua konten" },
  ],

  /* --------------------------- FITUR --------------------------------------- */

  /** GANTI: judul bagian fitur */
  featuresHeading: "Semua yang Anda butuhkan, tanpa bloat",
  /** GANTI: deskripsi bagian fitur */
  featuresDescription:
    "Dirancang bukan untuk terlihat 'template-an' — tapi untuk langsung diisi dan dipakai.",

  /** GANTI: daftar fitur (icon dipilih dari: palette | moon | zap | layers | file | smartphone | rocket | shield | gauge) */
  features: [
    {
      icon: "palette",
      title: "Desain ala-Apple",
      description:
        "Photography-first, tile terang-gelap sebagai pemisah, dan aksen biru tunggal. Bukan sekadar template bootstrap.",
    },
    {
      icon: "moon",
      title: "Dark mode otomatis",
      description:
        "Dua tema lengkap via CSS token. Ikuti preferensi perangkat pengunjung, tanpa plugin tambahan.",
    },
    {
      icon: "file",
      title: "Satu file config",
      description:
        "Semua teks, gambar, dan tautan di config/site.ts. Cari 'GANTI', isi nilainya — selesai.",
    },
    {
      icon: "layers",
      title: "10+ section siap pakai",
      description:
        "Hero, proyek, testimoni, pricing, FAQ, kontak, footer newsletter — lengkap dari atas ke bawah.",
    },
    {
      icon: "zap",
      title: "Ringan & SEO-friendly",
      description:
        "Server components, font self-hosted, dan metadata otomatis. Nilai SEO 100 di Lighthouse.",
    },
    {
      icon: "smartphone",
      title: "Responsif penuh",
      description:
        "Mobile-first, dari 320px hingga layar lebar. Navigasi rapi di semua ukuran.",
    },
  ],

  /* --------------------------- DAFTAR SECTION ------------------------------ */

  /** GANTI: daftar section yang ada di template (nama & deskripsi singkat) */
  sections: [
    { name: "Navigasi", description: "Menu animasi + CTA pill, sticky dan responsif." },
    { name: "Hero", description: "Headline besar, badge status, tombol CTA, dan showcase window." },
    { name: "Logo Cloud", description: "Grid atau marquee nama klien untuk social proof." },
    { name: "Proyek", description: "Grid karya dengan filter kategori dan stack teknologi." },
    { name: "Tentang", description: "Cerita singkat, daftar tools, dan tombol unduh CV." },
    { name: "Testimoni", description: "Kutipan klien dengan avatar." },
    { name: "FAQ", description: "Akordeon pertanyaan + kartu dukungan." },
    { name: "Pricing", description: "Tiga paket layanan dengan paket unggulan." },
    { name: "Kontak", description: "Form mailto, sosial media, dan info lokasi." },
    { name: "Footer", description: "Newsletter pill, tautan navigasi, dan sosial media." },
  ],

  /* --------------------------- HARGA --------------------------------------- */

  pricing: {
    /** GANTI: heading bagian harga */
    heading: "Harga sekali bayar, pakai selamanya",
    /** GANTI: deskripsi bagian harga */
    description:
      "Bayar sekali via Lynk.id, file langsung dikirim otomatis. Tidak ada biaya langganan.",
    /** GANTI: daftar yang didapat pembeli */
    includes: [
      "Kode sumber lengkap (Next.js + TypeScript + Tailwind)",
      "Dark mode otomatis (terang & gelap)",
      "Semua konten di satu file config dengan penanda GANTI",
      "Panduan deploy ke Vercel / Netlify / Cloudflare Pages",
      "Lisensi pribadi untuk 1 website",
    ],
    /** GANTI: catatan kecil di bawah tombol beli */
    note: "Butuh lisensi untuk website lain? Tulis pesan saat checkout.",
  },

  /* --------------------------- FAQ ----------------------------------------- */

  /** GANTI: daftar pertanyaan pembeli */
  faqs: [
    {
      question: "Apa saja yang saya dapatkan setelah membeli?",
      answer:
        "File kode sumber lengkap (ZIP), panduan README, dan cara mengubah semua konten. File dikirim otomatis oleh Lynk.id setelah pembayaran.",
    },
    {
      question: "Apakah saya perlu tahu coding untuk memakainya?",
      answer:
        "Tidak. Semua teks, gambar, dan tautan diatur dari satu file config. Cukup cari kata 'GANTI' dan isi nilainya. Cara teknis deploy dijelaskan di README.",
    },
    {
      question: "Framework apa yang dipakai?",
      answer:
        "Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui. Struktur rapi, mudah dikembangkan, dan deploy gratis di Vercel / Netlify / Cloudflare Pages.",
    },
    {
      question: "Apakah bisa untuk banyak website?",
      answer:
        "Lisensi standar mencakup 1 website. Butuh lebih, beri tahu saya saat checkout untuk menyesuaikan harga.",
    },
    {
      question: "Apakah ada support jika ada masalah?",
      answer:
        "Ya. Ada masa konsultasi singkat setelah pembelian — hubungi saya via Lynk.id atau kontak yang tersedia.",
    },
  ],

  /* --------------------------- FOOTER -------------------------------------- */

  footer: {
    /** GANTI: catatan hak cipta halaman jualan */
    copyright: "Hak cipta dilindungi. Template berisi placeholder — silakan isi dengan konten Anda.",
    /** GANTI: label tombol beli di footer */
    cta: "Beli Sekarang",
  },
};
