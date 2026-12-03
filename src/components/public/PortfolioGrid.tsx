"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/cms";
import { RelationshipBadge } from "./RelationshipBadge";

interface PortfolioGridProps {
  projects: Project[];
  categories?: string[];
  showFilters?: boolean;
}

const DEFAULT_CATEGORIES = ["All", "Weekend Homes", "Residential Developments", "Farmland Communities", "Other Projects"];

export function PortfolioGrid({ projects, categories = DEFAULT_CATEGORIES, showFilters = true }: PortfolioGridProps) {
  const [selected, setSelected] = useState("All");
  const filtered = selected === "All" ? projects : projects.filter((p) => p.category === selected);

  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[var(--onr-hairline)]">
          {categories.map((cat) => {
            const on = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                aria-pressed={on}
                className={`-mb-px border-b pb-3 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  on
                    ? "border-[var(--onr-deep-blue)] text-[var(--onr-deep-blue)]"
                    : "border-transparent text-[var(--onr-secondary-text)] hover:text-[var(--onr-deep-blue)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="border border-[var(--onr-hairline)] p-10 text-center text-sm text-[var(--onr-secondary-text)]">
          No developments are currently listed under &ldquo;{selected}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {filtered.map((project, i) => {
            const image = project.hero_config?.image || project.gallery?.[0]?.url || "/images/hero-landscape.svg";
            const lead = i === 0 && selected === "All" && filtered.length > 2;
            return (
              <article key={project.id} className={`group ${lead ? "md:col-span-2" : ""}`}>
                <Link href={`/projects/${project.slug}`} className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--onr-deep-blue)]">
                  <div className={`relative overflow-hidden border border-[var(--onr-hairline)] bg-[var(--onr-light-blue)] ${lead ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={project.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-0 top-0 bg-[var(--onr-white)] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--onr-deep-blue)]">
                      {project.status_label}
                    </span>
                  </div>
                  <div className={`mt-6 grid gap-x-10 gap-y-3 ${lead ? "md:grid-cols-12" : ""}`}>
                    <div className={lead ? "md:col-span-6" : ""}>
                      <p className="eyebrow">
                        <span className="mr-3 text-[var(--onr-secondary-text)]">{String(i + 1).padStart(2, "0")}</span>
                        {project.category}
                      </p>
                      <h3 className="font-heading mt-3 flex items-start justify-between gap-4 text-3xl leading-tight sm:text-[2.1rem]">
                        {project.name}
                        <ArrowUpRight className="mt-1.5 h-6 w-6 shrink-0 text-[var(--onr-secondary-text)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--onr-nature-green)]" strokeWidth={1.3} />
                      </h3>
                      {project.location && <p className="mt-2 text-sm text-[var(--onr-secondary-text)]">{project.location}</p>}
                      <div className="mt-4">
                        <RelationshipBadge relationshipType={project.relationship_type} developerName={project.developer_name} />
                      </div>
                    </div>
                    <div className={lead ? "md:col-span-6" : "mt-1"}>
                      <p className="text-[15px] leading-relaxed text-[var(--onr-dark-text)]/85">{project.short_description}</p>
                      {project.highlights?.length > 0 && (
                        <ul className="mt-4 divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)] text-[13px] text-[var(--onr-secondary-text)]">
                          {project.highlights.slice(0, 3).map((h) => (
                            <li key={h} className="py-2">{h}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
