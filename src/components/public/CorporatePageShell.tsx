import React from "react";
import { notFound } from "next/navigation";
import { getGlobalSettings, getPageBySlug } from "@/lib/data/cms-queries";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BlockRenderer } from "./BlockRenderer";
import { ContactDock } from "./ContactDock";

export async function CorporatePageShell({ slug, children }: { slug: string; children?: React.ReactNode }) {
  const [settings, page] = await Promise.all([getGlobalSettings(), getPageBySlug(slug)]);
  if (!page) notFound(); // unpublished in /admin

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main id="main" className="flex-1">
        <section className="wrap py-10 lg:py-14">
          <h1 className="h1 max-w-3xl">{page.hero_config?.headline || page.title}</h1>
          {page.hero_config?.description && <p className="lead mt-4 max-w-2xl">{page.hero_config.description}</p>}
        </section>

        {page.sections && page.sections.length > 0 && <BlockRenderer blocks={page.sections} sourcePage={`/${slug}`} />}

        {children}
      </main>
      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} />
      <Footer settings={settings} />
    </div>
  );
}
