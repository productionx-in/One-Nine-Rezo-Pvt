import React from "react";
import { getGlobalSettings, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { DevelopmentIndex } from "@/components/public/DevelopmentIndex";
import { MoreDevelopments } from "@/components/public/MoreDevelopments";
import { ContactDock } from "@/components/public/ContactDock";

export const metadata = {
  title: "Developments & Projects",
  description:
    "Nandana farm-villa estate, Bollineni's MyCasa (Signature Presentation), Vasavi Enclave, our delivered projects and upcoming developments by One Nine Rezo.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsListingPage() {
  const [settings, projects] = await Promise.all([getGlobalSettings(), getProjects(true)]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main id="main" className="flex-1">
        <section className="border-b border-[var(--onr-hairline)] py-20 lg:py-28">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <p className="eyebrow">Developments</p>
            <h1 className="display-lg mt-5">Spaces Built to Endure.</h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">
              Nandana is a flagship community executed and presented by One Nine Rezo. Bollineni&apos;s MyCasa is a Signature Presentation. Each development states our exact role.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <DevelopmentIndex projects={projects.filter((p) => ["nandana", "bollinenis-mycasa"].includes(p.slug))} />
            <MoreDevelopments defaultOpen others={projects.filter((p) => !["nandana", "bollinenis-mycasa"].includes(p.slug))} />
          </div>
        </section>
      </main>
      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} enquireHref="/#partnerships" />

      <Footer settings={settings} />
    </div>
  );
}
