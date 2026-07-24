/**
 * Stripe's signature aurora/flame gradient (peach → pink → purple → blue →
 * orange). Recreated with layered blurred radial ellipses. `variant="hero"`
 * renders the light top-right flame; `variant="dark"` renders the navy section
 * glow used behind the stats/developer sections.
 */
export default function Aurora({ variant = "hero" }: { variant?: "hero" | "dark" }) {
  if (variant === "dark") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 h-[130%] w-[80%] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-70 blur-[90px]"
          style={{
            background:
              "radial-gradient(closest-side, rgba(99,91,255,0.55), rgba(99,91,255,0) 70%)",
          }}
        />
        <div
          className="absolute bottom-[-20%] left-1/2 h-[60%] w-[55%] -translate-x-1/2 rounded-full opacity-80 blur-[70px]"
          style={{
            background:
              "radial-gradient(closest-side, rgba(120,150,255,0.5), rgba(10,23,56,0) 70%)",
          }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -right-[6%] -top-[22%] h-[150%] w-[62%]">
        {/* Blue base petal */}
        <div
          className="absolute inset-0 rounded-[46%] blur-[46px] opacity-90"
          style={{
            background:
              "conic-gradient(from 210deg at 60% 40%, #a5b4fc 0deg, #c4b5fd 60deg, #f0abfc 130deg, #fb7185 200deg, #fdba74 260deg, #a5b4fc 360deg)",
            transform: "rotate(-18deg)",
          }}
        />
        {/* Warm pink/orange overlay */}
        <div
          className="absolute inset-[8%] rounded-[46%] blur-[42px] opacity-80 mix-blend-normal"
          style={{
            background:
              "radial-gradient(closest-side at 62% 55%, #ff6fd8 0%, #ff8fb1 34%, #ffb37a 62%, rgba(255,179,122,0) 80%)",
            transform: "rotate(12deg)",
          }}
        />
        {/* Bright orange edge */}
        <div
          className="absolute right-[-4%] top-[18%] h-[64%] w-[46%] rounded-[46%] blur-[38px] opacity-90"
          style={{
            background:
              "radial-gradient(closest-side, #ff8a3d 0%, #ffb347 45%, rgba(255,179,71,0) 78%)",
          }}
        />
      </div>
    </div>
  );
}
