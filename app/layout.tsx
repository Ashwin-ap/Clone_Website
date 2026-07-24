import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe | Financial Infrastructure to Grow Your Revenue",
  description:
    "Stripe is a financial services platform that helps all types of businesses accept payments, build flexible billing models and manage money movement.",
  metadataBase: new URL("https://stripe.com"),
  openGraph: {
    title: "Stripe | Financial Infrastructure to Grow Your Revenue",
    description:
      "Stripe is a financial services platform that helps all types of businesses accept payments, build flexible billing models and manage money movement.",
    url: "https://stripe.com/in",
    siteName: "Stripe",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@stripe",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
