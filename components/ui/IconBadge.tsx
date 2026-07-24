import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Small rounded-square purple-tinted icon container for feature trios. */
export default function IconBadge({ children, className = "" }: Props) {
  return (
    <span
      className={`inline-flex h-9 w-9 items-center justify-center rounded-md bg-tint-lav text-brand ${className}`}
    >
      {children}
    </span>
  );
}
