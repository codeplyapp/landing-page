import { CinematicLogoCloud } from "@/components/ui/cinematic-logo-cloud";
import { site } from "@/config/site";

export function LogoCloud() {
  return (
    <section id="klien" className="py-16 md:py-20">
      {/* GANTI: data logo klien — diatur di config/site.ts (site.logoCloud) */}
      <CinematicLogoCloud
        variant={site.logoCloud.variant}
        eyebrow={site.logoCloud.eyebrow}
        description={site.logoCloud.description}
        clients={site.logoCloud.clients}
      />
    </section>
  );
}
