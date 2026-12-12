import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Royal Journey Events Management | Dubai, UAE",
    template: "%s | Royal Journey Events Management"
  },
  description: "Event planning and management in Dubai, Sharjah and Ajman. Thoughtful event experiences with flexible budgets.",
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "Royal Journey Events Management",
    title: "Royal Journey Events Management",
    description: "Big ideas. Extraordinary events. Every budget."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
