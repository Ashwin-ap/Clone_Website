"use client";

import { useState, type ReactNode } from "react";
import { Plus, Minus } from "./icons";

export type AccordionItem = {
  title: ReactNode;
  /** Optional leading brand tile (rendered on the left). */
  icon?: ReactNode;
  body?: ReactNode;
};

/**
 * Case-study accordion (URBN / Instacart / Le Monde): leading brand tile, title,
 * and a +/- toggle on the right, separated by dotted rules. All rows start
 * collapsed.
 */
export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="border-t border-dashed border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-dashed border-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center gap-4 py-5 text-left"
              aria-expanded={isOpen}
            >
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span className="min-w-0 flex-1 text-h3 font-normal text-ink">{item.title}</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-tint-lav text-brand">
                {isOpen ? <Minus /> : <Plus />}
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-6 pl-[60px] pr-12 text-body text-text">{item.body}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
