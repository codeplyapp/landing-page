/* ============================================================================
 * ⭐ SELURUH KONTEN TEMPLATE BERADA DI FILE INI ⭐
 *
 * Cara termudah mengganti konten:
 *   Cari kata "GANTI" (Ctrl+F) lalu ganti nilainya dengan data Anda sendiri.
 *
 * Semua komponen membaca data dari file ini, jadi Anda tidak perlu
 * menyentuh file di folder components/ kecuali ingin mengubah gaya visual.
 * ========================================================================== */

export type SocialIcon =
  | "github"
  | "linkedin"
  | "instagram"
  | "x"
  | "dribbble"
  | "behance"
  | "whatsapp"
  | "youtube"
  | "medium"
  | "globe"
  | "mail";

export interface SocialLink {
  /** GANTI: ikon sosial — pilih: github | linkedin | instagram | x | dribbble | behance | whatsapp | youtube | medium | globe | mail */
  icon: SocialIcon;
  /** GANTI: label aksesibilitas */
  label: string;
  /** GANTI: URL profil */
  href: string;
}

export interface Stat {
  /** GANTI: angka/nilai statistik */
  value: string;
  /** GANTI: label statistik */
  label: string;
}

export interface LogoCloudClient {
  /** GANTI: nama logo klien */
  name: string;
  /** GANTI: (opsional) kelas Tailwind untuk gaya teks logo — kosongkan untuk gaya otomatis */
  className?: string;
}

export interface LogoCloudConfig {
  /** GANTI: label kecil di atas logo */
  eyebrow: string;
  /** GANTI: deskripsi pendukung (opsional, isi dengan "" untuk menghilangkan) */
  description: string;
  /** GANTI: tata letak — "grid" (entrance berurutan) atau "marquee" (strip berjalan) */
  variant: "grid" | "marquee";
  /** GANTI: daftar nama klien (placeholder — ganti dengan klien Anda) */
  clients: LogoCloudClient[];
}

export interface Project {
  /** GANTI: nama proyek */
  title: string;
  /** GANTI: kategori proyek */
  category: string;
  /** GANTI: deskripsi singkat proyek */
  description: string;
  /** GANTI: teknologi yang dipakai */
  stack: string[];
  /** GANTI: tautan live demo / studi kasus */
  href: string;
  /** GANTI: tahun pengerjaan */
  year: string;
  /** GANTI: path gambar screenshot — kosongkan ("") untuk memakai placeholder otomatis.
   *  Letakkan file di folder public/images/ lalu isi misalnya "/images/proyek-01.png". */
  image: string;
}

export interface Testimonial {
  /** GANTI: isi testimoni klien */
  quote: string;
  /** GANTI: nama klien */
  name: string;
  /** GANTI: peran/jabatan klien */
  role: string;
  /** GANTI: path foto avatar — kosongkan ("") untuk memakai placeholder otomatis. */
  avatar: string;
}

export interface FaqItem {
  /** GANTI: pertanyaan */
  question: string;
  /** GANTI: jawaban */
  answer: string;
}

export interface FaqConfig {
  /** GANTI: judul kartu dukungan (hanya tampil di layar besar) */
  supportHeading: string;
  /** GANTI: deskripsi kartu dukungan */
  supportDescription: string;
  /** GANTI: label tautan dukungan */
  supportCta: string;
  /** GANTI: tujuan tautan dukungan */
  supportCtaHref: string;
  /** GANTI: daftar pertanyaan */
  items: FaqItem[];
}

export interface PricingTier {
  /** GANTI: nama paket */
  name: string;
  /** GANTI: harga paket */
  price: string;
  /** GANTI: deskripsi singkat paket */
  description: string;
  /** GANTI: daftar fitur paket */
  features: string[];
  /** GANTI: label tombol CTA paket */
  cta: string;
  /** GANTI: tandai paket unggulan dengan true (hanya satu) */
  featured: boolean;
}

export const site = {
  /* --------------------------- IDENTITAS ------------------------------- */

  /** GANTI: nama lengkap pemilik portofolio */
  name: "John Doe",

  /** GANTI: peran/jabatan utama */
  role: "Web Developer",

  /** GANTI: tautan utama website */
  siteUrl: "https://example.com",

  /* --------------------------- NAVIGASI -------------------------------- */

  /** GANTI: tautan menu — biarkan href dimulai dengan # untuk anchor */
  navLinks: [
    { label: "Proyek", href: "#proyek" },
    { label: "Tentang", href: "#tentang" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Pricing", href: "#harga" },
    { label: "Kontak", href: "#kontak" },
  ],

  /** GANTI: label tombol CTA di navigasi */
  navCtaLabel: "Hubungi Saya",
  navCtaHref: "#kontak",

  /* --------------------------- HERO ------------------------------------- */

  /** GANTI: badge kecil di atas nama (status ketersediaan) — kosongkan ("") untuk menyembunyikan */
  heroBadge: "",

  /** GANTI: paragraf tagline di hero */
  heroTagline:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",

  /** GANTI: label tombol CTA utama hero */
  heroPrimaryCta: "Lihat Proyek",
  heroPrimaryCtaHref: "#proyek",

  /** GANTI: label tombol CTA sekunder hero */
  heroSecondaryCta: "Hubungi Saya",
  heroSecondaryCtaHref: "#kontak",

  /** GANTI: teks pada placeholder gambar hero */
  heroImageLabel: "Screenshot proyek utama",
  /** GANTI: path screenshot proyek utama — kosongkan ("") untuk memakai placeholder otomatis. */
  heroImage: "",

  /** GANTI: daftar statistik singkat */
  stats: [
    { value: "10+", label: "Proyek selesai" },
    { value: "5+", label: "Tahun pengalaman" },
    { value: "100%", label: "Kepuasan klien" },
  ] as Stat[],

  /* --------------------------- LOGO CLOUD ------------------------------- */

  /** GANTI: pengaturan bagian logo klien (social proof) di bawah hero */
  logoCloud: {
    /** GANTI: label kecil di atas logo */
    eyebrow: "Dipercaya oleh",
    /** GANTI: deskripsi pendukung (opsional, isi dengan "" untuk menghilangkan) */
    description: "",
    /** GANTI: tata letak — "grid" (entrance berurutan) atau "marquee" (strip berjalan) */
    variant: "grid",
    /** GANTI: daftar nama klien (placeholder — ganti dengan klien Anda) */
    clients: [
      { name: "Aurora" },
      { name: "nimbus" },
      { name: "Vertex" },
      { name: "HALCYON" },
      { name: "Solstice" },
      { name: "MERIDIAN" },
      { name: "Onyx" },
      { name: "quanta" },
    ],
  } as LogoCloudConfig,

  /* --------------------------- PROYEK ----------------------------------- */

  /** GANTI: daftar proyek yang ditampilkan */
  projects: [
    {
      title: "Project Name 01",
      category: "Web App",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      href: "#",
      year: "2025",
      image: "",
    },
    {
      title: "Project Name 02",
      category: "Landing Page",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
      stack: ["Next.js", "Tailwind CSS"],
      href: "#",
      year: "2025",
      image: "",
    },
    {
      title: "Project Name 03",
      category: "Dashboard",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      stack: ["React", "TypeScript", "PostgreSQL"],
      href: "#",
      year: "2024",
      image: "",
    },
    {
      title: "Project Name 04",
      category: "E-commerce",
      description:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est.",
      stack: ["Next.js", "Node.js", "PostgreSQL"],
      href: "#",
      year: "2024",
      image: "",
    },
    {
      title: "Project Name 05",
      category: "Web App",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
      stack: ["React", "Tailwind CSS"],
      href: "#",
      year: "2023",
      image: "",
    },
    {
      title: "Project Name 06",
      category: "Landing Page",
      description:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.",
      stack: ["Next.js", "Tailwind CSS", "Figma"],
      href: "#",
      year: "2023",
      image: "",
    },
  ] as Project[],

  /* --------------------------- TENTANG ---------------------------------- */

  about: {
    /** GANTI: judul bagian tentang */
    heading: "Sed ut perspiciatis unde omnis iste natus error sit.",
    /** GANTI: paragraf cerita singkat (tambahkan/kurangi sesuai kebutuhan) */
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    ],
    /** GANTI: label sub-bagian tools */
    toolsLabel: "Tools yang saya pakai",
    /** GANTI: daftar tools yang dikuasai */
    tools: ["VS Code", "Figma", "Git & GitHub", "Postman", "Docker"],
    /** GANTI: path foto profil — kosongkan ("") untuk memakai placeholder otomatis. */
    image: "",
    /** GANTI: label pada placeholder foto profil */
    imageLabel: "Foto profil",
    /** GANTI: tautan unduh CV */
    cvHref: "#",
    /** GANTI: label tombol unduh CV */
    cvLabel: "Unduh CV",
  },

  /* --------------------------- TESTIMONI -------------------------------- */

  /** GANTI: daftar testimoni klien */
  testimonials: [
    {
      quote:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.",
      name: "Client A",
      role: "Founder — Startup X",
      avatar: "",
    },
    {
      quote:
        "Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur.",
      name: "Client B",
      role: "Product Manager — Perusahaan Y",
      avatar: "",
    },
    {
      quote:
        "Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum, sed posuere consectetur est at lobortis.",
      name: "Client C",
      role: "CEO — Agency Z",
      avatar: "",
    },
  ] as Testimonial[],

  /* --------------------------- PRICING ----------------------------------- */

  /** GANTI: daftar paket layanan */
  pricing: [
    {
      name: "Basic",
      price: "Rp 1.500.000",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      features: [
        "Landing page 1 halaman",
        "Responsive mobile & desktop",
        "Gratis 2 kali revisi",
        "Delivery 7 hari kerja",
      ],
      cta: "Pilih Basic",
      featured: false,
    },
    {
      name: "Pro",
      price: "Rp 3.500.000",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
      features: [
        "Semua fitur Basic",
        "Hingga 5 halaman",
        "Integrasi CMS / form",
        "Optimasi SEO dasar",
        "Gratis 5 kali revisi",
        "Priority support 30 hari",
      ],
      cta: "Pilih Pro",
      featured: true,
    },
    {
      name: "Custom",
      price: "Hubungi Saya",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate velit.",
      features: [
        "Kebutuhan sesuai permintaan",
        "Desain custom penuh",
        "Maintenance bulanan",
        "Konsultasi tanpa batas",
      ],
      cta: "Diskusi Dulu",
      featured: false,
    },
  ] as PricingTier[],

  /** GANTI: badge pada paket unggulan */
  featuredBadge: "Paling Populer",

  /* --------------------------- FAQ -------------------------------------- */

  /** GANTI: kartu dukungan & daftar pertanyaan */
  faqs: {
    supportHeading: "Masih ada pertanyaan?",
    supportDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.",
    supportCta: "Hubungi Saya",
    supportCtaHref: "#kontak",
    items: [
      {
        question: "Bagaimana cara memesan jasa?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.",
      },
      {
        question: "Berapa lama proses pengerjaan?",
        answer:
          "Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur.",
      },
      {
        question: "Apakah desain bisa direvisi?",
        answer:
          "Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum, sed posuere consectetur est at lobortis.",
      },
      {
        question: "Metode pembayaran apa saja yang tersedia?",
        answer:
          "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aenean eu leo quam.",
      },
      {
        question: "Apakah ada garansi setelah proyek selesai?",
        answer:
          "Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Sed posuere consectetur est at lobortis.",
      },
    ],
  } as FaqConfig,

  /* --------------------------- TEKS BAGIAN ------------------------------- */

  /** GANTI: judul & label tiap bagian halaman (eyebrow = label kecil di atas heading) */
  sections: {
    projects: {
      /** GANTI: label kecil bagian proyek */
      eyebrow: "Proyek",
      /** GANTI: heading bagian proyek */
      heading: "Karya yang pernah saya kerjakan",
    },
    about: {
      /** GANTI: label kecil bagian tentang */
      eyebrow: "Tentang",
    },
    testimonials: {
      /** GANTI: label kecil bagian testimoni */
      eyebrow: "Testimoni",
      /** GANTI: heading bagian testimoni */
      heading: "Apa kata klien saya",
    },
    faq: {
      /** GANTI: label kecil bagian FAQ */
      eyebrow: "FAQ",
      /** GANTI: heading bagian FAQ */
      heading: "Pertanyaan yang sering diajukan",
      /** GANTI: deskripsi di bawah heading FAQ */
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.",
    },
    pricing: {
      /** GANTI: label kecil bagian pricing */
      eyebrow: "Pricing",
      /** GANTI: heading bagian pricing */
      heading: "Paket layanan",
      /** GANTI: deskripsi di bawah heading pricing */
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    contact: {
      /** GANTI: label kecil bagian kontak */
      eyebrow: "Kontak",
    },
  },

  /* --------------------------- KONTAK ------------------------------------ */

  contact: {
    /** GANTI: email kontak (dipakai untuk form mailto) */
    email: "email@example.com",
    /** GANTI: nomor WhatsApp / telepon */
    phone: "+62 812-3456-7890",
    /** GANTI: lokasi */
    location: "Jakarta, Indonesia",
    /** GANTI: label sub-bagian sosial media */
    socialHeading: "Temukan saya di",
    /** GANTI: heading bagian kontak */
    heading: "Mari berkolaborasi.",
    /** GANTI: paragraf pengantar bagian kontak */
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.",
    /** GANTI: catatan di bawah form */
    formNote: "Form ini membuka aplikasi email Anda (mailto).",
  },

  /* --------------------------- SOSIAL ------------------------------------ */

  /** GANTI: tautan sosial media */
  socials: [
    { icon: "github", label: "GitHub", href: "#" },
    { icon: "linkedin", label: "LinkedIn", href: "#" },
    { icon: "instagram", label: "Instagram", href: "#" },
    { icon: "x", label: "X (Twitter)", href: "#" },
  ] as SocialLink[],

  /* --------------------------- FOOTER ------------------------------------ */

  /** GANTI: pengaturan form newsletter di footer */
  newsletter: {
    /** GANTI: placeholder input email */
    placeholder: "Masukkan email Anda",
    /** GANTI: label tombol subscribe */
    button: "Berlangganan",
    /** GANTI: catatan kecil di bawah form (opsional, isi dengan "" untuk menghilangkan) */
    note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },

  /** GANTI: teks hak cipta di baris bawah footer (opsional, isi dengan "" untuk menghilangkan) */
  copyrightNote: "Hak cipta dilindungi.",
};

/** GANTI: kategori filter proyek yang ditampilkan di bagian proyek */
export const projectCategories = [
  "Web App",
  "Landing Page",
  "Dashboard",
  "E-commerce",
] as const;
