import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";
import { getGlobalSettings } from "@/lib/data/cms-queries";

export async function GET() {
  const auth = await requirePermission("settings.manage");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  return NextResponse.json({ settings: await getGlobalSettings() });
}

export async function PUT(request: NextRequest) {
  const auth = await requirePermission("settings.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  const supabase = await createServerSupabase();

  const { data, error } = await supabase
    .from("global_settings")
    .upsert(
      {
        ...body,
        site_key: "default",
        updated_at: new Date().toISOString(),
        updated_by: auth.profile.id,
      },
      { onConflict: "site_key" }
    )
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "settings.updated",
    entityType: "global_settings",
  });

  return NextResponse.json({ settings: data });
}
