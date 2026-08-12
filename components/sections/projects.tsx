"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion-reveal";
import { PlaceholderImage } from "@/components/placeholder-image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { projectCategories, site } from "@/config/site";

const ALL = "Semua";

export function Projects() {
  const [active, setActive] = React.useState(ALL);

  const filters = [ALL, ...projectCategories];
  const filtered =
    active === ALL
      ? site.projects
      : site.projects.filter((project) => project.category === active);

  return (
    <section id="proyek" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              {site.sections.projects.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
              {site.sections.projects.heading}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter kategori proyek"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                aria-pressed={active === filter}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors",
                  active === filter
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* GANTI: data proyek — diatur di config/site.ts (site.projects) */}
          {filtered.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.05} className="h-full">
              <a
                href={project.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <PlaceholderImage
                  src={project.image}
                  label={`Screenshot: ${project.title}`}
                  className="aspect-video"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{project.category}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Lihat studi kasus
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
