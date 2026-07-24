import Button from "../ui/Button";
import Aurora from "../ui/Aurora";
import LogoStrip from "../ui/LogoStrip";
import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Aurora variant="hero" />

      <div className="container-page relative">
        {/* Headline block — sits in the left ~60% */}
        <div className="max-w-[720px] pb-16 pt-[150px] md:pb-24 md:pt-[200px]">
          <p className="mb-6 text-small">
            <span className="font-medium text-ink">{hero.eyebrowLabel}</span>{" "}
            <span className="text-text">{hero.eyebrowValue}</span>
          </p>

          <h1 className="text-hero font-normal">
            <span className="text-ink">{hero.headingLead}</span>
            <span className="text-brand">{hero.headingAccent}</span>
            <span className="text-text">{hero.headingMuted}</span>
          </h1>

          <div className="mt-10">
            <Button href="#" variant="primary">
              {hero.cta}
            </Button>
          </div>
        </div>
      </div>

      {/* Customer logo strip below the hero */}
      <div className="relative border-t border-line/60">
        <div className="container-page py-8">
          <LogoStrip names={hero.logos} />
        </div>
      </div>
    </section>
  );
}
