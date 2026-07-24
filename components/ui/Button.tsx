import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "./icons";

type Variant = "primary" | "secondary" | "white" | "outline" | "secondaryDark" | "ghost" | "link";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  chevron?: boolean;
  className?: string;
  fullWidth?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-1 rounded-sm font-medium transition-colors duration-150 whitespace-nowrap";

const sizing = "h-10 px-4 text-body";

const variants: Record<Variant, string> = {
  // Solid brand purple, white text — primary CTA.
  primary: `${sizing} bg-brand text-white hover:bg-brand-hover`,
  // White pill with orange text — "Sign in" over the hero.
  secondary: `${sizing} bg-white text-accent shadow-card hover:bg-white/90`,
  // White pill with brand-purple text — e.g. "Watch now" on the AI banner.
  white: `${sizing} bg-white text-brand shadow-card hover:bg-white/90`,
  // White pill, brand text, hairline border — e.g. "Read the story".
  outline: `${sizing} bg-white text-brand border border-line hover:bg-surface`,
  // Transparent with white outline — used on dark sections.
  secondaryDark: `${sizing} bg-transparent text-white ring-1 ring-inset ring-white/40 hover:bg-white/10`,
  // Ghost link with brand colour — inline "Read the story ›".
  ghost: "text-brand font-medium hover:text-brand-hover",
  link: "text-brand font-medium hover:text-brand-hover",
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
  chevron = true,
  className = "",
  fullWidth = false,
}: Props) {
  const cls = `${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`;
  return (
    <Link href={href} className={cls}>
      <span>{children}</span>
      {chevron && <ChevronRight className="mt-[1px] shrink-0 opacity-90" />}
    </Link>
  );
}
