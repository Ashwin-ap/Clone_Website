/**
 * Recreated product-UI mocks for the "Flexible solutions" bento cards.
 * These are stylised HTML/CSS reconstructions of the screenshots — not real
 * Stripe product UI. Kept lightweight and self-contained.
 */

function VisaMark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold italic tracking-tight text-[#1a1f71] ${className}`}>VISA</span>
  );
}

/* ---- 1. Accept & optimise payments: phone tap-to-pay + checkout ---- */
export function PaymentsMock() {
  return (
    <div className="relative mt-6 overflow-hidden rounded-md">
      {/* aurora backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, #efe9ff 0%, #f7d9c4 45%, #ffb37a 70%, #ff8a3d 100%)",
          opacity: 0.9,
        }}
      />
      <div className="relative flex items-stretch gap-4 p-5">
        {/* Phone */}
        <div className="hidden w-[168px] shrink-0 rounded-[26px] border-[6px] border-[#1a1a1a] bg-white shadow-pop sm:block">
          <div className="flex flex-col items-center px-4 pb-5 pt-6 text-center">
            <div className="mb-3 h-6 w-6 rounded-full border border-ink/20" />
            <p className="text-[11px] text-text">Showflix に支払う</p>
            <p className="my-1 text-[26px] font-medium text-ink">JP¥5,000</p>
            <p className="mb-4 text-[9px] leading-tight text-text/70">
              タップ、挿入、またはスワイプして支払う
            </p>
            <div className="w-full border-t border-line pt-3 text-[10px]">
              <div className="flex justify-between text-text">
                <span>ギフトカード</span>
                <span>JP¥5,000</span>
              </div>
              <div className="mt-1 flex justify-between font-medium text-ink">
                <span>合計</span>
                <span>JP¥5,000</span>
              </div>
            </div>
            <button className="mt-4 w-full rounded-md bg-brand py-2 text-[11px] font-medium text-white">
              続行
            </button>
          </div>
        </div>

        {/* Checkout browser */}
        <div className="min-w-0 flex-1 overflow-hidden rounded-lg bg-white shadow-pop">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="ml-3 flex-1 rounded bg-surface px-2 py-1 text-center text-[10px] text-text/70">
              showflixapp.com/checkout
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-3 text-[13px] font-semibold tracking-wide text-ink">SHOWFLIX</p>
              <p className="mb-1 text-[9px] text-text">メールアドレス</p>
              <div className="mb-3 rounded border border-line px-2 py-1.5 text-[10px] text-ink">
                taro.yamada@example.com
              </div>
              <div className="mb-3 flex gap-2">
                <span className="flex-1 rounded bg-[#00d66f] py-1.5 text-center text-[10px] font-semibold text-white">
                  ◗ link
                </span>
                <span className="flex-1 rounded bg-black py-1.5 text-center text-[10px] font-semibold text-white">
                   Pay
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="rounded border border-brand/60 bg-white px-2 py-1.5 text-[10px] text-text">
                  カード番号
                </div>
                <div className="flex gap-1.5">
                  <div className="flex-1 rounded border border-line px-2 py-1.5 text-[10px] text-text/60">
                    有効期限
                  </div>
                  <div className="flex-1 rounded border border-line px-2 py-1.5 text-[10px] text-text/60">
                    セキュリティコード
                  </div>
                </div>
              </div>
              <button className="mt-3 w-full rounded-md bg-brand py-1.5 text-[11px] font-medium text-white">
                続行
              </button>
            </div>
            <div className="hidden border-l border-line pl-4 text-[10px] md:block">
              <p className="mb-3 font-medium text-ink">注文概要</p>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-8 w-8 rounded bg-gradient-to-br from-[#ff6fd8] to-[#8b5cf6]" />
                <span className="text-text">ストリーミング月次サブスクリプション</span>
              </div>
              <div className="space-y-1 text-text">
                <div className="flex justify-between">
                  <span>小計</span>
                  <span>JP¥1,886</span>
                </div>
                <div className="flex justify-between">
                  <span>JCT</span>
                  <span>JP¥189</span>
                </div>
                <div className="flex justify-between border-t border-line pt-1 font-medium text-ink">
                  <span>合計</span>
                  <span>JP¥2,075</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- 2. Enable any billing model ---- */
export function BillingMock() {
  return (
    <div className="relative mt-6 overflow-hidden rounded-md pb-10">
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(180deg, transparent, #ffd9a8 80%, #ffb055)" }}
      />
      <div className="relative rounded-lg bg-white p-4 shadow-pop">
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-tint-lav text-brand">◑</span>
          <div className="leading-tight">
            <p className="text-[12px] font-medium text-ink">Pro Plan</p>
            <p className="text-[10px] text-text">Billed monthly</p>
          </div>
        </div>
        <p className="text-[11px] font-medium text-ink">Tokens</p>
        <p className="mb-3 text-[10px] text-text">₹0.95 per 1,000 units</p>
        <p className="mb-1 flex items-center gap-1 text-[10px] text-text">◷ Usage meter</p>
        <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-brand to-tint-lav" />
      </div>
      <div className="relative mt-3 rounded-lg bg-white p-4 shadow-card">
        <p className="text-[10px] text-text">Tokens used in the last 30 days</p>
        <p className="text-[14px] font-medium text-ink">1,500,000,000</p>
      </div>
    </div>
  );
}

/* ---- 3. Agentic commerce ---- */
export function AgenticMock() {
  return (
    <div className="relative mt-6 overflow-hidden rounded-md">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 0%, #fbe4f0, #fdeef6 60%, #fff)" }}
      />
      <div className="relative space-y-2 p-4">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-white px-3 py-2 text-[11px] text-ink shadow-card">
          I&apos;m refreshing my wardrobe. Can you recommend some cosy, comfortable basics in size M?
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-[11px] text-ink shadow-card">
          Absolutely. Here are a few comfy essentials that pair well and could be a good starting point:
        </div>
        <div className="rounded-xl bg-white p-3 shadow-card">
          <div className="grid grid-cols-2 gap-2">
            {[
              { n: "Deluxe Shirt", d: "Blue - Medium", p: "₹2,470.00", c: "from-[#3b82f6] to-[#60a5fa]" },
              { n: "Essential Hoodie", d: "Navy - Medium", p: "₹4,560.00", c: "from-[#1e293b] to-[#334155]" },
            ].map((x) => (
              <div key={x.n} className="overflow-hidden rounded-lg border border-line">
                <div className={`h-14 bg-gradient-to-br ${x.c}`} />
                <div className="p-2">
                  <p className="text-[10px] font-medium text-ink">{x.n}</p>
                  <p className="text-[9px] text-text">{x.d}</p>
                  <p className="text-[10px] font-medium text-ink">{x.p}</p>
                  <p className="text-[8px] text-text/60">Cartsy</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-2 w-full rounded-md bg-surface py-1.5 text-[11px] font-medium text-brand">
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---- 4. Card issuing ---- */
export function IssuingMock() {
  return (
    <div className="relative mt-6 flex h-[220px] items-center justify-center overflow-hidden rounded-md">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #efe6ff, #ffe0ec 50%, #ffd9c9)" }}
      />
      <div
        className="relative h-[150px] w-[240px] rotate-[-8deg] rounded-2xl shadow-pop"
        style={{ background: "linear-gradient(115deg, #7c5cff, #ff6fd8 45%, #ff8a5b 100%)" }}
      >
        <div className="absolute left-5 top-6 h-8 w-10 rounded bg-white/80" />
        <div className="absolute right-5 top-6 flex gap-0.5">
          <span className="block h-3 w-3 rounded-full border border-white/70" />
        </div>
        <VisaMark className="absolute bottom-4 right-5 text-[18px] text-white" />
      </div>
    </div>
  );
}

/* ---- 5. Stablecoins / crypto ---- */
export function CryptoMock() {
  return (
    <div className="relative mt-6 flex h-[220px] items-center justify-center overflow-hidden rounded-md">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(100% 80% at 70% 30%, #e7eaff, #f4f0ff 60%, #fff)" }}
      />
      <div className="relative flex items-center gap-3">
        {[
          { s: "$", c: "from-[#2775ca] to-[#4f9cf9]", r: "rotate-[-10deg]" },
          { s: "₮", c: "from-[#26a17b] to-[#4fd1a5]", r: "rotate-[6deg] scale-110" },
          { s: "◈", c: "from-[#7c5cff] to-[#a78bfa]", r: "rotate-[12deg]" },
        ].map((x, i) => (
          <div
            key={i}
            className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${x.c} text-2xl font-semibold text-white shadow-pop ${x.r}`}
          >
            {x.s}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- 6. Embed payments: Daybreak order card + Zenflow table ---- */
const ACCOUNTS = [
  { n: "Vital Flow", c: "Canada", bal: "₹793,060.00", vol: "₹6,798,483.10", i: "#22c55e" },
  { n: "Daybreak Yoga", c: "United States", bal: "₹142,690.00", vol: "₹748,600.00", i: "#7c5cff" },
  { n: "Sacred Space", c: "UK", bal: "₹118,465.00", vol: "₹2,334,063.55", i: "#f59e0b" },
  { n: "Jackson Hot Yoga", c: "Australia", bal: "₹347,700.00", vol: "₹1,201,113.50", i: "#ef4444" },
  { n: "Harmony Flow", c: "United States", bal: "₹2,938,350.00", vol: "₹27,993,616.75", i: "#ec4899" },
  { n: "Balance at Brunch", c: "Canada", bal: "₹31,825.00", vol: "₹346,784.20", i: "#3b82f6" },
  { n: "Breathline Studio", c: "United States", bal: "₹213,275.00", vol: "₹817,760.00", i: "#64748b" },
  { n: "Quiet Fire Yoga", c: "UK", bal: "₹36,860.00", vol: "₹149,042.65", i: "#f97316" },
];

export function ConnectMock() {
  return (
    <div className="relative mt-6 overflow-hidden rounded-md">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(110deg, #fce7f3 0%, #f3e8ff 40%, #ede9fe 100%)" }}
      />
      <div className="relative flex items-start gap-0 p-5">
        {/* Order card, overlapping */}
        <div className="z-10 -mr-8 mt-10 hidden w-[240px] shrink-0 rounded-xl bg-white p-4 shadow-pop lg:block">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#7c5cff] to-[#a78bfa] text-[11px] text-white">
              ☯
            </span>
            <span className="text-[12px] font-semibold text-ink">Daybreak Yoga</span>
          </div>
          <p className="text-[11px] font-medium text-ink">Order Summary</p>
          <p className="mb-3 text-[10px] text-text">Unlimited yoga subscription</p>
          <div className="mb-2 flex items-center justify-between text-[10px]">
            <span className="rounded bg-surface px-1.5 py-0.5 text-text">Yearly · save 25% ▾</span>
            <span className="text-text">US$999.00 /year</span>
          </div>
          <div className="mb-3 flex items-center justify-between border-t border-line pt-2 text-[11px] font-medium text-ink">
            <span>Billed now</span>
            <span>US$999.00</span>
          </div>
          <div className="mb-1.5 flex items-center justify-between rounded-md border border-brand px-2 py-1.5 text-[10px] text-ink">
            <span>◉ Card</span>
            <VisaMark className="text-[10px]" />
          </div>
          <div className="mb-3 flex items-center justify-between rounded-md border border-line px-2 py-1.5 text-[10px] text-text">
            <span>○ Klarna</span>
            <span className="rounded bg-[#ffb3c7] px-1 text-[9px] font-bold text-black">K.</span>
          </div>
          <button className="w-full rounded-md bg-tint-lav py-2 text-[11px] font-medium text-brand">
            Pay US$999.00
          </button>
        </div>

        {/* Zenflow dashboard */}
        <div className="min-w-0 flex-1 overflow-hidden rounded-lg bg-white shadow-pop">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="ml-3 flex-1 rounded bg-surface px-2 py-1 text-center text-[10px] text-text/70">
              dashboard.zenflow.com
            </span>
          </div>
          <div className="p-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#fce7f3] text-[11px]">🪷</span>
              <span className="text-[12px] font-semibold text-ink">Zenflow</span>
            </div>
            <p className="mb-3 text-[13px] font-medium text-ink">Connected Accounts</p>
            <table className="w-full text-left text-[10px]">
              <thead className="text-text/60">
                <tr className="border-b border-line">
                  <th className="pb-2 font-normal">Accounts</th>
                  <th className="pb-2 font-normal">Account country</th>
                  <th className="hidden pb-2 font-normal sm:table-cell">Payment balance (INR)</th>
                  <th className="hidden pb-2 font-normal sm:table-cell">Volume (USD)</th>
                </tr>
              </thead>
              <tbody>
                {ACCOUNTS.map((a) => (
                  <tr key={a.n} className="border-b border-line/70">
                    <td className="py-1.5">
                      <span className="flex items-center gap-1.5">
                        <span className="h-3.5 w-3.5 rounded-full" style={{ background: a.i }} />
                        <span className="text-ink">{a.n}</span>
                      </span>
                    </td>
                    <td className="py-1.5 text-text">{a.c}</td>
                    <td className="hidden py-1.5 text-text sm:table-cell">{a.bal}</td>
                    <td className="hidden py-1.5 text-text sm:table-cell">{a.vol}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
