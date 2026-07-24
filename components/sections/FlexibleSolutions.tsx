import Card from "../ui/Card";
import Button from "../ui/Button";
import TwoToneHeading from "../ui/TwoToneHeading";
import { flexibleSolutions as c } from "@/lib/content";
import {
  PaymentsMock,
  BillingMock,
  AgenticMock,
  IssuingMock,
  CryptoMock,
  ConnectMock,
} from "../mocks/SolutionMocks";

const mockFor: Record<string, React.ReactNode> = {
  payments: <PaymentsMock />,
  billing: <BillingMock />,
  agentic: <AgenticMock />,
  issuing: <IssuingMock />,
  crypto: <CryptoMock />,
  connect: <ConnectMock />,
};

const spanClass: Record<string, string> = {
  payments: "md:col-span-2",
  connect: "md:col-span-3",
};

export default function FlexibleSolutions() {
  return (
    <section id="products" className="section bg-white">
      <div className="container-page">
        <TwoToneHeading
          lead={c.headingLead}
          muted={c.headingMuted}
          className="max-w-[760px]"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {c.cards.map((card) => (
            <Card key={card.title} expand className={`${spanClass[card.mock] ?? ""} p-6 md:p-7`}>
              <h3 className="max-w-[520px] pr-10 text-h3 font-normal text-ink">{card.title}</h3>
              {mockFor[card.mock]}
            </Card>
          ))}
        </div>

        {/* AI banner */}
        <div className="relative mt-5 overflow-hidden rounded-xl bg-ink-alt">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, #0d1738 0%, #3b2a7a 42%, #7c3aed 62%, #ff6a3d 100%)",
            }}
          />
          {/* fibre-optic swirl suggestion */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "repeating-radial-gradient(120% 120% at 80% 60%, rgba(255,255,255,0.06) 0 2px, transparent 2px 10px)",
            }}
          />
          <div className="relative flex min-h-[300px] flex-col justify-between gap-8 p-8 md:p-12">
            <div className="max-w-[560px]">
              <h3 className="text-h2 font-normal text-white">{c.banner.heading}</h3>
              <div className="mt-6">
                <Button href="#" variant="white">
                  {c.banner.cta}
                </Button>
              </div>
            </div>
            <p className="self-end text-lead font-normal text-white">
              <span className="font-semibold italic">stripe</span> sessions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
