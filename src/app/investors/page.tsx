import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Investors & Capital Partners" };

export default function InvestorsPage() {
  return (
    <CorporatePageShell slug="investors">
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8 sm:p-10">
            <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
              Discuss Investment Opportunities
            </h2>
            <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
              Connect with our leadership team for structured, transparent discussions regarding
              upcoming development opportunities.
            </p>
            <EnquiryForm
              category="investor"
              sourcePage="/investors"
              submitLabel="Submit Investor Enquiry"
              disclaimerText="All discussions are exploratory and subject to formal documentation. One Nine Rezo does not claim guaranteed returns or assured appreciation."
            />
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
