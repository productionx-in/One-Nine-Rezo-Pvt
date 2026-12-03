import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";

const updateSchema = z.object({
  status: z
    .enum(["New", "Contacted", "Qualified", "In Discussion", "Converted", "Closed", "Not Relevant"])
    .optional(),
  assigned_to: z.string().uuid().nullable().optional(),
  note: z.string().trim().min(1).max(2000).optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("enquiries.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  const supabase = await createServerSupabase();
  const { data: existing, error: fetchErr } = await supabase
    .from("enquiries")
    .select("notes, status, assigned_to")
    .eq("id", id)
    .single();

  if (fetchErr || !existing) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (parsed.data.status) updates.status = parsed.data.status;
  if (parsed.data.assigned_to !== undefined) updates.assigned_to = parsed.data.assigned_to;
  if (parsed.data.note) {
    const existingNotes = Array.isArray(existing.notes) ? existing.notes : [];
    updates.notes = [
      ...existingNotes,
      {
        author: auth.profile.full_name || auth.profile.email,
        text: parsed.data.note,
        created_at: new Date().toISOString(),
      },
    ];
  }

  const { data, error } = await supabase
    .from("enquiries")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "enquiry.updated",
    entityType: "enquiry",
    entityId: id,
    details: { status: updates.status, noteAdded: Boolean(parsed.data.note) },
  });

  return NextResponse.json({ enquiry: data });
}
