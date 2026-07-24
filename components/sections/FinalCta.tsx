import Button from "../ui/Button";
import IconBadge from "../ui/IconBadge";
import { finalCta as c } from "@/lib/content";

export default function FinalCta() {
  return (
    <section className="bg-surface">
      <div className="container-page py-20 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Heading */}
          <div>
            <h2 className="text-h2 font-normal text-ink">{c.heading}</h2>
            <p className="mt-4 max-w-[420px] text-lead text-text">{c.body}</p>
            <div className="mt-8">
              <Button href="#" variant="primary">
                {c.cta}
              </Button>
            </div>
          </div>

          {/* Side items */}
          {c.items.map((item, i) => (
            <div key={item.title} className="md:pt-1">
              <IconBadge className="mb-4">{["🏷", "</>"][i]}</IconBadge>
              <p className="text-body font-medium text-ink">{item.title}</p>
              <p className="mt-2 max-w-[220px] text-body text-text">{item.body}</p>
              <div className="mt-3">
                <Button href="#" variant="ghost">
                  {item.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
