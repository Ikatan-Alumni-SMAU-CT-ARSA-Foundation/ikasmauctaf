import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { STATS_ITEMS } from "@/data/siteContent";

export function StatsStrip() {
  return (
    <section
      aria-label="Statistik Dampak Alumni"
      className="relative z-10 -mt-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <Card className="overflow-hidden border-border bg-card shadow-[0_12px_36px_rgba(24,23,21,0.08)]">
        <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="flex flex-col justify-between bg-[#1c1917] p-6 text-stone-100 lg:col-span-4 lg:p-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#e5be67]">
                Dengan Bangga Kami Sampaikan
              </p>
              <h2 className="mt-2 text-xl font-bold leading-snug text-white">
                Jejak Pertumbuhan Keluarga Besar Alumni CT ARSA
              </h2>
            </div>
            <a
              href="#sejarah"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#e5be67] transition-colors hover:text-[#f5d993]"
            >
              Telusuri perjalanan kami
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0 lg:col-span-8">
            {STATS_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-center p-6 transition-colors hover:bg-secondary/50"
              >
                <span className="text-3xl font-extrabold tracking-tight text-primary tabular-nums sm:text-4xl">
                  {item.value}
                </span>
                <span className="mt-1.5 text-sm font-semibold text-foreground">
                  {item.label}
                </span>
                <span className="mt-1 text-xs text-muted-foreground">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  );
}
