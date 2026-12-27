import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getGlobalSettings, getProjectBySlug, getSeoMetadata } from "@/lib/data/cms-queries";
import { RELATIONSHIP_META } from "@/lib/default-data";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";
import { BlockRenderer } from "@/components/public/BlockRenderer";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { InquiryButton, type InquiryType } from "@/components/public/InquiryProvider";
import { ContactDock } from "@/components/public/ContactDock";
import { Media } from "@/components/public/Media";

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
  const [settings, project] = await Promise.all([getGlobalSettings(), getProjectBySlug(slug, true)]);

  if (!project) {
    notFound();
  }

  const inquiryType: InquiryType = project.slug === "bollinenis-mycasa" ? "mycasa" : "available";
  const phone = project.contact_details?.phone || settings.contact_details.phone;
  const has = (type: string) => (project.sections || []).some((b) => b.type === type);
  const details = (project.developer_details || {}) as Record<string, unknown>;
  const figures = [details.availability || project.status_label, details.price_line].filter(Boolean).map(String);
  const heroImage = project.hero_config?.image || "";
  const gallery = (project.gallery || []).filter((g) => g.url && g.url !== heroImage);
  const specs = has("specifications") ? [] : project.specifications || [];
  const highlights = has("statistics") ? [] : (project.highlights || []).filter(Boolean);
  const nearby = (project.location_advantages || []).filter((n) => n && !highlights.includes(n));
  const amenities = (project.amenities || []).filter(Boolean);
  const plans = (project.floor_plans || []).filter((f) => f.url);
  // The badge above the disclosure already states the role, so don't say it twice.
  const badge = project.relationship_type ? RELATIONSHIP_META[project.relationship_type].badge : "";
  let disclosure = project.relationship_disclosure || "";
  if (badge && disclosure.startsWith(badge)) disclosure = disclosure.slice(badge.length).replace(/^[\s.:]+/, "");
  const promoter = project.developer_name && disclosure.includes(project.developer_name) ? undefined : project.developer_name;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />

      <main id="main" className="flex-1">
        <section className="wrap py-8 lg:py-12">
          <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-[var(--onr-secondary-text)]">
            <Link href="/projects" className="hover:underline">Developments</Link> / {project.name}
          </nav>
          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h1 className="h1">{project.name}</h1>
              {project.location && <p className="mt-2 text-[var(--onr-secondary-text)]">{project.location}</p>}
              {figures.length > 0 && <p className="font-heading mt-4 text-xl font-semibold text-[var(--onr-deep-blue)]">{figures.join(" · ")}</p>}
              <p className="lead mt-4">{project.full_description || project.short_description}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <InquiryButton type={inquiryType} className="btn btn-solid">Request a Private Viewing</InquiryButton>
                <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="link">{phone}</a>
              </div>
            </div>
            <div className="border-t border-[var(--onr-hairline)] pt-5 lg:col-span-5">
              <RelationshipBadge relationshipType={project.relationship_type} developerName={promoter} />
              {disclosure && (
                <p className="mt-2 text-[0.9375rem] text-[var(--onr-secondary-text)]">{disclosure}</p>
              )}
              {project.is_microsite_enabled && (
                <Link href={`/microsite/${project.slug}.oneninerezo.com`} className="link mt-3 inline-block text-[0.9375rem]">
                  Project microsite
                </Link>
              )}
            </div>
          </div>
          {(heroImage || project.hero_config?.video_url) && (
            <div className="mt-10">
              <Media image={heroImage} video={project.hero_config?.video_url} alt={project.name} priority className="aspect-[4/3] md:aspect-[21/9]" />
            </div>
          )}
        </section>

        {(specs.length > 0 || highlights.length > 0 || nearby.length > 0) && (
          <section className="section">
            <div className="wrap grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
              {specs.length > 0 && (
                <div>
                  <h2 className="h3 mb-3">At a glance</h2>
                  <dl className="rows">
                    {specs.map((sp) => (
                      <div key={sp.label}>
                        <dt>{sp.label}</dt>
                        <dd>{sp.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {highlights.length > 0 && <List title="Highlights" items={highlights} />}
              {nearby.length > 0 && <List title="Nearby" items={nearby} />}
            </div>
          </section>
        )}

        {amenities.length > 1 && (
          <section className="section">
            <div className="wrap">
              <h2 className="h2 mb-6">Amenities</h2>
              <ul className="border-t border-[var(--onr-hairline)] sm:columns-2 sm:gap-8 lg:columns-3">
                {amenities.map((a) => (
                  <li key={a} className="break-inside-avoid border-b border-[var(--onr-hairline)] py-3">{a}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {gallery.length > 0 && (
          <section className="section">
            <div className="wrap">
              <h2 className="h2 mb-6">Photographs</h2>
              <div className={`grid grid-cols-1 gap-3 ${gallery.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {gallery.map((g, i) => (
                  <Media
                    key={g.url}
                    image={g.url}
                    alt={g.alt}
                    className={i === 0 && gallery.length % 2 === 1 ? "aspect-[4/3] sm:col-span-2 sm:aspect-[21/9]" : "aspect-[4/3]"}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {plans.length > 0 && (
          <section className="section">
            <div className="wrap">
              <h2 className="h2 mb-6">Floor plans</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {plans.map((f) => (
                  <figure key={f.url}>
                    <a href={f.url} target="_blank" rel="noopener noreferrer" className="block border border-[var(--onr-hairline)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={f.url} alt={f.title} loading="lazy" className="w-full" />
                    </a>
                    <figcaption className="caption">{f.title}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {has("enquiry_form") || (project.sections || []).length > 0 ? (
          <BlockRenderer
            blocks={project.sections}
            projectId={project.id}
            projectName={project.name}
            sourcePage={`/projects/${project.slug}`}
          />
        ) : null}

        {!has("enquiry_form") && (
          <section className="section">
            <div className="wrap max-w-3xl">
              <h2 className="h2 mb-6">Enquire about {project.name}</h2>
              <EnquiryForm
                category="project"
                projectId={/^[0-9a-f-]{36}$/i.test(project.id) ? project.id : undefined}
                projectName={project.name}
                sourcePage={`/projects/${project.slug}`}
              />
            </div>
          </section>
        )}
      </main>

      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} inquiryType={inquiryType} />
      <Footer settings={settings} />
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="h3 mb-3">{title}</h2>
      <ul className="border-t border-[var(--onr-hairline)]">
        {items.map((i) => (
          <li key={i} className="border-b border-[var(--onr-hairline)] py-3">{i}</li>
        ))}
      </ul>
    </div>
  );
}
