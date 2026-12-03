import React from "react";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getGlobalSettings();

  return (
    <CorporatePageShell slug="contact">
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
              {settings.company_name}
            </h2>
            <div className="space-y-3 text-sm text-[var(--onr-secondary-text)]">
              <p>
                <strong className="text-[var(--onr-dark-text)]">Office Address:</strong>{" "}
                {settings.contact_details.office_address}
              </p>
              <p>
                <strong className="text-[var(--onr-dark-text)]">Phone:</strong>{" "}
                {settings.contact_details.phone}
              </p>
              <p>
                <strong className="text-[var(--onr-dark-text)]">Email:</strong>{" "}
                {settings.contact_details.email}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-[var(--onr-soft-bg)] p-8">
              <h3 className="font-heading mb-5 text-xl font-semibold text-[var(--onr-dark-text)]">
                Send Us a Message
              </h3>
              <EnquiryForm category="general" sourcePage="/contact" />
            </div>
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
