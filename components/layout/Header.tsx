"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StripeLogo from "../ui/StripeLogo";
import Button from "../ui/Button";
import { CaretDown, Hamburger, Close } from "../ui/icons";
import { nav } from "@/lib/content";

// In-page anchors where a matching section exists; others stay inert.
const navHref: Record<string, string> = {
  Products: "#products",
  Solutions: "#solutions",
  Developers: "#developers",
  Resources: "#",
  Pricing: "#",
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen ? "bg-white/95 backdrop-blur border-b border-line" : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-[68px] items-center justify-between">
        {/* Left: logo */}
        <Link href="/" aria-label="Stripe" className="text-ink">
          <StripeLogo height={28} />
        </Link>

        {/* Center: nav (desktop) */}
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.items.map((item) => (
            <Link
              key={item}
              href={navHref[item] ?? "#"}
              className="flex items-center gap-1 text-body font-medium text-ink transition-opacity hover:opacity-70"
            >
              {item}
              {nav.hasCaret.includes(item) && <CaretDown className="mt-0.5 opacity-60" />}
            </Link>
          ))}
        </nav>

        {/* Right: actions (desktop) */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button href="#" variant="secondary" chevron={false}>
            Sign in
          </Button>
          <Button href="#" variant="primary">
            Contact sales
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="text-ink lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <Close /> : <Hamburger />}
        </button>
      </div>
    </header>

    {/* Mobile full-screen menu — sibling of <header> so the header's
        backdrop-filter doesn't trap this fixed element. */}
    {menuOpen && (
      <div className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto bg-white lg:hidden">
        <div className="container-page flex flex-col gap-1 py-6">
          {nav.items.map((item) => (
            <Link
              key={item}
              href={navHref[item] ?? "#"}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border-b border-line py-4 text-h3 font-normal text-ink"
            >
              {item}
              {nav.hasCaret.includes(item) && <CaretDown className="opacity-50" />}
            </Link>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <Button href="#" variant="primary" fullWidth>
              Contact sales
            </Button>
            <Button href="#" variant="secondary" chevron={false} fullWidth>
              Sign in
            </Button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
