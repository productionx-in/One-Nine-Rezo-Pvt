"use client";

import React, { useId, useState } from "react";
import type { Project } from "@/types/cms";
import { DELIVERED_PROJECTS } from "@/lib/content/archive";
import { DeliveredGrid } from "./DeliveredGrid";
import { ProjectRows } from "./ProjectRows";

/**
 * Deliberately quiet: a small toggle for the rest of the portfolio (homes still
 * available, and delivered projects) so it never competes with the two leads.
 */
export function MoreDevelopments({ others, defaultOpen = false }: { others: Project[]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={id} className="link text-[0.9375rem]">
        {open ? "Hide" : "Show"} other homes and delivered work ({others.length + DELIVERED_PROJECTS.length})
      </button>
      <div id={id} hidden={!open} className="mt-8 space-y-12">
        {others.length > 0 && (
          <div>
            <h3 className="h3 mb-3">Also available</h3>
            <ProjectRows projects={others} />
          </div>
        )}
        <div>
          <h3 className="h3 mb-4">Delivered and sold out</h3>
          <DeliveredGrid />
        </div>
      </div>
    </div>
  );
}
