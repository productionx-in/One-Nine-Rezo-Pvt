import React from "react";
import { getGlobalSettings, getPageBySlug } from "@/lib/data/cms-queries";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BlockRenderer } from "./BlockRenderer";
import type { PageData } from "@/types/cms";

interface CorporatePageShellProps {
  slug: string;
  children?: React.ReactNode;
  heroBgClass?: string;
}

export async function CorporatePageShell({
  slug,
  children,
  heroBgClass = "bg-[var(--onr-soft-bg)]",
}: CorporatePageShellProps) {
  const [settings, page] = await Promise.all([getGlobalSettings(), getPageBySlug(slug)]);

  const pageData: PageData = page || {
    id: slug,
    slug,
    title: slug,
    page_type: "corporate",
    hero_config: { headline: slug },
    sections: [],
    is_published: true,
    is_system_page: true,
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main className="flex-1">
        <section className={`border-b border-[var(--onr-hairline)] py-20 lg:py-28 ${heroBgClass}`}>
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            {pageData.hero_config?.eyebrow && <p className="eyebrow">{pageData.hero_config.eyebrow}</p>}
            <h1 className="display-lg mt-5 max-w-4xl">
              {pageData.hero_config?.headline || pageData.title}
            </h1>
            {pageData.hero_config?.description && (
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">
                {pageData.hero_config.description}
              </p>
            )}
          </div>
        </section>

        {pageData.sections && pageData.sections.length > 0 && (
          <BlockRenderer blocks={pageData.sections} sourcePage={`/${slug}`} />
        )}

        {children}
      </main>
      <Footer settings={settings} />
    </div>
  );
}
