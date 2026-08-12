import { Download } from "lucide-react";

import { Reveal } from "@/components/motion-reveal";
import { PlaceholderImage } from "@/components/placeholder-image";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export function About() {
  return (
    <section id="tentang" className="border-t border-border/60 bg-parchment py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-5 lg:gap-16">
        <Reveal className="lg:col-span-2">
          {/* GANTI: foto profil — isi site.about.image di config/site.ts */}
          <PlaceholderImage
            src={site.about.image}
            label={site.about.imageLabel}
            className="aspect-[4/5] rounded-3xl"
          />
        </Reveal>

        <div className="lg:col-span-3">
          <Reveal>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              {site.sections.about.eyebrow}
            </p>
            {/* GANTI: judul & cerita tentang — diatur di config/site.ts */}
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-4xl">
              {site.about.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-6 space-y-4">
              {site.about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8">
              <p className="text-sm font-medium text-foreground">
                {site.about.toolsLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {/* GANTI: daftar tools — diatur di config/site.ts */}
                {site.about.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8">
              {/* GANTI: tautan & label CV — diatur di config/site.ts */}
              <Button asChild variant="outline" className="rounded-full px-6">
                <a href={site.about.cvHref}>
                  <Download className="size-4" />
                  {site.about.cvLabel}
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
