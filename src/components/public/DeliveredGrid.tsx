import React from "react";
import { DELIVERED_PROJECTS } from "@/lib/content/archive";

/** Photographs of the delivered, sold-out buildings. */
export function DeliveredGrid() {
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {DELIVERED_PROJECTS.map((p) => (
          <li key={p.slug}>
            {p.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={`${p.name}, ${p.area}`} loading="lazy" className="aspect-[3/4] w-full bg-[var(--onr-soft-bg)] object-cover" />
            )}
            <p className="mt-2 font-semibold leading-snug">{p.name}</p>
            <p className="text-[0.875rem] leading-snug text-[var(--onr-secondary-text)]">
              {p.area} · {p.type}
            </p>
          </li>
        ))}
      </ul>
      <p className="caption mt-4">Every home in these projects has been sold and handed over.</p>
    </>
  );
}
