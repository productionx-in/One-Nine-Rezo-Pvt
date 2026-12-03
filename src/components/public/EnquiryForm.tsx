"use client";

import React, { useState } from "react";

interface EnquiryFormProps {
  category: "general" | "project" | "weekend_homes" | "investor" | "landowner" | "partnership";
  projectId?: string;
  projectName?: string;
  sourcePage?: string;
  domain?: string;
  accentColor?: string;
  showDocumentUpload?: boolean;
  disclaimerText?: string;
  submitLabel?: string;
}

export function EnquiryForm({
  category,
  projectId,
  projectName,
  sourcePage = "/",
  domain,
  accentColor = "#232A22",
  showDocumentUpload = false,
  disclaimerText,
  submitLabel = "Submit Enquiry",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [investmentInterest, setInvestmentInterest] = useState("");
  const [landLocation, setLandLocation] = useState("");
  const [landExtent, setLandExtent] = useState("");
  const [opportunityType, setOpportunityType] = useState("Joint Development");
  const [message, setMessage] = useState("");
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const metadata: Record<string, string> = {};
      if (category === "investor" && investmentInterest) {
        metadata.investment_interest = investmentInterest;
      }
      if (category === "landowner" || category === "partnership") {
        if (landLocation) metadata.land_location = landLocation;
        if (landExtent) metadata.land_extent = landExtent;
        if (opportunityType) metadata.opportunity_type = opportunityType;
      }

      const currentDomain =
        domain || (typeof window !== "undefined" ? window.location.host : "oneninerezo.com");

      let res: Response;
      if (documentFile) {
        const fd = new FormData();
        fd.append("name", name);
        fd.append("phone", phone);
        fd.append("email", email);
        fd.append("organisation", organisation);
        fd.append("enquiry_category", category);
        if (projectId) fd.append("project_id", projectId);
        if (projectName) fd.append("project_name", projectName);
        fd.append("source_page", sourcePage);
        fd.append("domain", currentDomain);
        fd.append("message", message);
        fd.append("metadata", JSON.stringify(metadata));
        fd.append("website_hp", honeypot);
        fd.append("document", documentFile);
        res = await fetch("/api/enquiries", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/enquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            email,
            organisation,
            enquiry_category: category,
            project_id: projectId || null,
            project_name: projectName || "",
            source_page: sourcePage,
            domain: currentDomain,
            message,
            metadata,
            website_hp: honeypot,
          }),
        });
      }

      const data = await res.json();
      if (!res.ok) {
        setStatusMessage({
          type: "error",
          text: data.error || "Unable to submit your enquiry. Please check your details.",
        });
      } else {
        setStatusMessage({
          type: "success",
          text: data.message || "Thank you. Your enquiry has been submitted.",
        });
        setName("");
        setPhone("");
        setEmail("");
        setOrganisation("");
        setInvestmentInterest("");
        setLandLocation("");
        setLandExtent("");
        setMessage("");
        setDocumentFile(null);
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "A network error occurred. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot */}
      <input
        type="text"
        name="website_hp"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91"
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
          />
        </div>

        {category === "investor" && (
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
              Organisation
            </label>
            <input
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="Firm / Family Office / Individual"
              className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
            />
          </div>
        )}

        {(category === "landowner" || category === "partnership") && (
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
              Land Location
            </label>
            <input
              type="text"
              value={landLocation}
              onChange={(e) => setLandLocation(e.target.value)}
              placeholder="Area / Mandal / Corridor"
              className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
            />
          </div>
        )}
      </div>

      {category === "investor" && (
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Investment Interest
          </label>
          <input
            type="text"
            value={investmentInterest}
            onChange={(e) => setInvestmentInterest(e.target.value)}
            placeholder="e.g., Residential Developments, Land Partnerships, Weekend Homes"
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
          />
        </div>
      )}

      {(category === "landowner" || category === "partnership") && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
              Approximate Land Extent
            </label>
            <input
              type="text"
              value={landExtent}
              onChange={(e) => setLandExtent(e.target.value)}
              placeholder="e.g., 2 Acres / 1,500 Sq. Yards"
              className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
              Type of Opportunity
            </label>
            <select
              value={opportunityType}
              onChange={(e) => setOpportunityType(e.target.value)}
              className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
            >
              <option value="Joint Development">Joint Development (JD)</option>
              <option value="Joint Venture">Joint Venture (JV)</option>
              <option value="Outright Sale">Outright Sale</option>
              <option value="Development Management">Development Management</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
          Message
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share any context or questions..."
          className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[var(--onr-dark-text)] focus:border-[var(--onr-deep-blue)] focus:outline-none"
        />
      </div>

      {showDocumentUpload && (
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
            Supporting Document (Optional — PDF or Image, max 10 MB)
          </label>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={(e) => setDocumentFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-[var(--onr-secondary-text)] file:mr-4 file:rounded-sm file:border-0 file:bg-[var(--onr-light-blue)] file:px-4 file:py-2 file:text-xs file:font-medium file:text-[var(--onr-deep-blue)] hover:file:bg-[#e3ddcc]"
          />
        </div>
      )}

      {disclaimerText && (
        <p className="text-xs leading-relaxed text-[var(--onr-secondary-text)]">{disclaimerText}</p>
      )}

      {statusMessage && (
        <div
          className={`rounded-sm border px-4 py-3 text-sm ${
            statusMessage.type === "success"
              ? "border-[#5A6B4B]/40 bg-[#E8ECDD] text-[#2f3a26]"
              : "border-red-300 bg-red-50 text-red-800"
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        style={{ backgroundColor: accentColor }}
        className="w-full rounded-sm px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Submitting..." : submitLabel}
      </button>
    </form>
  );
}
