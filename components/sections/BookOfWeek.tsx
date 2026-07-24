import TwoToneHeading from "../ui/TwoToneHeading";
import { bookOfWeek as c } from "@/lib/content";

function BookCover() {
  return (
    <div className="mx-auto w-[260px] overflow-hidden rounded-sm bg-[#f3ead6] shadow-pop">
      {/* top portrait band */}
      <div className="flex h-[150px] items-end justify-center gap-1 bg-gradient-to-b from-[#dfd3c3] to-[#cbb89f] px-4">
        <div className="h-[120px] w-16 rounded-t-sm bg-[#3a3550]" />
        <div className="h-[100px] w-16 rounded-t-sm bg-[#8a6d5a]" />
      </div>
      {/* title plate */}
      <div className="border-y-2 border-[#b89a5a] bg-[#f6efdd] px-4 py-4 text-center">
        <p className="font-serif text-[17px] leading-tight text-[#1a2540]" style={{ fontFamily: "Georgia, serif" }}>
          Passionate Mothers,<br />Powerful Sons
        </p>
        <p className="mt-2 text-[8px] uppercase tracking-wide text-[#425466]">
          The Lives of Jennie Jerome Churchill<br />and Sara Delano Roosevelt
        </p>
        <p className="mt-3 text-[11px] tracking-[0.25em] text-[#1a2540]">CHARLOTTE GRAY</p>
      </div>
      {/* bottom band */}
      <div className="h-[80px] bg-[#1a1a1a]" />
    </div>
  );
}

export default function BookOfWeek() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        <div className="relative">
          <TwoToneHeading lead={c.heading} muted={c.headingMuted} stacked />
          {/* Library of Stripe seal */}
          <div className="absolute right-0 top-0 hidden h-24 w-20 flex-col items-center justify-center rounded-full border border-line text-center md:flex">
            <span className="text-[22px] text-ink/70">❦</span>
            <span className="mt-1 text-[7px] italic text-text">The Library<br />of Stripe</span>
          </div>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-lg bg-surface md:grid-cols-2">
          {/* Book panel */}
          <div className="flex items-center justify-center bg-ink px-6 py-14">
            <BookCover />
          </div>
          {/* Details */}
          <div className="px-8 py-12 md:px-12">
            <h3 className="text-h3 font-normal text-ink">{c.book.title}: {c.book.subtitle}</h3>
            <p className="mt-1 text-h3 font-normal text-text">{c.book.author}</p>
            <p className="mt-6 max-w-[460px] text-body text-text">
              Jennie Jerome Churchill and Sara Delano Roosevelt were wealthy American women largely excluded
              from formal power, yet each raised a son who would lead his country through war. Gray&apos;s parallel
              biography shows how influence travels through families and networks, and how power can be exercised
              from positions that history tends to treat as peripheral.
            </p>
            <p className="mt-8 max-w-[380px] text-small text-text">{c.body}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {c.chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-small text-ink"
                >
                  <span className="h-5 w-5 rounded bg-ink" />
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
