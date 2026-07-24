import FibreBurst from "../ui/FibreBurst";
import { backbone } from "@/lib/content";

export default function BackboneStats() {
  return (
    <section
      className="section relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d1738 0%, #1a1f52 55%, #4b3aa8 100%)" }}
    >
      {/* purple radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
        style={{ background: "radial-gradient(60% 100% at 50% 100%, rgba(124,92,255,0.55), transparent 70%)" }}
      />
      <FibreBurst className="pointer-events-none absolute bottom-0 left-1/2 h-[260px] w-[820px] -translate-x-1/2 opacity-80" />

      <div className="container-page relative">
        {/* brightness toggle (decorative) */}
        <div className="absolute right-0 top-2 flex h-8 w-8 items-center justify-center rounded-md text-white/50 ring-1 ring-white/15">
          ☀
        </div>

        <h2 className="mx-auto max-w-[720px] text-center text-h2 font-normal leading-tight text-[#6f78a6]">
          {backbone.heading}
        </h2>

        <div className="mt-16 grid grid-cols-2 gap-y-12 md:grid-cols-4 md:gap-8">
          {backbone.stats.map((s) => (
            <div key={s.value} className="px-2 text-center md:text-left">
              <div className="text-stat font-normal text-[#c9cee6]">{s.value}</div>
              <p className="mx-auto mt-3 max-w-[190px] text-small text-[#9aa2c6] md:mx-0">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
