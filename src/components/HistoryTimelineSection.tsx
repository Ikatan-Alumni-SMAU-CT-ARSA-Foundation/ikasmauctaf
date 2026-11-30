import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TIMELINE_ITEMS, type TimelineItem } from "@/data/siteContent";

export function HistoryTimelineSection() {
  const [selected, setSelected] = useState<TimelineItem | null>(null);

  return (
    <section
      id="sejarah"
      className="border-y border-border bg-[#f2efe9] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="gold" className="mb-4">
            Sejarah Singkat
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Jejak Perjalanan dari 2004 hingga Kini
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Berawal dari solidaritas kemanusiaan pasca Tsunami Aceh, semangat
            pendidikan berkualitas CT ARSA Foundation terus tumbuh melahirkan
            generasi alumni di Sumatera dan Jawa.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {TIMELINE_ITEMS.map((item, idx) => (
            <Card
              key={item.year}
              className="group flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold tracking-tight text-primary tabular-nums">
                    {item.year}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <CardTitle className="pt-2 text-base leading-snug text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                <div className="space-y-3 border-t border-border pt-3">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="truncate">{item.location}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-[var(--brand-gold-dark)] cursor-pointer"
                  >
                    Baca selengkapnya
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="gold">{selected.year}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {selected.location}
                  </span>
                </div>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.summary}</DialogDescription>
              </DialogHeader>
              <p className="text-sm leading-relaxed text-foreground">
                {selected.details}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
