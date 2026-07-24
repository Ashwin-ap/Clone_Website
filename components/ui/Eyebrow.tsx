import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Uppercase tracked label vs. inline sentence-case (e.g. the hero GDP line). */
  uppercase?: boolean;
};

export default function Eyebrow({ children, className = "", uppercase = false }: Props) {
  return (
    <p
      className={`text-eyebrow font-medium ${
        uppercase ? "uppercase tracking-[0.06em]" : ""
      } ${className}`}
    >
      {children}
    </p>
  );
}
