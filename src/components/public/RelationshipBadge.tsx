import React from "react";
import { RELATIONSHIP_META } from "@/lib/default-data";
import type { ProjectRelationshipType } from "@/types/cms";

interface RelationshipBadgeProps {
  relationshipType: ProjectRelationshipType | null;
  developerName?: string;
}

/** States One Nine Rezo's exact role in a development. */
export function RelationshipBadge({ relationshipType, developerName }: RelationshipBadgeProps) {
  if (!relationshipType) return null;
  const isPresentation = relationshipType === "third_party_marketed";

  return (
    <p className="text-[0.9375rem]">
      <span className="font-semibold text-[var(--onr-deep-blue)]">{RELATIONSHIP_META[relationshipType].badge}</span>
      {isPresentation && developerName && (
        <span className="block text-[var(--onr-secondary-text)]">Promoter: {developerName}</span>
      )}
    </p>
  );
}
