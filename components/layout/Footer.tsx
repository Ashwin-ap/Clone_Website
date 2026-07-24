"use client";

import { useState } from "react";
import Link from "next/link";
import StripeLogo from "../ui/StripeLogo";
import { Globe, CaretDown } from "../ui/icons";
import { footer } from "@/lib/content";

type Col = (typeof footer.columns)[number];

function LinkList({ heading, links }: { heading: string; links: string[] }) {
  return (
    <div>
      <h4 className="mb-4 text-small font-medium text-ink">{heading}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l}>
            <Link href="#" className="text-small text-text transition-colors hover:text-brand">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Column({ col }: { col: Col }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line py-4 md:border-0 md:py-0">
      {/* Mobile: collapsible heading */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between md:pointer-events-none"
      >
        <span className="text-small font-medium text-ink">{col.heading}</span>
        <CaretDown className={`opacity-50 transition-transform md:hidden ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`${open ? "block" : "hidden"} pt-4 md:block md:pt-0`}>
        <ul className="space-y-2.5 md:mt-4">
          {col.links.map((l) => (
            <li key={l}>
              <Link href="#" className="text-small text-text transition-colors hover:text-brand">
                {l}
              </Link>
            </li>
          ))}
        </ul>
        {col.extra && (
          <div className="mt-8">
            <LinkList heading={col.extra.heading} links={col.extra.links} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-footer">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-0 md:grid-cols-4 md:gap-8">
          {footer.columns.map((col) => (
            <Column key={col.heading} col={col} />
          ))}
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
          <div className="flex items-center gap-6">
            <StripeLogo height={26} className="text-ink" />
            <span className="inline-flex items-center gap-1.5 text-small font-medium text-brand">
              <Globe /> {footer.locale}
            </span>
          </div>
          <p className="text-small text-text">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
