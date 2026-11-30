import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE_LINKS } from "@/data/siteContent";

const FOOTER_NAV = [
  { label: "Tentang IKA", href: "#tentang" },
  { label: "Sejarah Singkat", href: "#sejarah" },
  { label: "Portal E-Voting", href: "#evoting" },
  { label: "Testimoni Alumni", href: "#testimoni" },
  { label: "Kabar Alumni", href: "#informasi" },
  { label: "Donasi Kegiatan", href: "#donasi" },
  { label: "Kebijakan Privasi", href: "#privasi" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/images/logo.png"
              alt="Logo Ikatan Alumni SMAU CT ARSA Foundation"
              className="h-11 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Portal resmi Ikatan Alumni SMA Unggulan CT ARSA Foundation
              (IKA SMAUCTAF) — menghimpun, menghubungkan, dan menggerakkan
              kontribusi lulusan bagi almamater dan negeri.
            </p>
            <a
              href={`mailto:${SITE_LINKS.adminEmail}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <Mail className="h-4 w-4" />
              {SITE_LINKS.adminEmail}
            </a>
            <SocialLinks theme="light" className="mt-5" />
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Navigasi
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between md:col-span-3 md:items-end">
            <div className="flex flex-col gap-2.5 md:items-end">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Akses Cepat
              </p>
              <Button variant="default" size="sm" asChild>
                <a
                  href={SITE_LINKS.evoting}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Masuk Portal E-Voting
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="#donasi">Dukung Donasi Pendidikan</a>
              </Button>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="mt-6 w-fit text-muted-foreground hover:text-foreground"
            >
              Kembali ke atas
              <ArrowUp className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © 2026 Ikatan Alumni SMAU CT ARSA Foundation (IKA SMAUCTAF). Hak
            cipta dilindungi.
          </p>
          <p className="font-mono text-[11px]">{SITE_LINKS.domain}</p>
        </div>
      </div>
    </footer>
  );
}
