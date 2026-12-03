import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createAdminSupabase, createServerSupabase } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requirePermission("users.manage");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const supabase = await createServerSupabase();
  const [{ data: users }, { data: logs }] = await Promise.all([
    supabase.from("user_profiles").select("*").order("created_at", { ascending: false }),
    supabase
      .from("audit_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50),
  ]);
  return NextResponse.json({ users: users || [], auditLogs: logs || [] });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("users.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.email || !body.password || !body.role) {
    return NextResponse.json(
      { error: "Email, temporary password, and role are required." },
      { status: 400 }
    );
  }

  const admin = createAdminSupabase();
  const { data: createdUser, error: authErr } = await admin.auth.admin.createUser({
    email: body.email,
    password: body.password,
    email_confirm: true,
  });

  if (authErr || !createdUser.user) {
    return NextResponse.json(
      { error: authErr?.message || "Failed to create auth user." },
      { status: 400 }
    );
  }

  const { data: profile, error: profErr } = await admin
    .from("user_profiles")
    .insert({
      id: createdUser.user.id,
      email: body.email,
      full_name: body.full_name || "",
      role: body.role,
      is_active: true,
    })
    .select()
    .single();

  if (profErr) {
    return NextResponse.json({ error: profErr.message }, { status: 500 });
  }

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "user.created",
    entityType: "user_profile",
    entityId: createdUser.user.id,
    details: { email: body.email, role: body.role },
  });

  return NextResponse.json({ user: profile }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const auth = await requirePermission("users.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: "User id is required." }, { status: 400 });

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("user_profiles")
    .update({
      role: body.role,
      is_active: body.is_active,
      full_name: body.full_name,
      updated_at: new Date().toISOString(),
    })
    .eq("id", body.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "user.updated",
    entityType: "user_profile",
    entityId: body.id,
    details: { role: body.role, is_active: body.is_active },
  });

  return NextResponse.json({ user: data });
}
