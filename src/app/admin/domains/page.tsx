"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Globe, Plus, Trash2 } from "lucide-react";
import type { DomainMapping, Project } from "@/types/cms";

export default function AdminDomainsPage() {
  const [domains, setDomains] = useState<DomainMapping[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [newDomain, setNewDomain] = useState("");
  const [projectId, setProjectId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/cms/domains").then((r) => r.json()),
      fetch("/api/cms/projects").then((r) => r.json()),
    ]).then(([dData, pData]) => {
      if (dData.domains) setDomains(dData.domains);
      if (pData.projects) {
        setProjects(pData.projects);
        if (pData.projects[0]) setProjectId(pData.projects[0].id);
      }
    });
  }, []);

  async function handleMapDomain(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    const res = await fetch("/api/cms/domains", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain: newDomain, project_id: projectId }),
    });
    const data = await res.json();
    if (res.ok && data.domain) {
      setDomains([data.domain, ...domains]);
      setNewDomain("");
      setMessage("Domain mapped successfully.");
    } else {
      setMessage(data.error || "Failed to map domain.");
    }
  }

  async function handleVerify(id: string) {
    const res = await fetch(`/api/cms/domains/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ verification_status: "verified", ssl_status: "active" }),
    });
    const data = await res.json();
    if (res.ok && data.domain) {
      setDomains(domains.map((d) => (d.id === id ? { ...d, ...data.domain } : d)));
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this domain mapping?")) return;
    const res = await fetch(`/api/cms/domains/${id}`, { method: "DELETE" });
    if (res.ok) setDomains(domains.filter((d) => d.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
          Multi-Domain &amp; Subdomain Architecture
        </h1>
        <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
          Map <code>projectname.oneninerezo.com</code> subdomains or custom domains to independent project microsites.
        </p>
      </div>

      {message && (
        <div className="rounded-lg border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleMapDomain}
        className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-white p-6 sm:grid-cols-12"
      >
        <div className="sm:col-span-5">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Subdomain or Custom Domain
          </label>
          <input
            type="text"
            required
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
            placeholder="projectname.oneninerezo.com or projectsite.com"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-5">
          <label className="mb-1 block text-xs font-medium text-slate-600">Target Project</label>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" /> Map
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-[var(--onr-soft-bg)] text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3">Domain</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Project</th>
              <th className="px-5 py-3">Verification / SSL</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {domains.map((d) => (
              <tr key={d.id}>
                <td className="px-5 py-3.5 font-medium text-[var(--onr-dark-text)]">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[var(--onr-primary-blue)]" />
                    {d.domain}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-xs uppercase text-slate-500">{d.domain_type}</td>
                <td className="px-5 py-3.5 text-slate-700">{d.project?.name || d.project_id}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-xs font-medium ${
                      d.verification_status === "verified"
                        ? "bg-[#EEF4EA] text-[#3F5736]"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {d.verification_status} / SSL {d.ssl_status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="inline-flex items-center gap-3">
                    {d.verification_status !== "verified" && (
                      <button
                        type="button"
                        onClick={() => handleVerify(d.id)}
                        className="text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                      >
                        Mark Verified
                      </button>
                    )}
                    <Link
                      href={`/microsite/${encodeURIComponent(d.domain)}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--onr-deep-blue)] hover:underline"
                    >
                      Preview <ExternalLink className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(d.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
