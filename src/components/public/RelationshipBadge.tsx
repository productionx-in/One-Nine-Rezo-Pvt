import React from "react";
import { RELATIONSHIP_META } from "@/lib/default-data";
import type { ProjectRelationshipType } from "@/types/cms";

interface RelationshipBadgeProps {
  relationshipType: ProjectRelationshipType | null;
  developerName?: string;
}

export function RelationshipBadge({ relationshipType, developerName }: RelationshipBadgeProps) {
  if (!relationshipType) return null;
  const meta = RELATIONSHIP_META[relationshipType];

  const colorClasses =
    relationshipType === "onr_developed"
      ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] border-[var(--onr-primary-blue)]/40"
      : relationshipType === "onr_promoted"
      ? "bg-[var(--onr-light-green)] text-[#3F5736] border-[var(--onr-nature-green)]/40"
      : "bg-slate-100 text-slate-700 border-slate-300";

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 rounded-sm border px-3 py-1.5 text-xs font-medium ${colorClasses}`}>
      <span>{meta.badge}</span>
      {relationshipType === "third_party_marketed" && developerName && (
        <span className="border-l border-slate-300 pl-2 text-slate-600">
          Developer: {developerName}
        </span>
      )}
    </div>
  );
}
