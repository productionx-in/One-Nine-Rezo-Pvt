import React from "react";
import { getGlobalSettings, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { PortfolioGrid } from "@/components/public/PortfolioGrid";

export const metadata = {
  title: "Developments & Projects",
  description:
    "Explore residential developments, weekend-home concepts, farmland communities, and partner projects associated with One Nine Rezo.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsListingPage() {
  const [settings, projects] = await Promise.all([getGlobalSettings(), getProjects(true)]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main className="flex-1">
        <section className="border-b border-slate-200/70 bg-[var(--onr-soft-bg)] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
              Portfolio
            </p>
            <h1 className="font-heading mt-3 text-4xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl">
              Spaces. Communities. Possibilities.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--onr-secondary-text)]">
              Every project clearly states One Nine Rezo&apos;s exact role — whether ONR-developed,
              ONR-promoted partnership, or an independent third-party development marketed by ONR.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PortfolioGrid projects={projects} />
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
