"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { Project } from "@/types/cms";
import { RelationshipBadge } from "./RelationshipBadge";

interface PortfolioGridProps {
  projects: Project[];
  categories?: string[];
  showFilters?: boolean;
}

const DEFAULT_CATEGORIES = [
  "All",
  "Residential Developments",
  "Weekend Homes",
  "Farmland Communities",
  "Other Projects",
];

export function PortfolioGrid({
  projects,
  categories = DEFAULT_CATEGORIES,
  showFilters = true,
}: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] text-white"
                    : "border-slate-200 bg-white text-[var(--onr-secondary-text)] hover:border-[var(--onr-primary-blue)] hover:text-[var(--onr-deep-blue)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-10 text-center">
          <p className="text-sm text-[var(--onr-secondary-text)]">
            No developments are currently listed under &ldquo;{selectedCategory}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const heroImage =
              project.hero_config?.image ||
              project.gallery?.[0]?.url ||
              "/images/hero-architecture.svg";

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all hover:border-[var(--onr-primary-blue)] hover:shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--onr-light-blue)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroImage}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-sm bg-white/95 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--onr-deep-blue)]">
                    {project.status_label}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[var(--onr-secondary-text)]">
                    <span className="font-medium uppercase tracking-wider text-[var(--onr-nature-green)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">
                    {project.name}
                  </h3>

                  {project.location && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--onr-secondary-text)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--onr-primary-blue)]" />
                      {project.location}
                    </p>
                  )}

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--onr-secondary-text)]">
                    {project.short_description}
                  </p>

                  <div className="mt-4">
                    <RelationshipBadge
                      relationshipType={project.relationship_type}
                      developerName={project.developer_name}
                    />
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[var(--onr-deep-blue)] transition-colors hover:text-[var(--onr-primary-blue)]"
                    >
                      View Development
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
