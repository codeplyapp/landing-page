"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import type { LogoCloudClient } from "@/config/site";

interface CinematicLogoCloudProps {
  /** GANTI: daftar klien — diatur di config/site.ts (site.logoCloud.clients) */
  clients: LogoCloudClient[];
  /** GANTI: tata letak — "grid" (entrance blur berurutan) atau "marquee" (strip berjalan) */
  variant?: "grid" | "marquee";
  /** GANTI: label kecil di atas logo — diatur di config/site.ts */
  eyebrow?: string;
  /** GANTI: deskripsi pendukung (opsional) */
  description?: string;
  className?: string;
}

const textStyles = [
  "text-lg font-semibold tracking-tight",
  "text-lg font-medium lowercase",
  "text-xl font-bold tracking-tight",
  "text-lg font-bold tracking-wide",
  "text-lg font-serif font-bold tracking-wide",
  "text-xl font-semibold tracking-tight",
  "text-lg font-black tracking-widest",
  "text-xl font-bold lowercase tracking-tight",
];

function LogoText({
  client,
  index,
}: {
  client: LogoCloudClient;
  index: number;
}) {
  return (
    <span
      className={cn(
        "text-foreground/70",
        client.className ?? textStyles[index % textStyles.length]
      )}
    >
      {client.name}
    </span>
  );
}

export function CinematicLogoCloud({
  clients,
  variant = "grid",
  eyebrow,
  description,
  className,
}: CinematicLogoCloudProps) {
  const reduce = useReducedMotion();

  const header =
    eyebrow || description ? (
      <div className="mx-auto mb-10 max-w-2xl text-center">
        {eyebrow && (
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            {eyebrow}
          </p>
        )}
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    ) : null;

  const renderMarqueeRow = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center gap-4" aria-hidden={ariaHidden}>
      {clients.map((client, index) => (
        <span
          key={client.name}
          className="flex h-11 shrink-0 items-center rounded-full border border-border bg-card px-5 whitespace-nowrap"
        >
          <LogoText client={client} index={index} />
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 md:px-8", className)}>
      {header}
      {variant === "marquee" ? (
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max">
            {renderMarqueeRow(false)}
            {renderMarqueeRow(true)}
          </div>
        </div>
      ) : reduce ? (
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
          {clients.map((client, index) => (
            <LogoText key={client.name} client={client} index={index} />
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
          {clients.map((client, index) => (
            <motion.span
              key={client.name}
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <LogoText client={client} index={index} />
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}
