import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { getProjectByDomain, getSeoMetadata } from "@/lib/data/cms-queries";
import { BlockRenderer } from "@/components/public/BlockRenderer";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ domain: string }>;
}): Promise<Metadata> {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);
  const project = await getProjectByDomain(decodedDomain);
  if (!project) return { title: "Microsite Not Found" };

  const seo = await getSeoMetadata("microsite", project.id);
  return {
    title: seo?.seo_title || project.name,
    description: seo?.meta_description || project.short_description,
    openGraph: {
      title: seo?.og_title || project.name,
      description: seo?.og_description || project.short_description,
      images: seo?.og_image_url
        ? [seo.og_image_url]
        : project.hero_config?.image
        ? [project.hero_config.image]
        : [],
    },
  };
}

export default async function ProjectMicrositePage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);
  const project = await getProjectByDomain(decodedDomain);

  if (!project) {
    notFound();
  }

  const brand = project.microsite_branding || {
    logo_url: "",
    primary_color: "#24547A",
    accent_color: "#78966B",
    background_color: "#FFFFFF",
    text_color: "#263746",
    show_onr_attribution: true,
    attribution_text: "Marketing enquiries managed by One Nine Rezo",
  };

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        backgroundColor: brand.background_color || "#FFFFFF",
        color: brand.text_color || "#263746",
      }}
    >
      {/* Independent Microsite Header — Does NOT show ONR as developer */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {brand.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={brand.logo_url} alt={project.name} className="h-10 w-auto object-contain" />
            ) : (
              <span
                className="font-heading text-xl font-bold tracking-tight"
                style={{ color: brand.primary_color }}
              >
                {project.name}
              </span>
            )}
          </div>
          <a
            href="#microsite-enquire"
            style={{ backgroundColor: brand.primary_color }}
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Enquire Now
          </a>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Microsite Hero */}
        <section className="border-b border-slate-200/70 py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              {project.developer_name && (
                <p
                  className="text-xs font-semibold uppercase tracking-[0.16em]"
                  style={{ color: brand.accent_color }}
                >
                  Developed by {project.developer_name}
                </p>
              )}
              <h1 className="font-heading mt-3 text-4xl font-semibold sm:text-5xl">
                {project.hero_config?.headline || project.name}
              </h1>
              {project.location && (
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="h-4 w-4" style={{ color: brand.primary_color }} />
                  {project.location}
                </p>
              )}
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {project.hero_config?.subheadline || project.short_description}
              </p>

              {/* Explicit Developer & Relationship Disclosure */}
              {project.relationship_disclosure && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                  {project.relationship_disclosure}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.hero_config?.image || "/images/weekend-homes.svg"}
                alt={project.name}
                className="w-full rounded-xl border border-slate-200 object-cover"
              />
            </div>
          </div>
        </section>

        {/* Configurable Project Sections */}
        {project.sections && project.sections.length > 0 && (
          <BlockRenderer
            blocks={project.sections.filter((s) => s.type !== "enquiry_form")}
            projectId={project.id}
            projectName={project.name}
            sourcePage={`/microsite/${decodedDomain}`}
            accentColor={brand.primary_color}
          />
        )}

        {/* Independent Enquiry Section */}
        <section id="microsite-enquire" className="border-t border-slate-200 bg-slate-50 py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-slate-200 bg-white p-8 sm:p-10">
              <h2 className="font-heading text-2xl font-semibold">
                Request Details — {project.name}
              </h2>
              <p className="mt-2 mb-6 text-sm text-slate-600">
                Submit your contact details to receive project information.
              </p>
              <EnquiryForm
                category="project"
                projectId={project.id}
                projectName={project.name}
                sourcePage="/"
                domain={decodedDomain}
                accentColor={brand.primary_color}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Independent Microsite Footer */}
      <footer className="border-t border-slate-200 bg-white py-10 text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-medium text-slate-700">
              {project.name} {project.developer_name ? `— ${project.developer_name}` : ""}
            </p>
            {project.relationship_disclosure && (
              <p className="mt-1 max-w-2xl text-[11px] text-slate-500">
                {project.relationship_disclosure}
              </p>
            )}
          </div>
          {brand.show_onr_attribution && (
            <p className="text-[11px] text-slate-400">
              {brand.attribution_text || "Marketing enquiries managed by One Nine Rezo"}
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
