"use client";

import React, { useState } from "react";
import type { VillaPlan } from "@/lib/content/nandana";

export function VillaPlanTabs({ plans }: { plans: VillaPlan[] }) {
  const [active, setActive] = useState(plans[0]?.id);
  const plan = plans.find((p) => p.id === active) ?? plans[0];
  if (!plan) return null;

  return (
    <div>
      <div role="tablist" aria-label="Villa plans" className="flex flex-wrap gap-2">
        {plans.map((p) => {
          const on = p.id === plan.id;
          return (
            <button
              key={p.id}
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={on}
              aria-controls={`panel-${p.id}`}
              type="button"
              onClick={() => setActive(p.id)}
              className={`rounded-full border px-5 py-2.5 text-[13px] font-semibold transition-colors ${
                on
                  ? "border-[var(--onr-deep-blue)] bg-[var(--onr-deep-blue)] text-white"
                  : "border-[var(--onr-hairline)] bg-white text-[var(--onr-secondary-text)] hover:border-[var(--onr-deep-blue)] hover:text-[var(--onr-deep-blue)]"
              }`}
            >
              {p.tab}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${plan.id}`}
        aria-labelledby={`tab-${plan.id}`}
        className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
      >
        <div className="lg:col-span-7">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-[var(--onr-hairline)] shadow-md bg-[var(--onr-light-blue)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={plan.id} src={plan.image} alt={`${plan.name} elevation`} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[var(--onr-secondary-text)]">
            Illustrative elevation. Final plans on request.
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="eyebrow">{plan.tagline}</p>
          <h3 className="font-heading display-md mt-3">{plan.name}</h3>
          <p className="font-heading mt-6 text-5xl text-[var(--onr-deep-blue)]">{plan.total}</p>
          {plan.breakdown && <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">{plan.breakdown}</p>}
          <ul className="mt-7 divide-y divide-[var(--onr-hairline)] border-y border-[var(--onr-hairline)] text-[15px]">
            {plan.highlights.map((h) => (
              <li key={h} className="py-3">{h}</li>
            ))}
          </ul>
          {plan.note && <p className="mt-5 text-sm text-[var(--onr-secondary-text)]">{plan.note}</p>}
        </div>
      </div>
    </div>
  );
}
