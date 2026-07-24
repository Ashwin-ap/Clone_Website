import type { ReactNode } from "react";

type Props = {
  /** First clause — rendered in ink (light bg) or white (dark bg). */
  lead: ReactNode;
  /** Continuation clause — rendered muted. */
  muted?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "h2" | "h3";
  /** Render the muted clause on its own line (e.g. "What's happening" headings). */
  stacked?: boolean;
  className?: string;
};

/**
 * Signature Stripe pattern: a heading whose first clause is bold ink/white and
 * whose continuation is a muted slate. On dark sections the muted clause uses
 * a light slate; on light sections it uses Dark Denim body colour.
 */
export default function TwoToneHeading({
  lead,
  muted,
  dark = false,
  as = "h2",
  size = "h2",
  stacked = false,
  className = "",
}: Props) {
  const Tag = as;
  const sizeClass = size === "hero" ? "text-hero" : size === "h3" ? "text-h3" : "text-h2";
  const leadColor = dark ? "text-white" : "text-ink";
  const mutedColor = dark ? "text-muted-dark" : "text-text";

  return (
    <Tag className={`${sizeClass} font-normal ${className}`}>
      <span className={leadColor}>{lead}</span>
      {muted != null &&
        (stacked ? (
          <span className={`block ${mutedColor}`}>{muted}</span>
        ) : (
          <span className={mutedColor}> {muted}</span>
        ))}
    </Tag>
  );
}
