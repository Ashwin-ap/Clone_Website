import Button from "../ui/Button";
import Carousel from "../ui/Carousel";
import { startups as c } from "@/lib/content";

function StoryCard({ story }: { story: (typeof c.stories)[number] }) {
  return (
    <div className="w-[240px] shrink-0 snap-start sm:w-[260px]">
      <div className={`relative flex h-[360px] items-end overflow-hidden rounded-lg bg-gradient-to-br ${story.tint}`}>
        <div className="absolute inset-0 bg-black/10" />
        <span className="relative m-5 text-[19px] font-semibold lowercase tracking-tight text-white">
          {story.name}
        </span>
      </div>
      <p className="mt-4 text-body text-text">{story.quote}</p>
      <div className="mt-3">
        <Button href="#" variant="ghost">
          Read {story.name}&apos;s story
        </Button>
      </div>
    </div>
  );
}

function Promo({ promo }: { promo: (typeof c.promos)[number] }) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-surface p-7">
      {/* gradient corner */}
      <div
        aria-hidden
        className={`absolute -right-6 -top-6 h-40 w-40 rounded-bl-[80px] bg-gradient-to-br ${promo.tint}`}
        style={{ clipPath: "polygon(30% 0, 100% 0, 100% 70%)" }}
      />
      <div className="relative max-w-[380px]">
        <p className="text-body">
          <span className="font-medium text-ink">{promo.title}.</span>{" "}
          <span className="text-text">{promo.body}</span>
        </p>
        <div className="mt-4">
          <Button href="#" variant="ghost">
            {promo.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Startups() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        {/* Lead */}
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="max-w-[460px] text-h2 font-normal text-ink">{c.headingLead}</h2>
            <div className="mt-6">
              <Button href="#" variant="primary">
                {c.cta}
              </Button>
            </div>
          </div>
          <p className="max-w-[480px] text-lead text-text md:pt-1">{c.body}</p>
        </div>

        {/* Story carousel */}
        <div className="mt-14">
          <Carousel>
            {c.stories.map((s) => (
              <StoryCard key={s.name} story={s} />
            ))}
          </Carousel>
        </div>

        {/* Promo cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {c.promos.map((p) => (
            <Promo key={p.title} promo={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
