import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";
import { DEFAULT_PROJECTS } from "@/lib/default-data";
import { upgradeProject } from "@/lib/content/upgrade";

export async function GET() {
  const auth = await requirePermission("projects.edit");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ projects: (data || []).map((p) => upgradeProject(p, DEFAULT_PROJECTS)) });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("projects.create");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  if (!body.name || !body.slug) {
    return NextResponse.json({ error: "Project name and slug are required." }, { status: 400 });
  }

  // Mandatory relationship validation before publishing
  if (body.is_published && !body.relationship_type) {
    return NextResponse.json(
      {
        error:
          "You must select a project relationship (Developed, Promoted, or Signature Presentation) before publishing.",
      },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("projects")
    .insert({
      slug: String(body.slug).toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      name: body.name,
      category: body.category || "Residential Developments",
      status_label: body.status_label || "Upcoming",
      relationship_type: body.relationship_type || null,
      relationship_disclosure: body.relationship_disclosure || "",
      developer_name: body.developer_name || "",
      developer_details: body.developer_details || {},
      location: body.location || "",
      short_description: body.short_description || "",
      full_description: body.full_description || "",
      hero_config: body.hero_config || {},
      sections: body.sections || [],
      highlights: body.highlights || [],
      amenities: body.amenities || [],
      specifications: body.specifications || [],
      location_advantages: body.location_advantages || [],
      floor_plans: body.floor_plans || [],
      brochures: body.brochures || [],
      gallery: body.gallery || [],
      videos: body.videos || [],
      contact_details: body.contact_details || {},
      is_featured: Boolean(body.is_featured),
      is_published: Boolean(body.is_published),
      is_microsite_enabled: Boolean(body.is_microsite_enabled),
      microsite_branding: body.microsite_branding || {},
      updated_by: auth.profile.id,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "project.created",
    entityType: "project",
    entityId: data.id,
    details: { name: data.name, slug: data.slug, relationship: data.relationship_type },
  });

  return NextResponse.json({ project: data }, { status: 201 });
}
