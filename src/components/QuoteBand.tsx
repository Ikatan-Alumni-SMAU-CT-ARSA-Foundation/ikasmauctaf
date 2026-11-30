export function QuoteBand() {
  return (
    <section
      aria-label="Kutipan Alumni"
      className="border-y border-border bg-card py-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 h-px w-16 bg-primary" />
        <blockquote className="font-serif text-3xl italic leading-snug text-foreground sm:text-4xl lg:text-5xl">
          “Kita tidak mengingat hari, kita mengingat momen.”
        </blockquote>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Ikatan Alumni SMAU CT ARSA Foundation
        </p>
      </div>
    </section>
  );
}

