import { Check } from "lucide-react";

import { Reveal } from "@/components/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";

export function Pricing() {
  return (
    <section id="harga" className="border-t border-border/60 bg-parchment py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              {site.sections.pricing.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
              {site.sections.pricing.heading}
            </h2>
            <p className="mt-4 text-muted-foreground">
              {site.sections.pricing.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* GANTI: data paket — diatur di config/site.ts (site.pricing) */}
          {site.pricing.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.05} className="h-full">
              <Card
                className={cn(
                  "relative flex h-full flex-col overflow-visible p-7",
                  tier.featured &&
                    "border-primary shadow-[0_16px_40px_-16px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
                )}
              >
                {tier.featured && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full">
                    {/* GANTI: label paket unggulan di config/site.ts */}
                    {site.featuredBadge}
                  </Badge>
                )}
                <div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {tier.description}
                  </p>
                  <p className="mt-5 font-heading text-4xl font-semibold tracking-tight">
                    {tier.price}
                  </p>
                </div>
                <Separator className="my-6" />
                <ul className="flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="mt-7 w-full rounded-full"
                  variant={tier.featured ? "default" : "outline"}
                >
                  <a href={site.navCtaHref}>{tier.cta}</a>
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
