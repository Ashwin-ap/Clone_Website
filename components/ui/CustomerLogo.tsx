/**
 * Monochrome recreations of the customer wordmarks shown in Stripe's logo
 * strips. They inherit `currentColor`, so a parent can render them grey on
 * light sections or white on dark ones. These are stylised approximations of
 * each brand's wordmark, not the official trademarked logos.
 */

function Triangle() {
  return (
    <svg width="15" height="13" viewBox="0 0 15 13" className="mr-1 inline-block align-middle">
      <path d="M7.5 0 15 13H0z" fill="currentColor" />
    </svg>
  );
}

function Flame() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" className="mr-1 inline-block align-middle">
      <path
        d="M7 0C7 4 3 5 3 9a4 4 0 0 0 8 0c0-2-1-3-1-3s0 1.5-1 1.5S8 6 8 4.5 7 0 7 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

const map: Record<string, React.ReactNode> = {
  Marriott: (
    <span className="flex flex-col items-center leading-none">
      <span className="text-[15px]">Ⓜ</span>
      <span className="mt-0.5 text-[10px] font-medium tracking-[0.18em]">MARRIOTT</span>
    </span>
  ),
  Figma: <span className="text-[22px] font-normal tracking-tight">Figma</span>,
  Woo: <span className="text-[22px] font-extrabold lowercase tracking-tight">woo</span>,
  Vercel: (
    <span className="inline-flex items-center text-[21px] font-semibold tracking-tight">
      <Triangle />
      Vercel
    </span>
  ),
  Uber: <span className="text-[22px] font-bold tracking-tight">Uber</span>,
  Anthropic: <span className="text-[17px] font-medium tracking-[0.02em]">ANTHROP\C</span>,
  Lightspeed: (
    <span className="inline-flex items-center text-[19px] font-semibold lowercase tracking-tight">
      <Flame />
      lightspeed
    </span>
  ),
  OpenAI: <span className="text-[20px] font-medium tracking-tight">OpenAI</span>,
  Amazon: <span className="text-[21px] font-semibold lowercase tracking-tight">amazon</span>,
  NVIDIA: <span className="text-[16px] font-semibold tracking-[0.02em]">NVIDIA</span>,
  Ford: <span className="text-[22px] font-bold italic tracking-tight">Ford</span>,
  Google: <span className="text-[21px] font-medium tracking-tight">Google</span>,
  Shopify: <span className="text-[20px] font-semibold tracking-tight">shopify</span>,
  Coinbase: <span className="text-[19px] font-semibold lowercase tracking-tight">coinbase</span>,
  Mindbody: <span className="text-[20px] font-semibold lowercase tracking-tight">mindbody</span>,
  Jobber: <span className="text-[21px] font-bold tracking-tight">Jobber</span>,
  Substack: <span className="text-[20px] font-semibold tracking-tight">Substack</span>,
  Ramp: <span className="text-[21px] font-bold tracking-tight">Ramp</span>,
  Cursor: <span className="text-[20px] font-medium tracking-tight">Cursor</span>,
};

export default function CustomerLogo({ name }: { name: string }) {
  return <>{map[name] ?? <span className="text-[20px] font-medium">{name}</span>}</>;
}
