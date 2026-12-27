import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { InquiryProvider } from "@/components/public/InquiryProvider";
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Source_Sans_3, Mrs_Saint_Delafield } from "next/font/google";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import "./globals.css";

// Pages read content from the CMS, so none of them may be frozen at build time.
export const dynamic = "force-dynamic";

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const signature = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#FFFFFF" };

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

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://oneninerezo.com";
  const cd = settings.contact_details;
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.company_name,
    url: baseUrl,
    logo: settings.logo_light_url ? new URL(settings.logo_light_url, baseUrl).toString() : undefined,
    slogan: settings.brand_motto,
    telephone: cd.phone,
    email: cd.email,
    address: cd.office_address ? { "@type": "PostalAddress", streetAddress: cd.office_address, addressCountry: "IN" } : undefined,
    founder: { "@type": "Person", name: settings.founder_name },
    sameAs: Object.values(settings.social_links || {}).filter(Boolean),
  };

  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${signature.variable}`} style={cssVars}>
      <body className="min-h-screen bg-[var(--onr-white)] text-[var(--onr-dark-text)] antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:shadow-lg">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <InquiryProvider>{children}</InquiryProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
