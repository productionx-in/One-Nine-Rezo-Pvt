import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Mrs_Saint_Delafield } from "next/font/google";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const signature = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#FCFBF7" };

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getGlobalSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://oneninerezo.com";

  return {
    metadataBase: new URL(baseUrl),
    // Favicon slot: replace /public/favicon.svg and add the full pack
    // (favicon.ico, apple-touch-icon.png, site.webmanifest) when the final logo is ready.
    icons: {
      icon: [{ url: settings.favicon_url || "/favicon.svg", type: "image/svg+xml" }],
      // apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],  // enable once added
    },
    title: {
      default: `${settings.company_name} — ${settings.brand_motto}`,
      template: `%s${settings.seo_defaults?.title_suffix || " | One Nine Rezo"}`,
    },
    description: settings.seo_defaults?.default_description,
    openGraph: {
      type: "website",
      siteName: settings.company_name,
      title: `${settings.company_name} — ${settings.brand_motto}`,
      description: settings.seo_defaults?.default_description,
      images: settings.seo_defaults?.og_image ? [settings.seo_defaults.og_image] : [],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getGlobalSettings();
  const c = settings.brand_colors;

  const cssVars = {
    "--onr-primary-blue": c.primary_blue,
    "--onr-deep-blue": c.deep_blue,
    "--onr-light-blue": c.light_blue,
    "--onr-white": c.pure_white,
    "--onr-soft-bg": c.soft_bg,
    "--onr-nature-green": c.nature_green,
    "--onr-light-green": c.light_green,
    "--onr-dark-text": c.dark_text,
    "--onr-secondary-text": c.secondary_text,
  } as React.CSSProperties;

  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${signature.variable}`} style={cssVars}>
      <body className="min-h-screen bg-[var(--onr-white)] text-[var(--onr-dark-text)] antialiased">
        {children}
      </body>
    </html>
  );
}
