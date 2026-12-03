import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createAdminSupabase, createServerSupabase } from "@/lib/supabase/server";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("media.upload");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const body = await request.json();

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("media")
    .update({
      alt_text: body.alt_text,
      description: body.description,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ media: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("media.delete");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const supabase = await createServerSupabase();

  const { data: item } = await supabase.from("media").select("*").eq("id", id).single();
  if (!item) return NextResponse.json({ error: "Media item not found." }, { status: 404 });

  const admin = createAdminSupabase();
  await admin.storage.from(item.bucket).remove([item.storage_path]);

  const { error } = await supabase.from("media").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "media.deleted",
    entityType: "media",
    entityId: id,
    details: { file_name: item.file_name },
  });

  return NextResponse.json({ success: true });
}
