import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    // Stripe's homepage content column is 1080px wide with ~20px gutters.
    container: {
      center: true,
      padding: {
        DEFAULT: "20px",
        lg: "24px",
      },
      screens: {
        "2xl": "1120px",
      },
    },
    extend: {
      colors: {
        white: "var(--color-white)",
        brand: {
          DEFAULT: "var(--color-brand)",
          hover: "var(--color-brand-hover)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          alt: "var(--color-ink-alt)",
        },
        text: "var(--color-text)",
        accent: "var(--color-accent)",
        surface: "var(--color-surface)",
        footer: "var(--color-footer)",
        "tint-lav": "var(--color-tint-lav)",
        line: "var(--color-border)",
        "muted-dark": "var(--text-muted-on-dark)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        hero: ["var(--fs-hero)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        h2: ["var(--fs-h2)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        h3: ["var(--fs-h3)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        stat: ["var(--fs-stat)", { lineHeight: "1.0", letterSpacing: "-0.01em" }],
        lead: ["var(--fs-lead)", { lineHeight: "1.4" }],
        body: ["var(--fs-body)", { lineHeight: "1.5" }],
        small: ["var(--fs-small)", { lineHeight: "1.5" }],
        eyebrow: ["var(--fs-eyebrow)", { lineHeight: "1.4", letterSpacing: "0.06em" }],
      },
      maxWidth: {
        container: "1080px",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        pop: "var(--shadow-pop)",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
