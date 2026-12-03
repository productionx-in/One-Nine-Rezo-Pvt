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
        <section className={`border-b border-slate-200/70 py-20 ${heroBgClass}`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {pageData.hero_config?.eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                {pageData.hero_config.eyebrow}
              </p>
            )}
            <h1 className="font-heading mt-3 max-w-3xl text-4xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl">
              {pageData.hero_config?.headline || pageData.title}
            </h1>
            {pageData.hero_config?.description && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-lg">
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
