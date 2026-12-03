"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Search,
  Settings,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { hasPermission } from "@/lib/auth/rbac";
import type { Permission, UserProfile } from "@/types/cms";

interface AdminSidebarProps {
  profile: UserProfile;
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permission?: Permission;
}> = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Homepage Editor", href: "/admin/homepage", icon: LayoutTemplate, permission: "content.edit" },
  { label: "Pages", href: "/admin/pages", icon: FileText, permission: "content.edit" },
  { label: "Projects & Builder", href: "/admin/projects", icon: Building2, permission: "projects.edit" },
  { label: "Domains & Microsites", href: "/admin/domains", icon: Globe, permission: "domains.manage" },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon, permission: "media.upload" },
  { label: "Enquiries & Leads", href: "/admin/enquiries", icon: Inbox, permission: "enquiries.view" },
  { label: "SEO Manager", href: "/admin/seo", icon: Search, permission: "seo.manage" },
  { label: "Brand Settings", href: "/admin/settings", icon: Settings, permission: "settings.manage" },
  { label: "Users & Audit", href: "/admin/users", icon: Users, permission: "users.manage" },
];

export function AdminSidebar({ profile }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <Link href="/admin" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-onr-light.svg" alt="One Nine Rezo" className="h-8 w-auto" />
        </Link>
        <div className="mt-2 text-[11px] font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
          CMS Control Panel
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.filter(
          (item) => !item.permission || hasPermission(profile.role, item.permission)
        ).map((item) => {
          const active =
            item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]"
                  : "text-[var(--onr-secondary-text)] hover:bg-slate-50 hover:text-[var(--onr-dark-text)]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4 text-xs">
        <div className="mb-3">
          <div className="truncate font-semibold text-[var(--onr-dark-text)]">
            {profile.full_name || profile.email}
          </div>
          <div className="mt-0.5 uppercase tracking-wider text-[10px] text-[var(--onr-deep-blue)]">
            {profile.role.replace("_", " ")}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-sm border border-slate-200 px-3 py-1.5 text-[var(--onr-dark-text)] hover:bg-slate-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-2 rounded-sm border border-slate-200 px-3 py-1.5 text-left text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
