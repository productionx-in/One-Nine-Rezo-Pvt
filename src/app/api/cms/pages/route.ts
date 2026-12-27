import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";
import { DEFAULT_PAGES } from "@/lib/default-data";
import { upgradePage } from "@/lib/content/upgrade";

export async function GET() {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("pages")
    .select("*")
    .order("is_system_page", { ascending: false })
    .order("title", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const rows = (data || []).map((p) => upgradePage(p, DEFAULT_PAGES));
  const missing = DEFAULT_PAGES.filter((d) => !rows.some((r) => r.slug === d.slug));
  return NextResponse.json({ pages: [...rows, ...missing] });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.title || !body.slug) {
    return NextResponse.json({ error: "Title and slug are required." }, { status: 400 });
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("pages")
    .insert({
      slug: String(body.slug).toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      title: body.title,
      page_type: body.page_type || "landing",
      hero_config: body.hero_config || {},
      sections: body.sections || [],
      is_published: Boolean(body.is_published),
      is_system_page: false,
      updated_by: auth.profile.id,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "page.created",
    entityType: "page",
    entityId: data.id,
    details: { slug: data.slug, title: data.title },
  });

  return NextResponse.json({ page: data }, { status: 201 });
}
