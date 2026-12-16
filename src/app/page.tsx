import { services } from "@/content/services";
import { sitePicture } from "@/lib/server/pictures";
import { Reveals } from "@/components/motion/Reveals";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { ServicesPanels } from "@/components/home/ServicesPanels";
import { ReviewSwitch } from "@/components/ui/ReviewSwitch";
import { MaterialBoard } from "@/components/home/MaterialBoard";
import { QuoteScene } from "@/components/home/QuoteScene";
import { Founder } from "@/components/home/Founder";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { OnlinePreview } from "@/components/home/OnlinePreview";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Testimonials } from "@/components/home/Testimonials";
import { ClosingDoorway } from "@/components/home/ClosingDoorway";
import { CtaSentence } from "@/components/home/CtaSentence";
import { CtaRooms } from "@/components/home/CtaRooms";

/** Design options for the closing invitation, compared on this page only; the other pages show CtaDoorway.
    The review bar (?review=1) switches between them. */
const CTA_OPTIONS = [
  { id: "story", label: "Story" },
  { id: "doorway", label: "Doorway (live)" },
  { id: "sentence", label: "Sentence" },
  { id: "rooms", label: "Pick a room" },
] as const;
/** The option visitors see. */
const CTA_DEFAULT: (typeof CTA_OPTIONS)[number]["id"] = "doorway";

const REVIEW = [{ group: "cta", label: "Closing CTA", options: CTA_OPTIONS, initial: CTA_DEFAULT }];

export default async function HomePage() {
  const [hero, large, small, closing] = await Promise.all(["home-hero", "home-belief", "home-belief-small", "closing"].map(sitePicture));
  const servicePictures = await Promise.all(services.map((s) => sitePicture(`service-${s.slug}`)));
  return (
    <Reveals>
      <Hero picture={hero} />
      <Manifesto large={large} small={small} />
      <ServicesPanels pictures={servicePictures} />
      <Founder />
      <FeaturedProjects />
      <OnlinePreview />
      <div className="pt-28 md:pt-44" />
      <ProcessPreview />
      <Testimonials />
      <div data-review-group="cta" data-review-option="story" hidden={CTA_DEFAULT !== "story"}>
        <ClosingCta picture={closing} />
      </div>
      <div data-review-group="cta" data-review-option="doorway" hidden={CTA_DEFAULT !== "doorway"}>
        <ClosingDoorway />
      </div>
      <div data-review-group="cta" data-review-option="sentence" hidden={CTA_DEFAULT !== "sentence"}>
        <CtaSentence />
      </div>
      <div data-review-group="cta" data-review-option="rooms" hidden={CTA_DEFAULT !== "rooms"}>
        <CtaRooms />
      </div>
      <ReviewSwitch groups={REVIEW} />
    </Reveals>
  );
}
