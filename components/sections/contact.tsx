"use client";

import * as React from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

import { Reveal } from "@/components/motion-reveal";
import { SocialIcon } from "@/components/social-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/config/site";

export function Contact() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // GANTI: form memakai mailto (membuka aplikasi email).
    // Untuk form sungguhan (Formspree/Resend dll.), ganti bagian ini.
    const subject = encodeURIComponent(
      `Pertanyaan dari ${name || "calon klien"}`
    );
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
  };

  const info = [
    // GANTI: info kontak — diatur di config/site.ts (site.contact)
    { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, label: "Telepon / WhatsApp", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/[^\d+]/g, "")}` },
    { icon: MapPin, label: "Lokasi", value: site.contact.location, href: undefined },
  ];

  return (
    <section id="kontak" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              {site.sections.contact.eyebrow}
            </p>
            {/* GANTI: heading & deskripsi kontak di config/site.ts */}
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl">
              {site.contact.heading}
            </h2>
            <p className="mt-4 text-muted-foreground">
              {site.contact.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-4">
              {info.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>

            <div className="mt-8">
              <p className="mb-3 text-sm font-medium">{site.contact.socialHeading}</p>
              <div className="flex items-center gap-2.5">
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
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border bg-card p-6 md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nama">Nama</Label>
                  <Input
                    id="nama"
                    name="nama"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Nama lengkap"
                    autoComplete="name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="nama@email.com"
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="pesan">Pesan</Label>
                  <Textarea
                    id="pesan"
                    name="pesan"
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Ceritakan kebutuhan proyek Anda…"
                    className="min-h-36"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" className="rounded-full px-6">
                  <Send className="size-4" />
                  Kirim Pesan
                </Button>
                <p className="text-xs text-muted-foreground">
                  {/* GANTI: catatan form di config/site.ts */}
                  {site.contact.formNote}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
