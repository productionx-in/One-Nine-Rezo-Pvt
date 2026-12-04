import { NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { seedStarterProjects } from "@/lib/data/seed-projects";

export const dynamic = "force-dynamic";

export async function POST() {
  const auth = await requirePermission("settings.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const res = await seedStarterProjects();
  if (!res.ok) return NextResponse.json({ error: res.error }, { status: 500 });
  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "seed_starter_content",
    entityType: "projects",
    details: { projects: res.count },
  });
  return NextResponse.json({ ok: true, projects: res.count });
}
