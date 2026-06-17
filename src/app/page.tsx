import { HeroSection } from "@/components/HeroSection";
import { StatsBar } from "@/components/StatsBar";
import { CategoryGrid } from "@/components/CategoryGrid";
import { FeatureGrid } from "@/components/FeatureGrid";
import { ComparisonTable } from "@/components/ComparisonTable";
import { DealerCTA } from "@/components/DealerCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <CategoryGrid />
      <FeatureGrid />
      <ComparisonTable />
      <DealerCTA />
    </>
  );
}
