import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getCurrentUserProfile } from "@/lib/auth/permissions";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-invoke-path") || headersList.get("x-pathname") || "";
  const isLoginRoute = pathname.includes("/admin/login");

  const profile = await getCurrentUserProfile();

  if (!profile && !isLoginRoute) {
    // Allow /admin/login to render without redirect loop
    return <div className="cms min-h-screen">{children}</div>;
  }

  if (!profile) {
    redirect("/admin/login");
  }

  return (
    <div className="cms min-h-screen lg:flex">
      <AdminSidebar profile={profile} />
      <main className="min-w-0 flex-1 px-4 pb-16 pt-6 sm:px-6 lg:px-10 lg:pt-10">{children}</main>
    </div>
  );
}
