import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, ExternalLink, MapPin, Phone } from "lucide-react";
import { getGlobalSettings, getProjectBySlug, getSeoMetadata } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";
import { BlockRenderer } from "@/components/public/BlockRenderer";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { InquiryButton, type InquiryType } from "@/components/public/InquiryProvider";
import { ContactDock } from "@/components/public/ContactDock";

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

  const inquiryType: InquiryType =
    project.slug === "bollinenis-mycasa" ? "mycasa" : project.slug === "nandana" ? "nandana" : "available";
  const phone = project.contact_details?.phone || settings.contact_details.phone;
  const hasSpecsSection = (project.sections || []).some((b) => b.type === "specifications");
  const hasStatsSection = (project.sections || []).some((b) => b.type === "statistics");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />

      <main id="main" className="flex-1">
        {/* Project Header / Hero */}
        <section className="bg-gradient-to-b from-[var(--onr-light-blue)] to-white">
          <div className="mx-auto max-w-[84rem] px-5 pb-12 pt-14 sm:px-8 sm:pt-20 lg:px-12">
            <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">
              <Link href="/projects" className="hover:text-[var(--onr-deep-blue)]">Developments</Link>
              <span className="mx-3">/</span>
              <span className="text-[var(--onr-deep-blue)]">{project.name}</span>
            </nav>
            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow">{project.category} · {project.status_label}</p>
                <h1 className="display-lg mt-5">{project.name}</h1>
                {project.location && (
                  <p className="mt-4 flex items-center gap-2 text-sm text-[var(--onr-secondary-text)]">
                    <MapPin className="h-4 w-4 text-[var(--onr-nature-green)]" strokeWidth={1.4} />
                    {project.location}
                  </p>
                )}
                <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--onr-dark-text)]/85">
                  {project.full_description || project.short_description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <InquiryButton type={inquiryType} className="btn btn-solid">Request a Private Viewing</InquiryButton>
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="btn btn-line">
                    <Phone className="mr-2 inline h-4 w-4" strokeWidth={1.6} />
                    {phone}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="border-l border-[var(--onr-primary-blue)] pl-5">
                  <RelationshipBadge relationshipType={project.relationship_type} developerName={project.developer_name} />
                  {project.relationship_disclosure && (
                    <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{project.relationship_disclosure}</p>
                  )}
                </div>
                {project.is_microsite_enabled && (
                  <Link
                    href={`/microsite/${project.slug}.oneninerezo.com`}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--onr-deep-blue)] hover:underline"
                  >
                    Standalone project microsite
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.4} />
                  </Link>
                )}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.hero_config?.image || "/images/hero-landscape.svg"}
              alt={project.name}
              className="mt-12 aspect-[16/9] w-full rounded-3xl border border-[var(--onr-hairline)] object-cover shadow-lg lg:aspect-[21/9]"
            />
          </div>
        </section>

        {((!hasStatsSection && project.highlights?.length > 0) || (!hasSpecsSection && project.specifications?.length > 0) || project.location_advantages?.length > 0) && (
          <section className="py-16">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
              {!hasStatsSection && project.highlights?.length > 0 && (
                <div className="rounded-3xl bg-[var(--onr-light-blue)] p-7">
                  <h2 className="font-heading text-xl font-bold">Highlights</h2>
                  <ul className="mt-4 space-y-3 text-[15px]">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--onr-deep-blue)]" strokeWidth={1.8} />{h}</li>
                    ))}
                  </ul>
                </div>
              )}
              {!hasSpecsSection && project.specifications?.length > 0 && (
                <div className="rounded-3xl border border-[var(--onr-hairline)] bg-white p-7">
                  <h2 className="font-heading text-xl font-bold">At a glance</h2>
                  <dl className="mt-4 divide-y divide-[var(--onr-hairline)] text-[15px]">
                    {project.specifications.map((sp) => (
                      <div key={sp.label} className="flex justify-between gap-4 py-3"><dt className="text-[var(--onr-secondary-text)]">{sp.label}</dt><dd className="text-right font-medium">{sp.value}</dd></div>
                    ))}
                  </dl>
                </div>
              )}
              {project.location_advantages?.length > 0 && (
                <div className="rounded-3xl bg-[var(--onr-light-green)] p-7">
                  <h2 className="font-heading text-xl font-bold">Location</h2>
                  <ul className="mt-4 space-y-3 text-[15px]">
                    {project.location_advantages.map((l) => (
                      <li key={l} className="flex gap-3"><MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--onr-nature-green)]" strokeWidth={1.6} />{l}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {project.amenities?.length > 1 && (
          <section className="pb-4">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--onr-dark-text)]">Amenities</h2>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.amenities.map((a) => (
                  <li key={a} className="flex gap-3 rounded-2xl border border-[var(--onr-hairline)] bg-white p-4 text-[15px]">
                    <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--onr-nature-green)]" strokeWidth={1.8} />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {(project.gallery?.length > 1 || project.floor_plans?.length > 0) && (
          <section className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {project.gallery?.length > 1 && (
                <>
                  <h2 className="font-heading text-2xl font-bold text-[var(--onr-dark-text)]">Gallery</h2>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {project.gallery.slice(1).map((g) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={g.url} src={g.url} alt={g.alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl border border-[var(--onr-hairline)] object-cover" />
                    ))}
                  </div>
                </>
              )}
              {project.floor_plans?.length > 0 && (
                <>
                  <h2 className="font-heading mt-14 text-2xl font-bold text-[var(--onr-dark-text)]">Floor plans</h2>
                  <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {project.floor_plans.map((f) => (
                      <figure key={f.url} className="overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={f.url} alt={f.title} loading="lazy" className="w-full" />
                        <figcaption className="border-t border-[var(--onr-hairline)] px-4 py-3 text-sm text-[var(--onr-secondary-text)]">{f.title}</figcaption>
                      </figure>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        )}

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
              <div className="rounded-xl border border-slate-200 bg-[var(--onr-soft-bg)] p-8">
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

      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} inquiryType={inquiryType} />
      <Footer settings={settings} />
    </div>
  );
}
