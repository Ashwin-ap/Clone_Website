import Carousel from "../ui/Carousel";
import Button from "../ui/Button";
import TwoToneHeading from "../ui/TwoToneHeading";
import { whatsHappening as c } from "@/lib/content";

export default function WhatsHappening() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        <Carousel
          header={<TwoToneHeading lead={c.headingLead} muted={c.headingMuted} stacked />}
        >
          {/* Featured card */}
          <div className="relative flex h-[440px] w-[300px] shrink-0 snap-start items-end overflow-hidden rounded-lg sm:w-[780px]">
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(120deg, #7c5cff 0%, #a855f7 45%, #d946ef 100%)" }}
            />
            <div className="absolute inset-0 opacity-30" style={{ background: "repeating-linear-gradient(115deg, rgba(255,255,255,0.15) 0 2px, transparent 2px 14px)" }} />
            <div className="relative p-8">
              <p className="text-h2 font-normal leading-tight text-white">{c.featured.kicker}</p>
            </div>
            <span className="absolute bottom-6 right-6 h-6 w-6 rounded-sm bg-white/80" />
          </div>

          {/* Thumbnails */}
          {c.thumbnails.map((t) => (
            <div
              key={t.title}
              className={`relative flex h-[440px] w-[150px] shrink-0 snap-start items-end overflow-hidden rounded-lg bg-gradient-to-br ${t.tint}`}
            >
              <div className="absolute inset-0 bg-black/15" />
              <p className="relative p-4 text-small font-medium text-white">{t.title}</p>
            </div>
          ))}
        </Carousel>

        {/* Featured caption */}
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <p className="max-w-[720px] text-body md:text-lead">
            <span className="font-medium text-ink">Businesses on Stripe generated US$1.9tn in 2025.</span>{" "}
            <span className="text-text">{c.featured.body.replace("Businesses on Stripe generated US$1.9tn in 2025. ", "")}</span>
          </p>
          <Button href="#" variant="outline" className="shrink-0">
            {c.featured.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
