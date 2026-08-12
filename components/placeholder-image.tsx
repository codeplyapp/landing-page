import Image from "next/image";

import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  /** GANTI: path gambar asli. Kosongkan ("" / null) untuk menampilkan placeholder otomatis. */
  src?: string | null;
  /** Teks alternatif untuk gambar */
  alt?: string;
  /** GANTI: label yang muncul di dalam placeholder otomatis */
  label?: string;
  /** Kelas tambahan (mis. rasio: aspect-video, aspect-[4/5]) */
  className?: string;
  /** Arah gambar untuk eager loading (hero) */
  eager?: boolean;
}

/**
 * Menampilkan gambar proyek/foto. Jika `src` kosong, menampilkan placeholder
 * netral bertanda "GANTI: …" agar pembeli tahu di mana menggantinya.
 */
export function PlaceholderImage({
  src,
  alt,
  label,
  className,
  eager = false,
}: PlaceholderImageProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-muted", className)}>
        <Image
          src={src}
          alt={alt ?? label ?? ""}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority={eager}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden border border-dashed border-input bg-muted/60",
        className
      )}
    >
      <svg
        className="absolute inset-0 size-full opacity-60 dark:opacity-40"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`ph-${label ?? "img"}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 8H8M8 0V8"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#ph-${label ?? "img"})`} />
      </svg>
      <div className="relative z-10 flex flex-col items-center gap-1 px-6 text-center">
        {/* GANTI: teks ini hanya penanda — ganti isi gambar lewat config/site.ts */}
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {label ?? "GANTI: Gambar"}
        </span>
        <span className="text-[0.625rem] text-muted-foreground/70">
          Letakkan gambar di public/images/ lalu isi path-nya di config/site.ts
        </span>
      </div>
    </div>
  );
}
