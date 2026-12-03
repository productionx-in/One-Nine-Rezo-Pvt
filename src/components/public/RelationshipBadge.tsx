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
  const isPresentation = relationshipType === "third_party_marketed";

  return (
    <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--onr-nature-green)]">
      <span className="inline-block h-px w-5 bg-[var(--onr-nature-green)]" aria-hidden />
      <span>{meta.badge}</span>
      {isPresentation && developerName && (
        <span className="normal-case tracking-normal text-[var(--onr-secondary-text)]">Promoter: {developerName}</span>
      )}
    </div>
  );
}
