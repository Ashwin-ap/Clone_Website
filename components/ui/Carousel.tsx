"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "./icons";

type Props = {
  children: ReactNode;
  /** Header rendered to the left of the arrow controls. */
  header?: ReactNode;
  className?: string;
  controlsClassName?: string;
  dark?: boolean;
};

/**
 * Horizontal scroll-snap carousel with ←/→ buttons. Children should be the
 * slides; each slide sizes itself. Arrows scroll by ~one viewport of the track.
 */
export default function Carousel({
  children,
  header,
  className = "",
  controlsClassName = "",
  dark = false,
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.85), behavior: "smooth" });
  };

  const btnBase =
    "flex h-10 w-10 items-center justify-center rounded-lg border transition-colors disabled:opacity-30 disabled:cursor-default";
  const btnTheme = dark
    ? "border-white/25 text-white hover:bg-white/10"
    : "border-line text-brand hover:bg-tint-lav";

  return (
    <div className={className}>
      <div className={`mb-8 flex items-end justify-between gap-6 ${controlsClassName}`}>
        <div className="min-w-0">{header}</div>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            aria-label="Previous"
            className={`${btnBase} ${btnTheme}`}
            onClick={() => scrollBy(-1)}
            disabled={atStart}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            aria-label="Next"
            className={`${btnBase} ${btnTheme}`}
            onClick={() => scrollBy(1)}
            disabled={atEnd}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 md:mx-0 md:px-0"
      >
        {children}
      </div>
    </div>
  );
}
