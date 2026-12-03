import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Building2, FileText, Image as ImageIcon, Inbox, LayoutTemplate, Plus } from "lucide-react";
import { getCurrentUserProfile } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const profile = await getCurrentUserProfile();
  if (!profile) {
    redirect("/admin/login");
  }

  const supabase = await createServerSupabase();
  const [{ data: projects }, { data: enquiries }, { data: logs }] = await Promise.all([
    supabase.from("projects").select("id, name, is_published, updated_at"),
    supabase.from("enquiries").select("id, status, project_name, created_at").order("created_at", { ascending: false }),
    supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(8),
  ]);

  const allProjects = projects || [];
  const publishedProjects = allProjects.filter((p) => p.is_published).length;
  const draftProjects = allProjects.length - publishedProjects;

  const allEnquiries = enquiries || [];
  const newEnquiries = allEnquiries.filter((e) => e.status === "New").length;

  // Enquiries by project
  const byProjectMap = new Map<string, number>();
  for (const e of allEnquiries) {
    const key = e.project_name || "General / Corporate";
    byProjectMap.set(key, (byProjectMap.get(key) || 0) + 1);
  }
  const enquiriesByProject = Array.from(byProjectMap.entries()).slice(0, 6);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
          CMS Dashboard
        </h1>
        <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
          Welcome back, {profile.full_name || profile.email}. Manage projects, pages, media, and enquiries.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-sm border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Total Projects
          </div>
          <div className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-deep-blue)]">
            {allProjects.length}
          </div>
        </div>
        <div className="rounded-sm border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Published
          </div>
          <div className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-nature-green)]">
            {publishedProjects}
          </div>
        </div>
        <div className="rounded-sm border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Drafts
          </div>
          <div className="font-heading mt-2 text-3xl font-semibold text-slate-600">
            {draftProjects}
          </div>
        </div>
        <div className="rounded-sm border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Total Enquiries
          </div>
          <div className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-deep-blue)]">
            {allEnquiries.length}
          </div>
        </div>
        <div className="rounded-sm border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            New Enquiries
          </div>
          <div className="font-heading mt-2 text-3xl font-semibold text-[var(--onr-primary-blue)]">
            {newEnquiries}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-sm border border-slate-200 bg-white p-6">
        <h2 className="font-heading mb-4 text-base font-semibold text-[var(--onr-dark-text)]">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-2 rounded-sm bg-[var(--onr-deep-blue)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1c4362]"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </Link>
          <Link
            href="/admin/homepage"
            className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] px-4 py-2.5 text-sm font-medium text-[var(--onr-dark-text)] hover:border-[var(--onr-primary-blue)]"
          >
            <LayoutTemplate className="h-4 w-4" />
            Edit Homepage
          </Link>
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] px-4 py-2.5 text-sm font-medium text-[var(--onr-dark-text)] hover:border-[var(--onr-primary-blue)]"
          >
            <FileText className="h-4 w-4" />
            Add Landing Page
          </Link>
          <Link
            href="/admin/media"
            className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] px-4 py-2.5 text-sm font-medium text-[var(--onr-dark-text)] hover:border-[var(--onr-primary-blue)]"
          >
            <ImageIcon className="h-4 w-4" />
            Upload Media
          </Link>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] px-4 py-2.5 text-sm font-medium text-[var(--onr-dark-text)] hover:border-[var(--onr-primary-blue)]"
          >
            <Inbox className="h-4 w-4" />
            View Enquiries
          </Link>
        </div>
      </div>

      {/* Enquiries by Project & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-slate-200 bg-white p-6">
          <h2 className="font-heading mb-4 flex items-center gap-2 text-base font-semibold text-[var(--onr-dark-text)]">
            <Building2 className="h-4 w-4 text-[var(--onr-deep-blue)]" />
            Enquiries by Project
          </h2>
          {enquiriesByProject.length === 0 ? (
            <p className="text-sm text-[var(--onr-secondary-text)]">No enquiries recorded yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {enquiriesByProject.map(([name, count]) => (
                <div key={name} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-[var(--onr-dark-text)]">{name}</span>
                  <span className="rounded-sm bg-[var(--onr-light-blue)] px-2.5 py-0.5 text-xs font-semibold text-[var(--onr-deep-blue)]">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-sm border border-slate-200 bg-white p-6">
          <h2 className="font-heading mb-4 text-base font-semibold text-[var(--onr-dark-text)]">
            Recent Activity &amp; Updates
          </h2>
          {(logs || []).length === 0 ? (
            <p className="text-sm text-[var(--onr-secondary-text)]">No recent administrative activity.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {(logs || []).map((log) => (
                <div key={log.id} className="py-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--onr-dark-text)]">{log.action}</span>
                    <span className="text-[var(--onr-secondary-text)]">
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[var(--onr-secondary-text)]">
                    {log.user_email} • {log.entity_type}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
