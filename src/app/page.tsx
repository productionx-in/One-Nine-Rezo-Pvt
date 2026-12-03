import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye, Layers, ShieldCheck } from "lucide-react";
import { getGlobalSettings, getHomepageSections, getProjects } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { PortfolioGrid } from "@/components/public/PortfolioGrid";
import { EnquiryForm } from "@/components/public/EnquiryForm";
import type { HomepageSection } from "@/types/cms";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, sections, projects] = await Promise.all([
    getGlobalSettings(),
    getHomepageSections(false),
    getProjects(true),
  ]);

  function renderSection(section: HomepageSection) {
    const content = (section.content || {}) as Record<string, unknown>;

    switch (section.section_key) {
      case "hero":
        return (
          <section
            key={section.id}
            className="relative flex min-h-[78vh] items-center overflow-hidden bg-[var(--onr-soft-bg)]"
          >
            {/* Background Video or Image */}
            {section.video_url ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                src={section.video_url}
              />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.media_url || "/images/hero-architecture.svg"}
                  alt={section.title}
                  className="hidden h-full w-full object-cover md:block md:absolute md:inset-0"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.mobile_media_url || section.media_url || "/images/hero-architecture.svg"}
                  alt={section.title}
                  className="absolute inset-0 h-full w-full object-cover md:hidden"
                />
              </>
            )}
            <div
              className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40"
              style={{ opacity: Math.max(0.65, Number(section.overlay_opacity ?? 0.35) + 0.5) }}
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                {Boolean(content.eyebrow) && (
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                    {String(content.eyebrow)}
                  </p>
                )}
                <h1 className="font-heading text-4xl font-semibold leading-[1.12] text-[var(--onr-dark-text)] sm:text-5xl lg:text-6xl">
                  {section.title}
                </h1>
                <p className="mt-6 text-base leading-relaxed text-[var(--onr-secondary-text)] sm:text-lg">
                  {section.subtitle}
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  {section.cta_primary_label && (
                    <Link
                      href={section.cta_primary_href || "/projects"}
                      className="inline-flex items-center gap-2 rounded-sm bg-[var(--onr-deep-blue)] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1c4362]"
                    >
                      {section.cta_primary_label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  {section.cta_secondary_label && (
                    <Link
                      href={section.cta_secondary_href || "/landowners"}
                      className="inline-flex items-center gap-2 rounded-sm border border-[var(--onr-deep-blue)]/30 bg-white/90 px-6 py-3.5 text-sm font-medium text-[var(--onr-deep-blue)] transition-colors hover:bg-[var(--onr-light-blue)]"
                    >
                      {section.cta_secondary_label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        );

      case "intro": {
        const principles = (content.principles as Array<{ title: string; description: string }>) || [];
        return (
          <section key={section.id} className="bg-white py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-primary-blue)]">
                  One Nine Rezo
                </p>
                <h2 className="font-heading mt-3 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                  {section.subtitle}
                </p>
                {Boolean(content.body_secondary) && (
                  <p className="mt-4 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                    {String(content.body_secondary)}
                  </p>
                )}

                <div className="mt-8 space-y-4">
                  {principles.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-3.5 border-l-2 border-[var(--onr-primary-blue)] pl-4">
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-[var(--onr-dark-text)]">
                          {p.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[var(--onr-secondary-text)]">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {section.cta_primary_label && (
                  <Link
                    href={section.cta_primary_href || "/about"}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:text-[var(--onr-primary-blue)]"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>

              <div className="lg:col-span-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.media_url || "/images/intro-courtyard.svg"}
                  alt={section.title}
                  loading="lazy"
                  className="w-full rounded-sm border border-slate-200 object-cover"
                />
              </div>
            </div>
          </section>
        );
      }

      case "portfolio":
        return (
          <section key={section.id} className="border-y border-slate-100 bg-[var(--onr-soft-bg)] py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)]">
                    Development Portfolio
                  </p>
                  <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-base text-[var(--onr-secondary-text)]">
                    {section.subtitle}
                  </p>
                </div>
                {section.cta_primary_label && (
                  <Link
                    href={section.cta_primary_href || "/projects"}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:text-[var(--onr-primary-blue)]"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>

              <PortfolioGrid
                projects={projects}
                categories={(content.categories as string[]) || undefined}
              />
            </div>
          </section>
        );

      case "vision":
        return (
          <section key={section.id} className="bg-[var(--onr-light-green)] py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.media_url || "/images/vision-landscape.svg"}
                  alt={section.title}
                  loading="lazy"
                  className="w-full rounded-sm border border-[#78966B]/25 object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-nature-green)]">
                  Our Vision
                </p>
                <h2 className="font-heading mt-3 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[var(--onr-dark-text)]/80">
                  {section.subtitle}
                </p>
                {Boolean(content.body_secondary) && (
                  <p className="mt-4 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                    {String(content.body_secondary)}
                  </p>
                )}
                {section.cta_primary_label && (
                  <Link
                    href={section.cta_primary_href || "/vision"}
                    className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[var(--onr-nature-green)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        );

      case "weekend_homes":
        return (
          <section key={section.id} className="bg-white py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-6">
                {Boolean(content.badge) && (
                  <span className="inline-block rounded-sm bg-[var(--onr-light-green)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--onr-nature-green)]">
                    {String(content.badge)}
                  </span>
                )}
                <h2 className="font-heading mt-4 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                  {section.subtitle}
                </p>
                {Boolean(content.note) && (
                  <p className="mt-4 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-3.5 text-xs text-[var(--onr-secondary-text)]">
                    {String(content.note)}
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  {section.cta_primary_label && (
                    <Link
                      href={section.cta_primary_href || "/weekend-homes"}
                      className="inline-flex items-center gap-2 rounded-sm bg-[var(--onr-deep-blue)] px-6 py-3 text-sm font-medium text-white hover:bg-[#1c4362]"
                    >
                      {section.cta_primary_label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  {section.cta_secondary_label && (
                    <Link
                      href={section.cta_secondary_href || "/weekend-homes#register-interest"}
                      className="inline-flex items-center gap-2 rounded-sm border border-[var(--onr-nature-green)] px-6 py-3 text-sm font-medium text-[var(--onr-nature-green)] hover:bg-[var(--onr-light-green)]"
                    >
                      {section.cta_secondary_label}
                    </Link>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.media_url || "/images/weekend-homes.svg"}
                  alt={section.title}
                  loading="lazy"
                  className="w-full rounded-sm border border-slate-200 object-cover"
                />
              </div>
            </div>
          </section>
        );

      case "approach": {
        const stages =
          (content.stages as Array<{ step: string; title: string; description: string }>) || [];
        return (
          <section key={section.id} className="border-y border-slate-100 bg-[var(--onr-soft-bg)] py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)]">
                  Our Approach
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-3 text-base text-[var(--onr-secondary-text)]">{section.subtitle}</p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stages.map((st, idx) => (
                  <div key={idx} className="rounded-sm border border-slate-200 bg-white p-7">
                    <span className="font-heading text-xs font-semibold tracking-widest text-[var(--onr-primary-blue)]">
                      STAGE {st.step}
                    </span>
                    <h3 className="font-heading mt-3 text-xl font-semibold text-[var(--onr-dark-text)]">
                      {st.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case "investors": {
        const points = (content.points as Array<{ title: string; description: string }>) || [];
        return (
          <section key={section.id} className="bg-white py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)]">
                  Investors &amp; Capital Partners
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                  {section.subtitle}
                </p>
                <div className="mt-8 space-y-4">
                  {points.map((pt, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--onr-deep-blue)]" />
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--onr-dark-text)]">
                          {pt.title}
                        </h3>
                        <p className="text-sm text-[var(--onr-secondary-text)]">{pt.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-7 sm:p-9">
                  <h3 className="font-heading mb-5 text-xl font-semibold text-[var(--onr-dark-text)]">
                    {section.cta_primary_label || "Discuss Investment Opportunities"}
                  </h3>
                  <EnquiryForm
                    category="investor"
                    sourcePage="/"
                    submitLabel={section.cta_primary_label || "Discuss Investment Opportunities"}
                    disclaimerText={String(content.disclaimer || "")}
                  />
                </div>
              </div>
            </div>
          </section>
        );
      }

      case "landowners":
        return (
          <section key={section.id} className="border-y border-slate-100 bg-[var(--onr-light-blue)]/50 py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)]">
                  Landowners &amp; Development Partners
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                  {section.subtitle}
                </p>
                <div className="mt-8 rounded-sm border border-[var(--onr-primary-blue)]/30 bg-white p-5 text-sm text-[var(--onr-secondary-text)]">
                  We evaluate urban residential plots, joint-development parcels, and weekend-home or
                  farmland opportunities across Hyderabad and surrounding growth corridors.
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-sm border border-slate-200 bg-white p-7 sm:p-9">
                  <h3 className="font-heading mb-5 text-xl font-semibold text-[var(--onr-dark-text)]">
                    {section.cta_primary_label || "Discuss a Development Partnership"}
                  </h3>
                  <EnquiryForm
                    category="landowner"
                    sourcePage="/"
                    showDocumentUpload
                    submitLabel={section.cta_primary_label || "Discuss a Development Partnership"}
                    disclaimerText={String(content.disclaimer || "")}
                  />
                </div>
              </div>
            </div>
          </section>
        );

      case "why_onr": {
        const pillars = (content.pillars as Array<{ title: string; description: string }>) || [];
        const icons = [Compass, Eye, Layers, ShieldCheck];
        return (
          <section key={section.id} className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)]">
                  Credibility &amp; Governance
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-3 text-base text-[var(--onr-secondary-text)]">{section.subtitle}</p>
              </div>
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {pillars.map((pillar, idx) => {
                  const Icon = icons[idx % icons.length];
                  return (
                    <div key={idx} className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-6">
                      <Icon className="h-6 w-6 text-[var(--onr-deep-blue)]" />
                      <h3 className="font-heading mt-4 text-lg font-semibold text-[var(--onr-dark-text)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      }

      case "founder":
        return (
          <section key={section.id} className="border-t border-slate-100 bg-[var(--onr-soft-bg)] py-24">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.media_url || "/images/founder-placeholder.svg"}
                  alt={String(content.founder_name || settings.founder_name)}
                  loading="lazy"
                  className="w-full rounded-sm border border-slate-200 object-cover"
                />
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)]">
                  Founder&apos;s Message
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                  {section.title}
                </h2>
                <blockquote className="mt-5 border-l-2 border-[var(--onr-primary-blue)] pl-5 text-lg italic leading-relaxed text-[var(--onr-dark-text)]">
                  &ldquo;{section.subtitle}&rdquo;
                </blockquote>
                <p className="mt-5 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                  {String(content.message || "")}
                </p>
                <p className="mt-3 text-xs text-[var(--onr-secondary-text)]">
                  {String(content.bio || "")}
                </p>
                <div className="mt-6">
                  <div className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
                    {String(content.founder_name || settings.founder_name)}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[var(--onr-secondary-text)]">
                    {String(content.founder_role || "Founder & Managing Director")}
                  </div>
                </div>
                {section.cta_primary_label && (
                  <Link
                    href={section.cta_primary_href || "/about"}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:text-[var(--onr-primary-blue)]"
                  >
                    {section.cta_primary_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        );

      case "final_cta":
        return (
          <section key={section.id} className="relative overflow-hidden bg-[var(--onr-deep-blue)] py-24 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={section.media_url || "/images/cta-greenery.svg"}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
              <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{section.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
                {section.subtitle}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                {section.cta_primary_label && (
                  <Link
                    href={section.cta_primary_href || "/landowners"}
                    className="rounded-sm bg-white px-6 py-3.5 text-sm font-medium text-[var(--onr-deep-blue)] transition-colors hover:bg-[var(--onr-light-blue)]"
                  >
                    {section.cta_primary_label}
                  </Link>
                )}
                {section.cta_secondary_label && (
                  <Link
                    href={section.cta_secondary_href || "/contact"}
                    className="rounded-sm border border-white/50 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    {section.cta_secondary_label}
                  </Link>
                )}
              </div>
            </div>
          </section>
        );

      default:
        return (
          <section key={section.id} className="py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                {section.title}
              </h2>
              <p className="mt-3 text-base text-[var(--onr-secondary-text)]">{section.subtitle}</p>
            </div>
          </section>
        );
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main className="flex-1">{sections.map(renderSection)}</main>
      <Footer settings={settings} />
    </div>
  );
}
