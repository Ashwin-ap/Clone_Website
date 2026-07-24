import Button from "../ui/Button";
import IconBadge from "../ui/IconBadge";
import Testimonial from "../ui/Testimonial";
import LogoStrip from "../ui/LogoStrip";
import ZenflowDashboard from "../mocks/ZenflowDashboard";
import { platforms as c } from "@/lib/content";

export default function Platforms() {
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

        {/* Dashboard demo */}
        <div className="mt-14">
          <ZenflowDashboard />
        </div>

        {/* Benefits */}
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {c.benefits.map((b, i) => (
            <div key={b.title}>
              <IconBadge className="mb-5">{["🚀", "📈", "🛡"][i]}</IconBadge>
              <p className="text-body">
                <span className="font-medium text-ink">{b.title}</span>{" "}
                <span className="text-text">{b.body}</span>
              </p>
              <div className="mt-4">
                <Button href="#" variant="ghost">
                  {b.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-24">
          <Testimonial
            quote={c.testimonial.quote}
            logo={<span className="text-[22px] font-semibold lowercase tracking-tight text-ink">mindbody</span>}
            name={c.testimonial.name}
            role={c.testimonial.role}
          />
        </div>

        {/* Logo strip */}
        <div className="mt-20 border-t border-line pt-12">
          <LogoStrip names={c.logos} />
        </div>
      </div>
    </section>
  );
}
