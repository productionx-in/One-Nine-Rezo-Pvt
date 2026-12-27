import { ContactDock } from "@/components/public/ContactDock";
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getGlobalSettings, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { Media } from "@/components/public/Media";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";
import { ProjectRows } from "@/components/public/ProjectRows";
import { DeliveredGrid } from "@/components/public/DeliveredGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Developments" };

const LEAD = ["nandana", "bollinenis-mycasa"];

export default async function ProjectsPage() {
  const [settings, projects] = await Promise.all([getGlobalSettings(), getProjects(true)]);
  const lead = projects.filter((p) => LEAD.includes(p.slug));
  const others = projects.filter((p) => !LEAD.includes(p.slug));

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main id="main" className="flex-1">
        <section className="wrap py-10 lg:py-14">
          <h1 className="h1">Developments</h1>
          <p className="lead mt-4 max-w-2xl">Each one states our role: developer, or presenter of another promoter&apos;s project.</p>
        </section>

        {lead.map((p) => {
          const d = (p.developer_details || {}) as Record<string, unknown>;
          const image = p.hero_config?.image || p.gallery?.[0]?.url || "";
          return (
            <section key={p.id} className="section">
              <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
                <Link href={`/projects/${p.slug}`} className="lg:col-span-7" tabIndex={-1} aria-hidden>
                  <Media image={image} alt={p.name} className="aspect-[3/2]" />
                </Link>
                <div className="lg:col-span-5">
                  <RelationshipBadge relationshipType={p.relationship_type} developerName={p.developer_name} />
                  <h2 className="h2 mt-3">{p.name}</h2>
                  <p className="mt-1 text-[var(--onr-secondary-text)]">{p.location}</p>
                  <p className="mt-3">{p.short_description}</p>
                  {Boolean(d.price_line || d.availability) && (
                    <p className="font-heading mt-3 text-lg font-semibold text-[var(--onr-deep-blue)]">
                      {[d.availability, d.price_line].filter(Boolean).map(String).join(" · ")}
                    </p>
                  )}
                  <Link href={`/projects/${p.slug}`} className="btn btn-line mt-6">
                    See {p.name}
                  </Link>
                </div>
              </div>
            </section>
          );
        })}

        {others.length > 0 && (
          <section className="section">
            <div className="wrap">
              <h2 className="h2 mb-6">Also available</h2>
              <ProjectRows projects={others} />
            </div>
          </section>
        )}

        <section className="section">
          <div className="wrap">
            <h2 className="h2 mb-6">Delivered and sold out</h2>
            <DeliveredGrid />
          </div>
        </section>
      </main>
      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} />
      <Footer settings={settings} />
    </div>
  );
}
