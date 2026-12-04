"use client";

import React, { useEffect, useState } from "react";
import { Download, Search } from "lucide-react";
import type { Enquiry, EnquiryStatus } from "@/types/cms";

const STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "In Discussion",
  "Converted",
  "Closed",
  "Not Relevant",
];

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [noteText, setNoteText] = useState("");

  async function loadEnquiries() {
    const params = new URLSearchParams();
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (categoryFilter !== "All") params.set("category", categoryFilter);
    if (search) params.set("q", search);

    const res = await fetch(`/api/enquiries?${params.toString()}`);
    const data = await res.json();
    if (data.enquiries) {
      setEnquiries(data.enquiries);
      if (data.enquiries[0] && !selected) setSelected(data.enquiries[0]);
    }
  }

  useEffect(() => {
    loadEnquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, categoryFilter]);

  async function updateStatus(id: string, status: EnquiryStatus) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok && data.enquiry) {
      setEnquiries(enquiries.map((e) => (e.id === id ? data.enquiry : e)));
      if (selected?.id === id) setSelected(data.enquiry);
    }
  }

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !noteText.trim()) return;
    const res = await fetch(`/api/enquiries/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note: noteText }),
    });
    const data = await res.json();
    if (res.ok && data.enquiry) {
      setEnquiries(enquiries.map((item) => (item.id === selected.id ? data.enquiry : item)));
      setSelected(data.enquiry);
      setNoteText("");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
            Lead &amp; Enquiry Management
          </h1>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Track homebuyer, investor, landowner, and microsite enquiries with full source attribution.
          </p>
        </div>
        <a
          href="/api/enquiries/export"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[var(--onr-dark-text)] hover:bg-slate-50"
        >
          <Download className="h-4 w-4" /> Export CSV
        </a>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && loadEnquiries()}
            placeholder="Search name, email, phone, or project..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="All">All Categories</option>
          <option value="general">General</option>
          <option value="project">Project</option>
          <option value="weekend_homes">Weekend Homes</option>
          <option value="investor">Investor</option>
          <option value="landowner">Landowner</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* List */}
        <div className="space-y-2 lg:col-span-5">
          {enquiries.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
              No enquiries match the current filter.
            </div>
          ) : (
            enquiries.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                className={`cursor-pointer rounded-lg border p-4 ${
                  selected?.id === item.id
                    ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)]/40"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-sm text-[var(--onr-dark-text)]">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.enquiry_category} • {item.domain}
                    </div>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                    {item.status}
                  </span>
                </div>
                <div className="mt-2 text-[11px] text-slate-400">
                  {new Date(item.created_at).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-7">
          {selected && (
            <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-heading text-xl font-semibold text-[var(--onr-dark-text)]">
                    {selected.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {selected.email} • {selected.phone}
                  </p>
                </div>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected.id, e.target.value as EnquiryStatus)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
                <div>
                  <span className="text-slate-400">Category</span>
                  <div className="font-medium text-slate-800">{selected.enquiry_category}</div>
                </div>
                <div>
                  <span className="text-slate-400">Domain</span>
                  <div className="font-medium text-slate-800">{selected.domain}</div>
                </div>
                <div>
                  <span className="text-slate-400">Source Page</span>
                  <div className="font-medium text-slate-800">{selected.source_page}</div>
                </div>
                {selected.project_name && (
                  <div>
                    <span className="text-slate-400">Project</span>
                    <div className="font-medium text-slate-800">{selected.project_name}</div>
                  </div>
                )}
                {selected.organisation && (
                  <div>
                    <span className="text-slate-400">Organisation</span>
                    <div className="font-medium text-slate-800">{selected.organisation}</div>
                  </div>
                )}
              </div>

              {selected.message && (
                <div className="rounded-lg bg-[var(--onr-soft-bg)] p-4 text-sm text-slate-700">
                  {selected.message}
                </div>
              )}

              {selected.metadata && Object.keys(selected.metadata).length > 0 && (
                <div className="rounded-lg border border-slate-200 p-4 text-xs">
                  <div className="mb-2 font-semibold uppercase tracking-wider text-slate-500">
                    Additional Details
                  </div>
                  <pre className="whitespace-pre-wrap text-slate-700">
                    {JSON.stringify(selected.metadata, null, 2)}
                  </pre>
                </div>
              )}

              {/* Notes */}
              <div className="border-t border-slate-100 pt-4">
                <h3 className="font-heading mb-3 text-sm font-semibold text-[var(--onr-dark-text)]">
                  Internal Notes
                </h3>
                <div className="mb-4 space-y-2">
                  {(selected.notes || []).map((n, i) => (
                    <div key={i} className="rounded-lg bg-slate-50 p-3 text-xs">
                      <div className="font-medium text-slate-700">
                        {n.author} • {new Date(n.created_at).toLocaleString()}
                      </div>
                      <p className="mt-1 text-slate-600">{n.text}</p>
                    </div>
                  ))}
                </div>
                <form onSubmit={addNote} className="flex gap-2">
                  <input
                    type="text"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add internal follow-up note..."
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-sm font-medium text-white"
                  >
                    Add Note
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
