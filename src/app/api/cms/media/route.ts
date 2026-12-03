import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createAdminSupabase, createServerSupabase } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const auth = await requirePermission("media.upload");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { searchParams } = new URL(request.url);
  const fileType = searchParams.get("type");
  const q = searchParams.get("q");

  const supabase = await createServerSupabase();
  let query = supabase.from("media").select("*").order("created_at", { ascending: false });
  if (fileType && fileType !== "all") query = query.eq("file_type", fileType);
  if (q) query = query.or(`file_name.ilike.%${q}%,alt_text.ilike.%${q}%`);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ media: data });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("media.upload");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const fileType = String(formData.get("file_type") || "image");
  const altText = String(formData.get("alt_text") || "");
  const description = String(formData.get("description") || "");
  const isPrivate = formData.get("is_private") === "true";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A file is required." }, { status: 400 });
  }

  const bucket = isPrivate ? "private-documents" : "public-media";
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const storagePath = `${fileType}/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const admin = createAdminSupabase();
  const { error: uploadErr } = await admin.storage.from(bucket).upload(storagePath, buffer, {
    contentType: file.type || "application/octet-stream",
    upsert: false,
  });

  if (uploadErr) {
    return NextResponse.json({ error: uploadErr.message }, { status: 500 });
  }

  let publicUrl = "";
  if (!isPrivate) {
    const { data: urlData } = admin.storage.from(bucket).getPublicUrl(storagePath);
    publicUrl = urlData.publicUrl;
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("media")
    .insert({
      file_name: file.name,
      storage_path: storagePath,
      public_url: publicUrl,
      bucket,
      file_type: fileType,
      mime_type: file.type || "application/octet-stream",
      size_bytes: file.size,
      alt_text: altText,
      description,
      is_private: isPrivate,
      uploaded_by: auth.profile.id,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "media.uploaded",
    entityType: "media",
    entityId: data.id,
    details: { file_name: file.name, is_private: isPrivate },
  });

  return NextResponse.json({ media: data }, { status: 201 });
}
