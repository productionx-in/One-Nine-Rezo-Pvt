"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { Project } from "@/types/cms";
import { DELIVERED_PROJECTS } from "@/lib/content/archive";

interface MoreDevelopmentsProps {
  /** Secondary developments that are still current (e.g. Vasavi Enclave). */
  others: Project[];
  defaultOpen?: boolean;
}

/**
 * Deliberately quiet: an extra-small toggle that opens the rest of the portfolio
 * (still-available homes, and delivered / sold-out projects) without competing
 * with the two lead developments.
 */
export function MoreDevelopments({ others, defaultOpen = false }: MoreDevelopmentsProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const [tab, setTab] = useState<"current" | "delivered">("current");
  const id = useId();
  const total = others.length + DELIVERED_PROJECTS.length;
  const hasPhoto = (d: (typeof DELIVERED_PROJECTS)[number]) => !!d.image && !d.image.endsWith(".svg") && !failed.has(d.slug);
  const photoCards = DELIVERED_PROJECTS.filter(hasPhoto);
  const archiveRows = DELIVERED_PROJECTS.filter((d) => !hasPhoto(d));

  return (
    <div className="mt-12">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="group inline-flex items-center gap-3 rounded-full border border-[var(--onr-hairline)] px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[var(--onr-secondary-text)] transition-colors hover:border-[var(--onr-deep-blue)] hover:text-[var(--onr-deep-blue)]"
      >
        More developments &amp; delivered work
        <span className="text-[var(--onr-primary-blue)]">{total}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.5} />
      </button>

      <div
        id={id}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "mt-8 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <div role="tablist" aria-label="More developments" className="flex gap-8 border-b border-[var(--onr-hairline)]">
            {(
              [
                ["current", `Also available (${others.length})`],
                ["delivered", `Delivered · Sold out (${DELIVERED_PROJECTS.length})`],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                role="tab"
                type="button"
                tabIndex={open ? 0 : -1}
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className={`-mb-px border-b pb-3 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  tab === k
                    ? "border-[var(--onr-deep-blue)] text-[var(--onr-deep-blue)]"
                    : "border-transparent text-[var(--onr-secondary-text)] hover:text-[var(--onr-deep-blue)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "current" ? (
            <ul className="divide-y divide-[var(--onr-hairline)]">
              {others.map((p) => {
                const d = (p.developer_details || {}) as Record<string, unknown>;
                return (
                  <li key={p.id}>
                    <Link
                      href={`/projects/${p.slug}`}
                      tabIndex={open ? 0 : -1}
                      className="group grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <span className="font-heading text-2xl transition-colors group-hover:text-[var(--onr-nature-green)] sm:col-span-4">{p.name}</span>
                      <span className="text-sm text-[var(--onr-secondary-text)] sm:col-span-4">{p.location}</span>
                      <span className="text-sm sm:col-span-3">
                        {String(d.availability || p.status_label)}
                        {d.price_line ? <span className="text-[var(--onr-secondary-text)]"> · {String(d.price_line)}</span> : null}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--onr-deep-blue)] sm:col-span-1 sm:text-right">View</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div>
              {photoCards.length > 0 && (
                <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
                  {photoCards.map((p) => (
                    <li key={p.slug} className="group">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--onr-hairline)] bg-[var(--onr-light-blue)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={`${p.name}, ${p.area}`}
                          loading="lazy"
                          onError={() => setFailed((f) => new Set(f).add(p.slug))}
                          className="h-full w-full object-cover grayscale-[55%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                        />
                        <span className="absolute left-2 top-2 rounded-full bg-[var(--onr-white)] px-2 py-1 text-[9.5px] font-medium uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">
                          Sold out
                        </span>
                      </div>
                      <p className="font-heading mt-3 text-lg leading-tight">{p.name}</p>
                      <p className="mt-1 text-xs text-[var(--onr-secondary-text)]">
                        {p.area} · {p.type}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
              {archiveRows.length > 0 && (
                <ul className={`divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)] ${photoCards.length > 0 ? "mt-10" : "mt-8"}`}>
                  {archiveRows.map((p) => (
                    <li key={p.slug} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <span className="font-heading text-lg sm:col-span-4">{p.name}</span>
                      <span className="text-sm text-[var(--onr-secondary-text)] sm:col-span-3">{p.area}</span>
                      <span className="text-sm text-[var(--onr-secondary-text)] sm:col-span-3">{p.type}</span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--onr-secondary-text)] sm:col-span-2 sm:text-right">Sold out</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-8 text-xs text-[var(--onr-secondary-text)]">All homes in these projects have been sold and delivered.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
