import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("projects.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const body = await request.json();

  if (body.is_published && !body.relationship_type) {
    return NextResponse.json(
      {
        error:
          "A project relationship (ONR Developed, ONR Promoted, or Third-Party Marketed) must be assigned before publishing.",
      },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("projects")
    .update({
      ...body,
      id: undefined,
      created_at: undefined,
      updated_at: new Date().toISOString(),
      updated_by: auth.profile.id,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "project.updated",
    entityType: "project",
    entityId: id,
    details: { name: data.name, is_published: data.is_published },
  });

  return NextResponse.json({ project: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("projects.delete");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { id } = await context.params;
  const supabase = await createServerSupabase();

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "project.deleted",
    entityType: "project",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
