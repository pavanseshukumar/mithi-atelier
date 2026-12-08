import { Reveals } from "@/components/motion/Reveals";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { ServicesIndex } from "@/components/home/ServicesIndex";
import { MaterialBoard } from "@/components/home/MaterialBoard";
import { QuoteScene } from "@/components/home/QuoteScene";
import { Founder } from "@/components/home/Founder";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { OnlinePreview } from "@/components/home/OnlinePreview";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { PullQuote } from "@/components/home/PullQuote";
import { ClosingCta } from "@/components/home/ClosingCta";

export default function HomePage() {
  return (
    <Reveals>
      <Hero />
      <Manifesto />
      <ServicesIndex />
      <MaterialBoard />
      <QuoteScene />
      <Founder />
      <FeaturedProjects />
      <OnlinePreview />
      <div className="pt-28 md:pt-44" />
      <ProcessPreview />
      <PullQuote />
      <ClosingCta />
    </Reveals>
  );
}
