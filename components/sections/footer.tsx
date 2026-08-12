"use client";

import * as React from "react";

import { Reveal } from "@/components/motion-reveal";
import { SocialIcon } from "@/components/social-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { site } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const initial = site.name.trim().charAt(0).toUpperCase();

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // GANTI: form demo — sambungkan ke service newsletter
    // (Mailchimp, Buttondown, Resend, dll.) sesuai kebutuhan Anda.
  };

  return (
    <footer className="border-t border-border/60 bg-parchment">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-10 md:px-8 md:py-12">
        {/* GANTI: badge lingkaran — ganti dengan logo Anda */}
        <Reveal>
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 font-heading text-2xl font-semibold text-primary">
            {initial}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <nav
            aria-label="Navigasi footer"
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {site.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex items-center gap-3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <SocialIcon icon={social.icon} className="size-4" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            className="mt-8 flex w-full max-w-md gap-2"
            onSubmit={handleSubscribe}
          >
            <div className="grow">
              <Label htmlFor="footer-email" className="sr-only">
                Email
              </Label>
              <Input
                id="footer-email"
                type="email"
                placeholder={site.newsletter.placeholder}
                className="h-10 rounded-full px-4"
                required
              />
            </div>
            <Button
              type="submit"
              className="h-10 shrink-0 rounded-full px-5"
            >
              {site.newsletter.button}
            </Button>
          </form>
          {site.newsletter.note && (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {site.newsletter.note}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 text-xs text-muted-foreground">
            © {year} {site.name}. {site.copyrightNote}
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
