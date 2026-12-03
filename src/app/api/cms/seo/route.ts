import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requirePermission("seo.manage");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("seo_metadata")
    .select("*")
    .order("entity_type", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ seo: data });
}

export async function PUT(request: NextRequest) {
  const auth = await requirePermission("seo.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.entity_type || !body.entity_id) {
    return NextResponse.json({ error: "entity_type and entity_id are required." }, { status: 400 });
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("seo_metadata")
    .upsert(
      {
        entity_type: body.entity_type,
        entity_id: body.entity_id,
        slug: body.slug || "",
        seo_title: body.seo_title || "",
        meta_description: body.meta_description || "",
        canonical_url: body.canonical_url || "",
        og_title: body.og_title || "",
        og_description: body.og_description || "",
        og_image_url: body.og_image_url || "",
        no_index: Boolean(body.no_index),
        structured_data: body.structured_data || {},
        updated_at: new Date().toISOString(),
      },
      { onConflict: "entity_type,entity_id" }
    )
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "seo.updated",
    entityType: body.entity_type,
    entityId: body.entity_id,
  });

  return NextResponse.json({ seo: data });
}
