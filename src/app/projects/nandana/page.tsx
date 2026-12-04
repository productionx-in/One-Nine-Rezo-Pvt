import { ContactDock } from "@/components/public/ContactDock";
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { getGlobalSettings, getProjectBySlug, getSeoMetadata } from "@/lib/data/cms-queries";
import { NANDANA } from "@/lib/content/nandana";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { ScrollVideo } from "@/components/public/ScrollVideo";
import { Reveal } from "@/components/public/Reveal";
import { PlotDiagram } from "@/components/public/PlotDiagram";
import { VillaPlanTabs } from "@/components/public/VillaPlanTabs";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import { BrochureDownload } from "@/components/public/BrochureDownload";
import { RelationshipBadge } from "@/components/public/RelationshipBadge";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const project = await getProjectBySlug(NANDANA.slug, true);
  const seo = project ? await getSeoMetadata("project", project.id) : null;
  const title = seo?.seo_title || `${NANDANA.name} — ${NANDANA.descriptor}`;
  const description =
    seo?.meta_description ||
    "Nandana: a 60-acre gated farm-villa estate near Shadnagar. 218 plots of 1,000 sq. yd. 200 for the house, 800 for everything else.";
  return {
    title,
    description,
    openGraph: { title, description, images: [seo?.og_image_url || "/projects/nandana/hero.jpg"] },
  };
}

function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  tint = false,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
  tint?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 lg:py-24 ${tint ? "bg-[var(--onr-soft-bg)]" : ""}`}>
      <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display-lg mt-5">{title}</h2>
          {lead && <p className="mt-6 text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">{lead}</p>}
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export default async function NandanaPage() {
  const [settings, project] = await Promise.all([getGlobalSettings(), getProjectBySlug(NANDANA.slug, true)]);
  const details = (project?.developer_details || {}) as Record<string, unknown>;
  const approvals = String(details.approvals_disclosure || project?.relationship_disclosure || NANDANA.approvalsDisclosure);
  const rera = String(details.rera_number || "");
  const phone = settings.contact_details.phone;
  const email = settings.contact_details.email;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main id="main" className="flex-1">
        {/* HERO */}
        <section className="border-b border-[var(--onr-hairline)]">
          <div className="mx-auto max-w-[84rem] px-5 pb-12 pt-14 sm:px-8 sm:pt-20 lg:px-12">
            <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">
              <Link href="/projects" className="hover:text-[var(--onr-deep-blue)]">Developments</Link>
              <span className="mx-3">/</span>
              <span className="text-[var(--onr-deep-blue)]">Nandana</span>
            </nav>
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="eyebrow">Flagship Development · {NANDANA.locationShort}</p>
                <h1 className="display-xl mt-6">
                  {NANDANA.name}
                  <span className="mt-2 block text-[0.42em] italic text-[var(--onr-secondary-text)]">{NANDANA.descriptor}</span>
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="font-heading text-3xl leading-snug">{NANDANA.tagline}</p>
                <p className="mt-3 text-[15px] italic text-[var(--onr-secondary-text)]">{NANDANA.secondaryTagline}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#enquire" className="btn btn-solid">Request a Private Viewing</a>
                  <a href="#plans" className="btn btn-line">Villa Plans</a>
                  <BrochureDownload slug="nandana" projectName="Nandana" label="Brochure" className="btn btn-line" />
                </div>
              </div>
            </div>

            <ScrollVideo
              src={project?.hero_config?.video_url || undefined}
              poster={project?.hero_config?.image || "/projects/nandana/hero.jpg"}
              alt="Nandana farm-villa estate in daylight"
              className="mt-12 aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white shadow-[0_30px_80px_-30px_rgba(36,84,122,0.45)] sm:aspect-[16/9] lg:aspect-[21/9]"
            />

            <dl className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {NANDANA.heroFacts.map((f, i) => (
                <div key={f.label} className="rounded-2xl bg-[var(--onr-light-blue)] px-6 py-6">
                  <dd className="font-heading text-4xl leading-none text-[var(--onr-deep-blue)]">{f.value}</dd>
                  <dt className="mt-2 text-[10.5px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <nav aria-label="On this page" className="sticky top-[72px] z-30 border-y border-[var(--onr-hairline)] bg-white/90 backdrop-blur">
          <ul className="mx-auto flex max-w-[80rem] gap-1 overflow-x-auto px-5 py-2 text-[13px] font-medium sm:px-8 lg:px-10">
            {[["Ratio", "#ratio"], ["Plans", "#plans"], ["Clubhouse", "#clubhouse"], ["Pricing", "#pricing"], ["Location", "#location"]].map(([l, h]) => (
              <li key={h}><a href={h} className="block whitespace-nowrap rounded-full px-4 py-1.5 text-[var(--onr-secondary-text)] transition hover:bg-[var(--onr-light-blue)] hover:text-[var(--onr-deep-blue)]">{l}</a></li>
            ))}
            <li className="ml-auto"><a href="#enquire" className="block whitespace-nowrap rounded-full bg-[var(--onr-deep-blue)] px-4 py-1.5 text-white">Private Viewing</a></li>
          </ul>
        </nav>

        {/* 200 / 800 */}
        <Section id="ratio" eyebrow="The Signature Ratio" title={NANDANA.ratio.headline} lead={NANDANA.ratio.body}>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="mx-auto max-w-md rounded-3xl bg-[var(--onr-light-blue)] p-7">
                <PlotDiagram house={NANDANA.ratio.house} garden={NANDANA.ratio.garden} />
              </div>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
              <ul className="divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]">
                {[
                  ["Villa", "About 200 sq. yd on a 1,000 sq. yd plot"],
                  ["Garden", "About 800 sq. yd of private lawn, fruit trees, plunge pool or garden"],
                  ["Plot", "100 × 90 ft, East & West facing"],
                  ["Build", "Now or later, with Nandana's designs or your own architect"],
                ].map(([k, v]) => (
                  <li key={k} className="grid grid-cols-[6rem_1fr] gap-4 py-4 text-[15.5px]">
                    <span className="pt-0.5 text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">{k}</span>
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* ESTATE + LANDSCAPE */}
        <Section
          tint
          eyebrow="The Estate"
          title="Sixty acres, four plots to the acre."
          lead="A gated community with its perimeter compound wall already complete, planned around trees, water and generous distances between homes."
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="curtain" className="lg:col-span-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/projects/nandana/layout.jpg" alt="Nandana layout plan" className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lg" />
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">Aerial view of a 1,000 sq. yd plot. Artist's impression.</p>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={100}>
              <dl className="divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]">
                {NANDANA.scale.map((f) => (
                  <div key={f.value} className="py-5">
                    <dt className="font-heading text-3xl">{f.value}</dt>
                    <dd className="mt-1 text-sm text-[var(--onr-secondary-text)]">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Landscape Pedigree</p>
              <h3 className="font-heading display-md mt-4">{NANDANA.landscape.studio}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">{NANDANA.landscape.est}</p>
              <p className="mt-6 text-[15.5px] leading-relaxed">{NANDANA.landscape.leads}.</p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--onr-secondary-text)]">{NANDANA.landscape.known}</p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--onr-secondary-text)]">{NANDANA.landscape.biodiversity}</p>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={100}>
              <dl className="grid grid-cols-2 gap-3">
                {NANDANA.landscape.features.map((f) => (
                  <div key={f.label} className="rounded-2xl bg-[var(--onr-light-green)] p-6">
                    <dd className="font-heading text-5xl leading-none text-[var(--onr-deep-blue)]">{f.value}</dd>
                    <dt className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--onr-secondary-text)]">{f.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Section>

        {/* LIFE ON THE LAND — brochure imagery */}
        <section className="pb-4 pt-2">
          <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-4 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
            {[
              ["/projects/nandana/layout-west.jpg", "Aerial view of a 1,000 sq. yd plot with pool deck, tree court and garden walk", "The plot, from above"],
              ["/projects/nandana/facade.jpg", "Nandana villa with a planted upper terrace and permeable paver courtyard", "Crafted for light, air and longevity"],
              ["/projects/nandana/nature.jpg", "Shaded lawn at golden hour", "The rhythm of golden days"],
            ].map(([src, alt, cap]) => (
              <Reveal as="article" key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl border border-[var(--onr-hairline)] object-cover" />
                <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--onr-secondary-text)]">{cap}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CLUBHOUSE */}
        <Section id="clubhouse" eyebrow="Clubhouse & Amenities" title={NANDANA.clubhouse.headline} lead={NANDANA.clubhouse.note}>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {NANDANA.clubhouse.items.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 70} className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <p className="text-[11px] tracking-[0.2em] text-[var(--onr-primary-blue)]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-xl leading-tight">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{a.body}</p>
              </Reveal>
            ))}
          </ul>
        </Section>

        {/* VILLA PLANS */}
        <Section id="plans" tint eyebrow="Villa Plans" title="Three ways to live on the land." lead="Two 3BHK farm villas of about 2,190 sq. ft, and an optional larger upgrade on the same plot.">
          <VillaPlanTabs plans={NANDANA.plans} />
        </Section>

        {/* PRICING */}
        <Section id="pricing" eyebrow="Pricing" title={NANDANA.pricing.headline} lead={NANDANA.pricing.body}>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {NANDANA.pricing.steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.step}
                delay={i * 90}
                className={`rounded-2xl border p-7 shadow-sm ${s.emphasis ? "border-[var(--onr-nature-green)]/40 bg-[var(--onr-light-green)]" : "border-[var(--onr-hairline)] bg-white"}`}
              >
                <p className="text-[11px] tracking-[0.2em] text-[var(--onr-primary-blue)]">STEP {s.step}</p>
                <p className="mt-4 text-[13px] leading-snug text-[var(--onr-secondary-text)]">{s.label}</p>
                <p className="font-heading mt-5 text-5xl leading-none">{s.price}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[var(--onr-secondary-text)]">{s.unit}</p>
                <p className="mt-5 border-t border-[var(--onr-hairline)] pt-4 text-sm">{s.note}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-6 flex flex-col justify-between gap-4 rounded-2xl bg-[var(--onr-light-blue)] p-7 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">{NANDANA.pricing.villa.label}</p>
              <p className="font-heading mt-2 text-4xl">{NANDANA.pricing.villa.price}</p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--onr-secondary-text)]">{NANDANA.pricing.villa.note}</p>
          </Reveal>
        </Section>

        {/* LOCATION */}
        <Section id="location" tint eyebrow="Location" title={NANDANA.location.headline} lead={`${NANDANA.locationLine}. ${NANDANA.location.body}`}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <ul className="divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]">
                {NANDANA.location.distances.map((d) => (
                  <li key={d.place} className="flex items-baseline justify-between gap-6 py-4">
                    <span className="text-[15.5px]">{d.place}</span>
                    <span className="font-heading text-2xl">{d.time}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={100}>
              <p className="border-l border-[var(--onr-primary-blue)] pl-5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{NANDANA.independenceNote}</p>
            </Reveal>
          </div>
        </Section>

        {/* APPROVALS + ENQUIRY */}
        <section id="enquire" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Private Viewing</p>
              <h2 className="display-lg mt-5">Walk the land.</h2>
              <p className="mt-6 text-[16px] leading-relaxed text-[var(--onr-secondary-text)]">
                Write to One Nine Rezo&apos;s desk to arrange a site visit, request the villa plans, or discuss plot selection.
              </p>
              <div className="mt-8 space-y-3 text-[15px]">
                <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-[var(--onr-nature-green)]" strokeWidth={1.4} /><a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-[var(--onr-nature-green)]">{phone}</a></p>
                <p className="flex items-center gap-3"><Mail className="h-4 w-4 text-[var(--onr-nature-green)]" strokeWidth={1.4} /><a href={`mailto:${email}`} className="hover:text-[var(--onr-nature-green)]">{email}</a></p>
              </div>
              <div className="mt-8"><BrochureDownload slug="nandana" projectName="Nandana" label="Download the brochure" className="btn btn-solid" /></div>
              <div className="mt-10 border-t border-[var(--onr-hairline)] pt-6">
                <RelationshipBadge relationshipType={project?.relationship_type ?? "onr_promoted"} developerName={project?.developer_name} />
                <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{NANDANA.operationsNote} {approvals}</p>
                {rera && <p className="mt-2 text-sm text-[var(--onr-dark-text)]">TG-RERA: {rera}</p>}
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <div className="rounded-3xl border border-[var(--onr-hairline)] bg-white p-7 shadow-sm sm:p-10">
                <h3 className="font-heading mb-6 text-3xl">Request a Private Viewing</h3>
                <EnquiryForm
                  category="project"
                  projectId={project?.id}
                  projectName="Nandana — A Farm-Villa Estate"
                  sourcePage="/projects/nandana"
                  submitLabel="Request a Private Viewing"
                  disclaimerText="Pricing and availability are indicative and subject to change. This is not an offer or contract."
                />
              </div>
            </Reveal>
          </div>
          <p className="mx-auto mt-14 max-w-[84rem] px-5 text-xs leading-relaxed text-[var(--onr-secondary-text)] sm:px-8 lg:px-12">
            Images and plans are illustrative. Registration and applicable taxes are extra. {NANDANA.independenceNote}
          </p>
        </section>
      </main>
      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} enquireHref="#enquire" />

      <Footer settings={settings} />
    </div>
  );
}
