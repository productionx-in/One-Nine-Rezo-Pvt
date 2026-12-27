import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Investors & Capital Partners" };

export default function InvestorsPage() {
  return (
    <CorporatePageShell slug="investors">
      <section className="section">
        <div className="wrap max-w-3xl">
          <h2 className="h2 mb-6">Request an investor brief</h2>
          <EnquiryForm
              category="investor"
              sourcePage="/investors"
              submitLabel="Submit Investor Enquiry"
              disclaimerText="All discussions are exploratory and subject to formal documentation. One Nine Rezo does not claim guaranteed returns or assured appreciation."
            />
        </div>
      </section>
    </CorporatePageShell>
  );
}
