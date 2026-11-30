import { useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { ContactPrivacySection } from "@/components/ContactPrivacySection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HistoryTimelineSection } from "@/components/HistoryTimelineSection";
import { Navbar } from "@/components/Navbar";
import { NewsSection } from "@/components/NewsSection";
import { QuoteBand } from "@/components/QuoteBand";
import { StatsStrip } from "@/components/StatsStrip";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import type { NewsCategory } from "@/data/siteContent";

export default function App() {
  const [newsCategory, setNewsCategory] = useState<NewsCategory>("Semua");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection onSelectCategory={setNewsCategory} />
        <StatsStrip />
        <AboutSection />
        <HistoryTimelineSection />
        <TestimonialsSection />
        <QuoteBand />
        <NewsSection
          activeCategory={newsCategory}
          onCategoryChange={setNewsCategory}
        />
        <ContactPrivacySection />
      </main>
      <Footer />
    </div>
  );
}
