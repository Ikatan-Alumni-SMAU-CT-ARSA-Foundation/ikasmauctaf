import { useState } from "react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_LINKS } from "@/data/siteContent";

const NAV_ITEMS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Sejarah", href: "#sejarah" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Kabar Alumni", href: "#informasi" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          aria-label="Beranda Ikatan Alumni SMAU CT ARSA Foundation"
        >
          <img
            src="/images/logo.png"
            alt="Logo Ikatan Alumni SMAU CT ARSA Foundation"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Button variant="outline" size="sm" asChild>
            <a href={`mailto:${SITE_LINKS.adminEmail}`}>
              <Mail className="h-3.5 w-3.5" />
              Hubungi Kami
            </a>
          </Button>
          <Button variant="default" size="sm" asChild>
            <a
              href={SITE_LINKS.evoting}
              target="_blank"
              rel="noopener noreferrer"
            >
              Portal E-Voting
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Navigasi seluler">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <Button variant="default" className="w-full" asChild>
              <a
                href={SITE_LINKS.evoting}
                target="_blank"
                rel="noopener noreferrer"
              >
                Masuk Portal E-Voting
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <a href={`mailto:${SITE_LINKS.adminEmail}`}>
                <Mail className="h-4 w-4" />
                {SITE_LINKS.adminEmail}
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
