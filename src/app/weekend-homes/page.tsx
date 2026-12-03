import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Weekend Homes Concept" };

export default function WeekendHomesPage() {
  return (
    <CorporatePageShell slug="weekend-homes" heroBgClass="bg-[var(--onr-light-green)]">
      <section id="register-interest" className="border-t border-slate-100 bg-[var(--onr-soft-bg)] py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-slate-200 bg-white p-8 sm:p-10">
            <span className="inline-block rounded-sm bg-[var(--onr-light-green)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--onr-nature-green)]">
              Upcoming Concept
            </span>
            <h2 className="font-heading mt-3 text-2xl font-semibold text-[var(--onr-dark-text)] sm:text-3xl">
              Register Your Interest
            </h2>
            <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
              Share your details to receive updates as One Nine Rezo&apos;s weekend-home concept
              progresses through planning.
            </p>
            <EnquiryForm
              category="weekend_homes"
              sourcePage="/weekend-homes"
              accentColor="#78966B"
              submitLabel="Register Interest"
              disclaimerText="This is an early-stage concept. Project name, location, extent, pricing, and timelines have not been announced."
            />
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
