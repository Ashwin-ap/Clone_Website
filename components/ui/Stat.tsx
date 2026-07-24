import type { ReactNode } from "react";

type Props = {
  value: ReactNode;
  label: ReactNode;
  dark?: boolean;
  /** Pink→purple gradient numbers used in the developer "Scale" stats. */
  gradient?: boolean;
  className?: string;
};

export default function Stat({ value, label, dark = false, gradient = false, className = "" }: Props) {
  return (
    <div className={className}>
      <div
        className={`text-stat font-normal ${
          gradient
            ? "bg-gradient-to-r from-[#FF6FD8] to-[#8B5CF6] bg-clip-text text-transparent"
            : dark
            ? "text-white"
            : "text-ink"
        }`}
      >
        {value}
      </div>
      <p className={`mt-3 text-small ${dark ? "text-muted-dark" : "text-text"}`}>{label}</p>
    </div>
  );
}
