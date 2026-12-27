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
  /** Visit times offered in a dropdown (site previews). */
  slots?: string[];
}

export function EnquiryForm({
  category,
  projectId,
  projectName,
  sourcePage = "/",
  domain,
  accentColor = "#24547A",
  showDocumentUpload = false,
  disclaimerText,
  submitLabel = "Send enquiry",
  slots,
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
  const [slot, setSlot] = useState("");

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
      const fullMessage = [slot && `Preferred preview: ${slot}`, message].filter(Boolean).join("\n");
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
        fd.append("message", fullMessage);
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
            message: fullMessage,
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
        setSlot("");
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
          <label className="field-label">
            Full name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="field"
          />
        </div>
        <div>
          <label className="field-label">
            Phone *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91"
            className="field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label">
            Email (optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="field"
          />
        </div>

        {category === "investor" && (
          <div>
            <label className="field-label">
              Organisation
            </label>
            <input
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="Firm / Family Office / Individual"
              className="field"
            />
          </div>
        )}

        {(category === "landowner" || category === "partnership") && (
          <div>
            <label className="field-label">
              Land Location
            </label>
            <input
              type="text"
              value={landLocation}
              onChange={(e) => setLandLocation(e.target.value)}
              placeholder="Area / Mandal / Corridor"
              className="field"
            />
          </div>
        )}
      </div>

      {category === "investor" && (
        <div>
          <label className="field-label">
            Investment Interest
          </label>
          <input
            type="text"
            value={investmentInterest}
            onChange={(e) => setInvestmentInterest(e.target.value)}
            placeholder="e.g., Residential Developments, Land Partnerships, Weekend Homes"
            className="field"
          />
        </div>
      )}

      {(category === "landowner" || category === "partnership") && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label">
              Approximate Land Extent
            </label>
            <input
              type="text"
              value={landExtent}
              onChange={(e) => setLandExtent(e.target.value)}
              placeholder="e.g., 2 Acres / 1,500 Sq. Yards"
              className="field"
            />
          </div>
          <div>
            <label className="field-label">
              Type of Opportunity
            </label>
            <select
              value={opportunityType}
              onChange={(e) => setOpportunityType(e.target.value)}
              className="field"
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
        <label className="field-label">
          Message
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share any context or questions..."
          className="field"
        />
      </div>

      {showDocumentUpload && (
        <div>
          <label className="field-label">
            Supporting Document (Optional — PDF or Image, max 10 MB)
          </label>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={(e) => setDocumentFile(e.target.files?.[0] || null)}
            className="block w-full text-sm"
          />
        </div>
      )}

      {slots && slots.length > 0 && (
        <div>
          <label className="field-label">
            Preferred preview time
            <select value={slot} onChange={(e) => setSlot(e.target.value)} className="field">
              <option value="">Any time</option>
              {slots.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
      )}

      {statusMessage && (
        <p
          role="status"
          className={`border-l-4 py-2 pl-3 ${statusMessage.type === "success" ? "border-[var(--onr-nature-green)]" : "border-red-600 text-red-800"}`}
        >
          {statusMessage.text}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        style={{ backgroundColor: accentColor, borderColor: accentColor }}
        className="btn w-full !text-white hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Sending..." : submitLabel}
      </button>

      {disclaimerText && (
        <p className="text-[0.8125rem] text-[var(--onr-secondary-text)]">{disclaimerText}</p>
      )}
    </form>
  );
}
