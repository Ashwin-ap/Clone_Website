import type { ReactNode } from "react";
import Button from "./Button";

type Props = {
  quote: ReactNode;
  logo?: ReactNode;
  name: string;
  role: string;
  href?: string;
  linkLabel?: string;
};

export default function Testimonial({ quote, logo, name, role, href = "#", linkLabel = "Read the story" }: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {logo && <div className="mb-8 flex justify-center text-ink/70">{logo}</div>}
      <blockquote className="text-h3 font-normal leading-snug text-ink">“{quote}”</blockquote>
      <p className="mt-8 text-body text-text">
        {name}, {role}
      </p>
      <div className="mt-4 flex justify-center">
        <Button href={href} variant="ghost">
          {linkLabel}
        </Button>
      </div>
    </div>
  );
}
