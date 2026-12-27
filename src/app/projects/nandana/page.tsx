import { ContactDock } from "@/components/public/ContactDock";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGlobalSettings, getProjectBySlug, getSeoMetadata } from "@/lib/data/cms-queries";
import { NANDANA } from "@/lib/content/nandana";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { Media } from "@/components/public/Media";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { BrochureDownload } from "@/components/public/BrochureDownload";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const project = await getProjectBySlug(NANDANA.slug, true);
  const seo = project ? await getSeoMetadata("project", project.id) : null;
  const title = seo?.seo_title || `${NANDANA.name}: ${NANDANA.descriptor}`;
  const description =
    seo?.meta_description ||
    "Nandana is a 60-acre gated cottage estate near Shadnagar with 221 plots. On a 1,000 sq. yd plot, 200 is cottage and 800 stays open.";
  return {
    title,
    description,
    openGraph: { title, description, images: [seo?.og_image_url || project?.hero_config?.image || "/projects/nandana/hero.jpg"] },
  };
}

const TABS = [
  ["The plot", "#plot"],
  ["The cottage", "#cottage"],
  ["Trees", "#trees"],
  ["Clubhouse", "#clubhouse"],
  ["Price", "#price"],
  ["Location", "#location"],
];

export default async function NandanaPage() {
  const [settings, project] = await Promise.all([getGlobalSettings(), getProjectBySlug(NANDANA.slug, true)]);
  if (!project) notFound(); // unpublished in /admin

  const details = (project.developer_details || {}) as Record<string, unknown>;
  const approvals = String(details.approvals_disclosure || NANDANA.approvalsDisclosure);
  const rera = String(details.rera_number || "");
  const phone = settings.contact_details.phone;
  const email = settings.contact_details.email;
  const { ratio, cottages, landscape, clubhouse, pricing, visit, location } = NANDANA;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main id="main" className="flex-1">
        <section className="wrap pt-8 lg:pt-12">
          <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-[var(--onr-secondary-text)]">
            <Link href="/projects" className="hover:underline">Developments</Link> / {project.name}
          </nav>
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="h1">{project.name}</h1>
              <p className="font-heading mt-2 text-2xl font-medium">{project.hero_config?.headline || NANDANA.tagline}</p>
              <p className="lead mt-2">
                {NANDANA.descriptor}. {project.hero_config?.subheadline || NANDANA.secondaryTagline}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-5 lg:justify-end">
              <a href="#visit" className="btn btn-solid">Book a site preview</a>
              <BrochureDownload slug="nandana" projectName="Nandana" label="Get the brochure" className="link" />
            </div>
          </div>
        </section>

        <section className="wrap pt-7">
          <figure>
            <Media
              image={project.hero_config?.image || "/projects/nandana/hero.jpg"}
              video={project.hero_config?.video_url}
              alt="A Nandana cottage with a garden, artist's impression"
              priority
              className="aspect-[4/3] md:aspect-[2/1]"
            />
            <figcaption className="caption">Artist&apos;s impression of a Nandana cottage.</figcaption>
          </figure>
          <dl className="mt-6 grid grid-cols-2 border-t border-[var(--onr-hairline)] md:grid-cols-4">
            {NANDANA.keyFigures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end border-b border-[var(--onr-hairline)] py-4 pr-4">
                <dt className="text-[0.9375rem] text-[var(--onr-secondary-text)]">{f.label}</dt>
                <dd className="font-heading text-3xl font-semibold text-[var(--onr-deep-blue)]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <nav aria-label="On this page" className="sticky top-[4.5rem] z-30 mt-10 border-y border-[var(--onr-hairline)] bg-[var(--onr-white)]">
          <ul className="wrap flex gap-6 overflow-x-auto py-3 text-[0.9375rem]">
            {TABS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="whitespace-nowrap underline-offset-[0.4em] hover:underline">{label}</a>
              </li>
            ))}
            <li className="ml-auto">
              <a href="#visit" className="link whitespace-nowrap">Book a preview</a>
            </li>
          </ul>
        </nav>

        <section id="plot" className="scroll-mt-32 py-16 lg:py-24">
          <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="h2">{ratio.headline}</h2>
              <p className="lead mt-4">{ratio.body}</p>
              {/* 20 : 80 drawn to proportion */}
              <div className="mt-8 flex h-16 border border-[var(--onr-deep-blue)] text-[0.9375rem] font-semibold" role="img" aria-label={`Of a 1,000 square yard plot, ${ratio.cottage} is cottage and ${ratio.open} is open ground`}>
                <span className="flex w-1/5 items-center justify-center bg-[var(--onr-deep-blue)] text-white">{ratio.cottage}</span>
                <span className="flex w-4/5 items-center justify-center bg-[var(--onr-light-green)]">{ratio.open} sq. yd open</span>
              </div>
              <p className="caption">{ratio.plotSizes}</p>
            </div>
            <figure className="lg:col-span-7">
              <Media image="/projects/nandana/layout.jpg" alt="A 1,000 sq. yd plot with cottage, pool and garden, seen from above" className="aspect-square" />
              <figcaption className="caption">A plot from above. Artist&apos;s impression.</figcaption>
            </figure>
          </div>
        </section>

        <section id="cottage" className="section scroll-mt-32">
          <div className="wrap">
            <div className="max-w-2xl">
              <h2 className="h2">{cottages.headline}</h2>
              <p className="lead mt-4">{cottages.body}</p>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {cottages.images.map((img) => (
                <Media key={img.src} image={img.src} alt={img.alt} className="aspect-[4/3] sm:aspect-[3/4]" />
              ))}
            </div>
            <p className="caption">Artist&apos;s impressions. Final design, materials and landscaping may differ.</p>
          </div>
        </section>

        <section id="trees" className="section scroll-mt-32">
          <div className="wrap">
            <Media image="/projects/nandana/nature.jpg" alt="Lawn in the shade of large trees" className="aspect-[4/3] md:aspect-[21/9]" />
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h2 className="h2">{landscape.headline}</h2>
                <p className="lead mt-4">{landscape.body}</p>
                <p className="mt-4 text-[var(--onr-secondary-text)]">{landscape.studio}</p>
              </div>
              <dl className="rows lg:col-span-7">
                {landscape.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd className="tabular-nums">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="clubhouse" className="section scroll-mt-32">
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="h2">{clubhouse.headline}</h2>
              <p className="lead mt-4">{clubhouse.note}</p>
            </div>
            <ul className="border-t border-[var(--onr-hairline)] sm:columns-2 sm:gap-8 lg:col-span-7">
              {clubhouse.items.map((item) => (
                <li key={item} className="break-inside-avoid border-b border-[var(--onr-hairline)] py-3">{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="price" className="section scroll-mt-32 bg-[var(--onr-soft-bg)]">
          <div className="wrap">
            <div className="max-w-2xl">
              <h2 className="h2">{pricing.headline}</h2>
              <p className="lead mt-4">{pricing.body}</p>
            </div>
            <table className="mt-8 w-full max-w-4xl border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[var(--onr-deep-blue)] text-[0.875rem]">
                  <th scope="col" className="py-2 pr-4 font-semibold">Stage</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Per sq. yd</th>
                  <th scope="col" className="py-2 font-semibold">1,000 sq. yd plot</th>
                </tr>
              </thead>
              <tbody>
                {pricing.steps.map((s) => (
                  <tr key={s.stage} className="border-b border-[var(--onr-hairline)]">
                    <th scope="row" className="py-4 pr-4 font-normal">{s.stage}</th>
                    <td className="font-heading py-4 pr-4 text-xl font-semibold">{s.rate}</td>
                    <td className="py-4 tabular-nums">{s.plot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="caption mt-4">{pricing.note}</p>
          </div>
        </section>

        <section id="location" className="section scroll-mt-32">
          <div className="wrap">
            <h2 className="h2">{location.headline}</h2>
            <p className="lead mt-3">{NANDANA.locationLine}.</p>
            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <h3 className="h3 mb-3">By road, today</h3>
                <dl className="rows">
                  {location.today.map((d) => (
                    <div key={d.place}>
                      <dt>{d.place}</dt>
                      <dd className="tabular-nums">{d.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <h3 className="h3 mb-3">Announced, not built</h3>
                <dl className="rows">
                  {location.proposed.map((d) => (
                    <div key={d.place}>
                      <dt>{d.place}</dt>
                      <dd>{d.status}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <p className="caption mt-6">
              {location.note} {NANDANA.independenceNote}
            </p>
          </div>
        </section>

        <section id="visit" className="section scroll-mt-32">
          <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="h2">{visit.headline}</h2>
              <p className="lead mt-4">{visit.body}</p>
              <p className="mt-6">
                <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="link">{phone}</a>
                <br />
                <a href={`mailto:${email}`} className="link break-all">{email}</a>
              </p>
              <div className="mt-8 border-t border-[var(--onr-hairline)] pt-5">
                <RelationshipBadge relationshipType={project.relationship_type} developerName={project.developer_name} />
                <p className="mt-2 text-[0.9375rem] text-[var(--onr-secondary-text)]">
                  {NANDANA.operationsNote} {approvals}
                </p>
                {rera && <p className="mt-2 text-[0.9375rem]">TG-RERA: {rera}</p>}
              </div>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                category="project"
                projectId={/^[0-9a-f-]{36}$/i.test(project.id) ? project.id : undefined}
                projectName={project.name}
                sourcePage="/projects/nandana"
                submitLabel="Request a preview"
                slots={visit.slots}
                disclaimerText="Prices and availability can change. This page is not an offer or a contract."
              />
            </div>
          </div>
        </section>
      </main>
      <ContactDock phone={phone} whatsapp={settings.contact_details.whatsapp} inquiryType="nandana" enquireLabel="Book preview" />
      <Footer settings={settings} />
    </div>
  );
}
