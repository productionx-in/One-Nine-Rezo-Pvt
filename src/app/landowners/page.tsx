import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Landowners & Development Partnerships" };

export default function LandownersPage() {
  return (
    <CorporatePageShell slug="landowners" heroBgClass="bg-[var(--onr-light-blue)]/60">
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-slate-200 bg-white p-8 sm:p-10">
            <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
              Discuss a Development Partnership
            </h2>
            <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
              Share basic details about your land parcel or partnership proposal. You may optionally
              attach a supporting document.
            </p>
            <EnquiryForm
              category="landowner"
              sourcePage="/landowners"
              showDocumentUpload
              submitLabel="Submit Partnership Enquiry"
              disclaimerText="Submitting an enquiry does not constitute a binding agreement, offer, or development commitment."
            />
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
