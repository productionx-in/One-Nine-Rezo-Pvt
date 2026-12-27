import React from "react";
import Link from "next/link";
import type { Project } from "@/types/cms";

/** Developments as plain table-like rows: name, place, price or status. */
export function ProjectRows({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <ul className="border-t border-[var(--onr-hairline)]">
      {projects.map((p) => {
        const d = (p.developer_details || {}) as Record<string, unknown>;
        return (
          <li key={p.id} className="border-b border-[var(--onr-hairline)]">
            <Link href={`/projects/${p.slug}`} className="group grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6">
              <span className="font-heading h3 group-hover:underline sm:col-span-4">{p.name}</span>
              <span className="text-[var(--onr-secondary-text)] sm:col-span-4">{p.location}</span>
              <span className="sm:col-span-3">
                {[d.availability || p.status_label, d.price_line].filter(Boolean).map(String).join(" · ")}
              </span>
              <span className="link sm:col-span-1 sm:text-right">View</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
