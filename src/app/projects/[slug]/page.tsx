import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, MapPin } from "lucide-react";
import { getGlobalSettings, getProjectBySlug, getSeoMetadata } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";
import { BlockRenderer } from "@/components/public/BlockRenderer";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug, true);
  if (!project) return { title: "Project Not Found" };
  const seo = await getSeoMetadata("project", project.id);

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

export default async function ProjectLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, project] = await Promise.all([
    getGlobalSettings(),
    getProjectBySlug(slug, true),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />

      <main className="flex-1">
        {/* Project Header / Hero */}
        <section className="border-b border-slate-200 bg-[var(--onr-soft-bg)] py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="rounded-sm bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)] border border-slate-200">
                  {project.category}
                </span>
                <span className="rounded-sm bg-[var(--onr-light-blue)] px-3 py-1 text-xs font-medium text-[var(--onr-deep-blue)]">
                  {project.status_label}
                </span>
              </div>

              <h1 className="font-heading text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-5xl">
                {project.name}
              </h1>

              {project.location && (
                <p className="mt-3 flex items-center gap-2 text-sm text-[var(--onr-secondary-text)]">
                  <MapPin className="h-4 w-4 text-[var(--onr-primary-blue)]" />
                  {project.location}
                </p>
              )}

              <p className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                {project.full_description || project.short_description}
              </p>

              {/* Mandatory Relationship Disclosure */}
              <div className="mt-6 rounded-sm border border-slate-200 bg-white p-4">
                <RelationshipBadge
                  relationshipType={project.relationship_type}
                  developerName={project.developer_name}
                />
                {project.relationship_disclosure && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--onr-secondary-text)]">
                    {project.relationship_disclosure}
                  </p>
                )}
              </div>

              {project.is_microsite_enabled && (
                <div className="mt-5">
                  <Link
                    href={`/microsite/${project.slug}.oneninerezo.com`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)] hover:underline"
                  >
                    Preview Standalone Project Microsite
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.hero_config?.image || "/images/hero-architecture.svg"}
                alt={project.name}
                className="w-full rounded-sm border border-slate-200 object-cover"
              />
            </div>
          </div>
        </section>

        {/* Configurable Page Builder Sections */}
        {project.sections && project.sections.length > 0 ? (
          <BlockRenderer
            blocks={project.sections}
            projectId={project.id}
            projectName={project.name}
            sourcePage={`/projects/${project.slug}`}
          />
        ) : (
          <section className="py-16">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8">
                <h2 className="font-heading mb-4 text-2xl font-semibold text-[var(--onr-dark-text)]">
                  Enquire About {project.name}
                </h2>
                <EnquiryForm
                  category="project"
                  projectId={project.id}
                  projectName={project.name}
                  sourcePage={`/projects/${project.slug}`}
                />
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer settings={settings} />
    </div>
  );
}
