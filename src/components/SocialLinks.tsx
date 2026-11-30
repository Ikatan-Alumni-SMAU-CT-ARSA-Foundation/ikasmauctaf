import { SOCIAL_LINKS, type SocialLinkItem } from "@/data/siteContent";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  theme?: "light" | "dark";
  showLabels?: boolean;
  className?: string;
}

function SocialIcon({ id, className }: { id: SocialLinkItem["id"]; className?: string }) {
  if (id === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (id === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function SocialLinks({
  theme = "light",
  showLabels = false,
  className,
}: SocialLinksProps) {
  const isDark = theme === "dark";

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.label} IKA SMAUCTAF (${item.handle})`}
          title={`${item.label} — ${item.handle}`}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            showLabels ? "h-9 px-3.5 text-xs font-medium" : "h-10 w-10",
            isDark
              ? "border-stone-800 bg-[#1e1b18] text-stone-300 hover:border-[#cb9224]/60 hover:bg-[#cb9224]/15 hover:text-[#e5be67]"
              : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:bg-[var(--brand-gold-soft)] hover:text-primary"
          )}
        >
          <SocialIcon id={item.id} className="h-4 w-4 shrink-0" />
          {showLabels && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
}
