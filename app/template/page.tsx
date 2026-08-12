import {
  ArrowRight,
  Check,
  ExternalLink,
  FileCode2,
  Layers,
  Moon,
  Palette,
  Smartphone,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/motion-reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { sales } from "@/config/sales";

export const metadata = {
  title: `${sales.productName} — Template Next.js`,
  description: sales.hero.tagline,
};

const featureIcons: Record<string, LucideIcon> = {
  palette: Palette,
  moon: Moon,
  file: FileCode2,
  layers: Layers,
  zap: Zap,
  smartphone: Smartphone,
};

export default function TemplateSalesPage() {
  return (
    <>
      {/* Bar atas — frosted sticky */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3 md:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 font-heading text-lg font-semibold text-primary">
              {sales.productMark}
            </span>
            <span className="font-heading text-sm font-medium tracking-tight">
              {sales.productName}
            </span>
          </a>
          <Button asChild className="rounded-full px-5">
            <a href={sales.buyUrl}>
              {sales.hero.primaryCta}
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      </header>

      <main id="top">
        {/* ------------------------------- HERO ------------------------------ */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklch,var(--primary)_12%,transparent),transparent)]"
          />
          <div className="mx-auto w-full max-w-6xl px-5 pt-20 pb-16 text-center md:px-8 md:pt-28 md:pb-20">
            <Reveal>
              <Badge variant="outline" className="rounded-full px-4 py-1 text-sm">
                <Sparkles className="size-3.5 text-primary" />
                {sales.hero.eyebrow}
              </Badge>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 font-heading text-5xl font-semibold tracking-[-0.03em] text-balance md:text-7xl">
                {sales.hero.title}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {sales.hero.tagline}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" className="rounded-full px-6">
                  <a href={sales.buyUrl}>
                    {sales.hero.primaryCta}
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                  <a href={sales.demoUrl}>{sales.hero.secondaryCta}</a>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <dl className="mx-auto mt-12 grid max-w-xl grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card">
                {sales.stats.map((stat) => (
                  <div key={stat.label} className="px-4 py-6">
                    <dt className="order-2 text-xs text-muted-foreground md:text-sm">
                      {stat.label}
                    </dt>
                    <dd className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* --------------------------- PREVIEW --------------------------------- */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-border bg-tile shadow-[0_18px_50px_-12px_rgba(0,0,0,0.35)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
                <span className="size-3 rounded-full bg-window-red" />
                <span className="size-3 rounded-full bg-window-amber" />
                <span className="size-3 rounded-full bg-window-green" />
                <span className="ml-3 hidden text-xs text-tile-foreground/50 sm:inline">
                  {sales.demoUrl.replace(/^https?:\/\//, "")}
                </span>
              </div>
              <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
                {sales.sections.map((section) => (
                  <div
                    key={section.name}
                    className="bg-tile p-6 text-left transition-colors hover:bg-tile-2"
                  >
                    <p className="font-heading text-base font-semibold tracking-tight text-tile-foreground">
                      {section.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-tile-foreground/60">
                      {section.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ------------------------------ FITUR -------------------------------- */}
        <section className="border-t border-border/60 bg-parchment py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold tracking-widest text-primary uppercase">
                  Fitur
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
                  {sales.featuresHeading}
                </h2>
                <p className="mt-4 text-muted-foreground">
                  {sales.featuresDescription}
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sales.features.map((feature, index) => {
                const Icon = featureIcons[feature.icon] ?? Layers;
                return (
                  <Reveal key={feature.title} delay={index * 0.05} className="h-full">
                    <Card className="h-full p-7">
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {feature.description}
                      </p>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------ HARGA -------------------------------- */}
        <section className="border-t border-border/60 py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold tracking-widest text-primary uppercase">
                  Harga
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
                  {sales.pricing.heading}
                </h2>
                <p className="mt-4 text-muted-foreground">
                  {sales.pricing.description}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mx-auto mt-12 max-w-md">
                <Card className="relative flex h-full flex-col overflow-visible p-8 text-center">
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full">
                    Sekali bayar
                  </Badge>
                  {sales.compareAt && (
                    <p className="text-sm text-muted-foreground line-through">
                      {sales.compareAt}
                    </p>
                  )}
                  <p className="mt-1 font-heading text-5xl font-semibold tracking-[-0.02em]">
                    {sales.price}
                  </p>
                  <ul className="mt-8 space-y-3 text-left">
                    {sales.pricing.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild size="lg" className="mt-8 w-full rounded-full">
                    <a href={sales.buyUrl}>
                      {sales.footer.cta}
                      <ExternalLink className="size-4" />
                    </a>
                  </Button>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {sales.pricing.note}
                  </p>
                </Card>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------- FAQ ---------------------------------- */}
        <section className="border-t border-border/60 py-20 md:py-28">
          <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold tracking-widest text-primary uppercase">
                  FAQ
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
                  Pertanyaan sebelum membeli
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <Accordion type="single" collapsible className="mt-10">
                {sales.faqs.map((item) => (
                  <AccordionItem key={item.question} value={item.question}>
                    <AccordionTrigger className="py-4 text-base font-medium">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ------------------------------ FOOTER -------------------------------- */}
      <footer className="border-t border-border/60 bg-parchment py-14">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-5 text-center md:px-8">
          <Reveal>
            <Button asChild size="lg" className="rounded-full px-8">
              <a href={sales.buyUrl}>
                {sales.footer.cta}
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </Reveal>
          <p className="text-xs text-muted-foreground">{sales.footer.copyright}</p>
        </div>
      </footer>
    </>
  );
}
