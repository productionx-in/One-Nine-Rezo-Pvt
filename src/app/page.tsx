import { ContactDock } from "@/components/public/ContactDock";
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getGlobalSettings, getHomepageSections, getProjects, getSeoMetadata } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { Media } from "@/components/public/Media";
import { ClientFilms, type ClientFilm } from "@/components/public/ClientFilms";
import { MoreDevelopments } from "@/components/public/MoreDevelopments";
import { InquiryButton } from "@/components/public/InquiryProvider";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";
import { Signature } from "@/components/public/Signature";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("page", "home");
  if (!seo) return {};
  return {
    title: seo.seo_title,
    description: seo.meta_description,
    openGraph: {
      title: seo.og_title || seo.seo_title,
      description: seo.og_description || seo.meta_description,
      images: seo.og_image_url ? [seo.og_image_url] : [],
    },
  };
}

type Stage = { step: string; title: string; description: string };
type Fact = { label: string; value: string };
type Partner = { eyebrow: string; title: string; body: string; points: string[]; cta: string };

export default async function HomePage() {
  const [settings, sections, projects] = await Promise.all([getGlobalSettings(), getHomepageSections(), getProjects(true)]);

  const byKey = Object.fromEntries(sections.map((s) => [s.section_key, s]));
  const show = (k: string) => {
    const s = byKey[k];
    return s && s.is_visible && s.is_published ? s : null;
  };

  const hero = show("hero");
  const pillarsSection = show("pillars");
  const flagship = show("flagship");
  const signature = show("signature");
  const portfolio = show("portfolio");
  const approach = show("approach");
  const partnerships = show("partnerships");
  const stories = show("stories");
  const founder = show("founder");

  const published = (slug: string) => projects.find((p) => p.slug === slug);
  const nandana = published("nandana");
  const mycasa = published("bollinenis-mycasa");
  const others = projects.filter((p) => !["nandana", "bollinenis-mycasa"].includes(p.slug));
  const films = ((stories?.content?.videos as ClientFilm[] | undefined) || []).filter((v) => v?.video_url);

  const hc = (hero?.content || {}) as { showcase?: { line?: string } };
  const fc = (flagship?.content || {}) as { eyebrow?: string; facts?: Fact[] };
  const sc = (signature?.content || {}) as { eyebrow?: string; specs?: Fact[]; rera?: string; promoter?: string; disclosure?: string };
  const pc = (portfolio?.content || {}) as { upcoming?: { title: string; body: string; cta: string } };
  const pillars = (pillarsSection?.content?.pillars as { title: string; description: string }[] | undefined) || [];
  const stages = (approach?.content?.stages as Stage[] | undefined) || [];
  const pt = (partnerships?.content || {}) as { investors?: Partner; landowners?: Partner; disclaimer?: string };
  const partners = [
    pt.investors && { ...pt.investors, type: "investor" as const },
    pt.landowners && { ...pt.landowners, type: "landowner" as const },
  ].filter(Boolean) as (Partner & { type: "investor" | "landowner" })[];
  const founderName = String(founder?.content?.founder_name || settings.founder_name);
  const founderRole = String(founder?.content?.founder_role || "Founder & Director, One Nine Rezo Private Limited");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />

      <main id="main" className="flex-1">
        {hero && (
          <section className="wrap grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16">
            <div className="lg:col-span-5">
              <h1 className="h1">{hero.title}</h1>
              <p className="lead mt-5">{hero.subtitle}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                {hero.cta_primary_href && (
                  <Link href={hero.cta_primary_href} className="btn btn-solid">
                    {hero.cta_primary_label}
                  </Link>
                )}
                {hero.cta_secondary_href && (
                  <Link href={hero.cta_secondary_href} className="link">
                    {hero.cta_secondary_label}
                  </Link>
                )}
              </div>
            </div>
            <figure className="lg:col-span-7">
              <Media image={hero.media_url} video={hero.video_url} alt={hc.showcase?.line || hero.title} priority className="aspect-[4/3]" />
              {hc.showcase?.line && <figcaption className="caption">{hc.showcase.line}</figcaption>}
            </figure>
          </section>
        )}

        {pillars.length > 0 && (
          <section className="section">
            <div className="wrap">
              <h2 className="h2">{pillarsSection?.title}</h2>
              <ul className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {pillars.map((p) => (
                  <li key={p.title} className="border-t-2 border-[var(--onr-deep-blue)] pt-4">
                    <h3 className="h3">{p.title}</h3>
                    <p className="mt-2 text-[var(--onr-secondary-text)]">{p.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {flagship && nandana && (
          <section id="nandana" className="section scroll-mt-20">
            <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="eyebrow">{fc.eyebrow}</p>
                <h2 className="h1 mt-3">{flagship.title}</h2>
                <p className="lead mt-4">{flagship.subtitle}</p>
                <dl className="rows mt-7">
                  {(fc.facts || []).map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link href={flagship.cta_primary_href || "/projects/nandana"} className="btn btn-solid">
                    {flagship.cta_primary_label || "See Nandana"}
                  </Link>
                  {flagship.cta_secondary_href && (
                    <Link href={flagship.cta_secondary_href} className="link">
                      {flagship.cta_secondary_label}
                    </Link>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7">
                <figure>
                  <Media image={flagship.media_url} video={flagship.video_url} alt="A Nandana plot seen from above" className="aspect-square lg:aspect-[6/7]" />
                  <figcaption className="caption">A 1,000 sq. yd plot with cottage, pool deck and garden. Artist&apos;s impression.</figcaption>
                </figure>
              </div>
            </div>
          </section>
        )}

        {signature && mycasa && (
          <section id="mycasa" className="section scroll-mt-20">
            <div className="wrap">
              <Media image={signature.media_url} video={signature.video_url} alt="Villas lining a street at Bollineni's MyCasa" className="aspect-[4/3] md:aspect-[21/9]" />
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <p className="eyebrow">{sc.eyebrow}</p>
                  <h2 className="h2 mt-3">{signature.title}</h2>
                  <p className="lead mt-4">{signature.subtitle}</p>
                  <Link href={signature.cta_primary_href || "/projects/bollinenis-mycasa"} className="btn btn-line mt-6">
                    {signature.cta_primary_label || "See MyCasa"}
                  </Link>
                </div>
                <div className="lg:col-span-7">
                  <dl className="rows">
                    {(sc.specs || []).map((s) => (
                      <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="caption mt-4">
                    Promoter: {String(sc.promoter || "").replace(/\.$/, "")}. {sc.rera}. {sc.disclosure}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {portfolio && (
          <section className="section">
            <div className="wrap">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="h2">{portfolio.title}</h2>
                  <p className="lead mt-2">{portfolio.subtitle}</p>
                </div>
                <Link href={portfolio.cta_primary_href || "/projects"} className="link">
                  {portfolio.cta_primary_label || "All developments"}
                </Link>
              </div>
              <div className="mt-6">
                <MoreDevelopments others={others} />
              </div>
              {pc.upcoming && (
                <div className="mt-10 max-w-2xl border-l-4 border-[var(--onr-primary-blue)] pl-5">
                  <h3 className="h3">{pc.upcoming.title}</h3>
                  <p className="mt-1 text-[var(--onr-secondary-text)]">{pc.upcoming.body}</p>
                  <InquiryButton type="general" className="link mt-2">
                    {pc.upcoming.cta}
                  </InquiryButton>
                </div>
              )}
            </div>
          </section>
        )}

        {approach && stages.length > 0 && (
          <section id="approach" className="section scroll-mt-20 bg-[var(--onr-soft-bg)]">
            <div className="wrap">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="h2">{approach.title}</h2>
                {approach.cta_primary_href && (
                  <Link href={approach.cta_primary_href} className="link">
                    {approach.cta_primary_label}
                  </Link>
                )}
              </div>
              <ol className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {stages.map((s, i) => (
                  <li key={s.title} className="border-t border-[var(--onr-deep-blue)] pt-4">
                    <h3 className="h3">
                      {i + 1}. {s.title}
                    </h3>
                    <p className="mt-2 text-[var(--onr-secondary-text)]">{s.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {partnerships && (
          <section id="partnerships" className="section scroll-mt-20">
            <div className="wrap">
              <h2 className="h2">{partnerships.title}</h2>
              <p className="lead mt-2">{partnerships.subtitle}</p>
              <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[var(--onr-hairline)]">
                {partners.map((p, i) => (
                  <div key={p.type} className={`flex flex-col items-start ${i === 0 ? "md:pr-12" : "md:pl-12"}`}>
                    <p className="eyebrow">{p.eyebrow}</p>
                    <h3 className="h3 mt-1">{p.title}</h3>
                    <p className="mt-3 text-[var(--onr-secondary-text)]">{p.body}</p>
                    <ul className="mt-4 list-disc space-y-1 pl-5">
                      {(p.points || []).filter(Boolean).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <InquiryButton type={p.type} className="btn btn-line mt-6">
                      {p.cta}
                    </InquiryButton>
                  </div>
                ))}
              </div>
              {pt.disclaimer && <p className="caption mt-8">{pt.disclaimer}</p>}
            </div>
          </section>
        )}

        {stories && films.length > 0 && (
          <section id="stories" className="section scroll-mt-20">
            <div className="wrap">
              <h2 className="h2">{stories.title}</h2>
              <p className="lead mt-2 mb-8">{stories.subtitle}</p>
              <ClientFilms films={films} />
            </div>
          </section>
        )}

        {founder && (
          <section id="founder" className="section scroll-mt-20">
            <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-8">
                <p className="eyebrow">{founder.title}</p>
                <p className="font-heading mt-4 text-2xl font-medium leading-snug sm:text-[1.875rem]">{founder.subtitle}</p>
                {founder.cta_primary_href && (
                  <Link href={founder.cta_primary_href} className="link mt-6 inline-block">
                    {founder.cta_primary_label}
                  </Link>
                )}
              </div>
              <div className="lg:col-span-4 lg:self-end">
                <Signature name={founderName} role={founderRole} />
              </div>
            </div>
          </section>
        )}
      </main>

      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} />
      <Footer settings={settings} />
    </div>
  );
}
