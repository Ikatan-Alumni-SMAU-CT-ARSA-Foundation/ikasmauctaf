import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type NewsCategory, SITE_LINKS } from "@/data/siteContent";

interface HeroSectionProps {
  onSelectCategory: (category: NewsCategory) => void;
}

const QUICK_CATEGORIES: Exclude<NewsCategory, "Semua">[] = [
  "Kabar Alumni",
  "Lowongan Kerja",
  "Info Beasiswa",
  "Lainnya",
];

export function HeroSection({ onSelectCategory }: HeroSectionProps) {
  const handleQuickCategory = (category: NewsCategory) => {
    onSelectCategory(category);
    const el = document.getElementById("informasi");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#141210] text-stone-50"
    >
      {/* Background photograph with balanced gradient scrim for crisp contrast */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.png"
          alt="Kebersamaan alumni SMA Unggulan CT ARSA Foundation"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(16,14,12,0.55) 0%, rgba(16,14,12,0.30) 50%, rgba(16,14,12,0.10) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-20 sm:px-6 sm:pb-32 sm:pt-24 lg:px-8 lg:pb-36 lg:pt-28">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
            Bersama Alumni,{" "}
            <span className="font-serif font-normal italic text-[#e5be67]">
              Membangun Negeri.
            </span>
          </h1>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button variant="gold" size="xl" asChild>
              <a
                href={SITE_LINKS.evoting}
                target="_blank"
                rel="noopener noreferrer"
              >
                Masuk Portal E-Voting
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>

            <Button
              variant="outline"
              size="xl"
              className="border-stone-500/70 bg-stone-950/40 text-stone-100 hover:border-[#e5be67] hover:bg-stone-900/70 hover:text-white"
              asChild
            >
              <a href="#tentang">
                Tentang IKA SMAUCTAF
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="mt-10 border-t border-stone-700/70 pt-6">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-stone-400">
              Akses Cepat Informasi Alumni
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleQuickCategory(category)}
                  className="rounded-md border border-stone-700/80 bg-stone-900/65 px-3.5 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-[#cb9224] hover:bg-[#cb9224]/20 hover:text-[#f2d48f] cursor-pointer"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
