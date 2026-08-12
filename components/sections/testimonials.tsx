import { Quote } from "lucide-react";

import { Reveal } from "@/components/motion-reveal";
import { Card } from "@/components/ui/card";
import { site } from "@/config/site";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  return (
    <section id="testimoni" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              {site.sections.testimonials.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
              {site.sections.testimonials.heading}
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* GANTI: data testimoni — diatur di config/site.ts */}
          {site.testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.05} className="h-full">
              <Card className="flex h-full flex-col gap-5 p-6">
                <Quote className="size-7 text-primary/50" />
                <blockquote className="flex-1 leading-relaxed text-muted-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <footer className="flex items-center gap-3">
                  {testimonial.avatar ? (
                    // GANTI: foto klien — isi testimonial.avatar di config/site.ts
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="size-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-semibold text-primary">
                      {initials(testimonial.name)}
                    </span>
                  )}
                  <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </footer>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
