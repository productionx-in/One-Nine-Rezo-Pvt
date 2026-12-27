import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Landowners & Development Partnerships" };

export default function LandownersPage() {
  return (
    <CorporatePageShell slug="landowners">
      <section className="section">
        <div className="wrap max-w-3xl">
          <h2 className="h2 mb-6">Tell us about your land</h2>
          <EnquiryForm
            category="landowner"
              sourcePage="/landowners"
              showDocumentUpload
              submitLabel="Submit Partnership Enquiry"
              disclaimerText="Submitting an enquiry does not constitute a binding agreement, offer, or development commitment."
            />
        </div>
      </section>
    </CorporatePageShell>
  );
}
