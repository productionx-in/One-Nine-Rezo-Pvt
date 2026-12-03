"use client";

import React, { useEffect, useState } from "react";
import { Plus, Shield } from "lucide-react";
import type { AuditLog, UserProfile, UserRole } from "@/types/cms";

const ROLES: UserRole[] = [
  "super_admin",
  "administrator",
  "content_editor",
  "project_manager",
  "lead_manager",
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("content_editor");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/cms/users")
      .then((r) => r.json())
      .then((d) => {
        if (d.users) setUsers(d.users);
        if (d.auditLogs) setLogs(d.auditLogs);
      });
  }, []);

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    const res = await fetch("/api/cms/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, full_name: fullName, password, role }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      setUsers([data.user, ...users]);
      setEmail("");
      setFullName("");
      setPassword("");
      setMessage("Team member account created.");
    } else {
      setMessage(data.error || "Failed to create user.");
    }
  }

  async function updateRole(user: UserProfile, newRole: UserRole) {
    const res = await fetch("/api/cms/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: user.id,
        role: newRole,
        is_active: user.is_active,
        full_name: user.full_name,
      }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      setUsers(users.map((u) => (u.id === user.id ? data.user : u)));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
          User Permissions &amp; Audit Logs
        </h1>
        <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
          Manage team roles (Super Admin, Administrator, Content Editor, Project Manager, Lead Manager) and review administrative audit logs.
        </p>
      </div>

      {message && (
        <div className="rounded-sm border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleCreateUser}
        className="grid grid-cols-1 gap-4 rounded-sm border border-slate-200 bg-white p-6 sm:grid-cols-12"
      >
        <div className="sm:col-span-3">
          <label className="mb-1 block text-xs font-medium text-slate-600">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="mb-1 block text-xs font-medium text-slate-600">Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-600">Temp Password *</label>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-600">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm bg-[var(--onr-deep-blue)] px-4 py-2 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" /> Add User
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-slate-200 bg-white p-6">
          <h2 className="font-heading mb-4 flex items-center gap-2 text-base font-semibold text-[var(--onr-dark-text)]">
            <Shield className="h-4 w-4 text-[var(--onr-deep-blue)]" /> Team Accounts
          </h2>
          <div className="divide-y divide-slate-100">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                <div>
                  <div className="font-medium text-slate-800">{u.full_name || u.email}</div>
                  <div className="text-xs text-slate-400">{u.email}</div>
                </div>
                <select
                  value={u.role}
                  onChange={(e) => updateRole(u, e.target.value as UserRole)}
                  className="rounded-sm border border-slate-300 px-2.5 py-1 text-xs"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-sm border border-slate-200 bg-white p-6">
          <h2 className="font-heading mb-4 text-base font-semibold text-[var(--onr-dark-text)]">
            Administrative Audit Log
          </h2>
          <div className="max-h-96 divide-y divide-slate-100 overflow-y-auto text-xs">
            {logs.map((log) => (
              <div key={log.id} className="py-2.5">
                <div className="flex justify-between font-medium text-slate-800">
                  <span>{log.action}</span>
                  <span className="text-slate-400">
                    {new Date(log.created_at).toLocaleString()}
                  </span>
                </div>
                <div className="text-slate-500">
                  {log.user_email} • {log.entity_type} {log.entity_id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
