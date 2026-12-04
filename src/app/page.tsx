import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Handshake, Ruler, ShieldCheck, TreePine } from "lucide-react";
import { getGlobalSettings, getHomepageSections, getProjects } from "@/lib/data/cms-queries";
import { DEFAULT_HOMEPAGE_SECTIONS } from "@/lib/default-data";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { MoreDevelopments } from "@/components/public/MoreDevelopments";
import { ContactDock } from "@/components/public/ContactDock";
import { ScrollVideo } from "@/components/public/ScrollVideo";
import { Reveal } from "@/components/public/Reveal";
import { InquiryButton } from "@/components/public/InquiryProvider";
import { ClientFilms, type ClientFilm } from "@/components/public/ClientFilms";
import { Signature } from "@/components/public/Signature";
import { PlotDiagram } from "@/components/public/PlotDiagram";
import type { HomepageSection, Project } from "@/types/cms";

export const dynamic = "force-dynamic";

const PILLAR_ICONS = [ShieldCheck, TreePine, Ruler, Handshake];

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

      <main id="main" className="flex-1">
        {/* 2 ─ HERO */}
        {!hidden.has("hero") && (
          <section className="relative overflow-hidden bg-gradient-to-b from-[var(--onr-light-blue)] via-[var(--onr-soft-bg)] to-[var(--onr-white)]">
            <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[var(--onr-primary-blue)]/15 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-[var(--onr-nature-green)]/15 blur-3xl" />
            <div className="relative mx-auto max-w-[80rem] px-5 pb-28 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-36 lg:pt-20">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-6">
                  {hc.eyebrow && (
                    <p className="inline-flex items-center gap-2 rounded-full border border-[var(--onr-hairline)] bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--onr-deep-blue)] shadow-sm backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--onr-nature-green)]" aria-hidden />
                      {String(hc.eyebrow)}
                    </p>
                  )}
                  <h1 className="display-xl mt-6 text-[var(--onr-dark-text)]">{hero.title}</h1>
                  <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">{hero.subtitle}</p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    {hero.cta_primary_label && (
                      <Link href={hero.cta_primary_href || "/projects"} className="btn btn-solid">
                        {hero.cta_primary_label}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                      </Link>
                    )}
                    {hero.cta_secondary_label && (
                      <Link href={hero.cta_secondary_href || "/#partnerships"} className="btn btn-line bg-white/70">
                        {hero.cta_secondary_label}
                      </Link>
                    )}
                  </div>
                  <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[13px] text-[var(--onr-secondary-text)]">
                    {["Clear title", "Plain disclosure", "Nature-first planning"].map((t) => (
                      <li key={t} className="inline-flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[var(--onr-nature-green)]" strokeWidth={1.8} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative lg:col-span-6">
                  <ScrollVideo
                    src={hero.video_url || undefined}
                    poster={hero.media_url || "/images/hero-landscape.svg"}
                    alt="View of a farm-villa estate set among mature trees"
                    className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white shadow-[0_30px_80px_-30px_rgba(36,84,122,0.45)]"
                  />
                  {show.name && (
                    <Link
                      href={String(show.href || "/projects/nandana")}
                      className="group absolute -bottom-10 left-4 right-4 rounded-2xl border border-[var(--onr-hairline)] bg-white/95 p-5 shadow-xl backdrop-blur transition hover:-translate-y-0.5 sm:left-auto sm:right-6 sm:w-[24rem]"
                    >
                      <p className="eyebrow !text-[var(--onr-nature-green)]">{String(show.eyebrow || "Flagship")}</p>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <h2 className="font-heading text-2xl">{String(show.name)}</h2>
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--onr-deep-blue)] text-white transition group-hover:bg-[var(--onr-nature-green)]">
                          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-[var(--onr-secondary-text)]">{String(show.descriptor || "")} · {String(show.line || "")}</p>
                      {Array.isArray(show.facts) && (
                        <dl className="mt-4 grid grid-cols-4 gap-2 border-t border-[var(--onr-hairline)] pt-3">
                          {(show.facts as Array<{ value: string; label: string }>).map((f) => (
                            <div key={f.label}>
                              <dd className="font-heading text-lg leading-none text-[var(--onr-deep-blue)]">{f.value}</dd>
                              <dt className="mt-1 text-[9.5px] uppercase tracking-[0.1em] text-[var(--onr-secondary-text)]">{f.label}</dt>
                            </div>
                          ))}
                        </dl>
                      )}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3 ─ FOUR PILLARS */}
        {!hidden.has("pillars") && pillars.length > 0 && (
          <section aria-label="What we stand for" className="relative z-10 mx-auto -mt-10 max-w-[80rem] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => {
                const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
                return (
                  <Reveal key={p.title} delay={i * 80} className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-5 text-lg leading-snug">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{p.description}</p>
                  </Reveal>
                );
              })}
            </div>
          </section>
        )}

        {/* 4 ─ FLAGSHIP · NANDANA */}
        {!hidden.has("flagship") && (
        <section id="nandana" className="scroll-mt-20 py-24 lg:py-32">
          <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="eyebrow">{String(fc.eyebrow || "Flagship Development")}</p>
              <h2 className="display-lg mt-4">{fl.title}</h2>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">{fl.subtitle}</p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-7">
                <Reveal>
                  <ScrollVideo
                    src={fl.video_url || undefined}
                    poster={fl.media_url || "/images/nandana-plan.svg"}
                    alt="Nandana layout plan: 218 plots, central boulevard, pond and clubhouse"
                    className="aspect-[3/2] overflow-hidden rounded-3xl border border-[var(--onr-hairline)] bg-[var(--onr-light-blue)]"
                    parallax={false}
                  />
                </Reveal>
                <Reveal delay={100} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {(((show.facts as Array<{ value: string; label: string }>) || [])).map((f) => (
                    <div key={f.label} className="rounded-2xl bg-[var(--onr-light-blue)] p-5 text-center">
                      <p className="font-heading text-3xl text-[var(--onr-deep-blue)]">{f.value}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[var(--onr-secondary-text)]">{f.label}</p>
                    </div>
                  ))}
                </Reveal>
                {(fc.landscape_note || fc.villa_options) && (
                  <Reveal delay={160} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {fc.landscape_note ? (
                      <div className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--onr-primary-blue)]">Landscape</p>
                        <p className="mt-2 text-[14.5px] leading-relaxed">{String(fc.landscape_note)}</p>
                      </div>
                    ) : null}
                    {fc.villa_options ? (
                      <div className="rounded-2xl border border-[var(--onr-hairline)] bg-white p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--onr-primary-blue)]">Villa options &amp; pricing</p>
                        <p className="mt-2 text-[14.5px] leading-relaxed">{String(fc.villa_options)}</p>
                      </div>
                    ) : null}
                  </Reveal>
                )}
              </div>

              <div className="lg:col-span-5">
                <Reveal delay={80} className="rounded-3xl border border-[var(--onr-hairline)] bg-white p-7 shadow-sm sm:p-8">
                  <p className="font-heading text-2xl">
                    {String(fc.name || "Nandana")} <span className="font-normal text-[var(--onr-secondary-text)]">· {String(fc.descriptor || "A Farm-Villa Estate")}</span>
                  </p>
                  <dl className="mt-5 divide-y divide-[var(--onr-hairline)] text-[14.5px]">
                    {((fc.facts || []) as Array<{ label: string; value: string }>).map((f) => (
                      <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
                        <dt className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--onr-primary-blue)]">{f.label}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mx-auto mt-6 max-w-[15rem] rounded-2xl bg-[var(--onr-soft-bg)] p-3">
                    <PlotDiagram house={Number(fc.house) || 200} garden={Number(fc.garden) || 800} />
                  </div>
                  <p className="mt-2 text-center text-[11px] uppercase tracking-[0.14em] text-[var(--onr-secondary-text)]">One 1,000 sq. yd plot, to scale</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={fl.cta_primary_href || "/projects/nandana"} className="btn btn-solid">
                      {fl.cta_primary_label || "Explore Nandana"}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                    </Link>
                    {fl.cta_secondary_label && (
                      <InquiryButton type="nandana" className="btn btn-line">
                        {fl.cta_secondary_label}
                      </InquiryButton>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* 5 ─ SIGNATURE PRESENTATION · MYCASA (sage band) */}
        {!hidden.has("signature") && (
        <section className="bg-[var(--onr-light-green)] py-24 lg:py-28">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
            <Reveal className="lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sg.media_url || "/images/mycasa-elevation.svg"}
                alt="Elevation of triplex villas at Bollineni's MyCasa"
                className="aspect-[16/11] w-full rounded-3xl border border-white object-cover shadow-[0_24px_60px_-30px_rgba(60,90,50,0.5)]"
              />
            </Reveal>
            <Reveal className="lg:col-span-6" delay={100}>
              <p className="eyebrow !text-[var(--onr-nature-green)]">{String(sc.eyebrow || "Signature Presentation · Presented by One Nine Rezo")}</p>
              <h2 className="display-lg mt-4">{sg.title}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-[var(--onr-dark-text)]/80">{sg.subtitle}</p>
              <dl className="mt-7 grid grid-cols-2 gap-3">
                {((sc.specs || []) as Array<{ label: string; value: string }>).slice(0, 6).map((s) => (
                  <div key={s.label} className="rounded-xl bg-white/80 px-4 py-3">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--onr-nature-green)]">{s.label}</dt>
                    <dd className="mt-1 text-[14.5px] leading-snug">{s.value}</dd>
                  </div>
                ))}
              </dl>
              {(sc.rera || sc.promoter) && (
                <p className="mt-5 text-[13px] text-[var(--onr-secondary-text)]">
                  {sc.promoter ? <>Promoter: {String(sc.promoter)}</> : null}
                  {sc.rera ? <> · RERA {String(sc.rera)}</> : null}
                </p>
              )}
              {sc.disclosure && <p className="mt-2 text-xs leading-relaxed text-[var(--onr-secondary-text)]">{String(sc.disclosure)}</p>}
              <Link href={sg.cta_primary_href || "/projects/bollinenis-mycasa"} className="btn btn-green mt-7">
                {sg.cta_primary_label || "View the Presentation"}
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Link>
            </Reveal>
          </div>
        </section>
        )}

        {/* 6 ─ MORE DEVELOPMENTS */}
        {!hidden.has("portfolio") && (
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-10">
            <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow">Developments</p>
                <h2 className="display-lg mt-4">{pt.title}</h2>
                <p className="mt-4 text-[17px] text-[var(--onr-secondary-text)]">{pt.subtitle}</p>
              </div>
              {pt.cta_primary_label && (
                <Link href={pt.cta_primary_href || "/projects"} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--onr-deep-blue)] hover:text-[var(--onr-nature-green)]">
                  {pt.cta_primary_label}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              )}
            </Reveal>
            <MoreDevelopments others={projects.filter((p) => !["nandana", "bollinenis-mycasa"].includes(p.slug))} />
            {up.title && (
              <Reveal className="mt-14 flex flex-col gap-5 rounded-2xl bg-[var(--onr-light-blue)] p-7 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="eyebrow">{String(up.title)}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--onr-secondary-text)]">{String(up.body || "")}</p>
                </div>
                <InquiryButton type="available" className="btn btn-line shrink-0 bg-white">
                  {String(up.cta || "Discuss a Development")}
                </InquiryButton>
              </Reveal>
            )}
          </div>
        </section>
        )}

        {/* 7 ─ APPROACH */}
        {!hidden.has("approach") && (
        <section className="bg-[var(--onr-soft-bg)] py-24 lg:py-28">
          <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-10">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Our Approach</p>
              <h2 className="display-lg mt-4">{ap.title}</h2>
              <p className="mt-4 text-[17px] text-[var(--onr-secondary-text)]">{ap.subtitle}</p>
            </Reveal>
            <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stages.map((s, i) => (
                <Reveal as="li" key={s.step} delay={i * 90} className="relative rounded-2xl border border-[var(--onr-hairline)] bg-white p-7 shadow-sm">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--onr-primary-blue)]">Stage {s.step}</span>
                  <h3 className="mt-4 text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--onr-secondary-text)]">{s.description}</p>
                  {i < stages.length - 1 && <span aria-hidden className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-white text-[var(--onr-primary-blue)] shadow lg:grid"><ArrowRight className="h-3.5 w-3.5" /></span>}
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
        )}

        {/* 8 ─ PARTNERSHIPS */}
        {!hidden.has("partnerships") && (
        <section id="partnerships" className="scroll-mt-20 py-24 lg:py-28">
          <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="eyebrow">Partnerships</p>
              <h2 className="display-lg mt-4">{pa.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[var(--onr-secondary-text)]">{pa.subtitle}</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {(["investors", "landowners"] as const).map((k, idx) => {
                const col = (pc[k] || {}) as C;
                const tone = idx === 0 ? "bg-[var(--onr-light-blue)]" : "bg-[var(--onr-light-green)]";
                return (
                  <Reveal key={k} delay={idx * 100} className={`flex flex-col rounded-3xl p-8 sm:p-10 ${tone}`}>
                    <p className="eyebrow">{String(col.eyebrow || "")}</p>
                    <h3 className="mt-3 text-3xl">{String(col.title || "")}</h3>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--onr-secondary-text)]">{String(col.body || "")}</p>
                    <ul className="mt-6 space-y-3 text-[14.5px]">
                      {((col.points || []) as string[]).map((p) => (
                        <li key={p} className="flex gap-3">
                          <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--onr-deep-blue)]" strokeWidth={1.8} />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <InquiryButton
                        type={k === "investors" ? "investor" : "landowner"}
                        className={idx === 0 ? "btn btn-solid" : "btn btn-line bg-white"}
                      >
                        {String(col.cta || "Request Investor / JV Brief")}
                      </InquiryButton>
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
        {!hidden.has("stories") && films.length > 0 && (
        <section className="bg-[var(--onr-soft-bg)] py-24 lg:py-28">
          <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-10">
            <Reveal className="mb-10 max-w-2xl">
              <p className="eyebrow">Client Stories</p>
              <h2 className="display-lg mt-4">{st.title}</h2>
              <p className="mt-4 text-[17px] text-[var(--onr-secondary-text)]">{st.subtitle}</p>
            </Reveal>
            <ClientFilms films={films} />
          </div>
        </section>
        )}

        {/* 10 ─ FOUNDER */}
        {!hidden.has("founder") && (
        <section className="py-24 lg:py-28">
          <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-10">
            <Reveal className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-[var(--onr-hairline)] bg-gradient-to-br from-white via-white to-[var(--onr-light-blue)] p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
              {foc.photo_url ? (
                <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--onr-light-blue)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={String(foc.photo_url)} alt={String(foc.founder_name || settings.founder_name)} className="h-full w-full object-cover" />
                    <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/90 px-4 py-3 backdrop-blur">
                      <p className="font-heading text-[15px] leading-tight">{String(foc.founder_name || settings.founder_name)}</p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[var(--onr-secondary-text)]">
                        {settings.footer_config?.founder_title || "Founder & Director"}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className={foc.photo_url ? "lg:col-span-8" : "mx-auto max-w-3xl text-center lg:col-span-12"}>
                <p className="eyebrow">Founder&apos;s Message</p>
                <h2 className="display-lg mt-3">{fo.title}</h2>
                <blockquote className={`mt-6 text-[19px] italic leading-relaxed text-[var(--onr-dark-text)]/90 ${foc.photo_url ? "border-l-[3px] border-[var(--onr-primary-blue)] pl-5" : "mx-auto"}`}>
                  {String(foc.quote || "Real estate should inspire confidence long before construction begins — through honesty, thoughtful land stewardship, and spaces built for real human life.")}
                </blockquote>
                <p className={`mt-5 max-w-2xl text-[16px] leading-relaxed text-[var(--onr-secondary-text)] ${foc.photo_url ? "" : "mx-auto"}`}>{fo.subtitle}</p>
                <div className={`mt-6 flex flex-wrap items-end gap-6 ${foc.photo_url ? "justify-between" : "justify-center"}`}>
                  <div className="max-w-full [&_.signature-ink]:!text-[3.1rem] sm:[&_.signature-ink]:!text-[5rem]">
                  <Signature
                    name={String(foc.founder_name || settings.founder_name)}
                    role={String(foc.founder_role || `${settings.footer_config?.founder_title || "Founder & Director"}, ${settings.company_name}`)}
                  />
                  </div>
                  {fo.cta_primary_label && (
                    <Link href={fo.cta_primary_href || "/about"} className="btn btn-line">
                      {fo.cta_primary_label}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        )}

        {/* CLOSING CTA */}
        <section className="px-5 pb-24 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[80rem] overflow-hidden rounded-3xl bg-[var(--onr-deep-blue)] px-8 py-14 text-center text-white sm:px-14 sm:py-16">
            <h2 className="mx-auto max-w-2xl !text-white display-md">Let&apos;s build something meaningful.</h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] text-white/75">
              Visit Nandana, see the Signature Presentation, or talk to us about a development.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <InquiryButton type="nandana" className="btn bg-white text-[var(--onr-deep-blue)] hover:bg-[var(--onr-light-blue)]">Request a Private Viewing</InquiryButton>
              <a href={`tel:${settings.contact_details.phone.replace(/[^+\d]/g, "")}`} className="btn !border-white/50 !text-white hover:bg-white/10">Call {settings.contact_details.phone}</a>
            </div>
          </div>
        </section>
      </main>
      <ContactDock phone={settings.contact_details.phone} whatsapp={settings.contact_details.whatsapp} enquireHref="/#partnerships" />


      <Footer settings={settings} />
    </div>
  );
}
