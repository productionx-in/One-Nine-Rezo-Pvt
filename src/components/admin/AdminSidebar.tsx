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
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col bg-[var(--onr-deep-blue)] text-white">
      <div className="border-b border-white/10 px-5 py-5">
        <Link href="/admin" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/ONR_White_Logo.png" alt="One Nine Rezo" className="h-9 w-auto" />
        </Link>
        <div className="mt-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60">
          CMS Control Panel
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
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
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-white text-[var(--onr-deep-blue)] shadow-sm"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4 text-xs">
        <div className="mb-3">
          <div className="truncate font-semibold text-white">
            {profile.full_name || profile.email}
          </div>
          <div className="mt-0.5 uppercase tracking-wider text-[10px] text-white/60">
            {profile.role.replace("_", " ")}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-white hover:bg-white/10"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-left text-red-200 hover:bg-red-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
