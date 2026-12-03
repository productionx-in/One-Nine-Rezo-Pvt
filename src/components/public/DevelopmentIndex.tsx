import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/cms";
import { RelationshipBadge } from "./RelationshipBadge";

/**
 * The two developments we lead with, as a large editorial index.
 * Thumbnails sit on the right and brighten on hover.
 */
export function DevelopmentIndex({ projects }: { projects: Project[] }) {
  return (
    <ul className="border-t border-[var(--onr-deep-blue)]">
      {projects.map((p, i) => {
        const d = (p.developer_details || {}) as Record<string, unknown>;
        const price = String(d.price_line || "");
        const availability = String(d.availability || "");
        const image = p.hero_config?.image || p.gallery?.[0]?.url || "/images/hero-landscape.svg";
        return (
          <li key={p.id} className="border-b border-[var(--onr-hairline)]">
            <Link
              href={`/projects/${p.slug}`}
              className="group grid grid-cols-1 items-center gap-6 py-9 focus:outline-none focus-visible:bg-[var(--onr-soft-bg)] md:grid-cols-12 md:gap-8 md:py-11"
            >
              <span className="hidden text-[11px] tracking-[0.2em] text-[var(--onr-primary-blue)] md:col-span-1 md:block">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="md:col-span-6">
                <RelationshipBadge relationshipType={p.relationship_type} developerName={p.developer_name} />
                <h3 className="font-heading mt-3 flex items-start gap-3 text-4xl leading-[1.05] transition-colors group-hover:text-[var(--onr-nature-green)] sm:text-5xl">
                  {p.name}
                  <ArrowUpRight className="mt-2 h-7 w-7 shrink-0 text-[var(--onr-secondary-text)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.2} />
                </h3>
                <p className="mt-3 text-sm text-[var(--onr-secondary-text)]">{p.location}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                  {price && <span className="font-medium text-[var(--onr-dark-text)]">{price}</span>}
                  {availability && (
                    <span className="inline-flex items-center gap-2 text-[var(--onr-nature-green)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--onr-nature-green)]" aria-hidden />
                      {availability}
                    </span>
                  )}
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-[var(--onr-light-blue)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition duration-[900ms] ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
