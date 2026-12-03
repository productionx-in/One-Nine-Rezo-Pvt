import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/cms";
import { RelationshipBadge } from "./RelationshipBadge";

/** The lead developments as two rounded cards: image, role, price, availability. */
export function DevelopmentIndex({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((p) => {
        const d = (p.developer_details || {}) as Record<string, unknown>;
        const price = String(d.price_line || "");
        const availability = String(d.availability || "");
        const image = p.hero_config?.image || p.gallery?.[0]?.url || "/images/hero-landscape.svg";
        return (
          <li key={p.id}>
            <Link
              href={`/projects/${p.slug}`}
              className="group block overflow-hidden rounded-3xl border border-[var(--onr-hairline)] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--onr-light-blue)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04]" />
                {availability && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[var(--onr-nature-green)] shadow">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--onr-nature-green)]" aria-hidden />
                    {availability}
                  </span>
                )}
              </div>
              <div className="p-6 sm:p-7">
                <RelationshipBadge relationshipType={p.relationship_type} developerName={p.developer_name} />
                <div className="mt-3 flex items-start justify-between gap-4">
                  <h3 className="text-2xl leading-tight transition-colors group-hover:text-[var(--onr-deep-blue)]">{p.name}</h3>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] transition group-hover:bg-[var(--onr-deep-blue)] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--onr-secondary-text)]">{p.location}</p>
                {price && <p className="mt-4 text-[15px] font-semibold text-[var(--onr-deep-blue)]">{price}</p>}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
