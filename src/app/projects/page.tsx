import React from "react";
import { getGlobalSettings, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { PortfolioGrid } from "@/components/public/PortfolioGrid";

export const metadata = {
  title: "Developments & Projects",
  description:
    "Nandana farm-villa estate, Bollineni's MyCasa (Signature Presentation), Vajra Residences, Vasavi Enclave and upcoming developments by One Nine Rezo.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsListingPage() {
  const [settings, projects] = await Promise.all([getGlobalSettings(), getProjects(true)]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main className="flex-1">
        <section className="border-b border-[var(--onr-hairline)] py-20 lg:py-28">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <p className="eyebrow">Developments</p>
            <h1 className="display-lg mt-5">Spaces Built to Endure.</h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">
              Every development states One Nine Rezo&apos;s exact role: developed, promoted, or presented as a Signature Presentation.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <PortfolioGrid projects={projects} />
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
