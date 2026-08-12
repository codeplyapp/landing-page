import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site } from "@/config/site";

export function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <Reveal>
              <p className="text-sm font-semibold tracking-widest text-primary uppercase">
                {site.sections.faq.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
                {site.sections.faq.heading}
              </h2>
              <p className="mt-4 text-muted-foreground">
                {site.sections.faq.description}
              </p>
            </Reveal>

            {/* GANTI: kartu dukungan (desktop) — diatur di config/site.ts (site.faqs) */}
            <Reveal delay={0.1}>
              <div className="mt-8 hidden rounded-2xl border border-border bg-card p-6 lg:block">
                <h3 className="font-heading text-lg font-semibold tracking-tight">
                  {site.faqs.supportHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {site.faqs.supportDescription}
                </p>
                <a
                  href={site.faqs.supportCtaHref}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
                >
                  {site.faqs.supportCta}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05} className="lg:col-span-3">
            <Accordion
              type="single"
              collapsible
              className="overflow-hidden rounded-3xl border border-border bg-card"
            >
              {/* GANTI: data FAQ — diatur di config/site.ts (site.faqs.items) */}
              {site.faqs.items.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="px-5 not-last:border-b md:px-6"
                >
                  <AccordionTrigger className="gap-3 py-4 text-base font-semibold hover:no-underline data-[state=open]:text-primary">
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

        {/* GANTI: kartu dukungan (mobile) — diatur di config/site.ts (site.faqs) */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between lg:hidden">
            <div>
              <h3 className="font-heading text-base font-semibold tracking-tight">
                {site.faqs.supportHeading}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {site.faqs.supportDescription}
              </p>
            </div>
            <a
              href={site.faqs.supportCtaHref}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary"
            >
              {site.faqs.supportCta}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
