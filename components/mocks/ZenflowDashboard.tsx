/**
 * Recreated "Zenflow" connected-platform dashboard demo with floating code
 * callouts, for the Platforms section. Stylised reconstruction of the
 * screenshot — not real Stripe Connect UI.
 */

function Callout({
  title,
  desc,
  code,
  arg,
  className = "",
}: {
  title: string;
  desc: string;
  code: string;
  arg: string;
  className?: string;
}) {
  return (
    <div className={`w-[300px] rounded-lg bg-white p-3 shadow-pop ${className}`}>
      <p className="text-[12px] font-medium text-ink">{title}</p>
      <p className="mb-2 text-[11px] leading-snug text-text">{desc}</p>
      <p className="rounded bg-[#0a0f2c] px-2 py-1.5 font-mono text-[11px]">
        <span className="text-white/80">{code}</span>
        <span className="text-[#7fd0ff]">create</span>
        <span className="text-white/80">(</span>
        <span className="text-[#ff9b7b]">&apos;{arg}&apos;</span>
        <span className="text-white/80">);</span>
      </p>
    </div>
  );
}

const PAYMENTS = [
  { amt: "₹2,519.99", status: "Succeeded", method: "Mastercard ••••1234", desc: "Single class" },
  { amt: "₹2,519.99", status: "Disputed", method: "Visa ••••4010", desc: "Single class" },
  { amt: "₹94,999.00", status: "Succeeded", method: "Klarna", desc: "Annual subscription" },
];

export default function ZenflowDashboard() {
  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* gradient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, #d8c2ff 0%, #f3a8d8 22%, #ffb37a 55%, #ffa63d 78%, #ff9500 100%)",
        }}
      />
      <div className="relative px-4 py-10 md:px-16 md:py-14">
        {/* Browser window */}
        <div className="mx-auto max-w-[860px] overflow-hidden rounded-lg bg-white shadow-pop">
          <div className="flex items-center gap-2 bg-[#fbe9d3] px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
            <span className="ml-3 flex-1 rounded bg-white/70 px-2 py-1 text-center text-[10px] text-text">
              dashboard.zenflow.com
            </span>
          </div>
          <div className="flex">
            {/* Sidebar */}
            <div className="hidden w-[150px] shrink-0 bg-[#3a0d4a] p-4 text-[12px] text-white/80 sm:block">
              <div className="mb-6 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[11px]">🪷</span>
                <span className="font-semibold text-white">Zenflow</span>
              </div>
              <nav className="space-y-3">
                <p>Home</p>
                <p className="font-medium text-[#ff8fc7]">Payments</p>
                <p>Reporting</p>
                <p>Settings</p>
              </nav>
            </div>
            {/* Main */}
            <div className="min-w-0 flex-1 p-4">
              <p className="mb-3 text-[13px] font-medium text-brand">Hello, Daybreak Yoga</p>
              <div className="mb-3 flex items-center justify-between rounded-md bg-[#fdeef4] px-3 py-2">
                <div className="text-[10px]">
                  <p className="font-medium text-ink">Action required</p>
                  <p className="text-text">
                    To make sure your business is supportable, we need to collect additional information.
                  </p>
                </div>
                <span className="ml-3 shrink-0 rounded bg-[#f9d5e4] px-2 py-1 text-[10px] text-[#9d2b5e]">
                  Add information
                </span>
              </div>
              <div className="mb-3 grid grid-cols-2 gap-3">
                <div className="rounded-md border border-line p-3">
                  <p className="text-[9px] text-text">Total balance</p>
                  <p className="text-[15px] font-medium text-ink">₹77,953.20</p>
                  <p className="text-[9px] text-text">
                    Available to pay out <span className="text-brand">₹32,471.00</span>
                  </p>
                  <span className="mt-2 block rounded bg-[#fde7f0] py-1 text-center text-[10px] text-[#9d2b5e]">Pay out</span>
                </div>
                <div className="rounded-md border border-line p-3">
                  <p className="text-[9px] text-text">Expires on 12 Jan</p>
                  <p className="text-[11px] font-medium text-ink">You&apos;re pre-qualified for up to ₹3,515,000 in financing</p>
                  <p className="text-[9px] text-text">If approved, you&apos;ll receive funds in as little as one to two business days.</p>
                  <span className="mt-2 block rounded bg-[#fde7f0] py-1 text-center text-[10px] text-[#9d2b5e]">Start application</span>
                </div>
              </div>
              <p className="mb-2 text-[12px] font-medium text-ink">Payments</p>
              <table className="w-full text-left text-[10px]">
                <thead className="text-text/60">
                  <tr>
                    <th className="font-normal">Amount</th>
                    <th className="font-normal">Status</th>
                    <th className="hidden font-normal sm:table-cell">Payment Method</th>
                    <th className="hidden font-normal sm:table-cell">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {PAYMENTS.map((p, i) => (
                    <tr key={i} className="border-t border-line/70">
                      <td className="py-1.5 text-ink">{p.amt}</td>
                      <td className="py-1.5">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] ${
                            p.status === "Succeeded" ? "bg-[#d7f5e3] text-[#0f7a4d]" : "bg-[#eceef2] text-text"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="hidden py-1.5 text-text sm:table-cell">{p.method}</td>
                      <td className="hidden py-1.5 text-text sm:table-cell">{p.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Floating callouts (desktop) */}
        <Callout
          title="Notification banner"
          desc="Show a banner listing required actions for risk and onboarding."
          code="stripeConnectInstance."
          arg="notification-banner"
          className="absolute right-6 top-16 hidden lg:block"
        />
        <Callout
          title="Payouts"
          desc="Show total balance and allow a connected account to initiate payouts."
          code="stripeConnectInstance."
          arg="payouts"
          className="absolute left-4 top-1/2 hidden lg:block"
        />
        <Callout
          title="Capital financing promotion"
          desc="Show a connected account's financing offer and allow them to apply."
          code="stripeConnectInstance."
          arg="capital-financing-promotion"
          className="absolute bottom-16 right-6 hidden lg:block"
        />
      </div>
    </div>
  );
}
