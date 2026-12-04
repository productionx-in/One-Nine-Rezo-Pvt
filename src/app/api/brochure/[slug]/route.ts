import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { verifyBrochureToken } from "@/lib/security/brochure-token";

export const dynamic = "force-dynamic";

const FILES: Record<string, { file: string; download: string }> = {
  nandana: { file: "nandana.pdf", download: "Nandana-Brochure-One-Nine-Rezo.pdf" },
};

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = FILES[slug];
  if (!entry || !verifyBrochureToken(slug, request.nextUrl.searchParams.get("t"))) {
    return NextResponse.json({ error: "This download link has expired. Please request the brochure again." }, { status: 403 });
  }
  const buf = await readFile(path.join(process.cwd(), "private", "brochures", entry.file));
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${entry.download}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
