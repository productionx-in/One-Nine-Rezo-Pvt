import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const body = await request.json();

  const supabase = await createServerSupabase();
  const changes = {
    title: body.title,
    hero_config: body.hero_config,
    sections: body.sections,
    is_published: body.is_published,
    updated_at: new Date().toISOString(),
    updated_by: auth.profile.id,
  };
  // Built-in pages that have no row yet carry a "page-…" id: create them by slug.
  const query = id.startsWith("page-")
    ? supabase
        .from("pages")
        .upsert(
          { ...changes, slug: body.slug, page_type: body.page_type || "corporate", is_system_page: true },
          { onConflict: "slug" }
        )
    : supabase.from("pages").update(changes).eq("id", id);
  const { data, error } = await query.select().single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "page.updated",
    entityType: "page",
    entityId: id,
    details: { title: data.title },
  });

  return NextResponse.json({ page: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("content.publish");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const supabase = await createServerSupabase();

  const { data: page } = await supabase.from("pages").select("is_system_page").eq("id", id).single();
  if (page?.is_system_page) {
    return NextResponse.json({ error: "System pages cannot be deleted." }, { status: 400 });
  }

  const { error } = await supabase.from("pages").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "page.deleted",
    entityType: "page",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
