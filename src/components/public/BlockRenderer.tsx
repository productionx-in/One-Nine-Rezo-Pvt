import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import type { PageBlock, Project } from "@/types/cms";
import { EnquiryForm } from "./EnquiryForm";
import { ProjectRows } from "./ProjectRows";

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
  accentColor = "#24547A",
}: BlockRendererProps) {
  return (
    <div>
      {blocks
        .filter((b) => !b.isHidden)
        .map((block) => {
          switch (block.type) {
            case "hero":
              return (
                <section key={block.id} className="section">
                  <div className="wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      {block.title && (
                        <h2 className="h2">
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
                          style={{ backgroundColor: accentColor, borderColor: accentColor }}
                          className="btn mt-6 !text-white"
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
                          className="w-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </section>
              );

            case "text_image":
              return (
                <section key={block.id} className="section">
                  <div className="wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className={block.image ? "lg:col-span-6" : "lg:col-span-12"}>
                      {block.title && (
                        <h2 className="h2">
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
                          className="w-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </section>
              );

            case "full_width_image":
              return (
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={block.image}
                        alt={block.title || "Architectural landscape"}
                        loading="lazy"
                        className="max-h-[540px] w-full object-cover"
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
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-8">
                        {block.title}
                      </h2>
                    )}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {(block.images || []).map((img, idx) => (
                        <figure key={idx} className="overflow-hidden bg-white">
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
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-6">
                        {block.title}
                      </h2>
                    )}
                    {block.videoUrl && (
                      <div className="aspect-video overflow-hidden bg-slate-100">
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
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-6">
                        {block.title}
                      </h2>
                    )}
                    <ProjectRows projects={projects} />
                  </div>
                </section>
              );

            case "features":
            case "amenities":
              return (
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-6">
                        {block.title}
                      </h2>
                    )}
                    <ul className="max-w-3xl border-t border-[var(--onr-hairline)]">
                      {(block.items || []).map((item, idx) => (
                        <li key={idx} className="border-b border-[var(--onr-hairline)] py-4">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              );

            case "specifications":
              return (
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-6">
                        {block.title}
                      </h2>
                    )}
                    <dl className="rows max-w-3xl">
                      {(block.specs || []).map((spec, idx) => (
                        <div key={idx}>
                          <dt>{spec.label}</dt>
                          <dd>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </section>
              );

            case "location_map":
              return (
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-6">
                        {block.title}
                      </h2>
                    )}
                    {block.mapEmbedUrl ? (
                      <iframe src={block.mapEmbedUrl} title={block.title || "Location map"} className="h-96 w-full" loading="lazy" />
                    ) : (
                      block.body && <p className="max-w-3xl">{block.body}</p>
                    )}
                  </div>
                </section>
              );

            case "statistics":
              return (
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-8">
                        {block.title}
                      </h2>
                    )}
                    <dl className="rows max-w-3xl">
                      {(block.stats || []).map((st, idx) => (
                        <div key={idx}>
                          <dt>{st.label}</dt>
                          <dd>{st.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </section>
              );

            case "testimonials":
              return (
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-8">
                        {block.title}
                      </h2>
                    )}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {(block.testimonials || []).map((t, idx) => (
                        <blockquote
                          key={idx}
                          className="bg-[var(--onr-soft-bg)] p-6"
                        >
                          <p className="leading-relaxed text-[var(--onr-dark-text)]">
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
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2 mb-6">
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
                          className="flex items-center justify-between bg-white p-4 transition-colors hover:border-[var(--onr-primary-blue)]"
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
                <section key={block.id} className="section bg-[var(--onr-soft-bg)]">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2">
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
                        style={{ backgroundColor: accentColor, borderColor: accentColor }}
                        className="btn mt-6 !text-white"
                      >
                        {block.ctaLabel}
                      </Link>
                    )}
                  </div>
                </section>
              );

            case "enquiry_form":
              return (
                <section key={block.id} id="enquire" className="section scroll-mt-20">
                  <div className="wrap">
                    <div className="max-w-3xl">
                      {block.title && (
                        <h2 className="h2">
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
                <section key={block.id} className="section">
                  <div className="wrap grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                    {block.image && (
                      <div className="lg:col-span-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={block.image}
                          alt={block.subtitle || "Founder"}
                          className="w-full object-cover"
                        />
                      </div>
                    )}
                    <div className={block.image ? "lg:col-span-8" : "lg:col-span-12"}>
                      {block.title && (
                        <h2 className="h2">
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
                <section key={block.id} className="section">
                  <div className="wrap">
                    {block.title && (
                      <h2 className="h2">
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
