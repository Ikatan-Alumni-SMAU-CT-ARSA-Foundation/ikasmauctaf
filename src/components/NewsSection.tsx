import { useMemo, useState } from "react";
import { ArrowRight, Calendar, Eye, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NEWS_ITEMS, type NewsCategory, type NewsItem } from "@/data/siteContent";

interface NewsSectionProps {
  activeCategory: NewsCategory;
  onCategoryChange: (category: NewsCategory) => void;
}

const CATEGORIES: NewsCategory[] = [
  "Semua",
  "Kabar Alumni",
  "Lowongan Kerja",
  "Info Beasiswa",
  "Lainnya",
];

export function NewsSection({
  activeCategory,
  onCategoryChange,
}: NewsSectionProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<NewsItem | null>(null);

  const filteredNews = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_ITEMS.filter((item) => {
      const matchCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <section
      id="informasi"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <Badge variant="gold" className="mb-4">
            Pusat Informasi
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Kabar, Karir & Beasiswa Alumni
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Temukan informasi terbaru seputar kegiatan alumni, peluang karir,
            serta kisah inspiratif lulusan SMAU CT ARSA Foundation.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari informasi alumni..."
            className="pl-9"
            aria-label="Cari informasi alumni"
          />
        </div>
      </div>

      <div className="mt-8 overflow-x-auto pb-1">
        <Tabs
          value={activeCategory}
          onValueChange={(val) => onCategoryChange(val as NewsCategory)}
        >
          <TabsList className="w-max">
            {CATEGORIES.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {filteredNews.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <p className="text-sm font-semibold text-foreground">
            Tidak ada informasi yang cocok dengan pencarian Anda.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Coba kata kunci lain atau pilih kategori “Semua”.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((item) => (
            <Card
              key={item.id}
              className="group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3">
                  <Badge variant="default" className="shadow-xs">
                    {item.category}
                  </Badge>
                </div>
              </div>

              <CardContent className="flex flex-1 flex-col pt-5">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Eye className="h-3.5 w-3.5" />
                    {item.views} dilihat
                  </span>
                </div>

                <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {item.excerpt}
                </p>
              </CardContent>

              <CardFooter className="border-t border-border/60 pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-[var(--brand-gold-dark)] cursor-pointer"
                >
                  Baca selengkapnya
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected && (
            <>
              <div className="overflow-hidden rounded-lg border border-border">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <DialogHeader>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <Badge variant="gold">{selected.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {selected.date} • {selected.views} kali dilihat
                  </span>
                </div>
                <DialogTitle className="text-xl">{selected.title}</DialogTitle>
                <DialogDescription>{selected.excerpt}</DialogDescription>
              </DialogHeader>
              <p className="text-sm leading-relaxed text-foreground">
                {selected.body}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
