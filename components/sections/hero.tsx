import { ArrowRight, MapPin } from "lucide-react";

import { PlaceholderImage } from "@/components/placeholder-image";
import { SocialIcon } from "@/components/social-icon";
import { Reveal } from "@/components/motion-reveal";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

function StatValue({ value }: { value: string }) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return <>{value}</>;
  }

  return (
    <>
      <NumberTicker value={Number(match[1])} />
      {match[2] && <span>{match[2]}</span>}
    </>
  );
}

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden">
      {/* Atmosfer halus (satu-satunya "gradasi" dekoratif di sistem ini) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklch,var(--primary)_10%,transparent),transparent)]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 pt-20 pb-16 text-center md:px-8 md:pt-28 md:pb-24">
        {/* GANTI: badge ketersediaan — kosongkan site.heroBadge di config/site.ts untuk menyembunyikan */}
        {site.heroBadge && (
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              {site.heroBadge}
            </span>
          </Reveal>
        )}

        {/* GANTI: nama & peran di config/site.ts */}
        <Reveal delay={0.05}>
          <h1 className="mt-6 font-heading text-5xl font-semibold tracking-[-0.03em] text-balance md:text-7xl">
            {site.name}
          </h1>
          <p className="mt-3 font-heading text-2xl font-medium tracking-tight text-primary md:text-3xl">
            {site.role}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {site.heroTagline}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {/* GANTI: tombol CTA hero — label & tautan di config/site.ts */}
            <Button asChild size="lg" className="rounded-full px-6">
              <a href={site.heroPrimaryCtaHref}>
                {site.heroPrimaryCta}
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-6"
            >
              <a href={site.heroSecondaryCtaHref}>{site.heroSecondaryCta}</a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex items-center justify-center gap-3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <SocialIcon icon={social.icon} className="size-4" />
              </a>
            ))}
            {/* GANTI: lokasi di config/site.ts */}
            <span className="ml-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              {site.contact.location}
            </span>
          </div>
        </Reveal>

        {/* GANTI: statistik di config/site.ts */}
        <Reveal delay={0.25}>
          <dl className="mx-auto mt-12 grid max-w-xl grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card">
            {site.stats.map((stat) => (
              <div key={stat.label} className="px-4 py-6">
                <dt className="order-2 text-xs text-muted-foreground md:text-sm">
                  {stat.label}
                </dt>
                <dd className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                  <StatValue value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Showcase proyek utama — signature element */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
        <Reveal delay={0.15}>
          <div className="overflow-hidden rounded-3xl border border-border bg-tile shadow-[0_18px_50px_-12px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
              <span className="size-3 rounded-full bg-window-red" />
              <span className="size-3 rounded-full bg-window-amber" />
              <span className="size-3 rounded-full bg-window-green" />
              <span className="ml-3 hidden text-xs text-tile-foreground/50 sm:inline">
                {/* GANTI: URL demo di config/site.ts (site.siteUrl) */}
                {site.siteUrl.replace(/^https?:\/\//, "")}
              </span>
            </div>
            {/* GANTI: screenshot proyek utama — isi site.heroImage di config/site.ts */}
            <PlaceholderImage
              src={site.heroImage}
              label={site.heroImageLabel}
              eager
              className="aspect-[16/9] md:aspect-[21/10]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
