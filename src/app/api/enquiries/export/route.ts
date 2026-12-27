import { NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";

function csvEscape(val: unknown): string {
  let str = String(val ?? "");
  // Spreadsheets run cells that start like a formula; names and messages are public input.
  if (/^[=@\t\r]/.test(str) || /^[+\-](?![\d\s])/.test(str)) str = `'${str}`;
  return `"${str.replace(/"/g, '""')}"`;
}

export async function GET() {
  const auth = await requirePermission("enquiries.export");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const headers = [
    "ID",
    "Name",
    "Phone",
    "Email",
    "Organisation",
    "Category",
    "Project",
    "Source Page",
    "Domain",
    "Status",
    "Message",
    "Created At",
  ];

  const rows = (data || []).map((row) =>
    [
      csvEscape(row.id),
      csvEscape(row.name),
      csvEscape(row.phone),
      csvEscape(row.email),
      csvEscape(row.organisation),
      csvEscape(row.enquiry_category),
      csvEscape(row.project_name),
      csvEscape(row.source_page),
      csvEscape(row.domain),
      csvEscape(row.status),
      csvEscape(row.message),
      csvEscape(row.created_at),
    ].join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "enquiries.exported_csv",
    entityType: "enquiry",
    details: { count: (data || []).length },
  });

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="onr-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
