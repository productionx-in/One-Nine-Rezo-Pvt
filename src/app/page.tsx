import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getGlobalSettings, getHomepageSections, getProjects } from "@/lib/data/cms-queries";
import { DEFAULT_HOMEPAGE_SECTIONS } from "@/lib/default-data";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { DevelopmentIndex } from "@/components/public/DevelopmentIndex";
import { MoreDevelopments } from "@/components/public/MoreDevelopments";
import { ContactDock } from "@/components/public/ContactDock";
import { ScrollVideo } from "@/components/public/ScrollVideo";
import { Reveal } from "@/components/public/Reveal";
import { PartnershipModal } from "@/components/public/PartnershipModal";
import { ClientFilms, type ClientFilm } from "@/components/public/ClientFilms";
import { Signature } from "@/components/public/Signature";
import { PlotDiagram } from "@/components/public/PlotDiagram";
import type { HomepageSection, Project } from "@/types/cms";

export const dynamic = "force-dynamic";

type C = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Flagship order on the homepage grid; anything else follows by recency. */
const PROJECT_ORDER = ["nandana", "bollinenis-mycasa", "vajra-residences", "vasavi-enclave"];
function orderProjects(projects: Project[]): Project[] {
  const rank = (p: Project) => {
    const i = PROJECT_ORDER.indexOf(p.slug);
    return i === -1 ? PROJECT_ORDER.length : i;
  };
  return [...projects].sort((a, b) => rank(a) - rank(b));
}

export default async function HomePage() {
  const [settings, allSections, allProjects] = await Promise.all([
    getGlobalSettings(),
    getHomepageSections(true),
    getProjects(true),
  ]);
  const projects = orderProjects(allProjects);

  // CMS rows win; any missing key falls back to the shipped default so the page never breaks.
  // Rows switched off in /admin (hidden or unpublished) hide their section.
  const byKey = new Map<string, HomepageSection>();
  DEFAULT_HOMEPAGE_SECTIONS.forEach((s) => byKey.set(s.section_key, s));
  allSections.forEach((s) => byKey.set(s.section_key, { ...s, content: s.content ?? {} }));
  const hidden = new Set(
    allSections.filter((s) => !s.is_visible || !s.is_published).map((s) => s.section_key)
  );
  const get = (k: string) => byKey.get(k) as HomepageSection;
  const c = (k: string) => (get(k).content || {}) as C;

  /* ------------------------------ HERO ------------------------------ */
  const hero = get("hero");
  const hc = c("hero");
  const show = (hc.showcase || {}) as C;

  /* ---------------------------- FLAGSHIP ---------------------------- */
  const fl = get("flagship");
  const fc = c("flagship");

  /* --------------------------- SIGNATURE ---------------------------- */
  const sg = get("signature");
  const sc = c("signature");

  const pt = get("portfolio");
  const ptc = c("portfolio");
  const up = (ptc.upcoming || {}) as C;

  const ap = get("approach");
  const stages = (c("approach").stages || []) as Array<{ step: string; title: string; description: string }>;

  const pa = get("partnerships");
  const pc = c("partnerships");

  const st = get("stories");
  const stc = c("stories");
  const films = ((stc.videos || []) as ClientFilm[]).filter((v) => v?.video_url);

  const fo = get("founder");
  const foc = c("founder");
  const pillars = (c("pillars").pillars || []) as Array<{ title: string; description: string }>;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />

      <main className="flex-1">
        {/* 2 ─ DAYLIGHT HERO */}
        {!hidden.has("hero") && (
          <section className="relative border-b border-[var(--onr-hairline)]">
            <div className="mx-auto max-w-[84rem] px-5 pb-10 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  {hc.eyebrow && <p className="eyebrow">{String(hc.eyebrow)}</p>}
                  <h1 className="display-xl mt-6">{hero.title}</h1>
                </div>
                <div className="lg:col-span-4 lg:pb-3">
                  <p className="text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">{hero.subtitle}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {hero.cta_primary_label && (
                      <Link href={hero.cta_primary_href || "/projects"} className="btn btn-solid">
                        {hero.cta_primary_label}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                    )}
                    {hero.cta_secondary_label && (
                      <Link href={hero.cta_secondary_href || "/#partnerships"} className="btn btn-line">
                        {hero.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* hero visual / scroll-video stage */}
              <div className="relative mt-12 lg:mt-16">
                <ScrollVideo
                  src={hero.video_url || undefined}
                  poster={hero.media_url || "/images/hero-landscape.svg"}
                  alt="Daylight view of a farm-villa estate set among mature trees"
                  className="aspect-[4/3] w-full border border-[var(--onr-hairline)] sm:aspect-[16/9] lg:aspect-[21/9]"
                />
                {show.name && (
                  <Link
                    href={String(show.href || "/projects/nandana")}
                    className="group relative -mt-px block border border-[var(--onr-hairline)] bg-[var(--onr-white)] p-6 sm:p-7 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[34rem] lg:border-b-0 lg:border-r-0"
                  >
                    <p className="eyebrow">{String(show.eyebrow || "Now presenting")}</p>
                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h2 className="font-heading text-4xl">
                        {String(show.name)}
                        <span className="ml-3 text-xl italic text-[var(--onr-secondary-text)]">{String(show.descriptor || "")}</span>
                      </h2>
                      <ArrowRight className="h-5 w-5 shrink-0 text-[var(--onr-nature-green)] transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                    </div>
                    <p className="mt-2 text-sm text-[var(--onr-secondary-text)]">{String(show.line || "")}</p>
                    {Array.isArray(show.facts) && (
                      <dl className="mt-5 grid grid-cols-4 gap-3 border-t border-[var(--onr-hairline)] pt-4">
                        {(show.facts as Array<{ value: string; label: string }>).map((f) => (
                          <div key={f.label}>
                            <dt className="sr-only">{f.label}</dt>
                            <dd className="font-heading text-2xl leading-none">{f.value}</dd>
                            <dd className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-[var(--onr-secondary-text)]">{f.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 3 ─ FOUR-PILLAR GOVERNANCE STRIP */}
        {!hidden.has("pillars") && pillars.length > 0 && (
          <section aria-label="Governance" className="border-b border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)]">
            <div className="mx-auto grid max-w-[84rem] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 80} className="border-[var(--onr-hairline)] px-5 py-9 sm:px-8 lg:border-l lg:first:border-l-0 [&:not(:last-child)]:border-b lg:[&:not(:last-child)]:border-b-0 sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0">
                  <p className="text-[11px] tracking-[0.2em] text-[var(--onr-primary-blue)]">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="font-heading mt-3 text-[1.65rem] leading-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{p.description}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 4 ─ FLAGSHIP · NANDANA */}
        {!hidden.has("flagship") && (
        <section id="nandana" className="border-b border-[var(--onr-hairline)] py-24 lg:py-32">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <Reveal>
                  <p className="eyebrow">{String(fc.eyebrow || "Flagship Development")}</p>
                  <h2 className="display-lg mt-5">{fl.title}</h2>
                  <p className="mt-3 font-heading text-2xl italic text-[var(--onr-secondary-text)]">
                    {String(fc.name || "Nandana")} — {String(fc.descriptor || "A Farm-Villa Estate")}
                  </p>
                  <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[var(--onr-dark-text)]/85">{fl.subtitle}</p>
                </Reveal>
                <Reveal delay={120}>
                  <dl className="mt-10 divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]">
                    {((fc.facts || []) as Array<{ label: string; value: string }>).map((f) => (
                      <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 text-[15px]">
                        <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)] pt-1">{f.label}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Link href={fl.cta_primary_href || "/projects/nandana"} className="btn btn-solid">
                      {fl.cta_primary_label || "Explore Nandana"}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                    {fl.cta_secondary_label && (
                      <Link href={fl.cta_secondary_href || "/projects/nandana#enquire"} className="btn btn-line">
                        {fl.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                  {fc.tagline && <p className="mt-8 text-sm italic text-[var(--onr-secondary-text)]">{String(fc.tagline)}</p>}
                </Reveal>
              </div>

              <div className="space-y-6 lg:col-span-6">
                <Reveal variant="curtain">
                  <ScrollVideo
                    src={fl.video_url || undefined}
                    poster={fl.media_url || "/images/nandana-plan.svg"}
                    alt="Nandana layout plan: 218 plots, central boulevard, pond and clubhouse"
                    className="aspect-[3/2] border border-[var(--onr-hairline)]"
                    parallax={false}
                  />
                </Reveal>
                <Reveal delay={150}>
                  <div className="mx-auto max-w-md border border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] p-6">
                    <PlotDiagram house={Number(fc.house) || 200} garden={Number(fc.garden) || 800} />
                    <p className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">
                      One 1,000 sq. yd plot, drawn to scale
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        )}

        {/* 5 ─ SIGNATURE PRESENTATION · MYCASA */}
        {!hidden.has("signature") && (
        <section className="border-b border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-24 lg:py-32">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <Reveal className="max-w-3xl">
              <p className="eyebrow">{String(sc.eyebrow || "Signature Presentation · Presented by One Nine Rezo")}</p>
              <h2 className="display-lg mt-5">{sg.title}</h2>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--onr-dark-text)]/85">{sg.subtitle}</p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal variant="curtain" className="lg:col-span-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sg.media_url || "/images/mycasa-elevation.svg"}
                  alt="Elevation of triplex villas at Bollineni's MyCasa"
                  className="aspect-[16/10] w-full border border-[var(--onr-hairline)] object-cover"
                />
              </Reveal>
              <Reveal className="lg:col-span-5" delay={100}>
                <dl className="divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)]">
                  {((sc.specs || []) as Array<{ label: string; value: string }>).map((s) => (
                    <div key={s.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 text-[14.5px]">
                      <dt className="pt-0.5 text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                  {sc.rera && (
                    <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 text-[14.5px]">
                      <dt className="pt-0.5 text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">RERA</dt>
                      <dd>{String(sc.rera)}</dd>
                    </div>
                  )}
                  {sc.promoter && (
                    <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 text-[14.5px]">
                      <dt className="pt-0.5 text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">Promoter</dt>
                      <dd>{String(sc.promoter)}</dd>
                    </div>
                  )}
                </dl>
                {sc.disclosure && <p className="mt-5 text-xs leading-relaxed text-[var(--onr-secondary-text)]">{String(sc.disclosure)}</p>}
                <Link href={sg.cta_primary_href || "/projects/bollinenis-mycasa"} className="btn btn-line mt-8">
                  {sg.cta_primary_label || "View the Presentation"}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        )}

        {/* 6 ─ SELECTED DEVELOPMENTS */}
        {!hidden.has("portfolio") && (
        <section className="border-b border-[var(--onr-hairline)] py-24 lg:py-32">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow">Developments</p>
                <h2 className="display-lg mt-5">{pt.title}</h2>
                <p className="mt-5 text-[17px] text-[var(--onr-secondary-text)]">{pt.subtitle}</p>
              </div>
              {pt.cta_primary_label && (
                <Link href={pt.cta_primary_href || "/projects"} className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--onr-deep-blue)] hover:text-[var(--onr-nature-green)]">
                  {pt.cta_primary_label}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                </Link>
              )}
            </Reveal>

            <DevelopmentIndex projects={projects.filter((p) => ["nandana", "bollinenis-mycasa"].includes(p.slug))} />
            <MoreDevelopments others={projects.filter((p) => !["nandana", "bollinenis-mycasa"].includes(p.slug))} />

            {up.title && (
              <Reveal className="mt-16 grid grid-cols-1 gap-6 border-t border-[var(--onr-hairline)] pt-8 md:grid-cols-12 md:items-center">
                <p className="eyebrow md:col-span-3">{String(up.title)}</p>
                <p className="text-[15px] leading-relaxed text-[var(--onr-secondary-text)] md:col-span-6">{String(up.body || "")}</p>
                <div className="md:col-span-3 md:text-right">
                  <Link href={String(up.href || "/#partnerships")} className="text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--onr-deep-blue)] underline decoration-[var(--onr-hairline)] underline-offset-8 hover:text-[var(--onr-nature-green)]">
                    {String(up.cta || "Discuss a Development")}
                  </Link>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        )}

        {/* 7 ─ OUR APPROACH */}
        {!hidden.has("approach") && (
        <section className="border-b border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-24 lg:py-28">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Our Approach</p>
              <h2 className="display-lg mt-5">{ap.title}</h2>
              <p className="mt-5 text-[17px] text-[var(--onr-secondary-text)]">{ap.subtitle}</p>
            </Reveal>
            <ol className="mt-14 grid grid-cols-1 border-t border-[var(--onr-deep-blue)] md:grid-cols-4">
              {stages.map((s, i) => (
                <Reveal as="li" key={s.step} delay={i * 90} className="py-8 md:border-l md:border-[var(--onr-hairline)] md:px-7 md:first:border-l-0 md:first:pl-0">
                  <span className="font-heading text-5xl text-[var(--onr-primary-blue)]">{s.step}</span>
                  <h3 className="font-heading mt-6 text-3xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{s.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        )}

        {/* 8 ─ CAPITAL & LAND PARTNERSHIPS */}
        {!hidden.has("partnerships") && (
        <section id="partnerships" className="scroll-mt-20 border-b border-[var(--onr-hairline)] py-24 lg:py-32">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <Reveal className="max-w-3xl">
              <p className="eyebrow">Partnerships</p>
              <h2 className="display-lg mt-5">{pa.title}</h2>
              <p className="mt-6 text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">{pa.subtitle}</p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 border border-[var(--onr-hairline)] md:grid-cols-2">
              {(["investors", "landowners"] as const).map((k, idx) => {
                const col = (pc[k] || {}) as C;
                return (
                  <Reveal key={k} delay={idx * 100} className={`p-8 sm:p-12 ${idx === 0 ? "border-b border-[var(--onr-hairline)] md:border-b-0 md:border-r" : ""}`}>
                    <p className="eyebrow">{String(col.eyebrow || "")}</p>
                    <h3 className="font-heading mt-4 text-4xl">{String(col.title || "")}</h3>
                    <p className="mt-5 text-[15.5px] leading-relaxed text-[var(--onr-secondary-text)]">{String(col.body || "")}</p>
                    <ul className="mt-7 divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)] text-[14.5px]">
                      {((col.points || []) as string[]).map((p) => (
                        <li key={p} className="py-3">{p}</li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <PartnershipModal
                        initialTrack={k === "investors" ? "investor" : "landowner"}
                        triggerLabel={String(col.cta || "Request Investor / JV Brief")}
                        triggerClassName={idx === 0 ? "btn btn-solid" : "btn btn-line"}
                        disclaimer={String(pc.disclaimer || "")}
                      />
                    </div>
                  </Reveal>
                );
              })}
            </div>
            {pc.disclaimer && <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[var(--onr-secondary-text)]">{String(pc.disclaimer)}</p>}
          </div>
        </section>

        )}

        {/* 9 ─ CLIENT STORIES */}
        {!hidden.has("stories") && (
        <section className="border-b border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] py-24 lg:py-28">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
            <Reveal className="mb-12 max-w-2xl">
              <p className="eyebrow">Client Stories</p>
              <h2 className="display-lg mt-5">{st.title}</h2>
              <p className="mt-5 text-[17px] text-[var(--onr-secondary-text)]">{st.subtitle}</p>
            </Reveal>
            <ClientFilms films={films} emptyNote={String(stc.empty_note || "")} />
          </div>
        </section>

        )}

        {/* 10 ─ FOUNDER'S VISION */}
        {!hidden.has("founder") && (
        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow">Founder&apos;s Vision</p>
              <h2 className="display-xl mt-6">{fo.title}</h2>
            </Reveal>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-6">
              <Reveal>
                <p className="text-[17px] leading-relaxed text-[var(--onr-dark-text)]/85">{fo.subtitle}</p>
                {fo.cta_primary_label && (
                  <Link href={fo.cta_primary_href || "/about"} className="mt-6 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--onr-deep-blue)] hover:text-[var(--onr-nature-green)]">
                    {fo.cta_primary_label}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                  </Link>
                )}
              </Reveal>
              <div className="mt-14 overflow-visible">
                <Signature
                  name={String(foc.founder_name || settings.founder_name)}
                  role={String(foc.founder_role || `${settings.footer_config?.founder_title || "Founder & Director"}, ${settings.company_name}`)}
                />
              </div>
            </div>
          </div>
        </section>
        )}
      </main>
      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} enquireHref="/#partnerships" />


      <Footer settings={settings} />
    </div>
  );
}
