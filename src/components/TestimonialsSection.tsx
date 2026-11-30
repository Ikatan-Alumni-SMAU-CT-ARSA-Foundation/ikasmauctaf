import { useState } from "react";
import { Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TESTIMONIALS, type TestimonialItem } from "@/data/siteContent";

export function TestimonialsSection() {
  const [selected, setSelected] = useState<TestimonialItem | null>(null);

  return (
    <section
      id="testimoni"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <Badge variant="gold" className="mb-4">
            Testimoni Alumni
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Apa Kata Alumni
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Cerita kebersamaan, nilai pengabdian, dan manfaat jejaring alumni
            dari para lulusan SMA Unggulan CT ARSA Foundation.
          </p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <Card
            key={item.id}
            className="flex flex-col justify-between transition-all duration-200 hover:border-primary/40 hover:shadow-md"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={`Foto profil ${item.name}, alumni SMA Unggulan CT ARSA Foundation ${item.campus}`}
                  className="h-14 w-14 rounded-full border border-border object-cover object-top"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-foreground">
                    {item.name}
                  </h3>
                  <p className="truncate text-xs font-medium text-primary">
                    {item.cohort}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Kampus {item.campus}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1">
              <Quote className="mb-2 h-4 w-4 text-primary/50" />
              <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                “{item.excerpt}”
              </p>
            </CardContent>

            <CardFooter className="border-t border-border/60 pt-4">
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="text-xs font-semibold text-primary transition-colors hover:text-[var(--brand-gold-dark)] cursor-pointer"
              >
                Baca testimoni lengkap
              </button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <div className="mb-2 flex items-center gap-3.5">
                  <img
                    src={selected.avatar}
                    alt={`Foto profil ${selected.name}`}
                    className="h-14 w-14 rounded-full border border-border object-cover object-top"
                  />
                  <div>
                    <DialogTitle>{selected.name}</DialogTitle>
                    <DialogDescription>
                      {selected.cohort} • SMAU CT ARSA Foundation {selected.campus}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <blockquote className="rounded-lg border-l-2 border-primary bg-secondary/50 p-4 text-sm italic leading-relaxed text-foreground">
                “{selected.fullQuote}”
              </blockquote>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
