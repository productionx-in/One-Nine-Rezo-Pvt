import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import { signBrochureToken } from "@/lib/security/brochure-token";
import { createAdminSupabase, isSupabaseConfigured } from "@/lib/supabase/server";

const BROCHURES: Record<string, { name: string; file: string; download: string }> = {
  nandana: { name: "Nandana", file: "nandana.pdf", download: "Nandana-Brochure-One-Nine-Rezo.pdf" },
};

const schema = z.object({
  slug: z.string().refine((s) => s in BROCHURES, "Unknown brochure."),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  source_page: z.string().trim().max(300).optional().default("/"),
  website_hp: z.string().optional(),
});

/** Lead-gated brochure: stores the enquiry, then returns a short-lived download link. */
export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (!checkRateLimit(ip).allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  const body = await request.json().catch(() => ({}));
  if (body.website_hp) {
    return NextResponse.json({ success: true }); // honeypot: pretend success, give nothing
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid details." }, { status: 400 });
  }
  const d = parsed.data;
  const brochure = BROCHURES[d.slug];

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Database is not connected yet, so the brochure cannot be released." }, { status: 503 });
  }

  const admin = createAdminSupabase();
  const { data: project } = await admin.from("projects").select("id").eq("slug", d.slug).maybeSingle();

  const { error } = await admin.from("enquiries").insert({
    name: d.name,
    phone: d.phone,
    email: d.email,
    organisation: "",
    enquiry_category: "project",
    project_id: project?.id ?? null,
    project_name: brochure.name,
    source_page: d.source_page,
    domain: request.headers.get("host") || "oneninerezo.com",
    message: `Downloaded the ${brochure.name} brochure.`,
    metadata: { lead_source: "brochure_download", brochure: d.slug },
    status: "New",
    ip_hash: hashIp(ip),
  });
  if (error) {
    return NextResponse.json({ error: "Unable to save your details. Please try again." }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    url: `/api/brochure/${d.slug}?t=${signBrochureToken(d.slug)}`,
  });
}
