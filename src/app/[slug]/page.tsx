import React from "react";
import { notFound } from "next/navigation";
import { getPageBySlug } from "@/lib/data/cms-queries";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";

export const dynamic = "force-dynamic";

export default async function CustomCmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) {
    notFound();
  }
  return <CorporatePageShell slug={slug} />;
}
