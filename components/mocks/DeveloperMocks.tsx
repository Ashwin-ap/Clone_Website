/**
 * Mocks for the dark developer/infrastructure section: systems diagram,
 * flowing "scale" wave, and the three integration-path card visuals.
 */

/* ---- Connect to existing systems: node diagram ---- */
function Pill({ children, bright = false }: { children: React.ReactNode; bright?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md px-3 py-1.5 text-[12px] font-medium ${
        bright ? "bg-brand text-white" : "bg-[#2a2f66] text-white/85"
      }`}
    >
      {children}
    </span>
  );
}

export function SystemsDiagram() {
  return (
    <div className="relative overflow-hidden rounded-lg">
      {/* dotted grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative flex flex-col items-center gap-6 py-10">
        {/* top row */}
        <div className="flex flex-wrap justify-center gap-2">
          {["ERP", "CRM", "Subscriptions", "Legacy billing", "Booking system"].map((n) => (
            <Pill key={n}>{n}</Pill>
          ))}
        </div>
        {/* connectors row */}
        <div className="flex w-full max-w-[560px] items-center justify-between px-6">
          <Pill bright>SDK</Pill>
          <Pill bright>Event Destinations</Pill>
        </div>
        {/* center row */}
        <div className="flex w-full items-center justify-center gap-4">
          <div className="hidden items-center gap-4 md:flex">
            <div className="grid grid-cols-2 gap-1 rounded-md border border-dashed border-white/20 p-1">
              {["#00a1e0", "#212121", "#0f9d58", "#ff0000"].map((c, i) => (
                <span key={i} className="flex h-8 w-8 items-center justify-center rounded bg-white text-[9px]" style={{ color: c }}>
                  ●
                </span>
              ))}
            </div>
            <Pill>App Marketplace ↗</Pill>
          </div>
          <span className="flex h-16 w-20 items-center justify-center rounded-lg bg-[#1a1f52] text-[13px] font-semibold italic text-white ring-1 ring-white/20">
            stripe
          </span>
          <div className="hidden items-center gap-4 md:flex">
            <Pill>Data Pipeline</Pill>
            <span className="flex h-9 w-9 items-center justify-center rounded bg-[#29b5e8] text-white">❄</span>
          </div>
        </div>
        {/* orchestration */}
        <Pill bright>Orchestration</Pill>
        <div className="flex gap-2">
          {["PSP", "PSP", "PSP", "PSP"].map((n, i) => (
            <span key={i} className="flex h-10 w-12 items-center justify-center rounded-md bg-[#2a2f66] text-[11px] font-medium text-white/85">
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- Scale wave ---- */
export function ScaleWave({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none overflow-hidden ${className}`}>
      <div
        className="h-full w-full"
        style={{
          background:
            "radial-gradient(120% 80% at 30% 50%, rgba(255,150,180,0.55), transparent 45%), radial-gradient(120% 90% at 70% 45%, rgba(124,92,255,0.75), transparent 55%)",
          filter: "blur(6px)",
          transform: "rotate(-8deg) scale(1.2)",
        }}
      />
    </div>
  );
}

/* ---- Don't code: chat + QR ---- */
export function NoCodeMock() {
  return (
    <div className="flex gap-3 p-4">
      <div className="flex-1 space-y-2">
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#2a2f66] px-3 py-2 text-[10px] text-white/85">
          Hi, I&apos;m looking for a simple day cream with SPF?
        </div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-3 py-2 text-[10px] text-white">
          Sure, in that case, I&apos;d recommend our pure glow cream!
        </div>
        <div className="ml-auto max-w-[90%] rounded-lg bg-[#2a2f66] px-2 py-1.5 text-[9px] text-[#8ab4ff]">
          https://buy.stripe.com/test_eVa3do4ll…
        </div>
      </div>
      <div className="w-[120px] shrink-0 rounded-lg bg-[#1a1f52] p-3 text-center">
        <p className="text-[10px] text-white/70">Pure glow cream</p>
        <p className="mb-2 text-[13px] font-semibold text-white">₹1,899.99</p>
        <div className="mx-auto mb-1 h-[70px] w-[70px] bg-white p-1">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "repeating-conic-gradient(#000 0% 25%, #fff 0% 50%)",
              backgroundSize: "9px 9px",
            }}
          />
        </div>
        <p className="text-[9px] text-white/60">Scan to pay</p>
      </div>
    </div>
  );
}

/* ---- Pre-integrated platform: logo grid ---- */
const TILES = [
  "#6d5bf8", "#111", "#7a45ff", "#95bf47", "#e01e5a",
  "#ffffff", "#ff6d3f", "#146ef5", "#f06a35", "#00b389",
  "#1a73e8", "#2ea44f", "#8b8b8b", "#5b3fd6", "#1f2a44",
];
export function DirectoryGrid() {
  return (
    <div className="grid grid-cols-5 gap-2 p-4">
      {TILES.map((c, i) => (
        <span
          key={i}
          className="flex aspect-square items-center justify-center rounded-lg text-[10px] font-bold text-white shadow-card"
          style={{ background: c, color: c === "#ffffff" ? "#111" : "#fff" }}
        >
          {["◇", "▤", "woo", "▲", "◆", "WIX", "h", "W", "◈", "○", "✦", "F", "m", "◉", "XC"][i]}
        </span>
      ))}
    </div>
  );
}

/* ---- Build your own: code editor ---- */
export function CodeEditorMock() {
  return (
    <div className="overflow-hidden rounded-lg bg-[#0a0f2c] font-mono text-[11px] leading-5">
      <div className="p-4">
        <div className="flex gap-3">
          <span className="text-white/25">1</span>
          <span>
            <span className="text-white/85">const </span>
            <span className="text-[#7fd0ff]">stripe</span>
            <span className="text-white/85"> = </span>
            <span className="text-[#b78bff]">require</span>
            <span className="text-white/85">(</span>
            <span className="text-[#ff9b7b]">&apos;stripe&apos;</span>
            <span className="text-white/85">)(</span>
          </span>
        </div>
        <div className="flex gap-3">
          <span className="text-white/25">2</span>
          <span className="pl-3 text-[#ff9b7b]">&apos;sk_test_abc123&apos;</span>
        </div>
        <div className="flex gap-3">
          <span className="text-white/25">3</span>
          <span className="text-white/85">);</span>
        </div>
        <div className="flex gap-3">
          <span className="text-white/25">4</span>
          <span>
            <span className="text-[#b78bff]">await </span>
            <span className="text-[#7fd0ff]">stripe</span>
            <span className="text-white/85">.</span>
          </span>
        </div>
        {/* autocomplete */}
        <div className="ml-8 mt-1 w-[150px] overflow-hidden rounded bg-[#1a2050] text-[10px]">
          {["accountLinks", "accounts", "applePayDomains", "applicationFees", "balances"].map((x) => (
            <p key={x} className={`px-2 py-1 ${x === "applePayDomains" ? "bg-brand text-white" : "text-white/80"}`}>
              {x}
            </p>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 bg-[#141a45] px-3 py-1 text-[9px] text-white/60">
        <span className="rounded bg-brand px-1.5 text-white">NORMAL</span>
        <span className="text-[#7fd0ff]">›</span> server.js
        <span className="ml-auto">6/6 ln : 4</span>
      </div>
      <div className="px-4 py-2 text-[10px]">
        <p className="text-white/70">$ node server.js &amp;&amp; stripe listen</p>
        <p className="text-[#7fd0ff]">&gt; Ready! Waiting for requests…</p>
      </div>
    </div>
  );
}
