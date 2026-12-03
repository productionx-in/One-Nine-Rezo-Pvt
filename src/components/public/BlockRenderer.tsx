import React from "react";
import Link from "next/link";
import { CheckCircle2, FileText } from "lucide-react";
import type { PageBlock, Project } from "@/types/cms";
import { EnquiryForm } from "./EnquiryForm";
import { PortfolioGrid } from "./PortfolioGrid";

interface BlockRendererProps {
  blocks: PageBlock[];
  projects?: Project[];
  projectId?: string;
  projectName?: string;
  sourcePage?: string;
  accentColor?: string;
}

export function BlockRenderer({
  blocks,
  projects = [],
  projectId,
  projectName,
  sourcePage = "/",
  accentColor = "#232A22",
}: BlockRendererProps) {
  return (
    <div className="divide-y divide-slate-100">
      {blocks
        .filter((b) => !b.isHidden)
        .map((block) => {
          switch (block.type) {
            case "hero":
              return (
                <section key={block.id} className="relative overflow-hidden bg-[var(--onr-soft-bg)] py-20">
                  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="lg:col-span-6">
                      {block.title && (
                        <h2 className="font-heading text-3xl font-semibold text-[var(--onr-dark-text)] sm:text-4xl">
                          {block.title}
                        </h2>
                      )}
                      {block.subtitle && (
                        <p className="mt-4 text-base leading-relaxed text-[var(--onr-secondary-text)]">
                          {block.subtitle}
                        </p>
                      )}
                      {block.ctaLabel && block.ctaHref && (
                        <Link
                          href={block.ctaHref}
                          style={{ backgroundColor: accentColor }}
                          className="mt-6 inline-block rounded-sm px-6 py-3 text-sm font-medium text-white"
                        >
                          {block.ctaLabel}
                        </Link>
                      )}
                    </div>
                    {block.image && (
                      <div className="lg:col-span-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={block.image}
                          alt={block.title || "Architectural view"}
                          className="w-full rounded-sm border border-slate-200 object-cover"
                        />
                      </div>
                    )}
                  </div>
                </section>
              );

            case "text_image":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className={block.image ? "lg:col-span-6" : "lg:col-span-12"}>
                      {block.title && (
                        <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)] sm:text-3xl">
                          {block.title}
                        </h2>
                      )}
                      {block.body && (
                        <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[var(--onr-secondary-text)]">
                          {block.body}
                        </p>
                      )}
                    </div>
                    {block.image && (
                      <div className="lg:col-span-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={block.image}
                          alt={block.title || "Section illustration"}
                          loading="lazy"
                          className="w-full rounded-sm border border-slate-200 object-cover"
                        />
                      </div>
                    )}
                  </div>
                </section>
              );

            case "full_width_image":
              return (
                <section key={block.id} className="py-12">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {block.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={block.image}
                        alt={block.title || "Architectural landscape"}
                        loading="lazy"
                        className="max-h-[540px] w-full rounded-sm border border-slate-200 object-cover"
                      />
                    )}
                    {block.title && (
                      <p className="mt-3 text-sm text-[var(--onr-secondary-text)]">{block.title}</p>
                    )}
                  </div>
                </section>
              );

            case "image_gallery":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-8 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {(block.images || []).map((img, idx) => (
                        <figure key={idx} className="overflow-hidden rounded-sm border border-slate-200 bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.url}
                            alt={img.alt || `Gallery image ${idx + 1}`}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover"
                          />
                          {img.caption && (
                            <figcaption className="p-3 text-xs text-[var(--onr-secondary-text)]">
                              {img.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "video":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-6 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    {block.videoUrl && (
                      <div className="aspect-video overflow-hidden rounded-sm border border-slate-200 bg-slate-100">
                        {block.videoUrl.includes("youtube.com") || block.videoUrl.includes("vimeo.com") ? (
                          <iframe
                            src={block.videoUrl}
                            title={block.title || "Video"}
                            className="h-full w-full"
                            allowFullScreen
                          />
                        ) : (
                          <video src={block.videoUrl} controls className="h-full w-full object-cover" />
                        )}
                      </div>
                    )}
                  </div>
                </section>
              );

            case "project_grid":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-6 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    <PortfolioGrid projects={projects} />
                  </div>
                </section>
              );

            case "features":
            case "amenities":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-6 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {(block.items || []).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-4"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--onr-nature-green)]" />
                          <span className="text-sm text-[var(--onr-dark-text)]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "specifications":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-6 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    <div className="divide-y divide-slate-200 rounded-sm border border-slate-200 bg-white">
                      {(block.specs || []).map((spec, idx) => (
                        <div key={idx} className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-3">
                          <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-secondary-text)]">
                            {spec.label}
                          </dt>
                          <dd className="text-sm text-[var(--onr-dark-text)] sm:col-span-2">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "location_map":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-6 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    {block.mapEmbedUrl ? (
                      <iframe
                        src={block.mapEmbedUrl}
                        title={block.title || "Location Map"}
                        className="h-96 w-full rounded-sm border border-slate-200"
                        loading="lazy"
                      />
                    ) : (
                      <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8 text-sm text-[var(--onr-secondary-text)]">
                        {block.body || "Location map embed URL can be configured in the CMS Page Builder."}
                      </div>
                    )}
                  </div>
                </section>
              );

            case "statistics":
              return (
                <section key={block.id} className="bg-[var(--onr-soft-bg)] py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-8 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                      {(block.stats || []).map((st, idx) => (
                        <div key={idx} className="rounded-sm border border-slate-200 bg-white p-6">
                          <div className="font-heading text-3xl font-semibold text-[var(--onr-deep-blue)]">
                            {st.value}
                          </div>
                          <div className="mt-1 text-xs uppercase tracking-wider text-[var(--onr-secondary-text)]">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "testimonials":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-8 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {(block.testimonials || []).map((t, idx) => (
                        <blockquote
                          key={idx}
                          className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-6"
                        >
                          <p className="text-sm italic leading-relaxed text-[var(--onr-dark-text)]">
                            &ldquo;{t.quote}&rdquo;
                          </p>
                          <footer className="mt-4 text-xs font-medium text-[var(--onr-deep-blue)]">
                            {t.author} {t.role ? `— ${t.role}` : ""}
                          </footer>
                        </blockquote>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "downloads":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading mb-6 text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(block.downloads || []).map((doc, idx) => (
                        <a
                          key={idx}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-sm border border-slate-200 bg-white p-4 transition-colors hover:border-[var(--onr-primary-blue)]"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-[var(--onr-deep-blue)]" />
                            <span className="text-sm font-medium text-[var(--onr-dark-text)]">
                              {doc.title}
                            </span>
                          </div>
                          <span className="text-xs uppercase text-[var(--onr-secondary-text)]">
                            {doc.fileType || "PDF"}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </section>
              );

            case "cta":
              return (
                <section key={block.id} className="bg-[var(--onr-light-blue)] py-16">
                  <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading text-3xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    {block.subtitle && (
                      <p className="mt-3 text-base text-[var(--onr-secondary-text)]">
                        {block.subtitle}
                      </p>
                    )}
                    {block.ctaLabel && block.ctaHref && (
                      <Link
                        href={block.ctaHref}
                        style={{ backgroundColor: accentColor }}
                        className="mt-6 inline-block rounded-sm px-6 py-3 text-sm font-medium text-white"
                      >
                        {block.ctaLabel}
                      </Link>
                    )}
                  </div>
                </section>
              );

            case "enquiry_form":
              return (
                <section key={block.id} id="enquire" className="bg-[var(--onr-soft-bg)] py-16">
                  <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-sm border border-slate-200 bg-white p-8">
                      {block.title && (
                        <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                          {block.title}
                        </h2>
                      )}
                      {block.subtitle && (
                        <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
                          {block.subtitle}
                        </p>
                      )}
                      <EnquiryForm
                        category={(block.enquiryCategory as "project") || "project"}
                        projectId={projectId}
                        projectName={projectName}
                        sourcePage={sourcePage}
                        accentColor={accentColor}
                      />
                    </div>
                  </div>
                </section>
              );

            case "founder_message":
              return (
                <section key={block.id} className="py-16">
                  <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    {block.image && (
                      <div className="lg:col-span-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={block.image}
                          alt={block.subtitle || "Founder"}
                          className="w-full rounded-sm border border-slate-200 object-cover"
                        />
                      </div>
                    )}
                    <div className={block.image ? "lg:col-span-8" : "lg:col-span-12"}>
                      {block.title && (
                        <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                          {block.title}
                        </h2>
                      )}
                      {block.subtitle && (
                        <p className="mt-1 text-sm font-medium text-[var(--onr-deep-blue)]">
                          {block.subtitle}
                        </p>
                      )}
                      {block.body && (
                        <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[var(--onr-secondary-text)]">
                          {block.body}
                        </p>
                      )}
                    </div>
                  </div>
                </section>
              );

            case "custom_content":
            default:
              return (
                <section key={block.id} className="py-14">
                  <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {block.title && (
                      <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
                        {block.title}
                      </h2>
                    )}
                    {block.body && (
                      <div className="mt-4 whitespace-pre-line text-base leading-relaxed text-[var(--onr-secondary-text)]">
                        {block.body}
                      </div>
                    )}
                  </div>
                </section>
              );
          }
        })}
    </div>
  );
}
