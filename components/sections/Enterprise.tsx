import TwoToneHeading from "../ui/TwoToneHeading";
import Button from "../ui/Button";
import Accordion from "../ui/Accordion";
import IconBadge from "../ui/IconBadge";
import { enterprise as c } from "@/lib/content";

/* Small brand tiles used by the case-study accordion. */
function Tile({ children, bg, fg = "#fff" }: { children: React.ReactNode; bg: string; fg?: string }) {
  return (
    <span
      className="flex h-10 w-10 items-center justify-center rounded-md text-[13px] font-bold"
      style={{ background: bg, color: fg }}
    >
      {children}
    </span>
  );
}

const accordionItems = [
  {
    icon: <Tile bg="#000">URBN</Tile>,
    title: c.accordion[0].title,
    body: "URBN — parent of Anthropologie, Urban Outfitters and Free People — unified online and in-store payments on Stripe. Read the story ›",
  },
  {
    icon: (
      <Tile bg="#faf3e0" fg="#000">
        🥕
      </Tile>
    ),
    title: c.accordion[1].title,
    body: "Instacart uses Stripe to power fast, reliable grocery delivery payments at scale. Read the story ›",
  },
  {
    icon: <Tile bg="#000">M</Tile>,
    title: c.accordion[2].title,
    body: "Le Monde improved local and international payment acceptance for its subscribers with Stripe. Read the story ›",
  },
];

export default function Enterprise() {
  return (
    <section id="solutions" className="section bg-white">
      <div className="container-page">
        {/* Lead */}
        <TwoToneHeading lead={c.headingLead} muted={c.headingMuted} className="max-w-[780px]" />

        {/* Sub-block */}
        <div className="mt-16 grid gap-8 border-t border-line pt-16 md:grid-cols-2">
          <div>
            <h3 className="max-w-[420px] text-h3 font-normal text-ink">{c.sub.title}</h3>
            <div className="mt-6">
              <Button href="#" variant="primary">
                {c.sub.cta}
              </Button>
            </div>
          </div>
          <p className="max-w-[480px] text-lead text-text md:pt-1">{c.sub.body}</p>
        </div>

        {/* Hertz featured */}
        <div className="mt-16">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Tile bg="#ffd400" fg="#000">
                <span className="italic">H</span>
              </Tile>
              <h3 className="text-h3 font-normal text-ink">{c.hertz.title}</h3>
            </div>
            <Button href="#" variant="outline" className="hidden sm:inline-flex">
              {c.hertz.cta}
            </Button>
          </div>

          {/* Aerial road placeholder */}
          <div
            className="relative h-[280px] overflow-hidden rounded-lg md:h-[420px]"
            style={{
              background:
                "linear-gradient(115deg, #3d5a34 0%, #4a6b3e 18%, #6b7280 40%, #565b63 60%, #4a6b3e 82%, #3d5a34 100%)",
            }}
          >
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  "repeating-linear-gradient(70deg, rgba(255,255,255,0.5) 0 3px, transparent 3px 22px)",
                maskImage: "linear-gradient(70deg, transparent 30%, black 45%, black 55%, transparent 70%)",
              }}
            />
          </div>

          {/* Stats */}
          <div className="mt-6 grid gap-6 border-b border-dashed border-line pb-10 md:grid-cols-3">
            {c.hertz.stats.map((s) => (
              <p key={s.label} className="text-body">
                <span className="text-h3 font-normal text-ink">{s.value}</span>{" "}
                <span className="text-text">{s.label}</span>
              </p>
            ))}
            <p className="text-body md:col-span-1">
              <span className="font-medium text-ink">Products used</span>{" "}
              <span className="text-text">Payments, Terminal, Connect, Radar and Stripe Sigma</span>
            </p>
          </div>
        </div>

        {/* Case-study accordion */}
        <div className="mt-8">
          <Accordion items={accordionItems} />
        </div>

        {/* Experts */}
        <div className="mt-20">
          <h3 className="text-h2 font-normal text-ink">{c.experts.heading}</h3>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {c.experts.cols.map((col, i) => (
              <div key={col.title}>
                <IconBadge className="mb-5">{["▦", "⧉", "◎"][i]}</IconBadge>
                <p className="text-body">
                  <span className="font-medium text-ink">{col.title}.</span>{" "}
                  <span className="text-text">
                    {
                      [
                        "Get tailored guidance from Stripe on implementation, complex integrations, or major migrations.",
                        "Work with a Stripe consulting partner that can integrate and deploy Stripe solutions on your behalf.",
                        "Receive ongoing assistance and day-to-day support for technical questions with tiered plans based on your needs.",
                      ][i]
                    }
                  </span>
                </p>
                <div className="mt-4">
                  <Button href="#" variant="ghost">
                    {col.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
