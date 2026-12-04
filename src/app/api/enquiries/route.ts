import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import { createAdminSupabase, createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { requirePermission } from "@/lib/auth/permissions";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email address.").max(160)]).default(""),
  organisation: z.string().trim().max(160).optional().default(""),
  enquiry_category: z
    .enum(["general", "project", "weekend_homes", "investor", "landowner", "partnership"])
    .default("general"),
  project_id: z.string().uuid().nullable().optional(),
  project_name: z.string().trim().max(200).optional().default(""),
  source_page: z.string().trim().max(300).optional().default("/"),
  domain: z.string().trim().max(200).optional().default("oneninerezo.com"),
  message: z.string().trim().max(3000).optional().default(""),
  metadata: z.record(z.unknown()).optional().default({}),
  website_hp: z.string().optional(), // Honeypot field
});

async function sendNotification(enquiry: Record<string, unknown>) {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "new_enquiry", enquiry }),
      });
    } catch {
      // Do not fail enquiry submission if notification webhook fails
    }
  }
}

export async function GET(request: NextRequest) {
  const auth = await requirePermission("enquiries.view");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  const supabase = await createServerSupabase();
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const category = searchParams.get("category");
  const projectId = searchParams.get("project_id");
  const search = searchParams.get("q");

  let query = supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (status && status !== "All") query = query.eq("status", status);
  if (category && category !== "All") query = query.eq("enquiry_category", category);
  if (projectId && projectId !== "All") query = query.eq("project_id", projectId);
  if (search) {
    query = query.or(
      `name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%,project_name.ilike.%${search}%`
    );
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ enquiries: data });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many enquiries submitted recently. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  let uploadedFile: File | null = null;
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const rawMeta = formData.get("metadata");
    let parsedMeta: Record<string, unknown> = {};
    if (typeof rawMeta === "string" && rawMeta) {
      try {
        parsedMeta = JSON.parse(rawMeta);
      } catch {
        parsedMeta = {};
      }
    }
    const fileEntry = formData.get("document");
    if (fileEntry instanceof File && fileEntry.size > 0) {
      if (fileEntry.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Document size must be under 10 MB." },
          { status: 400 }
        );
      }
      uploadedFile = fileEntry;
    }

    body = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      organisation: formData.get("organisation") || "",
      enquiry_category: formData.get("enquiry_category") || "general",
      project_id: formData.get("project_id") || null,
      project_name: formData.get("project_name") || "",
      source_page: formData.get("source_page") || "/",
      domain: formData.get("domain") || request.headers.get("host") || "oneninerezo.com",
      message: formData.get("message") || "",
      metadata: parsedMeta,
      website_hp: formData.get("website_hp") || "",
    };
  } else {
    body = await request.json();
  }

  // Honeypot spam check
  if (body.website_hp && String(body.website_hp).length > 0) {
    return NextResponse.json({ success: true, message: "Thank you for your enquiry." });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid enquiry input." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Database is not yet connected. Configure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to persist enquiries.",
      },
      { status: 503 }
    );
  }

  const admin = createAdminSupabase();
  const metadata = { ...parsed.data.metadata };

  if (uploadedFile) {
    const safeName = uploadedFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `enquiries/${Date.now()}-${safeName}`;
    const buffer = Buffer.from(await uploadedFile.arrayBuffer());
    const { error: uploadErr } = await admin.storage
      .from("private-documents")
      .upload(storagePath, buffer, {
        contentType: uploadedFile.type || "application/octet-stream",
        upsert: false,
      });

    if (!uploadErr) {
      metadata.document_path = storagePath;
      metadata.document_name = uploadedFile.name;
    }
  }

  const insertPayload = {
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    organisation: parsed.data.organisation,
    enquiry_category: parsed.data.enquiry_category,
    project_id: parsed.data.project_id ?? null,
    project_name: parsed.data.project_name,
    source_page: parsed.data.source_page,
    domain: parsed.data.domain,
    message: parsed.data.message,
    metadata,
    status: "New",
    ip_hash: hashIp(ip),
  };

  const { data, error } = await admin
    .from("enquiries")
    .insert(insertPayload)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: "Unable to save enquiry." }, { status: 500 });
  }

  await sendNotification(data);

  return NextResponse.json(
    {
      success: true,
      id: data.id,
      message: "Thank you. Your enquiry has been recorded and will be reviewed by our team.",
    },
    { status: 201 }
  );
}
