import type { ReactNode } from "react";
import { Expand } from "./icons";

type Props = {
  children: ReactNode;
  className?: string;
  /** Show the ⤢ expand glyph top-right (solution cards). */
  expand?: boolean;
  padded?: boolean;
};

export default function Card({ children, className = "", expand = false, padded = true }: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-line bg-white ${
        padded ? "p-6 md:p-8" : ""
      } ${className}`}
    >
      {expand && (
        <button
          type="button"
          aria-label="Expand"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-md text-text/60 transition-colors hover:bg-surface hover:text-ink"
        >
          <Expand />
        </button>
      )}
      {children}
    </div>
  );
}
